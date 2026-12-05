import Link from 'next/link'
import { siteMeta } from '@/config/site.config'

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-[#B8B5AE] py-14 px-4 mt-20">
      <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-3 text-xs leading-relaxed">
        <div>
          <p className="font-display text-paper text-lg mb-2">{siteMeta.name}</p>
          <p>
            A free rate calculator and a set of pricing guides for independent professionals. Rate
            figures are estimates anchored to published pay data, not guarantees.
          </p>
        </div>
        <div>
          <p className="text-paper font-medium mb-2">Explore</p>
          <ul className="space-y-1">
            <li><Link className="hover:text-paper" href="/">Calculator</Link></li>
            <li><Link className="hover:text-paper" href="/guides/how-to-calculate-freelance-rate">Pricing guides</Link></li>
            <li><Link className="hover:text-paper" href="/industry-rates/web-development">Industry rates</Link></li>
            <li><Link className="hover:text-paper" href="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-paper font-medium mb-2">The site</p>
          <ul className="space-y-1">
            <li><Link className="hover:text-paper" href="/about">About</Link></li>
            <li><Link className="hover:text-paper" href="/methodology">Methodology and sources</Link></li>
            <li><Link className="hover:text-paper" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-paper" href="/privacy">Privacy policy</Link></li>
            <li><Link className="hover:text-paper" href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <p className="max-w-5xl mx-auto mt-8 text-xs">
        © {new Date().getFullYear()} freelancepricecalculator.com. Content last reviewed {siteMeta.lastUpdatedLabel}.
        Nothing on this site is tax, legal or financial advice.
      </p>
    </footer>
  )
}
