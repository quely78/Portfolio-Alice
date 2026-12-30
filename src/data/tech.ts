import {
  BookOpen, Boxes, CodeXml, Component, Gamepad2, ListTodo, MonitorSmartphone, Palette, Server, Timer, Lightbulb,
} from 'lucide-react'
import type { TechGroup } from '@/types'

// Logos guardadas no próprio projeto (public/tech), para não dependerem de sites de terceiros.
// Origem: Devicon v2.16.0 (licença MIT) e Simple Icons (CC0), nas cores oficiais das marcas.
const logo = (slug: string) => `/tech/${slug}.svg`

export const tech: TechGroup[] = [
  {
    title: 'Front-end e mobile',
    icon: MonitorSmartphone,
    items: [
      { name: 'React', logo: logo('react') },
      { name: 'React Native', logo: logo('react') },
      { name: 'Expo', logo: logo('expo'), invertDark: true },
      { name: 'Vite', logo: logo('vitejs') },
      { name: 'Tailwind', logo: logo('tailwindcss') },
      { name: 'TanStack Query', logo: logo('reactquery') },
      { name: 'Zustand', icon: Boxes },
      { name: 'React Hook Form', logo: logo('reacthookform') },
      { name: 'Zod', logo: logo('zod') },
      { name: 'HTML', logo: logo('html5') },
      { name: 'CSS', logo: logo('css3') },
    ],
  },
  {
    title: 'Back-end e dados',
    icon: Server,
    items: [
      { name: 'Firebase', logo: logo('firebase') },
      { name: 'Python', logo: logo('python') },
      { name: 'pytest', logo: logo('pytest') },
      { name: 'Google Maps API', logo: logo('googlemaps') },
      { name: 'Git', logo: logo('git') },
      { name: 'GitHub', logo: logo('github') },
      { name: 'Vercel', logo: logo('vercel'), invertDark: true },
    ],
  },
  {
    title: 'Produto e design',
    icon: Lightbulb,
    items: [
      { name: 'Backlog', icon: ListTodo },
      { name: 'Sprints', icon: Timer },
      { name: 'User stories', icon: BookOpen },
      { name: 'Gherkin', logo: logo('cucumber') },
      { name: 'Design system', icon: Component },
      { name: 'Identidade visual', icon: Palette },
      { name: 'Protótipos em HTML', icon: CodeXml },
    ],
  },
  {
    title: 'Arte e jogos',
    icon: Gamepad2,
    items: [
      { name: 'Illustrator', logo: logo('illustrator') },
      { name: 'Photoshop', logo: logo('photoshop') },
      { name: 'Krita', logo: logo('krita') },
      { name: 'Construct 3', logo: logo('construct3') },
      { name: 'GameMaker', logo: logo('gamemaker'), invertDark: true },
    ],
  },
]
