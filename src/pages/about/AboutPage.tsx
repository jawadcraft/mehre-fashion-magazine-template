import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta, organizationJsonLd } from '../../hooks/usePageMeta'
import { Reveal } from '../../components/shared/Reveal'
import { ArrowLink } from '../../components/shared/Links'
import { Motif, Divider } from '../../components/shared/Brand'
import { authors } from '../../data/authors'

const values = [
  {
    title: 'Specificity over trend',
    text: 'We are more interested in how a garment is made, who made it and how it is worn than in what is briefly popular.',
  },
  {
    title: 'Pakistani, not decorative',
    text: 'Pakistan is not a mood. It is the place we live, the work we cover and the audience we write for.',
  },
  {
    title: 'Craft deserves credit',
    text: 'The embroiderer, cutter, printer and photographer are part of the story. We name them where we can.',
  },
  {
    title: 'Reading is a pleasure',
    text: 'We design for attention, not for scrolling. A story should reward the time it asks for.',
  },
]

export const AboutPage = () => {
  usePageMeta({
    title: 'About MEHRÉ — Style Has a Story',
    description:
      'MEHRÉ is a premium Pakistani fashion, beauty, culture and lifestyle magazine. Read our mission, brand story, editorial philosophy and standards.',
    path: '/about',
    jsonLd: organizationJsonLd,
  })

  return (
    <div className="about-page">
      <header className="about-hero container">
        <div className="about-hero__copy">
          <p className="eyebrow">About MEHRÉ · Est. 2024, Lahore</p>
          <h1>
            Style has a story. <br />
            <em>Make yours matter.</em>
          </h1>
          <p className="about-hero__intro">
            MEHRÉ is a digital magazine for Pakistani fashion, beauty, culture and the life around
            them. We are interested in the clothes, the hands that make them and the people who
            wear them.
          </p>
          <div className="about-hero__meta">
            <span>Issue 07 · Winter 2026</span>
            <span>Lahore, Pakistan</span>
            <span>Independent editorial</span>
          </div>
        </div>
        <div className="about-hero__images">
          <img
            src="assets/images/hero/mehre-homepage-hero.webp"
            alt="A woman in ivory embroidered lawn seated in a Lahore haveli courtyard."
          />
          <img
            src="assets/images/culture/urdu-design-01.webp"
            alt="Urdu calligraphy, a reed pen and design materials on a wooden desk."
            loading="lazy"
          />
          <span className="about-hero__stamp">
            <Motif />
            <span>MEHRÉ</span>
            <em>Lahore</em>
          </span>
        </div>
      </header>

      <section className="about-mission container">
        <p className="eyebrow">01 · The mission</p>
        <div className="about-mission__copy">
          <h2>
            A magazine for the way Pakistan actually <em>dresses.</em>
          </h2>
          <p>
            Pakistani fashion is often written about as a spectacle: the wedding, the couture, the
            celebrity campaign. MEHRÉ begins somewhere else. We begin with the everyday decisions —
            the kurta you reach for, the dupatta you wrap around your shoulders, the lawn print you
            remember from a particular summer, the gold you inherited and the gold you chose.
          </p>
          <p>
            Our ambition is to make a publication that feels both international in its standards and
            unmistakably local in its references. A magazine that can talk about silhouette and
            stitch length, but also about the cost of handwork, the pressure of a wedding, the
            pleasure of a good cup of tea.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__image">
            <img
              src="assets/images/fashion/fashion-atelier-01.webp"
              alt="A karigar embroidering gold zardozi onto red silk in a Lahore atelier."
              loading="lazy"
            />
            <figcaption>Zardozi, Lahore. The labour behind the label.</figcaption>
          </Reveal>
          <div className="about-story__copy">
            <p className="eyebrow">02 · The story</p>
            <h2>
              Begun in a room with too many <em>books.</em>
            </h2>
            <p>
              MEHRÉ started as a conversation between a fashion writer, a photographer and a
              designer who were tired of seeing Pakistani work reduced to a seasonal round-up. They
              wanted a place where a collection could be examined slowly, where a craftsperson could
              be named, and where a reader could spend twenty minutes with a story rather than
              twenty seconds.
            </p>
            <p>
              The first issue was built around the idea of the atelier — not the runway, not the red
              carpet, but the room where a garment is actually made. That idea still shapes the
              magazine. We follow the object backwards, to the hands and the material, and forwards,
              to the life it enters.
            </p>
            <blockquote>
              “We are not trying to make Pakistani fashion look like somewhere else. We are trying
              to see it clearly.” <cite>— Zara Kamran, fictional founding editor</cite>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="about-values container">
        <div className="about-values__head">
          <p className="eyebrow">03 · What we believe</p>
          <h2>
            Four <em>principles.</em>
          </h2>
        </div>
        <ol className="about-values__list">
          {values.map((value, index) => (
            <li key={value.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-name">
        <div className="container about-name__grid">
          <div>
            <p className="eyebrow">04 · The name</p>
            <h2>
              Mehr: <em>kindness, regard, affection.</em>
            </h2>
          </div>
          <div>
            <p>
              MEHRÉ comes from <em>mehr</em> — the Urdu word for kindness, affection and a warm
              regard for someone. The accent is a mark of ownership: this is a publication that
              belongs to its readers and its subjects, not to a market.
            </p>
            <p>
              We chose the name because it sounds like a door opening. It is soft, but it has a
              spine. It can sit on a cover, above a fashion story, or beside a piece about a craft
              workshop without feeling out of place.
            </p>
          </div>
        </div>
      </section>

      <section className="about-standards container">
        <div className="about-standards__copy">
          <p className="eyebrow">05 · Editorial standards</p>
          <h2>
            The work has to <em>hold up.</em>
          </h2>
          <p>
            We edit for accuracy, clarity and context. We disclose commercial relationships. We do
            not sell editorial coverage or invent quotes, statistics or collaborations. When we are
            wrong, we correct the record openly.
          </p>
          <ArrowLink to="/editorial-policy">Read the editorial policy</ArrowLink>
        </div>
        <ul className="about-standards__list">
          <li>
            <span>01</span>
            <div>
              <h3>Independence</h3>
              <p>Commercial partners do not see or approve editorial coverage.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Credit</h3>
              <p>Craft, photography and writing are named and treated as authorship.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Clarity</h3>
              <p>Fictional examples, illustrative prices and sponsored content are labelled.</p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <h3>Correction</h3>
              <p>Errors are corrected with a dated note, not quietly erased.</p>
            </div>
          </li>
        </ul>
      </section>

      <div className="container">
        <Divider label="The people" />
      </div>

      <section className="about-team container">
        <div>
          <p className="eyebrow">The desk</p>
          <h2>
            Made by a small <em>team.</em>
          </h2>
          <p>
            Ten contributors across Lahore, Karachi and Islamabad — writers, editors, a photographer
            and a designer. Meet the people behind the magazine.
          </p>
          <ArrowLink to="/authors">Meet the contributors</ArrowLink>
        </div>
        <div className="about-team__portraits">
          {authors.slice(0, 4).map((author) => (
            <Link key={author.slug} to={`/authors/${author.slug}`}>
              <img src={author.image} alt={author.imageAlt} loading="lazy" />
              <span>
                {author.name}
                <em>{author.role}</em>
              </span>
              <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="about-demo container">
        <Motif />
        <p>
          <strong>A note on this publication.</strong> MEHRÉ is a fictional editorial demonstration
          created by Jawad Iftikhar. Contributor profiles, designer studios, some products and prices
          are illustrative and clearly labelled. The publication has no backend and does not sell
          anything. <Link to="/licensing">Read the ownership and licensing statement</Link>.
        </p>
      </section>
    </div>
  )
}
