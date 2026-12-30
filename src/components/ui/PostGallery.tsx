import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PostSet } from '@/types'

interface Props {
  title: string
  sets: PostSet[]
  onClose: () => void
}

export function PostGallery({ title, sets, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [setIndex, setSetIndex] = useState(0)
  const [slide, setSlide] = useState(0)
  const current = sets[setIndex]
  const total = current.slides.length

  // Sem close() no cleanup: no StrictMode ele dispararia onClose e a galeria sumiria logo ao abrir.
  // Ao desmontar, o <dialog> sai do DOM e o modal é desfeito sozinho.
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const go = (delta: number) => setSlide((s) => (s + delta + total) % total)
  const pickSet = (i: number) => { setSetIndex(i); setSlide(0) }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Posts de ${title}`}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) onClose() }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      className="hud fixed inset-0 m-auto h-fit max-h-[95vh] w-[min(95vw,40rem)] overflow-auto p-0 text-fg backdrop:bg-black/75"
    >
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
        <h3 className="font-pixel text-xl">Posts de {title}</h3>
        <button type="button" onClick={onClose} aria-label="Fechar galeria" className="grid size-11 shrink-0 place-items-center border-2 border-transparent hover:border-accent">
          <X size={20} />
        </button>
      </div>

      <div role="group" aria-label="Carrosséis" className="flex flex-wrap gap-2 px-4 pt-3">
        {sets.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-pressed={i === setIndex}
            onClick={() => pickSet(i)}
            className="min-h-11 border-2 border-control px-3 py-1 font-pixel text-sm aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="relative flex items-center justify-center px-4 py-3">
        <button type="button" onClick={() => go(-1)} aria-label="Slide anterior" className="absolute left-1 z-10 grid size-11 place-items-center border-2 border-accent bg-surface/90 hover:bg-accent/20 sm:left-2">
          <ChevronLeft size={22} />
        </button>
        <img
          key={current.slides[slide]}
          src={current.slides[slide]}
          alt={`${current.title}, slide ${slide + 1} de ${total}`}
          className="max-h-[70vh] w-auto max-w-full border-2 border-line object-contain"
        />
        <button type="button" onClick={() => go(1)} aria-label="Próximo slide" className="absolute right-1 z-10 grid size-11 place-items-center border-2 border-accent bg-surface/90 hover:bg-accent/20 sm:right-2">
          <ChevronRight size={22} />
        </button>
      </div>

      <p className="pb-4 text-center font-pixel text-sm text-muted" aria-live="polite">
        {current.title}, {slide + 1} de {total}
      </p>
    </dialog>
  )
}
