import { useEffect } from 'react'
import { ExternalLink, X, MessageCircle } from 'lucide-react'
import type { Project } from '../data/projects'
import { whatsappLink } from '../config/site'

export default function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div role="dialog" aria-modal="true" aria-label={`Prévia de ${project.name}`} className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-sm" onClick={onClose}>
      <div className="flex flex-wrap items-center gap-3 border-b border-paper/10 px-4 py-3" onClick={e => e.stopPropagation()}>
        <div className="mr-auto"><p className="font-display text-lg font-semibold">{project.name}</p><p className="text-xs text-mute">{project.segment}</p></div>
        <a className="btn btn-ghost !px-4 !py-2 text-sm" href={project.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Abrir site original</a>
        <a className="btn btn-primary !px-4 !py-2 text-sm" href={whatsappLink(`Olá! Vi o projeto ${project.name} no seu portfólio e quero um site assim para meu negócio.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />Quero um site assim</a>
        <button onClick={onClose} aria-label="Fechar prévia" className="rounded-full border border-paper/20 p-2 hover:border-cobalt"><X size={18} /></button>
      </div>
      <div className="relative flex-1" onClick={e => e.stopPropagation()}>
        <iframe src={project.url} title={`Site completo ${project.name}`} className="h-full w-full border-0 bg-white" />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-mute">Se a prévia não carregar, use “Abrir site original”.</p>
      </div>
    </div>
  )
}
