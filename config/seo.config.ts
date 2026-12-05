export const seoConfig = {
  siteName: 'Freelance Price Calculator',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://freelancepricecalculator.com',
  title: 'Freelance Price Calculator: Work Out the Rate You Need',
  description:
    'Free freelance rate calculator: work out the hourly rate, day rate and project price you need from your costs, tax and billable hours, including platform fees.',
  keywords: [
    'freelance price calculator',
    'freelance rate calculator',
    'freelancer calculator',
    'freelance hourly rate calculator',
    'how much to charge as a freelancer',
    'freelance day rate calculator',
    'freelance project cost calculator',
    'gig worker calculator',
    'freelance income calculator',
    'freelance fee calculator',
    'calculate freelance rate',
    'freelance pricing tool',
    'freelance profit calculator',
    'contractor rate calculator',
    'independent contractor calculator',
  ],
  ogImage: '/og-image.png',
  twitterHandle: '',
  faqs: [
    {
      question: 'How do I calculate my freelance rate?',
      answer:
        'To calculate your freelance rate, add up your desired annual income, business expenses, and taxes. Divide by your billable hours per year (the calculator assumes 30 hours a week for 46 weeks). This gives your minimum hourly rate.',
    },
    {
      question: 'What is a good freelance hourly rate?',
      answer:
        'A good freelance rate depends on your skill, experience, industry, and location. It depends on skill, experience, industry and market. Start from your own break-even rate, then compare it with the ranges on our industry rate pages.',
    },
    {
      question: 'How do platform fees affect my freelance income?',
      answer:
        'Fiverr takes 20% of seller earnings and Upwork states a freelancer fee of 0–15% per contract. The calculator raises your rate so that your take-home is unchanged after the fee.',
    },
    {
      question: 'How do I calculate a freelance project price?',
      answer:
        'Estimate the hours required, multiply by your hourly rate, then add a buffer for revisions and admin. Our freelance project calculator handles this automatically.',
    },
    {
      question: 'How much should I charge as a freelancer?',
      answer:
        'Start with your monthly expenses and desired income. Add taxes (typically 20–30%). Divide by your billable hours. Never charge less than your cost floor. Our tool calculates this in seconds.',
    },
    {
      question: 'Is this freelance calculator free?',
      answer:
        'Yes. The core freelance price calculator is completely free. A premium $4.99 download includes your personalised profit dashboard, expense tracker, client rate benchmarking, and a pre-filled invoice template.',
    },
  ],
}
