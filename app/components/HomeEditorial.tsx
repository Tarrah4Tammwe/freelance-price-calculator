import Link from 'next/link'
import { Sections, type Section } from './Content'
import { guideList, industryList, siteMeta } from '@/config/site.config'

const sections: Section[] = [
  {
    heading: 'How the rate is worked out',
    blocks: [
      { type: 'p', text: 'The calculator starts from the income you want and works backwards. It adds your take-home goal to your business and personal costs, grosses the total up for tax, and divides by the hours you can realistically bill. A 30% buffer is added to give a recommended rate that survives unpaid revisions, late invoices and quiet months.' },
      { type: 'worked', caption: 'Using the default inputs: a $3,000 monthly take-home goal, $300 of business costs, $1,500 of personal costs, 25% tax and 30 billable hours a week for 46 weeks.', inputs: {} },
      { type: 'p', text: 'Every step and assumption is set out on the methodology page, so you can check the result by hand.' },
    ],
  },
  {
    heading: 'Why a freelance rate has to be higher than a salary rate',
    blocks: [
      { type: 'p', text: 'An employee is paid for about 2,080 hours a year, and the employer covers holidays, equipment, software and the time spent on admin. A freelancer can usually bill closer to 1,380 hours, and pays for all of those things personally. Spreading the same annual income across about a third fewer hours already makes the hourly figure roughly 1.5 times higher, before tax, costs or profit.' },
      { type: 'p', text: 'This is the most common reason freelancers undercharge: they divide a former salary by 2,080 and quote the result. Our industry rate pages show the same comparison using published pay data for web developers, designers, writers, virtual assistants and marketers.' },
    ],
  },
  {
    heading: 'Mistakes to avoid when setting your rate',
    blocks: [
      {
        type: 'ul',
        items: [
          'Counting every working hour as billable, when finding clients, invoicing and learning are unpaid.',
          'Using a flat tax guess without checking it with an accountant for your own situation.',
          'Entering the same living costs in both the take-home goal and the personal expenses fields, which pushes the rate higher than you need.',
          'Forgetting platform fees when selling through a marketplace.',
          'Treating the benchmark range as a target. The calculator gives you a floor, and the market tells you how far above it you can go.',
        ],
      },
    ],
  },
]

export default function HomeEditorial() {
  return (
    <section className="max-w-5xl mx-auto px-4 md:px-8 pb-8">
      <div className="max-w-2xl">
        <Sections sections={sections} />
        <p className="text-xs text-muted mt-8">
          Content reviewed {siteMeta.lastUpdatedLabel}. Figures are estimates for planning and are not tax, legal or financial advice.{' '}
          <Link href="/methodology" className="underline">Read the methodology</Link>.
        </p>
      </div>
    </section>
  )
}
