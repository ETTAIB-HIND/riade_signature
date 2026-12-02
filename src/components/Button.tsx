import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'ghost' | 'light' | 'dark'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ClassOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  className?: string
}

/** Classes de bouton, réutilisables sur un <Link> pour un rendu identique. */
export function buttonClass({ variant = 'primary', size = 'md', block = false, className = '' }: ClassOptions = {}): string {
  return ['btn', `btn--${variant}`, `btn--${size}`, block ? 'btn--block' : '', className]
    .filter(Boolean)
    .join(' ')
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  block?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  block = false,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, block, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="btn__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
