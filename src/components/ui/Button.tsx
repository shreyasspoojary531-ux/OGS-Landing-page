import Link from 'next/link'
import React from 'react'

type ButtonVariant = 'primary' | 'secondary'

type BaseProps = {
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
}

type LinkButtonProps = BaseProps & {
  href: string
  type?: never
  onClick?: never
  disabled?: never
}

type NativeButtonProps = BaseProps & {
  href?: never
  type?: 'button' | 'submit' | 'reset'
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
}

export type ButtonProps = LinkButtonProps | NativeButtonProps

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent)] text-[var(--color-accent-ink)] border border-[var(--color-accent)] hover:opacity-90',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-ink-muted)]',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, className = '' } = props
  const classes =
    `inline-flex items-center justify-center rounded-[6px] px-4 py-2.5 text-sm font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`.trim()

  if ('href' in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {children}
    </button>
  )
}
