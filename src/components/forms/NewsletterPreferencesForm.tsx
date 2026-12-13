import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Trash2 } from 'lucide-react'
import { useLibraryStore, useUIStore } from '../../store/useLibraryStore'

const topicOptions = [
  'Fashion',
  'Beauty',
  'Culture',
  'Lifestyle',
  'Weddings',
  'Travel',
  'Wellness',
]

export const NewsletterPreferencesForm = () => {
  const subscriptions = useLibraryStore((state) => state.subscriptions)
  const updateSubscription = useLibraryStore((state) => state.updateSubscription)
  const removeSubscription = useLibraryStore((state) => state.removeSubscription)
  const showToast = useUIStore((state) => state.showToast)
  const [email, setEmail] = useState(subscriptions[0]?.email ?? '')
  const [saved, setSaved] = useState(false)

  const subscription = useMemo(
    () => subscriptions.find((item) => item.email.toLowerCase() === email.trim().toLowerCase()),
    [email, subscriptions],
  )
  const [topics, setTopics] = useState<string[]>(subscription?.topics ?? ['Fashion', 'Beauty'])
  const [digest, setDigest] = useState<'weekly' | 'fortnightly' | 'monthly'>(
    subscription?.digest ?? 'weekly',
  )

  const toggleTopic = (topic: string) => {
    setTopics((current) =>
      current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic],
    )
    setSaved(false)
  }

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault()
    if (!subscription) return
    updateSubscription(subscription.email, { topics, digest })
    setSaved(true)
    showToast('Newsletter preferences saved in this browser.')
  }

  if (subscriptions.length === 0) {
    return (
      <div className="preferences-empty">
        <p className="eyebrow">No subscription on this device</p>
        <h3>Join the list first.</h3>
        <p>
          Newsletter sign-up is simulated locally. Once you join, your email and preferences are
          stored in this browser so you can edit them here.
        </p>
        <Link className="button button--primary" to="/newsletter">
          Go to the newsletter
        </Link>
      </div>
    )
  }

  return (
    <form className="preferences-form" onSubmit={handleSave}>
      <div className="field">
        <label htmlFor="pref-email">Email on the list</label>
        <select
          id="pref-email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            const next = subscriptions.find(
              (item) => item.email.toLowerCase() === event.target.value.toLowerCase(),
            )
            if (next) {
              setTopics(next.topics)
              setDigest(next.digest)
            }
            setSaved(false)
          }}
        >
          {subscriptions.map((item) => (
            <option key={item.email} value={item.email}>
              {item.email}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="pref-group">
        <legend>What would you like to receive?</legend>
        <div className="pref-topics">
          {topicOptions.map((topic) => (
            <label key={topic} className="check-option">
              <input
                type="checkbox"
                checked={topics.includes(topic)}
                onChange={() => toggleTopic(topic)}
              />
              <span>{topic}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="pref-group">
        <legend>How often?</legend>
        <div className="pref-digest">
          {[
            { value: 'weekly', label: 'Weekly', note: 'The full edit, every Friday.' },
            { value: 'fortnightly', label: 'Fortnightly', note: 'A slower rhythm, every other week.' },
            { value: 'monthly', label: 'Monthly', note: 'The best of the month in one letter.' },
          ].map((option) => (
            <label key={option.value} className={`radio-card${digest === option.value ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="digest"
                value={option.value}
                checked={digest === option.value}
                onChange={() => {
                  setDigest(option.value as typeof digest)
                  setSaved(false)
                }}
              />
              <span className="radio-card__title">{option.label}</span>
              <span className="radio-card__note">{option.note}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="preferences-form__actions">
        <button type="submit" className="button button--primary">
          {saved ? (
            <>
              <Check size={15} strokeWidth={1.8} /> Saved
            </>
          ) : (
            'Save preferences'
          )}
        </button>
        <button
          type="button"
          className="button button--ghost"
          onClick={() => {
            if (!subscription) return
            removeSubscription(subscription.email)
            setSaved(false)
            showToast('Subscription removed from this browser.')
          }}
        >
          <Trash2 size={14} strokeWidth={1.5} /> Remove from this demo
        </button>
      </div>
      <p className="preferences-form__note">
        These choices are stored only in this browser using localStorage. Nothing is sent to a
        server.
      </p>
    </form>
  )
}
