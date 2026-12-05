// Single source of truth for editorial metadata shown across the site.
// Update `lastUpdated` whenever page content or the rate data is reviewed.

export const siteMeta = {
  name: 'Freelance Price Calculator',
  // Shown in article bylines. Change to a named author once you decide to publish one.
  byline: 'Freelance Price Calculator',
  lastUpdated: '2026-12-05',
  lastUpdatedLabel: '5 December 2026',
  // Occupational pay data used as the anchor for the industry rate pages.
  dataSource: 'US Bureau of Labor Statistics, Occupational Outlook Handbook (May 2025 pay data)',
  // Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. The contact page shows it when present.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
}

// Hours assumption used throughout the editorial content. Matches the calculator defaults
// (30 billable hours a week for 46 weeks) and an employee's ~2,080 paid hours a year.
export const BILLABLE_HOURS = 30 * 46 // 1,380
export const EMPLOYEE_PAID_HOURS = 2080

export const guideList = [
  { slug: 'how-to-calculate-freelance-rate', title: 'How to Calculate Your Freelance Rate' },
  { slug: 'freelance-rates-by-industry', title: 'Freelance Rates by Industry' },
  { slug: 'project-based-pricing', title: 'Project-Based Pricing Formula' },
  { slug: 'retainer-pricing', title: 'How to Price Retainers' },
  { slug: 'value-based-pricing', title: 'Value-Based Pricing' },
  { slug: 'freelance-platform-fees', title: 'Platform Fees Compared' },
  { slug: 'pricing-psychology', title: 'Pricing Psychology' },
  { slug: 'hourly-vs-project-pricing', title: 'Hourly vs Project Pricing' },
]

export const industryList = [
  { slug: 'web-development', title: 'Web Developer Rates' },
  { slug: 'graphic-design', title: 'Graphic Designer Rates' },
  { slug: 'uiux-design', title: 'UI/UX Designer Rates' },
  { slug: 'copywriting', title: 'Copywriter Rates' },
  { slug: 'virtual-assistant', title: 'Virtual Assistant Rates' },
  { slug: 'seo-marketing', title: 'SEO and Marketing Rates' },
]
