import { experience } from '@/data/experience'
import type { ExperienceItem } from '@/types'
import { SectionTitle } from '@/components/ui/SectionTitle'
function Timeline({ items }: { items: ExperienceItem[] }) {
  // Coluna única: a linha fica à esquerda e a leitura desce em ordem, sem trocar de lado.
  // Em telas largas, cada cartão separa "quando e onde" (esquerda) de "o que fiz" (direita).
  return (
    <ol className="relative grid gap-6 before:absolute before:inset-y-1 before:left-3 before:w-0.5 before:bg-[repeating-linear-gradient(180deg,rgb(var(--accent)/0.6)_0_8px,transparent_8px_14px)]">
      {items.map((it) => (
        <li
          key={it.id}
          className="hud ml-8 grid gap-x-8 gap-y-3 p-4 after:absolute after:-left-[calc(1.25rem+8.5px)] after:top-7 after:h-3.5 after:w-3.5 after:rotate-45 after:bg-accent after:shadow-[0_0_0_5px_rgb(var(--bg)),0_0_14px_rgb(var(--glow)/0.8)] md:grid-cols-[13rem_1fr] md:p-6"
        >
          <div className="grid content-start gap-1">
            <p className="font-pixel text-lg text-accent-text">{it.period}</p>
            <p className="text-sm font-bold">{it.organization}</p>
            {it.location && <p className="text-xs text-muted">{it.location}</p>}
          </div>
          <div className="grid max-w-prose content-start gap-2">
            <h3 className="font-pixel text-2xl leading-tight">{it.title}</h3>
            <p className="text-sm text-muted">{it.description}</p>
            {it.highlights && (
              <ul className="mt-1 grid gap-1.5 text-sm">
                {it.highlights.map((h) => (
                  <li key={h} className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-accent">{h}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle title="Minha experiência" />
      <Timeline items={experience.filter((e) => e.group === 'experience')} />
      <h2 className="pixel-3d-sm mb-8 mt-16 text-center font-pixel text-3xl sm:text-4xl">Formação e comunidade</h2>
      <Timeline items={experience.filter((e) => e.group === 'education')} />
    </section>
  )
}
