import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  getAdjacentArticles,
  getArticle,
  getRelatedArticles,
} from '../../data/articles'
import { getAuthor } from '../../data/authors'
import { getCategory } from '../../data/categories'
import { getIssue } from '../../data/magazineIssues'
import { usePageMeta, organizationJsonLd, breadcrumbJsonLd, absoluteUrl } from '../../hooks/usePageMeta'
import { formatDate } from '../../utils/format'
import { getArticleHeadings } from '../../utils/article'
import { ArticleBody } from '../../components/articles/ArticleBody'
import {
  ArticleShareAside,
  ArticleToc,
  BookmarkButton,
  ReadingProgress,
  ReadingSettings,
  ShareControls,
} from '../../components/articles/ArticleInteractions'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { Reveal } from '../../components/shared/Reveal'
import { NotFoundPage } from '../NotFoundPage'
import { useLibraryStore } from '../../store/useLibraryStore'

export const ArticlePage = () => {
  const { slug = '' } = useParams()
  const article = getArticle(slug)
  const readingSize = useLibraryStore((state) => state.readingSize)

  const jsonLd = useMemo(() => {
    if (!article) return undefined
    const author = getAuthor(article.author)
    const category = getCategory(article.category)
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      image: absoluteUrl(article.heroImage),
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
      articleSection: category?.name,
      keywords: article.tags.join(', '),
      author: author
        ? {
            '@type': 'Person',
            name: author.name,
            url: absoluteUrl(`/authors/${author.slug}`),
          }
        : undefined,
      publisher: organizationJsonLd,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': absoluteUrl(`/stories/${article.slug}`),
      },
    }
    const breadcrumbs = breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: category?.name ?? 'Stories', path: category?.path ?? '/stories' },
      { name: article.title, path: `/stories/${article.slug}` },
    ])
    return [articleSchema, breadcrumbs]
  }, [article])

  usePageMeta({
    title: article ? article.seoTitle : 'Story not found',
    description: article?.metaDescription ?? 'This story could not be found.',
    path: `/stories/${slug}`,
    image: article?.heroImage,
    type: 'article',
    publishedAt: article?.publishedAt,
    author: article ? getAuthor(article.author)?.name : undefined,
    jsonLd,
  })

  if (!article) return <NotFoundPage />

  const category = getCategory(article.category)
  const author = getAuthor(article.author)
  const related = getRelatedArticles(article, 3)
  const { previous, next } = getAdjacentArticles(article.slug)
  const issue = article.coverIssue ? getIssue(article.coverIssue) : undefined
  const mobileHeadings = getArticleHeadings(article.body)

  return (
    <article className="article-page">
      <ReadingProgress />

      <header className="article-header container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/stories">Stories</Link>
          <span aria-hidden="true">/</span>
          {category && <Link to={category.path}>{category.name}</Link>}
        </nav>

        <div className="article-header__labels">
          {category && (
            <Link to={category.path} className="article-category">
              {category.name}
            </Link>
          )}
          <span className="article-header__folio">
            <span>Story</span>
            <span>{article.id.toUpperCase()}</span>
          </span>
          {issue && (
            <Link to={`/covers/${issue.slug}`} className="article-issue">
              Issue {issue.number} · {issue.title}
            </Link>
          )}
        </div>

        <h1 className="article-title">{article.title}</h1>
        <p className="article-subtitle">{article.subtitle}</p>

        <div className="article-byline">
          <div className="article-byline__author">
            {author && (
              <>
                <img src={author.image} alt="" loading="lazy" />
                <span>
                  <em>Written by</em>
                  <Link to={`/authors/${author.slug}`}>{author.name}</Link>
                </span>
              </>
            )}
          </div>
          <div className="article-byline__meta">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime} min read</span>
            {article.updatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {formatDate(article.updatedAt, 'short')}</span>
              </>
            )}
          </div>
          <div className="article-byline__actions">
            <BookmarkButton slug={article.slug} withLabel />
            <ShareControls title={article.title} />
          </div>
        </div>
      </header>

      <figure className="article-hero">
        <div className="article-hero__media">
          <img
            src={article.heroImage}
            alt={article.heroAlt}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <figcaption className="container">
          <span>{article.heroCaption}</span>
          <em>Photographed for MEHRÉ</em>
        </figcaption>
      </figure>

      <div className="article-layout container">
        <aside className="article-layout__left">
          <ArticleToc body={article.body} articleTitle={article.title} />
          <ArticleShareAside title={article.title} />
        </aside>

        <div className="article-layout__body">
          {mobileHeadings.length > 1 && (
            <details className="article-mobile-toc">
              <summary>
                <span>In this story</span>
                <span className="article-mobile-toc__count">{mobileHeadings.length} sections</span>
              </summary>
              <ol>
                {mobileHeadings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        document
                          .getElementById(heading.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        history.replaceState(null, '', `#${heading.id}`)
                      }}
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}
          <ArticleBody blocks={article.body} readingSize={readingSize} />

          <footer className="article-end">
            <div className="article-end__top">
              <div className="article-tags">
                <span className="eyebrow">Filed under</span>
                {article.tags.map((tag) => (
                  <Link key={tag} to={`/search?q=${encodeURIComponent(tag)}`}>
                    {tag}
                  </Link>
                ))}
              </div>
              <ReadingSettings />
            </div>

            {author && (
              <div className="author-box">
                <img src={author.image} alt={author.imageAlt} loading="lazy" />
                <div>
                  <p className="eyebrow">About the author</p>
                  <h3>
                    <Link to={`/authors/${author.slug}`}>{author.name}</Link>
                  </h3>
                  <p>{author.bio}</p>
                  <div className="author-box__foot">
                    <span>{author.role}</span>
                    <Link to={`/authors/${author.slug}`}>
                      All stories by {author.name.split(' ')[0]}{' '}
                      <ArrowUpRight size={13} strokeWidth={1.4} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </footer>
        </div>

        <aside className="article-layout__right">
          <div className="article-aside-block">
            <p className="eyebrow">Reading</p>
            <p className="article-aside-note">
              {article.readingTime} minutes, about {article.body.length} passages. Settle in.
            </p>
            <ReadingSettings />
          </div>
          {category && (
            <div className="article-aside-block">
              <p className="eyebrow">Category</p>
              <Link to={category.path} className="article-aside-category">
                {category.name}
                <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
              </Link>
              <p className="article-aside-note">{category.intro}</p>
            </div>
          )}
          {issue && (
            <div className="article-aside-block">
              <p className="eyebrow">From the issue</p>
              <Link to={`/covers/${issue.slug}`} className="article-aside-cover">
                <img src={issue.coverImage} alt={issue.coverAlt} loading="lazy" />
                <span>
                  Issue {issue.number}
                  <em>{issue.title}</em>
                </span>
              </Link>
            </div>
          )}
          <div className="article-aside-block article-aside-block--bookmark">
            <BookmarkButton slug={article.slug} withLabel />
          </div>
        </aside>
      </div>

      <nav className="article-pagination container" aria-label="More stories">
        {previous ? (
          <Link to={`/stories/${previous.slug}`} className="article-pagination__item">
            <span className="eyebrow">
              <ArrowLeft size={13} strokeWidth={1.4} aria-hidden="true" /> Previous story
            </span>
            <strong>{previous.title}</strong>
            <em>{previous.subtitle}</em>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/stories/${next.slug}`}
            className="article-pagination__item article-pagination__item--next"
          >
            <span className="eyebrow">
              Next story <ArrowRight size={13} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <strong>{next.title}</strong>
            <em>{next.subtitle}</em>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <section className="article-related section">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">08</span>
                <span className="eyebrow">Keep reading</span>
              </div>
              <h2 className="section-head__title">
                Related <em>stories</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>More from the archive, chosen by the editorial desk.</p>
              <Link to="/stories" className="arrow-link">
                All stories <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="related-grid">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <ArticleCard article={item} variant="standard" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
