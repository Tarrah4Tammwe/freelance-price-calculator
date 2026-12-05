'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Calculator' },
  { href: '/guides/how-to-calculate-freelance-rate', label: 'Guides' },
  { href: '/industry-rates/web-development', label: 'Industry rates' },
  { href: '/faq', label: 'FAQ' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/about', label: 'About' },
]

// The homepage has its own hero header, so the global nav is hidden there.
export default function SiteHeader() {
  const pathname = usePathname()
  if (pathname === '/') return null
  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur border-b border-border">
      <nav aria-label="Main" className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <Link href="/" className="mr-auto flex items-center gap-2 font-semibold text-ink">
          <span className="inline-flex w-7 h-7 rounded-lg bg-ink text-paper items-center justify-center text-xs font-mono">$/h</span>
          Freelance Price Calculator
        </Link>
        <div className="flex gap-5 w-full sm:w-auto overflow-x-auto whitespace-nowrap -mx-1 px-1 pb-1 sm:pb-0">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`transition-colors hover:text-accent ${pathname.startsWith(l.href) && l.href !== '/' ? 'text-ink font-medium' : 'text-muted'}`}
          >
            {l.label}
          </Link>
        ))}
        </div>
      </nav>
    </header>
  )
}
