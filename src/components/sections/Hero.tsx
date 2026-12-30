import foto from '@/assets/foto.jpg'
import { profile } from '@/data/profile'
import { Button } from '@/components/ui/Button'
import { PixelCloud, PixelMoon, PixelSkyline, PixelSun } from '@/components/PixelArt'
// Apresentação de tela cheia, só com o essencial: nome em letreiro cursivo, cargo e dois botões
// à esquerda; a foto grande à direita, em destaque; a cidade em pixel art é o fundo da cena.
// De dia a cena é um entardecer; de noite, neon.
export function Hero() {
  const [first, ...rest] = profile.name.split(' ')

  return (
    <>
    {/* Esfuma o fim da abertura até a cor do céu, para as duas telas virarem uma só */}
    <div aria-hidden="true" className="pointer-events-none relative z-10 h-0">
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[rgb(var(--sky-top))]" />
    </div>
    <section id="topo" className="hero-sky relative isolate flex min-h-[100svh] -scroll-mt-[4.5rem] flex-col overflow-hidden">
      {/* A cidade inteira faz parte do fundo da tela: fica ancorada embaixo, na proporção original
          (sem cortar o topo dos prédios), atrás do nome e da foto */}
      <PixelSkyline className="absolute bottom-0 left-1/2 -z-10 h-auto w-full min-w-[56rem] -translate-x-1/2" />

      <PixelSun className="anim-float absolute right-[4%] top-24 w-11 sm:right-[1.5%] sm:w-14 text-[#ffb59e] dark:hidden md:w-20" />
      <PixelMoon className="anim-float absolute right-[4%] top-24 hidden w-11 text-lua dark:block sm:right-[1.5%] sm:w-14 md:w-20" />
      <PixelCloud className="anim-drift absolute left-[42%] top-24 hidden w-24 sm:block text-white/80 dark:text-uva sm:w-32" />
      <PixelCloud className="anim-drift-slow absolute left-[3%] top-40 w-14 sm:left-[4%] sm:top-28 sm:w-20 text-white/70 dark:text-uva sm:w-28" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-7 px-4 pb-36 pt-24 text-center md:gap-10 md:pb-[clamp(5rem,10vw,9rem)] md:grid-cols-[1fr_auto] md:gap-14 md:text-left">
        <div className="grid justify-items-center gap-5 md:justify-items-start">
          <h1 className="neon-sign font-script text-[clamp(4.5rem,13vw,11rem)] leading-[0.95]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="block">{first}</span>
            <span aria-hidden="true" className="block">{rest.join(' ')}</span>
          </h1>
          <p className="max-w-[19rem] text-balance font-pixel text-2xl leading-tight sm:max-w-none sm:text-4xl">{profile.role}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4 md:justify-start">
            <Button href="#projetos">Ver projetos</Button>
            <Button href={profile.resume} variant="outline" className="!bg-bg" target="_blank" rel="noopener noreferrer">Baixar currículo</Button>
          </div>
        </div>

        {/* A foto é o destaque: grande, com moldura neon. No celular ela vem primeiro, entre a nuvem e a lua */}
        <img
          src={foto}
          alt={`Foto de ${profile.name}`}
          width={448}
          height={448}
          className="order-first mx-auto aspect-square w-[min(56vw,15rem)] sm:w-80 md:order-none border-2 border-accent object-cover object-[center_30%] shadow-[8px_8px_0_0_rgb(var(--accent)/0.5),0_0_70px_rgb(var(--glow)/0.45)] md:shadow-[12px_12px_0_0_rgb(var(--accent)/0.5),0_0_70px_rgb(var(--glow)/0.45)] md:mx-0 md:w-[24rem] lg:w-[28rem]"
        />
      </div>

    </section>
    </>
  )
}
