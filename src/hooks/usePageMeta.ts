import { useEffect } from 'react'

interface PageMeta {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article' | 'profile'
  publishedAt?: string
  author?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

const SITE_NAME = 'MEHRÉ'
const DEFAULT_OG = 'assets/images/promotional/mehre-social-card.jpg'
export const SITE_ORIGIN = 'https://jawadiftikhar-dev.github.io/mehre-fashion-magazine'

export const absoluteUrl = (path: string) => {
  const base = import.meta.env.BASE_URL || '/'
  return new URL(path.replace(/^\//, ''), `${window.location.origin}${base}`).href
}

const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
  let node = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!node) {
    node = document.createElement('meta')
    node.setAttribute(attribute, key)
    document.head.appendChild(node)
  }
  node.setAttribute('content', content)
}

const setLink = (rel: string, href: string) => {
  let node = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!node) {
    node = document.createElement('link')
    node.setAttribute('rel', rel)
    document.head.appendChild(node)
  }
  node.setAttribute('href', href)
}

const setJsonLd = (id: string, data?: Record<string, unknown> | Record<string, unknown>[]) => {
  const existing = document.getElementById(id)
  if (!data) {
    existing?.remove()
    return
  }
  const node = (existing as HTMLScriptElement | null) ?? document.createElement('script')
  node.id = id
  node.setAttribute('type', 'application/ld+json')
  node.textContent = JSON.stringify(data)
  if (!existing) document.head.appendChild(node)
}

export const usePageMeta = ({
  title,
  description,
  path,
  image = DEFAULT_OG,
  type = 'website',
  publishedAt,
  author,
  jsonLd,
}: PageMeta) => {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
    const url = absoluteUrl(path)
    const imageUrl = absoluteUrl(image)

    document.title = fullTitle
    setMeta('name', 'description', description)
    setLink('canonical', url)

    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)

    if (publishedAt) {
      setMeta('property', 'article:published_time', publishedAt)
    }
    if (author) {
      setMeta('property', 'article:author', author)
    }

    setJsonLd('mehre-page-jsonld', jsonLd)
  }, [author, description, image, jsonLd, path, publishedAt, title, type])
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MEHRÉ',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/favicon.svg`,
  description:
    'MEHRÉ is a premium Pakistani fashion, beauty, culture and lifestyle magazine. Style has a story. Make yours matter.',
  foundingLocation: 'Lahore, Pakistan',
  sameAs: [
    'https://www.instagram.com/',
    'https://www.pinterest.com/',
    'https://www.youtube.com/',
  ],
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'MEHRÉ',
  url: SITE_ORIGIN,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_ORIGIN}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}

export const breadcrumbJsonLd = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
})
