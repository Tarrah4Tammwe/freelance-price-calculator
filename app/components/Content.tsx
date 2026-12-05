import { calculate, CURRENCY_SYMBOLS, type CalculatorInputs } from '@/config/calculator.config'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'formula'; text: string }
  | { type: 'callout'; title?: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  // Runs the calculator's own calculate() so worked examples always match the tool.
  | { type: 'worked'; caption: string; inputs: Partial<CalculatorInputs>; extras?: { label: string; hours: number; mult?: number }[] }

export interface Section {
  heading: string
  blocks: Block[]
}

const BASE_INPUTS: CalculatorInputs = {
  desiredMonthlyIncome: 3000,
  currency: 'USD',
  monthlyBusinessExpenses: 300,
  monthlyPersonalExpenses: 1500,
  hoursPerWeek: 30,
  weeksPerYear: 46,
  taxRate: 25,
  platform: 'independent',
  industry: 'design',
}

function fmt(n: number, sym: string) {
  return `${sym}${n.toLocaleString('en-US')}`
}

function Worked({ caption, inputs, extras }: { caption: string; inputs: Partial<CalculatorInputs>; extras?: { label: string; hours: number; mult?: number }[] }) {
  const merged: CalculatorInputs = { ...BASE_INPUTS, ...inputs }
  const r = calculate(merged)
  const s = CURRENCY_SYMBOLS[merged.currency]
  const rows: [string, string][] = [
    ['Monthly take-home goal', fmt(merged.desiredMonthlyIncome, s)],
    ['Monthly business expenses', fmt(merged.monthlyBusinessExpenses, s)],
    ['Monthly personal expenses', fmt(merged.monthlyPersonalExpenses, s)],
    ['Billable hours (per week × weeks)', `${merged.hoursPerWeek} × ${merged.weeksPerYear} = ${r.totalBillableHours.toLocaleString('en-US')}`],
    ['Tax rate assumed', `${merged.taxRate}%`],
    ['Gross income needed per year', fmt(r.annualGrossNeeded, s)],
    ['Minimum hourly rate (break-even)', `${fmt(r.minimumHourlyRate, s)}/hr`],
    ['Recommended hourly rate (+30% buffer)', `${fmt(r.recommendedHourlyRate, s)}/hr`],
    ['Day rate (8 hours)', fmt(r.dayRate, s)],
  ]
  for (const e of extras ?? []) {
    const total = Math.ceil(e.hours * r.recommendedHourlyRate * (e.mult ?? 1))
    rows.push([`${e.label}: ${e.hours} h × ${fmt(r.recommendedHourlyRate, s)}${e.mult ? ` × ${e.mult}` : ''}`, fmt(total, s)])
  }
  return (
    <div className="border border-border rounded-xl bg-card my-6 overflow-hidden shadow-sm">
      <p className="font-mono text-xs uppercase tracking-wider text-muted px-4 pt-4">Worked example</p>
      <p className="px-4 pb-3 pt-1 text-sm text-ink">{caption}</p>
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-t border-border">
              <td className="px-4 py-2 text-muted">{k}</td>
              <td className="px-4 py-2 text-right font-medium text-ink">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-4 py-3 text-xs text-muted border-t border-border">
        Calculated with this site&apos;s own calculator formula. Change the inputs on the{' '}
        <a href="/" className="text-accent hover:underline">calculator</a> to see your own numbers.
      </p>
    </div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p className="mt-4 leading-relaxed">{block.text}</p>
    case 'h3':
      return <h3 className="font-display text-xl mt-6">{block.text}</h3>
    case 'ul':
      return (
        <ul className="list-disc pl-6 mt-4 space-y-2 leading-relaxed">
          {block.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      )
    case 'ol':
      return (
        <ol className="list-decimal pl-6 mt-4 space-y-2 leading-relaxed">
          {block.items.map((i) => <li key={i}>{i}</li>)}
        </ol>
      )
    case 'formula':
      return <p className="font-mono text-sm bg-card border border-border rounded-lg p-3 mt-4 overflow-x-auto">{block.text}</p>
    case 'callout':
      return (
        <div className="border-l-4 border-accent bg-card p-4 mt-6 rounded-r-xl shadow-sm">
          {block.title && <p className="font-medium mb-1">{block.title}</p>}
          <p className="text-sm leading-relaxed">{block.text}</p>
        </div>
      )
    case 'table':
      return (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm border border-border bg-card rounded-xl overflow-hidden">
            {block.caption && <caption className="text-left text-xs text-muted pb-2">{block.caption}</caption>}
            <thead>
              <tr className="bg-paper">
                {block.head.map((h) => (
                  <th key={h} className="text-left font-medium px-3 py-2 border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-border align-top">
                  {row.map((c, j) => <td key={j} className="px-3 py-2">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'worked':
      return <Worked caption={block.caption} inputs={block.inputs} extras={block.extras} />
  }
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="text-ink">
      {sections.map((s) => (
        <section key={s.heading} className="mt-12 pt-8 border-t border-border">
          <h2 className="font-display text-3xl md:text-4xl leading-tight">{s.heading}</h2>
          {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
        </section>
      ))}
    </div>
  )
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl md:text-3xl">Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="border border-border bg-card rounded-xl p-4">
            <h3 className="font-medium">{f.q}</h3>
            <p className="text-sm mt-2 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
