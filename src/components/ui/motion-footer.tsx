import { useRef, type AnchorHTMLAttributes, type PointerEvent, type ReactNode } from 'react'

export function MagneticLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const content = useRef<HTMLSpanElement>(null)

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-6, Math.min(6, (event.clientX - bounds.left - bounds.width / 2) * 0.1))
    const y = Math.max(-3, Math.min(3, (event.clientY - bounds.top - bounds.height / 2) * 0.15))
    if (content.current) content.current.style.transform = `translate(${x}px, ${y}px)`
  }

  function reset() {
    content.current?.style.removeProperty('transform')
  }

  return (
    <a {...props} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onFocus={reset}>
      <span ref={content} className="magnetic-content inline-flex items-center gap-2">{children}</span>
    </a>
  )
}

export function MotionFooter({ children }: { children: ReactNode }) {
  return (
    <footer id="contato" aria-labelledby="t-cont" className="motion-footer relative isolate overflow-hidden border-t border-paper/10 px-5 pb-10 pt-20 lg:px-10 lg:pt-28">
      <div className="mx-auto max-w-7xl">{children}</div>
    </footer>
  )
}
