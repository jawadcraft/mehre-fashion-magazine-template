import type { TrendingEntry } from '../types'
import { trendingArticles } from './articles'

const readership: Record<number, string> = {
  1: '18.4k reads',
  2: '16.1k reads',
  3: '14.8k reads',
  4: '13.2k reads',
  5: '12.6k reads',
  6: '11.9k reads',
  7: '10.7k reads',
  8: '9.8k reads',
  9: '9.1k reads',
  10: '8.4k reads',
  11: '7.9k reads',
  12: '7.2k reads',
  13: '6.8k reads',
  14: '6.1k reads',
  15: '5.7k reads',
}

export const trending: TrendingEntry[] = trendingArticles.map((article) => ({
  slug: article.slug,
  rank: article.trendingRank ?? 99,
  readership: readership[article.trendingRank ?? 99] ?? '5k reads',
  label: article.section,
}))

export const trendingSearches = [
  'Luxury pret',
  'Bridal couture',
  'Lawn 2026',
  'Minimal makeup',
  'Hunza in autumn',
  'Multan blue pottery',
  'Wedding guest dressing',
]
