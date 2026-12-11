import Image from 'next/image'
import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Leadership',
  description: 'Leadership team at OGS Softwares.',
  pathname: '/leadership',
})

const GROUPS = [
  { key: 'founder-ceo', heading: 'Founder and CEO' },
  { key: 'co-founder', heading: 'Co-founders' },
  { key: 'director', heading: 'Directors' },
  { key: 'executive', heading: 'Executives' },
] as const

export default async function LeadershipPage() {
  const siteData = await getSiteData()
  const isDev = process.env.NODE_ENV !== 'production'

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Leadership', pathname: '/leadership' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Leadership
        </h1>
      </SectionWrapper>

      {siteData.people.length === 0 ? (
        isDev && (
          <SectionWrapper>
            <MissingMarker item="Leadership entries" target="content/people/" />
          </SectionWrapper>
        )
      ) : (
        GROUPS.map((group) => {
          const members = siteData.people.filter((p) => p.entry.group === group.key)
          if (members.length === 0) return null

          return (
            <SectionWrapper key={group.key} heading={group.heading}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {members.map(({ slug, entry }) => (
                  <article
                    key={slug}
                    className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                  >
                    {entry.photo?.image && (
                      <div className="overflow-hidden rounded-[6px] border border-[var(--color-border)]">
                        <Image
                          src={entry.photo.image}
                          alt={entry.photo.alt || entry.name}
                          width={480}
                          height={480}
                          className="aspect-square w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                        {entry.name}
                      </h3>
                      <p className="text-sm text-[var(--color-accent)]">{entry.designation}</p>
                    </div>
                    {entry.bio && (
                      <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">
                        {entry.bio}
                      </p>
                    )}
                    {entry.links && entry.links.length > 0 && (
                      <ul className="flex flex-wrap gap-4 pt-1 text-sm">
                        {entry.links.map((link) => (
                          <li key={link.url}>
                            <SiteLink href={link.url} external>
                              {link.label}
                            </SiteLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </SectionWrapper>
          )
        })
      )}
    </PageShell>
  )
}
