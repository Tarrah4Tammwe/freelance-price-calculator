'use client'

import { useState } from 'react'

// The address is never rendered into the HTML. It is only assembled in the browser after a
// click, which keeps it away from basic scrapers. Pass it in base64 from the server.
export default function ContactEmail({ encoded }: { encoded: string }) {
  const [email, setEmail] = useState('')
  if (!encoded) return <p>Our contact address is being set up. Please check back shortly.</p>
  if (!email) {
    return (
      <button
        type="button"
        onClick={() => setEmail(atob(encoded))}
        className="bg-ink text-paper px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
      >
        Show email address
      </button>
    )
  }
  return <a className="text-accent underline" href={`mailto:${email}`}>{email}</a>
}
