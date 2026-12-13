import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { authors } from '../../data/authors'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'

export const EditorialTeamPage = () => {
  usePageMeta({
    title: 'Editorial Team — The MEHRÉ Desk',
    description:
      'The editorial masthead of MEHRÉ. All contributor profiles in this demonstration are fictional editorial examples.',
    path: '/editorial-team',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Editorial Team', path: '/editorial-team' },
    ]),
  })

  const leadership = authors.slice(0, 4)

  return (
    <div className="team-page">
      <header className="page-masthead container">
        <p className="eyebrow">The masthead · MEHRÉ</p>
        <h1>
          The <em>desk.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            A small editorial team with a wide brief. Our contributors work across fashion, beauty,
            culture, interiors, travel and the conversations between them.
          </p>
          <span className="page-masthead__folio">Fictional profiles · Demo</span>
        </div>
      </header>

      <section className="team-leadership container">
        {leadership.map((author, index) => (
          <article key={author.slug} className="team-leader">
            <Link to={`/authors/${author.slug}`} className="team-leader__portrait">
              <img src={author.image} alt={author.imageAlt} loading={index < 2 ? 'eager' : 'lazy'} />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </Link>
            <p className="eyebrow">{author.role}</p>
            <h2>
              <Link to={`/authors/${author.slug}`}>{author.name}</Link>
            </h2>
            <p>{author.bio.split('. ').slice(0, 2).join('. ')}.</p>
            <p className="team-leader__location">{author.location}</p>
          </article>
        ))}
      </section>

      <section className="team-directory section">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">Contributors</span>
              </div>
              <h2 className="section-head__title">
                The wider <em>desk</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>Writers, editors and image-makers who contribute to MEHRÉ.</p>
              <ArrowLink to="/authors">All contributor profiles</ArrowLink>
            </div>
          </div>
          <div className="team-directory__list">
            {authors.map((author) => (
              <Link key={author.slug} to={`/authors/${author.slug}`} className="team-row">
                <span className="team-row__index">{author.name.split(' ')[0].charAt(0)}</span>
                <span className="team-row__name">
                  {author.name}
                  <em>{author.role}</em>
                </span>
                <span className="team-row__expertise">{author.expertise.slice(0, 2).join(' · ')}</span>
                <span className="team-row__location">{author.location}</span>
                <ArrowUpRight size={15} strokeWidth={1.4} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="team-standards">
        <div className="container">
          <Motif />
          <div>
            <p className="eyebrow">How the desk works</p>
            <h2>
              A shared set of <em>standards.</em>
            </h2>
            <div className="team-standards__cols">
              <p>
                Every story is read by at least one editor beyond the commissioning editor. Image
                selection is a conversation, not a decoration. We keep a record of corrections and
                label sponsored work clearly.
              </p>
              <p>
                Contributors are paid for commissioned work. We do not ask for free labour or
                all-rights assignments. Commercial partners have no sight of editorial coverage
                before publication.
              </p>
            </div>
            <div className="team-standards__actions">
              <ArrowLink to="/editorial-policy">Editorial policy</ArrowLink>
              <ArrowLink to="/corrections-policy">Corrections policy</ArrowLink>
            </div>
            <p className="team-standards__demo">
              All profiles on this page are fictional editorial examples created for the MEHRÉ
              demonstration.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
