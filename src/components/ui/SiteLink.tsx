import Link from 'next/link'
import React from 'react'

type SiteLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'inline' | 'nav'
  external?: boolean
  className?: string
}

export function SiteLink({
  href,
  children,
  variant = 'inline',
  external = false,
  className = '',
}: SiteLinkProps) {
  const base =
    variant === 'nav'
      ? 'text-sm text-[var(--color-ink-muted)] transition-colors duration-150 hover:text-[var(--color-ink)]'
      : 'text-[var(--color-accent)] underline underline-offset-4 decoration-[var(--color-border)] transition-colors duration-150 hover:decoration-[var(--color-accent)]'

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${className}`.trim()}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={`${base} ${className}`.trim()}>
      {children}
    </Link>
  )
}
