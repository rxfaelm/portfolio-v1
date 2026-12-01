import type { ReactNode } from 'react'
import { useEffects } from '../lib/useEffects'
import SpotlightCard from './reactbits/SpotlightCard'
// SpotlightCard (React Bits) só em desktop com mouse; no celular/tablet vira um card estático (zero custo de JS).
export default function FxCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const fx = useEffects()
  if (fx) return <SpotlightCard flare={false} className={className}>{children}</SpotlightCard>
  return <div className={`relative border border-paper/10 bg-paper/[.04] ${className}`}>{children}</div>
}
