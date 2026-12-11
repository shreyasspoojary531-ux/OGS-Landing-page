import Markdoc, { type RenderableTreeNode } from '@markdoc/markdoc'
import React from 'react'

type MarkdocSource =
  | { node: unknown }
  | (() => Promise<{ node: unknown }>)
  | null
  | undefined

export async function MarkdocContent({ source }: { source: MarkdocSource }) {
  if (!source) return null

  const resolved = typeof source === 'function' ? await source() : source
  if (!resolved?.node) return null

  const ast = resolved.node as Parameters<typeof Markdoc.transform>[0]
  const content: RenderableTreeNode = Markdoc.transform(ast)

  return (
    <div className="space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)] [&_a]:text-[var(--color-accent)] [&_a]:underline [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[var(--color-ink)] [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-[var(--color-ink)] [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-semibold [&_strong]:text-[var(--color-ink)] [&_ul]:list-disc">
      {Markdoc.renderers.react(content, React)}
    </div>
  )
}
