import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/Button'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import type { CopyDeck } from '@/lib/copy'

type HomepageSectionsProps = {
  copy: CopyDeck
  verticals: ReadonlyArray<{
    slug: string
    entry: {
      name: string
      summary?: string | null
      status: string
      hasRoadmap?: boolean | null
    }
  }>
  featuredProjects: ReadonlyArray<{
    slug: string
    code: string
    title: string
    status: string
    shortDescription?: string | null
    vertical: string
    screenshots: ReadonlyArray<{ image: string; alt: string }>
  }>
  news: ReadonlyArray<{
    slug: string
    entry: {
      title: string
      date: string
      featured?: boolean | null
    }
  }>
  annualProjectTarget?: number | null
  businessEmail?: string | null
}

export function HomepageSections({
  copy,
  verticals,
  featuredProjects,
  news,
  annualProjectTarget,
  businessEmail,
}: HomepageSectionsProps) {
  const isDev = process.env.NODE_ENV !== 'production'
  const introCopy = copy['Homepage'] || copy['About'] || null
  const visionCopy = copy['Vision, Mission and Objectives'] || null
  const partnershipCopy = copy['Partnerships'] || null
  const contactCopy = copy['Contact'] || null

  const verticalNameBySlug = new Map(verticals.map((v) => [v.slug, v.entry.name]))

  return (
    <>
      {/* 1. Introduction — asymmetric 2-column split */}
      {(introCopy || isDev) && (
        <SectionWrapper id="introduction">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)] md:text-3xl">
                Introduction
              </h2>
            </div>
            <div className="space-y-4 md:col-span-8">
              {introCopy ? (
                <p className="max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
                  {introCopy}
                </p>
              ) : (
                <MissingMarker
                  item="Homepage introduction copy"
                  target="content/copy.md -> ## Homepage"
                />
              )}
            </div>
          </div>
        </SectionWrapper>
      )}

      {/* 2. Vision, Mission, Objectives — 3-column definition band */}
      {(visionCopy || isDev) && (
        <SectionWrapper id="vision" heading="Vision, mission and objectives">
          {visionCopy ? (
            <div className="max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
              {visionCopy}
            </div>
          ) : (
            <MissingMarker
              item="Vision, mission and objectives copy"
              target="content/copy.md -> ## Vision, Mission and Objectives"
            />
          )}
        </SectionWrapper>
      )}

      {/* 3. Verticals overview (from CMS, gaming marked as current priority) — index rows */}
      <SectionWrapper id="verticals" heading="Business verticals">
        {verticals.length > 0 ? (
          <div className="space-y-4">
            {verticals.map((v) => {
              const meta =
                v.entry.hasRoadmap && annualProjectTarget
                  ? `Roadmap (${annualProjectTarget} projects)`
                  : v.entry.hasRoadmap
                    ? 'Roadmap'
                    : undefined
              return (
                <RecordRow
                  key={v.slug}
                  href={`/verticals/${v.slug}`}
                  title={v.entry.name}
                  summary={v.entry.summary}
                  status={v.entry.status}
                  meta={meta}
                />
              )
            })}
          </div>
        ) : (
          isDev && <MissingMarker item="Verticals entries" target="content/verticals/" />
        )}
      </SectionWrapper>

      {/* 4. Featured projects (single card grid on the page, real records only) */}
      {(featuredProjects.length > 0 || isDev) && (
        <SectionWrapper id="projects" heading="Featured projects">
          {featuredProjects.length > 0 ? (
            <div className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => {
                  const leadShot = project.screenshots[0]
                  const verticalName =
                    verticalNameBySlug.get(project.vertical) ?? project.vertical
                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group block space-y-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors duration-150 hover:border-[var(--color-ink-muted)]"
                    >
                      <MediaFrame
                        src={leadShot?.image}
                        alt={leadShot?.alt}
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
              <div>
                <SiteLink href="/projects">View all projects</SiteLink>
              </div>
            </div>
          ) : (
            <MissingMarker
              item="Published featured projects"
              target="content/projects/"
            />
          )}
        </SectionWrapper>
      )}

      {/* 5. Partnerships and contact — split action band */}
      <SectionWrapper id="partnerships">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
              Partnerships
            </h2>
            {partnershipCopy ? (
              <p className="max-w-[68ch] whitespace-pre-line text-sm text-[var(--color-ink-muted)]">
                {partnershipCopy}
              </p>
            ) : (
              isDev && (
                <MissingMarker
                  item="Partnerships copy"
                  target="content/copy.md -> ## Partnerships"
                />
              )
            )}
            <div>
              <Button href="/partnerships" variant="primary">
                Send enquiry
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
              Contact
            </h2>
            {contactCopy ? (
              <p className="max-w-[68ch] whitespace-pre-line text-sm text-[var(--color-ink-muted)]">
                {contactCopy}
              </p>
            ) : (
              isDev && (
                <MissingMarker
                  item="Contact copy"
                  target="content/copy.md -> ## Contact"
                />
              )
            )}
            {businessEmail ? (
              <p className="text-sm text-[var(--color-ink-muted)]">
                <SiteLink href={`mailto:${businessEmail}`}>{businessEmail}</SiteLink>
              </p>
            ) : (
              isDev && (
                <MissingMarker
                  item="Business email"
                  target="content/settings/site-settings.yaml"
                />
              )
            )}
            <div>
              <Button href="/contact" variant="secondary">
                Contact OGS Softwares
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 6. Latest news — renders ONLY if news exists */}
      {news.length > 0 && (
        <SectionWrapper id="news" heading="Latest news">
          <div className="space-y-2">
            {news.slice(0, 5).map((item) => (
              <RecordRow
                key={item.slug}
                href={`/news/${item.slug}`}
                title={item.entry.title}
                meta={item.entry.date}
              />
            ))}
          </div>
        </SectionWrapper>
      )}
    </>
  )
}
