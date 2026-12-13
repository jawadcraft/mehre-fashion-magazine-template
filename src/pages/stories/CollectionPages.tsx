import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getArticle } from '../../data/articles'
import { getCategory } from '../../data/categories'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { formatDate } from '../../utils/format'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'
import { trending } from '../../data/trending'
import { trendingArticles } from '../../data/articles'

const featureSelection = [
  'the-new-language-of-luxury-pret',
  'inside-the-atelier-couture-craft',
  'pakistani-bridal-fashion-new-era',
  'lahores-creative-culture',
  'living-craft-multan-blue-pottery',
  'hunza-in-october',
  'the-return-of-the-sari',
  'rest-as-a-ritual',
]
  .map((slug) => getArticle(slug))
  .filter((article): article is NonNullable<typeof article> => Boolean(article))

const featureNotes: Record<string, string> = {
  'inside-the-atelier-couture-craft':
    'The story that set the argument for our Craft Issue: the hands, the time and the cost of a single couture garment.',
  'the-new-language-of-luxury-pret':
    'A cover story about silhouette, finishing and the quiet confidence of getting dressed for a real day.',
  'pakistani-bridal-fashion-new-era':
    'A bridal report without the noise — lighter dupattas, clearer budgets and a bride who can be herself.',
  'lahores-creative-culture':
    'A portrait of a city making things again: studios, calligraphers, ceramicists and the conversations between them.',
  'living-craft-multan-blue-pottery':
    'An on-the-ground look at a living craft, the families who keep it and the economics that decide its future.',
  'hunza-in-october':
    'A travel guide written for the valley, not for the algorithm: fewer checklists, more attention.',
  'the-return-of-the-sari':
    'A garment with a longer history than the wedding industry, finding a new generation of wearers.',
  'rest-as-a-ritual':
    'The most useful story we published this year: less face mask, more sleep, boundaries and asking for help.',
}

export const FeaturedPage = () => {
  usePageMeta({
    title: 'Featured Stories — The MEHRÉ Selection',
    description:
      'Eight essential Pakistani fashion, culture and beauty stories selected by MEHRÉ’s editorial desk — not an archive, a point of view.',
    path: '/featured',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Featured Stories', path: '/featured' },
    ]),
  })

  const [lead, ...rest] = featureSelection

  return (
    <div className="featured-dossier">
      <header className="featured-dossier__hero">
        <div className="container">
          <nav className="breadcrumb featured-dossier__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Featured</span>
          </nav>
          <div className="featured-dossier__hero-grid">
            <div>
              <p className="eyebrow">The featuring · Eight stories</p>
              <h1>
                The <em>essential</em> stories.
              </h1>
            </div>
            <div className="featured-dossier__hero-side">
              <p>
                Not everything we publish belongs here. This is a selection of the work our
                editors consider essential — the stories that set our standard.
              </p>
              <span>Independent editorial · 2026</span>
            </div>
          </div>
        </div>
      </header>

      {lead && (
        <section className="featured-dossier__lead container">
          <Reveal className="featured-dossier__lead-image">
            <img src={lead.heroImage} alt={lead.heroAlt} fetchPriority="high" />
          </Reveal>
          <div className="featured-dossier__lead-copy">
            <p className="eyebrow">The lead · {lead.section}</p>
            <h2>
              <Link to={`/stories/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p>{lead.subtitle}</p>
            <div className="featured-dossier__lead-note">
              <span>01</span>
              <p>{featureNotes[lead.slug]}</p>
            </div>
            <div className="featured-dossier__lead-meta">
              <span>{lead.readingTime} min read</span>
              <span>{formatDate(lead.publishedAt)}</span>
            </div>
            <ArrowLink to={`/stories/${lead.slug}`}>Read the story</ArrowLink>
          </div>
        </section>
      )}

      <section className="featured-dossier__list container">
        <div className="featured-dossier__list-head">
          <p className="eyebrow">The selection</p>
          <span>02 — {String(featureSelection.length).padStart(2, '0')}</span>
        </div>
        <ol>
          {rest.map((article, index) => {
            const category = getCategory(article.category)
            return (
              <li key={article.slug}>
                <Link to={`/stories/${article.slug}`} className="dossier-row">
                  <span className="dossier-row__number">{String(index + 2).padStart(2, '0')}</span>
                  <span className="dossier-row__image">
                    <img src={article.heroImage} alt="" loading="eager" />
                  </span>
                  <span className="dossier-row__body">
                    <span className="eyebrow">
                      {category?.name} · {article.readingTime} min read
                    </span>
                    <span className="dossier-row__title">{article.title}</span>
                    <span className="dossier-row__note">{featureNotes[article.slug]}</span>
                  </span>
                  <span className="dossier-row__go">
                    <ArrowUpRight size={17} strokeWidth={1.3} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="featured-dossier__standard">
        <div className="container">
          <Motif />
          <div>
            <p className="eyebrow">The standard</p>
            <p>
              A feature earns this page through reporting, originality of argument or visual
              ambition. It is never a paid placement, and it is never the whole archive.
            </p>
          </div>
          <ArrowLink to="/editorial-policy">Our editorial policy</ArrowLink>
        </div>
      </section>
    </div>
  )
}

/* ── Editor's notebook ─────────────────────────────────────────────────── */
const picksSelection = [
  'pakistani-bridal-fashion-new-era',
  'inside-the-atelier-couture-craft',
  'pakistani-skincare-brands-worth-knowing',
  'lahores-creative-culture',
  'hunza-in-october',
  'good-shoes-pakistani-streets',
]
  .map((slug) => getArticle(slug))
  .filter((article): article is NonNullable<typeof article> => Boolean(article))

const pickNotes: Record<string, string> = {
  'pakistani-bridal-fashion-new-era':
    'A bridal story that trusts the bride to know her own mind. Lighter, clearer and more personal.',
  'inside-the-atelier-couture-craft':
    'For the patience of it. We kept returning to the image of a single panel held up to the window.',
  'pakistani-skincare-brands-worth-knowing':
    'A useful map rather than a ranking — the kind of beauty story we want to read ourselves.',
  'lahores-creative-culture':
    'Because a city is a creative act. This is Lahore looking at its own hands.',
  'hunza-in-october':
    'The rare travel story that makes you want to go slower, not further.',
  'good-shoes-pakistani-streets':
    'A small, practical pleasure. A reminder that daily life deserves good design too.',
}

export const EditorsPicksPage = () => {
  usePageMeta({
    title: 'Editor’s Picks — The MEHRÉ Notebook',
    description:
      'A short, personal selection from the MEHRÉ editors: six stories we keep returning to, with notes on why they matter.',
    path: '/editors-picks',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Editor’s Picks', path: '/editors-picks' },
    ]),
  })

  const [lead, ...rest] = picksSelection

  return (
    <div className="editors-notebook">
      <header className="editors-notebook__hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Editor’s Picks</span>
          </nav>
          <div className="editors-notebook__hero-grid">
            <div>
              <p className="eyebrow">The notebook · Six stories</p>
              <h1>
                Kept <em>close.</em>
              </h1>
              <p>
                The stories the desk keeps returning to, with a note on why. This is not a ranking
                and it is not the archive. It is a short shelf of work we love.
              </p>
            </div>
            <div className="editors-notebook__signature">
              <Motif />
              <p>“An edit is a way of saying what a publication believes.”</p>
              <span>Zara Kamran · Editor-in-chief</span>
            </div>
          </div>
        </div>
      </header>

      {lead && (
        <section className="editors-notebook__lead container">
          <Reveal className="editors-notebook__lead-image">
            <img src={lead.heroImage} alt={lead.heroAlt} fetchPriority="high" />
          </Reveal>
          <div className="editors-notebook__lead-copy">
            <p className="eyebrow">The first pick · {lead.section}</p>
            <h2>
              <Link to={`/stories/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p>{lead.excerpt}</p>
            <blockquote>{pickNotes[lead.slug]}</blockquote>
            <ArrowLink to={`/stories/${lead.slug}`}>Read the story</ArrowLink>
          </div>
        </section>
      )}

      <section className="editors-notebook__grid container">
        {rest.map((article, index) => {
          const category = getCategory(article.category)
          return (
            <Reveal key={article.slug} delay={index * 0.05} className="notebook-card">
              <Link to={`/stories/${article.slug}`} className="notebook-card__image">
                <img src={article.heroImage} alt="" loading="eager" />
                <span>{String(index + 2).padStart(2, '0')}</span>
              </Link>
              <div className="notebook-card__body">
                <p className="eyebrow">
                  {category?.name} · {article.readingTime} min read
                </p>
                <h3>
                  <Link to={`/stories/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="notebook-card__note">“{pickNotes[article.slug]}”</p>
                <ArrowLink to={`/stories/${article.slug}`}>Read</ArrowLink>
              </div>
            </Reveal>
          )
        })}
      </section>

      <section className="editors-notebook__foot">
        <div className="container">
          <div>
            <p className="eyebrow">How we choose</p>
            <p>
              The list changes as the desk changes its mind. It is never paid for, never sponsored
              and never complete.
            </p>
          </div>
          <ArrowLink to="/stories">The full archive</ArrowLink>
        </div>
      </section>
    </div>
  )
}

/* ── Trending ──────────────────────────────────────────────────────────── */
export const TrendingPage = () => {
  usePageMeta({
    title: 'Trending Stories — What Pakistan Is Reading',
    description:
      'The most-read stories on MEHRÉ this week, ranked by local demo engagement. Fashion, beauty, culture and lifestyle worth your time.',
    path: '/trending',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Trending', path: '/trending' },
    ]),
  })

  return (
    <div className="collection-page trending-page">
      <header className="page-masthead container">
        <p className="eyebrow">Most read · Updated today</p>
        <h1>
          Trending <em>now.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            What readers are spending time with. Ranked by demo engagement — reads, saves and time
            on page — not by how loudly something is promoted.
          </p>
          <span className="page-masthead__folio">Week 50 · 2026</span>
        </div>
      </header>

      <div className="container trending-page__body">
        <ol className="trending-ranking">
          {trending.map((entry) => {
            const article = trendingArticles.find((item) => item.slug === entry.slug)
            if (!article) return null
            const category = getCategory(article.category)
            return (
              <li key={entry.slug}>
                <Link to={`/stories/${entry.slug}`} className="ranking-row">
                  <span className="ranking-row__rank">{String(entry.rank).padStart(2, '0')}</span>
                  <span className="ranking-row__image">
                    <img src={article.heroImage} alt="" loading="lazy" />
                  </span>
                  <span className="ranking-row__main">
                    <span className="ranking-row__meta">
                      {category?.name} · {article.readingTime} min read
                    </span>
                    <strong>{article.title}</strong>
                    <em>{article.subtitle}</em>
                  </span>
                  <span className="ranking-row__reads">
                    {entry.readership}
                    <span
                      className="ranking-row__bar"
                      aria-hidden="true"
                      style={{ width: `${100 - (entry.rank - 1) * 5}%` }}
                    />
                  </span>
                  <span className="ranking-row__arrow">
                    <ArrowUpRight size={18} strokeWidth={1.3} />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>

        <aside className="trending-aside">
          <div>
            <p className="eyebrow">Trending worlds</p>
            <div className="trending-tags">
              {['Bridal', 'Luxury pret', 'Skincare', 'Culture', 'Travel', 'Weddings'].map(
                (term, index) => (
                  <Link key={term} to={`/search?q=${encodeURIComponent(term)}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {term}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div className="trending-aside__note">
            <p className="eyebrow">A note on the numbers</p>
            <p>
              MEHRÉ has no backend. Rankings and readership figures in this demonstration are
              illustrative editorial data, not live analytics.
            </p>
            <ArrowLink to="/editorial-policy">How we work</ArrowLink>
          </div>
          <div>
            <p className="eyebrow">New this week</p>
            <ul className="trending-new">
              {trendingArticles.slice(0, 3).map((article) => (
                <li key={article.slug}>
                  <Link to={`/stories/${article.slug}`}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
