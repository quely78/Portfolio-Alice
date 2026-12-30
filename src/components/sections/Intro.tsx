import { useRef, type PointerEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { PixelCloud, PixelMoon, PixelSun } from '@/components/PixelArt'
import { WaveCanvas } from '@/components/WaveCanvas'
import { profile } from '@/data/profile'

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  )
}

export function Intro() {
  const titleRef = useRef<HTMLDivElement>(null)

  // Título inclina em 3D acompanhando o mouse
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = titleRef.current
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - rect.left) / rect.width - 0.5
    const dy = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-dy * 18}deg) rotateY(${dx * 24}deg)`
  }
  const onPointerLeave = () => {
    if (titleRef.current) titleRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }

  const pixelBtn =
    'border-2 border-accent bg-accent/15 px-4 py-2 font-pixel text-sm uppercase tracking-wider text-fg shadow-[4px_4px_0_0_rgb(var(--accent)/0.55)] transition-transform hover:-translate-y-0.5 hover:bg-accent/30 motion-reduce:transition-none sm:text-base'

  return (
    <section
      id="inicio"
      aria-label="Boas-vindas"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="wave-sky relative isolate flex min-h-[100svh] flex-col overflow-hidden text-fg"
    >
      <WaveCanvas className="absolute inset-0 -z-10 h-full w-full" />
      <PixelSun className="absolute right-[8%] top-[12%] -z-10 w-16 text-[#ffb59e] dark:hidden sm:w-24" />
      <PixelMoon className="absolute right-[8%] top-[12%] -z-10 hidden w-16 text-lua dark:block sm:w-24" />
      <PixelCloud className="absolute right-[14%] top-[22%] -z-10 w-24 text-white opacity-80 dark:text-uva sm:w-32" />
      <PixelCloud className="absolute left-[6%] top-[30%] -z-10 w-20 text-white opacity-60 dark:text-uva sm:w-28" />
      {/* Linhas de TV antiga por cima de tudo */}
      <div aria-hidden="true" className="scanlines absolute inset-0 -z-10" />

      <div className="flex items-center justify-between px-5 pt-5 font-pixel text-xs uppercase tracking-widest text-accent-text">
        <span><span className="text-accent">♥♥♥</span> Alice Sombra</span>
        <span>Portfólio · 2026</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-40 text-center">
        <div ref={titleRef} className="transition-transform duration-200 ease-out [transform-style:preserve-3d] motion-reduce:transition-none">
          <p className="font-pixel text-xl uppercase tracking-[0.2em] text-accent-text sm:text-3xl">
            <span className="text-accent">✦</span> Olá e <span className="text-accent">✦</span>
          </p>
          <p
            className="intro-title mt-2 font-pixel text-6xl uppercase leading-none sm:text-7xl md:text-8xl">
            Boas-vindas
          </p>
        </div>

        <p className="font-pixel text-xl text-accent-text dark:text-lua sm:text-2xl">{profile.name}, {profile.role.toLowerCase()}</p>

        <div className="flex items-center gap-6 text-accent sm:gap-10" aria-hidden="true">
          <Sparkle className="h-7 w-7 animate-pulse motion-reduce:animate-none" />
          <Sparkle className="h-11 w-11 animate-pulse text-accent-text dark:text-rosa [animation-delay:300ms] motion-reduce:animate-none" />
          <Sparkle className="h-7 w-7 animate-pulse [animation-delay:600ms] motion-reduce:animate-none" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#topo" className={pixelBtn}>Me conhecer</a>
          <a href="#projetos" className={pixelBtn}>Ver projetos</a>
        </div>
      </div>

      <a
        href="#topo"
        aria-label="Ir para a apresentação"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-accent-text motion-reduce:animate-none"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
