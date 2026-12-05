import { Metadata } from 'next'
import { seoConfig } from '@/config/seo.config'
import { ArticleMeta } from '@/app/components/ArticleShell'
import { siteMeta } from '@/config/site.config'

export const metadata: Metadata = {
  title: 'Freelance Platform Fees Explained: What Upwork, Fiverr and Others Take',
  description: 'How freelance marketplace fees work, what Upwork and Fiverr currently charge sellers, and how to raise your rate so platform fees do not cut your take-home pay.',
  alternates: { canonical: `${seoConfig.siteUrl}/guides/freelance-platform-fees` }
}

export default function Page() {
  const platforms = [
    { name: 'Upwork', fee: '0–15% per contract', details: 'Upwork states that the freelancer service fee ranges from 0% to 15% per contract, is shown on the proposal or offer, and is fixed once the contract starts. Older guides quote a sliding 20%, 10% and 5% scale, which Upwork replaced in 2023. Connects (paid proposals) and withdrawal charges are separate.' },
    { name: 'Fiverr', fee: '20%', details: 'A flat 20% of seller earnings, including tips, with no volume tiers. Buyers pay their own service fee on top of your price.' },
    { name: 'Direct (own site or invoice)', fee: '0% platform fee', details: 'No marketplace commission. Card processors and payment services still charge a percentage plus a fixed fee per transaction, so check your provider’s rates.' },
  ]

  return (
    <article className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <h1 className="font-display text-4xl md:text-5xl mb-3 text-balance">Freelance Platform Fees: Know Your Real Take-Home</h1>
      <p className="text-muted mb-10 text-lg">Compare Upwork, Fiverr, Freelancer, and other platforms. See how much they take and how it affects your profit.</p>
      <ArticleMeta />
      
      <div className="space-y-8">
        <section>
          <h2 className="font-display text-2xl mb-6">What the two largest marketplaces charge sellers</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 font-medium">Platform</th>
                  <th className="text-left py-3 px-2 font-medium">Commission</th>
                  <th className="text-left py-3 px-2 font-medium">Details</th>
                </tr>
              </thead>
              <tbody>
                {platforms.map((p) => (
                  <tr key={p.name} className="border-b border-border">
                    <td className="py-3 px-2 font-medium">{p.name}</td>
                    <td className="py-3 px-2 font-mono text-accent">{p.fee}</td>
                    <td className="py-3 px-2 text-muted text-xs">{p.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted mt-4">Other marketplaces, including Freelancer.com, PeoplePerHour, Toptal and design contest sites, use different fee models and change them from time to time. Read the platform’s current fee page before you price, and recheck it at least once a year. This table was last reviewed on {siteMeta.lastUpdatedLabel}.</p>
        </section>

        <section className="bg-paper border border-border rounded-sm p-6">
          <h2 className="font-display text-2xl mb-4">Real Take-Home Example</h2>
          <p className="mb-4">You charge $100/hour and work 40 hours on a project ($4,000 total).</p>
          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between">
              <span>Gross earnings:</span>
              <strong>$4,000</strong>
            </div>
            <div className="flex justify-between text-muted">
              <span>Platform fee (10% assumed for this example):</span>
              <span>−$400</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Payment processor fee (2.9%):</span>
              <span>−$116</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Taxes (25% of the amount after fees):</span>
              <span>−$871</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span>Your take-home:</span>
              <strong>$2,613</strong>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-6">Hidden Costs to Watch</h2>
          <div className="space-y-4">
            <div className="border border-border rounded-sm p-4">
              <h3 className="font-medium mb-2">Payment Processing Fees</h3>
              <p className="text-sm text-muted">Card and payment services typically charge a percentage plus a fixed fee per transaction. Check the rate that applies to your payment method and country, since it varies.</p>
            </div>
            <div className="border border-border rounded-sm p-4">
              <h3 className="font-medium mb-2">Withdrawal Fees</h3>
              <p className="text-sm text-muted">Some platforms and payment services charge each time you withdraw earnings. Batching withdrawals into fewer transfers can reduce the total.</p>
            </div>
            <div className="border border-border rounded-sm p-4">
              <h3 className="font-medium mb-2">Featured Listings & Promoted Jobs</h3>
              <p className="text-sm text-muted">Some platforms charge for proposals or for promotion. Upwork, for example, sells Connects, which are used to submit proposals. These costs are optional or variable, but in competitive categories they can become a regular expense, so include them in your business costs.</p>
            </div>
            <div className="border border-border rounded-sm p-4">
              <h3 className="font-medium mb-2">Currency Exchange Rates</h3>
              <p className="text-sm text-muted">Being paid in a different currency can add conversion charges. Compare the effective exchange rate and fees of the payment methods available to you.</p>
            </div>
          </div>
        </section>

        <section className="bg-paper border border-border rounded-sm p-6">
          <h2 className="font-display text-2xl mb-4">How to Account for Platform Fees</h2>
          <p className="mb-4">When pricing your work, always factor in the platform's cut:</p>
          <p className="font-mono text-sm bg-white p-3 rounded mb-4"><strong>Desired take-home ÷ (1 − platform fee %) = Price to charge</strong></p>
          <div className="text-sm space-y-2">
            <p><em>Example: You want $100/hour after fees.</em></p>
            <p><em>On a platform that takes 10%: $100 ÷ 0.90 = charge $111.11/hour</em></p>
            <p><em>On a platform that takes 20% (Fiverr’s seller fee): $100 ÷ 0.80 = charge $125/hour</em></p>
          </div>
        </section>

        <section className="bg-paper border border-border rounded-sm p-6">
          <h2 className="font-display text-2xl mb-4">Calculate Your Real Income</h2>
          <p className="mb-4">Our freelance calculator automatically factors in platform fees, payment processing, and taxes so you know exactly how much you'll actually earn.</p>
          <a href="/" className="inline-block text-accent font-medium hover:underline">See your real take-home →</a>
        </section>
      </div>
    </article>
  )
}
