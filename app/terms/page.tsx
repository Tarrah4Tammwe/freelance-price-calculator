import ArticleShell from '@/app/components/ArticleShell'
import { Sections, type Section } from '@/app/components/Content'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta(
  '/terms',
  'Terms of Use',
  'Terms for using the Freelance Price Calculator, its guides and the optional Excel pack, including limits on advice and accuracy.'
)

const sections: Section[] = [
  {
    heading: 'Using the site',
    blocks: [{ type: 'p', text: 'By using this site you agree to these terms. The calculator and guides are provided free of charge for general planning and information.' }],
  },
  {
    heading: 'No financial, tax or legal advice',
    blocks: [{ type: 'p', text: 'The calculator, guides and rate pages give estimates and general information. They are not financial, tax or legal advice and do not take account of your personal circumstances. Speak to a qualified professional before you make decisions about tax, contracts or pricing that matter to you.' }],
  },
  {
    heading: 'Accuracy',
    blocks: [{ type: 'p', text: 'Results depend on the information you enter. Rate ranges, benchmark figures and platform fees are estimates that change over time, and we cannot guarantee that they are accurate or suitable for your situation. We aim to correct errors when we are told about them.' }],
  },
  {
    heading: 'Excel pack',
    blocks: [
      { type: 'p', text: 'The Excel pack is a digital file personalised with the figures you entered, delivered immediately after payment. Because it is generated for you at the point of purchase, it is generally not refundable, but if the file does not work or the payment was made in error, contact us and we will look into it. This does not affect any rights you have under the consumer laws that apply to you.' },
    ],
  },
  {
    heading: 'Third-party links and advertising',
    blocks: [{ type: 'p', text: 'The site shows third-party advertising and may link to other websites. We do not control those sites or advertisements and are not responsible for their content. Any link that earns us a commission will be labelled as such.' }],
  },
  {
    heading: 'Intellectual property',
    blocks: [{ type: 'p', text: 'The text and design of this site belong to its publisher. You may quote short extracts with a link back to the page. You may not republish the guides or copy the calculator’s code or content without permission.' }],
  },
  {
    heading: 'Limitation of liability',
    blocks: [{ type: 'p', text: 'To the extent the law allows, we are not liable for losses arising from reliance on the calculator or the content of this site. Nothing in these terms limits liability that cannot be limited by law.' }],
  },
]

export default function Page() {
  return (
    <ArticleShell kicker="Legal" title="Terms of Use" intro="The rules for using this site, the calculator and the optional Excel pack." related="none">
      <Sections sections={sections} />
    </ArticleShell>
  )
}
