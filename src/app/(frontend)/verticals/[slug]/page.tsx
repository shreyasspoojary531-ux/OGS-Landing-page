import { notFound } from 'next/navigation'
import React from 'react'

import { BlockRenderer, type CMSBlock } from '@/components/blocks/BlockRenderer'
import { PageShell } from '@/components/layout/PageShell'
import { Button } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.verticals.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const vertical = siteData.verticals.find((v) => v.slug === slug)
  if (!vertical) {
    return buildMetadata({ title: 'Vertical not found', pathname: `/verticals/${slug}` })
  }
  return buildMetadata({
    title: vertical.entry.name,
    description: vertical.entry.summary || undefined,
    pathname: `/verticals/${slug}`,
    ogImage: vertical.entry.heroImage?.image,
  })
}

export default async function VerticalDetailPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const vertical = siteData.verticals.find((v) => v.slug === slug)

  if (!vertical) {
    notFound()
  }

  const isDev = process.env.NODE_ENV !== 'production'
  const verticalProjects = siteData.projects.filter((p) => p.vertical === slug)
  const isGaming = slug === 'gaming'

  const gamingPlatforms = isGaming
    ? siteData.platforms.filter(
        (p) => p.entry.group === 'gaming' && (isDev || p.entry.status !== 'unconfirmed'),
      )
    : []

  const unconfirmedPlatforms = isGaming
    ? siteData.platforms.filter(
        (p) => p.entry.group === 'gaming' && p.entry.status === 'unconfirmed',
      )
    : []

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Verticals', pathname: '/verticals' },
          { name: vertical.entry.name, pathname: `/verticals/${slug}` },
        ])}
      />

      <SectionWrapper bordered={false}>
        <div className="space-y-4">
          <StatusLabel status={vertical.entry.status} />
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            {vertical.entry.name}
          </h1>
          {vertical.entry.summary && (
            <p className="max-w-[68ch] text-base text-[var(--color-ink-muted)]">
              {vertical.entry.summary}
            </p>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            {vertical.entry.hasRoadmap && (
              <Button href={`/verticals/${slug}/roadmap`} variant="primary">
                View roadmap
              </Button>
            )}
            <Button href={`/projects?vertical=${slug}`} variant="secondary">
              View projects
            </Button>
          </div>
        </div>

        {vertical.entry.heroImage?.image && (
          <div className="mt-8">
            <MediaFrame
              src={vertical.entry.heroImage.image}
              alt={vertical.entry.heroImage.alt || vertical.entry.name}
            />
          </div>
        )}
      </SectionWrapper>

      {vertical.entry.blocks.length > 0 && (
        <SectionWrapper>
          <BlockRenderer
            blocks={vertical.entry.blocks as ReadonlyArray<CMSBlock>}
            projects={siteData.projects}
            people={siteData.people}
          />
        </SectionWrapper>
      )}

      {isGaming && (gamingPlatforms.length > 0 || isDev) && (
        <SectionWrapper heading="Platform pipeline">
          {gamingPlatforms.length > 0 && (
            <div>
              {gamingPlatforms.map((platform) => (
                <RecordRow
                  key={platform.slug}
                  title={platform.entry.name}
                  status={platform.entry.status}
                />
              ))}
            </div>
          )}
          {isDev && unconfirmedPlatforms.length > 0 && (
            <div className="mt-4">
              <MissingMarker
                item={`Confirm platform status for ${unconfirmedPlatforms.map((p) => p.entry.name).join(', ')}`}
                target="content/platforms/"
              />
            </div>
          )}
        </SectionWrapper>
      )}

      {(verticalProjects.length > 0 || isDev) && (
        <SectionWrapper heading="Projects in this vertical">
          {verticalProjects.length > 0 ? (
            <div>
              {verticalProjects.map((project) => (
                <RecordRow
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  code={project.code}
                  title={project.title}
                  summary={project.shortDescription}
                  status={project.status}
                />
              ))}
            </div>
          ) : (
            <MissingMarker
              item={`Published projects for ${vertical.entry.name}`}
              target="content/projects/"
            />
          )}
        </SectionWrapper>
      )}
    </PageShell>
  )
}
