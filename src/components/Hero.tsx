import { lazy, Suspense, useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE, whatsappLink } from '../config/site'
import Frame from './Frame'
import { MagneticLink } from './ui/motion-footer'

const Aurora = lazy(() => import('./Aurora'))
const BlurText = lazy(() => import('./BlurText'))
const headline = 'Seu negócio em destaque.'
const titleStyle = 'max-w-[14ch] font-display text-[clamp(2.55rem,5.5vw,5.25rem)] font-extrabold leading-[.95] tracking-[-.055em]'
const auroraColors = ['#202e6f', '#676fd1', '#a1b2ff']

export default function Hero() {
  const [selection, setSelection] = useState({ index: 0, animate: false })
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
    <header id="topo" className="portfolio-hero relative isolate border-b border-paper/10">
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
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-10 lg:pt-24">
        <div className="mb-5 grid items-end gap-3 px-1 lg:mb-7 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="min-w-0">
          <p className="mb-2 text-sm font-semibold text-sand lg:mb-3">{SITE.role}</p>
          {allowEffects ? (
            <Suspense fallback={<h1 className={titleStyle}>{headline}</h1>}>
              <BlurText as="h1" className={titleStyle} text={headline} trigger="load" direction="bottom" delay={24} stepDuration={0.36}
                animationFrom={{ opacity: 0.86, y: 5 }}
                animationTo={[{ opacity: 1, y: 0 }]} easing={[0.23, 1, 0.32, 1]} />
            </Suspense>
          ) : (
            <h1 className={titleStyle}>{headline}</h1>
          )}
          </div>
          <div>
            <p className="max-w-[38ch] leading-relaxed text-mute lg:text-lg">Crio sites rápidos e personalizados para apresentar seu trabalho e facilitar o contato de novos clientes.</p>
            <MagneticLink className="btn btn-primary mt-3 lg:mt-4" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />Chamar no WhatsApp</MagneticLink>
          </div>
        </div>
        <div className="portfolio-showcase grid min-w-0 gap-3 rounded-[1.35rem] border border-cobalt/25 p-2 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-4 lg:p-4">
          <Frame key={PROJECTS[selection.index].id} project={PROJECTS[selection.index]} interactive animatePreview={selection.animate} className="min-w-0" />
          <div role="group" aria-label="Escolher projeto para prévia" className="grid grid-cols-2 content-start gap-1.5 px-1 pb-1 lg:grid-cols-1 lg:gap-2 lg:px-0">
            {PROJECTS.map((p, index) => (
              <button key={p.id} type="button" aria-pressed={index === selection.index}
                onClick={event => setSelection({ index, animate: event.detail > 0 })}
                className="portfolio-project-choice rounded-lg border border-transparent px-2 py-2 text-left text-xs font-semibold text-mute sm:text-sm lg:px-3 lg:py-3">
                <span className="block">{p.name}</span>
                <span className="mt-1 hidden text-xs font-normal text-mute lg:block">{p.segment}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
