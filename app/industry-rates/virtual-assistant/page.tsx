import IndustryPage from '@/app/components/IndustryPage'
import { industries } from '@/lib/industry-data'
import { pageMeta } from '@/lib/meta'

const slug = 'virtual-assistant'
export const metadata = pageMeta(`/industry-rates/${slug}`, industries[slug].metaTitle, industries[slug].metaDescription)

export default function Page() {
  return <IndustryPage slug={slug} />
}
