import Link from 'next/link'
import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { Button } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Projects',
  description: 'Portfolio of OGS Softwares projects across gaming, software, AI, and enterprise.',
  pathname: '/projects',
})

type ProjectsPageProps = {
  searchParams: Promise<{
    vertical?: string
    status?: string
    platform?: string
  }>
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const filters = await searchParams
  const siteData = await getSiteData()
  const isDev = process.env.NODE_ENV !== 'production'

  const verticalFilter = filters.vertical?.trim() || ''
  const statusFilter = filters.status?.trim() || ''
  const platformFilter = filters.platform?.trim() || ''

  const filtered = siteData.projects.filter((p) => {
    if (verticalFilter && p.vertical !== verticalFilter) return false
    if (statusFilter && p.status !== statusFilter) return false
    if (platformFilter && !p.platforms.includes(platformFilter)) return false
    return true
  })

  const completed = filtered.filter((p) => p.status === 'live')
  const ongoing = filtered.filter(
    (p) => p.status === 'in-development' || p.status === 'in-testing',
  )
  const upcoming = filtered.filter((p) => p.status === 'planned' || p.status === 'on-hold')

  const verticalNameBySlug = new Map(siteData.verticals.map((v) => [v.slug, v.entry.name]))

  const groups = [
    { heading: 'Completed', items: completed },
    { heading: 'Ongoing', items: ongoing },
    { heading: 'Upcoming', items: upcoming },
  ] as const

  const hasFilters = Boolean(verticalFilter || statusFilter || platformFilter)

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Projects', pathname: '/projects' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Projects
        </h1>
        <p className="mt-4 max-w-[68ch] text-base text-[var(--color-ink-muted)]">
          Filter projects by vertical, delivery stage, or target platform.
        </p>

        <form method="GET" action="/projects" className="mt-8 grid gap-4 md:grid-cols-4 md:items-end">
          <div className="space-y-1.5">
            <label htmlFor="filter-vertical" className="block text-xs font-medium text-[var(--color-ink-muted)]">
              Vertical
            </label>
            <select
              id="filter-vertical"
              name="vertical"
              defaultValue={verticalFilter}
              className="w-full rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)]"
            >
              <option value="">All verticals</option>
              {siteData.verticals.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.entry.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-status" className="block text-xs font-medium text-[var(--color-ink-muted)]">
              Status
            </label>
            <select
              id="filter-status"
              name="status"
              defaultValue={statusFilter}
              className="w-full rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)]"
            >
              <option value="">All statuses</option>
              <option value="live">Live</option>
              <option value="in-testing">In testing</option>
              <option value="in-development">In development</option>
              <option value="planned">Planned</option>
              <option value="on-hold">On hold</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-platform" className="block text-xs font-medium text-[var(--color-ink-muted)]">
              Platform
            </label>
            <select
              id="filter-platform"
              name="platform"
              defaultValue={platformFilter}
              className="w-full rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)]"
            >
              <option value="">All platforms</option>
              {siteData.platforms.map((pl) => (
                <option key={pl.slug} value={pl.slug}>
                  {pl.entry.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" variant="primary">
              Apply filters
            </Button>
            {hasFilters && <SiteLink href="/projects">Reset</SiteLink>}
          </div>
        </form>
      </SectionWrapper>

      {siteData.projects.length === 0 ? (
        isDev && (
          <SectionWrapper>
            <MissingMarker item="Published project records" target="content/projects/" />
          </SectionWrapper>
        )
      ) : filtered.length === 0 ? (
        <SectionWrapper>
          <p className="text-sm text-[var(--color-ink-muted)]">
            No published projects match the selected filters.
          </p>
        </SectionWrapper>
      ) : (
        groups.map((group) => {
          if (group.items.length === 0) return null
          return (
            <SectionWrapper key={group.heading} heading={`${group.heading} (${group.items.length})`}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((project) => {
                  const shot = project.screenshots[0]
                  const verticalName =
                    verticalNameBySlug.get(project.vertical) ?? project.vertical

                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="block space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors duration-150 hover:border-[var(--color-ink-muted)]"
                    >
                      <MediaFrame
                        src={shot?.image}
                        alt={shot?.alt}
                        fallbackCode={project.code}
                        fallbackLabel={verticalName}
                      />
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-code text-xs font-medium text-[var(--color-accent)]">
                            {project.code}
                          </span>
                          <StatusLabel status={project.status} />
                        </div>
                        <h3 className="text-lg font-medium text-[var(--color-ink)]">
                          {project.title}
                        </h3>
                        {project.shortDescription && (
                          <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">
                            {project.shortDescription}
                          </p>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </SectionWrapper>
          )
        })
      )}
    </PageShell>
  )
}
