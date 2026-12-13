export type SectionName =
  | 'Fashion'
  | 'Beauty'
  | 'Wellness'
  | 'Lifestyle'
  | 'Culture'
  | 'Entertainment'

export type PageAccent = 'gold' | 'rose' | 'sage' | 'ink' | 'beige'

export interface Category {
  slug: string
  name: string
  section: SectionName
  path: string
  shortName?: string
  intro: string
  description: string
  image: string
  imageAlt: string
  accent: PageAccent
  featuredSlug?: string
  related: string[]
  index: string
}

export type ArticleBlock =
  | { type: 'paragraph'; text: string; dropCap?: boolean }
  | { type: 'heading'; text: string; id?: string }
  | { type: 'quote'; text: string; attribution?: string }
  | {
      type: 'image'
      src: string
      alt: string
      caption: string
      credit?: string
      wide?: boolean
    }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'note'; title: string; text: string }

export interface Article {
  id: string
  slug: string
  title: string
  subtitle: string
  excerpt: string
  category: string
  section: SectionName
  tags: string[]
  author: string
  publishedAt: string
  updatedAt?: string
  readingTime: number
  heroImage: string
  heroAlt: string
  heroCaption: string
  body: ArticleBlock[]
  featured: boolean
  editorsPick: boolean
  trendingRank?: number
  coverIssue?: string
  seoTitle: string
  metaDescription: string
}

export interface Author {
  slug: string
  name: string
  role: string
  bio: string
  expertise: string[]
  image: string
  imageAlt: string
  location: string
  socials: { label: string; href: string }[]
  fictional: boolean
}

export interface Designer {
  slug: string
  name: string
  label: string
  city: string
  founded: string
  bio: string[]
  philosophy: string
  signature: string[]
  image: string
  imageAlt: string
  relatedStories: string[]
  fictional: boolean
  website?: string
}

export interface Brand {
  slug: string
  name: string
  category: string
  city: string
  since: string
  intro: string
  overview: string[]
  knownFor: string[]
  image: string
  imageAlt: string
  website?: string
  note: string
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  price: number
  priceNote: string
  image: string
  imageAlt: string
  pick: string
}

export interface ShoppingGuide {
  slug: string
  title: string
  subtitle: string
  intro: string
  image: string
  imageAlt: string
  tagline: string
  products: Product[]
}

export interface MagazineIssue {
  slug: string
  number: string
  title: string
  subtitle: string
  releaseDate: string
  season: string
  coverImage: string
  coverAlt: string
  coverStory: string
  coverLines: string[]
  featuredArticles: string[]
  note: string
}

export interface NavItem {
  label: string
  path: string
  children?: { label: string; path: string }[]
}

export interface TrendingEntry {
  slug: string
  rank: number
  readership: string
  label: string
}
