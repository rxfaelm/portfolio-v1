import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Menu, MessageCircle, Sparkle, X } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE, whatsappLink } from '../config/site'
import Frame from './Frame'
import Magnet from './reactbits/Magnet'
import { useEffects } from '../lib/useEffects'

const LINKS = [['Projetos', '#projetos'], ['Serviços', '#servicos'], ['Sobre', '#sobre'], ['Contato', '#contato']]
const ease = [0.23, 1, 0.32, 1] as const

function Line({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[.06em]">
      <motion.span className="metal block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.span>
    </span>
  )
}

export default function Hero() {
  const fx = useEffects()
  const [i, setI] = useState(0)
  const [menu, setMenu] = useState(false)
  return (
    <header id="topo" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 75% 30%, rgb(120 130 150 / .18), transparent 60%)' }} />
      </div>

      <nav aria-label="Principal" className="fixed inset-x-0 top-0 z-40 border-b border-paper/5 bg-ink/95">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <a href="#topo" aria-label={SITE.name} className="font-serif text-3xl leading-none tracking-wide">{SITE.monogram}</a>
          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map(([t, h]) => <a key={h} href={h} className="label transition hover:text-paper">{t}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <a className="pill hidden md:inline-flex" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Vamos conversar<ArrowUpRight size={14} /></a>
            <button type="button" className="grid size-10 place-items-center rounded-lg border border-paper/15 md:hidden" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden border-t border-paper/10 md:hidden">
              <div className="flex flex-col gap-1 px-4 py-4">
                {LINKS.map(([t, h]) => <a key={h} href={h} onClick={() => setMenu(false)} className="rounded-lg px-3 py-3 font-display text-2xl uppercase tracking-wide hover:bg-paper/5">{t}</a>)}
                <a className="btn btn-primary mt-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:min-h-[44rem] lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-20 lg:pt-32">
        <div className="min-w-0 lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="label mb-5">{SITE.role}</motion.p>
          <h1 className="h-display text-[clamp(3.6rem,11vw,8.6rem)]">
            <Line delay={0.15}>Sites que</Line><Line delay={0.28}>vendem por</Line><Line delay={0.41}>você.</Line>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }} className="mt-6 max-w-[44ch] text-base leading-relaxed text-mute sm:text-lg">
            Crio sites rápidos e personalizados para apresentar seu trabalho e facilitar o contato de novos clientes.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85, ease }} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet magnetStrength={4} maxOffset={8} disabled={!fx}><a className="btn btn-primary" href="#projetos">Ver projetos<ArrowUpRight size={15} /></a></Magnet>
            <a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} />Chamar no WhatsApp</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.5, ease }} className="relative min-w-0 lg:col-span-5">
          <span aria-hidden className="hero-arc -right-10 -top-12 hidden size-[26rem] lg:block" />
          <Sparkle aria-hidden size={18} className="absolute -right-2 top-1/3 hidden text-paper/80 lg:block" />
          <div className="panel p-2 sm:p-3">
            <AnimatePresence mode="wait">
              <motion.div key={PROJECTS[i].id} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <Frame project={PROJECTS[i]} interactive />
              </motion.div>
            </AnimatePresence>
            <div role="group" aria-label="Escolher projeto para prévia" className="mt-2 grid grid-cols-4 gap-1.5">
              {PROJECTS.map((p, n) => (
                <button key={p.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}
                  className={`truncate rounded-lg border px-2 py-2 text-[11px] font-medium uppercase tracking-wider transition ${n === i ? 'border-paper/40 bg-paper/10 text-paper' : 'border-transparent text-mute hover:text-paper'}`}>{p.name.split(' ')[0]}</button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 lg:absolute lg:-bottom-6 lg:right-0 lg:mt-0 lg:flex-col lg:items-end lg:gap-0">
            <span className="label">Disponível para</span>
            <span className="h-display metal text-2xl sm:text-3xl">projetos freelance</span>
          </div>
        </motion.div>
      </div>
    </header>
  )
}
