import { motion } from 'motion/react'
import type { ReactNode } from 'react'
// Entrada suave ao rolar (blur + deslocamento curto). Respeita prefers-reduced-motion via MotionConfig.
export default function Reveal({ children, delay = 0, className = '', y = 16 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div>
  )
}
