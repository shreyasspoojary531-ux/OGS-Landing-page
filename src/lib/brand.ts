import fs from 'node:fs/promises'
import path from 'node:path'

const ALLOWED_EXTENSIONS = ['.svg', '.png', '.webp', '.jpg', '.jpeg']

export async function getBrandLogoPath(): Promise<string | null> {
  const brandDir = path.join(process.cwd(), 'public', 'brand')
  try {
    const files = await fs.readdir(brandDir)
    const match = files.find((file) =>
      ALLOWED_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(ext)),
    )
    return match ? `/brand/${match}` : null
  } catch {
    return null
  }
}
