import { getContentReader } from '@/lib/reader'

export type NavLinkItem = {
  label: string
  href: string
  openInNewTab?: boolean
}

export async function getSiteData() {
  const reader = getContentReader()

  const [siteSettings, navigation, footer] = await Promise.all([
    reader.singletons.siteSettings.read(),
    reader.singletons.navigation.read(),
    reader.singletons.footer.read(),
  ])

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
  }
}
