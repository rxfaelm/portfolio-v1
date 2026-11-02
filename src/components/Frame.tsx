import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/projects'

type Props = { project: Project; mode?: 'desktop' | 'phone'; onOpen?: () => void; interactive?: boolean; className?: string }

/** Prévia real do site (iframe escalado). O fundo usa a cor do próprio projeto enquanto carrega. */
export default function Frame({ project, mode = 'desktop', onOpen, interactive, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.4)
  const w = mode === 'phone' ? 390 : 1440
  const h = mode === 'phone' ? 844 : 900
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w))
    ro.observe(el); setScale(el.clientWidth / w)
    return () => ro.disconnect()
  }, [w])
  const host = new URL(project.url).host
  return (
    <figure className={`group relative overflow-hidden border border-paper/15 bg-ink2 shadow-2xl shadow-black/50 ${mode === 'phone' ? 'rounded-[2rem] p-2' : 'rounded-xl'} ${className}`}>
      {mode === 'desktop' && (
        <div className="flex items-center gap-2 border-b border-paper/10 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-paper/20" /><span className="h-2.5 w-2.5 rounded-full bg-paper/20" /><span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
          <span className="ml-3 truncate rounded bg-ink px-3 py-0.5 text-xs text-mute">{host}</span>
        </div>
      )}
      <div ref={box} className={`relative overflow-hidden ${mode === 'phone' ? 'rounded-[1.5rem]' : ''}`} style={{ aspectRatio: `${w} / ${h}`, background: project.accent }}>
        <iframe src={project.url} title={`Prévia do site ${project.name}`} loading="lazy" tabIndex={-1}
          className="absolute left-0 top-0 origin-top-left border-0" style={{ width: w, height: h, transform: `scale(${scale})`, pointerEvents: interactive ? 'auto' : 'none' }} />
        {onOpen && (
          <button onClick={onOpen} aria-label={`Abrir prévia ampliada de ${project.name}`}
            className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent pb-5 opacity-0 transition duration-300 group-hover:opacity-100 focus-visible:opacity-100">
            <span className="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink">Explorar ao vivo</span>
          </button>
        )}
      </div>
    </figure>
  )
}
