import { profile } from '@/data/profile'
import type { ContactForm } from './schema'

// Plano B: abre o app de e-mail de quem está enviando, já preenchido.
export function openMailClient(data: ContactForm) {
  const subject = data.subject || `Contato pelo portfólio: ${data.name}`
  const body = `${data.message}\n\n${data.name} (${data.email})`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
