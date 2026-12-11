import React from 'react'

type SectionWrapperProps = {
  id?: string
  heading?: string
  children: React.ReactNode
  bordered?: boolean
  className?: string
}

export function SectionWrapper({
  id,
  heading,
  children,
  bordered = true,
  className = '',
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`${bordered ? 'border-t border-[var(--color-border)]' : ''} py-16 md:py-24 ${className}`.trim()}
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 md:px-10">
        {heading && (
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[var(--color-ink)] md:text-3xl">
            {heading}
          </h2>
        )}
        {children}
      </div>
    </section>
  )
}
