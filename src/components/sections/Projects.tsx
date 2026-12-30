import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import type { Project, ProjectCategory } from '@/types'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Button } from '@/components/ui/Button'
import { PostGallery } from '@/components/ui/PostGallery'

const filters: ('Todos' | ProjectCategory)[] = ['Todos', 'Front-end', 'Full-stack', 'Produto', 'Design']

// Indicador de status: neon brilhando = em andamento, ameixa cheio = finalizado, só contorno = em planejamento
const statusColor: Record<Project['status'], string> = {
  'Em andamento': 'bg-neon shadow-[0_0_8px_#ff13f0]',
  Finalizado: 'bg-ameixa',
  'Em planejamento': 'border-2 border-rosa',
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  const [open, setOpen] = useState<string | null>(null)
  const [galleryId, setGalleryId] = useState<string | null>(null)
  const galleryProject = projects.find((p) => p.id === galleryId)
  const visible = projects.filter((p) => filter === 'Todos' || p.categories.includes(filter))

  return (
    <section id="projetos" className="mx-auto max-w-5xl px-4 py-16">
      <SectionTitle title="Meus projetos" />
      <div role="group" aria-label="Filtrar projetos" className="mb-8 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="min-h-11 border-2 border-control px-4 py-1.5 font-pixel text-base hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink aria-pressed:shadow-[3px_3px_0_0_rgb(var(--accent)/0.45)]"
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, idx) => {
          const expanded = open === p.id
          // Destino principal do projeto: é para onde a capa e a seta levam
          const main = p.links?.site
            ? { href: p.links.site, label: 'Ver site' }
            : p.links?.case
              ? { href: p.links.case, label: 'Ver case' }
              : p.links?.github
                ? { href: p.links.github, label: 'Ver no GitHub' }
                : null
          const cover = (
            <>
              {p.image ? (
                <img src={p.image.src} alt={p.image.alt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              ) : (
                <div className="dark relative grid aspect-[16/10] place-items-center overflow-hidden bg-noite" aria-hidden="true">
                  <div className="grid-floor absolute inset-x-[-50%] bottom-[-60%] top-1/2" />
                  <div className="scanlines absolute inset-0" />
                  <span className="pixel-3d relative font-pixel text-4xl text-creme">{p.name}</span>
                </div>
              )}
              {(main || p.gallery) && (
                <>
                  <span aria-hidden="true" className="absolute right-0 top-0 grid size-11 place-items-center border-b-2 border-l-2 border-accent bg-accent text-accent-ink">
                    <ArrowUpRight className="size-5" />
                  </span>
                  {/* Faixa que sobe ao passar o mouse ou focar */}
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-accent px-4 py-2.5 font-pixel text-lg text-accent-ink transition-transform duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">
                    {main ? main.label : 'Ver posts'}
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </>
              )}
            </>
          )
          const coverClass = 'group relative block w-full overflow-hidden border-2 border-line text-left hover:border-accent'
          return (
            <article key={p.id} className="flex flex-col">
              {main ? (
                <a href={main.href} target="_blank" rel="noopener noreferrer" className={coverClass}>{cover}</a>
              ) : p.gallery ? (
                <button type="button" onClick={() => setGalleryId(p.id)} className={coverClass}>{cover}</button>
              ) : (
                <div className={coverClass}>{cover}</div>
              )}

              <p className="mt-3 flex items-baseline justify-between gap-3 font-pixel text-lg text-accent-text">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <span className="text-right">{p.categories.join(' / ')}</span>
              </p>
              <h3 className="mt-1 font-pixel text-4xl leading-none">{p.name}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold"><span aria-hidden="true" className={`h-2 w-2 rotate-45 ${statusColor[p.status]}`} />{p.status}</span>
                <span className="text-muted">{p.role}</span>
              </p>
              <p className="mt-3 text-sm text-muted">{p.summary}</p>
              {expanded && (
                <ul className="mt-3 list-disc pl-5 text-sm text-muted">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
              )}
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => <li key={s} className="border border-accent/60 bg-accent/10 px-2 py-0.5 text-xs text-accent-text">{s}</li>)}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <Button variant="outline" size="sm" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : p.id)}>
                  {expanded ? 'Fechar' : 'Ver detalhes'}
                </Button>
                {p.gallery && <Button size="sm" onClick={() => setGalleryId(p.id)}>Ver posts</Button>}
                {p.links?.case && <Button href={p.links.case} size="sm" target="_blank" rel="noopener noreferrer">Case</Button>}
                {p.links?.github && <Button href={p.links.github} variant="outline" size="sm" target="_blank" rel="noopener noreferrer">GitHub</Button>}
                {p.links?.site && <Button href={p.links.site} variant="outline" size="sm" target="_blank" rel="noopener noreferrer">Site</Button>}
              </div>
            </article>
          )
        })}
      </div>
      {galleryProject?.gallery && (
        <PostGallery title={galleryProject.name} sets={galleryProject.gallery} onClose={() => setGalleryId(null)} />
      )}
    </section>
  )
}
