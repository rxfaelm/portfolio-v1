import { Globe, Rocket, UtensilsCrossed, UserRound, FolderOpen, Settings2, Palette, Smartphone, Search, MessageCircle, Gauge, Target } from 'lucide-react'

const SERVICES = [
  [Globe, 'Sites institucionais', 'Apresente sua empresa e deixe seus serviços fáceis de encontrar.'],
  [Rocket, 'Landing pages', 'Dê a cada campanha uma página que facilite o próximo passo do cliente.'],
  [UtensilsCrossed, 'Sites para restaurantes e estabelecimentos', 'Mostre o cardápio, o endereço e as opções de pedido no celular.'],
  [UserRound, 'Sites para profissionais e prestadores de serviços', 'Explique como você trabalha e facilite pedidos de orçamento.'],
  [FolderOpen, 'Portfólios profissionais', 'Mostre seus melhores trabalhos com espaço para explicar cada projeto.'],
  [Settings2, 'Sistemas e funcionalidades personalizadas', 'Organize agendamentos, pedidos e outras tarefas em um sistema feito para a sua rotina.'],
] as const
const EDGES = [
  [Palette, 'Design personalizado', 'Identidade visual pensada para o seu negócio, sem modelos prontos.'],
  [Smartphone, 'Responsividade', 'Funciona bem em celular, tablet e computador.'],
  [Search, 'SEO e presença digital', 'Estrutura e metadados preparados para ser encontrado.'],
  [MessageCircle, 'Integração com WhatsApp', 'Seu cliente chega até você com um toque.'],
  [Gauge, 'Desempenho otimizado', 'Carregamento leve e navegação fluida.'],
  [Target, 'Pensado para conversão', 'Cada seção guia o visitante até o contato.'],
] as const

export function About() {
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-12 lg:px-10">
      <h2 id="t-sobre" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:col-span-5">Desenvolvimento web com cuidado do começo ao fim.</h2>
      <div className="space-y-5 text-lg text-paper/75 lg:col-span-6 lg:col-start-7">
        <p>Sou desenvolvedor web freelancer e crio sites institucionais e comerciais que fortalecem a presença digital de empresas e profissionais.</p>
        <p>Cada projeto nasce da identidade do negócio: layout responsivo, foco em desempenho e usabilidade, e uma apresentação que transmite confiança a quem visita.</p>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="servicos" aria-labelledby="t-serv" className="border-y border-paper/10 bg-ink2 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <h2 id="t-serv" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">O que posso desenvolver</h2>
        <ul className="mt-12 divide-y divide-paper/10 border-t border-paper/10">
          {SERVICES.map(([Icon, t, benefit]) => (
            <li key={t} className="flex items-start gap-4 py-5">
              <Icon className="shrink-0 text-cobalt" size={22} aria-hidden />
              <div>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{t}</h3>
                <p className="mt-1 max-w-[65ch] text-mute">{benefit}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Edges() {
  return (
    <section aria-labelledby="t-dif" className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
      <h2 id="t-dif" className="max-w-xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Diferenciais em cada entrega</h2>
      <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {EDGES.map(([Icon, t, d], n) => (
          <div key={t} className={n % 2 ? 'lg:translate-y-6' : ''}>
            <Icon className="text-cobalt" size={24} aria-hidden />
            <dt className="mt-3 font-display text-xl font-semibold">{t}</dt>
            <dd className="mt-1 text-paper/65">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Process() {
  return (
    <section aria-labelledby="t-processo" className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
      <h2 id="t-processo" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Como o site sai do papel</h2>
      <ol className="mt-8 grid list-decimal gap-6 border-t border-paper/15 pl-6 pt-6 marker:font-semibold marker:text-cobalt md:grid-cols-3 md:gap-10">
        <li><h3 className="font-display text-xl font-semibold">Conversa inicial</h3><p className="mt-1 text-mute">Você conta o que precisa e combinamos o que o site vai entregar.</p></li>
        <li><h3 className="font-display text-xl font-semibold">Design e desenvolvimento</h3><p className="mt-1 text-mute">Você acompanha a proposta visual e revisa o site antes de publicar.</p></li>
        <li><h3 className="font-display text-xl font-semibold">Publicação</h3><p className="mt-1 text-mute">Confiro a navegação, os links e o contato antes de colocar o site no ar.</p></li>
      </ol>
    </section>
  )
}
