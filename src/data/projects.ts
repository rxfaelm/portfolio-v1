export type Project = {
  id: string; name: string; segment: string; description: string
  url: string; accent: string; light?: boolean; tags: string[]; technologies: string[]
}
export const PROJECTS: Project[] = [
  { id: 'blackjack', name: 'Blackjack Barber Club', segment: 'Barbearia', url: 'https://blackjack-barber-club-hr96.vercel.app/', accent: '#121212',
    description: 'Para facilitar o agendamento na barbearia no centro de São Paulo, o site reúne serviços e equipe em uma página de identidade urbana, com agendamento direto pelo WhatsApp.', tags: ['Identidade forte', 'Agendamento via WhatsApp'], technologies: ['React', 'Vite'] },
  { id: 'vertice', name: 'Vértice Training Club', segment: 'Academia e treinamento', url: 'https://birrinha-d349.vercel.app/', accent: '#10120f',
    description: 'Para apresentar o clube antes da primeira visita, o site reúne método, espaços e informações sobre o acompanhamento personalizado, com agendamento de visitas.', tags: ['Institucional', 'Foco em conversão'], technologies: ['React', 'Vite'] },
  { id: 'birrinha', name: 'Restaurante da Birrinha', segment: 'Restaurante', url: 'https://birrinha-kujr.vercel.app/', accent: '#0a0a0a',
    description: 'Quem procura o restaurante em Araguaína, TO, pode consultar o buffet e o cardápio no celular e fazer pedidos pelo WhatsApp.', tags: ['Mobile first', 'Pedidos via WhatsApp'], technologies: ['React'] },
  { id: 'atelier', name: 'Atelier Studio', segment: 'Arquitetura e interiores', url: 'https://architecture-studio-three.vercel.app/', accent: '#f4f2ed', light: true,
    description: 'Para apresentar trabalhos de escalas diferentes, o portfólio editorial organiza projetos residenciais, comerciais e de interiores e dá espaço às fotografias.', tags: ['Editorial', 'Portfólio visual'], technologies: ['React', 'Vite'] },
]
