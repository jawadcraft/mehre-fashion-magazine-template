import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { magazineIssues, getIssue } from '../../data/magazineIssues'
import { getArticle } from '../../data/articles'
import { usePageMeta, breadcrumbJsonLd, absoluteUrl } from '../../hooks/usePageMeta'
import { formatDate } from '../../utils/format'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

export const CoversPage = () => {
  usePageMeta({
    title: 'The Covers — MEHRÉ Magazine Archive',
    description:
      'Browse every MEHRÉ magazine cover, from the bridal issue to the craft issue. Six covers, and the stories behind them.',
    path: '/covers',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'The Covers', path: '/covers' },
    ]),
  })

  return (
    <div className="covers-page">
      <header className="page-masthead container">
        <p className="eyebrow">The magazine · Six issues</p>
        <h1>
          The <em>covers.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            A cover is an argument. Each issue of MEHRÉ begins with one image and a set of stories
            that try to live up to it.
          </p>
          <span className="page-masthead__folio">2025 — 2026</span>
        </div>
      </header>

      <section className="covers-gallery container">
        {magazineIssues.map((issue, index) => (
          <Reveal key={issue.slug} delay={(index % 3) * 0.07} className="covers-gallery__item">
            <Link to={`/covers/${issue.slug}`} className="magazine-cover magazine-cover--gallery">
              <img src={issue.coverImage} alt={issue.coverAlt} loading={index < 2 ? 'eager' : 'lazy'} />
              <span className="magazine-cover__masthead">MEHRÉ</span>
              <span className="magazine-cover__issue">Issue {issue.number}</span>
              <span className="magazine-cover__date">{issue.season}</span>
              <span className="magazine-cover__line">{issue.coverLines[0]}</span>
            </Link>
            <div className="covers-gallery__meta">
              <div>
                <h2>
                  <Link to={`/covers/${issue.slug}`}>{issue.title}</Link>
                </h2>
                <p>{issue.subtitle}</p>
              </div>
              <span>{formatDate(issue.releaseDate, 'short')}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="covers-note container">
        <Motif />
        <div>
          <p className="eyebrow">A note on the covers</p>
          <p>
            MEHRÉ’s covers are original editorial artworks created for this publication. They are
            not affiliated with any magazine, designer or brand shown or referenced elsewhere on the
            site.
          </p>
          <ArrowLink to="/licensing">Visual asset ownership</ArrowLink>
        </div>
      </section>
    </div>
  )
}

export const IssuePage = () => {
  const { slug = '' } = useParams()
  const issue = getIssue(slug)
  const story = issue ? getArticle(issue.coverStory) : undefined
  const featured = issue
    ? issue.featuredArticles
        .map((articleSlug) => getArticle(articleSlug))
        .filter((article) => Boolean(article))
        .slice(0, 4)
    : []

  usePageMeta({
    title: issue ? `Issue ${issue.number}: ${issue.title}` : 'Issue not found',
    description: issue?.subtitle ?? 'This issue could not be found.',
    path: `/covers/${slug}`,
    image: issue?.coverImage,
    jsonLd: issue
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `MEHRÉ Issue ${issue.number}: ${issue.title}`,
            description: issue.subtitle,
            datePublished: issue.releaseDate,
            image: absoluteUrl(issue.coverImage),
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'The Covers', path: '/covers' },
            { name: `Issue ${issue.number}`, path: `/covers/${issue.slug}` },
          ]),
        ]
      : undefined,
  })

  if (!issue) return <NotFoundPage />

  const index = magazineIssues.findIndex((item) => item.slug === issue.slug)
  const previous = magazineIssues[index + 1]
  const next = magazineIssues[index - 1]

  return (
    <div className="issue-page">
      <div className="container">
        <nav className="breadcrumb issue-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/covers">The Covers</Link>
          <span aria-hidden="true">/</span>
          <span>Issue {issue.number}</span>
        </nav>
      </div>

      <header className="issue-layout container">
        <Reveal className="issue-cover">
          <Link to={`/stories/${issue.coverStory}`} className="magazine-cover magazine-cover--issue">
            <img src={issue.coverImage} alt={issue.coverAlt} fetchPriority="high" />
            <span className="magazine-cover__masthead">MEHRÉ</span>
            <span className="magazine-cover__issue">Issue {issue.number}</span>
            <span className="magazine-cover__date">{issue.season}</span>
            <span className="magazine-cover__line">{issue.coverLines[0]}</span>
          </Link>
          <p className="issue-cover__caption">
            <span>{issue.coverAlt}</span>
            <em>Cover artwork for MEHRÉ. All rights reserved.</em>
          </p>
        </Reveal>

        <div className="issue-copy">
          <p className="eyebrow">
            Issue {issue.number} · {issue.season}
          </p>
          <h1>{issue.title}</h1>
          <p className="issue-copy__subtitle">{issue.subtitle}</p>
          <p className="issue-copy__note">{issue.note}</p>
          <dl className="issue-details">
            <div>
              <dt>Released</dt>
              <dd>{formatDate(issue.releaseDate)}</dd>
            </div>
            <div>
              <dt>Cover story</dt>
              <dd>
                <Link to={`/stories/${issue.coverStory}`}>{story?.title ?? 'Read the cover story'}</Link>
              </dd>
            </div>
            <div>
              <dt>Edition</dt>
              <dd>Digital · English</dd>
            </div>
          </dl>
          <ul className="issue-cover-lines">
            {issue.coverLines.map((line, lineIndex) => (
              <li key={line}>
                <span>{String(lineIndex + 1).padStart(2, '0')}</span>
                {line}
              </li>
            ))}
          </ul>
          <div className="issue-actions">
            <Link className="button button--primary" to={`/stories/${issue.coverStory}`}>
              Read the cover story <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <ArrowLink to="/newsletter">Get the next issue letter</ArrowLink>
          </div>
        </div>
      </header>

      <section className="section issue-contents">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">Inside the issue</span>
              </div>
              <h2 className="section-head__title">
                What’s <em>inside.</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>Four stories from Issue {issue.number}, chosen to give you the shape of it.</p>
            </div>
          </div>
          <div className="issue-stories">
            {featured.map((article, storyIndex) =>
              article ? (
                <Reveal key={article.slug} delay={storyIndex * 0.06}>
                  <ArticleCard article={article} variant="standard" showExcerpt={storyIndex === 0} />
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <nav className="issue-nav container" aria-label="Issue navigation">
        {previous ? (
          <Link to={`/covers/${previous.slug}`}>
            <span className="eyebrow">Previous issue</span>
            <strong>Issue {previous.number} — {previous.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/covers/${next.slug}`} className="issue-nav__next">
            <span className="eyebrow">Next issue</span>
            <strong>Issue {next.number} — {next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <section className="issue-archive container">
        <p className="eyebrow">The archive</p>
        <div className="issue-archive__row">
          {magazineIssues
            .filter((item) => item.slug !== issue.slug)
            .map((item) => (
              <Link key={item.slug} to={`/covers/${item.slug}`}>
                <img src={item.coverImage} alt={item.coverAlt} loading="lazy" />
                <span>Issue {item.number}</span>
                <em>{item.title}</em>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
