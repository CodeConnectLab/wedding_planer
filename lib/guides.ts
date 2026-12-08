import type { SiteImageKey } from './images';

// Content for the SEO / campaign landing pages served by app/[guide]/page.tsx.
// Market price figures are estimates from publicly published 2026 guides, not
// WAH Momentz quotes. Review them with the client at least once a year.

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  eyebrow: string;
  title: string; // the page <h1>
  metaTitle: string;
  description: string;
  keywords: string[];
  image: SiteImageKey;
  imageAlt: string;
  intro: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-plan-a-wedding-as-a-wedding-planner',
    eyebrow: 'For Planners',
    title: 'How to Plan a Wedding as a Wedding Planner',
    metaTitle: 'How to Plan a Wedding as a Wedding Planner: Step by Step',
    description:
      'A practical workflow for planning a client wedding: discovery, budget, venue, vendors, timelines, run sheets and on-the-day coordination.',
    keywords: ['how to plan a wedding as a wedding planner', 'wedding planning process', 'wedding planner workflow'],
    image: 'hero-mandap',
    imageAlt: 'Indian wedding ceremony under a floral mandap',
    intro: [
      'Planning your own celebration and planning one for a client are very different jobs. As a planner you manage other people’s money, family expectations and dozens of vendors, all against a date that cannot move.',
      'This is the order of work that keeps a wedding under control, from the first meeting to the last vendor payment.',
    ],
    sections: [
      {
        heading: '1. Run a thorough discovery meeting',
        paragraphs: ['Before suggesting anything, find out what the couple and both families actually want.'],
        bullets: [
          'Dates or muhurat options, city and guest count',
          'Functions to be held: roka, haldi, mehndi, sangeet, wedding, reception',
          'Total budget and who approves spending',
          'Non-negotiables, traditions and family sensitivities',
        ],
      },
      {
        heading: '2. Put the scope and budget in writing',
        paragraphs: [
          'Send a written proposal that states what you will handle, what you will not, your fee, the payment schedule and the cancellation terms. Then break the total budget into heads and keep a contingency of 5 to 10 percent.',
        ],
      },
      {
        heading: '3. Lock the venue, then the key vendors',
        paragraphs: [
          'The venue decides the layout, catering rules, sound timings and rooms, so it comes first. Book caterer, décor, photography and entertainment next, because good teams fill up early in peak season.',
        ],
        bullets: [
          'Compare at least two or three quotes on the same scope',
          'Check permissions, parking, power backup and wet-weather options',
          'Get every deliverable and payment date into a signed agreement',
        ],
      },
      {
        heading: '4. Build the timeline and run sheets',
        paragraphs: [
          'Create one master timeline for the months before the wedding and a minute-level run sheet for each function. Every line needs an owner, a phone number and a backup.',
        ],
      },
      {
        heading: '5. Coordinate the wedding days',
        bullets: [
          'Brief your team and all vendors before the first function',
          'Assign one coordinator to the couple and one to each family',
          'Keep an emergency kit and a cash float with a named custodian',
          'Solve problems quietly so the family only sees the celebration',
        ],
      },
      {
        heading: '6. Close out properly',
        paragraphs: [
          'Reconcile every invoice, confirm that rentals and gifts are accounted for, share a final statement with the family and ask for feedback while the memory is fresh.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How far ahead should a planner start?',
        a: 'We recommend 9 to 12 months for destination weddings and 6 to 9 months for weddings in Delhi NCR. Shorter timelines are possible when venues and vendors are available.',
      },
      {
        q: 'What is the most common planning mistake?',
        a: 'Confirming vendors before the budget and guest count are agreed. Both change almost every later decision.',
      },
    ],
    related: ['how-to-become-a-wedding-planner', 'wedding-planner-and-checklist', 'wedding-planner-expenses'],
  },
  {
    slug: 'how-much-does-a-wedding-planner-cost',
    eyebrow: 'Pricing',
    title: 'How Much Does a Wedding Planner Cost?',
    metaTitle: 'How Much Does a Wedding Planner Cost in India? (2026)',
    description:
      'Indicative 2026 wedding planner fees in India for full planning, partial planning and day-of coordination, and what to confirm before you book.',
    keywords: ['how much does a wedding planner cost', 'wedding planner fees India', 'wedding planner charges Delhi'],
    image: 'couple-celebration',
    imageAlt: 'Indian bride and groom celebrating',
    intro: [
      'The short answer: in India, full-service planners are commonly quoted at around 10 to 15 percent of the total wedding budget, or an equivalent flat fee. Smaller scopes cost less.',
      'The figures below are market estimates to help you budget. They are not a WAH Momentz price list. Your quote depends on your functions, guest count and city.',
    ],
    sections: [
      {
        heading: 'Indicative market fees (2026)',
        table: {
          head: ['Level of service', 'Typical market estimate'],
          rows: [
            ['Full planning, metro city', '₹2.5 lakh to ₹6 lakh, higher for large or luxury weddings'],
            ['Partial planning', '₹75,000 to ₹3 lakh'],
            ['Day-of coordination', '₹50,000 to ₹1.5 lakh for the main wedding day'],
            ['Percentage model', 'About 10 to 15% of the wedding budget; destination weddings may be higher'],
          ],
        },
        paragraphs: ['GST is often added on top of the planning fee, so ask whether a quote includes it.'],
      },
      {
        heading: 'What a full-planning fee usually covers',
        bullets: [
          'Concept, design direction and budgeting',
          'Venue shortlisting and booking',
          'Vendor selection, negotiation and management',
          'Guest hospitality, timelines and on-ground coordination',
        ],
      },
      {
        heading: 'What is usually not included',
        paragraphs: [
          'The planner’s fee pays for planning and management. Venue hire, food, décor, photography, entertainment, travel and permissions are separate costs.',
        ],
      },
      {
        heading: 'How WAH Momentz quotes',
        paragraphs: [
          'Every wedding is quoted individually based on the number of functions, guest count, destination and services required. After the first consultation we share a transparent, itemised proposal.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a wedding planner worth the fee?',
        a: 'For multi-function or destination weddings a planner saves considerable time and helps avoid costly mistakes. For a single small function, day-of coordination may be enough.',
      },
      {
        q: 'Can I hire a planner only for the wedding day?',
        a: 'Yes. We offer partial planning, décor-only and wedding-day coordination as well as full planning.',
      },
    ],
    related: ['wedding-planner-costs', 'wedding-planner-expenses', 'how-to-hire-a-wedding-planner'],
  },
  {
    slug: 'how-to-become-a-wedding-planner',
    eyebrow: 'Careers',
    title: 'How Can You Become a Wedding Planner?',
    metaTitle: 'How to Become a Wedding Planner in India: Skills and Steps',
    description:
      'How to start a career as a wedding planner: skills you need, ways to learn, building a portfolio, setting up your business and finding first clients.',
    keywords: ['how can you become a wedding planner', 'how to become a wedding planner in India', 'wedding planner career'],
    image: 'sangeet-ladies',
    imageAlt: 'Sangeet celebration at an Indian wedding',
    intro: [
      'There is no single licence or degree that makes someone a wedding planner. What matters is organisation, calm under pressure, a reliable vendor network and proof that you can deliver.',
    ],
    sections: [
      {
        heading: 'Skills you need',
        bullets: [
          'Budgeting and negotiation',
          'Clear communication with families and vendors',
          'Time management and problem solving',
          'An eye for design and a working knowledge of rituals and regional customs',
        ],
      },
      {
        heading: 'Step 1: Learn the work',
        paragraphs: [
          'Event management courses give you a base. Check the syllabus, faculty and placement record before paying. On-ground experience is what really teaches the job.',
        ],
      },
      {
        heading: 'Step 2: Work under an experienced team',
        paragraphs: [
          'Intern or freelance as a shadow, hospitality or production coordinator. You will learn how run sheets, vendor calls and last-minute changes work in real life.',
        ],
      },
      {
        heading: 'Step 3: Build a portfolio',
        paragraphs: [
          'Document the events you have worked on, with permission from clients and photographers, and state honestly what your role was.',
        ],
      },
      {
        heading: 'Step 4: Set up the business',
        bullets: [
          'Register the business and check your GST and local licence obligations with an accountant',
          'Prepare standard proposals, contracts and payment terms',
          'Build a vendor list across venues, catering, décor, photography and entertainment',
          'Put up a simple website and social profiles showing your work',
        ],
      },
      {
        heading: 'Step 5: Win your first clients',
        paragraphs: [
          'Start with intimate functions such as mehndi, haldi or anniversary parties. Deliver them well and referrals usually follow.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a degree?',
        a: 'No specific degree is required. Training helps, but clients mostly judge experience, references and how you communicate.',
      },
      {
        q: 'Is wedding planning seasonal?',
        a: 'Demand in North India peaks around the November to February muhurat dates, so plan your cash flow for quieter months.',
      },
    ],
    related: ['how-to-plan-a-wedding-as-a-wedding-planner', 'best-wedding-planner-book', 'wedding-planner-expenses'],
  },
  {
    slug: 'how-to-hire-a-wedding-planner',
    eyebrow: 'Hiring Guide',
    title: 'How to Hire a Wedding Planner',
    metaTitle: 'How to Hire a Wedding Planner: Questions and Checklist',
    description:
      'Choose the right wedding planner: set your budget, shortlist, ask the right questions, compare proposals and know what the contract must include.',
    keywords: ['how to hire a wedding planner', 'questions to ask a wedding planner', 'choose a wedding planner'],
    image: 'couple-palace-night',
    imageAlt: 'Bride and groom in front of a palace at night',
    intro: [
      'The right planner protects your budget, your time and your family’s peace of mind. Choose with the same care you would give the venue.',
    ],
    sections: [
      {
        heading: 'Before you start looking',
        bullets: [
          'Agree a realistic total budget with your families',
          'Note your dates, city, guest count and functions',
          'Decide whether you need full planning, partial planning or day-of coordination',
        ],
      },
      {
        heading: 'Questions to ask at the first meeting',
        bullets: [
          'How many weddings of our size and style have you handled?',
          'Who will be our point of contact, and who will be on site?',
          'How do you charge, and do you earn commission from vendors?',
          'How many weddings do you take on the same dates?',
          'What happens if a vendor cancels or the weather changes?',
          'Can we speak with past clients?',
        ],
      },
      {
        heading: 'What the contract should include',
        bullets: [
          'A clear list of services and exclusions',
          'Fee, taxes and payment schedule',
          'Cancellation and postponement terms',
          'Team size on each function day',
        ],
      },
      {
        heading: 'Warning signs',
        bullets: [
          'No written proposal or vague line items',
          'Pressure to pay the full amount in advance',
          'Unwillingness to share references',
          'Slow or unclear replies before you have even booked',
        ],
      },
    ],
    faqs: [
      {
        q: 'When should we hire the planner?',
        a: 'Ideally before booking the venue: 9 to 12 months ahead for destination weddings and 6 to 9 months for Delhi NCR.',
      },
      {
        q: 'Can we keep our own vendors?',
        a: 'Yes. We are happy to coordinate with vendors you already love and fill any gaps from our network.',
      },
    ],
    related: ['how-much-does-a-wedding-planner-cost', 'wedding-planners-in-delhi', 'wedding-planner-and-checklist'],
  },
  {
    slug: 'wedding-planners-in-delhi',
    eyebrow: 'Delhi NCR',
    title: 'Wedding Planners in Delhi',
    metaTitle: 'Wedding Planners in Delhi NCR | Full Wedding Planning',
    description:
      'WAH Momentz is a wedding planning studio in Rohini, New Delhi, offering full planning, décor, catering, photography and coordination across Delhi NCR.',
    keywords: ['wedding planners in delhi', 'wedding planner in Rohini', 'wedding planners Delhi NCR'],
    image: 'hero-grand-decor',
    imageAlt: 'Grand Indian wedding décor with chandeliers',
    intro: [
      'WAH Momentz is a wedding planning studio based in Rohini, New Delhi, planning celebrations since 2007. We handle everything from the first idea to the vidaai, across Delhi NCR and beyond.',
    ],
    sections: [
      {
        heading: 'What we plan for Delhi weddings',
        bullets: [
          'Venue selection: banquet halls, hotels, farmhouses and lawns',
          'Décor, mandap and lighting design',
          'Catering coordination and menu planning',
          'Photography and film',
          'Mehndi, beauty, sangeet entertainment and baraat',
          'Invitations, guest hospitality and on-ground coordination',
        ],
      },
      {
        heading: 'Traditions we work with',
        paragraphs: [
          'Punjabi, Marwari, Bengali, South Indian, Gujarati, Sikh, Muslim, Christian and interfaith ceremonies. We work closely with families and officiants so every custom is honoured.',
        ],
      },
      {
        heading: 'Planning around the Delhi season',
        paragraphs: [
          'Muhurat dates between November and February fill quickly. Book venues and key vendors early, and ask us about timing rules for sound and fireworks at your venue.',
        ],
      },
      {
        heading: 'Visit our office',
        paragraphs: [
          'H5, Sector 11, Rohini, New Delhi — 110085. Please call or message us to fix a time before visiting.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you plan weddings outside Delhi?',
        a: 'Yes. We plan destination weddings across India, including Udaipur, Jaipur, Jodhpur, Goa, Kerala and Rishikesh, as well as select international destinations.',
      },
      {
        q: 'How early should we book for a Delhi wedding?',
        a: 'We recommend 6 to 9 months. We also take shorter timelines when availability allows.',
      },
    ],
    related: ['how-to-hire-a-wedding-planner', 'how-much-does-a-wedding-planner-cost', 'wedding-planner-and-checklist'],
  },
  {
    slug: 'wedding-planner-and-checklist',
    eyebrow: 'Checklist',
    title: 'Wedding Planner and Checklist',
    metaTitle: 'Indian Wedding Planning Checklist: Month by Month',
    description:
      'A month-by-month Indian wedding checklist covering budget, venue, vendors, outfits, invitations, guest travel and the final week.',
    keywords: ['wedding planner and checklist', 'Indian wedding checklist', 'wedding planning timeline'],
    image: 'mehndi-closeup',
    imageAlt: 'Bridal mehndi on both hands',
    intro: ['Use this checklist to see what needs doing and when. Shift items earlier for destination or peak-season weddings.'],
    sections: [
      {
        heading: '12 to 9 months before',
        bullets: ['Set the budget and guest count', 'Shortlist dates with your families', 'Book the planner and venue', 'Decide the functions'],
      },
      {
        heading: '9 to 6 months before',
        bullets: ['Book caterer, décor, photography and film', 'Finalise the theme and colour palette', 'Start outfit and jewellery shopping', 'Block guest rooms for outstation guests'],
      },
      {
        heading: '6 to 3 months before',
        bullets: ['Book mehndi artist, makeup artist and entertainment', 'Design and order invitations', 'Plan the honeymoon and check passports and visas', 'Do the catering tasting'],
      },
      {
        heading: '3 to 1 month before',
        bullets: ['Send invitations and track RSVPs', 'Confirm travel and transport', 'Complete outfit trials', 'Start sangeet rehearsals', 'Check legal marriage registration documents'],
      },
      {
        heading: 'Final week',
        bullets: ['Confirm every vendor and arrival time', 'Share the run sheet with family coordinators', 'Prepare payments and envelopes', 'Pack an emergency kit', 'Rest well'],
      },
    ],
    faqs: [
      {
        q: 'What should be booked first?',
        a: 'Fix the budget and guest count, then book the venue. Most other bookings depend on those three.',
      },
      {
        q: 'Can the checklist work for a short timeline?',
        a: 'Yes. Book the venue, caterer, décor and photographer first, and be flexible on dates.',
      },
    ],
    related: ['how-to-plan-a-wedding-as-a-wedding-planner', 'wedding-planner-expenses', 'best-wedding-planner-book'],
  },
  {
    slug: 'wedding-planner-costs',
    eyebrow: 'Fee Models',
    title: 'Wedding Planner Costs: What Changes the Price',
    metaTitle: 'Wedding Planner Costs: Fee Models and Price Factors',
    description:
      'Why planner quotes differ: flat fee, percentage and hourly models compared, the factors that raise or lower costs, and how to compare proposals.',
    keywords: ['wedding planner costs', 'wedding planner fee structure', 'wedding planner packages'],
    image: 'decor-floral-stage',
    imageAlt: 'Floral wedding stage',
    intro: [
      'Two planners can quote very different amounts for what sounds like the same wedding. The difference usually lies in the fee model and the scope.',
    ],
    sections: [
      {
        heading: 'Common fee models',
        table: {
          head: ['Model', 'How it works', 'Good when'],
          rows: [
            ['Flat fee', 'One agreed amount for a defined scope', 'Your functions and guest count are settled'],
            ['Percentage', 'A share of the wedding spend', 'The scope is large and still evolving'],
            ['Per function or day', 'Charged for each event covered', 'You only need help with some functions'],
            ['Hourly consultation', 'Paid advice, you manage vendors', 'You want guidance rather than management'],
          ],
        },
      },
      {
        heading: 'Factors that raise the cost',
        bullets: ['More functions and more days', 'Larger guest lists', 'Destination venues, travel and stays for the team', 'Short notice or peak muhurat dates', 'Custom fabrication and complex production'],
      },
      {
        heading: 'Ways to control it',
        bullets: ['Combine smaller functions', 'Trim the guest list', 'Choose off-peak dates', 'Take partial planning if family members can handle some work'],
      },
      {
        heading: 'Compare proposals fairly',
        paragraphs: [
          'Put quotes side by side and check taxes, team size, number of site visits, vendor commissions and what happens if the date changes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a percentage fee better than a flat fee?',
        a: 'Neither is always better. A flat fee is predictable; a percentage moves with your spending. Ask which spends it is calculated on.',
      },
      {
        q: 'Are there hidden charges?',
        a: 'Ask for an itemised proposal. WAH Momentz shares a transparent, itemised proposal after the first consultation.',
      },
    ],
    related: ['how-much-does-a-wedding-planner-cost', 'wedding-planner-expenses', 'how-to-hire-a-wedding-planner'],
  },
  {
    slug: 'best-wedding-planner-book',
    eyebrow: 'Reading List',
    title: 'Best Wedding Planner Book: Our Shortlist',
    metaTitle: 'Best Wedding Planner Books to Stay Organised',
    description:
      'Well-known wedding planner books and organisers, who each one suits, and how to adapt them for an Indian multi-function wedding.',
    keywords: ['best wedding planner book', 'wedding planner organiser book', 'wedding planning books'],
    image: 'invitation-suite',
    imageAlt: 'Wedding stationery and invitation suite',
    intro: [
      'A good planner book keeps budgets, contacts and deadlines in one place. These are widely recommended titles. Check the latest edition and price with your bookseller.',
    ],
    sections: [
      {
        heading: 'The Wedding Planner & Organizer by Mindy Weiss',
        paragraphs: ['Suits couples who like a structured organiser with worksheets and space to record vendor details.'],
      },
      {
        heading: 'The Wedding Book by Mindy Weiss',
        paragraphs: ['Suits readers who want detailed explanations of each decision before filling in plans.'],
      },
      {
        heading: 'The Knot Ultimate Wedding Planner & Organizer',
        paragraphs: ['Suits couples who want checklists, worksheets and a timeline in one organiser.'],
      },
      {
        heading: 'A Practical Wedding Planner by Meg Keene',
        paragraphs: ['Suits couples who want to keep planning realistic and focused on what matters to them.'],
      },
      {
        heading: 'Adapting them for an Indian wedding',
        paragraphs: ['These books are written mainly for Western weddings. Add your own pages for:'],
        bullets: [
          'Muhurat and ritual timings',
          'Separate budgets and guest lists for haldi, mehndi, sangeet, wedding and reception',
          'Outfits and jewellery for each function',
          'Outstation guest rooms and transport',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a book enough to plan a wedding?',
        a: 'It helps you stay organised. Vendor negotiation and on-the-day coordination still need people who can act.',
      },
      {
        q: 'Is there a free alternative?',
        a: 'Our month-by-month Indian wedding checklist is a free starting point.',
      },
    ],
    related: ['wedding-planner-and-checklist', 'how-to-plan-a-wedding-as-a-wedding-planner', 'how-to-become-a-wedding-planner'],
  },
  {
    slug: 'wedding-planner-expenses',
    eyebrow: 'Budgeting',
    title: 'Wedding Planner Expenses: Budget the Whole Wedding',
    metaTitle: 'Wedding Expenses Planner: Budget Breakdown and Hidden Costs',
    description:
      'Plan wedding expenses head by head: a sample percentage split, commonly missed costs and a simple way to track payments.',
    keywords: ['wedding planner expenses', 'wedding budget breakdown', 'Indian wedding expenses'],
    image: 'catering-thalis',
    imageAlt: 'Indian wedding catering thalis',
    intro: [
      'The planner’s fee is only one line in a wedding budget. Listing every expense early is the surest way to avoid surprises.',
    ],
    sections: [
      {
        heading: 'A sample budget split',
        paragraphs: ['Treat this as a starting point and move money towards what matters most to you. Jewellery is usually budgeted separately.'],
        table: {
          head: ['Expense head', 'Rough share'],
          rows: [
            ['Venue and catering', '40–50%'],
            ['Décor and lighting', '12–18%'],
            ['Photography and film', '8–10%'],
            ['Outfits, makeup and mehndi', '8–10%'],
            ['Planning and coordination', '8–12%'],
            ['Entertainment', '5–8%'],
            ['Invitations and gifts', '3–5%'],
            ['Contingency', '5–10%'],
          ],
        },
      },
      {
        heading: 'Commonly missed expenses',
        bullets: ['GST and service charges', 'Permissions, music licences and security', 'Generator backup and overtime charges', 'Guest transport and extra rooms', 'Vendor meals, travel and tips'],
      },
      {
        heading: 'Track it simply',
        paragraphs: [
          'Keep one sheet with the budgeted amount, agreed amount, advance paid, balance and due date for every vendor. Update it after each payment.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much contingency should we keep?',
        a: 'Keep 5 to 10 percent aside for last-minute guests, changes and charges you did not expect.',
      },
      {
        q: 'Do the percentages always add up the same way?',
        a: 'No. Destination weddings, for example, spend far more on travel and stays. Use the split only as a first draft.',
      },
    ],
    related: ['wedding-planner-costs', 'how-much-does-a-wedding-planner-cost', 'wedding-planner-and-checklist'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
