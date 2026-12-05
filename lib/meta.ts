import type { Metadata } from 'next'
import { seoConfig } from '@/config/seo.config'

// Per-page metadata with its own canonical URL. The root layout deliberately sets no
// canonical, so a page that forgets this helper is not mistaken for a copy of the homepage.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${seoConfig.siteUrl}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, siteName: seoConfig.siteName },
    twitter: { card: 'summary_large_image', title, description },
  }
}
