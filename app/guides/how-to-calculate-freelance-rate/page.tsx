import GuidePage from '@/app/components/GuidePage'
import { guides } from '@/lib/guide-data'
import { pageMeta } from '@/lib/meta'

const slug = 'how-to-calculate-freelance-rate'
export const metadata = pageMeta(`/guides/${slug}`, guides[slug].metaTitle, guides[slug].metaDescription)

export default function Page() {
  return <GuidePage slug={slug} />
}
