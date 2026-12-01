import { MessageCircle, Instagram, Linkedin, Github } from 'lucide-react'
import { SITE, whatsappLink } from '../config/site'
import { MagneticLink, MotionFooter } from './ui/motion-footer'

export function Contact() {
  const socials = [[Instagram, 'Instagram', SITE.social.instagram], [Linkedin, 'LinkedIn', SITE.social.linkedin], [Github, 'GitHub', SITE.social.github]] as const
  return (
    <MotionFooter>
        <h2 id="t-cont" className="max-w-4xl font-display text-5xl font-extrabold leading-[1] tracking-tight sm:text-7xl">Seu negócio merece um site à altura.</h2>
        <p className="mt-6 max-w-lg text-lg text-paper/70">Conte o que você precisa e receba uma resposta direta pelo WhatsApp.</p>
        <MagneticLink className="btn btn-primary mt-9 !px-8 !py-4 text-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} />Chamar no WhatsApp</MagneticLink>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 pt-6 text-sm text-mute">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <ul className="flex gap-5">{socials.filter(s => s[2]).map(([Icon, l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={l} className="hover:text-cobalt"><Icon size={18} /></a></li>)}</ul>
        </div>
    </MotionFooter>
  )
}

export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center rounded-full border border-paper/20 bg-ink2 text-paper shadow-lg transition-colors hover:bg-cobalt hover:text-ink md:hidden">
      <MessageCircle size={22} />
    </a>
  )
}
