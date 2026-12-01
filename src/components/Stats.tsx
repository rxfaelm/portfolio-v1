import { Gauge, MessageCircle, Palette, Smartphone } from 'lucide-react'
import Reveal from './Reveal'

const ITEMS = [
  { Icon: Palette, title: 'Sob medida', label: 'Design único para cada negócio' },
  { Icon: Smartphone, title: 'Responsivo', label: 'Celular, tablet e computador' },
  { Icon: Gauge, title: 'Leve e rápido', label: 'Foco em desempenho' },
  { Icon: MessageCircle, title: 'Contato direto', label: 'Atendimento pelo WhatsApp' },
]

export default function Stats() {
  return (
    <Reveal>
      <section aria-label="Diferenciais" className="panel grid grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ Icon, title, label }, n) => (
          <div key={title} className={`flex flex-col items-center px-3 py-6 text-center sm:py-8 ${n % 2 ? 'border-l border-paper/10' : ''} ${n > 1 ? 'border-t border-paper/10 lg:border-t-0' : ''} ${n > 0 ? 'lg:border-l lg:border-paper/10' : ''}`}>
            <Icon size={20} strokeWidth={1.4} className="text-mute" aria-hidden />
            <p className="h-display mt-3 text-2xl text-paper sm:text-3xl">{title}</p>
            <p className="label mt-2 !text-[10px] sm:!text-[11px]">{label}</p>
          </div>
        ))}
      </section>
    </Reveal>
  )
}
