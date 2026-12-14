import type { ContactForm } from './schema'

// Código do formulário no Formspree (final de https://formspree.io/f/xvkravpb).
// Não é segredo: ele aparece no site publicado de qualquer jeito.
// Dá para trocar sem mexer aqui definindo VITE_FORMSPREE_ID no .env ou na Vercel.
// Se ficar vazio, o formulário volta a abrir o app de e-mail (veja mailto.ts).
const formspreeId = (import.meta.env.VITE_FORMSPREE_ID as string | undefined) || 'xvkravpb'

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
