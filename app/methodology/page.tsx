import ArticleShell from '@/app/components/ArticleShell'
import { Sections, FaqList, type Section } from '@/app/components/Content'
import { pageMeta } from '@/lib/meta'
import { siteMeta } from '@/config/site.config'

export const metadata = pageMeta(
  '/methodology',
  'Methodology and Sources: How the Freelance Rate Calculator Works',
  'The exact formula, default assumptions, data sources and known limits behind the freelance price calculator and the rate figures on this site.'
)

const sections: Section[] = [
  {
    heading: 'The core formula',
    blocks: [
      { type: 'p', text: 'The calculator works backwards from the income you want to the rate you need to charge. It uses five inputs: your monthly take-home goal, your monthly business costs, your monthly personal costs, your tax rate, and the hours you can realistically bill.' },
      { type: 'formula', text: 'Gross needed per year = ((take-home goal + business costs + personal costs) × 12) ÷ (1 − tax rate)' },
      { type: 'formula', text: 'Break-even hourly rate = gross needed ÷ billable hours' },
      { type: 'formula', text: 'Recommended hourly rate = break-even hourly rate × 1.3' },
      { type: 'p', text: 'Billable hours are your hours per week multiplied by the weeks you expect to work in a year. The defaults are 30 hours and 46 weeks, which gives 1,380 hours.' },
    ],
  },
  {
    heading: 'Why the defaults are what they are',
    blocks: [
      {
        type: 'ul',
        items: [
          '30 billable hours a week: freelancers rarely bill a full 40-hour week, because finding clients, scoping, invoicing and learning take unpaid time.',
          '46 working weeks: leaves about six weeks for holidays, illness and public holidays.',
          '25% tax: a placeholder. Real tax depends on your country, income, allowances and business structure, so you should replace it with your own figure.',
          '30% buffer: covers unpaid revisions, late payments, quiet months and the cost of raising prices slowly. It is a rule of thumb, not a measured value, and you can adjust the result as you see fit.',
        ],
      },
    ],
  },
  {
    heading: 'Platform fees',
    blocks: [
      { type: 'p', text: 'If you sell through a marketplace, the calculator raises your rate so that your take-home is unchanged after the platform’s cut. The percentages in the tool are approximations: some platforms use sliding scales or change their fees, so an averaged figure is used where the real fee varies. Check each platform’s current fee page before you rely on a number.' },
    ],
  },
  {
    heading: 'Industry benchmarks',
    blocks: [
      { type: 'p', text: 'The low, mid and high benchmarks in the calculator are editorial estimates of typical hourly rates in US dollars for each category. They are not survey results. For other currencies the tool multiplies the dollar figure by a fixed approximate exchange rate, which does not adjust for local purchasing power or for movement in exchange rates since the figures were set.' },
      { type: 'p', text: 'Treat the benchmark as a prompt to check your price against the market, not as a verdict on whether your rate is right.' },
    ],
  },
  {
    heading: 'Where the industry page figures come from',
    blocks: [
      { type: 'p', text: `Each industry rate page anchors to published employee pay data from the ${siteMeta.dataSource}, using the most recent figures available when each page was last reviewed (May 2025 pay data). We then convert employee pay to a freelance equivalent by spreading the same annual amount over 1,380 billable hours instead of about 2,080 paid hours. That conversion makes the freelance figure about 1.5 times the employee hourly figure before any costs, tax or profit.` },
      { type: 'p', text: 'The freelance rate ranges in each table are our own estimates, formed by comparing that anchor with the typical structure of freelance work in each field. They are not drawn from a survey of freelancers and should be read as starting points. Where the government data has no category that matches a specialism, the page says so and names the closest comparison.' },
    ],
  },
  {
    heading: 'What the numbers cannot do',
    blocks: [
      {
        type: 'ul',
        items: [
          'They cannot account for your local tax rules, social contributions, VAT or sales tax, pension saving or health cover.',
          'They cannot tell you what clients in your market will pay. The calculator gives you a floor; the market tells you how far above it you can go.',
          'They assume a steady billable workload. Real income varies from month to month.',
          'They are not financial, tax or legal advice. Speak to a qualified accountant about your own situation.',
        ],
      },
    ],
  },
  {
    heading: 'How we keep the content current',
    blocks: [
      { type: 'p', text: `Pages show the date they were last reviewed. We review pay data when the Bureau of Labor Statistics publishes new figures, and we revise guides when platform fees, tax guidance or common practice change. The current review date is ${siteMeta.lastUpdatedLabel}.` },
      { type: 'p', text: 'If you find an error, tell us through the contact page. Factual corrections are made on the page itself and the review date is updated.' },
    ],
  },
  {
    heading: 'How the site is funded',
    blocks: [
      { type: 'p', text: 'The calculator and guides are free to use. The site is funded by advertising and by an optional paid Excel pack that pre-fills a dashboard, tracker and invoice template with your results. Advertising and paid products do not change the figures or the advice in the guides.' },
    ],
  },
]

const faqs = [
  { q: 'Is the calculator free?', a: 'Yes. The calculator and all guides are free. The Excel pack is an optional $4.99 purchase.' },
  { q: 'Does the calculator store what I enter?', a: 'No. The calculation runs in your browser and your inputs are not saved by us. See the privacy policy for details on advertising cookies and payments.' },
]

export default function Page() {
  return (
    <ArticleShell
      kicker="Methodology"
      title="How the calculator works and where the numbers come from"
      intro="Every figure on this site comes from a formula you can check or a published source you can open. This page sets out the calculation, the assumptions behind the defaults and the limits of what the numbers can tell you."
      related="both"
    >
      <Sections sections={sections} />
      <FaqList faqs={faqs} />
    </ArticleShell>
  )
}
