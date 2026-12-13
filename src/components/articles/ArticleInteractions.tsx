import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Bookmark, Check, Copy, Link2, Minus, Plus, Share2 } from 'lucide-react'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'
import { getArticleHeadings } from '../../utils/article'
import type { ArticleBlock } from '../../types'

// ── Reading progress ────────────────────────────────────────────────────────
export const ReadingProgress = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="reading-progress" aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
    </div>
  )
}

// ── Bookmark ────────────────────────────────────────────────────────────────
export const BookmarkButton = ({
  slug,
  withLabel = false,
  className = '',
}: {
  slug: string
  withLabel?: boolean
  className?: string
}) => {
  const bookmarks = useLibraryStore((state) => state.bookmarks)
  const toggleBookmark = useLibraryStore((state) => state.toggleBookmark)
  const showToast = useUIStore((state) => state.showToast)
  const saved = bookmarks.includes(slug)

  return (
    <button
      type="button"
      className={`icon-text-button${saved ? ' is-saved' : ''} ${className}`.trim()}
      aria-pressed={saved}
      aria-label={saved ? 'Remove story from saved list' : 'Save story to reading list'}
      onClick={() => {
        const isNowSaved = toggleBookmark(slug)
        showToast(isNowSaved ? 'Story saved to your reading list.' : 'Story removed from your reading list.')
      }}
    >
      <Bookmark size={17} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {withLabel && <span>{saved ? 'Saved' : 'Save story'}</span>}
    </button>
  )
}

// ── Share / copy ────────────────────────────────────────────────────────────
export const ShareControls = ({ title }: { title: string }) => {
  const showToast = useUIStore((state) => state.showToast)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast('Story link copied to clipboard.')
    } catch {
      showToast('Copy unavailable in this browser. You can copy the URL from the address bar.')
    }
  }
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} — MEHRÉ`, url: window.location.href })
      } catch {
        /* dismissed */
      }
    } else {
      await copy()
    }
  }

  return (
    <div className="share-controls">
      <button type="button" className="share-control" onClick={copy}>
        <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
        <span>Copy link</span>
      </button>
      <button type="button" className="share-control" onClick={share}>
        <Share2 size={15} strokeWidth={1.5} aria-hidden="true" />
        <span>Share</span>
      </button>
    </div>
  )
}

export const CopyLinkInline = () => {
  const showToast = useUIStore((state) => state.showToast)
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="copy-inline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href)
          setCopied(true)
          showToast('Story link copied.')
          window.setTimeout(() => setCopied(false), 2200)
        } catch {
          showToast('Copy unavailable. Please copy the URL manually.')
        }
      }}
    >
      {copied ? <Check size={14} /> : <Link2 size={14} />}
      <span>{copied ? 'Copied' : 'Copy link'}</span>
    </button>
  )
}

// ── Reading size ────────────────────────────────────────────────────────────
const sizes = ['sm', 'md', 'lg'] as const

export const ReadingSettings = () => {
  const readingSize = useLibraryStore((state) => state.readingSize)
  const setReadingSize = useLibraryStore((state) => state.setReadingSize)
  const index = sizes.indexOf(readingSize)
  return (
    <div className="reading-settings" role="group" aria-label="Reading text size">
      <span>Text size</span>
      <button
        type="button"
        aria-label="Decrease reading text size"
        disabled={index === 0}
        onClick={() => setReadingSize(sizes[Math.max(0, index - 1)])}
      >
        <Minus size={13} strokeWidth={1.6} />
      </button>
      <button
        type="button"
        aria-label="Increase reading text size"
        disabled={index === sizes.length - 1}
        onClick={() => setReadingSize(sizes[Math.min(sizes.length - 1, index + 1)])}
      >
        <Plus size={13} strokeWidth={1.6} />
      </button>
    </div>
  )
}

// ── Article table of contents ───────────────────────────────────────────────
export const ArticleToc = ({
  body,
  articleTitle,
}: {
  body: ArticleBlock[]
  articleTitle: string
}) => {
  const headings = useMemo(() => getArticleHeadings(body), [body])
  const [active, setActive] = useState(headings[0]?.id ?? '')

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    )
    headings.forEach((heading) => {
      const node = document.getElementById(heading.id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav className="article-toc" aria-label={`Contents for ${articleTitle}`}>
      <p className="article-toc__label">In this story</p>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={active === heading.id ? 'is-active' : undefined}
              aria-current={active === heading.id ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault()
                document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                history.replaceState(null, '', `#${heading.id}`)
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
      <div className="article-toc__tools">
        <CopyLinkInline />
      </div>
    </nav>
  )
}

// ── Article sharing aside ───────────────────────────────────────────────────
export const ArticleShareAside = ({ title }: { title: string }) => (
  <aside className="article-share" aria-label="Share this story">
    <span className="article-share__label">Share</span>
    <ShareControls title={title} />
    <Link to="/stories" className="article-share__back">
      <ArrowUpRight size={14} strokeWidth={1.5} /> More stories
    </Link>
  </aside>
)
