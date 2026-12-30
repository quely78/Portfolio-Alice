import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profile } from '@/data/profile'
import { contactSchema, type ContactForm } from '@/lib/schema'
import { openMailClient } from '@/lib/mailto'
import { canSendDirectly, sendMessage } from '@/lib/sendMessage'
import { Button } from '@/components/ui/Button'
import { WaveCanvas } from '@/components/WaveCanvas'

const field = 'w-full border-2 border-control bg-bg/70 px-3 py-2.5 text-fg placeholder:text-muted/80 focus:border-accent aria-[invalid=true]:border-danger'

// Erro fora do <label>, ligado ao campo por aria-describedby, com cor e prefixo próprios
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return <p id={id} role="alert" className="text-xs text-danger"><span className="font-bold">Erro:</span> {message}</p>
}

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) })
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle')

  async function onSubmit(data: ContactForm) {
    if (!canSendDirectly) return openMailClient(data)
    setStatus('idle')
    try {
      await sendMessage(data)
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }
  const items = [
    { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Telefone', value: profile.phone, href: profile.phoneHref },
    { label: 'LinkedIn', value: profile.name, href: profile.linkedin },
    { label: 'Currículo', value: 'Baixar PDF', href: profile.resume },
    { label: 'Localização', value: profile.city },
  ]

  return (
    // Tela aberta, de ponta a ponta, com as mesmas ondas da abertura ao fundo (sem quadro em volta).
    // As faixas de cima e de baixo esfumam até o fundo da página, para não haver linha entre as telas.
    <section id="contato" className="wave-sky relative isolate mt-8 overflow-hidden">
      <WaveCanvas horizonAt={0.7} className="absolute inset-0 -z-10 h-full w-full" />
      <div aria-hidden="true" className="scanlines absolute inset-0 -z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      <div className="relative mx-auto grid max-w-5xl gap-10 px-4 pb-56 pt-24 text-fg sm:pt-36 sm:pb-72 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-14">
        <div className="grid gap-5">
          <h2 className="pixel-3d font-pixel text-4xl leading-tight sm:text-5xl">
            Tem uma vaga ou um projeto? Vamos conversar.
          </h2>
          <ul className="mt-2 grid gap-4">
            {items.map((i) => (
              <li key={i.label} className="min-w-0 break-words">
                <p className="font-pixel text-sm text-accent-text">{i.label}</p>
                {i.href ? <a href={i.href} className="underline" {...(i.href.startsWith('http') || i.href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{i.value}</a> : <p>{i.value}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-2 border-control bg-surface/85 p-5 shadow-[6px_6px_0_0_rgb(var(--accent)/0.35)] backdrop-blur-sm sm:p-6">
          <h3 className="font-pixel text-2xl">Envie uma mensagem</h3>
          <p className="text-sm text-muted">
            {canSendDirectly ? 'Conta o que você precisa. Eu respondo no seu e-mail.' : 'Conta o que você precisa. O envio abre o seu app de e-mail já preenchido.'}
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3" noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid content-start gap-1">
                <label htmlFor="contato-nome" className="text-sm font-bold">Nome</label>
                <input id="contato-nome" autoComplete="name" className={field} placeholder="Seu nome" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'erro-nome' : undefined} {...register('name')} />
                <FieldError id="erro-nome" message={errors.name?.message} />
              </div>
              <div className="grid content-start gap-1">
                <label htmlFor="contato-email" className="text-sm font-bold">E-mail</label>
                <input id="contato-email" type="email" autoComplete="email" className={field} placeholder="seu@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'erro-email' : undefined} {...register('email')} />
                <FieldError id="erro-email" message={errors.email?.message} />
              </div>
            </div>
            <div className="grid gap-1">
              <label htmlFor="contato-assunto" className="text-sm font-bold">Assunto</label>
              <input id="contato-assunto" className={field} placeholder="Vaga, freela ou outro assunto" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'erro-assunto' : undefined} {...register('subject')} />
              <FieldError id="erro-assunto" message={errors.subject?.message} />
            </div>
            <div className="grid gap-1">
              <label htmlFor="contato-mensagem" className="text-sm font-bold">Mensagem</label>
              <textarea id="contato-mensagem" rows={4} className={field} placeholder="Descreva a vaga ou o projeto" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'erro-mensagem' : undefined} {...register('message')} />
              <FieldError id="erro-mensagem" message={errors.message?.message} />
            </div>
            <Button type="submit" disabled={isSubmitting} className="mx-auto mt-1 disabled:opacity-60">
              {isSubmitting ? 'Enviando…' : 'Enviar mensagem'}
            </Button>
            <p aria-live="polite" className="text-center text-sm">
              {status === 'sent' && 'Mensagem enviada! Obrigada, respondo em breve.'}
              {status === 'error' && (
                <>Não consegui enviar agora. Escreva direto para <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.</>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
