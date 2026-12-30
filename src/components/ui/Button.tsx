import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline'
type Size = 'md' | 'sm'

// Botão de console: cantos retos e sombra deslocada que "afunda" ao clicar.
const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 font-pixel text-base tracking-wide shadow-[4px_4px_0_0_rgb(var(--accent)/0.45)] transition-[transform,box-shadow] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_rgb(var(--accent)/0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0'
const styles: Record<Variant, string> = {
  primary: 'border-accent bg-accent text-accent-ink',
  outline: 'border-accent bg-accent/10 text-fg hover:bg-accent/20',
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type NativeProps = ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
const sizes: Record<Size, string> = { md: 'px-5 py-3', sm: 'min-h-11 px-3 py-2' }
type Props = (AnchorProps | NativeProps) & { variant?: Variant; size?: Size; children: ReactNode }

export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: Props) {
  const cls = `${base} ${sizes[size]} ${styles[variant]} ${className}`
  if ('href' in rest && rest.href) {
    return <a className={cls} {...(rest as AnchorProps)}>{children}</a>
  }
  return <button className={cls} {...(rest as NativeProps)}>{children}</button>
}
