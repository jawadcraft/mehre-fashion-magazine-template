import type { ArticleBlock } from '../types'
import { slugify } from './format'

export const withHeadingIds = (body: ArticleBlock[]): ArticleBlock[] => {
  const counts = new Map<string, number>()
  return body.map((block) => {
    if (block.type !== 'heading') return block
    const base = slugify(block.text) || 'section'
    const count = counts.get(base) ?? 0
    counts.set(base, count + 1)
    return { ...block, id: count === 0 ? base : `${base}-${count + 1}` }
  })
}

export const getArticleHeadings = (body: ArticleBlock[]) =>
  withHeadingIds(body)
    .filter((block): block is Extract<ArticleBlock, { type: 'heading' }> => block.type === 'heading')
    .map((block) => ({ id: block.id ?? slugify(block.text), text: block.text }))

export const getWordCount = (body: ArticleBlock[]) =>
  body.reduce((total, block) => {
    if (block.type === 'paragraph' || block.type === 'quote' || block.type === 'heading') {
      return total + block.text.split(/\s+/).length
    }
    if (block.type === 'list') {
      return total + block.items.join(' ').split(/\s+/).length
    }
    if (block.type === 'note') {
      return total + `${block.title} ${block.text}`.split(/\s+/).length
    }
    return total
  }, 0)
