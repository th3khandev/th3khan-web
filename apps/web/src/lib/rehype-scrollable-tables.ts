/**
 * Minimal shape of the hast nodes this plugin touches. Declared here rather
 * than pulled from `@types/hast` so the markdown pipeline does not gain a
 * dependency for four fields.
 */
interface HastNode {
  type: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

/**
 * Wraps every markdown table in a horizontally scrollable container.
 *
 * A benchmark table is wider than a phone, and markdown gives no way to put a
 * class on it. Without this the page body scrolls sideways on mobile, which
 * the responsive rule treats as a bug rather than a small screen.
 */
export function rehypeScrollableTables() {
  return (tree: HastNode): void => {
    wrapTables(tree)
  }
}

function wrapTables(node: HastNode): void {
  if (!node.children) return

  node.children = node.children.map((child) => {
    wrapTables(child)

    if (child.type !== 'element' || child.tagName !== 'table') return child

    return {
      type: 'element',
      tagName: 'div',
      properties: { className: ['scroll-x'] },
      children: [child],
    }
  })
}
