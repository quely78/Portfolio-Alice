// Título de seção em pixel, centralizado, com uma linha tracejada de cada lado.
export function SectionTitle({ title }: { title: string }) {
  const line = 'hidden h-[2px] flex-1 sm:block bg-[repeating-linear-gradient(90deg,rgb(var(--accent))_0_10px,transparent_10px_16px)] opacity-70'
  return (
    <div className="mb-10 flex items-center justify-center gap-5">
      <span aria-hidden="true" className={line} />
      <h2 className="pixel-3d-sm text-center font-pixel text-[clamp(1.75rem,8.4vw,2.25rem)] leading-none sm:shrink-0 sm:text-6xl">{title}</h2>
      <span aria-hidden="true" className={line} />
    </div>
  )
}
