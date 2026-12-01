import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, type Project } from '../data/projects'
import FxCard from './FxCard'
import Modal from './Modal'
import Reveal from './Reveal'

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section id="projetos" aria-labelledby="t-proj" className="pt-6 lg:pt-10">
      <Reveal className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="label">Projetos em destaque</p>
          <h2 id="t-proj" className="h-display mt-2 text-4xl sm:text-5xl"><span className="metal">Já estão no ar</span></h2>
        </div>
        <p className="hidden max-w-[28ch] text-right text-sm text-mute sm:block">Toque em um projeto para ver a prévia ampliada.</p>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PROJECTS.map((p, n) => (
          <li key={p.id}>
            <Reveal delay={n * 0.08} className="h-full">
              <FxCard className="group h-full overflow-hidden rounded-2xl">
                <button type="button" onClick={() => setOpen(p)} aria-label={`Abrir prévia de ${p.name}`} className="flex h-full w-full flex-col text-left">
                  <div className="relative aspect-[4/3] overflow-hidden" style={{ background: p.accent }}>
                    <img src={`/${p.id}-640.webp`} alt={`Página inicial de ${p.name}`} width={640} height={400} loading="lazy" decoding="async"
                      className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.05]" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full border border-paper/40 bg-ink/60 transition duration-300 group-hover:rotate-45 group-hover:bg-paper group-hover:text-ink"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="label">{p.segment}</p>
                    <h3 className="h-display mt-2 text-3xl text-paper">{p.name}</h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-mute">{p.description}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">{p.tags.map(t => <li key={t} className="rounded-full border border-paper/15 px-2.5 py-1 text-[11px] text-mute">{t}</li>)}</ul>
                  </div>
                </button>
              </FxCard>
            </Reveal>
          </li>
        ))}
      </ul>
      {open && <Modal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
