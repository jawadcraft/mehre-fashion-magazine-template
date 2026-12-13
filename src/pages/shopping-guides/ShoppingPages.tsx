import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Info } from 'lucide-react'
import { shoppingGuides, getShoppingGuide } from '../../data/products'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { formatPrice } from '../../utils/format'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

export const ShoppingGuidesPage = () => {
  usePageMeta({
    title: 'Shopping Guides — The MEHRÉ Edit',
    description:
      'Editorial shopping guides for Pakistani fashion, bridal, lawn, beauty and gifts. Illustrative prices in PKR, with no sponsored placements or invented purchase links.',
    path: '/shopping-guides',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Shopping Guides', path: '/shopping-guides' },
    ]),
  })

  return (
    <div className="shopping-docket">
      <header className="shopping-docket__hero">
        <div className="container">
          <nav className="breadcrumb shopping-docket__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>The Edit</span>
          </nav>
          <div className="shopping-docket__hero-grid">
            <div>
              <p className="eyebrow">The edit · Shopping guides</p>
              <h1>
                The <em>Edit.</em>
              </h1>
              <p className="shopping-docket__intro">
                Eight guides for a considered wardrobe, a thoughtful gift and a more useful shelf.
                Editorial recommendations, honest categories and illustrative prices in Pakistani
                rupees.
              </p>
            </div>
            <div className="shopping-docket__quote">
              <Motif />
              <p>“Buy less. Choose better. Keep it longer.”</p>
              <span>The MEHRÉ shopping desk</span>
            </div>
          </div>
          <div className="shopping-docket__meta">
            <span>{shoppingGuides.length} guides</span>
            <span>Prices in PKR</span>
            <span>Not sponsored</span>
            <span>Lahore · 2026</span>
          </div>
        </div>
      </header>

      <section className="shopping-docket__body container">
        <aside className="shopping-docket__aside">
          <p className="eyebrow">The index</p>
          <h2>
            Eight ways to choose <em>better.</em>
          </h2>
          <p>
            A shopping guide is not a catalogue. It is an argument about what is worth buying and
            why. We look for materials that last, construction that can be repaired and pieces that
            work with more than one outfit.
          </p>
          <div className="shopping-docket__notice">
            <Info size={15} strokeWidth={1.4} aria-hidden="true" />
            <p>
              MEHRÉ does not sell products. Labels and prices are illustrative editorial examples,
              not live retail listings. No affiliate links, no sponsored placements.
            </p>
          </div>
          <ArrowLink to="/editorial-policy">Our editorial policy</ArrowLink>
        </aside>

        <ol className="shopping-docket__list">
          {shoppingGuides.map((guide, index) => {
            const from = Math.min(...guide.products.map((product) => product.price))
            return (
              <li key={guide.slug}>
                <Link to={`/shopping-guides/${guide.slug}`} className="edit-row">
                  <span className="edit-row__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="edit-row__image">
                    <img src={guide.image} alt={guide.imageAlt} loading="eager" />
                  </span>
                  <span className="edit-row__body">
                    <span className="eyebrow">{guide.tagline}</span>
                    <span className="edit-row__title">{guide.title}</span>
                    <span className="edit-row__subtitle">{guide.subtitle}</span>
                  </span>
                  <span className="edit-row__meta">
                    <em>{guide.products.length} picks</em>
                    <strong>From {formatPrice(from)}</strong>
                  </span>
                  <span className="edit-row__go">
                    <ArrowUpRight size={17} strokeWidth={1.3} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="shopping-docket__method">
        <div className="container shopping-docket__method-grid">
          <div>
            <p className="eyebrow">The method</p>
            <h2>
              Fewer things. <em>Better chosen.</em>
            </h2>
          </div>
          <p>
            Ask who made it, what it is made from and whether it can be repaired. Buy the size that
            fits. Check the return policy. And if you do not need it, do not buy it. The most
            sustainable piece is the one already in your wardrobe.
          </p>
          <ArrowLink to="/shopping-guides/gift-guides">The gift guide</ArrowLink>
        </div>
      </section>
    </div>
  )
}

export const ShoppingGuidePage = () => {
  const { slug = '' } = useParams()
  const guide = getShoppingGuide(slug)

  usePageMeta({
    title: guide ? `${guide.title} — MEHRÉ Shopping Guide` : 'Guide not found',
    description: guide?.intro ?? 'This shopping guide could not be found.',
    path: `/shopping-guides/${slug}`,
    image: guide?.image,
    jsonLd: guide
      ? breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Shopping Guides', path: '/shopping-guides' },
          { name: guide.title, path: `/shopping-guides/${guide.slug}` },
        ])
      : undefined,
  })

  if (!guide) return <NotFoundPage />

  const others = shoppingGuides.filter((item) => item.slug !== guide.slug).slice(0, 3)

  return (
    <div className="guide-page">
      <div className="container">
        <nav className="breadcrumb guide-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shopping-guides">Shopping Guides</Link>
          <span aria-hidden="true">/</span>
          <span>{guide.title}</span>
        </nav>
      </div>

      <header className="guide-header container">
        <div className="guide-header__copy">
          <p className="eyebrow">{guide.tagline}</p>
          <h1>{guide.title}</h1>
          <p className="guide-header__subtitle">{guide.subtitle}</p>
          <p>{guide.intro}</p>
          <div className="guide-header__meta">
            <span>{guide.products.length} editorial picks</span>
            <span>Prices approx. in PKR</span>
            <span>Not sponsored</span>
          </div>
        </div>
        <div className="guide-header__image">
          <img src={guide.image} alt={guide.imageAlt} fetchPriority="high" />
          <span className="guide-header__folio">
            {String(shoppingGuides.indexOf(guide) + 1).padStart(2, '0')} /{' '}
            {String(shoppingGuides.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      <div className="container">
        <div className="guide-disclaimer">
          <p>
            Illustrative editorial samples. Product names, labels and prices are invented for this
            demonstration and are not live retail prices. MEHRÉ does not sell these items and has no
            affiliate relationship with any label named.
          </p>
        </div>
      </div>

      <section className="guide-products container">
        {guide.products.map((product, index) => (
          <Reveal key={product.id} className={`product-row${index % 2 === 1 ? ' product-row--reverse' : ''}`}>
            <div className="product-row__image">
              <img src={product.image} alt={product.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} />
              <span className="product-row__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="product-row__pick">{product.pick}</span>
            </div>
            <div className="product-row__copy">
              <p className="eyebrow">
                {product.category} · {product.brand}
              </p>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <div className="product-row__price">
                <strong>{formatPrice(product.price)}</strong>
                <span>{product.priceNote}</span>
              </div>
              <div className="product-row__editorial">
                <span>Editorial recommendation</span>
                <p>
                  Chosen for the way it fits into a real wardrobe, not for a single photograph. Read
                  the full guide before deciding.
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="guide-note container">
        <Motif />
        <div>
          <p className="eyebrow">Before you buy</p>
          <p>
            Ask who made it, what it is made from and whether it can be repaired. Check the return
            policy. Buy the size that fits, not the size you intend to become. And if you do not
            need it, do not buy it. The most sustainable piece is the one already in your wardrobe.
          </p>
        </div>
      </section>

      <section className="section guide-related">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">More edits</span>
              </div>
              <h2 className="section-head__title">
                Keep <em>looking.</em>
              </h2>
            </div>
            <div className="section-head__side">
              <ArrowLink to="/shopping-guides">All shopping guides</ArrowLink>
            </div>
          </div>
          <div className="guide-related__grid">
            {others.map((item) => (
              <Link key={item.slug} to={`/shopping-guides/${item.slug}`}>
                <img src={item.image} alt="" loading="lazy" />
                <span>{item.title}</span>
                <ArrowUpRight size={14} strokeWidth={1.4} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
