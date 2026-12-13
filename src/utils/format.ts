export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ')

export const formatDate = (iso: string, style: 'long' | 'short' = 'long') => {
  const date = new Date(`${iso}T00:00:00`)
  return new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  }).format(date)
}

export const formatMonth = (iso: string) => {
  const date = new Date(`${iso}T00:00:00`)
  return new Intl.DateTimeFormat('en-PK', { month: 'long', year: 'numeric' }).format(date)
}

export const formatPrice = (price: number) =>
  `Rs. ${new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(price)}`

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const readingLabel = (minutes: number) => `${minutes} min read`

export const padIndex = (index: number, size = 2) => String(index).padStart(size, '0')

export const truncate = (value: string, length = 150) =>
  value.length > length ? `${value.slice(0, length).trimEnd()}…` : value

export const highlight = (text: string, query: string) => {
  if (!query.trim()) return [{ text, match: false }]
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, match: part.toLowerCase() === query.toLowerCase() }))
}
