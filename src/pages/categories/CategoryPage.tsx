import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Category } from '../../types'
import {
  getArticlesByCategory,
  getArticlesBySection,
} from '../../data/articles'
import { categories, getCategory } from '../../data/categories'
import { getDesigner } from '../../data/designers'
import { getShoppingGuide } from '../../data/products'
import { usePageMeta, breadcrumbJsonLd, absoluteUrl, SITE_ORIGIN } from '../../hooks/usePageMeta'
import { formatPrice } from '../../utils/format'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { SectionHeading } from '../../components/editorial/SectionHeading'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

const getCategoryArticles = (category: Category) => {
  const isHub = ['fashion', 'beauty', 'wellness', 'lifestyle', 'culture', 'entertainment', 'celebrity'].includes(
    category.slug,
  )
  if (isHub) {
    if (category.slug === 'celebrity') return getArticlesByCategory('celebrity')
    return getArticlesBySection(category.section)
  }
  return getArticlesByCategory(category.slug)
}

const heroTitle = (name: string) => {
  const words = name.split(' ')
  if (words.length === 1) return <em>{name}</em>
  return (
    <>
      {words.slice(0, -1).join(' ')} <em>{words.at(-1)}</em>
    </>
  )
}

export const CategoryPage = ({ slug }: { slug?: string }) => {
  const params = useParams()
  const categorySlug = slug ?? params.slug ?? ''
  const category = getCategory(categorySlug)

  const exactArticles = useMemo(() => (category ? getCategoryArticles(category) : []), [category])
  const articles = exactArticles
  const featured = category?.featuredSlug
    ? articles.find((article) => article.slug === category.featuredSlug) ?? articles[0]
    : articles[0]
  const latest = articles.filter((article) => article.slug !== featured?.slug)
  const siblings = category
    ? categories.filter(
        (item) => item.section === category.section && item.slug !== category.slug && !['fashion', 'beauty', 'wellness', 'lifestyle', 'culture'].includes(item.slug),
      )
    : []
  const extraRelated: Category[] = category
    ? category.related
        .map((item) => getCategory(item))
        .filter((item): item is Category => Boolean(item))
    : []
  const related = useMemo(() => {
    if (!category) return []
    const pool = [...extraRelated, ...siblings]
    const seen = new Set<string>()
    return pool
      .filter((item) => item.slug !== category.slug)
      .filter((item) => {
        if (seen.has(item.slug)) return false
        seen.add(item.slug)
        return true
      })
      .slice(0, 4)
  }, [category, extraRelated, siblings])
  const designerOfTheWorld =
    category?.section === 'Fashion' ? getDesigner('zarmeen-qureshi') : undefined
  const shelf = category?.section === 'Beauty' ? getShoppingGuide('beauty') : undefined
  const isBeauty = category?.section === 'Beauty' || category?.section === 'Wellness'
  const isCulture = category?.section === 'Culture' || category?.section === 'Entertainment'

  const jsonLd = useMemo(() => {
    if (!category) return undefined
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${category.name} — MEHRÉ`,
        description: category.description,
        url: absoluteUrl(category.path),
        isPartOf: { '@type': 'WebSite', name: 'MEHRÉ', url: SITE_ORIGIN },
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: category.section, path: `/${category.section.toLowerCase()}` },
        { name: category.name, path: category.path },
      ]),
    ]
  }, [category])

  usePageMeta({
    title: category
      ? category.slug === category.section.toLowerCase() || category.slug === 'celebrity'
        ? `${category.name} — MEHRÉ`
        : `${category.name} — ${category.section} | MEHRÉ`
      : 'Section not found',
    description: category?.description ?? 'This section could not be found.',
    path: category?.path ?? '/stories',
    image: category?.image,
    jsonLd,
  })

  if (!category) return <NotFoundPage />

  return (
    <div className={`category-page category-page--${category.accent} category-page--${category.section.toLowerCase()}`}>
      <header className="category-hero">
        <div className="container category-hero__inner">
          <div className="category-hero__copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">MEHRÉ</Link>
              <span aria-hidden="true">/</span>
              <Link to={`/${category.section.toLowerCase()}`}>{category.section}</Link>
              {category.slug !== category.section.toLowerCase() && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{category.name}</span>
                </>
              )}
            </nav>
            <div className="category-hero__labels">
              <span className="folio">{category.index}</span>
              <span className="eyebrow">{category.section} · The section</span>
            </div>
            <h1>{heroTitle(category.name)}</h1>
            <p className="category-hero__intro">{category.intro}</p>
            <p className="category-hero__count">
              {exactArticles.length} {exactArticles.length === 1 ? 'story' : 'stories'} in this world
            </p>
          </div>
          <div className="category-hero__media">
            <img src={category.image} alt={category.imageAlt} fetchPriority="high" />
            <span className="category-hero__stamp">
              <Motif />
              <em>MEHRÉ</em>
              <span>Pakistan</span>
            </span>
          </div>
        </div>
        <div className="container category-hero__foot">
          <p>{category.description}</p>
          <span className="category-hero__rule" aria-hidden="true" />
          <Link to="/stories" className="arrow-link">
            All stories <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <nav className="category-subnav" aria-label={`${category.section} sections`}>
        <div className="container">
          <Link to={`/${category.section.toLowerCase()}`} className={category.slug === category.section.toLowerCase() ? 'is-active' : undefined}>
            All {category.section}
          </Link>
          {siblings.map((item) => (
            <Link
              key={item.slug}
              to={item.path}
              className={category.slug === item.slug ? 'is-active' : undefined}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      {featured && (
        <section className="section category-featured">
          <div className="container">
            <SectionHeading
              folio={`${category.index}.a`}
              kicker="The lead story"
              title={
                <>
                  In this <em>world</em>
                </>
              }
              description="The story that best explains why this section exists."
            />
            <div className="category-featured__layout">
              <Reveal>
                <ArticleCard article={featured} variant="feature" showExcerpt eager />
              </Reveal>
              <div className="category-featured__side">
                {latest.slice(0, 2).map((article, index) => (
                  <Reveal key={article.slug} delay={index * 0.08}>
                    <ArticleCard article={article} variant="compact" index={index + 2} />
                  </Reveal>
                ))}
                <div className={`category-manifesto category-manifesto--${category.accent}`}>
                  <Motif />
                  <p>{category.intro}</p>
                  <span>{category.name} · MEHRÉ</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {isBeauty && shelf && (
        <section className="category-shelf">
          <div className="container">
            <div className="category-shelf__copy">
              <p className="eyebrow">The MEHRÉ shelf</p>
              <h2>
                A short edit for <em>real days.</em>
              </h2>
              <p>
                Products are chosen for function and texture. Prices are illustrative editorial
                samples in PKR — not live retail prices.
              </p>
              <ArrowLink to="/shopping-guides/beauty">See the full beauty edit</ArrowLink>
            </div>
            <div className="category-shelf__items">
              {shelf.products.slice(0, 3).map((product, index) => (
                <Link key={product.id} to="/shopping-guides/beauty" className="category-shelf__item">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{product.name}</strong>
                  <em>{product.brand}</em>
                  <b>{formatPrice(product.price)}</b>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section category-latest">
        <div className="container">
          <SectionHeading
            folio={`${category.index}.b`}
            kicker="In this section"
            title={
              <>
                The <em>{category.name.toLowerCase()}</em> edit
              </>
            }
            actionLabel="All stories"
            actionTo="/stories"
          />
          <div className="category-grid">
            {latest.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 0.05}>
                <ArticleCard article={article} variant="standard" showExcerpt={index === 0} />
              </Reveal>
            ))}
          </div>
          {latest.length === 0 && (
            <div className="category-single-note">
              <Motif />
              <p>
                This section currently holds a single editorial story. Browse the related worlds
                below for more from the {category.section.toLowerCase()} desk.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section category-worlds">
        <div className="container">
          <SectionHeading
            folio={`${category.index}.c`}
            kicker="Keep exploring"
            title={
              <>
                More from <em>{category.section.toLowerCase()}</em>
              </>
            }
            description="Each section has its own visual language. Follow the thread into another world."
          />
          <div className="category-worlds__grid">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.04}>
                <Link to={item.path} className="world-tile">
                  <img src={item.image} alt={item.imageAlt} loading="eager" />
                  <div>
                    <span>{item.index}</span>
                    <h3>{item.name}</h3>
                    <p>{item.intro}</p>
                    <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {designerOfTheWorld && (
            <Link to={`/designers/${designerOfTheWorld.slug}`} className="category-designer category-designer--wide">
              <img src={designerOfTheWorld.image} alt={designerOfTheWorld.imageAlt} loading="lazy" />
              <span>
                <em>Designer to know</em>
                <strong>{designerOfTheWorld.label}</strong>
                {designerOfTheWorld.name}
              </span>
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </Link>
          )}
          <div className="category-worlds__foot">
            <ArrowLink to={`/${category.section.toLowerCase()}`}>
              Back to {category.section}
            </ArrowLink>
          </div>
        </div>
      </section>

      {isCulture && (
        <section className="category-culture-interlude">
          <div className="container">
            <Motif />
            <p>
              “The past is not behind glass here. It is still being made, sold, argued about and
              worn.”
            </p>
            <ArrowLink to="/culture/heritage">On heritage and craft</ArrowLink>
          </div>
        </section>
      )}

    </div>
  )
}
