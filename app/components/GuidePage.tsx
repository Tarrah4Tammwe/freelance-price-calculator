import ArticleShell from './ArticleShell'
import { Sections, FaqList, faqJsonLd } from './Content'
import { guides } from '@/lib/guide-data'
import { siteMeta } from '@/config/site.config'
import { seoConfig } from '@/config/seo.config'

export default function GuidePage({ slug }: { slug: string }) {
  const g = guides[slug]
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.h1,
    description: g.metaDescription,
    dateModified: siteMeta.lastUpdated,
    author: { '@type': 'Organization', name: siteMeta.byline, url: `${seoConfig.siteUrl}/about` },
    publisher: { '@type': 'Organization', name: siteMeta.name },
    mainEntityOfPage: `${seoConfig.siteUrl}/guides/${slug}`,
  }
  return (
    <ArticleShell kicker="Guide" title={g.h1} intro={g.intro} related="both" currentSlug={slug} jsonLd={[article, faqJsonLd(g.faqs)]}>
      <Sections sections={g.sections} />
      <FaqList faqs={g.faqs} />
    </ArticleShell>
  )
}
