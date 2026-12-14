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
      className="m-auto w-[min(95vw,40rem)] rounded-2xl border border-line bg-surface p-0 text-fg backdrop:bg-black/70"
    >
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
        <h3 className="font-bold">Posts · {title}</h3>
        <button type="button" onClick={onClose} aria-label="Fechar galeria" className="rounded-lg p-1 hover:bg-surface2">
          <X size={20} />
        </button>
      </div>

      <div role="tablist" aria-label="Carrosséis" className="flex flex-wrap gap-2 px-4 pt-3">
        {sets.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === setIndex}
            onClick={() => pickSet(i)}
            className="rounded-full border-[1.5px] border-line px-3 py-1 text-xs aria-selected:border-accent aria-selected:bg-accent aria-selected:text-accent-ink"
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="relative flex items-center justify-center px-4 py-3">
        <button type="button" onClick={() => go(-1)} aria-label="Slide anterior" className="absolute left-1 z-10 rounded-full bg-surface/90 p-1.5 shadow hover:bg-surface2 sm:left-2">
          <ChevronLeft size={22} />
        </button>
        <img
          key={current.slides[slide]}
          src={current.slides[slide]}
          alt={`${current.title}, slide ${slide + 1} de ${total}`}
          className="max-h-[70vh] w-auto max-w-full rounded-lg border border-line object-contain"
        />
        <button type="button" onClick={() => go(1)} aria-label="Próximo slide" className="absolute right-1 z-10 rounded-full bg-surface/90 p-1.5 shadow hover:bg-surface2 sm:right-2">
          <ChevronRight size={22} />
        </button>
      </div>

      <p className="pb-4 text-center text-xs text-muted" aria-live="polite">
        {current.title} · {slide + 1} / {total}
      </p>
    </dialog>
  )
}
