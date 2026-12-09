import { useState, type FormEvent } from 'react'
import { SUPPORT_EMAIL, SUPPORT_ENDPOINT } from '../lib/links'

type Status = 'idle' | 'sending' | 'sent' | 'limit' | 'error'

/**
 * Account deletion for Beetles (Google Play and App Store requirement): how to delete in the app, a request form
 * for people who can't use the app, and what is deleted or kept. Requests go to the same endpoint as Support,
 * with the topic "Delete my account".
 */
export function DeleteAccountContent() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email') ?? '').trim()
    const name = String(data.get('name') ?? '').trim()
    const reason = String(data.get('reason') ?? '').trim()
    const payload = {
      name,
      email,
      topic: 'Delete my account',
      message: `Please delete the Beetles account that uses ${email}.${reason ? `\n\nReason: ${reason}` : ''}`,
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
        You can delete your Beetles account at any time. Deleting it removes your profile and everything you shared,
        and it can’t be undone.
      </p>

      <h2>Delete your account in the app</h2>
      <ol>
        <li>Open Beetles and sign in.</li>
        <li>
          Tap <strong>Profile</strong> (the last tab), then <strong>My account</strong>.
        </li>
        <li>
          Tap <strong>Delete account</strong>, then <strong>Delete my account</strong>, and confirm with{' '}
          <strong>Delete account</strong>.
        </li>
      </ol>
      <p>Your account is deleted right away.</p>

      <h2>Ask us to delete it</h2>
      <p>
        If you can’t open the app or sign in, send us this form. Use the email address you sign in to Beetles with
        (for Google sign-in, your Google email). We delete the account within 7 days and email you when it’s done.
      </p>
      {status === 'sent' ? (
        <div className="support-form" role="status">
          <p className="support-form__note">
            <strong>We have received your request.</strong> We will delete the account and confirm by email within 7
            days. If it isn’t yours, we may ask you to confirm first.
          </p>
        </div>
      ) : (
        <form className="support-form" onSubmit={handleSubmit}>
          <label className="support-form__field">
            <span>Email you sign in to Beetles with</span>
            <input name="email" type="email" autoComplete="email" maxLength={200} required />
          </label>
          <label className="support-form__field">
            <span>Your name on Beetles</span>
            <input name="name" type="text" autoComplete="name" maxLength={100} required />
          </label>
          <label className="support-form__field">
            <span>Anything you’d like to tell us (optional)</span>
            <textarea name="reason" rows={4} maxLength={2000} />
          </label>
          {/* Honeypot: hidden from people, bots fill it in. */}
          <label className="support-form__trap" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <button type="submit" className="btn btn-sm btn-ink support-form__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request account deletion'}
          </button>
          {status === 'limit' && (
            <p className="support-form__note" role="alert">
              You have sent several requests today. Please email us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject “Delete my account”.
            </p>
          )}
          {status === 'error' && (
            <p className="support-form__note" role="alert">
              Something went wrong and your request was not sent. Please try again, or email us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject “Delete my account”.
            </p>
          )}
        </form>
      )}
      <p>
        You can also email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject “Delete my
        account” from the email address on your account.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your profile: name, age, gender, photos, about, interests and basics</li>
        <li>Your approximate location</li>
        <li>Your matches, chats and the messages, photos and voice notes in them</li>
        <li>Your likes, passes, favorites and blocks</li>
        <li>Your posts, stories, answers, votes and plans</li>
        <li>Your sign-in details and notification settings</li>
      </ul>

      <h2>What is kept</h2>
      <ul>
        <li>
          Safety reports other members made about you may be kept as long as needed to keep the community safe and
          to meet legal obligations, as described in our <a href="/privacy">Privacy Policy</a>.
        </li>
        <li>
          Purchase records are kept by Apple or Google, and by our payment provider, as long as the law requires.
        </li>
      </ul>

      <h2>Your subscription</h2>
      <p>
        Deleting your account does not cancel Beetles Premium. Cancel it first in your store settings: on Android, open
        Google Play, tap your profile picture, then <strong>Payments &amp; subscriptions</strong> and{' '}
        <strong>Subscriptions</strong>; on iPhone, open Settings, tap your name, then <strong>Subscriptions</strong>.
      </p>
    </>
  )
}
