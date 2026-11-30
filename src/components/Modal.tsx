import { useEffect, useRef } from 'react'
import { ExternalLink, X, MessageCircle } from 'lucide-react'
import type { Project } from '../data/projects'
import { whatsappLink } from '../config/site'

export default function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    element?.showModal()
    closeButton.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog ref={dialog} aria-label={`Prévia de ${project.name}`} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none flex-col bg-ink text-paper open:flex"
      onCancel={event => { event.preventDefault(); onClose() }}>
      <div className="flex flex-wrap items-center gap-3 border-b border-paper/10 px-4 py-3">
        <div className="mr-auto"><p className="font-display text-lg font-semibold">{project.name}</p><p className="text-xs text-mute">{project.segment}</p></div>
        <a className="btn btn-ghost !px-4 !py-2 text-sm" href={project.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Abrir site original</a>
        <a className="btn btn-primary !px-4 !py-2 text-sm" href={whatsappLink(`Olá! Vi o projeto ${project.name} no seu portfólio e quero um site assim para meu negócio.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />Quero um site assim</a>
        <button ref={closeButton} type="button" onClick={onClose} aria-label="Fechar prévia" className="rounded-full border border-paper/20 p-2 hover:border-cobalt"><X size={18} /></button>
      </div>
      <div className="relative min-h-0 flex-1">
        <iframe src={project.url} title={`Site completo ${project.name}`} className="h-full w-full border-0 bg-white" />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-mute">Se a prévia não carregar, use “Abrir site original”.</p>
      </div>
    </dialog>
  )
}
