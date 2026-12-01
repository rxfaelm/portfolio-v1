import { MotionConfig } from 'motion/react'
import { useEffects } from './lib/useEffects'
import ClickSpark from './components/reactbits/ClickSpark'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Projects from './components/Projects'
import { Capabilities, About, Process } from './components/Sections'
import { Contact, FloatingWhatsApp } from './components/Contact'

export default function App() {
  const fx = useEffects()
  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark disabled={!fx} sparkColor="#d7dbe3" sparkCount={8} sparkRadius={18} duration={500}>
        <Hero />
        <main id="conteudo" className="mx-auto max-w-[1280px] space-y-5 px-4 pb-6 sm:px-6 lg:space-y-6 lg:px-10">
          <Stats /><Projects /><Capabilities /><About /><Process /><Contact />
        </main>
        <FloatingWhatsApp />
      </ClickSpark>
    </MotionConfig>
  )
}
