import { useState } from 'react'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE, whatsappLink } from '../config/site'
import Frame from './Frame'

export default function Hero() {
  const [i, setI] = useState(0)
  return (
    <header className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-12 lg:px-10">
      <nav className="fixed inset-x-0 top-0 z-40 bg-ink/70 backdrop-blur-md" aria-label="Principal">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <a href="#topo" className="font-display text-lg font-extrabold tracking-tight">{SITE.name}</a>
          <div className="hidden gap-8 text-sm text-mute md:flex">
            {[['Projetos', '#projetos'], ['Serviços', '#servicos'], ['Sobre', '#sobre'], ['Contato', '#contato']].map(([t, h]) => <a key={h} href={h} className="transition hover:text-paper">{t}</a>)}
          </div>
        </div>
      </nav>
      <div id="topo" className="lg:col-span-5">
        <p className="rise mb-6 text-sm text-mute">{SITE.role}</p>
        <h1 className="rise d1 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
          Sites modernos, personalizados e feitos para gerar resultado.
        </h1>
        <p className="rise d2 mt-6 max-w-md text-lg text-paper/70">Quatro segmentos, quatro identidades. Explore ao lado projetos reais, no ar, e veja como seu negócio pode aparecer na internet.</p>
        <div className="rise d3 mt-9 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />Vamos conversar</a>
          <a className="btn btn-ghost" href="#projetos"><ArrowDown size={18} />Explorar projetos</a>
        </div>
      </div>
      <div className="rise d4 lg:col-span-7 lg:-mr-16">
        <div role="tablist" aria-label="Projetos" className="mb-3 flex flex-wrap gap-2">
          {PROJECTS.map((p, n) => (
            <button key={p.id} role="tab" aria-selected={n === i} onClick={() => setI(n)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${n === i ? 'bg-paper text-ink' : 'border border-paper/20 text-paper/70 hover:border-cobalt'}`}>{p.name}</button>
          ))}
        </div>
        <Frame key={PROJECTS[i].id} project={PROJECTS[i]} interactive />
      </div>
    </header>
  )
}
