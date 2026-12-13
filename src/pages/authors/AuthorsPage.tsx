import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { authors, getAuthor } from '../../data/authors'
import { getArticlesByAuthor } from '../../data/articles'
import { usePageMeta, breadcrumbJsonLd, absoluteUrl } from '../../hooks/usePageMeta'
import { ArticleCard } from '../../components/editorial/ArticleCard'
import { Reveal } from '../../components/shared/Reveal'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'
import { NotFoundPage } from '../NotFoundPage'

export const AuthorsPage = () => {
  usePageMeta({
    title: 'Contributors — The MEHRÉ Editorial Desk',
    description:
      'Meet the writers, editors and photographers behind MEHRÉ. Contributor profiles in this demonstration are fictional editorial examples.',
    path: '/authors',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contributors', path: '/authors' },
    ]),
  })

  const [lead, ...rest] = authors

  return (
    <div className="authors-page">
      <header className="page-masthead container">
        <p className="eyebrow">The desk · Ten contributors</p>
        <h1>
          The <em>people.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            The writers, editors and image-makers behind MEHRÉ. A small desk with a wide view of
            Pakistani fashion, beauty, culture and the life around them.
          </p>
          <span className="page-masthead__folio">Lahore · Karachi · Islamabad</span>
        </div>
      </header>

      <section className="authors-lead container">
        <Reveal className="authors-lead__portrait">
          <img src={lead.image} alt={lead.imageAlt} />
          <span className="authors-lead__index">01</span>
        </Reveal>
        <div className="authors-lead__copy">
          <p className="eyebrow">Editor-in-chief</p>
          <h2>
            <Link to={`/authors/${lead.slug}`}>{lead.name}</Link>
          </h2>
          <p className="authors-lead__bio">{lead.bio}</p>
          <div className="authors-lead__meta">
            <span>
              <MapPin size={13} strokeWidth={1.4} aria-hidden="true" /> {lead.location}
            </span>
            <span>{lead.expertise.slice(0, 3).join(' · ')}</span>
          </div>
          <ArrowLink to={`/authors/${lead.slug}`}>Read the profile</ArrowLink>
        </div>
        <div className="authors-lead__quote">
          <Motif />
          <p>
            “We are not trying to make Pakistani fashion look like somewhere else. We are trying to
            see it clearly.”
          </p>
          <span>Zara Kamran, founding editor</span>
        </div>
      </section>

      <section className="section authors-grid-section">
        <div className="container">
          <div className="authors-grid">
            {rest.map((author, index) => (
              <Reveal key={author.slug} delay={(index % 3) * 0.05} className="author-card">
                <Link to={`/authors/${author.slug}`} className="author-card__portrait">
                  <img src={author.image} alt={author.imageAlt} loading="lazy" />
                  <span>{String(index + 2).padStart(2, '0')}</span>
                </Link>
                <div className="author-card__body">
                  <p className="eyebrow">{author.role}</p>
                  <h2>
                    <Link to={`/authors/${author.slug}`}>{author.name}</Link>
                  </h2>
                  <p>{author.bio.split('. ').slice(0, 2).join('. ')}.</p>
                  <div className="author-card__foot">
                    <span>{author.location}</span>
                    <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="authors-note">
            <p className="eyebrow">About these profiles</p>
            <p>
              MEHRÉ is a fictional editorial demonstration. Every contributor profile on this page
              is an invented example created for the publication design; none of these people are
              real journalists. Any resemblance to living persons is coincidental.
            </p>
            <ArrowLink to="/editorial-policy">Editorial policy</ArrowLink>
          </div>
        </div>
      </section>
    </div>
  )
}

export const AuthorPage = () => {
  const { slug = '' } = useParams()
  const author = getAuthor(slug)
  const stories = author ? getArticlesByAuthor(author.slug) : []

  usePageMeta({
    title: author ? `${author.name} — ${author.role}` : 'Contributor not found',
    description: author?.bio ?? 'This contributor could not be found.',
    path: `/authors/${slug}`,
    image: author?.image,
    type: 'profile',
    jsonLd: author
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: author.name,
            jobTitle: author.role,
            description: author.bio,
            image: absoluteUrl(author.image),
            worksFor: { '@type': 'Organization', name: 'MEHRÉ' },
            homeLocation: { '@type': 'Place', name: author.location },
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contributors', path: '/authors' },
            { name: author.name, path: `/authors/${author.slug}` },
          ]),
        ]
      : undefined,
  })

  if (!author) return <NotFoundPage />

  return (
    <div className="author-page">
      <div className="container">
        <nav className="breadcrumb author-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">MEHRÉ</Link>
          <span aria-hidden="true">/</span>
          <Link to="/authors">Contributors</Link>
          <span aria-hidden="true">/</span>
          <span>{author.name}</span>
        </nav>
      </div>

      <header className="author-profile container">
        <Reveal className="author-profile__portrait">
          <img src={author.image} alt={author.imageAlt} fetchPriority="high" />
          <span className="author-profile__folio">Contributor</span>
        </Reveal>
        <div className="author-profile__copy">
          <p className="eyebrow">{author.role}</p>
          <h1>{author.name}</h1>
          <p className="author-profile__bio">{author.bio}</p>
          <div className="author-profile__expertise">
            <p className="eyebrow">Expertise</p>
            <ul>
              {author.expertise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="author-profile__meta">
            <span>
              <MapPin size={13} strokeWidth={1.4} aria-hidden="true" /> {author.location}
            </span>
            <span>{stories.length} stories</span>
            <div className="author-profile__socials">
              {author.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
          {author.fictional && (
            <p className="author-profile__demo">
              This is a fictional contributor profile created for the MEHRÉ demonstration
              publication.
            </p>
          )}
        </div>
      </header>

      <section className="section author-stories">
        <div className="container">
          <div className="section-head section-head--split">
            <div className="section-head__main">
              <div className="section-head__kicker">
                <span className="folio">01</span>
                <span className="eyebrow">The archive</span>
              </div>
              <h2 className="section-head__title">
                Stories by <em>{author.name.split(' ')[0]}</em>
              </h2>
            </div>
            <div className="section-head__side">
              <p>Everything {author.name} has written for MEHRÉ, newest first.</p>
              <ArrowLink to="/authors">All contributors</ArrowLink>
            </div>
          </div>
          {stories.length > 0 ? (
            <div className="category-grid">
              {stories.map((story, index) => (
                <Reveal key={story.slug} delay={(index % 3) * 0.05}>
                  <ArticleCard article={story} variant="standard" showExcerpt={index === 0} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="author-stories__empty">No stories filed yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}
