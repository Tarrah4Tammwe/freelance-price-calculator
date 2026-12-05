import ArticleShell from './ArticleShell'
import { Sections, FaqList, faqJsonLd, type Block } from './Content'
import { industries } from '@/lib/industry-data'
import { siteMeta } from '@/config/site.config'
import { seoConfig } from '@/config/seo.config'

export default function IndustryPage({ slug }: { slug: string }) {
  const d = industries[slug]
  const url = `${seoConfig.siteUrl}/industry-rates/${slug}`

  const intro: Block[] = []
  const dataSections = [
    {
      heading: 'What the pay data says',
      blocks: [
        {
          type: 'p',
          text: `${d.bls.occupation}: median pay of ${d.bls.annual} (${d.bls.hourly}), based on May 2025 data from the US Bureau of Labor Statistics. ${d.bls.note}`,
        },
        {
          type: 'callout',
          title: 'The freelance equivalent',
          text: `The same annual amount spread over a freelancer’s typical 1,380 billable hours is ${d.bls.parity}. That is the starting point before business costs, tax and profit, and it is why a freelance rate has to sit well above an employee’s hourly equivalent.`,
        },
      ] as Block[],
    },
    {
      heading: 'Indicative freelance rates',
      blocks: [
        { type: 'table', head: d.rateTable.head, rows: d.rateTable.rows } as Block,
        { type: 'p', text: d.rateNote } as Block,
      ],
    },
    {
      heading: 'A worked example',
      blocks: [{ type: 'worked', caption: d.worked.caption, inputs: d.worked.inputs } as Block],
    },
  ]

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: d.h1,
    description: d.metaDescription,
    dateModified: siteMeta.lastUpdated,
    author: { '@type': 'Organization', name: siteMeta.byline, url: `${seoConfig.siteUrl}/about` },
    publisher: { '@type': 'Organization', name: siteMeta.name },
    mainEntityOfPage: url,
  }

  return (
    <ArticleShell
      kicker="Industry rates"
      title={d.h1}
      intro={d.intro}
      related="both"
      currentSlug={slug}
      jsonLd={[article, faqJsonLd(d.faqs)]}
    >
      <Sections sections={[...dataSections, ...d.sections]} />
      <FaqList faqs={d.faqs} />
      <p className="text-xs text-muted mt-10 leading-relaxed">
        Source for pay data: <a className="underline" href={d.bls.url} rel="noopener noreferrer" target="_blank">{siteMeta.dataSource}</a>.
        Freelance ranges are editorial estimates; see our <a className="underline" href="/methodology">methodology</a> for how they are produced and their limits.
      </p>
    </ArticleShell>
  )
}
