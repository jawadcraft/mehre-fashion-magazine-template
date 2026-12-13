import { Link } from 'react-router-dom'

interface LogoProps {
  compact?: boolean
  light?: boolean
}

export const Logo = ({ compact = false, light = false }: LogoProps) => (
  <Link
    to="/"
    className={`wordmark${compact ? ' wordmark--compact' : ''}${light ? ' wordmark--light' : ''}`}
  >
    <span className="wordmark__name">
      MEHR<span className="wordmark__accent">É</span>
    </span>
    <span className="wordmark__tagline">Fashion · Beauty · Culture</span>
    <span className="sr-only">— home</span>
  </Link>
)

export const Motif = ({ className = '' }: { className?: string }) => (
  <svg
    className={`motif ${className}`.trim()}
    viewBox="0 0 44 44"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M22 3 41 22 22 41 3 22Z" stroke="currentColor" strokeWidth=".8" />
    <path d="M22 9 35 22 22 35 9 22Z" stroke="currentColor" strokeWidth=".8" />
    <circle cx="22" cy="22" r="3.2" stroke="currentColor" strokeWidth=".8" />
    <path d="M22 3v6M22 35v6M3 22h6M35 22h6" stroke="currentColor" strokeWidth=".8" />
  </svg>
)

export const Divider = ({ label }: { label?: string }) =>
  label ? (
    <div className="rule-label" role="separator" aria-label={label}>
      <span className="rule-label__line" />
      <Motif className="rule-label__motif" />
      <span className="rule-label__text">{label}</span>
      <span className="rule-label__line" />
    </div>
  ) : (
    <div className="rule" role="separator" />
  )
