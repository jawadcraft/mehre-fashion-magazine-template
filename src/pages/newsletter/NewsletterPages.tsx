import { Link } from 'react-router-dom'
import { Check, Mail, SlidersHorizontal } from 'lucide-react'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { useLibraryStore } from '../../store/useLibraryStore'
import { NewsletterForm } from '../../components/forms/NewsletterForm'
import { NewsletterPreferencesForm } from '../../components/forms/NewsletterPreferencesForm'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'
import { formatDate } from '../../utils/format'

export const NewsletterPage = () => {
  usePageMeta({
    title: 'The Newsletter — Letters from Lahore',
    description:
      'Join the MEHRÉ newsletter for one considered letter each week: Pakistani fashion, beauty, culture and the stories worth your time. Simulated locally; no emails are sent.',
    path: '/newsletter',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Newsletter', path: '/newsletter' },
    ]),
  })

  return (
    <div className="newsletter-page">
      <header className="newsletter-hero">
        <div className="container newsletter-hero__grid">
          <div className="newsletter-hero__copy">
            <p className="eyebrow">The weekly letter · Est. 2024</p>
            <h1>
              A quieter kind <br />
              of <em>inbox.</em>
            </h1>
            <p className="newsletter-hero__intro">
              One letter a week, written by the editors. The stories worth your time, the pieces
              worth considering and the small things making Pakistani cities more interesting.
            </p>
            <div className="newsletter-hero__note">
              <Mail size={16} strokeWidth={1.4} aria-hidden="true" />
              <p>
                This newsletter is simulated in the browser. Your email is stored locally and no
                messages are sent.
              </p>
            </div>
          </div>
          <div className="newsletter-hero__form">
            <p className="eyebrow">Join the list</p>
            <NewsletterForm variant="panel" source="newsletter-page" buttonLabel="Subscribe" />
            <div className="newsletter-hero__prefs">
              <Link to="/newsletter/preferences">
                <SlidersHorizontal size={14} strokeWidth={1.5} /> Choose your topics and frequency
              </Link>
              <span>Already subscribed? <Link to="/newsletter/preferences">Manage preferences</Link></span>
            </div>
          </div>
        </div>
      </header>

      <section className="newsletter-promise container">
        <div className="newsletter-promise__copy">
          <p className="eyebrow">What you get</p>
          <h2>
            The week, <em>edited.</em>
          </h2>
          <ol className="newsletter-promise__list">
            <li>
              <span>01</span>
              <div>
                <h3>The edit</h3>
                <p>
                  Three or four stories from the archive, chosen by the desk rather than an
                  algorithm.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>The noticeboard</h3>
                <p>
                  New issues, open studios, exhibitions, books and the small cultural events worth
                  leaving the house for.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>The considered buy</h3>
                <p>
                  One object, piece or product we think earns its place — with a clear note on price
                  and why it matters.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <div className="newsletter-promise__art">
          <img
            src="assets/images/promotional/newsletter-artwork.webp"
            alt="An open magazine with blank pages, gold earrings, a rose and chai on linen."
            loading="lazy"
          />
          <div className="newsletter-promise__stamp">
            <Motif />
            <span>Letters from Lahore</span>
            <em>MEHRÉ · 2026</em>
          </div>
        </div>
      </section>

      <section className="newsletter-settings container">
        <div>
          <p className="eyebrow">A letter, your way</p>
          <h2>
            Choose what <em>arrives.</em>
          </h2>
        </div>
        <div>
          <p>
            The weekly letter covers everything. If you would rather hear about fashion, beauty,
            culture or travel only, you can edit your preferences after joining. The same page lets
            you change the frequency or remove your subscription from this browser.
          </p>
          <ArrowLink to="/newsletter/preferences">Manage newsletter preferences</ArrowLink>
        </div>
      </section>

      <div className="container">
        <div className="newsletter-demo-note">
          <Check size={16} strokeWidth={1.6} aria-hidden="true" />
          <p>
            <strong>Front-end demonstration.</strong> Subscriptions, preferences and email addresses
            are stored using localStorage in this browser. No server, mailing list or email delivery
            is involved.
          </p>
        </div>
      </div>

      <section className="newsletter-footer-cta container">
        <p className="eyebrow">Prefer to read first?</p>
        <h2>
          The archive is <em>open.</em>
        </h2>
        <Link to="/stories" className="button button--outline">
          Browse all stories
        </Link>
      </section>
    </div>
  )
}

export const NewsletterSuccessPage = () => {
  const subscriptions = useLibraryStore((state) => state.subscriptions)
  const latest = subscriptions[0]

  usePageMeta({
    title: 'You’re on the list — MEHRÉ Newsletter',
    description: 'Your MEHRÉ newsletter subscription has been recorded in this browser.',
    path: '/newsletter/success',
  })

  return (
    <div className="newsletter-success-page">
      <div className="container newsletter-success">
        <Motif />
        <p className="eyebrow">Subscription recorded</p>
        <h1>
          You’re on <em>the list.</em>
        </h1>
        {latest ? (
          <>
            <p className="newsletter-success__lead">
              Thank you. We have saved <strong>{latest.email}</strong> and your choices in this
              browser. Your first letter would arrive on Friday — if this were a real mailing list.
            </p>
            <div className="newsletter-success__details">
              <div>
                <span className="eyebrow">Topics</span>
                <p>{latest.topics.join(', ')}</p>
              </div>
              <div>
                <span className="eyebrow">Frequency</span>
                <p>{latest.digest}</p>
              </div>
              <div>
                <span className="eyebrow">Joined</span>
                <p>{formatDate(latest.joinedAt.slice(0, 10))}</p>
              </div>
            </div>
            <div className="newsletter-success__actions">
              <Link to="/newsletter/preferences" className="button button--primary">
                Edit preferences
              </Link>
              <Link to="/stories" className="button button--outline">
                Back to reading
              </Link>
            </div>
          </>
        ) : (
          <>
            <p className="newsletter-success__lead">
              There is no subscription saved in this browser yet. Join the list to see this page
              populated with your choices.
            </p>
            <Link to="/newsletter" className="button button--primary">
              Join the list
            </Link>
          </>
        )}
        <p className="newsletter-success__demo">
          This is a front-end demonstration. No email has been sent and no address has left this
          browser.
        </p>
      </div>
    </div>
  )
}

export const NewsletterPreferencesPage = () => {
  usePageMeta({
    title: 'Newsletter Preferences — MEHRÉ',
    description:
      'Edit the topics and frequency of your MEHRÉ newsletter subscription. Preferences are stored locally in this browser.',
    path: '/newsletter/preferences',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Newsletter', path: '/newsletter' },
      { name: 'Preferences', path: '/newsletter/preferences' },
    ]),
  })

  return (
    <div className="newsletter-prefs-page">
      <header className="page-masthead container">
        <p className="eyebrow">The letters · Preferences</p>
        <h1>
          Your <em>choices.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            Decide what arrives and how often. This page reads and writes only to this browser —
            nothing is sent to a server.
          </p>
          <span className="page-masthead__folio">Local demo</span>
        </div>
      </header>
      <div className="container prefs-layout">
        <NewsletterPreferencesForm />
        <aside className="prefs-aside">
          <Motif />
          <h2>
            A note on your <em>privacy.</em>
          </h2>
          <p>
            MEHRÉ has no backend. Newsletter data is stored in localStorage under
            <code> mehre-library</code>. Clearing your browser storage removes it. We do not use
            tracking pixels or third-party analytics.
          </p>
          <ArrowLink to="/privacy-policy">Read the privacy policy</ArrowLink>
        </aside>
      </div>
    </div>
  )
}
