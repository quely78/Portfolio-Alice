import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'

const quick = [
  ['#topo', 'Início'], ['#sobre', 'Sobre'], ['#projetos', 'Projetos'], ['#experiencia', 'Experiência'], ['#tecnologias', 'Tecnologias'], ['#contato', 'Contato'],
]

const social = [
  [profile.github, 'GitHub'],
  [profile.linkedin, 'LinkedIn'],
  [`mailto:${profile.email}`, 'Enviar e-mail'],
]

const colTitle = 'mb-3 font-pixel text-lg text-accent-text'
const link = 'inline-flex items-center gap-1.5 py-1.5 font-bold hover:text-accent-text'

// Rodapé tradicional: nome e frase à esquerda, colunas de links rápidos e redes sociais à direita,
// e o nome gigante fechando a página.
export function Footer() {
  return (
    <footer className="overflow-hidden">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 px-4 pt-10 sm:gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="pixel-3d-sm font-pixel text-3xl leading-none">{profile.name}</p>
          <p className="mt-4 max-w-xs text-muted">
            Desenvolvedora front-end em Manaus. Crio interfaces e conduzo produtos do requisito à entrega.
          </p>
        </div>

        <nav aria-label="Links rápidos">
          <h2 className={colTitle}>Links rápidos</h2>
          <ul>
            {quick.map(([href, label]) => (
              <li key={href}><a href={href} className={link}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={colTitle}>Redes sociais</h2>
          <ul>
            {social.map(([href, label]) => (
              <li key={label}>
                <a href={href} className={link} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Nome gigante e apagado ocupando a largura toda da tela */}
      <p aria-hidden="true" className="mt-6 select-none whitespace-nowrap text-center font-script text-[18.5vw] leading-[1.15] text-accent/20">
        {profile.name}
      </p>

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 pb-6 font-pixel text-lg text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#topo" className="py-2 hover:text-accent-text">↑ Voltar ao topo</a>
      </div>
    </footer>
  )
}
