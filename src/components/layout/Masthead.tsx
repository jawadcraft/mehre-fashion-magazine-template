import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Bookmark, ChevronDown, Menu, Moon, Search, Sun } from 'lucide-react'
import { primaryNav } from '../../data/navigation'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'
import { Logo } from '../shared/Brand'

const issueLine = 'Sunday, 13 December 2026'

const megaFeatures: Record<string, { image: string; title: string; label: string; path: string }> = {
  Fashion: {
    image: 'assets/images/fashion/luxury-pret-collection-01.webp',
    label: 'The cover story',
    title: 'The New Language of Luxury Pret',
    path: '/stories/the-new-language-of-luxury-pret',
  },
  Beauty: {
    image: 'assets/images/beauty/pakistani-skincare-editorial-01.webp',
    label: 'The beauty report',
    title: 'Pakistani Skincare Brands Worth Knowing',
    path: '/stories/pakistani-skincare-brands-worth-knowing',
  },
  Culture: {
    image: 'assets/images/culture/urdu-design-01.webp',
    label: 'The culture desk',
    title: 'Lahore’s Creative Culture',
    path: '/stories/lahores-creative-culture',
  },
  Lifestyle: {
    image: 'assets/images/lifestyle/home-decor-editorial-01.webp',
    label: 'The Sunday pages',
    title: 'A Beautiful Home on a Realistic Budget',
    path: '/stories/beautiful-home-realistic-budget',
  },
}

export const Masthead = () => {
  const theme = useLibraryStore((state) => state.theme)
  const toggleTheme = useLibraryStore((state) => state.toggleTheme)
  const bookmarks = useLibraryStore((state) => state.bookmarks)
  const openSearch = useUIStore((state) => state.openSearch)
  const openIndex = useUIStore((state) => state.openIndex)
  const closeAllOverlays = useUIStore((state) => state.closeAllOverlays)
  const searchOpen = useUIStore((state) => state.searchOpen)
  const indexOpen = useUIStore((state) => state.indexOpen)
  const [docked, setDocked] = useState(false)
  const [openMega, setOpenMega] = useState<string | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const thresholdRef = useRef(0)
  const location = useLocation()

  useEffect(() => {
    closeAllOverlays()
    setOpenMega(null)
  }, [location.pathname, closeAllOverlays])

  useEffect(() => {
    if (!openMega) return
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMega(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMega(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMega])

  useEffect(() => {
    const measure = () => {
      if (sentinelRef.current) {
        thresholdRef.current = sentinelRef.current.getBoundingClientRect().top + window.scrollY
      }
    }

    const onScroll = () => {
      const shouldDock = window.scrollY >= Math.max(0, thresholdRef.current - 1)
      setDocked((current) => (current === shouldDock ? current : shouldDock))
    }

    measure()
    onScroll()

    const onResize = () => {
      measure()
      onScroll()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => undefined)

    const observer = sentinelRef.current ? new ResizeObserver(measure) : null
    if (observer && sentinelRef.current?.parentElement) {
      observer.observe(sentinelRef.current.parentElement)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [])

  return (
    <header className={`masthead${docked ? ' is-docked' : ''}`}>
      <div className="masthead__top container">
        <div className="masthead__meta masthead__meta--left">
          <span className="masthead__place">Lahore, PK</span>
          <span className="masthead__date">{issueLine}</span>
        </div>
        <Logo />
        <div className="masthead__utilities">
          <button
            type="button"
            className="utility-button"
            onClick={openSearch}
            aria-label="Open search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
          >
            <Search size={18} strokeWidth={1.4} aria-hidden="true" />
            <span className="utility-button__label">Search</span>
          </button>
          <Link
            to="/saved"
            className="utility-button masthead__saved"
            aria-label={`Saved stories${bookmarks.length ? `, ${bookmarks.length} saved` : ''}`}
          >
            <Bookmark size={18} strokeWidth={1.4} aria-hidden="true" />
            {bookmarks.length > 0 && <span className="saved-count">{bookmarks.length}</span>}
            <span className="utility-button__label">Saved</span>
          </Link>
          <button
            type="button"
            className="utility-button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark reading theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? (
              <Moon size={18} strokeWidth={1.4} aria-hidden="true" />
            ) : (
              <Sun size={18} strokeWidth={1.4} aria-hidden="true" />
            )}
            <span className="utility-button__label">Theme</span>
          </button>
          <Link to="/newsletter" className="masthead__subscribe">
            Subscribe
          </Link>
          <button
            type="button"
            className="masthead__menu"
            onClick={openIndex}
            aria-label="Open the MEHRÉ index menu"
            aria-haspopup="dialog"
            aria-expanded={indexOpen}
          >
            <Menu size={19} strokeWidth={1.4} aria-hidden="true" />
            <span>Index</span>
          </button>
        </div>
      </div>

      <div ref={sentinelRef} className="masthead__dock-sentinel" aria-hidden="true" />
      <div className={`masthead__contents${docked ? ' is-docked' : ''}`}>
        <div className="container masthead__contents-inner">
          <Link to="/" className="masthead__contents-brand" aria-label="MEHRÉ — home">
            <span className="wordmark__name">
              MEHR<span className="wordmark__accent">É</span>
            </span>
          </Link>

          <nav
            className="primary-nav"
            aria-label="Primary"
            ref={navRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenMega(null)
            }}
          >
            {primaryNav.map((item) => {
              const active = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)
              if (!item.children) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `primary-nav__link${isActive ? ' is-active' : ''}`
                    }
                    end={item.path === '/'}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                )
              }
              const open = openMega === item.path
              return (
                <div
                  key={item.path}
                  className={`mega-nav__item${open ? ' is-open' : ''}`}
                  onMouseEnter={() => setOpenMega(item.path)}
                  onMouseLeave={() => setOpenMega(null)}
                >
                  <button
                    type="button"
                    className={`primary-nav__link mega-nav__trigger${active ? ' is-active' : ''}`}
                    aria-expanded={open}
                    aria-controls={`mega-${item.label.toLowerCase()}`}
                    onClick={() => setOpenMega((current) => (current === item.path ? null : item.path))}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setOpenMega(null)
                    }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={12} strokeWidth={1.4} aria-hidden="true" />
                  </button>

                  {open && (
                    <div
                      className="mega-menu"
                      id={`mega-${item.label.toLowerCase()}`}
                      aria-label={`${item.label} menu`}
                    >
                      <div className="container mega-menu__inner">
                        <div className="mega-menu__lead">
                          <p className="eyebrow">Explore {item.label}</p>
                          <h2>
                            The {item.label.toLowerCase()} <em>desk</em>
                          </h2>
                          <p>
                            Every story, idea and image from the MEHRÉ {item.label.toLowerCase()}{' '}
                            team, in one place.
                          </p>
                          <Link to={item.path} className="arrow-link" onClick={() => setOpenMega(null)}>
                            <span>All {item.label}</span>
                            <ArrowRight size={13} strokeWidth={1.4} aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="mega-menu__links">
                          {item.children.map((link, index) => (
                            <Link key={link.path} to={link.path} onClick={() => setOpenMega(null)}>
                              <span>{String(index + 1).padStart(2, '0')}</span>
                              {link.label}
                            </Link>
                          ))}
                        </div>

                        {megaFeatures[item.label] && (
                          <Link
                            to={megaFeatures[item.label].path}
                            className="mega-menu__feature"
                            onClick={() => setOpenMega(null)}
                          >
                            <img
                              src={megaFeatures[item.label].image}
                              alt=""
                              loading="eager"
                            />
                            <span>
                              <em>{megaFeatures[item.label].label}</em>
                              <strong>{megaFeatures[item.label].title}</strong>
                            </span>
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div className="masthead__contents-actions">
            <button
              type="button"
              className="masthead__contents-search"
              onClick={openSearch}
              aria-label="Open search"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
            >
              <Search size={16} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="index-button"
              onClick={openIndex}
              aria-haspopup="dialog"
              aria-expanded={indexOpen}
            >
              <span className="index-button__mark" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              Index
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
