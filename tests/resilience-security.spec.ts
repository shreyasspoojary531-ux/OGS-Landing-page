import { expect, test } from '@playwright/test'

test.describe('404 page, error resilience, and security hardening', () => {
  test('nonexistent route returns HTTP 404, noindex, branded UI, and accessible links', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    const response = await page.goto('/nonexistent-route-verification', {
      waitUntil: 'domcontentloaded',
    })
    expect(response?.status()).toBe(404)

    const robots = await page.locator('meta[name="robots"]').first().getAttribute('content')
    expect(robots).toContain('noindex')

    const h1 = page.locator('h1')
    await expect(h1).toHaveCount(1)
    await expect(h1).toContainText("This route isn't in the blueprint.")

    await expect(page.getByRole('link', { name: /Return to homepage/i })).toHaveAttribute('href', '/')
    await expect(page.getByRole('link', { name: 'What We Build' }).first()).toHaveAttribute(
      'href',
      '/#what-we-build',
    )
    await expect(page.getByRole('link', { name: 'About OGS' })).toHaveAttribute('href', '/about')

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(overflow).toBe(false)
    expect(errors).toEqual([])
  })

  test('offline simulation triggers branded offline notice', async ({ page, context }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await context.setOffline(true)
    await page.evaluate(() => window.dispatchEvent(new Event('offline')))

    const offlineHeading = page.locator('#ogs-offline-title')
    await expect(offlineHeading).toBeVisible()
    await expect(offlineHeading).toContainText('You appear to be offline')
    await expect(page.getByRole('button', { name: 'Retry connection' })).toBeVisible()

    await context.setOffline(false)
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await expect(offlineHeading).toBeHidden()
  })

  test('broken lazy chunk triggers guarded recovery prompt', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    // Mark a recent chunk retry so the second failure shows the reload prompt instead of looping
    await page.evaluate(() => {
      window.sessionStorage.setItem('ogs_chunk_retry_at', String(Date.now()))
      window.dispatchEvent(
        new PromiseRejectionEvent('unhandledrejection', {
          promise: Promise.resolve(),
          reason: new Error('ChunkLoadError: Loading chunk 999 failed.'),
        }),
      )
    })

    const chunkTitle = page.locator('#ogs-chunk-title')
    await expect(chunkTitle).toBeVisible()
    await expect(chunkTitle).toContainText('Reload to load the latest version')
    await expect(page.getByRole('button', { name: 'Reload page' })).toBeVisible()
  })

  test('security headers, security.txt, CSRF check, and blocked routes', async ({ request }) => {
    const homeRes = await request.get('/')
    expect(homeRes.status()).toBe(200)
    const headers = homeRes.headers()

    expect(headers['x-powered-by']).toBeUndefined()
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['x-frame-options']).toBe('DENY')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['strict-transport-security']).toContain('max-age=63072000')
    expect(headers['permissions-policy']).toContain('camera=()')
    expect(headers['permissions-policy']).toContain('payment=()')
    expect(headers['cross-origin-opener-policy']).toBe('same-origin')
    expect(headers['cross-origin-resource-policy']).toBe('same-origin')
    expect(headers['content-security-policy']).toContain("object-src 'none'")
    expect(headers['content-security-policy']).not.toContain('unsafe-eval')

    // Email obfuscation in raw SSR HTML
    const contactHtml = await (await request.get('/contact')).text()
    expect(contactHtml).not.toContain('mailto:ogssoftwares@gmail.com')

    // security.txt reachable
    const secTxtRes = await request.get('/.well-known/security.txt')
    expect(secTxtRes.status()).toBe(200)
    expect(await secTxtRes.text()).toContain('Contact: mailto:')

    // Sensitive paths blocked
    expect((await request.get('/.env')).status()).toBe(404)
    expect((await request.get('/.git/HEAD')).status()).toBe(404)
    expect((await request.get('/seed')).status()).toBe(404)

    // Cross-origin CSRF rejected on /api/enquiry
    const csrfRes = await request.post('/api/enquiry', {
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil.example.com',
        'Sec-Fetch-Site': 'cross-site',
      },
      data: {
        type: 'general',
        name: 'Test User',
        email: 'test@example.com',
        message: 'Testing cross-site protection.',
        consent: true,
      },
    })
    expect(csrfRes.status()).toBe(403)
  })
})
