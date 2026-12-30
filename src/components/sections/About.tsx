import { profile } from '@/data/profile'
import { SleepingCat } from '@/components/SleepingCat'
// "Sobre mim": título em pixel, o texto à esquerda e o gatinho dormindo solto no cenário à direita.
export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="pixel-3d-sm mb-10 text-center font-pixel text-5xl leading-none sm:text-7xl">Sobre mim</h2>

      <div className="grid items-center gap-8 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-16 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-24">
        <SleepingCat className="mx-auto w-3/4 max-w-[17rem] md:order-2 md:w-full text-[#8452e0] dark:text-[#a57bf5] md:max-w-none" />
        <div className="grid max-w-prose gap-4 border-l-4 border-accent pl-5 text-lg text-muted sm:pl-7">
          {profile.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </div>

    </section>
  )
}
