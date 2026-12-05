'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    setStatus('sending')
    const f = new FormData(ev.currentTarget)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(f.entries())),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      setStatus('sent')
    } catch (e: any) {
      setError(e.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return <p className="bg-card border border-border rounded-xl p-5">Thank you. Your message has been sent, and we will reply by email.</p>
  }

  const field = 'w-full bg-white border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-ink'
  return (
    <form onSubmit={onSubmit} className="space-y-4 bg-card border border-border rounded-xl p-5 shadow-sm">
      <div>
        <label htmlFor="name" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Name</label>
        <input id="name" name="name" required maxLength={100} className={field} />
      </div>
      <div>
        <label htmlFor="email" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Your email</label>
        <input id="email" name="email" type="email" required maxLength={200} className={field} />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-medium text-muted uppercase tracking-wider mb-1.5">Message</label>
        <textarea id="message" name="message" required rows={6} maxLength={4000} className={field} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {status === 'error' && <p className="text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#B93507] transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
