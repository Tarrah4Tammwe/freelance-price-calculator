import ArticleShell from '@/app/components/ArticleShell'
import { pageMeta } from '@/lib/meta'
import { siteMeta } from '@/config/site.config'
import ContactEmail from '@/app/components/ContactEmail'

export const metadata = pageMeta(
  '/contact',
  'Contact Freelance Price Calculator',
  'How to reach us about corrections, questions on the calculator, Excel pack orders, or advertising and partnership enquiries.'
)

export default function Page() {
  const email = siteMeta.contactEmail
  return (
    <ArticleShell
      kicker="Contact"
      title="Contact us"
      intro="We read every message about errors in the calculator or guides, and about orders for the Excel pack."
      byline={false}
      related="none"
    >
      <div className="text-ink leading-relaxed space-y-4">
        <div><ContactEmail encoded={email ? Buffer.from(email).toString('base64') : ''} /></div>
        <h2 className="font-display text-2xl pt-4">What to write to us about</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>A factual error in a guide or an industry rate page, with the page address and what you think is wrong.</li>
          <li>A problem with the calculator, with the inputs you used and the result you saw.</li>
          <li>An order or download problem with the Excel pack. Please include the email address used at checkout.</li>
          <li>Privacy requests relating to this site.</li>
        </ul>
        <h2 className="font-display text-2xl pt-4">What we cannot help with</h2>
        <p>
          We cannot give individual tax, legal or financial advice, or tell you what to charge a specific client.
          The calculator and guides are there to help you reach your own figure.
        </p>
        <h2 className="font-display text-2xl pt-4">Response times</h2>
        <p>We aim to reply within a few working days.</p>
      </div>
    </ArticleShell>
  )
}
