import { ArrowUpRight, Github, Instagram, Linkedin, MessageCircle, Phone } from 'lucide-react'
import { SITE, whatsappLink } from '../config/site'
import Magnet from './reactbits/Magnet'
import ShinyText from './reactbits/ShinyText'
import { useEffects } from '../lib/useEffects'
import Reveal from './Reveal'

export function Contact() {
  const fx = useEffects()
  const socials = [[Instagram, 'Instagram', SITE.social.instagram], [Linkedin, 'LinkedIn', SITE.social.linkedin], [Github, 'GitHub', SITE.social.github]] as const
  return (
    <>
      <Reveal>
        <section id="contato" aria-labelledby="t-cont" className="cta-metal overflow-hidden rounded-2xl border border-paper/15">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
            <h2 id="t-cont" className="h-display text-[clamp(2.6rem,6.5vw,5rem)] text-paper lg:col-span-6 lg:[text-shadow:0_2px_30px_rgb(0_0_0/.5)]">Seu negócio merece um site à altura.</h2>
            <div className="lg:col-span-4">
              <p className="text-base text-paper/80">Conte o que você precisa e receba uma resposta direta pelo WhatsApp.</p>
              <Magnet magnetStrength={4} maxOffset={8} wrapperClassName="mt-5" disabled={!fx}>
                <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /><ShinyText text="Vamos trabalhar juntos" color="#14171c" shineColor="#ffffff" speed={3} trigger="hover" /><ArrowUpRight size={15} /></a>
              </Magnet>
            </div>
            <div className="rounded-xl border border-paper/15 bg-ink/60 p-4 lg:col-span-2">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-paper/85 hover:text-paper"><Phone size={15} />{SITE.whatsappLabel}</a>
            </div>
          </div>
        </section>
      </Reveal>
      <footer className="flex flex-wrap items-center justify-between gap-4 px-1 pb-4 pt-3 text-xs text-mute">
        <p>© {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.</p>
        <div className="flex items-center gap-4">
          <span className="label">Redes</span>
          <ul className="flex gap-4">{socials.filter(s => s[2]).map(([Icon, l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={l} className="hover:text-paper"><Icon size={18} /></a></li>)}</ul>
        </div>
      </footer>
    </>
  )
}

export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-12 place-items-center rounded-full border border-paper/25 bg-ink/80 text-paper shadow-lg transition hover:bg-paper hover:text-ink md:hidden"><MessageCircle size={22} /></a>
  )
}
