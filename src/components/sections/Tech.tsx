import { tech } from '@/data/tech'
import type { TechItem } from '@/types'
import { SectionTitle } from '@/components/ui/SectionTitle'

// Bloco de ferramenta: logo no canto de cima, nome embaixo, à esquerda.
function TechTile({ item }: { item: TechItem }) {
  const Icon = item.icon
  return (
    <li className="flex min-h-28 flex-col justify-between gap-4 border-2 border-line bg-surface p-4">
      {item.logo ? (
        <img src={item.logo} alt="" width={40} height={40} className={`size-10 shrink-0 object-contain ${item.invertDark ? 'dark:invert' : ''}`} />
      ) : Icon ? (
        <span className="grid size-10 shrink-0 place-items-center bg-accent/15 text-accent-text" aria-hidden="true">
          <Icon className="size-6" />
        </span>
      ) : null}
      <span className="text-sm font-bold">{item.name}</span>
    </li>
  )
}

// Um grupo por faixa: título e a grade de blocos embaixo.
export function Tech() {
  return (
    <section id="tecnologias" className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle title="Minhas tecnologias" />
      <div className="grid gap-14">
        {tech.map((g) => (
          <article key={g.title}>
            <div className="mb-4 border-b-2 border-dashed border-accent/40 pb-2">
              <h3 className="pixel-3d-sm font-pixel text-3xl leading-none sm:text-4xl">{g.title}</h3>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {g.items.map((i) => <TechTile key={i.name} item={i} />)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
