import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock3, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchArticles } from '../../data/articles'
import { categories } from '../../data/categories'
import { designers } from '../../data/designers'
import { brands } from '../../data/brands'
import { trendingSearches } from '../../data/trending'
import { useBodyLock, useFocusTrap } from '../../hooks/useUI'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'
import { Motif } from '../shared/Brand'

type Result = { title: string; meta: string; path: string; group: string }

export const SearchOverlay = () => {
  const open = useUIStore((state) => state.searchOpen)
  const closeSearch = useUIStore((state) => state.closeSearch)
  const recentSearches = useLibraryStore((state) => state.recentSearches)
  const addRecentSearch = useLibraryStore((state) => state.addRecentSearch)
  const clearRecentSearches = useLibraryStore((state) => state.clearRecentSearches)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useBodyLock(open)
  useFocusTrap(panelRef, open, closeSearch)

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(-1)
      window.setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim()
    if (!q) return [] as Result[]
    const normalized = q.toLowerCase()
    const storyResults = searchArticles(q)
      .slice(0, 5)
      .map((article) => ({
        title: article.title,
        meta: `${article.section} · ${article.readingTime} min read`,
        path: `/stories/${article.slug}`,
        group: 'Stories',
      }))
    const categoryResults = categories
      .filter(
        (category) =>
          category.name.toLowerCase().includes(normalized) ||
          category.intro.toLowerCase().includes(normalized),
      )
      .slice(0, 4)
      .map((category) => ({
        title: category.name,
        meta: category.section,
        path: category.path,
        group: 'Sections',
      }))
    const designerResults = designers
      .filter(
        (designer) =>
          designer.name.toLowerCase().includes(normalized) ||
          designer.label.toLowerCase().includes(normalized),
      )
      .map((designer) => ({
        title: `${designer.label} — ${designer.name}`,
        meta: `Designer · ${designer.city}`,
        path: `/designers/${designer.slug}`,
        group: 'Designers & brands',
      }))
    const brandResults = brands
      .filter(
        (brand) =>
          brand.name.toLowerCase().includes(normalized) ||
          brand.category.toLowerCase().includes(normalized),
      )
      .map((brand) => ({
        title: brand.name,
        meta: `Brand · ${brand.category}`,
        path: `/brands/${brand.slug}`,
        group: 'Designers & brands',
      }))
    return [...storyResults, ...categoryResults, ...designerResults, ...brandResults].slice(0, 12)
  }, [query])

  const grouped = useMemo(() => {
    const map = new Map<string, Result[]>()
    results.forEach((result) => {
      const list = map.get(result.group) ?? []
      list.push(result)
      map.set(result.group, list)
    })
    return Array.from(map.entries())
  }, [results])

  const goTo = (result: Result) => {
    addRecentSearch(query)
    closeSearch()
    navigate(result.path)
  }

  const submitSearch = () => {
    const q = query.trim()
    if (!q) return
    addRecentSearch(q)
    closeSearch()
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search MEHRÉ"
        >
          <motion.div
            className="search-overlay__panel"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            exit={{ y: -12 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="search-overlay__top">
              <span className="search-overlay__mark">
                <Motif />
              </span>
              <span className="eyebrow">Search the archive</span>
              <button
                type="button"
                className="search-overlay__close"
                onClick={closeSearch}
                aria-label="Close search"
              >
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>

            <form
              className="search-overlay__form"
              onSubmit={(event) => {
                event.preventDefault()
                submitSearch()
              }}
              role="search"
            >
              <Search size={26} strokeWidth={1.1} aria-hidden="true" />
              <label htmlFor="overlay-search" className="sr-only">
                Search stories, sections, designers and brands
              </label>
              <input
                id="overlay-search"
                ref={inputRef}
                type="search"
                value={query}
                placeholder="Search a story, a designer, a city…"
                autoComplete="off"
                data-autofocus
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(-1)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    setActiveIndex((current) => Math.min(results.length - 1, current + 1))
                  }
                  if (event.key === 'ArrowUp') {
                    event.preventDefault()
                    setActiveIndex((current) => Math.max(-1, current - 1))
                  }
                  if (event.key === 'Enter' && activeIndex >= 0) {
                    event.preventDefault()
                    goTo(results[activeIndex])
                  }
                }}
              />
              <button type="button" className="search-overlay__submit" onClick={submitSearch}>
                Search <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </form>

            <div className="search-overlay__body">
              {query.trim() === '' && (
                <div className="search-overlay__idle">
                  <div className="search-suggest">
                    <div className="search-suggest__heading">
                      <span className="eyebrow">Recent searches</span>
                      {recentSearches.length > 0 && (
                        <button type="button" onClick={clearRecentSearches}>
                          Clear
                        </button>
                      )}
                    </div>
                    {recentSearches.length > 0 ? (
                      <ul className="search-history">
                        {recentSearches.map((item) => (
                          <li key={item}>
                            <button type="button" onClick={() => setQuery(item)}>
                              <Clock3 size={13} strokeWidth={1.4} aria-hidden="true" />
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="search-overlay__muted">
                        Nothing yet. Try a story, a category or a designer.
                      </p>
                    )}
                  </div>

                  <div className="search-suggest">
                    <p className="eyebrow">Trending searches</p>
                    <div className="search-tags">
                      {trendingSearches.map((term) => (
                        <button key={term} type="button" onClick={() => setQuery(term)}>
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="search-suggest search-suggest--index">
                    <p className="eyebrow">Start with an issue</p>
                    <div className="search-starters">
                      {['Fashion', 'Beauty', 'Culture', 'Lifestyle'].map((label, index) => (
                        <Link
                          key={label}
                          to={`/${label.toLowerCase()}`}
                          onClick={closeSearch}
                          className="search-starter"
                        >
                          <span>{String(index + 1).padStart(2, '0')}</span>
                          {label}
                          <ArrowUpRight size={14} strokeWidth={1.4} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {query.trim() !== '' && results.length === 0 && (
                <div className="search-overlay__empty">
                  <p className="eyebrow">No results</p>
                  <h3>Nothing for “{query}” yet.</h3>
                  <p>
                    Try a broader term — <button type="button" onClick={() => setQuery('bridal')}>bridal</button>,{' '}
                    <button type="button" onClick={() => setQuery('lawn')}>lawn</button> or{' '}
                    <button type="button" onClick={() => setQuery('Lahore')}>Lahore</button>.
                  </p>
                </div>
              )}

              {query.trim() !== '' && results.length > 0 && (
                <div className="search-results">
                  <p className="search-results__count">
                    {results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”
                  </p>
                  {grouped.map(([group, items]) => (
                    <section key={group} className="search-group">
                      <h3 className="search-group__label">{group}</h3>
                      <ul>
                        {items.map((result) => {
                          const index = results.indexOf(result)
                          return (
                            <li key={`${result.group}-${result.path}`}>
                              <button
                                type="button"
                                className={`search-result${activeIndex === index ? ' is-active' : ''}`}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => goTo(result)}
                              >
                                <span className="search-result__main">
                                  <strong>{result.title}</strong>
                                  <em>{result.meta}</em>
                                </span>
                                <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </section>
                  ))}
                  <p className="search-results__hint">
                    Press Enter to see all results for “{query}” in the archive.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
