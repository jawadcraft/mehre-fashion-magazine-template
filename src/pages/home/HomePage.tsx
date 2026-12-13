import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getArticle, latestArticles, trendingArticles } from '../../data/articles'
import { getCategory, categories } from '../../data/categories'
import { currentIssue, magazineIssues } from '../../data/magazineIssues'
import { getShoppingGuide } from '../../data/products'
import { getDesigner } from '../../data/designers'
import { usePageMeta, organizationJsonLd, websiteJsonLd } from '../../hooks/usePageMeta'
import { formatDate, formatPrice, padIndex } from '../../utils/format'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { SectionHeading, CategoryChips } from '../../components/editorial/SectionHeading'
import { Reveal } from '../../components/shared/Reveal'
import { ArrowLink } from '../../components/shared/Links'
import { NewsletterForm } from '../../components/forms/NewsletterFormLazy'
import { Divider, Motif } from '../../components/shared/Brand'

const tickerItems = [
  'Luxury pret',
  'Bridal couture',
  'Lawn',
  'Beauty',
  'Culture',
  'Lifestyle',
  'Designers',
  'Jewelry',
  'Travel',
  'Shopping',
]

export const HomePage = () => {
  const [latestFilter, setLatestFilter] = useState('all')
  const coverStory = getArticle('the-new-language-of-luxury-pret')
  const atelierStory = getArticle('inside-the-atelier-couture-craft')
  const picks = [
    'the-new-language-of-luxury-pret',
    'inside-the-atelier-couture-craft',
    'pakistani-bridal-fashion-new-era',
    'the-return-of-the-sari',
    'heirloom-jewelry-to-keep',
    'quiet-luxury-wedding-season',
  ]
    .map((slug) => getArticle(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
  const fashionStories = [
    getArticle('inside-the-atelier-couture-craft'),
    getArticle('pakistani-bridal-fashion-new-era'),
    getArticle('lawn-revolution-summer-fashion'),
  ].filter(Boolean)
  const beautyStories = [
    getArticle('pakistani-skincare-brands-worth-knowing'),
    getArticle('minimal-makeup-trends-everyday-beauty'),
    getArticle('rest-as-a-ritual'),
  ].filter(Boolean)
  const cultureStories = [
    getArticle('lahores-creative-culture'),
    getArticle('living-craft-multan-blue-pottery'),
    getArticle('hunza-in-october'),
    getArticle('slow-return-pakistani-dinner-party'),
    getArticle('new-sound-lahore-independent-music'),
  ].filter(Boolean)
  const guide = getShoppingGuide('beauty')
  const designer = getDesigner('zarmeen-qureshi')

  const filteredLatest = useMemo(() => {
    const list = latestArticles.filter((article) => article.slug !== coverStory?.slug)
    if (latestFilter === 'all') return list.slice(0, 6)
    return list.filter((article) => article.section.toLowerCase() === latestFilter).slice(0, 6)
  }, [coverStory?.slug, latestFilter])

  usePageMeta({
    title: 'MEHRÉ — Pakistani Fashion Magazine & Free Website Template',
    description:
      'MEHRÉ is a premium Pakistani fashion, beauty, culture and lifestyle magazine and a free, open-source React website template. Style has a story. Make yours matter.',
    path: '/',
    image: coverStory?.heroImage,
    jsonLd: [websiteJsonLd, organizationJsonLd],
  })

  if (!coverStory) return null

  return (
    <>
      {/* ── Cover story hero ───────────────────────────────────────────── */}
      <section className="home-hero" aria-labelledby="hero-title">
        <img
          className="home-hero__bg"
          src="assets/images/hero/mehre-homepage-hero.webp"
          alt="A woman in an ivory embroidered lawn ensemble seated in a sunlit Lahore haveli courtyard."
          fetchPriority="high"
        />
        <div className="home-hero__shade" aria-hidden="true" />
        <div className="home-hero__inner container">
          <div className="home-hero__top">
            <span className="home-hero__top-title">MEHRÉ — The cover story</span>
            <span>Issue 07 · Winter 2026</span>
            <span>Lahore · 31°32′N</span>
          </div>

          <div className="home-hero__main">
            <div className="home-hero__copy">
              <p className="eyebrow">Cover story / Fashion</p>
              <h1 id="hero-title" className="home-hero__title">
                The New <br />
                Language of <em>Luxury Pret</em>
              </h1>
              <p className="home-hero__deck">
                A quieter, sharper idea of formal dressing is taking shape in Pakistani ateliers.
                Less surface, more silhouette — and clothes made for real days.
              </p>
              <div className="home-hero__byline">
                <Link to="/authors/ayesha-tariq">By Ayesha Tariq</Link>
                <span aria-hidden="true">·</span>
                <span>{coverStory.readingTime} min read</span>
                <span aria-hidden="true">·</span>
                <span>Fashion</span>
              </div>
              <div className="home-hero__actions">
                <Link className="button home-hero__button" to={`/stories/${coverStory.slug}`}>
                  Read the cover story <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  className="button home-hero__button home-hero__button--outline"
                  to="/covers/issue-07-the-craft-issue"
                >
                  Explore Issue 07
                </Link>
              </div>
            </div>

            <aside className="home-hero__card" aria-label="Inside issue 07">
              <span className="home-hero__card-number">07</span>
              <p className="eyebrow">Inside the issue</p>
              <ol>
                <li>
                  <Link to={`/stories/${atelierStory?.slug}`}>
                    <span>01</span>
                    <span>
                      Inside the zardozi atelier
                      <em>Craft / 9 min</em>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/stories/the-return-of-the-sari">
                    <span>02</span>
                    <span>
                      The sari, reconsidered
                      <em>Formal wear / 7 min</em>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/stories/return-traditional-jewelry-modern-fashion">
                    <span>03</span>
                    <span>
                      The heirloom edit
                      <em>Jewelry / 6 min</em>
                    </span>
                  </Link>
                </li>
              </ol>
              <div className="home-hero__card-foot">
                <span>The Craft Issue</span>
                <Motif />
              </div>
            </aside>
          </div>

          <div className="home-hero__bottom">
            <span>Photographed in Lahore · The MEHRÉ studio</span>
            <span>Scroll to the issue ↓</span>
            <span>Fashion · {coverStory.readingTime} min read</span>
          </div>
        </div>
        <span className="home-hero__issue-ghost" aria-hidden="true">
          07
        </span>
      </section>

      {/* ── Issue ticker ───────────────────────────────────────────────── */}
      <div className="ticker" aria-label="Inside the issue">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <span className="ticker__group" key={copy} aria-hidden={copy === 1}>
              {tickerItems.map((item) => (
                <span key={`${copy}-${item}`}>
                  {item}
                  <Motif />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Editor's picks ────────────────────────────────────────────── */}
      <section className="section editors-picks">
        <div className="container">
          <SectionHeading
            folio="01"
            kicker="The edit"
            title={
              <>
                Editor’s <em>picks</em>
              </>
            }
            description="Three stories our editors keep returning to — chosen for the way they see, not just what they cover."
            actionLabel="All editor’s picks"
            actionTo="/editors-picks"
          />
          <div className="editors-picks__grid">
            <Reveal className="editors-picks__lead">
              <ArticleCard article={picks[0]} variant="feature" showExcerpt eager />
            </Reveal>
            <div className="editors-picks__side">
              {picks.slice(1).map((article, index) => (
                <Reveal key={article.slug} delay={0.08 * (index + 1)}>
                  <ArticleCard article={article} variant="compact" index={index + 2} eager />
                </Reveal>
              ))}
              <Reveal delay={0.26} className="editors-picks__quote">
                <Motif />
                <p>
                  “An edit is not a list. It is a point of view you can defend over dinner.”
                </p>
                <span>— The editorial desk</span>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest stories ────────────────────────────────────────────── */}
      <section className="section latest-section">
        <div className="container">
          <SectionHeading
            folio="02"
            kicker="New & noteworthy"
            title={
              <>
                Latest <em>stories</em>
              </>
            }
            description="The most recent from the archive. Filter by world, or read straight through."
            actionLabel="All stories"
            actionTo="/stories"
          />
          <CategoryChips
            items={[
              { label: 'All', value: 'all' },
              ...['Fashion', 'Beauty', 'Culture', 'Lifestyle', 'Wellness', 'Entertainment'].map(
                (label) => ({ label, value: label.toLowerCase() }),
              ),
            ]}
            active={latestFilter}
            onSelect={setLatestFilter}
            ariaLabel="Filter latest stories"
          />
          <div className="latest-grid">
            {filteredLatest.map((article, index) => (
              <Reveal key={article.slug} delay={0.05 * index}>
                <ArticleCard article={article} showExcerpt={index === 0} variant="standard" />
              </Reveal>
            ))}
          </div>
          {filteredLatest.length === 0 && (
            <p className="latest-empty">No stories in this world yet. Try another filter.</p>
          )}
        </div>
      </section>

      {/* ── Fashion spotlight ─────────────────────────────────────────── */}
      <section className="section fashion-spotlight">
        <div className="container">
          <SectionHeading
            folio="03"
            kicker="The fashion desk"
            tone="light"
            title={
              <>
                Clothes with a <em>point of view.</em>
              </>
            }
            description="From the karigar’s frame to the wedding floor: the ideas, hands and decisions behind the way Pakistan dresses."
            actionLabel="Enter Fashion"
            actionTo="/fashion"
          />
          <div className="fashion-row">
            {fashionStories.map((article, index) =>
              article ? (
                <Reveal key={article.slug} delay={index * 0.08} className="fashion-feature">
                  <ArticleCard article={article} variant="feature" index={index + 1} />
                </Reveal>
              ) : null,
            )}
          </div>
          <div className="fashion-spotlight__foot">
            <div className="fashion-spotlight__categories">
              {categories
                .filter((category) => category.section === 'Fashion' && category.slug !== 'fashion')
                .slice(0, 8)
                .map((category) => (
                  <Link key={category.slug} to={category.path}>
                    {category.name}
                  </Link>
                ))}
            </div>
            {designer && (
              <Link to={`/designers/${designer.slug}`} className="designer-note">
                <img src={designer.image} alt={`${designer.label} — ${designer.name}`} loading="eager" />
                <span>
                  <em>Designer to know</em>
                  {designer.label} — {designer.name}
                </span>
                <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Beauty & wellness ─────────────────────────────────────────── */}
      <section className="section beauty-section">
        <div className="container">
          <div className="beauty-layout">
            <div className="beauty-layout__feature">
              <SectionHeading
                folio="04"
                kicker="Beauty & wellness"
                title={
                  <>
                    Care, without the <em>noise.</em>
                  </>
                }
                description="Real routines, local formulas and the small practices that make a week feel more possible."
              />
              {beautyStories[0] && (
                <Reveal>
                  <ArticleCard article={beautyStories[0]} variant="wide" showExcerpt eager />
                </Reveal>
              )}
              <div className="beauty-layout__two">
                {beautyStories.slice(1, 3).map((article) =>
                  article ? (
                    <Reveal key={article.slug}>
                      <ArticleCard article={article} variant="compact" eager />
                    </Reveal>
                  ) : null,
                )}
              </div>
              <ArrowLink to="/beauty">More from Beauty</ArrowLink>
            </div>

            <aside className="beauty-shelf" aria-label="The MEHRÉ beauty shelf">
              <div className="beauty-shelf__head">
                <p className="eyebrow">The MEHRÉ shelf</p>
                <h3>
                  Five things, <em>well chosen.</em>
                </h3>
                <p>
                  A short edit for a humid city. Prices are illustrative editorial samples in
                  Pakistani rupees.
                </p>
              </div>
              {guide?.products.slice(0, 3).map((product, index) => (
                <Link
                  key={product.id}
                  to="/shopping-guides/beauty"
                  className="shelf-item"
                >
                  <span className="shelf-item__index">{padIndex(index + 1)}</span>
                  <span className="shelf-item__name">
                    {product.name}
                    <em>{product.brand}</em>
                  </span>
                  <span className="shelf-item__price">{formatPrice(product.price)}</span>
                </Link>
              ))}
              <div className="beauty-shelf__foot">
                <span>Approx. editorial prices</span>
                <ArrowLink to="/shopping-guides/beauty">The beauty edit</ArrowLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Culture & lifestyle ───────────────────────────────────────── */}
      <section className="section culture-section">
        <div className="container">
          <SectionHeading
            folio="05"
            kicker="Culture & lifestyle"
            tone="dark"
            title={
              <>
                The city, in <em>stories.</em>
              </>
            }
            description="What Pakistan is making, cooking, watching and talking about. The life beyond the wardrobe."
            actionLabel="Explore Culture"
            actionTo="/culture"
          />
          <div className="culture-grid">
            {cultureStories[0] && (
              <Reveal className="culture-grid__lead">
                <ArticleCard article={cultureStories[0]} variant="feature" showExcerpt eager />
              </Reveal>
            )}
            <div className="culture-grid__list">
              {cultureStories.slice(1).map((article, index) =>
                article ? (
                  <Reveal key={article.slug} delay={index * 0.07}>
                    <ArticleCard article={article} variant="list" eager />
                  </Reveal>
                ) : null,
              )}
            </div>
            <div className="culture-grid__quote">
              <Motif />
              <p>
                “A national culture is not a museum. It is the argument a country is having with
                itself, in public.”
              </p>
              <ArrowLink to="/culture">More from Culture</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── The magazine ──────────────────────────────────────────────── */}
      <section className="section covers-section">
        <div className="container">
          <SectionHeading
            folio="06"
            kicker="The magazine"
            title={
              <>
                The <em>covers.</em>
              </>
            }
            description="Six issues, one continuing conversation. Browse the archive of MEHRÉ covers and the stories inside them."
            actionLabel="All covers"
            actionTo="/covers"
          />
          <div className="covers-layout">
            <Reveal className="cover-feature">
              <Link to={`/covers/${currentIssue.slug}`} className="magazine-cover">
                <img src={currentIssue.coverImage} alt={currentIssue.coverAlt} loading="eager" />
                <span className="magazine-cover__masthead">MEHRÉ</span>
                <span className="magazine-cover__issue">Issue {currentIssue.number}</span>
                <span className="magazine-cover__date">{currentIssue.season}</span>
                <span className="magazine-cover__line">{currentIssue.coverLines[0]}</span>
              </Link>
            </Reveal>
            <div className="cover-copy">
              <p className="eyebrow">On the cover</p>
              <h3>{currentIssue.title}</h3>
              <p className="cover-copy__deck">{currentIssue.subtitle}</p>
              <p>{currentIssue.note}</p>
              <ul className="cover-lines">
                {currentIssue.coverLines.map((line, index) => (
                  <li key={line}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {line}
                  </li>
                ))}
              </ul>
              <div className="cover-copy__actions">
                <ArrowLink to={`/covers/${currentIssue.slug}`}>Read the issue</ArrowLink>
                <span>{formatDate(currentIssue.releaseDate)}</span>
              </div>
            </div>
            <div className="cover-strip">
              {magazineIssues.slice(1, 4).map((issue) => (
                <Link key={issue.slug} to={`/covers/${issue.slug}`} className="cover-strip__item">
                  <img src={issue.coverImage} alt={issue.coverAlt} loading="eager" />
                  <span>Issue {issue.number}</span>
                  <em>{issue.title}</em>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Trending ──────────────────────────────────────────────────── */}
      <section className="section trending-section">
        <div className="container trending-layout">
          <div className="trending-intro">
            <SectionHeading
              folio="07"
              kicker="Most read"
              title={
                <>
                  Trending <em>now.</em>
                </>
              }
              description="The stories readers are spending time with this week. Ranked by demo engagement, not by hype."
            />
            <ArrowLink to="/trending">The full ranking</ArrowLink>
          </div>
          <ol className="trending-list">
            {trendingArticles.slice(0, 8).map((article, index) => {
              const category = getCategory(article.category)
              return (
                <li key={article.slug}>
                  <Link to={`/stories/${article.slug}`} className="trending-item">
                    <span className="trending-item__rank">{String(index + 1).padStart(2, '0')}</span>
                    <span className="trending-item__title">{article.title}</span>
                    <span className="trending-item__meta">{category?.name}</span>
                    <span className="trending-item__arrow">
                      <ArrowUpRight size={16} strokeWidth={1.4} />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <Divider label="Letters from Lahore" />

      {/* ── Newsletter ────────────────────────────────────────────────── */}
      <section className="home-newsletter">
        <div className="container home-newsletter__grid">
          <div className="home-newsletter__copy">
            <p className="eyebrow">The weekly letter</p>
            <h2>
              A quieter kind <br />
              of <em>inbox.</em>
            </h2>
            <p>
              One considered letter each week: the stories worth your time, the pieces worth the
              investment and the small things making Lahore, Karachi and Islamabad more
              interesting.
            </p>
            <NewsletterForm variant="panel" source="home" buttonLabel="Join the list" />
          </div>
          <div className="home-newsletter__art">
            <img
              src="assets/images/promotional/newsletter-artwork.webp"
              alt="An open magazine with blank pages, gold earrings, a rose and a cup of chai on linen."
              loading="lazy"
            />
            <div className="home-newsletter__stamp">
              <Motif />
              <span>Est. 2024</span>
              <span>Lahore</span>
            </div>
            <p className="home-newsletter__artnote">Issue 07 · The Craft Issue</p>
          </div>
        </div>
      </section>
    </>
  )
}
