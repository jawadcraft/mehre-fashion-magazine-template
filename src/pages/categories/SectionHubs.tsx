import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import {
  getArticle,
  getArticlesBySection,
} from '../../data/articles'
import { categories } from '../../data/categories'
import { getShoppingGuide } from '../../data/products'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { formatPrice } from '../../utils/format'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { SectionHeading } from '../../components/editorial/SectionHeading'
import { ArrowLink } from '../../components/shared/Links'
import { Reveal } from '../../components/shared/Reveal'
import { Motif } from '../../components/shared/Brand'

const categoryLinks = (section: string) =>
  categories.filter((item) => item.section === section && item.path.split('/').length > 2)

/* ── Beauty ────────────────────────────────────────────────────────────── */
export const BeautyHubPage = () => {
  const beautyArticles = getArticlesBySection('Beauty')
  const lead = getArticle('pakistani-skincare-brands-worth-knowing')
  const stories = [
    getArticle('minimal-makeup-trends-everyday-beauty'),
    getArticle('bridal-makeup-conversation'),
    getArticle('oil-steam-patience-pakistani-hair'),
    getArticle('new-pakistani-perfume-wardrobe'),
  ].filter((article) => Boolean(article))
  const links = categoryLinks('Beauty')
  const shelf = getShoppingGuide('beauty')

  usePageMeta({
    title: 'Beauty — The MEHRÉ Beauty Desk',
    description:
      'Skincare, makeup, hair and fragrance for Pakistani skin and weather. Real routines, local brands and considered product edits from MEHRÉ.',
    path: '/beauty',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Beauty', path: '/beauty' },
    ]),
  })

  return (
    <div className="beauty-hub">
      <header className="beauty-hub__hero">
        <div className="container">
          <nav className="breadcrumb beauty-hub__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Beauty</span>
          </nav>

          <div className="beauty-hub__hero-grid">
            <div className="beauty-hub__copy">
              <p className="eyebrow">The beauty desk · {beautyArticles.length} stories</p>
              <h1>
                Beauty, <br />
                <em>in practice.</em>
              </h1>
              <p className="beauty-hub__intro">
                Real routines, honest recommendations and the formulas that work in Pakistani
                weather. Less noise, more looking after yourself.
              </p>
              <div className="beauty-hub__index">
                {links.map((link, index) => (
                  <Link key={link.slug} to={link.path}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {link.name}
                    <ArrowUpRight size={13} strokeWidth={1.4} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="beauty-hub__art">
              <div className="beauty-hub__image">
                <img
                  src="assets/images/beauty/makeup-editorial-01.webp"
                  alt="A Pakistani beauty portrait with minimal rose and bronze makeup."
                  fetchPriority="high"
                />
                <span className="beauty-hub__art-label">Issue 07 · The beauty note</span>
              </div>
              <div className="beauty-hub__note">
                <p className="eyebrow">A note from the editor</p>
                <p>
                  “The best routine is the one you can keep on a Tuesday, not the one that looks
                  beautiful on a shelf.”
                </p>
                <ArrowLink to="/stories/pakistani-skincare-brands-worth-knowing">
                  Read the beauty report
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="beauty-hub__feature section">
        <div className="container">
          <SectionHeading
            folio="01"
            kicker="The lead"
            title={
              <>
                The beauty <em>report</em>
              </>
            }
            description="A considered look at what we put on our skin, and why."
            actionLabel="All beauty stories"
            actionTo="/stories?section=beauty"
          />
          <div className="beauty-hub__feature-grid">
            {lead && (
              <Reveal>
                <ArticleCard article={lead} variant="feature" showExcerpt eager />
              </Reveal>
            )}
            <div className="beauty-hub__stories">
              {stories.slice(0, 3).map((article, index) =>
                article ? (
                  <Reveal key={article.slug} delay={index * 0.05}>
                    <ArticleCard article={article} variant="compact" eager />
                  </Reveal>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="beauty-hub__vanity">
        <div className="container beauty-hub__vanity-grid">
          <div className="beauty-hub__vanity-copy">
            <p className="eyebrow">The MEHRÉ shelf</p>
            <h2>
              A short edit for <em>real days.</em>
            </h2>
            <p>
              Four things chosen for texture, function and the way they work in a Pakistani
              routine. Prices are illustrative editorial samples in PKR.
            </p>
            <ArrowLink to="/shopping-guides/beauty">The full beauty edit</ArrowLink>
          </div>
          <div className="beauty-hub__shelf">
            {shelf?.products.slice(0, 4).map((product, index) => (
              <Link key={product.id} to="/shopping-guides/beauty">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{product.name}</strong>
                <em>{product.brand}</em>
                <b>{formatPrice(product.price)}</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section beauty-hub__worlds">
        <div className="container">
          <SectionHeading
            folio="02"
            kicker="The beauty index"
            title={
              <>
                Five ways <em>in</em>
              </>
            }
            description="Every beauty page has its own register. Start with the question you actually have."
          />
          <div className="beauty-hub__world-grid">
            {links.map((link, index) => (
              <Link key={link.slug} to={link.path} className="hub-world-card">
                <img src={link.image} alt={link.imageAlt} loading="eager" />
                <div>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{link.name}</h3>
                  <p>{link.intro}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ── Wellness ───────────────────────────────────────────────────────────── */
export const WellnessHubPage = () => {
  const wellnessArticles = getArticlesBySection('Wellness')
  const lead = getArticle('rest-as-a-ritual')
  const stories = wellnessArticles.filter((article) => article.slug !== lead?.slug)

  usePageMeta({
    title: 'Wellness — The MEHRÉ Wellness Desk',
    description:
      'Rest, movement and the everyday work of feeling well. Humane, practical wellness for Pakistani bodies and busy lives.',
    path: '/wellness',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Wellness', path: '/wellness' },
    ]),
  })

  return (
    <div className="wellness-hub">
      <header className="wellness-hub__hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Wellness</span>
          </nav>
          <div className="wellness-hub__hero-inner">
            <div>
              <p className="eyebrow">The wellness desk · A softer register</p>
              <h1>
                The art of <em>feeling well.</em>
              </h1>
              <p>
                No miracle cures. No impossible routines. Just humane ideas for living in a
                Pakistani body, in a city that rarely slows down.
              </p>
            </div>
            <div className="wellness-hub__hero-mark" aria-hidden="true">
              <Motif />
              <span>Rest</span>
              <span>Move</span>
              <span>Notice</span>
            </div>
          </div>
        </div>
      </header>

      <section className="wellness-hub__practices">
        <div className="container wellness-hub__practices-grid">
          <Reveal className="wellness-hub__practice-image">
            <img
              src="assets/images/wellness/sleep-ritual-01.webp"
              alt="A calm bedroom with ivory linen and a warm bedside lamp."
            />
            <figcaption>A room for rest. Photographed for MEHRÉ.</figcaption>
          </Reveal>
          <div className="wellness-hub__practice-copy">
            <p className="eyebrow">Three small practices</p>
            <ol>
              <li>
                <span>01</span>
                <div>
                  <h2>Rest before you earn it</h2>
                  <p>
                    Sleep is not a reward. Protect a consistent bedtime, a cool room and a phone
                    outside the bed.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h2>Move in a way you can repeat</h2>
                  <p>
                    Ten minutes of walking, a stretch before bed, a dance in the kitchen. The best
                    movement is the kind that fits the day.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h2>Make room for the quiet</h2>
                  <p>
                    A cup of tea without a screen. A pause between tasks. The small boundaries that
                    keep the week human.
                  </p>
                </div>
              </li>
            </ol>
            <ArrowLink to="/wellness/self-care">Explore self-care</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section wellness-hub__reading">
        <div className="container">
          <SectionHeading
            folio="02"
            kicker="The reading list"
            title={
              <>
                Slow <em>reading.</em>
              </>
            }
            description="Short, grounded pieces for the days when the week is already full."
            actionLabel="All wellness stories"
            actionTo="/stories?section=wellness"
          />
          <div className="wellness-hub__story-list">
            {lead && (
              <Reveal className="wellness-hub__story-lead">
                <ArticleCard article={lead} variant="feature" showExcerpt eager />
              </Reveal>
            )}
            <div className="wellness-hub__story-side">
              {stories.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.05}>
                  <ArticleCard article={article} variant="compact" eager />
                </Reveal>
              ))}
              <div className="wellness-hub__quote">
                <Motif />
                <p>“Rest is not a reward for finishing everything. It is a condition for doing anything well.”</p>
                <span>— Rida Ahmed</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ── Culture ────────────────────────────────────────────────────────────── */
export const CultureHubPage = () => {
  const cultureArticles = getArticlesBySection('Culture')
  const links = categoryLinks('Culture')
  const lead = getArticle('living-craft-multan-blue-pottery')
  const strip = [
    getArticle('lahores-creative-culture'),
    getArticle('new-sound-lahore-independent-music'),
    getArticle('pakistani-cinema-quiet-comeback'),
    getArticle('ramadan-in-the-modern-city'),
  ].filter((article) => Boolean(article))

  usePageMeta({
    title: 'Culture — The MEHRÉ Culture Desk',
    description:
      'Art, music, film, craft and the ideas shaping Pakistani life. Reporting and criticism from the MEHRÉ culture desk.',
    path: '/culture',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Culture', path: '/culture' },
    ]),
  })

  return (
    <div className="culture-hub">
      <header className="culture-hub__hero">
        <div className="container">
          <nav className="breadcrumb culture-hub__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Culture</span>
          </nav>
          <div className="culture-hub__hero-grid">
            <div>
              <p className="eyebrow">The culture desk · {cultureArticles.length} stories</p>
              <h1>
                The culture <em>desk.</em>
              </h1>
              <p className="culture-hub__intro">
                Art, music, film and the living crafts of Pakistan. We follow the people making
                work, keeping traditions and arguing about what comes next.
              </p>
            </div>
            <div className="culture-hub__index">
              {links.map((link, index) => (
                <Link key={link.slug} to={link.path}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {link.name}
                  <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="culture-hub__strip">
        <div className="container culture-hub__strip-head">
          <p className="eyebrow">On our radar</p>
          <span>Four stories from the desk</span>
        </div>
        <div className="culture-hub__strip-track">
          {strip.map((article) =>
            article ? (
              <Link key={article.slug} to={`/stories/${article.slug}`} className="culture-strip-card">
                <img src={article.heroImage} alt={article.heroAlt} loading="eager" />
                <div>
                  <p className="eyebrow">{article.category.replaceAll('-', ' ')}</p>
                  <h2>{article.title}</h2>
                  <span>Read story <ArrowUpRight size={13} strokeWidth={1.4} /></span>
                </div>
              </Link>
            ) : null,
          )}
        </div>
      </section>

      <section className="culture-hub__reading">
        <div className="container culture-hub__reading-grid">
          {lead && (
            <Reveal className="culture-hub__lead">
              <div className="culture-hub__lead-image">
                <img src={lead.heroImage} alt={lead.heroAlt} loading="eager" />
              </div>
              <p className="eyebrow">The long read</p>
              <h2>
                <Link to={`/stories/${lead.slug}`}>{lead.title}</Link>
              </h2>
              <p>{lead.excerpt}</p>
              <ArrowLink to={`/stories/${lead.slug}`}>Read the story</ArrowLink>
            </Reveal>
          )}
          <div className="culture-hub__list">
            {cultureArticles.slice(0, 4).map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.04}>
                <ArticleCard article={article} variant="compact" />
              </Reveal>
            ))}
            <div className="culture-hub__quote">
              <Motif />
              <p>
                “A national culture is not a museum. It is the argument a country is having with
                itself, in public.”
              </p>
              <ArrowLink to="/culture/arts">The culture archive</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ── Lifestyle ──────────────────────────────────────────────────────────── */
export const LifestyleHubPage = () => {
  const lifestyleArticles = getArticlesBySection('Lifestyle')
  const lead = getArticle('beautiful-home-realistic-budget')
  const stories = [
    getArticle('slow-return-pakistani-dinner-party'),
    getArticle('hunza-in-october'),
    getArticle('modern-pakistani-wedding-conversation'),
    getArticle('new-generation-pakistani-creative-entrepreneurs'),
  ].filter((article) => Boolean(article))
  const links = categoryLinks('Lifestyle')

  usePageMeta({
    title: 'Lifestyle — The MEHRÉ Sunday Pages',
    description:
      'Homes, food, travel, relationships and careers. The MEHRÉ lifestyle desk on the small decisions that add up to a life well lived in Pakistan.',
    path: '/lifestyle',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Lifestyle', path: '/lifestyle' },
    ]),
  })

  return (
    <div className="lifestyle-hub">
      <header className="lifestyle-hub__masthead">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">MEHRÉ</Link>
            <span aria-hidden="true">/</span>
            <span>Lifestyle</span>
          </nav>
          <div className="lifestyle-hub__title-row">
            <h1>
              Life, <em>well lived.</em>
            </h1>
            <p>
              Homes with history, tables worth gathering around, slow travel and the shape of a
              contemporary Pakistani life.
            </p>
          </div>
          <div className="lifestyle-hub__edition">
            <span>The Sunday pages</span>
            <span>{lifestyleArticles.length} stories</span>
            <span>Lahore · Karachi · Islamabad</span>
          </div>
        </div>
      </header>

      <section className="lifestyle-hub__lead container">
        {lead && (
          <>
            <Reveal className="lifestyle-hub__lead-image">
              <img src={lead.heroImage} alt={lead.heroAlt} fetchPriority="high" />
              <span>Photo · The MEHRÉ interiors desk</span>
            </Reveal>
            <div className="lifestyle-hub__lead-copy">
              <p className="eyebrow">The lead story · Interiors</p>
              <h2>
                <Link to={`/stories/${lead.slug}`}>{lead.title}</Link>
              </h2>
              <p>{lead.subtitle}</p>
              <ArrowLink to={`/stories/${lead.slug}`}>Read the story</ArrowLink>
            </div>
          </>
        )}
      </section>

      <nav className="lifestyle-hub__index" aria-label="Lifestyle sections">
        <div className="container">
          <span>Explore /</span>
          {links.map((link, index) => (
            <Link key={link.slug} to={link.path}>
              <em>{String(index + 1).padStart(2, '0')}</em>
              {link.name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="lifestyle-hub__mosaic container">
        <div className="lifestyle-hub__mosaic-head">
          <p className="eyebrow">From the desk</p>
          <h2>
            A life, <em>in detail.</em>
          </h2>
        </div>
        <div className="lifestyle-hub__mosaic-grid">
          {stories.map((article, index) =>
            article ? (
              <Reveal key={article.slug} delay={index * 0.05}>
                <ArticleCard article={article} variant="standard" showExcerpt={index === 0} eager />
              </Reveal>
            ) : null,
          )}
        </div>
      </section>

      <section className="lifestyle-hub__note">
        <div className="container">
          <p className="eyebrow">The lifestyle note</p>
          <p>
            “The details are not the details. They are the life.” A room, a meal, a journey and the
            people around the table.
          </p>
          <Link to="/lifestyle/home-decor">Begin with the home →</Link>
        </div>
      </section>
    </div>
  )
}
