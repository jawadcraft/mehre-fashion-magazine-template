import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Check, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, 'Please share your name.'),
  email: z.string().min(1, 'Please enter your email address.').email('Enter a valid email.'),
  subject: z.string().min(1, 'Please choose a subject.'),
  message: z.string().min(20, 'Please write at least 20 characters so we can help properly.'),
})

type FormValues = z.infer<typeof schema>

const subjects = [
  'Editorial enquiry',
  'Licensing and image use',
  'Advertising and partnerships',
  'Press',
  'Corrections',
  'General feedback',
]

export const ContactForm = () => {
  const [sent, setSent] = useState<FormValues | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onSubmit',
  })

  if (sent) {
    return (
      <motion.div
        className="form-success"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        role="status"
      >
        <span className="form-success__icon" aria-hidden="true">
          <Check size={24} strokeWidth={1.4} />
        </span>
        <p className="eyebrow">Message received</p>
        <h3>Thank you, {sent.name.split(' ')[0]}.</h3>
        <p>
          Your note about “{sent.subject}” has been recorded in this browser. This is a front-end
          demonstration; no message has been sent to a real inbox.
        </p>
        <button
          type="button"
          className="button button--outline"
          onClick={() => {
            setSent(null)
            reset()
          }}
        >
          Send another note
        </button>
      </motion.div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(setSent)} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? 'true' : 'false'}
            {...register('name')}
          />
          {errors.name && <p className="form-error" role="alert">{errors.name.message}</p>}
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            {...register('email')}
          />
          {errors.email && <p className="form-error" role="alert">{errors.email.message}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-subject">Subject</label>
        <select
          id="contact-subject"
          aria-invalid={errors.subject ? 'true' : 'false'}
          defaultValue=""
          {...register('subject')}
        >
          <option value="" disabled>
            Choose a subject
          </option>
          {subjects.map((subject) => (
            <option value={subject} key={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errors.subject && <p className="form-error" role="alert">{errors.subject.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Tell us a little about your enquiry…"
          aria-invalid={errors.message ? 'true' : 'false'}
          {...register('message')}
        />
        {errors.message && <p className="form-error" role="alert">{errors.message.message}</p>}
      </div>
      <div className="contact-form__footer">
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          Send your note
        </button>
        <p>
          <Mail size={13} strokeWidth={1.4} aria-hidden="true" /> Prefer email? Write to{' '}
          <a href="mailto:letters@mehre.example">letters@mehre.example</a>
        </p>
      </div>
      <div className="contact-form__meta">
        <span>
          <MapPin size={13} strokeWidth={1.4} aria-hidden="true" /> MEHRÉ editorial desk, Gulberg
          III, Lahore
        </span>
        <span>We read every note. Replies may take a few days.</span>
      </div>
    </form>
  )
}
