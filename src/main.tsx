import './index.css'
import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import { initAnalytics } from './lib/analytics'

export const createRoot = ViteReactSSG({ routes }, ({ isClient }) => {
  // Touches browser-only APIs, so it must not run during prerendering.
  if (!isClient) return
  initAnalytics()
})
