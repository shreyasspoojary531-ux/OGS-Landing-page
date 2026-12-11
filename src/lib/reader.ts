import { createReader } from '@keystatic/core/reader'

import keystaticConfig from '@keystatic-config'

export function getContentReader() {
  return createReader(process.cwd(), keystaticConfig)
}
