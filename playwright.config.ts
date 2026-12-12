import type { PlaywrightTestConfig } from '@playwright/test'

const port = process.env.PLAYWRIGHT_PORT || '3000'
const baseURL = process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${port}`

const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: 30_000,
  use: {
    baseURL,
  },
  webServer: {
    command: `pnpm exec next start -p ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
}

export default config
