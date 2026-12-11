import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.verticals
    .filter((v) => v.entry.hasRoadmap)
    .map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const vertical = siteData.verticals.find((v) => v.slug === slug && v.entry.hasRoadmap)
  if (!vertical) {
    return buildMetadata({ title: 'Roadmap not found', pathname: `/verticals/${slug}/roadmap` })
  }
  return buildMetadata({
    title: `${vertical.entry.name} Roadmap`,
    description: `Project code registry and delivery progress for ${vertical.entry.name}.`,
    pathname: `/verticals/${slug}/roadmap`,
  })
}

export default async function VerticalRoadmapPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const vertical = siteData.verticals.find((v) => v.slug === slug)

  if (!vertical || !vertical.entry.hasRoadmap) {
    notFound()
  }

  const targetCount = siteData.siteSettings?.annualProjectTarget ?? 50
  const showUnassigned = siteData.siteSettings?.showUnassignedRoadmapSlots ?? true
  const verticalProjects = siteData.projects.filter((p) => p.vertical === slug)
  const platformNameBySlug = new Map(siteData.platforms.map((p) => [p.slug, p.entry.name]))

  const projectByCode = new Map(
    verticalProjects.map((p) => [p.code.trim().toUpperCase(), p]),
  )

  const prefix = slug === 'gaming' ? 'OG' : slug.slice(0, 2).toUpperCase()
  const slots = Array.from({ length: Math.max(0, targetCount) }, (_, idx) => {
    const code = `${prefix}-${String(idx + 1).padStart(3, '0')}`
    const project = projectByCode.get(code) ?? null
    return { code, project }
  })

  const visibleSlots = showUnassigned
    ? slots
    : slots.filter((slot) => slot.project !== null)

  const liveCount = verticalProjects.filter((p) => p.status === 'live').length
  const devCount = verticalProjects.filter(
    (p) => p.status === 'in-development' || p.status === 'in-testing',
  ).length
  const plannedCount = verticalProjects.filter((p) => p.status === 'planned').length

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: vertical.entry.name, pathname: `/verticals/${slug}` },
          { name: 'Roadmap', pathname: `/verticals/${slug}/roadmap` },
        ])}
      />
      <SectionWrapper bordered={false}>
        <div className="mb-4 text-xs text-[var(--color-ink-muted)]">
          <SiteLink href={`/verticals/${slug}`} variant="nav">
            {vertical.entry.name}
          </SiteLink>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          {vertical.entry.name} roadmap
        </h1>
        <p className="mt-4 max-w-[68ch] text-base text-[var(--color-ink-muted)]">
          Registry of {prefix}-001 through {prefix}-{String(targetCount).padStart(3, '0')}
          {siteData.siteSettings?.annualTargetYear
            ? ` for ${siteData.siteSettings.annualTargetYear}`
            : ''}
          .
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[var(--color-border)] py-5 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-[var(--color-ink-muted)]">Annual target</dt>
            <dd className="mt-1 text-2xl font-semibold text-[var(--color-ink)]">{targetCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--color-ink-muted)]">Live</dt>
            <dd className="mt-1 text-2xl font-semibold text-[var(--color-ink)]">{liveCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--color-ink-muted)]">In development</dt>
            <dd className="mt-1 text-2xl font-semibold text-[var(--color-ink)]">{devCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--color-ink-muted)]">Planned</dt>
            <dd className="mt-1 text-2xl font-semibold text-[var(--color-ink)]">{plannedCount}</dd>
          </div>
        </dl>
      </SectionWrapper>

      <SectionWrapper>
        {visibleSlots.length === 0 ? (
          <p className="text-sm text-[var(--color-ink-muted)]">
            No assigned projects are published on this roadmap yet.
          </p>
        ) : (
          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {visibleSlots.map(({ code, project }) => {
              if (!project) {
                return (
                  <div
                    key={code}
                    className="flex flex-wrap items-center justify-between gap-4 py-3 text-sm text-[var(--color-ink-muted)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-code text-xs">{code}</span>
                      <span>Reserved slot</span>
                    </div>
                  </div>
                )
              }

              const platforms = project.platforms
                .map((p) => platformNameBySlug.get(p) ?? p)
                .join(', ')

              return (
                <Link
                  key={code}
                  href={`/projects/${project.slug}`}
                  className="flex flex-wrap items-center justify-between gap-4 py-4 transition-colors duration-150 hover:bg-[var(--color-surface)] sm:px-3 sm:-mx-3 rounded-[4px]"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-code text-xs font-medium text-[var(--color-accent)]">
                      {code}
                    </span>
                    <span className="font-medium text-[var(--color-ink)]">{project.title}</span>
                    {platforms && (
                      <span className="text-xs text-[var(--color-ink-muted)]">{platforms}</span>
                    )}
                  </div>
                  <StatusLabel status={project.status} />
                </Link>
              )
            })}
          </div>
        )}
      </SectionWrapper>
    </PageShell>
  )
}
