import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { searchArticles } from '../../data/articles'
import { categories } from '../../data/categories'
import { designers } from '../../data/designers'
import { brands } from '../../data/brands'
import { trendingSearches } from '../../data/trending'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useLibraryStore } from '../../store/useLibraryStore'
import { highlight } from '../../utils/format'
import { EmptyState } from '../../components/editorial/SectionHeading'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'

type SearchType = 'all' | 'stories' | 'categories' | 'designers' | 'brands'

const filters: Array<{ value: SearchType; label: string }> = [
  { value: 'all', label: 'Everything' },
  { value: 'stories', label: 'Stories' },
  { value: 'categories', label: 'Worlds' },
  { value: 'designers', label: 'Designers' },
  { value: 'brands', label: 'Brands' },
]

const Highlighted = ({ text, query }: { text: string; query: string }) => (
  <>
    {highlight(text, query).map((part, index) =>
      part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
    )}
  </>
)

export const SearchPage = () => {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const type = (params.get('type') as SearchType) ?? 'all'
  const [draft, setDraft] = useState(query)
  const recentSearches = useLibraryStore((state) => state.recentSearches)
  const addRecentSearch = useLibraryStore((state) => state.addRecentSearch)
  const clearRecentSearches = useLibraryStore((state) => state.clearRecentSearches)

  useEffect(() => setDraft(query), [query])

  usePageMeta({
    title: query ? `Search: “${query}” — MEHRÉ` : 'Search MEHRÉ',
    description:
      'Search every story, section, designer and brand in the MEHRÉ archive. A local, client-side search across Pakistani fashion, beauty, culture and lifestyle.',
    path: '/search',
  })

  const storyResults = useMemo(() => (query ? searchArticles(query) : []), [query])
  const categoryResults = useMemo(() => {
    if (!query) return []
    const q = query.toLowerCase()
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(q) ||
        category.section.toLowerCase().includes(q) ||
        category.intro.toLowerCase().includes(q) ||
        category.description.toLowerCase().includes(q),
    )
  }, [query])
  const designerResults = useMemo(() => {
    if (!query) return []
    const q = query.toLowerCase()
    return designers.filter(
      (designer) =>
        designer.name.toLowerCase().includes(q) ||
        designer.label.toLowerCase().includes(q) ||
        designer.city.toLowerCase().includes(q) ||
        designer.philosophy.toLowerCase().includes(q),
    )
  }, [query])
  const brandResults = useMemo(() => {
    if (!query) return []
    const q = query.toLowerCase()
    return brands.filter(
      (brand) =>
        brand.name.toLowerCase().includes(q) ||
        brand.category.toLowerCase().includes(q) ||
        brand.city.toLowerCase().includes(q),
    )
  }, [query])

  const total =
    (type === 'all' || type === 'stories' ? storyResults.length : 0) +
    (type === 'all' || type === 'categories' ? categoryResults.length : 0) +
    (type === 'all' || type === 'designers' ? designerResults.length : 0) +
    (type === 'all' || type === 'brands' ? brandResults.length : 0)

  const submit = (value: string) => {
    const q = value.trim()
    if (!q) return
    addRecentSearch(q)
    setParams({ q }, { replace: true })
  }

  return (
    <div className="search-page">
      <header className="search-page__head container">
        <p className="eyebrow">Search the archive</p>
        <h1>
          Find your next <em>obsession.</em>
        </h1>
        <form
          className="search-page__form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            submit(draft)
          }}
        >
          <Search size={22} strokeWidth={1.2} aria-hidden="true" />
          <label htmlFor="page-search" className="sr-only">
            Search stories, categories, designers and brands
          </label>
          <input
            id="page-search"
            type="search"
            value={draft}
            placeholder="A designer, a city, a story…"
            autoComplete="off"
            onChange={(event) => setDraft(event.target.value)}
          />
          {draft && (
            <button
              type="button"
              className="search-page__clear"
              aria-label="Clear search"
              onClick={() => {
                setDraft('')
                setParams({}, { replace: true })
              }}
            >
              <X size={17} strokeWidth={1.4} />
            </button>
          )}
          <button type="submit" className="button button--primary">
            Search
          </button>
        </form>

        {!query && (
          <div className="search-page__idle">
            <div className="search-page__quick">
              <p className="eyebrow">Trending searches</p>
              <div className="search-tags">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setDraft(term)
                      submit(term)
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            <div className="search-page__quick">
              <p className="eyebrow">Recent searches</p>
              {recentSearches.length > 0 ? (
                <div className="search-tags">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setDraft(term)
                        submit(term)
                      }}
                    >
                      {term}
                    </button>
                  ))}
                  <button type="button" className="search-tags__clear" onClick={clearRecentSearches}>
                    Clear history
                  </button>
                </div>
              ) : (
                <p className="search-page__muted">Your recent searches will appear here.</p>
              )}
            </div>
            <div className="search-page__quick">
              <p className="eyebrow">Browse by world</p>
              <div className="search-browse">
                {['Fashion', 'Beauty', 'Culture', 'Lifestyle'].map((label, index) => (
                  <Link to={`/${label.toLowerCase()}`} key={label}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {label}
                    <ArrowUpRight size={13} strokeWidth={1.4} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {query && (
        <div className="container search-page__results">
          <div className="search-page__toolbar">
            <p className="eyebrow">
              {total} {total === 1 ? 'result' : 'results'} for “{query}”
            </p>
            <div className="search-filters" role="group" aria-label="Filter search results">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={type === filter.value ? 'is-active' : undefined}
                  aria-pressed={type === filter.value}
                  onClick={() => {
                    const next = new URLSearchParams(params)
                    if (filter.value === 'all') next.delete('type')
                    else next.set('type', filter.value)
                    setParams(next, { replace: true })
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {total === 0 && (
            <EmptyState
              title={`Nothing for “${query}” yet.`}
              text="Try a broader term, check your spelling, or browse by world instead."
              action={
                <div className="search-page__empty-actions">
                  <Link className="button button--outline" to="/stories">
                    Browse all stories
                  </Link>
                  <button type="button" className="button button--ghost" onClick={() => { setDraft(''); setParams({}) }}>
                    Clear search
                  </button>
                </div>
              }
            />
          )}

          {(type === 'all' || type === 'stories') && storyResults.length > 0 && (
            <section className="search-section">
              <div className="search-section__head">
                <h2>
                  Stories <span>({storyResults.length})</span>
                </h2>
                <ArrowLink to={`/stories?q=${encodeURIComponent(query)}`}>Full archive search</ArrowLink>
              </div>
              <ol className="search-story-list">
                {storyResults.slice(0, 8).map((article, index) => (
                  <li key={article.slug}>
                    <span className="search-story-list__index">{String(index + 1).padStart(2, '0')}</span>
                    <div className="search-story-list__item">
                      <p className="eyebrow">
                        {article.section} · {article.readingTime} min read
                      </p>
                      <h3>
                        <Link to={`/stories/${article.slug}`}>
                          <Highlighted text={article.title} query={query} />
                        </Link>
                      </h3>
                      <p>
                        <Highlighted text={article.subtitle} query={query} />
                      </p>
                    </div>
                    <Link to={`/stories/${article.slug}`} aria-label={`Read ${article.title}`}>
                      <ArrowUpRight size={17} strokeWidth={1.4} />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(type === 'all' || type === 'categories') && categoryResults.length > 0 && (
            <section className="search-section">
              <div className="search-section__head">
                <h2>
                  Worlds <span>({categoryResults.length})</span>
                </h2>
              </div>
              <div className="search-category-grid">
                {categoryResults.map((category) => (
                  <Link key={category.slug} to={category.path} className="search-category">
                    <img src={category.image} alt="" loading="lazy" />
                    <span>
                      <em>{category.section}</em>
                      <strong>
                        <Highlighted text={category.name} query={query} />
                      </strong>
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.4} />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {(type === 'all' || type === 'designers') && designerResults.length > 0 && (
            <section className="search-section">
              <div className="search-section__head">
                <h2>
                  Designers <span>({designerResults.length})</span>
                </h2>
                <ArrowLink to="/designers">The directory</ArrowLink>
              </div>
              <div className="search-makers">
                {designerResults.map((designer) => (
                  <Link to={`/designers/${designer.slug}`} key={designer.slug} className="search-maker">
                    <img src={designer.image} alt="" loading="lazy" />
                    <span>
                      <em>Fictional profile · {designer.city}</em>
                      <strong>{designer.label}</strong>
                      {designer.name}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.4} />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {(type === 'all' || type === 'brands') && brandResults.length > 0 && (
            <section className="search-section">
              <div className="search-section__head">
                <h2>
                  Brands <span>({brandResults.length})</span>
                </h2>
                <ArrowLink to="/brands">All brands</ArrowLink>
              </div>
              <div className="search-makers">
                {brandResults.map((brand) => (
                  <Link to={`/brands/${brand.slug}`} key={brand.slug} className="search-maker">
                    <img src={brand.image} alt="" loading="lazy" />
                    <span>
                      <em>{brand.category} · {brand.city}</em>
                      <strong>{brand.name}</strong>
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.4} />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {!query && (
        <div className="search-page__foot container">
          <Motif />
          <p>
            Looking for a specific subject? Try “zardozi”, “lawn”, “Hunza”, “bridal”, “oud” or
            “Lahore”. Our archive is local and searchable by title, section, tag, designer and city.
          </p>
        </div>
      )}
    </div>
  )
}
