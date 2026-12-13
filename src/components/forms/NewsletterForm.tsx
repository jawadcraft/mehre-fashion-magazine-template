import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { useLibraryStore } from '../../store/useLibraryStore'

const schema = z.object({
  email: z
    .string()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
})

type FormValues = z.infer<typeof schema>

interface NewsletterFormProps {
  variant?: 'inline' | 'panel' | 'footer'
  source?: string
  buttonLabel?: string
}

export const NewsletterForm = ({
  variant = 'inline',
  source = 'website',
  buttonLabel = 'Join the list',
}: NewsletterFormProps) => {
  const subscribe = useLibraryStore((state) => state.subscribe)
  const [status, setStatus] = useState<'idle' | 'success' | 'duplicate'>('idle')
  const [email, setEmail] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onSubmit' })

  const onSubmit = (values: FormValues) => {
    const result = subscribe({
      email: values.email,
      topics: ['Fashion', 'Beauty', 'Culture', 'Lifestyle'],
      digest: 'weekly',
      joinedAt: new Date().toISOString(),
    })
    setEmail(values.email)
    setStatus(result)
    if (result === 'success') reset()
  }

  return (
    <div className={`newsletter-form newsletter-form--${variant}`}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="newsletter-form__label" htmlFor={`newsletter-email-${variant}-${source}`}>
          Email address
        </label>
        <div className="newsletter-form__row">
          <input
            id={`newsletter-email-${variant}-${source}`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? `newsletter-error-${variant}-${source}` : undefined}
            {...register('email')}
          />
          <button type="submit" className="newsletter-form__submit" disabled={isSubmitting}>
            <span>{buttonLabel}</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        {errors.email && (
          <p className="form-error" id={`newsletter-error-${variant}-${source}`} role="alert">
            {errors.email.message}
          </p>
        )}
      </form>

      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div
            key="success"
            className="newsletter-form__status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="status"
          >
            <span className="newsletter-form__check" aria-hidden="true">
              <Check size={15} strokeWidth={1.6} />
            </span>
            <p>
              You are on the list, {email.split('@')[0]}.{' '}
              <Link to="/newsletter/success">View your subscription</Link> or{' '}
              <Link to="/newsletter/preferences">edit your preferences</Link>.
            </p>
          </motion.div>
        )}
        {status === 'duplicate' && (
          <motion.div
            key="duplicate"
            className="newsletter-form__status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="status"
          >
            <span className="newsletter-form__check" aria-hidden="true">
              <Check size={15} strokeWidth={1.6} />
            </span>
            <p>
              {email} is already on the list. You can adjust your choices in{' '}
              <Link to="/newsletter/preferences">newsletter preferences</Link>.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="newsletter-form__note">
        Weekly letters, no noise. This is a front-end demo — no email is actually sent, and your
        address stays in this browser.
      </p>
    </div>
  )
}
