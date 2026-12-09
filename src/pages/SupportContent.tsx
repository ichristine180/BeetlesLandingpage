import { useState, type FormEvent } from 'react'
import { SUPPORT_EMAIL, SUPPORT_ENDPOINT } from '../lib/links'

const topics = [
  'General question',
  'Account or login',
  'Billing or subscription',
  'Report a user or safety concern',
  'Bug report',
  'Delete my account',
  'Other',
]

type Status = 'idle' | 'sending' | 'sent' | 'limit' | 'error'

export function SupportContent() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      topic: String(data.get('topic') ?? ''),
      message: String(data.get('message') ?? '').trim(),
      website: String(data.get('website') ?? ''),
    }

    setStatus('sending')
    try {
      const res = await fetch(SUPPORT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.status === 429) {
        setStatus('limit')
        return
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <p>
        Need help with Beetles? We are happy to help with questions about your account, subscriptions, safety, or
        anything else about the app. We get back to you within 24 hours.
      </p>

      <h2>Contact us</h2>
      <p>
        Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <h2>Send us a message</h2>
      {status === 'sent' ? (
        <div className="support-form" role="status">
          <p className="support-form__note">
            <strong>Thanks, we have received your message.</strong> We will get back to you within 24 hours at the
            email address you gave us.
          </p>
          <button type="button" className="btn btn-sm btn-ghost support-form__submit" onClick={() => setStatus('idle')}>
            Send another message
          </button>
        </div>
      ) : (
        <form className="support-form" onSubmit={handleSubmit}>
          <label className="support-form__field">
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" maxLength={100} required />
          </label>
          <label className="support-form__field">
            <span>Your email</span>
            <input name="email" type="email" autoComplete="email" maxLength={200} required />
          </label>
          <label className="support-form__field">
            <span>Topic</span>
            <select name="topic" defaultValue={topics[0]}>
              {topics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <label className="support-form__field">
            <span>Message</span>
            <textarea name="message" rows={6} maxLength={5000} required />
          </label>
          {/* Honeypot: hidden from people, bots fill it in. */}
          <label className="support-form__trap" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <button type="submit" className="btn btn-sm btn-ink support-form__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'limit' && (
            <p className="support-form__note" role="alert">
              You have sent several messages today. Please email us directly at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          )}
          {status === 'error' && (
            <p className="support-form__note" role="alert">
              Something went wrong and your message was not sent. Please try again, or email us directly at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          )}
        </form>
      )}

      <h2>Frequently asked questions</h2>
      <h3>How do I delete my account?</h3>
      <p>
        In the app, go to Profile, then My account, then Delete account. If you cannot open the app, use the request
        form on our <a href="/delete-account">Delete your account</a> page.
      </p>
      <h3>How do I cancel my subscription?</h3>
      <p>
        Subscriptions are managed by Apple or Google. On iPhone, open Settings, tap your name, then Subscriptions,
        and select Beetles. On Android, open Google Play, tap your profile picture, then Payments &amp; subscriptions,
        then Subscriptions, and select Beetles.
      </p>
      <h3>How do I report someone?</h3>
      <p>
        Use the report option on the person’s profile or in your chat, or contact us here. Safety reports are reviewed
        as a priority.
      </p>
    </>
  )
}
