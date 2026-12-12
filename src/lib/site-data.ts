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

  const [
    siteSettings,
    navigation,
    footer,
    projectsRaw,
    peopleRaw,
    pagesRaw,
  ] = await Promise.all([
    reader.singletons.siteSettings.read(),
    reader.singletons.navigation.read(),
    reader.singletons.footer.read(),
    reader.collections.projects.all(),
    reader.collections.people.all(),
    reader.collections.pages.all(),
  ])

  const projects = projectsRaw
    .filter((p) => isPublishable(p.entry))
    .sort((a, b) => (a.entry.code ?? '').localeCompare(b.entry.code ?? ''))
    .map((p) => ({
      slug: p.slug,
      ...p.entry,
    }))

  const people = peopleRaw
    .filter((p) => !(isProd && p.entry.isFixture))
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))

  const pages = pagesRaw.filter((p) => isPublishable(p.entry))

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

  return {
    siteSettings,
    footer,
    navItems,
    projects,
    people,
    pages,
  }
}
