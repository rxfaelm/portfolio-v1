import { useEffect, useState } from 'react'
// Efeitos pesados (WebGL) só em desktop com mouse e sem "reduzir movimento".
export function useEffects() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)'), d = matchMedia('(min-width: 1024px) and (pointer: fine)')
    const sync = () => setOn(d.matches && !m.matches)
    sync(); m.addEventListener('change', sync); d.addEventListener('change', sync)
    return () => { m.removeEventListener('change', sync); d.removeEventListener('change', sync) }
  }, [])
  return on
}
