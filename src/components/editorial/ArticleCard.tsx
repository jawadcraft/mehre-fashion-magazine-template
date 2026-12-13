import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Article } from '../../types'
import { formatDate } from '../../utils/format'
import { getCategory } from '../../data/categories'
import { getAuthor } from '../../data/authors'
import { BookmarkButton } from '../articles/ArticleInteractions'

type CardVariant = 'feature' | 'standard' | 'compact' | 'list' | 'wide' | 'numbered'

interface ArticleCardProps {
  article: Article
  variant?: CardVariant
  index?: number
  showExcerpt?: boolean
  showAuthor?: boolean
  eager?: boolean
}

export const ArticleCard = ({
  article,
  variant = 'standard',
  index,
  showExcerpt = false,
  showAuthor = true,
  eager = false,
}: ArticleCardProps) => {
  const category = getCategory(article.category)
  const author = getAuthor(article.author)

  return (
    <article className={`story-card story-card--${variant}`}>
      <div className="story-card__visual">
        <Link
          to={`/stories/${article.slug}`}
          className="story-card__media"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={article.heroImage}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
          {typeof index === 'number' && (
            <span className="story-card__index">{String(index).padStart(2, '0')}</span>
          )}
          <span className="story-card__arrow" aria-hidden="true">
            <ArrowUpRight size={17} strokeWidth={1.4} />
          </span>
        </Link>
        <BookmarkButton slug={article.slug} className="story-card__save" />
      </div>
      <div className="story-card__body">
        <div className="story-card__meta">
          {category && (
            <Link className="story-card__category" to={category.path}>
              {category.name}
            </Link>
          )}
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, 'short')}</time>
        </div>
        <h3 className="story-card__title">
          <Link to={`/stories/${article.slug}`}>{article.title}</Link>
        </h3>
        {showExcerpt && <p className="story-card__excerpt">{article.excerpt}</p>}
        <div className="story-card__footer">
          {showAuthor && author && (
            <span className="story-card__author">
              {author.name} · {article.readingTime} min read
            </span>
          )}
          <Link className="story-card__read" to={`/stories/${article.slug}`}>
            Read story
          </Link>
        </div>
      </div>
    </article>
  )
}

export const ArticleListRow = ({
  article,
  index,
  showReadership,
}: {
  article: Article
  index: number
  showReadership?: string
}) => {
  const category = getCategory(article.category)
  return (
    <article className="story-row">
      <span className="story-row__index">{String(index).padStart(2, '0')}</span>
      <Link to={`/stories/${article.slug}`} className="story-row__image" tabIndex={-1} aria-hidden="true">
        <img src={article.heroImage} alt="" loading="lazy" decoding="async" />
      </Link>
      <div className="story-row__body">
        <div className="story-row__meta">
          <span>{category?.name}</span>
          <span aria-hidden="true">/</span>
          <span>{article.readingTime} min read</span>
        </div>
        <h3>
          <Link to={`/stories/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.subtitle}</p>
      </div>
      <div className="story-row__aside">
        {showReadership && <span className="story-row__views">{showReadership}</span>}
        <Link to={`/stories/${article.slug}`} className="story-row__go" aria-label={`Read ${article.title}`}>
          <ArrowUpRight size={18} strokeWidth={1.4} />
        </Link>
      </div>
    </article>
  )
}
