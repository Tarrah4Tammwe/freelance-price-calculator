import { MetadataRoute } from 'next'
import { seoConfig } from '@/config/seo.config'
import { siteMeta, guideList, industryList } from '@/config/site.config'

// lastModified uses the editorial review date, not the build time, so the sitemap does not
// claim every page changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteMeta.lastUpdated)
  const base = seoConfig.siteUrl

  const core = [
    { path: '', priority: 1 },
    { path: '/faq', priority: 0.7 },
    { path: '/about', priority: 0.5 },
    { path: '/methodology', priority: 0.6 },
    { path: '/contact', priority: 0.3 },
    { path: '/privacy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
  ]

  return [
    ...core.map((c) => ({ url: `${base}${c.path}`, lastModified, changeFrequency: 'monthly' as const, priority: c.priority })),
    ...guideList.map((g) => ({ url: `${base}/guides/${g.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...industryList.map((i) => ({ url: `${base}/industry-rates/${i.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
