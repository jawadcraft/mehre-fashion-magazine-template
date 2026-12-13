import type { Article } from '../../types'
import { fashionArticles } from './fashion'
import { fashionExtraArticles } from './fashion-extra'
import { beautyArticles } from './beauty'
import { lifestyleArticles } from './lifestyle'
import { cultureArticles } from './culture'
import { wellnessArticles } from './wellness'

export const articles: Article[] = [
  ...fashionArticles,
  ...fashionExtraArticles,
  ...beautyArticles,
  ...lifestyleArticles,
  ...cultureArticles,
  ...wellnessArticles,
].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug)

export const getRelatedArticles = (article: Article, count = 3) => {
  const sameCategory = articles.filter(
    (candidate) => candidate.slug !== article.slug && candidate.category === article.category,
  )
  const sameSection = articles.filter(
    (candidate) =>
      candidate.slug !== article.slug &&
      candidate.section === article.section &&
      !sameCategory.includes(candidate),
  )
  const others = articles.filter(
    (candidate) =>
      candidate.slug !== article.slug &&
      candidate.section !== article.section &&
      !sameCategory.includes(candidate) &&
      !sameSection.includes(candidate),
  )
  return [...sameCategory, ...sameSection, ...others].slice(0, count)
}

export const getArticlesByCategory = (category: string) =>
  articles.filter((article) => article.category === category)

export const getArticlesBySection = (section: Article['section']) =>
  articles.filter((article) => article.section === section)

export const getArticlesByAuthor = (author: string) =>
  articles.filter((article) => article.author === author)

export const featuredArticles = articles.filter((article) => article.featured)
export const editorsPicks = articles.filter((article) => article.editorsPick)
export const trendingArticles = articles
  .filter((article) => typeof article.trendingRank === 'number')
  .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99))

export const latestArticles = [...articles].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
)

export const getAdjacentArticles = (slug: string) => {
  const index = articles.findIndex((article) => article.slug === slug)
  return {
    previous: index < articles.length - 1 ? articles[index + 1] : undefined,
    next: index > 0 ? articles[index - 1] : undefined,
  }
}

/** Search across stories, categories, designers and brands. */
export const searchArticles = (query: string) => {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []
  return articles.filter((article) => {
    const haystack = [
      article.title,
      article.subtitle,
      article.excerpt,
      article.category,
      article.section,
      ...article.tags,
      article.author,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalized)
  })
}

export const articleCount = articles.length
