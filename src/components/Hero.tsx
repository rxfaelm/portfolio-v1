import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE, whatsappLink } from '../config/site'
import Frame from './Frame'

const Aurora = lazy(() => import('./Aurora'))
const BlurText = lazy(() => import('./BlurText'))
const headline = 'Um site à altura do seu negócio.'
const titleStyle = 'font-display text-[clamp(2.9rem,5.5vw,5.4rem)] font-extrabold leading-[.96] tracking-[-.055em]'
const auroraColors = ['#202e6f', '#676fd1', '#a1b2ff']

export default function Hero() {
  const [i, setI] = useState(0)
  const [allowEffects, setAllowEffects] = useState(false)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(min-width: 1024px) and (pointer: fine)')
    const sync = () => setAllowEffects(desktop.matches && !motion.matches)
    sync()
    motion.addEventListener('change', sync)
    desktop.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      desktop.removeEventListener('change', sync)
    }
  }, [])
  return (
    <header id="topo" className="relative isolate border-b border-paper/10">
      <div aria-hidden="true" className="hero-atmosphere pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {allowEffects && <Suspense fallback={null}><Aurora colorStops={auroraColors} opacity={0.32} speed={0.35} dpr={1} mouseInteraction={false} /></Suspense>}
      </div>
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-paper/10 bg-ink/90 backdrop-blur-md" aria-label="Principal">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
          <a href="#topo" className="font-display text-lg font-extrabold tracking-tight">{SITE.name}</a>
          <div className="hidden gap-8 text-sm text-mute md:flex">
            {[['Projetos', '#projetos'], ['Serviços', '#servicos'], ['Sobre', '#sobre'], ['Contato', '#contato']].map(([t, h]) => <a key={h} href={h} className="transition hover:text-paper">{t}</a>)}
          </div>
          <a className="hidden items-center gap-2 rounded-full border border-cobalt/40 px-4 py-2 text-sm font-semibold text-cobalt hover:bg-cobalt hover:text-ink md:inline-flex"
            href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
        </div>
      </nav>
      <div className="mx-auto grid min-h-[min(52rem,100svh)] max-w-7xl items-center gap-10 px-5 pb-12 pt-28 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-20">
      <div className="min-w-0 lg:col-span-5">
        <p className="mb-5 text-sm font-semibold text-sand">{SITE.role}</p>
        {allowEffects ? (
          <Suspense fallback={<h1 className={titleStyle}>{headline}</h1>}>
            <BlurText as="h1" className={titleStyle} text={headline} trigger="load" direction="bottom" delay={38} stepDuration={0.42}
              animationFrom={{ opacity: 0.72, y: 8, filter: 'blur(2px)' }}
              animationTo={[{ opacity: 1, y: 0, filter: 'blur(0px)' }]} easing={[0.23, 1, 0.32, 1]} />
          </Suspense>
        ) : (
          <h1 className={titleStyle}>{headline}</h1>
        )}
        <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-mute">Crio sites rápidos e personalizados para apresentar seu trabalho e facilitar o contato de novos clientes.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />Chamar no WhatsApp</a>
          <a className="btn btn-ghost" href="#projetos"><ArrowDown size={18} />Ver projetos</a>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7">
        <div role="group" aria-label="Escolher projeto para prévia" className="mb-3 flex flex-wrap gap-2">
          {PROJECTS.map((p, n) => (
            <button key={p.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}
              className={`rounded-full border px-3 py-2 text-sm transition-colors ${n === i ? 'border-cobalt bg-cobalt/15 text-paper' : 'border-paper/20 text-mute hover:border-cobalt hover:text-paper'}`}>{p.name}</button>
          ))}
        </div>
        <Frame key={PROJECTS[i].id} project={PROJECTS[i]} interactive />
      </div>
      </div>
    </header>
  )
}
