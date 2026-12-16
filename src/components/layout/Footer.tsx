import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { footerNav, legalNav, socialLinks } from '../../data/navigation'
import { currentIssue } from '../../data/magazineIssues'
import { Motif } from '../shared/Brand'
import { NewsletterForm } from '../forms/NewsletterFormLazy'

const scrollToTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

export const Footer = () => (
  <footer className="site-footer" id="site-footer">
    <div className="backpage">
      <div className="backpage__bar container">
        <Link to="/" className="backpage__wordmark" aria-label="MEHRÉ — home">
          MEHR<span>É</span>
        </Link>

        <p className="backpage__dateline">
          Issue {currentIssue.number} <span aria-hidden="true">·</span> {currentIssue.season}{' '}
          <span aria-hidden="true">·</span> Lahore, PK
        </p>

        <button type="button" className="backpage__top" onClick={scrollToTop}>
          Back to top
          <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="backpage__lead container">
        <div className="backpage__statement">
          <p className="eyebrow">The back page</p>
          <h2>
            Style has a story.
            <br />
            <em>Make yours matter.</em>
          </h2>
          <p className="backpage__note">
            An independent Pakistani magazine for the way we dress, live and look at ourselves.
            Written slowly in Lahore, read everywhere.
          </p>
          <div className="backpage__signature">
            <Motif />
            <span>Independent since 2024</span>
            <span aria-hidden="true">·</span>
            <Link to="/about">Our story</Link>
          </div>
        </div>

        <div className="backpage__subscribe">
          <div className="backpage__subscribe-top">
            <p className="eyebrow">Letters from Lahore</p>
            <span className="backpage__frequency">Every Sunday</span>
          </div>
          <h3>
            One good email,
            <br />
            no noise.
          </h3>
          <NewsletterForm variant="footer" source="footer" buttonLabel="Join" />
          <p className="backpage__desk">
            Or write to the desk —{' '}
            <a href="mailto:letters@mehre.example">letters@mehre.example</a>
          </p>
        </div>
      </div>

      <div className="backpage__index container">
        <Link to={`/covers/${currentIssue.slug}`} className="backpage__issue">
          <span className="backpage__issue-cover">
            <img src={currentIssue.coverImage} alt={currentIssue.coverAlt} loading="lazy" />
          </span>
          <span className="backpage__issue-copy">
            <span className="backpage__label">Current issue</span>
            <strong>{currentIssue.title}</strong>
            <span className="backpage__issue-link">
              Read issue {currentIssue.number}
              <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </span>
        </Link>

        <nav className="backpage__nav" aria-label="Footer">
          {Object.entries(footerNav).map(([title, links], groupIndex) => (
            <div key={title} className="backpage__group">
              <p className="backpage__label">
                <span>{String(groupIndex + 1).padStart(2, '0')}</span>
                {title}
              </p>
              <ul>
                {links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="backpage__contact">
          <p className="backpage__label">
            <span>05</span>
            Write / visit
          </p>
          <p className="backpage__address">
            <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
            Gulberg III
            <br />
            Lahore, Pakistan
          </p>
          <a href="mailto:letters@mehre.example" className="backpage__email">
            <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
            letters@mehre.example
          </a>
          <p className="backpage__hours">Sunday–Thursday · 10:00–18:00 PKT</p>
          <div className="backpage__socials" aria-label="MEHRÉ on social media">
            {socialLinks.map((social) => (
              <a href={social.href} key={social.label} target="_blank" rel="noreferrer noopener">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="backpage__fineprint container">
        <div className="backpage__legal">
          <p>© 2026 MEHRÉ. All rights reserved.</p>
          <ul>
            {legalNav.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="backpage__credit">
          <p>
            Design &amp; development by{' '}
            <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer noopener">
              Jawad Iftikhar
            </a>
            . Available for custom websites, integrations and design systems.
          </p>
          <div>
            <a href="https://www.jawadiftikhar.com#contact" target="_blank" rel="noreferrer noopener">
              Hire me
            </a>
            <a href="mailto:hello@jawadiftikhar.com">hello@jawadiftikhar.com</a>
            <a href="https://wa.me/923076987496" target="_blank" rel="noreferrer noopener">
              WhatsApp
            </a>
            <a href="https://www.jawadiftikhar.com/projects" target="_blank" rel="noreferrer noopener">
              Projects
            </a>
            <a
              href="https://github.com/jawadcraft/mehre-fashion-magazine-template"
              target="_blank"
              rel="noreferrer noopener"
            >
              Free template
            </a>
          </div>
        </div>

        <div className="backpage__colophon">
          <p className="backpage__type">Set in Cormorant Garamond &amp; Manrope · Built with React</p>
          <p>
            MEHRÉ is a fictional editorial demonstration and a{' '}
            <a
              href="https://github.com/jawadcraft/mehre-fashion-magazine-template"
              target="_blank"
              rel="noreferrer noopener"
            >
              free, open-source website template
            </a>
                <a href="https://docs.jawadiftikhar.com/docs/mehre.html">Documentation</a>
            . Contributor profiles, shopping guides and prices are illustrative; no emails are sent
            and no products are sold.
          </p>
          <p className="backpage__ownership">
            Original visual assets claimed by Jawad Iftikhar ·{' '}
            <Link to="/licensing">Licensing</Link>
          </p>
        </div>
      </div>
    </div>
  </footer>
)
