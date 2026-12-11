import { notFound } from 'next/navigation'
import React from 'react'

import { MarkdocContent } from '@/components/content/MarkdocContent'
import { PageShell } from '@/components/layout/PageShell'
import { VideoOnClick } from '@/components/projects/VideoOnClick'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { ProjectCodeTile } from '@/components/ui/ProjectCodeTile'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { getContentReader } from '@/lib/reader'
import { buildBreadcrumbJsonLd, buildMetadata, getSiteUrl, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const project = siteData.projects.find((p) => p.slug === slug)
  if (!project) {
    return buildMetadata({ title: 'Project not found', pathname: `/projects/${slug}` })
  }
  return buildMetadata({
    title: `${project.code} — ${project.title}`,
    description: project.shortDescription || undefined,
    pathname: `/projects/${slug}`,
    ogImage: project.screenshots[0]?.image,
  })
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const project = siteData.projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  const reader = getContentReader()
  const fullEntry = await reader.collections.projects.read(slug)
  const vertical = siteData.verticals.find((v) => v.slug === project.vertical)
  const platformNameBySlug = new Map(siteData.platforms.map((p) => [p.slug, p.entry.name]))
  const platformNames = project.platforms.map(
    (ps) => platformNameBySlug.get(ps) ?? ps,
  )

  const links = [
    { label: 'Google Play', url: project.externalLinks?.googlePlay },
    { label: 'YouTube Playables', url: project.externalLinks?.youtubePlayables },
    { label: 'Apple App Store', url: project.externalLinks?.appStore },
    { label: 'Steam', url: project.externalLinks?.steam },
    { label: 'Website', url: project.externalLinks?.website },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url))

  const isGame = project.vertical === 'gaming'
  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': isGame ? 'VideoGame' : 'SoftwareApplication',
    name: project.title,
    identifier: project.code,
    url: `${getSiteUrl()}/projects/${slug}`,
    ...(project.shortDescription ? { description: project.shortDescription } : {}),
    ...(platformNames.length > 0 ? { operatingSystem: platformNames.join(', ') } : {}),
    ...(project.releaseDate ? { datePublished: project.releaseDate } : {}),
    publisher: {
      '@type': 'Organization',
      name: siteData.siteSettings?.legalCompanyName || 'OGS Softwares',
    },
  }

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Projects', pathname: '/projects' },
          { name: `${project.code} ${project.title}`, pathname: `/projects/${slug}` },
        ])}
      />
      <JsonLd data={projectJsonLd} />

      <SectionWrapper bordered={false}>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-xs text-[var(--color-ink-muted)]">
          <SiteLink href="/projects" variant="nav">
            Projects
          </SiteLink>
          <span>/</span>
          {vertical && (
            <>
              <SiteLink href={`/verticals/${vertical.slug}`} variant="nav">
                {vertical.entry.name}
              </SiteLink>
              <span>/</span>
            </>
          )}
          <span className="font-code text-[var(--color-ink)]">{project.code}</span>
        </nav>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-code rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-sm font-medium text-[var(--color-accent)]">
              {project.code}
            </span>
            <StatusLabel status={project.status} />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="max-w-[68ch] text-base text-[var(--color-ink-muted)]">
              {project.shortDescription}
            </p>
          )}
        </div>

        <dl className="mt-8 grid gap-6 border-y border-[var(--color-border)] py-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {vertical && (
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Vertical</dt>
              <dd className="mt-1 text-[var(--color-ink)]">
                <SiteLink href={`/verticals/${vertical.slug}`}>{vertical.entry.name}</SiteLink>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-[var(--color-ink-muted)]">Type</dt>
            <dd className="mt-1 text-[var(--color-ink)]">
              {project.type === 'own-product' ? 'Own product' : 'Client project'}
            </dd>
          </div>
          {platformNames.length > 0 && (
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Platforms</dt>
              <dd className="mt-1 text-[var(--color-ink)]">{platformNames.join(', ')}</dd>
            </div>
          )}
          {project.releaseDate && (
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">Release date</dt>
              <dd className="mt-1 text-[var(--color-ink)]">{project.releaseDate}</dd>
            </div>
          )}
        </dl>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {fullEntry?.longDescription && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-[var(--color-ink)]">Overview</h2>
                <MarkdocContent source={fullEntry.longDescription} />
              </div>
            )}

            {project.screenshots.length > 0 ? (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">Media</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {project.screenshots.map((shot, idx) => (
                    <MediaFrame
                      key={idx}
                      src={shot.image}
                      alt={shot.alt}
                      caption={shot.caption}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <ProjectCodeTile code={project.code} verticalName={vertical?.entry.name} />
            )}

            {project.videoUrl && (
              <VideoOnClick url={project.videoUrl} title={project.title} />
            )}
          </div>

          <aside className="space-y-8 lg:col-span-4">
            {project.milestones.length > 0 && (
              <div className="space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-base font-semibold text-[var(--color-ink)]">Milestones</h2>
                  <span className="font-code text-xs text-[var(--color-accent)]">
                    {project.progress.completed}/{project.progress.total} ({project.progress.percent}%)
                  </span>
                </div>
                <ul className="space-y-3 text-sm">
                  {project.milestones.map((m, idx) => (
                    <li key={idx} className="flex items-start justify-between gap-3">
                      <span
                        className={
                          m.done ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'
                        }
                      >
                        {m.done ? '[Done] ' : '[Pending] '}
                        {m.label}
                      </span>
                      {m.date && (
                        <span className="shrink-0 text-xs text-[var(--color-ink-muted)]">
                          {m.date}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {links.length > 0 && (
              <div className="space-y-3 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                <h2 className="text-base font-semibold text-[var(--color-ink)]">Links</h2>
                <ul className="space-y-2 text-sm">
                  {links.map((link) => (
                    <li key={link.label}>
                      <SiteLink href={link.url} external>
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </SectionWrapper>
    </PageShell>
  )
}
