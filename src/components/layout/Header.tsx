import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { profile } from '@/data/profile'

// Blocos observados para marcar a seção atual (a abertura e a apresentação limpam a marca)
const watched = ['#inicio', '#topo']

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#tecnologias', label: 'Tecnologias' },
  { href: '#contato', label: 'Contato' },
]

// Ícones sobrepostos: o sol aparece no tema claro e a lua no escuro.
const icon = 'h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none'

export function Header() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'claro' : 'escuro'
  const [menuOpen, setMenuOpen] = useState(false)

  const [active, setActive] = useState('')
  // O menu fica escondido enquanto a abertura está na tela, para ela emendar direto na apresentação
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const intro = document.querySelector('#inicio')
    if (!intro) { setShown(true); return }
    // Aparece quando a abertura já saiu de quase toda a tela (sobra só o terço de cima)
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { rootMargin: '-1px 0px -65% 0px' })
    io.observe(intro)
    return () => io.disconnect()
  }, [])

  // Marca no menu a seção que está cruzando o meio da tela
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`) },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const href of [...watched, ...links.map((l) => l.href)]) {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  // Fecha o menu do celular com Esc
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b border-accent/30 bg-bg/85 backdrop-blur transition-[transform,visibility] duration-300 motion-reduce:transition-none ${shown ? 'visible translate-y-0' : 'invisible -translate-y-full'}`}>
      {/* justify-between: nome à esquerda, links no meio, botão de tema no canto direito */}
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <a href="#topo" className="font-pixel text-xl text-fg"><span aria-hidden="true" className="text-accent-text">♥ </span>{profile.name.toLowerCase()}</a>

        <nav aria-label="Seções" className="hidden items-center gap-5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'location' : undefined}
              className="border-b-2 border-transparent py-2 font-pixel text-base text-muted hover:text-accent-text aria-[current]:border-accent aria-[current]:text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="menu-celular"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="grid size-11 shrink-0 place-items-center border-2 border-control text-accent-text hover:border-accent hover:bg-accent/10 md:hidden"
        >
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={`Mudar para o tema ${next}`}
          title={`Mudar para o tema ${next}`}
          className="relative grid size-11 shrink-0 place-items-center text-accent-text transition-colors hover:bg-accent/10"
        >
          <Sun aria-hidden="true" className={`${icon} col-start-1 row-start-1 rotate-0 scale-100 dark:-rotate-90 dark:scale-0`} />
          <Moon aria-hidden="true" className={`${icon} col-start-1 row-start-1 rotate-90 scale-0 dark:rotate-0 dark:scale-100`} />
        </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="menu-celular" aria-label="Menu de seções" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto grid max-w-5xl px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMenuOpen(false)} aria-current={active === l.href ? 'location' : undefined} className="block border-l-4 border-transparent px-3 py-3 font-pixel text-lg hover:bg-surface2 hover:text-accent-text aria-[current]:border-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
