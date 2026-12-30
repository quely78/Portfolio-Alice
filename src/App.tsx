import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Intro } from '@/components/sections/Intro'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Tech } from '@/components/sections/Tech'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { Contact } from '@/components/sections/Contact'

export default function App() {
  return (
    <>
      <a href="#topo" className="fixed left-3 top-3 z-50 -translate-y-20 border-2 border-accent bg-bg px-4 py-2 font-pixel text-base text-fg focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Intro />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Tech />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
