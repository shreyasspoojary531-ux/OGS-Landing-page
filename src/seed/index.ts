import 'dotenv/config'
import fs from 'node:fs/promises'
import path from 'node:path'
import yaml from 'js-yaml'

import { validateEnv } from '@/lib/env'

const ROOT = process.cwd()

const SEED_VERTICALS = [
  {
    slug: 'gaming',
    data: {
      name: 'Gaming and game development',
      summary:
        'YouTube Playables games; Android games published on Google Play; later iOS and the Apple App Store; PC games; later Steam, Microsoft and other platforms.',
      status: 'priority',
      order: 1,
      hasRoadmap: true,
      blocks: [],
      isFixture: false,
    },
  },
  {
    slug: 'software',
    data: {
      name: 'Software and application development',
      summary:
        'B2B SaaS, business management software, logistics and supply chain applications, enterprise software, custom application development, business automation and productivity systems.',
      status: 'active',
      order: 2,
      hasRoadmap: false,
      blocks: [],
      isFixture: false,
    },
  },
  {
    slug: 'ai',
    data: {
      name: 'AI and technology',
      summary:
        'AI application development, AI-powered software solutions, AI integration and automation, digital ecosystem development, emerging technologies and software infrastructure.',
      status: 'active',
      order: 3,
      hasRoadmap: false,
      blocks: [],
      isFixture: false,
    },
  },
  {
    slug: 'enterprise',
    data: {
      name: 'Enterprise, B2B and government projects',
      summary:
        'Custom software for external clients, corporate and institutional projects, B2B partnerships, government technology projects, project enquiries.',
      status: 'active',
      order: 4,
      hasRoadmap: false,
      blocks: [],
      isFixture: false,
    },
  },
] as const

const SEED_PLATFORMS = [
  { slug: 'youtube-playables', data: { name: 'YouTube Playables', group: 'gaming', status: 'unconfirmed', order: 1 } },
  { slug: 'google-play', data: { name: 'Google Play', group: 'gaming', status: 'unconfirmed', order: 2 } },
  { slug: 'apple-app-store', data: { name: 'Apple App Store', group: 'gaming', status: 'unconfirmed', order: 3 } },
  { slug: 'pc', data: { name: 'PC', group: 'gaming', status: 'unconfirmed', order: 4 } },
  { slug: 'steam', data: { name: 'Steam', group: 'gaming', status: 'unconfirmed', order: 5 } },
  { slug: 'microsoft', data: { name: 'Microsoft', group: 'gaming', status: 'unconfirmed', order: 6 } },
] as const

async function writeYamlIfMissing(filePath: string, data: unknown): Promise<boolean> {
  try {
    await fs.access(filePath)
    return false
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, yaml.dump(data, { lineWidth: 100 }), 'utf-8')
    return true
  }
}

async function seed(): Promise<void> {
  validateEnv()

  for (const vertical of SEED_VERTICALS) {
    const filePath = path.join(ROOT, 'content', 'verticals', `${vertical.slug}.yaml`)
    const created = await writeYamlIfMissing(filePath, vertical.data)
    console.log(
      created
        ? `Created vertical: ${vertical.data.name} (${vertical.slug})`
        : `Vertical already exists: ${vertical.slug}`,
    )
  }

  for (const platform of SEED_PLATFORMS) {
    const filePath = path.join(ROOT, 'content', 'platforms', `${platform.slug}.yaml`)
    const created = await writeYamlIfMissing(filePath, platform.data)
    console.log(
      created
        ? `Created platform: ${platform.data.name} (status: unconfirmed)`
        : `Platform already exists: ${platform.slug}`,
    )
  }

  const siteSettingsPath = path.join(ROOT, 'content', 'settings', 'site-settings.yaml')
  const createdSettings = await writeYamlIfMissing(siteSettingsPath, {
    registrationNumbers: [],
    socialLinks: [],
    annualProjectTarget: 50,
  })
  console.log(
    createdSettings
      ? 'Created empty Site Settings with annualProjectTarget = 50'
      : 'Site Settings already exists',
  )

  await writeYamlIfMissing(path.join(ROOT, 'content', 'settings', 'navigation.yaml'), {
    includeVerticals: true,
    items: [],
  })
  await writeYamlIfMissing(path.join(ROOT, 'content', 'settings', 'footer.yaml'), {
    columns: [],
  })
  await writeYamlIfMissing(path.join(ROOT, 'content', 'settings', 'redirects.yaml'), {
    items: [],
  })

  console.log('Seed completed (4 verticals, 6 platforms, annual target = 50; no projects/people/news).')
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
