import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import { getInfoPage } from '../../data/site'
import type { InfoPageData, InfoSection } from '../../data/site'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

const ContactBlock = ({ page, label = 'Start a conversation' }: { page: InfoPageData; label?: string }) => (
  <div className="info-contact-band">
    <div>
      <p className="eyebrow">{label}</p>
      <h2>{page.contactLabel}</h2>
      <p>Write to the desk with a clear subject line and any relevant links. We read every note.</p>
    </div>
    <a href={`mailto:${page.contactEmail}`} className="info-contact-band__link">
      {page.contactEmail} <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
    </a>
  </div>
)

const SectionList = ({ section, className = '' }: { section?: InfoSection; className?: string }) => {
  if (!section) return null
  return (
    <section className={`info-copy-block ${className}`.trim()}>
      {section.heading && <h2>{section.heading}</h2>}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.list && (
        <ul>
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

const InfoBreadcrumb = ({ page }: { page: InfoPageData }) => (
  <nav className="breadcrumb info-breadcrumb" aria-label="Breadcrumb">
    <Link to="/">MEHRÉ</Link>
    <span aria-hidden="true">/</span>
    <span>{page.title}</span>
  </nav>
)

const AdvertiseLayout = ({ page }: { page: InfoPageData }) => (
  <div className="info-advertise">
    <header className="info-advertise__hero">
      <div className="container">
        <InfoBreadcrumb page={page} />
        <div className="info-advertise__grid">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>
              {page.title} <em>{page.italicWord}</em>
            </h1>
            <p className="info-advertise__intro">{page.intro}</p>
          </div>
          <div className="info-advertise__hero-note">
            <span>Media kit · 2026</span>
            <p>
              A small number of carefully chosen partners. A publication that protects its
              editorial judgement.
            </p>
            <a href={`mailto:${page.contactEmail}`}>
              Request the media kit <ArrowUpRight size={14} strokeWidth={1.4} />
            </a>
          </div>
        </div>
        <div className="info-advertise__image">
          <img src={page.image} alt={page.imageAlt} fetchPriority="high" />
        </div>
      </div>
    </header>

    <section className="info-advertise__formats container">
      <div className="info-advertise__formats-head">
        <p className="eyebrow">Ways to partner</p>
        <h2>
          Five ways in. <em>One standard.</em>
        </h2>
      </div>
      <ol>
        {page.sections[1]?.list?.map((format, index) => (
          <li key={format}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{format}</p>
          </li>
        ))}
      </ol>
    </section>

    <div className="container info-advertise__body">
      <div>
        <SectionList section={page.sections[0]} />
        <SectionList section={page.sections[2]} />
        <SectionList section={page.sections[3]} />
      </div>
      <aside>
        <p className="eyebrow">Editorial independence</p>
        <p>
          Commercial partners do not see, approve or veto editorial coverage. Sponsored work is
          always labelled and visually distinct.
        </p>
        <ArrowLink to="/editorial-policy">Read the editorial policy</ArrowLink>
      </aside>
    </div>
    <div className="container">
      <ContactBlock page={page} label="Commercial partnerships" />
    </div>
  </div>
)

const PitchLayout = ({ page }: { page: InfoPageData }) => (
  <div className="info-pitch">
    <header className="info-pitch__hero">
      <div className="container">
        <InfoBreadcrumb page={page} />
        <div className="info-pitch__title-grid">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>
              {page.title} <em>{page.italicWord}</em>
            </h1>
            <p>{page.intro}</p>
          </div>
          <div className="info-pitch__stamp">
            <Motif />
            <span>Open for pitches</span>
            <em>Read the guidelines first</em>
          </div>
        </div>
      </div>
    </header>

    <div className="container info-pitch__grid">
      <main>
        <p className="eyebrow">The pitch guide</p>
        <div className="info-pitch__steps">
          {[page.sections[0], page.sections[1]].map((section, index) => (
            <section key={section.heading}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list && (
                <ol>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>
        <SectionList section={page.sections[3]} className="info-pitch__block" />
        <SectionList section={page.sections[4]} className="info-pitch__block" />
      </main>
      <aside className="info-pitch__aside">
        <div>
          <p className="eyebrow">Rates and rights</p>
          <p>{page.sections[2]?.paragraphs?.[0]}</p>
          <p>{page.sections[2]?.paragraphs?.[1]}</p>
        </div>
        <div className="info-pitch__aside-card">
          <p className="eyebrow">Before you send</p>
          <ul>
            <li>A pitch, not a finished feature.</li>
            <li>One idea, clearly argued.</li>
            <li>Links to two or three published pieces.</li>
          </ul>
          <a href={`mailto:${page.contactEmail}`}>Email the editorial desk</a>
        </div>
      </aside>
    </div>

    <div className="container">
      <ContactBlock page={page} label="Editorial pitches" />
    </div>
  </div>
)

const PartnershipsLayout = ({ page }: { page: InfoPageData }) => (
  <div className="info-partnerships">
    <header className="info-partnerships__hero">
      <div className="container">
        <InfoBreadcrumb page={page} />
        <div className="info-partnerships__hero-grid">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>
              {page.title} <em>{page.italicWord}</em>
            </h1>
            <p>{page.intro}</p>
          </div>
          <div className="info-partnerships__quote">
            <Motif />
            <p>“A partnership should make something that would not otherwise exist.”</p>
            <span>The MEHRÉ studio</span>
          </div>
        </div>
        <div className="info-partnerships__image">
          <img src={page.image} alt={page.imageAlt} fetchPriority="high" />
          <span>Selected collaborations · 2026</span>
        </div>
      </div>
    </header>

    <section className="info-partnerships__formats container">
      <p className="eyebrow">Formats</p>
      <h2>
        The work, <em>not the logo.</em>
      </h2>
      <div className="info-partnerships__formats-grid">
        {page.sections[1]?.list?.map((format, index) => (
          <div key={format}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{format}</p>
          </div>
        ))}
      </div>
    </section>

    <div className="container info-partnerships__body">
      <SectionList section={page.sections[0]} />
      <div className="info-partnerships__principles">
        <SectionList section={page.sections[2]} />
        <div className="info-partnerships__box">
          <p className="eyebrow">How a project begins</p>
          <p>
            Write to us with the idea, the people involved, the audience, a budget range and a
            timeline. We will tell you honestly whether it is a fit.
          </p>
          <a href={`mailto:${page.contactEmail}`}>
            {page.contactEmail} <ArrowUpRight size={14} strokeWidth={1.4} />
          </a>
        </div>
        <SectionList section={page.sections[3]} />
      </div>
    </div>
    <div className="container">
      <ContactBlock page={page} label="Collaborations" />
    </div>
  </div>
)

const PressLayout = ({ page }: { page: InfoPageData }) => (
  <div className="info-press">
    <header className="info-press__hero">
      <div className="container">
        <InfoBreadcrumb page={page} />
        <div className="info-press__grid">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>
              {page.title} <em>{page.italicWord}</em>
            </h1>
            <p>{page.intro}</p>
            <a href={`mailto:${page.contactEmail}`} className="info-press__email">
              <Mail size={15} strokeWidth={1.4} /> {page.contactEmail}
            </a>
          </div>
          <div className="info-press__factsheet">
            <p className="eyebrow">Fact sheet</p>
            <dl>
              <div>
                <dt>Publication</dt>
                <dd>MEHRÉ</dd>
              </div>
              <div>
                <dt>Founded</dt>
                <dd>2024 · Lahore</dd>
              </div>
              <div>
                <dt>Editor</dt>
                <dd>Zara Kamran (fictional)</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>{page.contactEmail}</dd>
              </div>
            </dl>
            <span>For press use only</span>
          </div>
        </div>
      </div>
    </header>

    <div className="container info-press__body">
      <SectionList section={page.sections[0]} />
      <SectionList section={page.sections[1]} />
      <SectionList section={page.sections[2]} />
      <SectionList section={page.sections[3]} />
      <div className="info-press__asset">
        <img src={page.image} alt={page.imageAlt} loading="eager" />
        <div>
          <p className="eyebrow">Visual assets</p>
          <p>
            Original MEHRÉ visual assets are available for approved press use only. Request a file
            with the intended publication, context and deadline.
          </p>
          <a href={`mailto:${page.contactEmail}`}>Request an asset</a>
        </div>
      </div>
    </div>
    <div className="container">
      <ContactBlock page={page} label="Press enquiries" />
    </div>
  </div>
)

const CareersLayout = ({ page }: { page: InfoPageData }) => (
  <div className="info-careers">
    <header className="info-careers__hero">
      <div className="container">
        <InfoBreadcrumb page={page} />
        <div className="info-careers__hero-grid">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>
              {page.title} <em>{page.italicWord}</em>
            </h1>
            <p>{page.intro}</p>
          </div>
          <div className="info-careers__notice">
            <span>Notice</span>
            <h2>No live vacancies listed.</h2>
            <p>
              This page is not a job board. We keep a note of strong introductions for future
              editorial, design and production work.
            </p>
          </div>
        </div>
      </div>
    </header>

    <div className="container info-careers__body">
      <SectionList section={page.sections[0]} />
      <div className="info-careers__values">
        <div>
          <p className="eyebrow">How we work</p>
          <h2>Small teams. Real ownership.</h2>
        </div>
        <ul>
          {page.sections[1]?.list?.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <SectionList section={page.sections[2]} />
      <div className="info-careers__apply">
        <span>How to introduce yourself</span>
        <p>
          A short note, three relevant samples and a link to your portfolio. Tell us what you would
          like to make or do, and what you are good at.
        </p>
        <a href={`mailto:${page.contactEmail}`}>
          {page.contactEmail} <ArrowUpRight size={14} strokeWidth={1.4} />
        </a>
      </div>
    </div>
    <div className="container">
      <ContactBlock page={page} label="Introductions" />
    </div>
  </div>
)

export const InfoPage = ({ slug: slugProp }: { slug?: string }) => {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const page = getInfoPage(slug)

  usePageMeta({
    title: page?.metaTitle ?? 'Page not found',
    description: page?.metaDescription ?? 'This page could not be found.',
    path: `/${slug}`,
    image: page?.image,
    jsonLd: page
      ? breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.title, path: `/${page.slug}` },
        ])
      : undefined,
  })

  if (!page) return <NotFoundPage />

  switch (slug) {
    case 'advertise':
      return <AdvertiseLayout page={page} />
    case 'write-for-us':
      return <PitchLayout page={page} />
    case 'partnerships':
      return <PartnershipsLayout page={page} />
    case 'press':
      return <PressLayout page={page} />
    case 'careers':
      return <CareersLayout page={page} />
    default:
      return <AdvertiseLayout page={page} />
  }
}
