import fs from 'node:fs/promises'
import path from 'node:path'

export type CopyDeck = Record<string, string>

export async function readCopyDeck(): Promise<CopyDeck> {
  const filePath = path.join(process.cwd(), 'content', 'copy.md')
  let raw: string
  try {
    raw = await fs.readFile(filePath, 'utf-8')
  } catch {
    return {}
  }

  const lines = raw.split(/\r?\n/)
  const deck: CopyDeck = {}
  let currentHeading: string | null = null
  let buffer: string[] = []

  const flush = () => {
    if (!currentHeading) return
    const text = buffer
      .join('\n')
      .replace(/<!--[\s\S]*?-->/g, '')
      .trim()
    if (text.length > 0) {
      deck[currentHeading] = text
    }
    buffer = []
  }

  for (const line of lines) {
    const headingMatch = /^(#{2,3})\s+(.+?)\s*$/.exec(line)
    if (headingMatch) {
      flush()
      currentHeading = headingMatch[2] ?? null
    } else if (currentHeading) {
      buffer.push(line)
    }
  }
  flush()

  return deck
}
