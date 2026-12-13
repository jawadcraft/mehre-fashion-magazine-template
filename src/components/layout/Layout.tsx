import { motion } from 'framer-motion'
import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'
import { AnnouncementBar } from './AnnouncementBar'
import { Masthead } from './Masthead'
import { IndexOverlay } from './IndexOverlay'
import { SearchOverlay } from './SearchOverlay'
import { Footer } from './Footer'
import { Toast } from '../shared/Toast'
import { Motif } from '../shared/Brand'

const PageLoader = () => (
  <div className="page-loader" role="status" aria-live="polite">
    <Motif />
    <span>Opening the page</span>
  </div>
)

const isTyping = (target: EventTarget | null) => {
  const element = target as HTMLElement | null
  if (!element) return false
  const tag = element.tagName?.toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || element.isContentEditable
}

export const Layout = () => {
  const theme = useLibraryStore((state) => state.theme)
  const openSearch = useUIStore((state) => state.openSearch)
  const closeAllOverlays = useUIStore((state) => state.closeAllOverlays)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) meta.content = theme === 'dark' ? '#0C1512' : '#EDF2EC'
  }, [theme])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
        return
      }
      if (event.key === '/' && !isTyping(event.target)) {
        event.preventDefault()
        openSearch()
      }
      if (event.key === 'Escape') {
        closeAllOverlays()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [openSearch, closeAllOverlays])

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ block: 'start' }), 40)
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname, location.search, location.hash])

  return (
    <div className="site">
      <AnnouncementBar />
      <Masthead />
      <main id="main-content" className="site-main">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <IndexOverlay />
      <SearchOverlay />
      <Toast />
    </div>
  )
}
