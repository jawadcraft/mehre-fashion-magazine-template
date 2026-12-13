import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { articles, searchArticles } from '../../data/articles'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { EmptyState } from '../../components/editorial/SectionHeading'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'

const sections = ['all', 'fashion', 'beauty', 'wellness', 'lifestyle', 'culture', 'entertainment']
const sortOptions = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'az', label: 'A — Z' },
  { value: 'reading', label: 'Longest reads' },
]

export const StoriesPage = () => {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const section = params.get('section') ?? 'all'
  const sort = params.get('sort') ?? 'newest'
  const [visible, setVisible] = useState(10)
  const [searchDraft, setSearchDraft] = useState(query)

  usePageMeta({
    title: 'All Stories — The MEHRÉ Archive',
    description:
      'Browse every story in the MEHRÉ archive: Pakistani fashion, bridal, beauty, culture, lifestyle, design and the people shaping the country’s visual culture.',
    path: '/stories',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'All Stories', path: '/stories' },
    ]),
  })

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'all' && value !== 'newest') next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
    setVisible(10)
  }

  const results = useMemo(() => {
    let list = query ? searchArticles(query) : [...articles]
    if (section !== 'all') list = list.filter((article) => article.section.toLowerCase() === section)
    switch (sort) {
      case 'oldest':
        list = [...list].sort(
          (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime(),
        )
        break
      case 'az':
        list = [...list].sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'reading':
        list = [...list].sort((a, b) => b.readingTime - a.readingTime)
        break
      default:
        list = [...list].sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
        )
    }
    return list
  }, [query, section, sort])

  const counts = Object.fromEntries(
    sections.map((value) => [
      value,
      value === 'all'
        ? articles.length
        : articles.filter((article) => article.section.toLowerCase() === value).length,
    ]),
  )

  const resetAll = () => {
    setSearchDraft('')
    setParams({}, { replace: true })
    setVisible(10)
  }

  return (
    <div className="archive-v2">
      <header className="archive-v2__hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>The archive</span>
          </nav>
          <div className="archive-v2__hero-grid">
            <div>
              <p className="eyebrow">The archive · {articles.length} stories</p>
              <h1>
                Every <em>story.</em>
              </h1>
            </div>
            <div className="archive-v2__hero-side">
              <p>
                Fashion, beauty, culture, food, travel and the arguments in between. The complete
                MEHRÉ archive, searchable and sorted.
              </p>
              <span>Since 2024 · Lahore</span>
            </div>
          </div>
        </div>
      </header>

      <section className="archive-v2__body container">
        <aside className="archive-v2__rail">
          <div className="archive-v2__rail-head">
            <p className="eyebrow">Find your way</p>
            <Motif />
          </div>

          <form
            className="archive-v2__search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              updateParam('q', searchDraft.trim())
            }}
          >
            <label htmlFor="archive-v2-search" className="sr-only">
              Search the archive
            </label>
            <Search size={17} strokeWidth={1.4} aria-hidden="true" />
            <input
              id="archive-v2-search"
              type="search"
              value={searchDraft}
              placeholder="Search the archive…"
              onChange={(event) => setSearchDraft(event.target.value)}
            />
            {searchDraft && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchDraft('')
                  updateParam('q', '')
                }}
              >
                <X size={15} strokeWidth={1.4} />
              </button>
            )}
            <button type="submit" className="archive-v2__search-submit">
              Go
            </button>
          </form>

          <nav className="archive-v2__filters" aria-label="Filter by section">
            {sections.map((value) => (
              <button
                key={value}
                type="button"
                className={section === value ? 'is-active' : undefined}
                aria-pressed={section === value}
                onClick={() => updateParam('section', value)}
              >
                <span>{value === 'all' ? 'All worlds' : value.charAt(0).toUpperCase() + value.slice(1)}</span>
                <em>{String(counts[value] ?? 0).padStart(2, '0')}</em>
              </button>
            ))}
          </nav>

          <div className="archive-v2__sort">
            <label htmlFor="archive-v2-sort">Sort</label>
            <select
              id="archive-v2-sort"
              value={sort}
              onChange={(event) => updateParam('sort', event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <p className="archive-v2__rail-note">
            {results.length} {results.length === 1 ? 'story' : 'stories'}
            {query && (
              <>
                {' '}
                for “{query}”{' '}
                <button type="button" onClick={resetAll}>
                  clear
                </button>
              </>
            )}
          </p>
        </aside>

        <div className="archive-v2__results">
          <div className="archive-v2__results-head">
            <p className="eyebrow">{query ? `Search results` : 'The complete archive'}</p>
            <span>
              {results.length} {results.length === 1 ? 'story' : 'stories'}
            </span>
          </div>

          {results.length > 0 ? (
            <>
              <div className="archive-v2__grid">
                {results.slice(0, visible).map((article, index) => (
                  <Reveal key={article.slug} delay={(index % 3) * 0.04}>
                    <ArticleCard article={article} variant="standard" showExcerpt={index === 0} />
                  </Reveal>
                ))}
              </div>
              {visible < results.length && (
                <div className="archive-v2__more">
                  <button
                    type="button"
                    className="button button--outline"
                    onClick={() => setVisible((current) => current + 10)}
                  >
                    Load more stories
                  </button>
                  <p>
                    Showing {Math.min(visible, results.length)} of {results.length}
                  </p>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title="No stories match that search."
              text="Try a broader term, or clear the filters and browse the archive as it is."
              action={
                <button type="button" className="button button--outline" onClick={resetAll}>
                  Clear filters
                </button>
              }
            />
          )}
        </div>
      </section>

      <div className="archive-v2__foot container">
        <p>
          Looking for something specific? Search by designer, city or category from the{' '}
          <ArrowLink to="/search">search page</ArrowLink>.
        </p>
      </div>
    </div>
  )
}
