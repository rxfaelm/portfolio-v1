import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Services, Edges, Process } from './components/Sections'
import { Contact, FloatingWhatsApp } from './components/Contact'

export default function App() {
  return (<><Hero /><main id="conteudo"><Projects /><About /><Services /><Edges /><Process /></main><Contact /><FloatingWhatsApp /></>)
}
