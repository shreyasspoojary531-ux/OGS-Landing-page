import Link from 'next/link'
import { notFound } from 'next/navigation'

import { computeProjectProgress } from '@/lib/projects'
import { getContentReader } from '@/lib/reader'

export const dynamic = 'force-dynamic'

export default async function DebugPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  const reader = getContentReader()

  const [siteSettings, verticalsRaw, platformsRaw, projectsRaw] = await Promise.all([
    reader.singletons.siteSettings.read(),
    reader.collections.verticals.all(),
    reader.collections.platforms.all(),
    reader.collections.projects.all(),
  ])

  const verticals = [...verticalsRaw].sort(
    (a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0),
  )
  const platforms = [...platformsRaw].sort(
    (a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0),
  )
  const projects = [...projectsRaw].sort((a, b) =>
    (a.entry.code ?? '').localeCompare(b.entry.code ?? ''),
  )

  const verticalNameBySlug = new Map(
    verticals.map((v) => [v.slug, v.entry.name]),
  )

  return (
    <main>
      <h1>OGS Softwares — CMS Debug (dev only)</h1>
      <p>
        <Link href="/keystatic">Open Keystatic Admin (/keystatic)</Link>
      </p>

      <section>
        <h2>Site Settings</h2>
        <p>Legal company name: {siteSettings?.legalCompanyName || '(empty)'}</p>
        <p>Annual project target: {siteSettings?.annualProjectTarget ?? '(unset)'}</p>
        <p>Annual target year: {siteSettings?.annualTargetYear ?? '(unset)'}</p>
      </section>

      <section>
        <h2>Verticals ({verticals.length})</h2>
        {verticals.length === 0 ? (
          <p>No verticals found.</p>
        ) : (
          <ul>
            {verticals.map(({ slug, entry }) => (
              <li key={slug}>
                <strong>{entry.name}</strong> (slug: {slug}, status: {entry.status}, hasRoadmap:{' '}
                {String(Boolean(entry.hasRoadmap))}, order: {entry.order ?? 0})
                {entry.summary ? ` — ${entry.summary}` : ''}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Platforms ({platforms.length})</h2>
        {platforms.length === 0 ? (
          <p>No platforms found.</p>
        ) : (
          <ul>
            {platforms.map(({ slug, entry }) => (
              <li key={slug}>
                <strong>{entry.name}</strong> (group: {entry.group}, status:{' '}
                {entry.status === 'unconfirmed'
                  ? 'unconfirmed (awaiting owner)'
                  : entry.status}
                , order: {entry.order ?? 0})
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Projects ({projects.length})</h2>
        {projects.length === 0 ? (
          <p>No projects found.</p>
        ) : (
          <ul>
            {projects.map(({ slug, entry }) => {
              const verticalLabel = entry.vertical
                ? (verticalNameBySlug.get(entry.vertical) ?? entry.vertical)
                : '(none)'
              const progress = computeProjectProgress(entry.milestones)

              return (
                <li key={slug}>
                  <code>{entry.code}</code> — <strong>{entry.title}</strong> (slug: {slug},
                  vertical: {verticalLabel}, type: {entry.type}, status: {entry.status},
                  published: {String(Boolean(entry.published))}, milestones: {progress.completed}/
                  {progress.total} ({progress.percent}%))
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </main>
  )
}
