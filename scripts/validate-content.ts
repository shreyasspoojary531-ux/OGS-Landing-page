import 'dotenv/config'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createReader } from '@keystatic/core/reader'

import keystaticConfig from '../keystatic.config'
import { validateEnv } from '../src/lib/env'

const ROOT = process.cwd()
const MAX_IMAGE_BYTES = 1024 * 1024 // 1 MB
const PROJECT_CODE_PATTERN = /^[A-Z]{2,8}-\d{3,}$/

async function checkImageAsset(
  publicUrl: string | null | undefined,
  alt: string | null | undefined,
  contextLabel: string,
  errors: string[],
): Promise<void> {
  if (!publicUrl) return

  if (!alt || alt.trim().length === 0) {
    errors.push(`${contextLabel}: image "${publicUrl}" is missing alt text`)
  }

  const relativePath = publicUrl.replace(/^\/+/, '')
  const fullPath = path.join(ROOT, 'public', relativePath)

  try {
    const stat = await fs.stat(fullPath)
    if (stat.size > MAX_IMAGE_BYTES) {
      const mb = (stat.size / MAX_IMAGE_BYTES).toFixed(2)
      errors.push(`${contextLabel}: image "${publicUrl}" is ${mb} MB (exceeds 1 MB limit)`)
    }
  } catch {
    errors.push(`${contextLabel}: referenced image "${publicUrl}" does not exist at ${fullPath}`)
  }
}

async function scanPublicImagesDirectory(errors: string[]): Promise<void> {
  const imagesDir = path.join(ROOT, 'public', 'images')
  async function walk(dir: string): Promise<void> {
    let entries
    try {
      entries = await fs.readdir(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        await walk(fullPath)
      } else if (entry.isFile()) {
        const stat = await fs.stat(fullPath)
        if (stat.size > MAX_IMAGE_BYTES) {
          const rel = path.relative(ROOT, fullPath)
          const mb = (stat.size / MAX_IMAGE_BYTES).toFixed(2)
          errors.push(`Image "${rel}" is ${mb} MB (exceeds 1 MB limit)`)
        }
      }
    }
  }
  await walk(imagesDir)
}

function validateBlocks(
  blocks: ReadonlyArray<{
    discriminant: string
    value: Record<string, unknown>
  }>,
  contextLabel: string,
  projectMap: Map<string, { published: boolean }>,
  peopleSlugs: Set<string>,
  verticalSlugs: Set<string>,
  parentIsPublished: boolean,
  errors: string[],
  checkImages: Array<Promise<void>>,
): void {
  blocks.forEach((block, index) => {
    const label = `${contextLabel} block[${index}] (${block.discriminant})`
    const val = block.value

    if (block.discriminant === 'textWithMedia') {
      const image = typeof val.image === 'string' ? val.image : null
      const alt = typeof val.alt === 'string' ? val.alt : null
      checkImages.push(checkImageAsset(image, alt, label, errors))
    }

    if (block.discriminant === 'projectList') {
      const vertical = typeof val.vertical === 'string' ? val.vertical : null
      if (vertical && !verticalSlugs.has(vertical)) {
        errors.push(`${label}: broken vertical reference "${vertical}"`)
      }
      const projects = Array.isArray(val.projects) ? val.projects : []
      for (const slug of projects) {
        if (typeof slug !== 'string') continue
        const target = projectMap.get(slug)
        if (!target) {
          errors.push(`${label}: broken project reference "${slug}"`)
        } else if (parentIsPublished && !target.published) {
          errors.push(
            `${label}: published entry references unpublished project "${slug}"`,
          )
        }
      }
    }

    if (block.discriminant === 'peopleList') {
      const people = Array.isArray(val.people) ? val.people : []
      for (const slug of people) {
        if (typeof slug === 'string' && !peopleSlugs.has(slug)) {
          errors.push(`${label}: broken person reference "${slug}"`)
        }
      }
    }

    if (block.discriminant === 'partnerList') {
      const partners = Array.isArray(val.partners) ? val.partners : []
      for (const partner of partners) {
        if (!partner || typeof partner !== 'object') continue
        const p = partner as {
          name?: string
          logo?: string | null
          alt?: string | null
          permissionGranted?: boolean
        }
        if (!p.permissionGranted) {
          errors.push(
            `${label}: partner "${p.name || 'unknown'}" listed without permissionGranted`,
          )
        }
        checkImages.push(checkImageAsset(p.logo, p.alt, `${label} (${p.name || 'partner'})`, errors))
      }
    }
  })
}

async function main(): Promise<void> {
  validateEnv()

  const isProdBuild =
    process.env.NODE_ENV === 'production' || process.argv.includes('--prod')
  const reader = createReader(ROOT, keystaticConfig)
  const errors: string[] = []
  const imageChecks: Promise<void>[] = []

  const [
    verticals,
    projects,
    platforms,
    categories,
    people,
    newsItems,
    jobs,
    pages,
    siteSettings,
  ] = await Promise.all([
    reader.collections.verticals.all(),
    reader.collections.projects.all(),
    reader.collections.platforms.all(),
    reader.collections.categories.all(),
    reader.collections.people.all(),
    reader.collections.news.all(),
    reader.collections.jobs.all(),
    reader.collections.pages.all(),
    reader.singletons.siteSettings.read(),
  ])

  const verticalSlugs = new Set(verticals.map((v) => v.slug))
  const platformSlugs = new Set(platforms.map((p) => p.slug))
  const categorySlugs = new Set(categories.map((c) => c.slug))
  const peopleSlugs = new Set(people.map((p) => p.slug))
  const projectMap = new Map(
    projects.map((p) => [p.slug, { published: Boolean(p.entry.published) }]),
  )

  for (const { slug, entry } of verticals) {
    const label = `vertical "${slug}"`
    if (!entry.name?.trim()) errors.push(`${label}: missing required field "name"`)
    if (!entry.status) errors.push(`${label}: missing required field "status"`)
    if (isProdBuild && entry.isFixture) {
      errors.push(`${label}: isFixture entry is not allowed in production builds`)
    }
    imageChecks.push(
      checkImageAsset(entry.heroImage?.image, entry.heroImage?.alt, label, errors),
    )
    validateBlocks(
      entry.blocks as ReadonlyArray<{ discriminant: string; value: Record<string, unknown> }>,
      label,
      projectMap,
      peopleSlugs,
      verticalSlugs,
      true,
      errors,
      imageChecks,
    )
  }

  for (const { slug, entry } of platforms) {
    const label = `platform "${slug}"`
    if (!entry.name?.trim()) errors.push(`${label}: missing required field "name"`)
    if (!entry.group) errors.push(`${label}: missing required field "group"`)
    if (!entry.status) errors.push(`${label}: missing required field "status"`)
  }

  const seenProjectCodes = new Map<string, string>()
  for (const { slug, entry } of projects) {
    const label = `project "${slug}"`
    if (!entry.title?.trim()) errors.push(`${label}: missing required field "title"`)
    if (!entry.code?.trim()) {
      errors.push(`${label}: missing required field "code"`)
    } else {
      const code = entry.code.trim()
      if (!PROJECT_CODE_PATTERN.test(code)) {
        errors.push(`${label}: code "${code}" does not match pattern PREFIX-### (e.g. OG-001)`)
      }
      const existingSlug = seenProjectCodes.get(code)
      if (existingSlug) {
        errors.push(`${label}: duplicate project code "${code}" (also used by "${existingSlug}")`)
      } else {
        seenProjectCodes.set(code, slug)
      }
    }

    if (!entry.vertical) {
      errors.push(`${label}: missing required field "vertical"`)
    } else if (!verticalSlugs.has(entry.vertical)) {
      errors.push(`${label}: broken vertical reference "${entry.vertical}"`)
    }

    if (entry.category && !categorySlugs.has(entry.category)) {
      errors.push(`${label}: broken category reference "${entry.category}"`)
    }

    for (const platformSlug of entry.platforms) {
      if (!platformSlugs.has(platformSlug)) {
        errors.push(`${label}: broken platform reference "${platformSlug}"`)
      }
    }

    for (const shot of entry.screenshots) {
      imageChecks.push(checkImageAsset(shot.image, shot.alt, `${label} screenshot`, errors))
    }

    if (isProdBuild && entry.isFixture) {
      errors.push(`${label}: isFixture entry is not allowed in production builds`)
    }
  }

  for (const { slug, entry } of people) {
    const label = `person "${slug}"`
    if (!entry.name?.trim()) errors.push(`${label}: missing required field "name"`)
    if (!entry.designation?.trim()) {
      errors.push(`${label}: missing required field "designation"`)
    }
    if (!entry.group) errors.push(`${label}: missing required field "group"`)
    imageChecks.push(checkImageAsset(entry.photo?.image, entry.photo?.alt, label, errors))
    if (isProdBuild && entry.isFixture) {
      errors.push(`${label}: isFixture entry is not allowed in production builds`)
    }
  }

  for (const { slug, entry } of newsItems) {
    const label = `news "${slug}"`
    if (!entry.title?.trim()) errors.push(`${label}: missing required field "title"`)
    if (!entry.date) errors.push(`${label}: missing required field "date"`)
    if (entry.category && !categorySlugs.has(entry.category)) {
      errors.push(`${label}: broken category reference "${entry.category}"`)
    }
    imageChecks.push(checkImageAsset(entry.cover?.image, entry.cover?.alt, label, errors))
    if (isProdBuild && entry.isFixture) {
      errors.push(`${label}: isFixture entry is not allowed in production builds`)
    }
  }

  for (const { slug, entry } of jobs) {
    const label = `job "${slug}"`
    if (!entry.title?.trim()) errors.push(`${label}: missing required field "title"`)
    if (!entry.status) errors.push(`${label}: missing required field "status"`)
    if (isProdBuild && entry.isFixture) {
      errors.push(`${label}: isFixture entry is not allowed in production builds`)
    }
  }

  for (const { slug, entry } of pages) {
    const label = `page "${slug}"`
    if (!entry.title?.trim()) errors.push(`${label}: missing required field "title"`)
    if (!entry.type) errors.push(`${label}: missing required field "type"`)
    imageChecks.push(
      checkImageAsset(entry.seo?.ogImage?.image, entry.seo?.ogImage?.alt, label, errors),
    )
    validateBlocks(
      entry.layout as ReadonlyArray<{ discriminant: string; value: Record<string, unknown> }>,
      label,
      projectMap,
      peopleSlugs,
      verticalSlugs,
      Boolean(entry.published),
      errors,
      imageChecks,
    )
  }

  if (siteSettings?.defaultSeo?.ogImage?.image) {
    imageChecks.push(
      checkImageAsset(
        siteSettings.defaultSeo.ogImage.image,
        siteSettings.defaultSeo.ogImage.alt,
        'siteSettings.defaultSeo.ogImage',
        errors,
      ),
    )
  }

  await Promise.all([...imageChecks, scanPublicImagesDirectory(errors)])

  if (errors.length > 0) {
    console.error('Content validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'))
    process.exit(1)
  }

  console.log(
    `Content validation passed (${verticals.length} verticals, ${platforms.length} platforms, ${projects.length} projects, ${pages.length} pages).`,
  )
}

main().catch((error) => {
  console.error('Content validation error:', error)
  process.exit(1)
})
