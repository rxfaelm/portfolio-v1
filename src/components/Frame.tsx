import { useEffect, useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { Project } from '../data/projects'

type Props = { project: Project; mode?: 'desktop' | 'phone'; onOpen?: () => void; interactive?: boolean; animatePreview?: boolean; className?: string }

export default function Frame({ project, mode = 'desktop', onOpen, interactive, animatePreview, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.4)
  const [live, setLive] = useState(false)
  const phone = mode === 'phone'
  const w = phone ? 390 : 1200
  const h = phone ? 844 : 750
  useEffect(() => {
    const el = box.current
    if (!live || !el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w))
    ro.observe(el); setScale(el.clientWidth / w)
    return () => ro.disconnect()
  }, [live, w])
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
        {live ? (
          <iframe src={project.url} title={`Prévia interativa de ${project.name}`}
            className="absolute left-0 top-0 origin-top-left border-0" style={{ width: w, height: h, transform: `scale(${scale})` }} />
        ) : (
          <picture>
            {interactive && project.id === 'blackjack' && <source media="(max-width: 639px)" srcSet="/blackjack-640.webp" />}
            <img src={`/${project.id}${phone ? '-mobile' : ''}.webp`} alt={`Página inicial de ${project.name}${phone ? ' no celular' : ''}`}
              width={w} height={h} loading={interactive ? 'eager' : 'lazy'} fetchPriority={interactive ? 'high' : 'auto'}
              decoding={interactive ? 'auto' : 'async'} className="h-full w-full object-cover"
              onLoad={animatePreview ? ({ currentTarget }) => {
                if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
                  currentTarget.animate([{ opacity: 0.76 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' })
                }
              } : undefined} />
          </picture>
        )}
        {onOpen && (
          <button onClick={onOpen} aria-label={`Abrir prévia ampliada de ${project.name}`}
            className="absolute inset-0 transition-colors hover:bg-black/15 focus-visible:-outline-offset-4 focus-visible:outline-paper">
            <Maximize2 aria-hidden="true" size={18} className="absolute bottom-3 right-3 box-content rounded-lg bg-ink p-2 text-paper" />
          </button>
        )}
      </div>
      {interactive && (
        <figcaption className="flex items-center justify-between gap-3 px-4 py-2 text-sm text-mute">
          <span className="truncate">{project.segment}</span>
          <button type="button" onClick={() => setLive(!live)}
            className="shrink-0 rounded px-2 py-2 font-semibold text-paper hover:underline">
            {live ? 'Voltar à imagem' : 'Testar prévia ao vivo'}
          </button>
        </figcaption>
      )}
    </figure>
  )
}
