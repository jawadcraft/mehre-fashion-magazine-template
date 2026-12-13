import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ArrowLink } from '../shared/Links'
import { Motif } from '../shared/Brand'

interface SectionHeadingProps {
  title: ReactNode
  kicker?: string
  folio?: string
  description?: string
  actionLabel?: string
  actionTo?: string
  tone?: 'default' | 'light' | 'dark'
  align?: 'left' | 'split'
}

export const SectionHeading = ({
  title,
  kicker,
  folio,
  description,
  actionLabel,
  actionTo,
  tone = 'default',
  align = 'split',
}: SectionHeadingProps) => (
  <header className={`section-head section-head--${tone} section-head--${align}`}>
    <div className="section-head__main">
      <div className="section-head__kicker">
        {folio && <span className="folio">{folio}</span>}
        <Motif className="section-head__motif" />
        {kicker && <span className="eyebrow">{kicker}</span>}
      </div>
      <h2 className="section-head__title">{title}</h2>
    </div>
    {(description || (actionLabel && actionTo)) && (
      <div className="section-head__side">
        {description && <p>{description}</p>}
        {actionLabel && actionTo && <ArrowLink to={actionTo}>{actionLabel}</ArrowLink>}
      </div>
    )}
  </header>
)

export const CategoryChips = ({
  items,
  active,
  onSelect,
  ariaLabel = 'Filter by category',
}: {
  items: Array<{ label: string; value: string; path?: string }>
  active?: string
  onSelect?: (value: string) => void
  ariaLabel?: string
}) => (
  <div className="category-chips" role="group" aria-label={ariaLabel}>
    {items.map((item) =>
      item.path ? (
        <Link
          key={item.value}
          to={item.path}
          className={`category-chip${active === item.value ? ' is-active' : ''}`}
        >
          {item.label}
        </Link>
      ) : (
        <button
          type="button"
          key={item.value}
          className={`category-chip${active === item.value ? ' is-active' : ''}`}
          onClick={() => onSelect?.(item.value)}
          aria-pressed={active === item.value}
        >
          {item.label}
        </button>
      ),
    )}
  </div>
)

export const EmptyState = ({
  title,
  text,
  action,
}: {
  title: string
  text: string
  action?: ReactNode
}) => (
  <div className="empty-state">
    <Motif className="empty-state__motif" />
    <h3>{title}</h3>
    <p>{text}</p>
    {action}
  </div>
)
