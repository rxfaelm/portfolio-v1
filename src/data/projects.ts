export type Project = {
  id: string; name: string; segment: string; description: string
  url: string; accent: string; light?: boolean; tags: string[]
}
export const PROJECTS: Project[] = [
  { id: 'blackjack', name: 'Blackjack Barber Club', segment: 'Barbearia', url: 'https://blackjack-barber-club-hr96.vercel.app/', accent: '#121212',
    description: 'Site com identidade urbana para barbearia no centro de São Paulo: serviços em destaque e agendamento direto pelo WhatsApp.', tags: ['Identidade forte', 'Agendamento via WhatsApp'] },
  { id: 'vertice', name: 'Vértice Training Club', segment: 'Academia e treinamento', url: 'https://birrinha-d349.vercel.app/', accent: '#10120f',
    description: 'Presença digital para um clube de treinamento, com foco em método, espaço e acompanhamento personalizado.', tags: ['Institucional', 'Foco em conversão'] },
  { id: 'birrinha', name: 'Restaurante da Birrinha', segment: 'Restaurante', url: 'https://birrinha-kujr.vercel.app/', accent: '#0a0a0a',
    description: 'Site para restaurante em Araguaína, TO, pensado para o celular, com buffet livre e pedidos pelo WhatsApp.', tags: ['Mobile first', 'Pedidos via WhatsApp'] },
  { id: 'atelier', name: 'Atelier Studio', segment: 'Arquitetura e interiores', url: 'https://architecture-studio-three.vercel.app/', accent: '#f4f2ed', light: true,
    description: 'Site editorial para escritório de arquitetura, com projetos residenciais, comerciais e de interiores apresentados com calma e luz.', tags: ['Editorial', 'Portfólio visual'] },
]
