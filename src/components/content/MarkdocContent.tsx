import Markdoc, { type RenderableTreeNode, type RenderableTreeNodes, Tag } from '@markdoc/markdoc'
import React from 'react'

type MarkdocSource =
  | { node: unknown }
  | (() => Promise<{ node: unknown }>)
  | null
  | undefined

const DISALLOWED_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'form'])

function isSafeHref(rawHref: unknown): string | null {
  if (typeof rawHref !== 'string') return null
  const href = rawHref.trim()
  if (!href) return null
  if (href.startsWith('/') || href.startsWith('#')) return href
  try {
    const parsed = new URL(href)
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    ) {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}

function sanitizeTree(node: RenderableTreeNodes): RenderableTreeNodes {
  if (node === null || typeof node !== 'object') {
    return node
  }
  if (Array.isArray(node)) {
    return node.map((item) => sanitizeTree(item)) as RenderableTreeNode[]
  }
  if (!Tag.isTag(node)) {
    return node
  }
  if (DISALLOWED_TAGS.has(node.name.toLowerCase())) {
    return null
  }

  const nextAttrs: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(node.attributes || {})) {
    if (key.toLowerCase().startsWith('on')) continue
    nextAttrs[key] = value
  }

  if (node.name.toLowerCase() === 'a') {
    const safeHref = isSafeHref(nextAttrs.href)
    if (!safeHref) {
      nextAttrs.href = '#'
    } else {
      nextAttrs.href = safeHref
      if (/^https?:\/\//i.test(safeHref)) {
        nextAttrs.target = '_blank'
        nextAttrs.rel = 'noopener noreferrer'
      }
    }
  }

  const nextChildren = (node.children || []).map((child) => sanitizeTree(child)) as RenderableTreeNode[]
  return new Tag(node.name, nextAttrs, nextChildren)
}

export async function MarkdocContent({ source }: { source: MarkdocSource }) {
  if (!source) return null

  const resolved = typeof source === 'function' ? await source() : source
  if (!resolved?.node) return null

  const ast = resolved.node as Parameters<typeof Markdoc.transform>[0]
  const content = sanitizeTree(Markdoc.transform(ast))

  return (
    <div className="space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)] [&_a]:text-[var(--color-accent)] [&_a]:underline [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[var(--color-ink)] [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-[var(--color-ink)] [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-semibold [&_strong]:text-[var(--color-ink)] [&_ul]:list-disc">
      {Markdoc.renderers.react(content, React)}
    </div>
  )
}
