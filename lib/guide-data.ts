import type { Section } from '@/app/components/Content'

export interface GuideData {
  slug: string
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  sections: Section[]
  faqs: { q: string; a: string }[]
}

export const guides: Record<string, GuideData> = {
  'project-based-pricing': {
    slug: 'project-based-pricing',
    h1: 'How to Price Freelance Projects: The Complete Formula',
    metaTitle: 'How to Price a Freelance Project: Formula, Estimating Method and Worked Example',
    metaDescription:
      'A step-by-step method for quoting a fixed freelance project price: break the work into tasks, estimate hours, add contingency, protect against scope creep and set payment milestones.',
    intro:
      'A fixed price is a promise about the outcome, so the quote has to be built from a careful estimate of the work. This guide sets out a method you can repeat: break the project into tasks, estimate the hours, apply your hourly rate, add a contingency and write the terms that keep the price stable.',
    sections: [
      {
        heading: 'The formula',
        blocks: [
          { type: 'formula', text: 'Project price = (estimated hours × hourly rate) × (1 + contingency)' },
          { type: 'p', text: 'Your hourly rate should be at least your break-even rate, calculated from your costs, tax and billable hours. The calculator on this site gives you that number, and its project estimates use a 10% revision buffer on 10, 40 and 160 hours of work. For a project with an uncertain scope, a larger contingency of 15% to 25% is common.' },
        ],
      },
      {
        heading: 'Step 1: Break the project into tasks',
        blocks: [
          { type: 'p', text: 'A single estimate for a whole project tends to miss things. List each task, including the work around the work: the briefing, project management, client communication, testing, revisions and handover. Anything you can name can be estimated, and anything you cannot name will arrive later as unpaid time.' },
          { type: 'table', head: ['Task', 'Often forgotten'], rows: [
            ['Kick-off and briefing', 'Preparation and writing up the notes'],
            ['Core production work', 'Waiting for content, assets or approvals'],
            ['Review and revisions', 'Consolidating feedback from several people'],
            ['Testing and quality checks', 'Checking on different devices, formats or platforms'],
            ['Handover and wrap-up', 'Documentation, file organisation, a follow-up call'],
          ] },
        ],
      },
      {
        heading: 'Step 2: Estimate each task honestly',
        blocks: [
          { type: 'p', text: 'For each task, give a best case, an expected case and a worst case. Weigh the expected case most heavily, and use the spread to decide how much contingency to add.' },
          { type: 'formula', text: 'Task estimate = (best case + 4 × expected case + worst case) ÷ 6' },
          { type: 'p', text: 'If you have done similar work before, use your own time records. Timing a few projects with a simple tracker is the single most useful habit for improving quotes.' },
        ],
      },
      {
        heading: 'Step 3: Apply your rate and a contingency',
        blocks: [
          { type: 'p', text: 'A worked example for a small website design project, using an hourly rate of $80:' },
          { type: 'table', head: ['Line', 'Calculation', 'Amount'], rows: [
            ['Estimated work', '38 hours × $80 per hour', '$3,040'],
            ['Scope buffer', '25% of $3,040', '$760'],
            ['Quote', '$3,040 + $760', '$3,800'],
          ] },
          { type: 'p', text: 'A contingency is not padding to hide. It pays for the realistic extra work in nearly every project, so explaining it as part of the price is fine, and it is better than discovering mid-project that the price was too low.' },
        ],
      },
      {
        heading: 'Step 4: Write the scope into the quote',
        blocks: [
          { type: 'ul', items: [
            'Deliverables: exactly what you will produce, in what formats.',
            'Exclusions: things clients commonly assume are included but are not, such as copywriting, stock images or hosting.',
            'Revisions: how many rounds are included, and what counts as a round.',
            'Client responsibilities: content, access and approvals, with dates, and what happens to the timeline if they are late.',
            'Change requests: anything outside the scope is quoted separately, at your hourly rate.',
          ] },
        ],
      },
      {
        heading: 'Step 5: Set payment terms',
        blocks: [
          { type: 'p', text: 'Payment milestones reduce risk on both sides. A common structure is a deposit before work starts, a payment at an agreed midpoint or approval stage, and a final payment on delivery. A deposit confirms that the client is serious and covers your costs if the project stalls.' },
          { type: 'ul', items: [
            'State the due date for each invoice and any late-payment terms.',
            'Hold the final files until the final payment is made, where that is appropriate for the work.',
            'Put everything in a written agreement the client signs or accepts.',
          ] },
        ],
      },
      {
        heading: 'Checking whether the project paid well',
        blocks: [
          { type: 'p', text: 'When the project ends, divide the fee by the hours you actually spent. Compare the result with your break-even hourly rate. A single project is noisy, but a pattern of results below your rate tells you your estimates are too low or your scope is too loose.' },
        ],
      },
    ],
    faqs: [
      { q: 'What contingency should I add?', a: 'Many freelancers use 10% to 25%. Use less when the scope is clear and you have done the same work before, and more when the client is new or the requirements are uncertain.' },
      { q: 'Should I show the client my hourly rate?', a: 'You do not have to, but you need it to price changes. Many freelancers show a total price with the scope and quote extra work at a stated hourly or day rate.' },
      { q: 'What if the client wants a lower price?', a: 'Reduce the scope instead of the rate. Remove a deliverable, reduce the number of revision rounds, or phase the work, so the price still matches the effort.' },
    ],
  },

  'how-to-calculate-freelance-rate': {
    slug: 'how-to-calculate-freelance-rate',
    h1: 'How to Calculate Your Freelance Rate in 5 Steps',
    metaTitle: 'How to Calculate Your Freelance Rate: A Step-by-Step Method With Worked Example',
    metaDescription:
      'Work out the hourly rate you need by starting from your costs, income goal, tax and realistic billable hours, with a worked example that uses the same formula as the calculator.',
    intro:
      'The most reliable way to set a freelance rate is to work backwards from what you need to earn. This guide walks through the five steps the calculator uses, explains what to put in each input and shows a worked example, so you can check the result by hand.',
    sections: [
      {
        heading: 'Step 1: Add up your business costs',
        blocks: [
          { type: 'p', text: 'List everything you spend to run the business, and convert it to a monthly figure. Annual subscriptions and equipment should be divided by 12 so they appear as a steady monthly cost.' },
          { type: 'ul', items: [
            'Software and subscriptions: design, accounting, project management, hosting, domain names.',
            'Equipment: computer, phone, peripherals, replaced on a realistic schedule.',
            'Workspace and internet: coworking membership, or a share of home costs.',
            'Insurance, professional memberships and training.',
            'Marketing and the cost of finding clients, including platform charges.',
            'Accountancy and legal costs.',
          ] },
        ],
      },
      {
        heading: 'Step 2: Set your income goal and personal costs',
        blocks: [
          { type: 'p', text: 'The calculator has two separate inputs here: a monthly take-home goal and your monthly personal expenses. Use the take-home goal for what you want to keep after tax, such as savings, a pension contribution or extra spending, and use personal expenses for living costs you must cover.' },
          { type: 'callout', title: 'Avoid counting living costs twice', text: 'If your take-home goal already includes rent, food and bills, set personal expenses to zero. Entering the same costs in both places pushes your rate higher than you need.' },
        ],
      },
      {
        heading: 'Step 3: Account for tax',
        blocks: [
          { type: 'p', text: 'You need to earn more than you keep, because tax comes out first. The calculator grosses up your target using your tax rate.' },
          { type: 'formula', text: 'Gross income needed per year = ((take-home goal + business costs + personal costs) × 12) ÷ (1 − tax rate)' },
          { type: 'p', text: 'Use a rate that reflects your own country, income and business structure. The 25% default is only a placeholder. Self-employment tax, social contributions and sales taxes work differently in different places, so ask an accountant for a figure you can rely on.' },
        ],
      },
      {
        heading: 'Step 4: Work out your billable hours',
        blocks: [
          { type: 'p', text: 'Billable hours are the hours a client pays for, not the hours you work. Finding clients, writing proposals, invoicing, learning and holidays all take time that you cannot invoice.' },
          { type: 'formula', text: 'Annual billable hours = billable hours per week × working weeks per year' },
          { type: 'p', text: 'The defaults are 30 hours and 46 weeks, giving 1,380 hours. If you are new and still finding clients, a lower figure is realistic, and you should use it.' },
        ],
      },
      {
        heading: 'Step 5: Divide, then add a buffer',
        blocks: [
          { type: 'formula', text: 'Break-even hourly rate = gross income needed ÷ annual billable hours' },
          { type: 'p', text: 'This is the lowest rate that covers your costs and your goal. Charging less means you lose money or fall short of your target. The calculator then adds 30% to give a recommended rate, which absorbs unpaid revisions, late payments and quiet months.' },
          { type: 'worked', caption: 'The calculator’s default inputs: a $3,000 monthly take-home goal, $300 of business costs, $1,500 of personal costs, 25% tax and 30 hours a week for 46 weeks.', inputs: {} },
        ],
      },
      {
        heading: 'Turning your rate into prices',
        blocks: [
          { type: 'ul', items: [
            'Day rate: your recommended hourly rate multiplied by 8, which you may adjust if your working day is shorter.',
            'Project price: estimated hours multiplied by your hourly rate, plus contingency for revisions and delays. See the project-based pricing guide for a full method.',
            'Retainer: the hours you commit each month multiplied by your hourly rate. See the retainer pricing guide.',
            'Platform work: raise the rate so your take-home is unchanged after the platform’s fee. See the platform fees guide.',
          ] },
        ],
      },
      {
        heading: 'Check the result against the market',
        blocks: [
          { type: 'p', text: 'The number you have calculated is a floor. Compare it with what people in your field charge, using our industry rate pages, and with the rates you see in your own market. If your break-even rate is well above what clients pay, you have three levers: lower your costs, raise billable hours, or move to work that clients value more highly.' },
        ],
      },
    ],
    faqs: [
      { q: 'Why is my recommended rate higher than I expected?', a: 'Employees are paid for roughly 2,080 hours a year, but freelancers can usually bill far fewer. The same annual amount spread over fewer hours, plus tax and business costs, produces a higher hourly figure.' },
      { q: 'Can I use this method if my income is irregular?', a: 'Yes. Use a conservative estimate of billable hours and review the result every few months with your actual numbers.' },
      { q: 'Should I charge my break-even rate?', a: 'Treat it as the minimum. The recommended rate adds a buffer, and the market and your positioning determine how far above it you can go.' },
    ],
  },

  'hourly-vs-project-pricing': {
    slug: 'hourly-vs-project-pricing',
    h1: 'Hourly vs Project Pricing: Which Should You Use?',
    metaTitle: 'Hourly vs Project Pricing for Freelancers: How to Choose',
    metaDescription:
      'When to bill by the hour, when to quote a fixed project price, and how to convert one into the other without losing money. Includes a worked comparison.',
    intro:
      'Neither pricing model is better in general. Each shifts risk between you and the client in a different way, and the right choice depends on how well the work is defined, how much you trust your estimates and how the client wants to buy. This guide explains the trade-offs and gives you a way to move from one model to the other.',
    sections: [
      {
        heading: 'Who carries the risk',
        blocks: [
          { type: 'p', text: 'With hourly billing the client carries most of the risk: if the work takes longer than expected, they pay more. With a fixed price you carry it: if the work takes longer, your effective hourly rate falls. Almost every pricing decision between the two comes down to who is better placed to manage that risk.' },
          { type: 'table', head: ['', 'Hourly or day rate', 'Fixed project price'], rows: [
            ['Cost certainty for the client', 'Low: the final bill depends on hours', 'High: the price is known up front'],
            ['Estimation risk', 'Sits with the client', 'Sits with you'],
            ['Reward for speed', 'None: finishing faster reduces your income', 'Yours: a faster job raises your effective rate'],
            ['Scope changes', 'Absorbed automatically in the hours', 'Need a change request and a new price'],
            ['Admin', 'Time tracking and detailed invoices', 'Milestones and a clear specification'],
          ] },
        ],
      },
      {
        heading: 'When hourly or day rates work best',
        blocks: [
          { type: 'ul', items: [
            'The scope is unclear, exploratory or likely to change as you learn more.',
            'The work is support, troubleshooting or advice, where the amount of work is not known in advance.',
            'The client already runs on time-and-materials contracts, such as an agency subcontracting to you.',
            'You are starting with a new client and want to learn how they work before committing to a fixed figure.',
          ] },
        ],
      },
      {
        heading: 'When a fixed project price works best',
        blocks: [
          { type: 'ul', items: [
            'The deliverables can be listed and the client can tell when they have been delivered.',
            'You have done similar work before and have timed it.',
            'The client cares about the outcome and not about how many hours you spent.',
            'You are fast. A fixed price lets you keep the benefit of your skill and efficiency instead of billing less for the same result.',
          ] },
        ],
      },
      {
        heading: 'Converting between the two',
        blocks: [
          { type: 'p', text: 'You can quote a fixed price using hours as the building block. Estimate the hours, multiply by your hourly rate, then add a margin for revisions, client delays and the things you will forget.' },
          { type: 'formula', text: 'Fixed price = estimated hours × hourly rate × (1 + contingency)' },
          { type: 'worked', caption: 'A freelancer with a $3,000 monthly take-home goal, $300 of monthly business costs and $1,500 of personal costs, quoting a project estimated at 40 hours with a 15% contingency. The calculator’s own project estimates use a 10% revision buffer; this example uses 15% because the scope is less certain.', inputs: {}, extras: [{ label: 'Fixed project price', hours: 40, mult: 1.15 }] },
          { type: 'p', text: 'To check a fixed price afterwards, divide what you were paid by the hours you actually worked. Track the result for each project. If it is consistently below your break-even rate, either your estimates are too low or your scope is too loose.' },
        ],
      },
      {
        heading: 'Hybrid approaches',
        blocks: [
          { type: 'ul', items: [
            'Paid discovery, then fixed price: charge by the hour for a short scoping phase, then quote the main project once the specification exists.',
            'Fixed price with an hourly rate for changes: the price covers the agreed scope and anything outside it is billed at the stated rate.',
            'Capped hourly: bill by the hour up to an agreed maximum, which gives the client a ceiling without giving up all flexibility.',
            'Retainer: a monthly fee for a defined amount of ongoing work, described in our retainer pricing guide.',
          ] },
        ],
      },
      {
        heading: 'Mistakes to avoid',
        blocks: [
          { type: 'ul', items: [
            'Quoting a fixed price before the scope is written down.',
            'Offering an hourly rate and then discounting hours so that the bill matches the client’s expectation, which is a fixed price without the protection.',
            'Hiding your hourly rate. Even on fixed-price work, you need it to price changes and to judge whether a project paid well.',
            'Using the same model for every client regardless of how clear the work is.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Do clients prefer hourly or fixed prices?', a: 'Many clients prefer a fixed price because it makes budgeting easier, while some prefer hourly billing for ongoing or uncertain work. Ask how they usually buy, and offer a structure that suits the work.' },
      { q: 'How do I stop scope creep on a fixed price?', a: 'Write the deliverables and the number of revision rounds into the agreement, and state that anything outside them is billed at your hourly rate.' },
      { q: 'What if my estimate was wrong?', a: 'Record what happened, update your estimating approach, and avoid reopening the price unless the client changed the scope. Track hours so that future quotes reflect real data.' },
    ],
  },

  'pricing-psychology': {
    slug: 'pricing-psychology',
    h1: 'Pricing Psychology for Freelancers',
    metaTitle: 'Pricing Psychology for Freelancers: Anchoring, Packages and Presenting Your Rate',
    metaDescription:
      'Practical ways to present freelance prices so clients can compare, choose and say yes: anchoring, tiered packages, framing and when psychological tricks backfire.',
    intro:
      'Clients rarely judge a price in isolation. They compare it with other quotes, with what they expected, and with what the price seems to say about quality. Understanding that does not mean tricking anyone. It means presenting a fair price in a way that lets the client see its value and make a decision.',
    sections: [
      {
        heading: 'Price is information',
        blocks: [
          { type: 'p', text: 'In professional services, buyers cannot easily judge quality in advance, so they use price as a signal. A very low quote can raise doubts about experience or reliability, while a confident, well-explained price can reassure. This is why competing mainly on being cheapest often attracts the clients who are hardest to work with and least willing to pay for extras.' },
          { type: 'p', text: 'The calculator gives you a floor. Psychology is about how you present everything above it.' },
        ],
      },
      {
        heading: 'Anchoring',
        blocks: [
          { type: 'p', text: 'People judge numbers relative to the first figure they see. If a client first sees a premium option, the middle option looks more moderate. If they first see a very low figure, a fair price looks expensive.' },
          { type: 'ul', items: [
            'Lead with the most comprehensive version of the work, then show lighter options.',
            'When you mention your rate, give context first: what the work involves and what the client receives.',
            'If a client quotes a budget, treat it as information and explain what that budget buys, rather than automatically matching it.',
          ] },
        ],
      },
      {
        heading: 'Tiered packages',
        blocks: [
          { type: 'p', text: 'Offering two or three packages shifts the client’s question from “should I hire you?” to “which option suits me?”. Each package should differ in scope, not only in price.' },
          { type: 'table', head: ['Package', 'What it includes', 'Who it suits'], rows: [
            ['Essential', 'The core deliverable with a limited number of revisions', 'Clients with a clear brief and a tight budget'],
            ['Standard', 'The core deliverable plus research or extra formats, and more revision rounds', 'Most clients; this is the one you expect to sell'],
            ['Complete', 'Everything in Standard plus strategy, rollout support or priority turnaround', 'Clients for whom the result is business-critical'],
          ] },
          { type: 'p', text: 'Build each package so that you would be happy to sell it, including the lowest. A package you resent doing is a pricing mistake.' },
        ],
      },
      {
        heading: 'Framing the number',
        blocks: [
          { type: 'ul', items: [
            'Quote a project price rather than an hourly rate when the client cares about the outcome. An hourly figure invites comparison with employee wages, which leaves out your costs.',
            'Show the price alongside what it replaces or enables: the time the client saves, the revenue the work supports, the cost of the alternative.',
            'Break large prices into stages so each decision feels manageable, but keep the total visible.',
            'Use a specific figure rather than a range. A range invites the client to hear the lower end.',
          ] },
        ],
      },
      {
        heading: 'Round numbers, odd numbers and precision',
        blocks: [
          { type: 'p', text: 'Retail often uses prices ending in 9 or 99. In professional services, round figures tend to read as confident and considered, while a very precise figure can suggest a detailed calculation. Neither is a rule. Choose the style that fits your positioning, and use it consistently.' },
        ],
      },
      {
        heading: 'When pricing tactics backfire',
        blocks: [
          { type: 'ul', items: [
            'Inflating an “original price” so a discount looks bigger. Clients notice, and it damages trust.',
            'Offering discounts too readily. If a price drops whenever someone pushes, they learn to push.',
            'Hiding costs. Add-ons that appear late in the process cause more resentment than a higher honest price.',
            'Copying a competitor’s psychological tricks without matching their positioning.',
          ] },
          { type: 'callout', title: 'A useful rule', text: 'If you would be uncomfortable explaining the structure of your pricing to the client, change the structure.' },
        ],
      },
      {
        heading: 'Raising your rates',
        blocks: [
          { type: 'p', text: 'The same ideas apply when you raise prices. Tell existing clients in advance, explain the change briefly, and give them a date. For new clients, simply quote the new rate. Many freelancers find that when they raise prices, the clients who leave are often the ones who were hardest to serve.' },
        ],
      },
    ],
    faqs: [
      { q: 'Should I list my prices on my website?', a: 'It depends on how standardised your work is. Fixed packages can be listed. Custom work is better described with a “from” price and the factors that move it, which also filters out enquiries that do not fit.' },
      { q: 'Is it bad to be the cheapest?', a: 'Being cheapest is hard to sustain, because someone else can always charge less. It also tends to attract price-sensitive clients. Competing on specialism, reliability or outcomes is usually more durable.' },
      { q: 'How do I respond when a client says my price is too high?', a: 'Ask what they are comparing it with. Then adjust the scope instead of the price, offering a lighter package that fits their budget.' },
    ],
  },

  'retainer-pricing': {
    slug: 'retainer-pricing',
    h1: 'Retainer Pricing for Freelancers',
    metaTitle: 'Retainer Pricing for Freelancers: Models, Rates and Contract Terms',
    metaDescription:
      'How to price a freelance retainer: hour-based, deliverable-based and maintenance models, a worked calculation, sample ranges, and the terms that protect both sides.',
    intro:
      'A retainer is a recurring agreement in which a client pays a regular fee for your ongoing availability or output. For the freelancer it makes income more predictable, and for the client it secures access to someone who already knows their business. A retainer only works if the scope and the price are set carefully.',
    sections: [
      {
        heading: 'Three retainer models',
        blocks: [
          { type: 'table', head: ['Model', 'How it works', 'Example'], rows: [
            ['Hour-based', 'A fixed number of hours each month at an agreed rate', '15 hours a month of design support'],
            ['Deliverable-based', 'A fixed set of outputs each month', 'Four articles and one email campaign'],
            ['Maintenance or access', 'A fee for keeping something running and being available', 'Website updates, security patches and a response-time commitment'],
          ] },
          { type: 'p', text: 'Hour-based retainers are easiest to price. Deliverable-based retainers reward efficiency but require you to know how long each output takes. Maintenance retainers pay partly for being available, so the price should reflect that.' },
        ],
      },
      {
        heading: 'How to calculate the fee',
        blocks: [
          { type: 'formula', text: 'Monthly retainer = hours per month × hourly rate × (1 − discount)' },
          { type: 'worked', caption: 'A freelancer with a $3,000 monthly take-home goal, $300 of monthly business costs and $1,500 of personal costs, quoting a retainer of 15 hours a month at their recommended rate. Subtract any discount you decide to offer.', inputs: {}, extras: [{ label: 'Monthly retainer before any discount', hours: 15 }] },
          { type: 'p', text: 'If you give a discount, make it small and tie it to something you gain, such as payment in advance or a six-month commitment. A large discount means the client pays less than the work is worth, and it is difficult to withdraw later.' },
        ],
      },
      {
        heading: 'Sample ranges',
        blocks: [
          { type: 'p', text: 'The ranges below are editorial estimates for planning, not survey results. See our methodology page for how we treat such figures.' },
          { type: 'table', head: ['Role', 'Typical monthly range', 'Typical scope'], rows: [
            ['Virtual assistant', '$500–1,500', '10–20 hours of administrative support'],
            ['Content writer', '$800–2,500', 'Two to four articles'],
            ['Graphic designer', '$1,000–3,000', '10–20 hours of design work'],
            ['Social media manager', '$1,500–4,000', '15–20 hours of planning, posting and community'],
            ['Web developer', '$2,000–5,000', 'Ongoing maintenance and small improvements'],
          ] },
        ],
      },
      {
        heading: 'Terms every retainer should state',
        blocks: [
          { type: 'ul', items: [
            'What is included, and what is outside scope and billed separately.',
            'Unused time: whether it expires, rolls over for a month or is billed regardless.',
            'Response time: when the client can expect a reply and when work will start.',
            'Billing: usually monthly in advance, with a due date and a late-payment policy.',
            'Notice period for ending the arrangement, and what happens to work in progress.',
            'Review date, when you reassess scope and price together.',
          ] },
        ],
      },
      {
        heading: 'Risks and how to manage them',
        blocks: [
          { type: 'ul', items: [
            'Scope drift. Without a written scope, “a few small things” grow until the retainer is unprofitable. Track hours so you can show the pattern.',
            'Concentration. A retainer that makes up most of your income gives the client leverage. Aim to spread income across several clients.',
            'Underpricing at the start. A retainer price you agree today may look low in a year. Include a yearly review in the contract.',
            'Availability expectations. If a client expects fast replies at any hour, price that availability explicitly or limit it in writing.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Should I give a discount for a retainer?', a: 'You can, but keep it modest and link it to a benefit to you, such as advance payment or a longer commitment. Your break-even rate should still be covered.' },
      { q: 'What happens to unused retainer hours?', a: 'Decide in advance. Many freelancers let them expire, because the fee reserves your capacity. Some allow one month of rollover. Whatever you choose, write it down.' },
      { q: 'How many retainer clients is too many?', a: 'The limit is your capacity. Add up the committed hours across all retainers and leave room for new work, admin and unforeseen requests.' },
    ],
  },

  'value-based-pricing': {
    slug: 'value-based-pricing',
    h1: 'Value-Based Pricing for Freelancers',
    metaTitle: 'Value-Based Pricing for Freelancers: How to Price on Outcomes, Not Hours',
    metaDescription:
      'How value-based pricing works for freelancers, when it fits, how to estimate the value of your work with a client, and how to set a fee without guessing.',
    intro:
      'Value-based pricing sets your fee by what the work is worth to the client, not by how long it takes you. It can raise your income considerably, but only when the value is real, measurable and understood by the client. This guide covers when it fits, how to explore value in a conversation and how to turn it into a number.',
    sections: [
      {
        heading: 'The idea',
        blocks: [
          { type: 'p', text: 'A cost-based price starts from your needs: your costs, your income goal, your hours. A value-based price starts from the client’s outcome: extra revenue, saved costs, avoided risk. The two prices can differ a lot. A well-written sales page might take you a day, but if it supports a launch worth many times your fee, a day-rate price undersells the result.' },
          { type: 'callout', title: 'Keep your floor', text: 'Value-based pricing never replaces your break-even rate. The calculator tells you the minimum that keeps your business sustainable. Value-based pricing is how you decide how far above it to price.' },
        ],
      },
      {
        heading: 'When it works',
        blocks: [
          { type: 'ul', items: [
            'The outcome can be linked to money: revenue, savings, funding secured, hours saved.',
            'The client has the authority and budget to make a decision based on return.',
            'Your work has a clear influence on the result, such as a sales page, a pricing strategy or a process redesign.',
            'You can talk to the person who understands the numbers.',
          ] },
        ],
      },
      {
        heading: 'When it does not',
        blocks: [
          { type: 'ul', items: [
            'The client buys on cost alone, such as when you are being compared with many near-identical suppliers.',
            'The value is vague or cannot be measured, or the result depends heavily on factors you do not control.',
            'The work is routine and commoditised, where the market sets the price.',
          ] },
          { type: 'p', text: 'In those cases a project price or a day rate, calculated from your costs, is usually more appropriate.' },
        ],
      },
      {
        heading: 'How to explore value in a conversation',
        blocks: [
          { type: 'ol', items: [
            'Ask what the project is meant to achieve, and what happens if it does not happen.',
            'Ask how they measure success today: sales, sign-ups, hours, errors, complaints.',
            'Ask what the problem currently costs them, in time or money.',
            'Ask what other options they have considered, and what those cost.',
            'Ask who else has to approve the decision and what they will want to see.',
          ] },
          { type: 'p', text: 'These questions help the client put numbers on the problem, and they help you decide whether a value-based price is justified.' },
        ],
      },
      {
        heading: 'Turning value into a fee',
        blocks: [
          { type: 'p', text: 'There is no single formula. A common guideline among practitioners is to price at a modest share of the value you create, so the client keeps most of the benefit. The share is a judgement, and it depends on how certain the outcome is, how much of the result is due to your work and what alternatives the client has.' },
          { type: 'ol', items: [
            'Estimate the value together with the client, using their numbers and their assumptions.',
            'Take a conservative figure, since results are uncertain.',
            'Choose a fee that is a small fraction of that figure and comfortably above your cost-based price.',
            'Present it as a project price with a defined scope, and offer options at different levels.',
          ] },
        ],
      },
      {
        heading: 'Risks',
        blocks: [
          { type: 'ul', items: [
            'Overestimating value. If the numbers are the client’s, make sure you record the assumptions in the proposal.',
            'Being held responsible for outcomes you cannot control. Price for the work and the expertise, and avoid promising results.',
            'Scope drift. A high fee raises expectations, so define the deliverables carefully.',
          ] },
        ],
      },
    ],
    faqs: [
      { q: 'Is value-based pricing only for experienced freelancers?', a: 'No, but it needs the confidence to discuss money with clients and a good understanding of their business. Beginners often start with cost-based pricing and add value-based conversations as they gain experience.' },
      { q: 'Should I tell the client I am pricing on value?', a: 'You do not need to use the label. Discuss outcomes, present a clear project price and explain what it includes.' },
      { q: 'What if the client will not share their numbers?', a: 'Without information about value you cannot price on it. In that case, price from your costs and market rates instead.' },
    ],
  },
}
