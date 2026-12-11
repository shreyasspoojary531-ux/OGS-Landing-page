import Link from 'next/link'
import React from 'react'

import { MarkdocContent } from '@/components/content/MarkdocContent'
import { Button } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { RecordRow } from '@/components/ui/RecordRow'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'

export type CMSBlock = {
  discriminant: string
  value: Record<string, unknown>
}

type BlockRendererProps = {
  blocks: ReadonlyArray<CMSBlock>
  projects?: ReadonlyArray<{
    slug: string
    code: string
    title: string
    status: string
    vertical: string
    featured?: boolean | null
    shortDescription?: string | null
  }>
  people?: ReadonlyArray<{
    slug: string
    entry: {
      name: string
      designation: string
      group: string
      bio?: string | null
    }
  }>
}

export function BlockRenderer({
  blocks,
  projects = [],
  people = [],
}: BlockRendererProps) {
  if (!blocks || blocks.length === 0) return null

  return (
    <div className="space-y-12">
      {blocks.map((block, index) => {
        const val = block.value

        if (block.discriminant === 'richText') {
          const heading = typeof val.heading === 'string' ? val.heading : null
          return (
            <div key={index} className="max-w-[68ch] space-y-3">
              {heading && (
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              )}
              <MarkdocContent source={val.body as { node: unknown }} />
            </div>
          )
        }

        if (block.discriminant === 'textWithMedia') {
          const heading = typeof val.heading === 'string' ? val.heading : null
          const image = typeof val.image === 'string' ? val.image : null
          const alt = typeof val.alt === 'string' ? val.alt : null
          const pos = val.mediaPosition === 'left' ? 'left' : 'right'

          return (
            <div key={index} className="grid items-start gap-8 md:grid-cols-12">
              <div
                className={`space-y-3 md:col-span-6 ${pos === 'left' ? 'md:order-2' : 'md:order-1'}`}
              >
                {heading && (
                  <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
                )}
                <MarkdocContent source={val.body as { node: unknown }} />
              </div>
              <div className={`md:col-span-6 ${pos === 'left' ? 'md:order-1' : 'md:order-2'}`}>
                <MediaFrame src={image} alt={alt} />
              </div>
            </div>
          )
        }

        if (block.discriminant === 'projectList') {
          const heading = typeof val.heading === 'string' ? val.heading : 'Projects'
          const filterVertical = typeof val.vertical === 'string' ? val.vertical : null
          const featuredOnly = Boolean(val.featuredOnly)
          const selected = Array.isArray(val.projects)
            ? val.projects.filter((s): s is string => typeof s === 'string')
            : []

          const list =
            selected.length > 0
              ? projects.filter((p) => selected.includes(p.slug))
              : projects.filter((p) => {
                  if (filterVertical && p.vertical !== filterVertical) return false
                  if (featuredOnly && !p.featured) return false
                  return true
                })

          if (list.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              <div>
                {list.map((p) => (
                  <RecordRow
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    code={p.code}
                    title={p.title}
                    summary={p.shortDescription}
                    status={p.status}
                  />
                ))}
              </div>
            </div>
          )
        }

        if (block.discriminant === 'peopleList') {
          const heading = typeof val.heading === 'string' ? val.heading : 'Team'
          const group = typeof val.group === 'string' ? val.group : 'all'
          const selected = Array.isArray(val.people)
            ? val.people.filter((s): s is string => typeof s === 'string')
            : []

          const list =
            selected.length > 0
              ? people.filter((p) => selected.includes(p.slug))
              : people.filter((p) => group === 'all' || p.entry.group === group)

          if (list.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {list.map((p) => (
                  <div key={p.slug} className="py-4">
                    <p className="font-medium text-[var(--color-ink)]">{p.entry.name}</p>
                    <p className="text-sm text-[var(--color-ink-muted)]">{p.entry.designation}</p>
                    {p.entry.bio && (
                      <p className="mt-1 max-w-[68ch] text-sm text-[var(--color-ink-muted)]">
                        {p.entry.bio}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        }

        if (block.discriminant === 'definitionList') {
          const heading = typeof val.heading === 'string' ? val.heading : null
          const items = Array.isArray(val.items)
            ? (val.items as Array<{ label?: string; value?: string }>)
            : []
          if (items.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              {heading && (
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              )}
              <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {items.map((item, idx) => (
                  <div key={idx} className="grid gap-2 py-4 md:grid-cols-12">
                    <dt className="text-sm font-medium text-[var(--color-ink)] md:col-span-4">
                      {item.label}
                    </dt>
                    <dd className="max-w-[68ch] text-sm text-[var(--color-ink-muted)] md:col-span-8">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )
        }

        if (block.discriminant === 'callToAction') {
          const heading = typeof val.heading === 'string' ? val.heading : ''
          const summary = typeof val.summary === 'string' ? val.summary : null
          const actionLabel = typeof val.actionLabel === 'string' ? val.actionLabel : ''
          const actionUrl = typeof val.actionUrl === 'string' ? val.actionUrl : '/'

          return (
            <div
              key={index}
              className="flex flex-col justify-between gap-6 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:flex-row md:items-center"
            >
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
                {summary && (
                  <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">{summary}</p>
                )}
              </div>
              <Button href={actionUrl} variant="primary">
                {actionLabel}
              </Button>
            </div>
          )
        }

        if (block.discriminant === 'timeline') {
          const heading = typeof val.heading === 'string' ? val.heading : null
          const entries = Array.isArray(val.entries)
            ? (val.entries as Array<{ dateLabel?: string; title?: string; description?: string }>)
            : []
          if (entries.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              {heading && (
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              )}
              <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {entries.map((entry, idx) => (
                  <li key={idx} className="grid gap-2 py-4 md:grid-cols-12">
                    <span className="text-sm font-medium text-[var(--color-accent)] md:col-span-3">
                      {entry.dateLabel}
                    </span>
                    <div className="space-y-1 md:col-span-9">
                      <p className="font-medium text-[var(--color-ink)]">{entry.title}</p>
                      {entry.description && (
                        <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">
                          {entry.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )
        }

        if (block.discriminant === 'faq') {
          const heading = typeof val.heading === 'string' ? val.heading : 'Questions'
          const items = Array.isArray(val.items)
            ? (val.items as Array<{ question?: string; answer?: { node: unknown } }>)
            : []
          if (items.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {items.map((item, idx) => (
                  <details key={idx} className="py-4">
                    <summary className="cursor-pointer font-medium text-[var(--color-ink)]">
                      {item.question}
                    </summary>
                    <div className="mt-3 max-w-[68ch]">
                      <MarkdocContent source={item.answer} />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )
        }

        if (block.discriminant === 'partnerList') {
          const heading = typeof val.heading === 'string' ? val.heading : 'Partners'
          const partners = Array.isArray(val.partners)
            ? (
                val.partners as Array<{
                  name?: string
                  logo?: string | null
                  alt?: string | null
                  url?: string | null
                  permissionGranted?: boolean
                }>
              ).filter((p) => Boolean(p?.permissionGranted && p?.name))
            : []

          if (partners.length === 0) return null

          return (
            <div key={index} className="space-y-4">
              <h2 className="text-xl font-semibold text-[var(--color-ink)]">{heading}</h2>
              <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {partners.map((partner, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-4">
                      {partner.logo && (
                        <div className="w-24">
                          <MediaFrame src={partner.logo} alt={partner.alt} width={160} height={60} />
                        </div>
                      )}
                      <span className="font-medium text-[var(--color-ink)]">{partner.name}</span>
                    </div>
                    {partner.url && (
                      <SiteLink href={partner.url} external>
                        Website
                      </SiteLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        }

        return null
      })}
    </div>
  )
}

export function VerticalProjectLink({
  slug,
  code,
  title,
  status,
}: {
  slug: string
  code: string
  title: string
  status: string
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] py-3 hover:bg-[var(--color-surface)]"
    >
      <div className="flex items-center gap-3">
        <span className="font-code text-xs text-[var(--color-accent)]">{code}</span>
        <span className="text-sm font-medium text-[var(--color-ink)]">{title}</span>
      </div>
      <StatusLabel status={status} />
    </Link>
  )
}
