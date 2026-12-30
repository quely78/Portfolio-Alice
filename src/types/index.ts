import type { LucideIcon } from 'lucide-react'

export type ProjectCategory = 'Front-end' | 'Full-stack' | 'Produto' | 'Design'

export interface Project {
  id: string
  name: string
  categories: ProjectCategory[]
  status: 'Em andamento' | 'Finalizado' | 'Em planejamento'
  role: string
  summary: string
  details: string[]
  stack: string[]
  links?: { case?: string; github?: string; site?: string }
  image?: { src: string; alt: string }
  /** Carrosséis de posts mostrados na galeria do card */
  gallery?: PostSet[]
}

export interface PostSet {
  title: string
  slides: string[]
}

export interface ExperienceItem {
  id: string
  group: 'experience' | 'education'
  period: string
  title: string
  organization: string
  location?: string
  description: string
  highlights?: string[]
}

export interface TechItem {
  name: string
  /** Caminho da logo oficial da tecnologia (public/tech) */
  logo?: string
  /** Ícone usado quando não existe logo (práticas, conceitos) */
  icon?: LucideIcon
  /** Logo toda preta, sem letras vazadas: fica branca no tema escuro */
  invertDark?: boolean
}

export interface TechGroup {
  title: string
  icon: LucideIcon
  items: TechItem[]
}
