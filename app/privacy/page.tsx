import ArticleShell from '@/app/components/ArticleShell'
import { Sections, type Section } from '@/app/components/Content'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta(
  '/privacy',
  'Privacy Policy',
  'What data the Freelance Price Calculator handles, how advertising cookies and payments work, and how to contact us about your data.'
)

const sections: Section[] = [
  {
    heading: 'In short',
    blocks: [
      { type: 'p', text: 'You can use the calculator and read the guides without creating an account. The calculation runs in your browser, and what you type into it is not sent to us unless you buy the optional Excel pack. The site shows advertising from Google AdSense, which uses cookies. This page explains each of these in more detail.' },
    ],
  },
  {
    heading: 'What you enter into the calculator',
    blocks: [
      { type: 'p', text: 'Your income goal, expenses, hours, tax rate, platform and industry are used in your browser to produce the results on screen. We do not store them and they are not sent to our servers when you simply use the calculator.' },
      { type: 'p', text: 'If you choose to buy the Excel pack, those same values (currency, income goal, business and personal expenses, hours, weeks, tax rate, platform and industry) are sent to our server and attached to your Stripe checkout session, so that the personalised file can be generated after payment. We do not ask for your name or address.' },
    ],
  },
  {
    heading: 'Payments',
    blocks: [
      { type: 'p', text: 'Payments for the Excel pack are handled by Stripe. You enter your card details on Stripe’s checkout page and we do not see or store them. Stripe processes your data under its own privacy policy, which you can read on the Stripe website.' },
    ],
  },
  {
    heading: 'Advertising and cookies',
    blocks: [
      { type: 'p', text: 'We use Google AdSense to display advertising. Google and its partners may use cookies and similar technologies to show ads based on your visits to this and other websites, and to measure how ads perform. We do not control these cookies.' },
      { type: 'ul', items: [
        'You can manage or turn off personalised advertising in your Google ad settings at adssettings.google.com.',
        'Google explains how it uses information from sites that use its services at policies.google.com/technologies/partner-sites.',
        'You can also opt out of many third-party advertising cookies at aboutads.info or youronlinechoices.eu.',
        'Your browser lets you block or delete cookies, although some features of third-party services may then not work.',
      ] },
      { type: 'p', text: 'We do not set our own cookies for tracking or login.' },
    ],
  },
  {
    heading: 'Fonts and hosting',
    blocks: [
      { type: 'p', text: 'The site loads fonts from Google Fonts, which means your browser requests them from Google’s servers. The site is hosted on Vercel, which, like most hosts, processes technical information such as your IP address and the pages requested in server logs for security and operation.' },
    ],
  },
  {
    heading: 'Messages you send us',
    blocks: [
      { type: 'p', text: 'If you contact us through the form, your name, email address and message are sent to our inbox by an email delivery service (Resend). We use them to reply and to deal with the issue you raise. We do not sell this information or use it for marketing.' },
    ],
  },
  {
    heading: 'Your rights',
    blocks: [
      { type: 'p', text: 'Depending on where you live, you may have rights to access, correct or delete personal data we hold about you, or to object to certain processing. Since we hold very little, the data most likely to exist is a message you have sent us or an order for the Excel pack. Contact us through the contact page and we will respond.' },
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      { type: 'p', text: 'If we change how the site handles data, we will update this page and its review date.' },
    ],
  },
]

export default function Page() {
  return (
    <ArticleShell kicker="Legal" title="Privacy Policy" intro="How this site handles data, advertising cookies and payments." related="none">
      <Sections sections={sections} />
    </ArticleShell>
  )
}
