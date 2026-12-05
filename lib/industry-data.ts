import type { Section } from '@/app/components/Content'
import type { CalculatorInputs } from '@/config/calculator.config'

export interface IndustryData {
  slug: string
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  bls: {
    occupation: string
    annual: string
    hourly: string
    parity: string // annual pay spread over 1,380 billable hours
    note: string
    url: string
  }
  rateTable: { head: string[]; rows: string[][] }
  rateNote: string
  worked: { caption: string; inputs: Partial<CalculatorInputs> }
  sections: Section[]
  faqs: { q: string; a: string }[]
}

export const industries: Record<string, IndustryData> = {
  'web-development': {
    slug: 'web-development',
    h1: 'Freelance Web Developer Rates',
    metaTitle: 'Freelance Web Developer Rates: Hourly, Project and Retainer Pricing',
    metaDescription:
      'What freelance web developers charge by speciality and experience, how to turn an employee salary into a freelance rate, and how to price builds, fixes and maintenance retainers.',
    intro:
      'Web development is one of the better-paid freelance skills, and one of the easiest to underprice. Clients compare a freelance quote with an agency or a salaried hire, and developers often compare it with their old salary divided by 2,080 hours. Both comparisons mislead. This page shows how to get from pay data to a rate that still works once unpaid time, tax and gaps between clients are counted.',
    bls: {
      occupation: 'Web developers and digital designers (combined)',
      annual: '$99,520 per year',
      hourly: '$47.85 per hour',
      parity: '$72.12 per hour',
      note: 'The US Bureau of Labor Statistics lists self-employed workers as about 18% of web developers and 13% of web and digital interface designers.',
      url: 'https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm',
    },
    rateTable: {
      head: ['Speciality', 'Junior', 'Mid-level', 'Senior'],
      rows: [
        ['Front-end', '$30–50/hr', '$60–100/hr', '$100–200+/hr'],
        ['Full-stack', '$40–60/hr', '$75–120/hr', '$120–250+/hr'],
        ['Back-end', '$35–55/hr', '$70–110/hr', '$110–200+/hr'],
      ],
    },
    rateNote:
      'These are editorial estimates for work billed in US dollars, not survey results. Rates in lower-cost markets are often lower, and rates for rare skills or urgent work are often higher.',
    worked: {
      caption:
        'A mid-level full-stack developer who wants to take home $5,000 a month, with $500 of monthly business costs (software, hosting, accounting, equipment) and $2,200 of personal costs.',
      inputs: {
        desiredMonthlyIncome: 5000,
        monthlyBusinessExpenses: 500,
        monthlyPersonalExpenses: 2200,
        taxRate: 28,
        industry: 'development',
      },
    },
    sections: [
      {
        heading: 'What drives a web developer’s rate',
        blocks: [
          { type: 'p', text: 'Experience matters, but it is rarely the biggest factor. Four things move a quote more than years in the job.' },
          {
            type: 'ul',
            items: [
              'Business impact. A checkout rebuild for a shop turning over six figures a month is worth more to the client than a brochure site, even if the hours are similar.',
              'Scarcity of the stack. Mature, widely taught tools have many competent freelancers. Less common stacks, complex integrations and legacy migrations have fewer, so those freelancers can charge more.',
              'Responsibility. Owning architecture, security and uptime is priced differently from implementing tickets someone else has written.',
              'Urgency and availability. A same-week deadline or a client who wants you on call is a different product from a flexible six-week build.',
            ],
          },
        ],
      },
      {
        heading: 'Hourly, fixed price or retainer',
        blocks: [
          { type: 'p', text: 'Most developers end up using all three, matched to how well the work is defined.' },
          {
            type: 'table',
            head: ['Model', 'Best for', 'Main risk'],
            rows: [
              ['Hourly or day rate', 'Bug fixes, audits, work where the scope is still being discovered', 'Clients worry about open-ended cost; you can be pushed to discount'],
              ['Fixed price', 'A defined build with a written specification and acceptance criteria', 'Scope creep turns a good price into a poor hourly rate'],
              ['Monthly retainer', 'Maintenance, updates, security patches, small improvements', 'Unused hours and vague “priority support” promises'],
            ],
          },
          { type: 'p', text: 'The hourly versus project question is covered in more depth in our guide to hourly and project pricing, and the arithmetic of fixed quotes is in the project-based pricing guide.' },
        ],
      },
      {
        heading: 'Turning a salary into a freelance rate',
        blocks: [
          { type: 'p', text: 'An employee at the median earns about $99,520 a year, which the Bureau of Labor Statistics expresses as $47.85 an hour. That hourly figure assumes roughly 2,080 paid hours, including holidays, sick days and admin that the employer absorbs.' },
          { type: 'p', text: 'A freelancer who bills 1,380 hours a year (30 hours a week for 46 weeks, the calculator default) has to earn the same annual amount from far fewer paid hours. Spreading $99,520 over 1,380 hours gives $72.12 an hour, about 1.5 times the employee figure, and that is before business costs, self-employment tax, health cover or any profit margin.' },
          { type: 'callout', title: 'Why billable hours are lower than working hours', text: 'Finding clients, scoping, invoicing, learning, unpaid revisions and holidays all take time that nobody pays for. For most freelancers, billable time is well below total working time.' },
        ],
      },
      {
        heading: 'Scoping so a fixed price stays profitable',
        blocks: [
          {
            type: 'ul',
            items: [
              'Charge for discovery. A paid scoping phase produces the specification that makes the fixed quote safe, and it filters out clients who will not pay for thinking.',
              'Write down what “done” means: pages, features, browsers and devices supported, content responsibilities, number of revision rounds.',
              'Price change requests separately, at your hourly rate, from the first day.',
              'Decide who owns hosting, domains and third-party accounts, and say what happens to them if the client stops paying.',
              'Offer a defined warranty period for bugs in your own work, then move the client onto a maintenance retainer.',
            ],
          },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Quoting from the coding estimate alone and forgetting testing, deployment, client communication and project management, which can add substantially to the total time.',
              'Anchoring on the rate of a former salary instead of working up from costs and billable hours.',
              'Giving open-ended free support after launch, which quietly lowers the effective hourly rate on every project.',
              'Not raising rates for existing clients. A small annual increase is easier to introduce than a large one every few years.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much should a beginner freelance web developer charge?', a: 'Work out your break-even rate with the calculator first, then compare it with the junior range above. If your break-even rate is above what junior clients pay, the realistic options are to cut costs, bill more hours, or move into a speciality where clients pay more.' },
      { q: 'Should web developers charge hourly or per project?', a: 'Use hourly or day rates when the scope is unclear, and fixed prices when you can write down the deliverables and acceptance criteria. A paid discovery phase lets you move from the first to the second.' },
      { q: 'Do rates differ by country?', a: 'Yes. Clients often anchor on local rates, although remote work has narrowed some of the gap. Price from your own costs and target income, then test the result against the market you sell into.' },
      { q: 'How should I charge for maintenance?', a: 'A monthly retainer that states the included hours or tasks, the response time, and what happens to unused time works better than an informal promise to “keep an eye on it”.' },
    ],
  },

  'graphic-design': {
    slug: 'graphic-design',
    h1: 'Freelance Graphic Designer Rates',
    metaTitle: 'Freelance Graphic Designer Rates: Logo, Branding and Hourly Pricing',
    metaDescription:
      'Typical freelance graphic design rates for logos, brand identities and ongoing social work, with a method for converting an employee wage to a freelance hourly rate.',
    intro:
      'Graphic design pricing is awkward because the same deliverable, a logo, can cost anything from a marketplace fee to a five-figure brand project. The difference is mostly in the work around the file: research, strategy, revisions, rollout and usage rights. This page explains how to price that work and how to check your rate against employee pay data.',
    bls: {
      occupation: 'Graphic designers',
      annual: '$62,960 per year',
      hourly: '$30.27 per hour',
      parity: '$45.62 per hour',
      note: 'The US Bureau of Labor Statistics reports that about 20% of graphic designer jobs are held by self-employed workers.',
      url: 'https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm',
    },
    rateTable: {
      head: ['Type of work', 'Typical range', 'Notes'],
      rows: [
        ['Hourly: junior', '$20–35/hr', 'Usually working to a brief from an art director or client'],
        ['Hourly: mid-level', '$40–80/hr', 'Independent, with a portfolio and repeat clients'],
        ['Hourly: senior', '$80–150+/hr', 'Strategy, art direction and brand systems'],
        ['Logo', '$300–2,000', 'Higher end includes research, concepts and a usage guide'],
        ['Brand identity', '$1,500–5,000+', 'Logo, palette, typography, templates and guidelines'],
        ['Social graphics (monthly)', '$500–2,000', 'Depends on volume, formats and turnaround'],
      ],
    },
    rateNote:
      'These are editorial estimates, not survey results. A logo from a high-volume marketplace will cost far less than the lower end above, and the work and service you get is different.',
    worked: {
      caption:
        'A mid-level designer who wants to take home $3,500 a month, with $350 of monthly business costs (design software, fonts, stock, backup) and $1,700 of personal costs.',
      inputs: {
        desiredMonthlyIncome: 3500,
        monthlyBusinessExpenses: 350,
        monthlyPersonalExpenses: 1700,
        taxRate: 25,
        industry: 'design',
      },
    },
    sections: [
      {
        heading: 'Why design quotes vary so widely',
        blocks: [
          { type: 'p', text: 'Two designers can deliver visually similar logos at very different prices because the quote is covering different things.' },
          {
            type: 'ul',
            items: [
              'Process: whether discovery, competitor review and several concept directions are included.',
              'Revisions: one round, three rounds, or unlimited rounds that stop only when the client is tired.',
              'Usage rights: a logo for a local café and a logo for a national retail chain carry different value, and the licence can reflect that.',
              'Deliverables: a single file, or a full set of formats, colour variants, social assets and a one-page style guide.',
              'Speed: rush work displaces other clients and should cost more.',
            ],
          },
        ],
      },
      {
        heading: 'Pricing a brand identity project',
        blocks: [
          { type: 'p', text: 'A fixed price works well for brand work because the stages are predictable. Estimate the hours for each stage, multiply by your hourly rate, and add a buffer for feedback rounds.' },
          {
            type: 'table',
            head: ['Stage', 'What it covers', 'Often forgotten'],
            rows: [
              ['Discovery', 'Briefing call, questionnaire, competitor and audience review', 'Preparation and the follow-up summary'],
              ['Concepts', 'Two or three directions presented with rationale', 'Time spent writing the rationale'],
              ['Refinement', 'Revisions on the chosen direction', 'Collecting and reconciling feedback from several people'],
              ['Delivery', 'Final files, colour and type system, guidelines', 'Exporting and checking every format'],
            ],
          },
          { type: 'p', text: 'State the number of concept directions and revision rounds in the quote. Extra rounds are billed at the hourly rate, which keeps the fixed price honest.' },
        ],
      },
      {
        heading: 'Turning a salary into a freelance rate',
        blocks: [
          { type: 'p', text: 'The median graphic designer employee earns $62,960 a year, which is $30.27 an hour over about 2,080 paid hours. Those hours include paid leave and unbilled admin that an employer carries.' },
          { type: 'p', text: 'A freelancer billing 1,380 hours a year needs $45.62 an hour just to bring in the same annual gross, roughly 1.5 times the employee figure, before software, equipment, tax and any profit. A designer charging the employee hourly figure is therefore taking a large pay cut without realising it.' },
        ],
      },
      {
        heading: 'Ongoing and retainer design work',
        blocks: [
          { type: 'p', text: 'Regular social, email and presentation design suits a monthly arrangement. Define the volume (for example, a set number of posts or pages), the formats, the turnaround time and how requests are made. Work outside that scope is quoted separately. A retainer is easier to price when you have timed a few months of the same work and know your real hours per deliverable.' },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Offering unlimited revisions, which turns a fixed fee into an unpredictable hourly rate that falls with every round.',
              'Pricing by how long the final artwork looks like it should take, instead of how long the process takes.',
              'Giving away full copyright and source files without charging for the transfer, where the client expects ownership.',
              'Starting work before a deposit, which leaves you carrying the risk of a project that stalls.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much should a freelance designer charge for a logo?', a: 'It depends on the process and rights included. A single-concept logo might sit at the low end of the range above, while a researched identity with concepts and guidelines belongs in the brand identity range. Quote the stages, not just the artwork.' },
      { q: 'Should I charge by the hour or per project?', a: 'Per project for defined deliverables such as a logo or brand identity, with hourly rates for extra revisions and ad hoc requests. Track your real hours on each project so your next quote is based on data.' },
      { q: 'How many revisions should I include?', a: 'Two or three rounds is common. What matters is that the number is written in the agreement and that additional rounds have a price.' },
      { q: 'Is it worth taking marketplace work?', a: 'It can fill gaps early on, but platform fees reduce your take-home rate. Our platform fees guide shows how to price after the fee.' },
    ],
  },

  'uiux-design': {
    slug: 'uiux-design',
    h1: 'Freelance UI/UX Designer Rates',
    metaTitle: 'Freelance UI/UX Designer Rates: Hourly, Per-Project and Retainer Pricing',
    metaDescription:
      'Freelance UI and UX design rates by experience, how to price research, wireframes and product design projects, and how to scope design work so revisions do not erase your margin.',
    intro:
      'UI/UX design covers everything from a polished landing page to months of research and product work, and the price should follow the amount of thinking involved, not just the number of screens. This page covers typical ranges, how to structure quotes for research and design, and how to check your rate against pay data.',
    bls: {
      occupation: 'Web developers and digital designers (combined)',
      annual: '$99,520 per year',
      hourly: '$47.85 per hour',
      parity: '$72.12 per hour',
      note: 'The US Bureau of Labor Statistics does not publish a separate figure for UX designers. This combined median for web developers and digital designers is the closest published anchor, and about 13% of web and digital interface designers are self-employed.',
      url: 'https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm',
    },
    rateTable: {
      head: ['Type of work', 'Typical range', 'Notes'],
      rows: [
        ['Hourly: junior', '$25–50/hr', 'Visual UI work and supporting a lead designer'],
        ['Hourly: mid-level', '$60–120/hr', 'Owns flows, wireframes and prototypes'],
        ['Hourly: senior', '$120–200+/hr', 'Research, strategy and design systems'],
        ['Landing page design', '$1,500–5,000', 'Design only, development separate'],
        ['App design', '$3,000–15,000+', 'Depends on the number of flows and platforms'],
        ['Full product redesign', '$5,000–20,000+', 'Usually includes research and a component library'],
      ],
    },
    rateNote:
      'These are editorial estimates, not survey results. Design-only quotes and design-and-build quotes are different products, so check which one a range refers to before comparing.',
    worked: {
      caption:
        'A mid-level UX designer who wants to take home $4,500 a month, with $450 of monthly business costs (design tools, prototyping and research subscriptions) and $2,000 of personal costs.',
      inputs: {
        desiredMonthlyIncome: 4500,
        monthlyBusinessExpenses: 450,
        monthlyPersonalExpenses: 2000,
        taxRate: 27,
        industry: 'design',
      },
    },
    sections: [
      {
        heading: 'UX and UI are different work',
        blocks: [
          { type: 'p', text: 'Clients often ask for “a design” without separating research, structure and visual polish. Splitting them in the quote makes the price easier to justify.' },
          {
            type: 'ul',
            items: [
              'Research: interviews, usability sessions, analytics review. Billed by the hour or as a defined study, because findings cannot be rushed.',
              'Information architecture and flows: how users move through the product.',
              'Wireframes and prototypes: low- and high-fidelity layouts that can be tested.',
              'UI design: visual styling, components and a design system the developers can reuse.',
              'Handover: specifications, assets and developer support.',
            ],
          },
        ],
      },
      {
        heading: 'Pricing by deliverable and by phase',
        blocks: [
          { type: 'p', text: 'A per-screen price is tempting but misleading, because a settings screen and an onboarding flow differ enormously in effort. Pricing by phase, with the number of key flows stated, is usually more accurate.' },
          {
            type: 'table',
            head: ['Phase', 'Pricing approach', 'What to state in the quote'],
            rows: [
              ['Research', 'Fixed fee per study or day rate', 'Number of participants and sessions, who recruits them'],
              ['Flows and wireframes', 'Fixed fee per set of flows', 'Which flows, how many screens, how many review rounds'],
              ['UI and prototype', 'Fixed fee or hourly', 'Platforms, states covered, component library included or not'],
              ['Handover and support', 'Hourly or retainer', 'Length of support window, response time'],
            ],
          },
        ],
      },
      {
        heading: 'Turning a salary into a freelance rate',
        blocks: [
          { type: 'p', text: 'The combined median for web developers and digital designers is $99,520 a year, or $47.85 an hour across roughly 2,080 paid hours. Spread over 1,380 billable freelance hours, the same annual amount is $72.12 an hour, around 1.5 times the employee figure, before costs, tax and profit.' },
          { type: 'p', text: 'This is an anchor, not a ceiling. Designers who sell research and strategy, or who work with clients where a good interface has a measurable commercial effect, often price well above it.' },
        ],
      },
      {
        heading: 'Keeping revisions under control',
        blocks: [
          {
            type: 'ul',
            items: [
              'Agree a single point of contact for feedback, so you are not reconciling conflicting comments from many stakeholders.',
              'Define a review round as consolidated feedback delivered at one time, with a turnaround window.',
              'Present rationale with every design, tied to the goal in the brief, so feedback discusses outcomes rather than taste.',
              'Bill additional rounds and new scope at your hourly rate, and say so in the proposal.',
            ],
          },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Leaving research out of the quote and then discovering the brief was built on assumptions.',
              'Quoting design only without stating that development, content and QA are separate, then being blamed for delays outside your control.',
              'Forgetting the unpaid time spent preparing workshops, presentations and files for handover.',
              'Not charging for design system work that developers will reuse for years.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much do freelance UX designers charge per hour?', a: 'Estimates range from about $25–50 for junior work to $120–200 or more for senior research and strategy. Your own break-even rate from the calculator is the floor, and the market range tells you how much room there is above it.' },
      { q: 'Should I price UI design per screen?', a: 'Rarely. Screens vary too much in complexity. Price by flow or by phase, state how many screens each includes, and bill extra screens at your hourly rate.' },
      { q: 'Is research worth including in every project?', a: 'Even a small round of user interviews or a review of existing analytics improves the work and protects you from building on a flawed brief. Offer it as a separately priced phase.' },
      { q: 'What should be in a design handover?', a: 'Final files, component specifications, states and edge cases, assets in the formats developers need, and a defined window for follow-up questions.' },
    ],
  },

  copywriting: {
    slug: 'copywriting',
    h1: 'Freelance Copywriter Rates',
    metaTitle: 'Freelance Copywriter Rates: Per Word, Per Project and Retainer Pricing',
    metaDescription:
      'What freelance copywriters and content writers charge per word, per project and per month, and why per-word pricing so often undervalues research, strategy and revisions.',
    intro:
      'Writing is priced in more ways than almost any other freelance skill: per word, per article, per page, per day and per month. Each suits different work, and the per-word habit in particular hides the time that research, interviews and revisions take. This page explains how the models compare and how to check a rate against pay data.',
    bls: {
      occupation: 'Writers and authors',
      annual: '$76,910 per year',
      hourly: '$36.98 per hour',
      parity: '$55.73 per hour',
      note: 'The US Bureau of Labor Statistics reports that about 65% of writers and authors are self-employed, so many of the people in this occupation work on the same terms as freelancers.',
      url: 'https://www.bls.gov/ooh/media-and-communication/writers-and-authors.htm',
    },
    rateTable: {
      head: ['Type of work', 'Typical range', 'Notes'],
      rows: [
        ['Blog post', '$0.10–0.50 per word', 'About $150–1,000 for a 1,500–2,000 word article'],
        ['Sales page or landing page', '$500–3,000+ per page', 'Includes research and revisions'],
        ['Email sequence', '$300–1,500', 'Depends on length and whether strategy is included'],
        ['Blog retainer (monthly)', '$800–2,500', 'Usually two to four articles a month'],
        ['Email retainer (monthly)', '$1,000–3,000', 'Regular campaigns plus planning'],
      ],
    },
    rateNote:
      'These are editorial estimates, not survey results. Content mills and bulk marketplaces pay below the lower end of every range, and specialist technical or financial writers often charge above the upper end.',
    worked: {
      caption:
        'A copywriter who wants to take home $3,500 a month, with $200 of monthly business costs (writing tools, research subscriptions, website) and $1,600 of personal costs. Writers often bill fewer hours than designers or developers, so this example uses 25 billable hours a week.',
      inputs: {
        desiredMonthlyIncome: 3500,
        monthlyBusinessExpenses: 200,
        monthlyPersonalExpenses: 1600,
        hoursPerWeek: 25,
        taxRate: 25,
        industry: 'writing',
      },
    },
    sections: [
      {
        heading: 'Why per-word pricing can mislead',
        blocks: [
          { type: 'p', text: 'A per-word rate is easy to quote and easy for a client to compare, but it ties your income to length instead of effort. A 300-word product page that needs a day of research and interviews takes longer than a 1,500-word blog post written from a clear brief.' },
          { type: 'p', text: 'If you use a per-word rate, check it against your hours. Divide the fee by the time it actually took, including research and revisions. If the result is below your break-even hourly rate, the per-word figure is too low for that kind of work.' },
        ],
      },
      {
        heading: 'Choosing a pricing model',
        blocks: [
          {
            type: 'table',
            head: ['Model', 'Works for', 'Watch out for'],
            rows: [
              ['Per word', 'Straightforward articles from a clear brief', 'Under-pricing research-heavy or short, strategic pieces'],
              ['Per piece or per page', 'Landing pages, emails, case studies', 'Undefined revision rounds'],
              ['Day rate', 'Workshops, interviews, long projects with moving scope', 'Clients who want a fixed outcome for a day-rate price'],
              ['Monthly retainer', 'Regular content or email programmes', 'Unlimited requests inside a fixed fee'],
            ],
          },
        ],
      },
      {
        heading: 'Turning a salary into a freelance rate',
        blocks: [
          { type: 'p', text: 'The median writer or author earns $76,910 a year, or $36.98 an hour across roughly 2,080 paid hours. Because many writers bill only part of their working time, a freelancer billing 1,380 hours a year needs $55.73 an hour to gross the same annual amount, about 1.5 times the employee figure, before costs, tax and profit.' },
          { type: 'p', text: 'Writing has a hidden complication: some of your most valuable time, such as thinking through a message before drafting, is hard to bill. Pricing by project lets you charge for the result rather than the hours that are easy to count.' },
        ],
      },
      {
        heading: 'What to include in a copywriting quote',
        blocks: [
          {
            type: 'ul',
            items: [
              'The brief: audience, goal, tone, and who approves the work.',
              'Research: who you will speak to, and what source material the client provides.',
              'Number of drafts and revision rounds, and what counts as a round.',
              'Word count or length range, and how extra length is charged.',
              'Rights: whether you retain the right to show the work in your portfolio, and whether the client owns the final copy on payment.',
            ],
          },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Accepting a low per-word rate for work that needs interviews or subject expertise.',
              'Not separating strategy from drafting. Messaging work is more valuable than the words that follow.',
              'Leaving revisions open, so feedback from several stakeholders arrives in separate waves.',
              'Failing to raise retainer prices as the client’s needs grow.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much should a freelance copywriter charge per word?', a: 'Estimates run from about $0.10 to $0.50 per word, depending on research, expertise and the type of copy. Convert any per-word quote to an hourly figure to check it against your break-even rate.' },
      { q: 'Is a retainer better than one-off projects?', a: 'A retainer gives predictable income and lets you plan your time, provided the scope is clearly defined. One-off projects can pay more per piece but require more time spent finding clients.' },
      { q: 'How do I price copy for a client with a large budget?', a: 'Price the value and the responsibility. Copy for a launch that drives significant revenue justifies a higher fee than the same word count for a low-stakes page.' },
      { q: 'Should I offer unlimited revisions?', a: 'No. Define the rounds and the turnaround, and bill extra rounds separately. Unlimited revisions turn a fixed fee into an hourly rate that shrinks with each round.' },
    ],
  },

  'virtual-assistant': {
    slug: 'virtual-assistant',
    h1: 'Virtual Assistant Rates',
    metaTitle: 'Virtual Assistant Rates: Hourly Pricing and Monthly Retainers',
    metaDescription:
      'Typical freelance virtual assistant rates by specialisation, how to price a monthly retainer, and why a VA’s billable hours are lower than their working hours.',
    intro:
      'Virtual assistant work ranges from basic inbox and calendar management to specialised support in finance, operations or marketing, and the rate gap between those is large. This page covers typical ranges, how to structure retainers, and how to turn administrative pay data into a rate that reflects the cost of working for yourself.',
    bls: {
      occupation: 'Secretaries and administrative assistants (nearest published comparison)',
      annual: '$48,310 per year',
      hourly: '$23.23 per hour',
      parity: '$35.01 per hour',
      note: 'The US Bureau of Labor Statistics does not publish a separate virtual assistant category, and its pay data for this occupation excludes self-employed workers. It is a useful comparison for general administrative work, not for specialised VA services.',
      url: 'https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm',
    },
    rateTable: {
      head: ['Level', 'Typical range', 'Typical tasks'],
      rows: [
        ['General VA', '$15–30/hr', 'Inbox and calendar management, data entry, bookings, basic research'],
        ['Specialised VA', '$30–60/hr', 'Bookkeeping support, CRM and project management, social media, customer support'],
        ['Expert VA', '$60–100+/hr', 'Operations support, executive assistance, systems building, team coordination'],
        ['Monthly retainer, 10–20 hours', '$500–1,500', 'A fixed number of hours of agreed support'],
      ],
    },
    rateNote:
      'These are editorial estimates, not survey results. Rates vary widely by country and by client budget, and specialised skills move a VA into a different price band entirely.',
    worked: {
      caption:
        'A specialised VA who wants to take home $2,500 a month, with $200 of monthly business costs (software, internet, equipment, accounting) and $1,300 of personal costs. A VA billing 25 hours a week is common, since admin and client communication take unbilled time.',
      inputs: {
        desiredMonthlyIncome: 2500,
        monthlyBusinessExpenses: 200,
        monthlyPersonalExpenses: 1300,
        hoursPerWeek: 25,
        taxRate: 20,
        industry: 'other',
      },
    },
    sections: [
      {
        heading: 'How the rate bands work',
        blocks: [
          { type: 'p', text: 'The difference between a general VA and an expert one is not only experience. It is the scope of responsibility. Handling a calendar is a task, while owning an operations process or managing a client’s inbox, bookings and reporting is a role. Clients pay for the role, and a VA who can describe the outcomes they deliver can move up the bands.' },
          { type: 'p', text: 'Specialising is the most reliable way to raise income. A VA who supports podcast producers, property managers or coaches learns the tools and routines of that niche, and clients in that niche pay for the shorter learning curve.' },
        ],
      },
      {
        heading: 'Pricing a monthly retainer',
        blocks: [
          { type: 'p', text: 'Retainers suit VA work because the demand is recurring. The simplest structure is a fixed number of hours at a fixed monthly fee, calculated from your hourly rate.' },
          { type: 'formula', text: 'Monthly retainer = hours per month × hourly rate × (1 − retainer discount)' },
          {
            type: 'ul',
            items: [
              'Keep any retainer discount small and tied to something you receive, such as payment in advance or a longer commitment.',
              'State what happens to unused hours: they expire, roll over for one month, or are billed anyway.',
              'Set a response-time expectation so the client knows when to expect replies.',
              'Define what is outside the retainer, such as projects, and bill that separately.',
            ],
          },
        ],
      },
      {
        heading: 'Turning administrative pay data into a rate',
        blocks: [
          { type: 'p', text: 'The Bureau of Labor Statistics reports a median of $48,310 a year, or $23.23 an hour, for secretaries and administrative assistants in employment. For a self-employed VA billing 1,380 hours a year, matching that annual amount takes $35.01 an hour, about 1.5 times the employee figure, before business costs and tax.' },
          { type: 'callout', title: 'Why the comparison matters', text: 'A VA who charges the same hourly figure an employee would earn is giving away the value of paid leave, equipment, software, and the time spent finding and managing clients. The break-even rate in the calculator makes that gap visible.' },
        ],
      },
      {
        heading: 'Working with clients across time zones and currencies',
        blocks: [
          {
            type: 'ul',
            items: [
              'Quote in the currency you spend, or in a stable one, and say which exchange rate applies if you invoice in another.',
              'Agree working hours and overlap windows, so “available” does not become “always on”.',
              'Invoice monthly in advance for retainers and weekly for hourly work, to limit the amount of unpaid work outstanding.',
              'Keep a record of hours and tasks. It supports your invoices and shows clients the value delivered.',
            ],
          },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Charging for every hour worked but not counting the unbilled time for client messages and onboarding.',
              'Accepting a very low rate to win the first client, then finding it hard to raise.',
              'Offering broad “do anything” support with no stated scope, which invites constant new requests.',
              'Never reviewing rates. Raising them with new clients first is a straightforward way to test the market.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much do virtual assistants charge per hour?', a: 'Estimates range from about $15–30 for general administrative support to $60–100 or more for expert, operations-level work. Specialisation and responsibility explain most of the gap.' },
      { q: 'Should a VA charge by the hour or a monthly retainer?', a: 'Hourly suits irregular work, and a retainer suits steady demand. Many VAs start hourly and move clients onto retainers once the volume of work is clear.' },
      { q: 'How many hours can a VA realistically bill?', a: 'Often fewer than they work. Client communication, onboarding, invoicing and finding new clients are unbilled, so planning on fewer billable hours than working hours is sensible.' },
      { q: 'How do I raise my rates with existing clients?', a: 'Give notice, explain the change briefly, and offer to keep the current rate for a defined period. Raising rates for new clients first lets you test the market before touching existing relationships.' },
    ],
  },

  'seo-marketing': {
    slug: 'seo-marketing',
    h1: 'Freelance SEO and Marketing Rates',
    metaTitle: 'Freelance SEO and Digital Marketing Rates: Hourly and Monthly Retainer Pricing',
    metaDescription:
      'What freelance SEO consultants and digital marketers charge by the hour and per month, how to price audits and retainers, and how to scope marketing work when results are not guaranteed.',
    intro:
      'SEO and marketing freelancers face a pricing problem that designers and developers do not: the client’s result depends on factors outside the freelancer’s control, such as competition, budget, product and timing. That makes scoping and expectations as important as the rate itself. This page covers typical ranges, retainer structures and how to check a rate against pay data.',
    bls: {
      occupation: 'Market research analysts (nearest published comparison)',
      annual: '$78,760 per year',
      hourly: '$37.87 per hour',
      parity: '$57.07 per hour',
      note: 'The US Bureau of Labor Statistics has no separate category for SEO specialists. Market research analysts, whose pay data excludes self-employed workers, are the closest published comparison for analytical marketing work.',
      url: 'https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm',
    },
    rateTable: {
      head: ['Type of work', 'Typical range', 'Notes'],
      rows: [
        ['Hourly: junior', '$25–50/hr', 'Execution of a plan set by someone else'],
        ['Hourly: mid-level', '$60–120/hr', 'Owns audits, strategy and reporting'],
        ['Hourly: senior', '$120–200+/hr', 'Strategy, technical SEO and leadership'],
        ['SEO retainer (monthly)', '$1,000–5,000', 'Strategy, content direction, technical fixes, reporting'],
        ['Social media management (monthly)', '$1,500–4,000', 'Planning, posting, community and reporting'],
        ['Paid advertising management (monthly)', '$2,000–10,000', 'Often a flat fee or a percentage of ad spend'],
      ],
    },
    rateNote:
      'These are editorial estimates, not survey results. Retainer prices depend heavily on the size of the client, the competitiveness of their market and the amount of work expected each month.',
    worked: {
      caption:
        'A mid-level SEO consultant who wants to take home $4,000 a month, with $400 of monthly business costs (SEO software, reporting tools, website) and $1,900 of personal costs.',
      inputs: {
        desiredMonthlyIncome: 4000,
        monthlyBusinessExpenses: 400,
        monthlyPersonalExpenses: 1900,
        taxRate: 26,
        industry: 'marketing',
      },
    },
    sections: [
      {
        heading: 'Pricing work whose results you cannot guarantee',
        blocks: [
          { type: 'p', text: 'No honest SEO or marketing freelancer can guarantee rankings or sales. What you can price is the work: audits, fixes, content direction, campaign management, testing and reporting. Clients who understand this are easier to work with, and a proposal that says so clearly screens out those who expect guaranteed outcomes.' },
          { type: 'p', text: 'Agree on the measures of progress up front, such as technical issues resolved, pages published, tracked conversions and reporting cadence, and set realistic expectations for how long SEO takes to show results.' },
        ],
      },
      {
        heading: 'Common pricing structures',
        blocks: [
          {
            type: 'table',
            head: ['Structure', 'How it works', 'Best for'],
            rows: [
              ['One-off audit', 'Fixed fee for a documented review and prioritised recommendations', 'Clients who have developers or an in-house team to implement'],
              ['Monthly retainer', 'A fixed fee for an agreed set of activities and reporting', 'Ongoing SEO, content and social management'],
              ['Hourly or day rate', 'Time billed as worked', 'Consulting, training, one-off fixes'],
              ['Percentage of ad spend or flat management fee', 'Fee based on the budget managed', 'Paid advertising management'],
            ],
          },
          { type: 'p', text: 'Performance-based pricing, where fees depend on results, shifts risk to you and creates incentives to chase short-term metrics. Some freelancers offer a small variable element on top of a base fee, but a base fee that covers your costs and time should come first.' },
        ],
      },
      {
        heading: 'Turning analyst pay data into a rate',
        blocks: [
          { type: 'p', text: 'Market research analysts have a median pay of $78,760 a year, or $37.87 an hour over roughly 2,080 paid hours. For a freelancer billing 1,380 hours a year, matching that annual amount takes $57.07 an hour, about 1.5 times the employee figure, before costs, tax and profit. This is only a comparison, since SEO specialists are not a separate category in the data.' },
        ],
      },
      {
        heading: 'What a monthly retainer should state',
        blocks: [
          {
            type: 'ul',
            items: [
              'The activities included each month, such as audits, content briefs, link reviews, reporting and a strategy call.',
              'The hours or output expected, so the client can see what the fee covers.',
              'The reporting format and date, and which numbers will be tracked.',
              'Who implements changes. If the client must publish or approve content, delays on their side should not count against you.',
              'The notice period for ending the contract, which for SEO is often at least a month, since the work compounds over time.',
            ],
          },
        ],
      },
      {
        heading: 'Common pricing mistakes',
        blocks: [
          {
            type: 'ul',
            items: [
              'Promising specific rankings or traffic numbers, which exposes you to a dispute you cannot win.',
              'Pricing a retainer on the work you plan for month one and then absorbing the extra tasks that appear in month three.',
              'Underpricing audits. A thorough audit is a valuable document and takes many hours.',
              'Not tracking your hours per client, which hides which retainers are unprofitable.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much do freelance SEO consultants charge?', a: 'Estimates run from about $25–50 an hour for junior work to $120–200 or more for senior strategy, with monthly retainers commonly between $1,000 and $5,000 depending on the client and the scope.' },
      { q: 'Should SEO be priced hourly or on a retainer?', a: 'Retainers suit ongoing programmes because the work compounds over months. Hourly or one-off pricing suits audits, training and specific fixes.' },
      { q: 'Can I charge based on results?', a: 'You can, but results depend on factors you do not control. A base fee that covers your time, with any performance element added on top, protects you better than a fee that depends entirely on outcomes.' },
      { q: 'How long does SEO take to show results?', a: 'It varies by site and competition, and often takes months. Telling clients this at the proposal stage avoids disputes later.' },
    ],
  },
}

export const industrySlugs = Object.keys(industries)
