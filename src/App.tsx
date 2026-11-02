import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Services, Edges } from './components/Sections'
import { Contact, FloatingWhatsApp } from './components/Contact'

export default function App() {
  return (<><Hero /><main><Projects /><About /><Services /><Edges /></main><Contact /><FloatingWhatsApp /></>)
}
