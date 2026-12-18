import type { CSSProperties } from 'react'

/**
 * Rolling label: the word is drawn twice, letter by letter, and on hover each
 * letter slides up while its copy rolls in from below (see `.roll` in CSS).
 * Screen readers get the plain word once.
 */
export default function Roll({ text }: { text: string }) {
  const letters = [...text].map((c, i) => (
    <span key={i} style={{ '--i': i } as CSSProperties}>
      {c}
    </span>
  ))
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        <span className="roll__a">{letters}</span>
        <span className="roll__b">{letters}</span>
      </span>
    </>
  )
}
