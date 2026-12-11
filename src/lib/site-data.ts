import { computeProjectProgress } from '@/lib/projects'
import { getContentReader } from '@/lib/reader'

const isProd = process.env.NODE_ENV === 'production'

function isPublishable(entry: {
  published?: boolean | null
  publishDate?: string | null
  isFixture?: boolean | null
}): boolean {
  if (isProd && entry.isFixture) return false
  if (!entry.published) return false
  if (entry.publishDate) {
    const publishAt = new Date(entry.publishDate)
    if (!Number.isNaN(publishAt.getTime()) && publishAt.getTime() > Date.now()) {
      return false
    }
  }
  return true
}

export type NavLinkItem = {
  label: string
  href: string
  openInNewTab?: boolean
}

export async function getSiteData() {
  const reader = getContentReader()

  const [siteSettings, navigation, footer, verticalsRaw, platformsRaw, projectsRaw, newsRaw] =
    await Promise.all([
      reader.singletons.siteSettings.read(),
      reader.singletons.navigation.read(),
      reader.singletons.footer.read(),
      reader.collections.verticals.all(),
      reader.collections.platforms.all(),
      reader.collections.projects.all(),
      reader.collections.news.all(),
    ])

  const verticals = verticalsRaw
    .filter((v) => !(isProd && v.entry.isFixture))
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))

  const platforms = platformsRaw.sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))

  const projects = projectsRaw
    .filter((p) => isPublishable(p.entry))
    .sort((a, b) => (a.entry.code ?? '').localeCompare(b.entry.code ?? ''))
    .map((p) => ({
      slug: p.slug,
      ...p.entry,
      progress: computeProjectProgress(p.entry.milestones),
    }))

  const featuredProjects = projects.filter((p) => p.featured)

  const news = newsRaw
    .filter((n) => isPublishable(n.entry))
    .sort((a, b) => {
      const da = a.entry.date ? new Date(a.entry.date).getTime() : 0
      const db = b.entry.date ? new Date(b.entry.date).getTime() : 0
      return db - da
    })

  const navItems: NavLinkItem[] = []
  if (navigation?.items) {
    for (const item of navigation.items) {
      navItems.push({
        label: item.label,
        href: item.href,
        openInNewTab: item.openInNewTab,
      })
    }
  }

  if (navigation?.includeVerticals !== false) {
    for (const v of verticals) {
      const href = `/verticals/${v.slug}`
      if (!navItems.some((item) => item.href === href)) {
        navItems.push({
          label: v.entry.name,
          href,
        })
      }
    }
  }

  return {
    siteSettings,
    navigation,
    footer,
    navItems,
    verticals,
    platforms,
    projects,
    featuredProjects,
    news,
  }
}
