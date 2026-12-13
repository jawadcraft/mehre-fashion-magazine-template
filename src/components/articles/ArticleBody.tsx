import { useMemo } from 'react'
import type { ArticleBlock } from '../../types'
import { withHeadingIds } from '../../utils/article'

interface ArticleBodyProps {
  blocks: ArticleBlock[]
  readingSize: 'sm' | 'md' | 'lg'
}

export const ArticleBody = ({ blocks, readingSize }: ArticleBodyProps) => {
  const resolved = useMemo(() => withHeadingIds(blocks), [blocks])
  let paragraphCount = 0

  return (
    <div className={`article-body article-body--${readingSize}`}>
      {resolved.map((block, index) => {
        if (block.type === 'paragraph') {
          paragraphCount += 1
          const isFirst = paragraphCount === 1
          return (
            <p
              key={index}
              className={isFirst && block.dropCap ? 'article-body__lead' : undefined}
            >
              {block.text}
            </p>
          )
        }
        if (block.type === 'heading') {
          return (
            <h2 key={index} id={block.id} className="article-body__heading">
              {block.text}
            </h2>
          )
        }
        if (block.type === 'quote') {
          return (
            <blockquote key={index} className="article-body__quote">
              <p>{block.text}</p>
              {block.attribution && <cite>{block.attribution}</cite>}
            </blockquote>
          )
        }
        if (block.type === 'image') {
          return (
            <figure key={index} className={`article-figure${block.wide ? ' article-figure--wide' : ''}`}>
              <div className="article-figure__image">
                <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
              </div>
              <figcaption>
                <span>{block.caption}</span>
                {block.credit && <em>{block.credit}</em>}
              </figcaption>
            </figure>
          )
        }
        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul'
          return (
            <Tag key={index} className="article-body__list">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </Tag>
          )
        }
        if (block.type === 'note') {
          return (
            <aside key={index} className="article-note">
              <p className="eyebrow">{block.title}</p>
              <p>{block.text}</p>
            </aside>
          )
        }
        return null
      })}
    </div>
  )
}
