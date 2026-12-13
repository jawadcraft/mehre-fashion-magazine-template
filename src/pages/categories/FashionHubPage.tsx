import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { designers } from '../../data/designers'
import { getArticlesBySection } from '../../data/articles'
import { usePageMeta, breadcrumbJsonLd, absoluteUrl } from '../../hooks/usePageMeta'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'

const portals = [
  { slug: 'luxury-pret', number: '01', images: 'assets/images/fashion/luxury-pret-collection-01.webp' },
  { slug: 'bridal', number: '02', images: 'assets/images/bridal/pakistani-bridal-editorial-01.webp' },
  { slug: 'lawn', number: '03', images: 'assets/images/fashion/lawn-collection-01.webp' },
  { slug: 'formal-wear', number: '04', images: 'assets/images/fashion/formal-wear-editorial-01.webp' },
  { slug: 'jewelry', number: '05', images: 'assets/images/fashion/jewelry-editorial-01.webp' },
]

export const FashionHubPage = () => {
  usePageMeta({
    title: 'Fashion — The MEHRÉ Fashion Index',
    description:
      'Enter the MEHRÉ fashion index: luxury pret, bridal, lawn, formal wear, jewellery and the designers shaping contemporary Pakistani fashion.',
    path: '/fashion',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Fashion — MEHRÉ',
        description:
          'A curated index of Pakistani fashion: luxury pret, bridal, lawn, formal wear, jewellery and designers.',
        url: absoluteUrl("/fashion"),
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Fashion', path: '/fashion' },
      ]),
    ],
  })

  const fashionStoryCount = getArticlesBySection('Fashion').length

  return (
    <div className="fashion-hub">
      <header className="fashion-hub__hero">
        <div className="container">
          <nav className="breadcrumb fashion-hub__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Fashion</span>
          </nav>

          <div className="fashion-hub__hero-grid">
            <div className="fashion-hub__hero-copy">
              <p className="eyebrow">The fashion index · Issue 07</p>
              <h1>
                Fashion, <br />
                <em>in parts.</em>
              </h1>
              <p className="fashion-hub__intro">
                Pakistani fashion is not one story. It is a wardrobe of them: the quiet discipline
                of pret, the architecture of bridal, the democracy of lawn, the confidence of a
                tailored shoulder and the gold we pass down. Choose a world.
              </p>
              <div className="fashion-hub__hero-meta">
                <span>05 disciplines</span>
                <span>01 designer index</span>
                <span>Lahore · Karachi</span>
              </div>
            </div>

            <div className="fashion-hub__hero-art">
              <div className="fashion-hub__hero-image">
                <img
                  src="assets/images/categories/fashion-category-banner.webp"
                  alt="A warm atelier rail of Pakistani couture in ivory, rose and deep green."
                  fetchPriority="high"
                />
              </div>
              <div className="fashion-hub__hero-card">
                <span className="fashion-hub__hero-number">06</span>
                <p className="eyebrow">The editors' note</p>
                <p>
                  “A wardrobe is not a collection. It is a set of working relationships between
                  cloth, craft and the person wearing it.”
                </p>
                <span>The fashion desk</span>
              </div>
            </div>
          </div>

          <div className="fashion-hub__hero-foot">
            <span className="fashion-hub__scroll">Scroll the index ↓</span>
            <span>{fashionStoryCount} stories · 6 worlds</span>
            <ArrowLink to="/stories?section=fashion">The fashion archive</ArrowLink>
          </div>
        </div>
      </header>

      <section className="fashion-hub__portals container" aria-labelledby="fashion-worlds-title">
        <div className="fashion-hub__portals-head">
          <p className="eyebrow" id="fashion-worlds-title">
            Choose a world
          </p>
          <span>The index / 01—06</span>
        </div>

        <div className="fashion-portals-grid">
          {portals.map((portal) => {
            const category = getCategory(portal.slug)
            if (!category) return null
            return (
              <Link
                key={portal.slug}
                to={category.path}
                className="fashion-portal"
                aria-label={`Explore ${category.name}`}
              >
                <div className="fashion-portal__media">
                  <img src={portal.images} alt={category.imageAlt} loading="eager" />
                  <span className="fashion-portal__number">{portal.number}</span>
                </div>
                <div className="fashion-portal__body">
                  <div className="fashion-portal__head">
                    <p className="eyebrow">{category.index}</p>
                    <span className="fashion-portal__arrow">
                      <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                  </div>
                  <h2>{category.name}</h2>
                  <p>{category.intro}</p>
                  <span className="fashion-portal__link">
                    Explore {category.name} <ArrowRight size={14} strokeWidth={1.4} />
                  </span>
                </div>
              </Link>
            )
          })}

          <Link to="/designers" className="fashion-portal fashion-portal--designers">
            <div className="fashion-portal__media">
              <img
                src="assets/images/categories/designers-category-banner.webp"
                alt="Fashion sketches, fabric swatches and printing blocks on a designer's studio table."
                loading="eager"
              />
              <span className="fashion-portal__number">06</span>
            </div>
            <div className="fashion-portal__body">
              <div className="fashion-portal__head">
                <p className="eyebrow">The makers</p>
                <span className="fashion-portal__arrow">
                  <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <h2>Designers</h2>
              <p>
                Meet the studios, ateliers and independent designers rethinking how Pakistani
                clothes are cut, made and worn.
              </p>
              <span className="fashion-portal__link">
                Enter the directory <ArrowRight size={14} strokeWidth={1.4} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="fashion-hub__note">
        <div className="container">
          <Motif />
          <div>
            <p className="eyebrow">A note from the desk</p>
            <p className="fashion-hub__note-quote">
              “Fashion is the argument Pakistan is having with itself, in public. These are the
              rooms where the argument is being made.”
            </p>
            <div className="fashion-hub__note-links">
              <ArrowLink to="/designers">The designer directory</ArrowLink>
              <ArrowLink to="/shopping-guides">The fashion edit</ArrowLink>
              <ArrowLink to="/stories?section=fashion">All fashion stories</ArrowLink>
            </div>
          </div>
          <span className="fashion-hub__note-count">{designers.length} studios</span>
        </div>
      </section>
    </div>
  )
}
