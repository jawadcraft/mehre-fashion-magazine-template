import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { designers, getDesigner } from '../../data/designers'
import { brands, getBrand } from '../../data/brands'
import { getArticle, latestArticles } from '../../data/articles'
import { usePageMeta, breadcrumbJsonLd, absoluteUrl } from '../../hooks/usePageMeta'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { Reveal } from '../../components/shared/Reveal'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

export const DesignersPage = () => {
  usePageMeta({
    title: 'Designers — The MEHRÉ Directory',
    description:
      'Meet the designers and ateliers shaping contemporary Pakistani fashion. Designer profiles in this demonstration are clearly labelled fictional examples.',
    path: '/designers',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Designers', path: '/designers' },
    ]),
  })

  return (
    <div className="directory-page">
      <header className="page-masthead container">
        <p className="eyebrow">The directory · Four studios</p>
        <h1>
          The <em>makers.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            The studios, ateliers and independent designers moving Pakistani fashion forward — with
            attention to craft, construction and the people behind the label.
          </p>
          <span className="page-masthead__folio">Profiles · 2026</span>
        </div>
      </header>

      <div className="container">
        <div className="directory-notice">
          <Motif />
          <p>
            <strong>A note on these profiles.</strong> All designer profiles in this demonstration
            are fictional editorial examples, clearly labelled as such. They do not describe real
            people or labels. Real Pakistani brands are covered separately in the{' '}
            <Link to="/brands">brand directory</Link>.
          </p>
        </div>
      </div>

      <section className="designer-list container">
        {designers.map((designer, index) => (
          <Reveal key={designer.slug} className={`designer-row${index % 2 === 1 ? ' designer-row--reverse' : ''}`}>
            <Link to={`/designers/${designer.slug}`} className="designer-row__portrait">
              <img src={designer.image} alt={designer.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </Link>
            <div className="designer-row__copy">
              <p className="eyebrow">
                {designer.city} · Since {designer.founded}
              </p>
              <h2>
                <Link to={`/designers/${designer.slug}`}>{designer.label}</Link>
              </h2>
              <p className="designer-row__name">{designer.name}</p>
              <p>{designer.philosophy}</p>
              <ul className="designer-row__signature">
                {designer.signature.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ArrowLink to={`/designers/${designer.slug}`}>View the profile</ArrowLink>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="directory-cta container">
        <div>
          <p className="eyebrow">The wider industry</p>
          <h2>
            Read the <em>fashion desk.</em>
          </h2>
          <p>
            Reporting on the ideas, collections and conversations shaping how Pakistan dresses.
          </p>
        </div>
        <ArrowLink to="/fashion">Enter Fashion</ArrowLink>
      </section>
    </div>
  )
}

export const DesignerPage = () => {
  const { slug = '' } = useParams()
  const designer = getDesigner(slug)
  const stories = designer
    ? designer.relatedStories.map((storySlug) => getArticle(storySlug)).filter((story) => Boolean(story))
    : []

  usePageMeta({
    title: designer ? `${designer.label} — ${designer.name} | MEHRÉ` : 'Designer not found',
    description: designer?.philosophy ?? 'This designer profile could not be found.',
    path: `/designers/${slug}`,
    image: designer?.image,
    type: 'profile',
    jsonLd: designer
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: designer.name,
            jobTitle: 'Fashion designer',
            description: designer.philosophy,
            image: absoluteUrl(designer.image),
            worksFor: { '@type': 'Organization', name: designer.label },
            homeLocation: { '@type': 'Place', name: designer.city },
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Designers', path: '/designers' },
            { name: designer.name, path: `/designers/${designer.slug}` },
          ]),
        ]
      : undefined,
  })

  if (!designer) return <NotFoundPage />

  return (
    <div className="designer-page">
      <div className="container">
        <nav className="breadcrumb designer-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/designers">Designers</Link>
          <span aria-hidden="true">/</span>
          <span>{designer.label}</span>
        </nav>
      </div>

      <header className="designer-profile container">
        <Reveal className="designer-profile__portrait">
          <img src={designer.image} alt={designer.imageAlt} fetchPriority="high" />
          <span className="designer-profile__index">Studio {designer.founded}</span>
        </Reveal>
        <div className="designer-profile__copy">
          <p className="eyebrow">Fictional designer profile · Editorial example</p>
          <h1>{designer.label}</h1>
          <p className="designer-profile__name">{designer.name}</p>
          <div className="designer-profile__meta">
            <span>
              <MapPin size={13} strokeWidth={1.4} aria-hidden="true" /> {designer.city}
            </span>
            <span>Established {designer.founded}</span>
          </div>
          <p className="designer-profile__philosophy">“{designer.philosophy}”</p>
          <div className="designer-profile__bio">
            {designer.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="designer-profile__signature">
            <p className="eyebrow">Signature</p>
            <ul>
              {designer.signature.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="designer-profile__demo">
            This studio and designer are fictional editorial examples created for the MEHRÉ
            demonstration publication. No real collaboration, product or statement is implied.
          </p>
        </div>
      </header>

      <section className="section designer-stories">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">In the magazine</span>
              </div>
              <h2 className="section-head__title">
                Related <em>stories</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>Editorial contexts for this studio’s ideas and craft.</p>
              <Link to="/designers" className="arrow-link">
                All designers <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="category-grid">
            {stories.map((story, index) =>
              story ? (
                <Reveal key={story.slug} delay={(index % 3) * 0.05}>
                  <ArticleCard article={story} variant="standard" />
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export const BrandsPage = () => {
  usePageMeta({
    title: 'Brands — Pakistani Fashion & Lifestyle Directory',
    description:
      'Independent editorial overviews of established Pakistani fashion and lifestyle brands, with context on what they are known for.',
    path: '/brands',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Brands', path: '/brands' },
    ]),
  })

  return (
    <div className="brands-index">
      <header className="brands-index__hero">
        <div className="container">
          <nav className="breadcrumb brands-index__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Brands</span>
          </nav>
          <div className="brands-index__hero-grid">
            <div>
              <p className="eyebrow">The brand index · Eight houses</p>
              <h1>
                Eight houses, <br />
                <em>one conversation.</em>
              </h1>
            </div>
            <div className="brands-index__hero-side">
              <p>
                An independent guide to established Pakistani labels: where they sit in the market
                and what they are known for.
              </p>
              <p className="brands-index__note">
                Not sponsored. No rankings, no invented endorsements, no claims about current
                collections or prices.
              </p>
              <span>Independent editorial · 2026</span>
            </div>
          </div>
        </div>
      </header>

      <div className="brands-index__labels container">
        <span>Index</span>
        <span>House / What it is known for</span>
        <span>City</span>
        <span>Since</span>
      </div>

      <section className="brands-index__list container" aria-label="Pakistani brand directory">
        {brands.map((brand, index) => (
          <Reveal key={brand.slug} delay={(index % 3) * 0.03}>
            <Link to={`/brands/${brand.slug}`} className="brand-row">
              <span className="brand-row__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="brand-row__image">
                <img src={brand.image} alt={brand.imageAlt} loading="eager" />
              </span>
              <span className="brand-row__body">
                <span className="brand-row__category">{brand.category}</span>
                <span className="brand-row__name">{brand.name}</span>
                <span className="brand-row__intro">{brand.intro}</span>
              </span>
              <span className="brand-row__city">{brand.city}</span>
              <span className="brand-row__since">{brand.since}</span>
              <span className="brand-row__go">
                <ArrowUpRight size={18} strokeWidth={1.3} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="brands-index__foot container">
        <Motif />
        <p>
          MEHRÉ does not accept payment for inclusion in this directory. Brand profiles are
          editorial overviews; verify commercial information with the brand directly.
        </p>
        <ArrowLink to="/fashion">The fashion index</ArrowLink>
      </section>
    </div>
  )
}

export const BrandPage = () => {
  const { slug = '' } = useParams()
  const brand = getBrand(slug)
  const related = latestArticles.filter((article) => article.section === 'Fashion').slice(0, 3)

  usePageMeta({
    title: brand ? `${brand.name} — Independent Brand Profile | MEHRÉ` : 'Brand not found',
    description: brand?.intro ?? 'This brand profile could not be found.',
    path: `/brands/${slug}`,
    image: brand?.image,
    jsonLd: brand
      ? breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Brands', path: '/brands' },
          { name: brand.name, path: `/brands/${brand.slug}` },
        ])
      : undefined,
  })

  if (!brand) return <NotFoundPage />

  return (
    <div className="brand-page">
      <div className="container">
        <nav className="breadcrumb designer-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/brands">Brands</Link>
          <span aria-hidden="true">/</span>
          <span>{brand.name}</span>
        </nav>
      </div>

      <header className="brand-profile container">
        <div className="brand-profile__copy">
          <p className="eyebrow">
            Independent brand profile · {brand.category}
          </p>
          <h1>{brand.name}</h1>
          <p className="brand-profile__intro">{brand.intro}</p>
          <div className="brand-profile__meta">
            <span>{brand.city}</span>
            <span>Since {brand.since}</span>
            <span>Not sponsored</span>
          </div>
          {brand.website && (
            <a
              className="button button--outline brand-profile__site"
              href={brand.website}
              target="_blank"
              rel="noreferrer noopener"
            >
              Official website <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>
        <Reveal className="brand-profile__image">
          <img src={brand.image} alt={brand.imageAlt} fetchPriority="high" />
          <span className="brand-profile__monogram">{brand.name.charAt(0)}</span>
        </Reveal>
      </header>

      <div className="container brand-body">
        <div className="brand-body__main">
          {brand.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="brand-body__note">{brand.note}</p>
        </div>
        <aside className="brand-body__aside">
          <p className="eyebrow">Known for</p>
          <ul>
            {brand.knownFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="brand-body__disclaimer">
            <p className="eyebrow">Editorial note</p>
            <p>
              Details such as collection names, prices and availability change frequently and are
              not stated here. Verify any commercial information with the brand directly.
            </p>
          </div>
        </aside>
      </div>

      <section className="section brand-related">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">Context</span>
              </div>
              <h2 className="section-head__title">
                From the fashion <em>desk</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>Related reporting on the categories this house operates in.</p>
              <ArrowLink to="/brands">All brands</ArrowLink>
            </div>
          </div>
          <div className="category-grid">
            {related.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 0.05}>
                <ArticleCard article={article} variant="standard" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
