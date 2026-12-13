import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { indexNav } from '../../data/navigation'
import { currentIssue } from '../../data/magazineIssues'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'
import { useBodyLock, useFocusTrap } from '../../hooks/useUI'
import { Logo, Motif } from '../shared/Brand'

export const IndexOverlay = () => {
  const open = useUIStore((state) => state.indexOpen)
  const closeIndex = useUIStore((state) => state.closeIndex)
  const openSearch = useUIStore((state) => state.openSearch)
  const theme = useLibraryStore((state) => state.theme)
  const toggleTheme = useLibraryStore((state) => state.toggleTheme)
  const ref = useRef<HTMLDivElement>(null)

  useBodyLock(open)
  useFocusTrap(ref, open, closeIndex)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="index-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="MEHRÉ index"
        >
          <motion.div
            className="index-overlay__inner"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="index-overlay__top container">
              <Logo />
              <div className="index-overlay__actions">
                <button
                  type="button"
                  className="index-overlay__utility"
                  onClick={() => {
                    closeIndex()
                    openSearch()
                  }}
                >
                  <Search size={16} strokeWidth={1.4} /> Search
                </button>
                <button
                  type="button"
                  className="index-overlay__utility"
                  onClick={toggleTheme}
                >
                  {theme === 'light' ? 'Dark reading' : 'Light reading'}
                </button>
                <button
                  type="button"
                  className="index-overlay__close"
                  onClick={closeIndex}
                  aria-label="Close index"
                  data-autofocus
                >
                  <X size={22} strokeWidth={1.2} />
                </button>
              </div>
            </div>

            <div className="index-overlay__body container">
              <div className="index-overlay__lead">
                <p className="eyebrow">The contents · Issue {currentIssue.number}</p>
                <h2>
                  Index
                  <span>.</span>
                </h2>
                <p className="index-overlay__intro">
                  A magazine for the way Pakistan dresses, lives and looks at itself. Find your way
                  in.
                </p>
                <Link to="/covers" className="index-overlay__issue" onClick={closeIndex}>
                  <img src={currentIssue.coverImage} alt={currentIssue.coverAlt} loading="lazy" />
                  <span>
                    <strong>{currentIssue.title}</strong>
                    <em>{currentIssue.season}</em>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                </Link>
                <Motif className="index-overlay__motif" />
              </div>

              <nav className="index-overlay__nav" aria-label="Site index">
                {indexNav.map((group, groupIndex) => (
                  <div className="index-group" key={group.title}>
                    <p className="index-group__label">
                      <span>{String(groupIndex + 1).padStart(2, '0')}</span>
                      {group.title}
                    </p>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.path}>
                          <Link to={link.path} onClick={closeIndex}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            <div className="index-overlay__foot container">
              <Link to="/newsletter" onClick={closeIndex} className="index-overlay__foot-cta">
                Subscribe to the letters <ArrowUpRight size={14} strokeWidth={1.4} />
              </Link>
              <p>Lahore · Karachi · Islamabad · Multan · Hunza</p>
              <p className="index-overlay__demo">MEHRÉ is a fictional editorial demonstration.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
