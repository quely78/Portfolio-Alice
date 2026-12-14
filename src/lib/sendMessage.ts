import type { ContactForm } from './schema'

// Código do formulário no Formspree (formspree.io), definido em .env como VITE_FORMSPREE_ID.
// Sem ele, o formulário volta a abrir o app de e-mail (veja mailto.ts).
const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined

export const canSendDirectly = Boolean(formspreeId)

export async function sendMessage(data: ContactForm): Promise<void> {
  const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      _subject: data.subject || `Contato pelo portfólio: ${data.name}`,
      message: data.message,
    }),
  })
  if (!res.ok) throw new Error(`Formspree respondeu ${res.status}`)
}
