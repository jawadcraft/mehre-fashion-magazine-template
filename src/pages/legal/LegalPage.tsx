import { Link, useParams } from 'react-router-dom'
import { getLegalDoc, OWNERSHIP_STATEMENT } from '../../data/legal'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

export const LegalPage = ({ slug: slugProp }: { slug?: string }) => {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const doc = getLegalDoc(slug)

  usePageMeta({
    title: doc ? `${doc.title} — MEHRÉ` : 'Page not found',
    description: doc?.intro ?? 'This policy could not be found.',
    path: doc ? `/${doc.slug}` : '/404',
    jsonLd: doc
      ? breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: doc.title, path: `/${doc.slug}` },
        ])
      : undefined,
  })

  if (!doc) return <NotFoundPage />

  return (
    <div className="legal-page">
      <div className="container">
        <nav className="breadcrumb legal-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <span>Legal</span>
          <span aria-hidden="true">/</span>
          <span>{doc.title}</span>
        </nav>
      </div>

      <header className="legal-header container">
        <div>
          <p className="eyebrow">{doc.eyebrow}</p>
          <h1>{doc.title}</h1>
        </div>
        <div className="legal-header__meta">
          <p>Last updated {doc.updated}</p>
          <p>
            This is an illustrative policy for a demonstration publication. It is not legal advice.
          </p>
        </div>
      </header>

      <p className="container legal-intro">{doc.intro}</p>

      <div className="container legal-layout">
        <aside className="legal-toc">
          <Motif />
          <p className="eyebrow">On this page</p>
          <ol>
            {doc.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#legal-${index + 1}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
          <div className="legal-toc__contact">
            <p className="eyebrow">Questions</p>
            <a href={`mailto:${doc.contact.email}`}>{doc.contact.email}</a>
          </div>
        </aside>

        <article className="legal-body">
          {doc.sections.map((section, index) => (
            <section key={section.heading} id={`legal-${index + 1}`}>
              <p className="legal-body__index">{String(index + 1).padStart(2, '0')}</p>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.ownership && (
                <blockquote className="ownership-statement">
                  <p className="eyebrow">Visual Asset Ownership</p>
                  <p>{OWNERSHIP_STATEMENT}</p>
                </blockquote>
              )}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="legal-contact">
            <div>
              <p className="eyebrow">{doc.contact.label}</p>
              <h2>Contact the rights holder</h2>
              <p>
                For permissions, corrections or questions about this policy, write to the address
                below. Please include the relevant page, asset or article reference.
              </p>
            </div>
            <a href={`mailto:${doc.contact.email}`}>{doc.contact.email}</a>
          </div>

          <div className="legal-ownership">
            <p className="eyebrow">Ownership</p>
            <p>
              MEHRÉ is a fictional editorial demonstration created and owned by Jawad Iftikhar.
              Original visual assets are claimed by the creator as set out on this page.{' '}
              <Link to="/licensing">Read the full licensing statement</Link>.
            </p>
          </div>

          <nav className="legal-other" aria-label="Other legal pages">
            <p className="eyebrow">Other policies</p>
            <div>
              <ArrowLink to="/privacy-policy">Privacy</ArrowLink>
              <ArrowLink to="/terms-and-conditions">Terms</ArrowLink>
              <ArrowLink to="/cookie-policy">Cookies</ArrowLink>
              <ArrowLink to="/copyright">Copyright</ArrowLink>
              <ArrowLink to="/licensing">Licensing</ArrowLink>
              <ArrowLink to="/editorial-policy">Editorial policy</ArrowLink>
              <ArrowLink to="/disclaimer">Disclaimer</ArrowLink>
              <ArrowLink to="/corrections-policy">Corrections</ArrowLink>
            </div>
          </nav>
        </article>
      </div>
    </div>
  )
}
