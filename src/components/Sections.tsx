import { Globe, Rocket, UtensilsCrossed, UserRound, FolderOpen, Settings2, Palette, Smartphone, Search, MessageCircle, Gauge, Target, Search as Discover, PenTool, Code2, CheckCheck, Rocket as Launch, Layers } from 'lucide-react'
import Reveal from './Reveal'

const SERVICES = [
  [Globe, 'Sites institucionais', 'Apresente sua empresa e deixe seus serviços fáceis de encontrar.'],
  [Rocket, 'Landing pages', 'Uma página para cada campanha, guiando o cliente ao próximo passo.'],
  [UtensilsCrossed, 'Restaurantes e estabelecimentos', 'Cardápio, endereço e pedidos direto no celular.'],
  [UserRound, 'Profissionais e prestadores', 'Explique como você trabalha e facilite pedidos de orçamento.'],
  [FolderOpen, 'Portfólios profissionais', 'Seus melhores trabalhos, com espaço para contar cada projeto.'],
  [Settings2, 'Sistemas sob medida', 'Agendamentos, pedidos e tarefas organizados para a sua rotina.'],
] as const
const EDGES = [
  [Palette, 'Design personalizado', 'Sem modelos prontos.'],
  [Smartphone, 'Responsivo', 'Celular, tablet e computador.'],
  [Search, 'SEO', 'Pronto para ser encontrado.'],
  [MessageCircle, 'WhatsApp', 'Contato com um toque.'],
  [Gauge, 'Desempenho', 'Carregamento leve e fluido.'],
  [Target, 'Conversão', 'Cada seção leva ao contato.'],
] as const
const STEPS = [
  [Discover, 'Conversa', 'Você conta o que precisa e alinhamos o que o site vai entregar.'],
  [PenTool, 'Proposta visual', 'Você acompanha o design pensado para o seu negócio.'],
  [Code2, 'Desenvolvimento', 'O site ganha vida, rápido e responsivo.'],
  [CheckCheck, 'Revisão', 'Confiro navegação, links e contato antes de publicar.'],
  [Launch, 'Publicação', 'Seu site no ar, pronto para receber clientes.'],
] as const

export function Capabilities() {
  return (
    <section id="servicos" aria-labelledby="t-serv" className="grid gap-5 pt-4 lg:grid-cols-12 lg:gap-6">
      <Reveal className="lg:col-span-7">
        <p className="label">O que posso desenvolver</p>
        <h2 id="t-serv" className="h-display mt-2 text-4xl sm:text-5xl"><span className="metal">Serviços</span></h2>
        <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {SERVICES.map(([Icon, t, d]) => (
            <li key={t} className="flex gap-4">
              <Icon size={26} strokeWidth={1.3} className="mt-0.5 shrink-0 text-paper/80" aria-hidden />
              <div><h3 className="text-sm font-semibold uppercase tracking-[.12em]">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-mute">{d}</p></div>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5">
        <div className="panel p-5">
          <p className="label">Diferenciais</p>
          <ul className="mt-3 divide-y divide-paper/10">
            {EDGES.map(([Icon, t, d]) => <li key={t} className="flex items-center gap-3 py-2.5 text-sm"><Icon size={16} strokeWidth={1.5} className="shrink-0 text-mute" aria-hidden /><span className="font-medium">{t}</span><span className="ml-auto text-right text-mute">{d}</span></li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}

export function About() {
  return (
    <Reveal>
      <section id="sobre" aria-labelledby="t-sobre" className="panel grid gap-6 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label">Sobre</p>
          <h2 id="t-sobre" className="h-display mt-2 text-4xl sm:text-5xl"><span className="metal">Cuidado do começo ao fim</span></h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-paper/75 sm:text-lg lg:col-span-6 lg:col-start-7">
          <p>Sou desenvolvedor web freelancer e crio sites institucionais e comerciais que fortalecem a presença digital de empresas e profissionais.</p>
          <p>Cada projeto nasce da identidade do negócio: layout responsivo, foco em desempenho e usabilidade, e uma apresentação que transmite confiança a quem visita.</p>
        </div>
      </section>
    </Reveal>
  )
}

export function Process() {
  return (
    <Reveal>
      <section aria-labelledby="t-proc" className="panel p-6 sm:p-8">
        <p className="label">Como funciona</p>
        <h2 id="t-proc" className="h-display mt-2 text-3xl sm:text-4xl"><span className="metal">Do papel ao ar</span></h2>
        <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {STEPS.map(([Icon, t, d], n) => (
            <li key={t} className={`flex flex-col ${n > 0 ? 'lg:border-l lg:border-paper/10 lg:pl-6' : ''} ${n < 4 ? 'lg:pr-6' : ''}`}>
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[.14em]"><span className="font-display text-xl text-mute">{n + 1}</span>{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
              <Icon size={26} strokeWidth={1.2} className="mt-4 text-paper/60" aria-hidden />
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  )
}
