import { lazy, Suspense } from 'react'

const LazyNewsletterForm = lazy(() =>
  import('./NewsletterForm').then((module) => ({ default: module.NewsletterForm })),
)

type NewsletterFormProps = {
  variant?: 'inline' | 'panel' | 'footer'
  source?: string
  buttonLabel?: string
}

/**
 * The newsletter form pulls in validation libraries. Deferring it keeps the
 * initial article-reading experience light while the form loads below the fold.
 */
export const NewsletterForm = (props: NewsletterFormProps) => (
  <Suspense
    fallback={
      <div className="newsletter-form newsletter-form--loading" aria-hidden="true">
        <span className="newsletter-form__label">Email address</span>
        <div className="newsletter-form__row">
          <span className="newsletter-form__placeholder">you@example.com</span>
          <span className="newsletter-form__submit">Subscribe</span>
        </div>
        <p className="newsletter-form__note">Loading the sign-up form…</p>
      </div>
    }
  >
    <LazyNewsletterForm {...props} />
  </Suspense>
)
