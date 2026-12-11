import { expect, test } from '@playwright/test'

const ROUTES = [
  '/',
  '/about',
  '/leadership',
  '/verticals',
  '/verticals/gaming',
  '/verticals/gaming/roadmap',
  '/projects',
  '/partnerships',
  '/careers',
  '/news',
  '/contact',
]

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
]

for (const vp of VIEWPORTS) {
  test.describe(`Smoke (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } })

    for (const route of ROUTES) {
      test(`${route} loads without console errors or horizontal overflow`, async ({ page }) => {
        const errors: string[] = []
        page.on('pageerror', (err) => errors.push(err.message))
        page.on('console', (msg) => {
          if (msg.type() === 'error') errors.push(msg.text())
        })

        const response = await page.goto(route, { waitUntil: 'domcontentloaded' })
        expect(response?.status()).toBeLessThan(400)
        await expect(page.locator('h1')).toHaveCount(1)

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        )
        expect(overflow).toBe(false)
        expect(errors).toEqual([])
      })
    }
  })
}
