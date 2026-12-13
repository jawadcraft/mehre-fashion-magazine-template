import { Mail, MapPin, Clock3 } from 'lucide-react'
import { usePageMeta, breadcrumbJsonLd } from '../../hooks/usePageMeta'
import { ContactForm } from '../../components/forms/ContactForm'
import { ArrowLink } from '../../components/shared/Links'
import { Motif } from '../../components/shared/Brand'

const departments = [
  { label: 'Editorial desk', email: 'editorial@mehre.example', note: 'Story ideas, feedback and corrections.' },
  { label: 'Pitches', email: 'pitch@mehre.example', note: 'Contributor pitches and commissions.' },
  { label: 'Licensing', email: 'licensing@mehre.example', note: 'Image, article and translation permissions.' },
  { label: 'Partnerships', email: 'partnerships@mehre.example', note: 'Advertising and commercial collaborations.' },
  { label: 'Press', email: 'press@mehre.example', note: 'Media enquiries and asset requests.' },
]

export const ContactPage = () => {
  usePageMeta({
    title: 'Contact MEHRÉ',
    description:
      'Get in touch with the MEHRÉ editorial desk, licensing, partnerships or press. The contact form on this demonstration is simulated locally.',
    path: '/contact',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  })

  return (
    <div className="contact-page">
      <header className="page-masthead container">
        <p className="eyebrow">Contact · MEHRÉ</p>
        <h1>
          Say <em>hello.</em>
        </h1>
        <div className="page-masthead__side">
          <p>
            Story tips, corrections, licensing questions or a note about something you read. We
            read every message, even when we are slow to reply.
          </p>
          <span className="page-masthead__folio">Lahore · Pakistan</span>
        </div>
      </header>

      <div className="container contact-layout">
        <div className="contact-form-wrap">
          <div className="contact-form-wrap__head">
            <p className="eyebrow">Send a note</p>
            <h2>
              What’s on your <em>mind?</em>
            </h2>
            <p>
              This form is simulated in the browser. Nothing is sent to a server. For a real
              enquiry, use the department email addresses on this page.
            </p>
          </div>
          <ContactForm />
        </div>

        <aside className="contact-aside">
          <div className="contact-aside__block">
            <Motif />
            <p className="eyebrow">The desk</p>
            <p className="contact-aside__address">
              MEHRÉ Editorial
              <br />
              Gulberg III
              <br />
              Lahore, Pakistan
            </p>
            <p className="contact-aside__line">
              <Clock3 size={14} strokeWidth={1.4} aria-hidden="true" /> Sunday–Thursday, 10:00–18:00
              PKT
            </p>
            <p className="contact-aside__line">
              <Mail size={14} strokeWidth={1.4} aria-hidden="true" />{' '}
              <a href="mailto:letters@mehre.example">letters@mehre.example</a>
            </p>
            <p className="contact-aside__line">
              <MapPin size={14} strokeWidth={1.4} aria-hidden="true" /> Visits by appointment only
            </p>
          </div>

          <div className="contact-aside__block contact-departments">
            <p className="eyebrow">Departments</p>
            <ul>
              {departments.map((department) => (
                <li key={department.label}>
                  <span>{department.label}</span>
                  <a href={`mailto:${department.email}`}>{department.email}</a>
                  <em>{department.note}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-aside__block contact-aside__note">
            <p className="eyebrow">Before you write</p>
            <p>
              For a correction, please include the article URL and the specific passage. For a
              pitch, read the <ArrowLink to="/write-for-us">guidelines</ArrowLink> first. For image
              use, see <ArrowLink to="/licensing">licensing</ArrowLink>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
