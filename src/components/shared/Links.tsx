import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface ArrowLinkProps {
  to: string
  children: ReactNode
  className?: string
  external?: boolean
  direction?: 'right' | 'up-right'
}

export const ArrowLink = ({
  to,
  children,
  className = '',
  external = false,
  direction = 'right',
}: ArrowLinkProps) => {
  const Icon = direction === 'up-right' ? ArrowUpRight : ArrowRight
  if (external) {
    return (
      <a
        className={`arrow-link ${className}`.trim()}
        href={to}
        target="_blank"
        rel="noreferrer noopener"
      >
        <span>{children}</span>
        <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
      </a>
    )
  }
  return (
    <Link className={`arrow-link ${className}`.trim()} to={to}>
      <span>{children}</span>
      <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
    </Link>
  )
}

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link className="text-link" to={to}>
    {children}
  </Link>
)

export const ExternalTextLink = ({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) => (
  <a className="text-link" href={href} target="_blank" rel="noreferrer noopener">
    {children}
  </a>
)
