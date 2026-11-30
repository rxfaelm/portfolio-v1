import { useState } from 'react'
import { ExternalLink, Maximize2, MessageCircle } from 'lucide-react'
import { PROJECTS, type Project } from '../data/projects'
import { whatsappLink } from '../config/site'
import Frame from './Frame'
import Modal from './Modal'

function Info({ p, onOpen, dark = true }: { p: Project; onOpen: () => void; dark?: boolean }) {
  const mute = dark ? 'text-paper/65' : 'text-ink/65'
  return (
    <div>
      <p className={`text-sm ${mute}`}>{p.segment}</p>
      <h3 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{p.name}</h3>
      <p className={`mt-4 max-w-md text-lg ${mute}`}>{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2 text-sm">{p.tags.map(t => <li key={t} className={`rounded-full border px-3 py-1 ${dark ? 'border-paper/20' : 'border-ink/25'}`}>{t}</li>)}</ul>
      <p className={`mt-3 text-sm ${mute}`}>{p.technologies.join(' · ')}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className="btn btn-primary" href={p.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} />Ver projeto completo</a>
        <button className={`btn ${dark ? 'btn-ghost' : 'border border-ink/30 hover:border-cobalt'}`} onClick={onOpen}><Maximize2 size={17} />Prévia ampliada</button>
      </div>
      <a className={`mt-5 inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline ${mute}`} href={whatsappLink(`Olá! Vi o projeto ${p.name} no seu portfólio e quero um site assim para meu negócio.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} />Quero um site assim</a>
    </div>
  )
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  const [bj, vt, br, at] = PROJECTS
  return (
    <section id="projetos" aria-labelledby="t-proj" className="pt-16 md:pt-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <h2 id="t-proj" className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Projetos que já estão no ar.</h2>
        <p className="mt-4 max-w-lg text-lg text-mute">Explore projetos de diferentes segmentos e visite os sites publicados.</p>
      </div>

      {/* 1 — Blackjack: frame largo, texto sobreposto */}
      <article className="mx-auto mt-10 grid max-w-7xl items-center gap-8 px-5 lg:mt-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-8"><Frame project={bj} onOpen={() => setOpen(bj)} /></div>
        <div className="lg:col-span-4 lg:-ml-24 lg:rounded-2xl lg:bg-ink/90 lg:p-8 lg:backdrop-blur"><Info p={bj} onOpen={() => setOpen(bj)} /></div>
      </article>

      {/* 2 — Vértice: texto à esquerda, frame deslocado para baixo */}
      <article className="mx-auto mt-20 grid max-w-7xl items-center gap-8 px-5 lg:mt-28 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4 lg:pt-4"><Info p={vt} onOpen={() => setOpen(vt)} /></div>
        <div className="lg:col-span-8"><Frame project={vt} onOpen={() => setOpen(vt)} /></div>
      </article>

      {/* 3 — Birrinha: celular + desktop sobrepostos */}
      <article className="mx-auto mt-20 grid max-w-7xl items-center gap-8 px-5 lg:mt-32 lg:grid-cols-12 lg:px-10">
        <div className="relative lg:col-span-7">
          <Frame project={br} onOpen={() => setOpen(br)} />
          <div className="absolute -bottom-5 right-3 hidden w-[28%] min-w-[96px] sm:right-8 sm:block"><Frame project={br} mode="phone" onOpen={() => setOpen(br)} /></div>
        </div>
        <div className="lg:col-span-5 lg:pl-10"><Info p={br} onOpen={() => setOpen(br)} /></div>
      </article>

      {/* 4 — Atelier: faixa clara de ponta a ponta */}
      <article className="mt-20 bg-paper text-ink lg:mt-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5"><Info p={at} onOpen={() => setOpen(at)} dark={false} /></div>
          <div className="lg:col-span-7"><Frame project={at} onOpen={() => setOpen(at)} /></div>
        </div>
      </article>
      {open && <Modal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
