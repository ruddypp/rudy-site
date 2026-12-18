/**
 * Client-only 3D avatar. Imported dynamically by Avatar.tsx after first paint,
 * so neither three.js nor the model is part of the prerender or the main bundle.
 */
import {
  Box3,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type Material,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export const MODEL_URL = '/models/avatar-rudy-3d.glb'

type Options = {
  onReady: () => void
  onError: () => void
}

/** Turns any colour into its luminance grey, so the avatar matches the monochrome site. */
function toGrey(material: Material) {
  if (!(material instanceof MeshStandardMaterial)) return
  const c = material.color
  const l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b
  c.setRGB(l, l, l)
  material.emissive.setRGB(0, 0, 0)
  material.metalness = 0
  material.roughness = Math.max(material.roughness, 0.55)
  material.map = null
  material.needsUpdate = true
}

/** Mounts the avatar into `host` and returns a cleanup function. */
export function mountAvatar(host: HTMLElement, { onReady, onError }: Options): () => void {
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch {
    onError()
    return () => {}
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.appendChild(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 50)
  scene.add(new HemisphereLight(0xffffff, 0x3a3a3a, 1.5))
  const key = new DirectionalLight(0xffffff, 2.2)
  key.position.set(2.5, 3, 4)
  scene.add(key)
  const fill = new DirectionalLight(0xffffff, 0.6)
  fill.position.set(-3, 0.5, 2)
  scene.add(fill)
  const rim = new DirectionalLight(0xffffff, 1.2)
  rim.position.set(-1.5, 2.5, -3)
  scene.add(rim)

  const pivot = new Group()
  scene.add(pivot)

  let disposed = false
  let loaded = false
  let raf = 0
  let visible = true
  let fitHeight = 3
  let fitWidth = 2
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }
  const start = performance.now()

  const frame = () => {
    // Frame the whole model in the slot, whatever its aspect ratio.
    const w = host.clientWidth || 1
    const h = host.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const vFov = MathUtils.degToRad(camera.fov)
    const distH = fitHeight / 2 / Math.tan(vFov / 2)
    const distW = fitWidth / 2 / Math.tan(vFov / 2) / camera.aspect
    camera.position.set(0, 0, Math.max(distH, distW) * 1.06)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }

  const render = () => renderer.render(scene, camera)

  const tick = (now: number) => {
    raf = 0
    if (disposed || !loaded) return
    const t = (now - start) / 1000
    // Idle sway plus a smoothed turn toward the pointer.
    const swayY = Math.sin(t * 0.6) * 0.12
    const swayX = Math.sin(t * 0.45 + 1) * 0.04
    current.x += (target.x - current.x) * 0.06
    current.y += (target.y - current.y) * 0.06
    pivot.rotation.set(current.x + swayX, current.y + swayY, Math.sin(t * 0.5) * 0.02)
    pivot.position.y = Math.sin(t * 1.1) * 0.03
    render()
    schedule()
  }

  const schedule = () => {
    if (reduceMotion || disposed || !loaded || raf || !visible || document.hidden) return
    raf = requestAnimationFrame(tick)
  }

  const onPointer = (e: PointerEvent) => {
    const r = host.getBoundingClientRect()
    const nx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)
    const ny = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)
    target.y = MathUtils.clamp(nx, -1, 1) * 0.45
    target.x = MathUtils.clamp(ny, -1, 1) * 0.2
  }
  const onVisibility = () => schedule()

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  })
  io.observe(host)
  const ro = new ResizeObserver(() => {
    frame()
    if (loaded) render()
  })
  ro.observe(host)
  document.addEventListener('visibilitychange', onVisibility)
  if (!reduceMotion) window.addEventListener('pointermove', onPointer, { passive: true })

  new GLTFLoader().load(
    MODEL_URL,
    (gltf) => {
      if (disposed) return
      const model = gltf.scene
      model.traverse((obj) => {
        if (!(obj instanceof Mesh)) return
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach(toGrey)
      })
      // Centre the model on the pivot so it turns around its own middle.
      const box = new Box3().setFromObject(model)
      const size = box.getSize(new Vector3())
      const centre = box.getCenter(new Vector3())
      model.position.sub(centre)
      fitHeight = size.y
      fitWidth = Math.max(size.x, size.z)
      pivot.add(model)
      loaded = true
      frame()
      render()
      onReady()
      schedule()
    },
    undefined,
    () => {
      if (!disposed) onError()
    },
  )

  return () => {
    disposed = true
    if (raf) cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pointermove', onPointer)
    scene.traverse((obj) => {
      if (!(obj instanceof Mesh)) return
      obj.geometry.dispose()
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m: Material) => m.dispose())
    })
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
  }
}
