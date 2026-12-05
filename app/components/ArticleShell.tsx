import Link from 'next/link'
import { siteMeta, guideList, industryList } from '@/config/site.config'

interface ArticleShellProps {
  kicker?: string
  title: string
  intro: string
  byline?: boolean
  children: React.ReactNode
  related?: 'guides' | 'industries' | 'both' | 'none'
  currentSlug?: string
  jsonLd?: object[]
}

export function ArticleMeta() {
  return (
    <p className="text-xs text-muted mb-8 font-mono">
      By <Link href="/about" className="underline hover:text-ink">{siteMeta.byline}</Link>
      {' · '}Last updated {siteMeta.lastUpdatedLabel}
      {' · '}<Link href="/methodology" className="underline hover:text-ink">How we calculate and source</Link>
    </p>
  )
}

export default function ArticleShell({
  kicker,
  title,
  intro,
  byline = true,
  children,
  related = 'both',
  currentSlug,
  jsonLd = [],
}: ArticleShellProps) {
  return (
    <article className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16 text-[17px]">
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      {kicker && <p className="inline-block font-mono text-[11px] uppercase tracking-widest text-accent bg-accent/10 rounded-full px-3 py-1 mb-4">{kicker}</p>}
      <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance mb-5">{title}</h1>
      <p className="text-lg md:text-xl text-muted mb-5 leading-relaxed">{intro}</p>
      {byline && <ArticleMeta />}
      {children}

      <section className="bg-ink text-paper rounded-2xl p-8 mt-14 hero-bg">
        <h2 className="font-display text-3xl mb-2">Work out your own number</h2>
        <p className="text-sm leading-relaxed mb-5 text-[#C9C6BE]">
          The figures on this page are starting points. The calculator turns your own income goal, expenses, tax rate
          and billable hours into a rate you can defend.
        </p>
        <Link href="/" className="inline-block bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#B93507] transition-colors">
          Open the calculator
        </Link>
      </section>

      {related !== 'none' && (
        <nav aria-label="Related pages" className="mt-12 grid sm:grid-cols-2 gap-8 text-sm">
          {(related === 'guides' || related === 'both') && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted mb-3">Pricing guides</p>
              <ul className="space-y-2">
                {guideList.filter((g) => g.slug !== currentSlug).map((g) => (
                  <li key={g.slug}><Link className="hover:text-accent" href={`/guides/${g.slug}`}>{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
          {(related === 'industries' || related === 'both') && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted mb-3">Industry rate pages</p>
              <ul className="space-y-2">
                {industryList.filter((g) => g.slug !== currentSlug).map((g) => (
                  <li key={g.slug}><Link className="hover:text-accent" href={`/industry-rates/${g.slug}`}>{g.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      )}
    </article>
  )
}
