import type { ReactNode } from 'react'
import { whatsappLink } from '../config'
import { WhatsAppIcon } from './WhatsAppIcon'

type Props = {
  message: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'quiet'
  className?: string
}

const styles = {
  solid: 'bg-espresso text-linen hover:bg-rose',
  outline: 'border border-espresso/25 text-espresso hover:border-espresso hover:bg-espresso hover:text-linen',
  quiet: 'text-espresso',
}

export function WhatsAppButton({ message, children, variant = 'solid', className = '' }: Props) {
  if (variant === 'quiet') {
    return (
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-3 py-2 ${className}`}
      >
        <WhatsAppIcon className="size-4 text-rose" />
        <span className="label relative">
          {children}
          <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-30 bg-rose transition-transform duration-700 ease-silk group-hover:scale-x-100" />
        </span>
      </a>
    )
  }
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 transition-colors duration-500 ease-silk ${styles[variant]} ${className}`}
    >
      <WhatsAppIcon className="size-[1.05rem] transition-transform duration-500 ease-silk group-hover:-rotate-12" />
      <span className="label">{children}</span>
    </a>
  )
}
