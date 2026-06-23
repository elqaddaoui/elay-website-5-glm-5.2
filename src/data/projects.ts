export type Category =
  | 'Web Design'
  | 'Social Media'
  | 'Motion'
  | 'Interior'
  | 'Branding'

export interface Project {
  id: string
  name: string
  client: string
  category: Category
  year: string
  image: string
  /** short tagline shown on the card */
  tagline: string
  caseStudy: {
    challenge: string
    solution: string
    result: string
    gallery: string[]
  }
}

export const categories: ('All' | Category)[] = [
  'All',
  'Web Design',
  'Social Media',
  'Motion',
  'Interior',
  'Branding',
]

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Nexus Commerce',
    client: 'Nexus Retail Group',
    category: 'Web Design',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A headless e-commerce experience built for speed and conversion.',
    caseStudy: {
      challenge:
        'Nexus Retail Group was losing nearly 40% of mobile shoppers to a slow, fragmented checkout. Their legacy platform made every campaign launch a multi-week engineering effort.',
      solution:
        'We rebuilt the storefront on a headless architecture with a component-driven design system, sub-second page loads, and a one-tap checkout. A custom CMS lets the marketing team ship landing pages in minutes.',
      result:
        '+62% mobile conversion, -54% bounce rate, and a 3.2x faster average page load across the catalog.',
      gallery: [
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p2',
    name: 'Aura Skincare',
    client: 'Aura Beauty Co.',
    category: 'Branding',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A clean, clinical-yet-warm identity for a modern skincare label.',
    caseStudy: {
      challenge:
        'Aura Beauty needed to stand on shelf next to clinical giants while still feeling approachable for a younger Gen-Z audience buying their first serum.',
      solution:
        'We crafted a flexible identity system — a soft serif wordmark, a tactile pastel palette, and a packaging grammar that scales from a 15ml bottle to a billboard without losing its calm.',
      result:
        'Sold out the first production run in 11 days and landed placement in 240+ concept stores within six months.',
      gallery: [
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p3',
    name: 'Pulse Campaign',
    client: 'Pulse Fitness',
    category: 'Social Media',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac2938?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A 30-day social campaign that turned scrollers into members.',
    caseStudy: {
      challenge:
        'Pulse Fitness had a great studio but a flat social presence. Engagement was under 1% and sign-ups from social were nearly zero.',
      solution:
        'We ran a 30-day content sprint — daily motion posts, member transformation stories, and a challenge hashtag with weekly live workouts. Every asset was designed for thumb-stop motion.',
      result:
        '+840% engagement, 22k new followers, and 412 trial sign-ups converting to 168 paid members.',
      gallery: [
        'https://images.unsplash.com/photo-1517836357463-d25dfeac2938?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1540497077202-7c9a348b6f48?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p4',
    name: 'Kinetic Reel',
    client: 'Atlas Studios',
    category: 'Motion',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A title-sequence reel blending 2D animation with 3D type.',
    caseStudy: {
      challenge:
        'Atlas Studios wanted a signature motion reel to anchor their pitch deck — something that felt premium enough to open a feature film.',
      solution:
        'We designed a 90-second kinetic reel mixing cel animation, 3D extruded type, and sound design synced frame-for-frame. Every transition was hand-keyed for tactile weight.',
      result:
        'The reel became the opening of three festival selections and helped Atlas close a 7-figure distribution deal.',
      gallery: [
        'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1598550880863-4f162c6f0a8e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p5',
    name: 'Maison Lumen',
    client: 'Lumen Hospitality',
    category: 'Interior',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A boutique hotel interior blending Moroccan craft with modern calm.',
    caseStudy: {
      challenge:
        'Lumen Hospitality wanted a 24-room boutique hotel that felt rooted in Casablanca’s craft heritage but read as a contemporary luxury escape.',
      solution:
        'We designed the spatial identity — from a brass-and-tadelakt lobby to custom lighting — pairing local artisans with minimalist layouts. The brand extended into wayfinding and room collateral.',
      result:
        'Named “Best New Boutique Hotel” by a regional travel awards body and hit 94% occupancy in the first quarter.',
      gallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1611892440504-42a792e24d52?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p6',
    name: 'Vertex Fintech',
    client: 'Vertex Pay',
    category: 'Web Design',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A trust-first product site for a B2B payments platform.',
    caseStudy: {
      challenge:
        'Vertex Pay’s product was powerful but their site buried it under jargon. Enterprise buyers bounced before understanding the value.',
      solution:
        'We re-architected the narrative around outcomes, with interactive product demos, a clear pricing matrix, and a compliance-grade visual language that signals security without feeling sterile.',
      result:
        '+38% demo requests and a 2.1x lift in qualified enterprise pipeline within two quarters.',
      gallery: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p7',
    name: 'Solstice FM',
    client: 'Solstice Radio',
    category: 'Motion',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1590600662936-6fcccceee9b3?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Animated station IDs rendered in liquid metal & sound waves.',
    caseStudy: {
      challenge:
        'Solstice Radio needed a fresh set of station IDs that could live on air, on social, and on large screens at events — all from one design language.',
      solution:
        'We built a modular motion system around liquid-metal forms and reactive sound-wave visualizers, rendered in 16:9, 9:16, and 1:1 from a single source.',
      result:
        'The IDs aired 1,200+ times in the first month and the vertical cuts drove a 5x increase in social shares.',
      gallery: [
        'https://images.unsplash.com/photo-1590600662936-6fcccceee9b3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p8',
    name: 'Orbit Coffee',
    client: 'Orbit Roasters',
    category: 'Branding',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1442512543430-3661f419be3f?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A playful identity system for a third-wave coffee roaster.',
    caseStudy: {
      challenge:
        'Orbit Roasters wanted to feel scientific and obsessive about sourcing, without becoming cold or intimidating to everyday coffee drinkers.',
      solution:
        'We created a circular “orbit” logo grammar, a warm earth palette, and a packaging range where each origin gets its own orbital diagram and tasting notes.',
      result:
        'Wholesale accounts grew from 9 to 47 cafés and DTC subscription revenue tripled in year one.',
      gallery: [
        'https://images.unsplash.com/photo-1442512543430-3661f419be3f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1447933601403-2c1faac7e3f6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p9',
    name: 'Floret Eatery',
    client: 'Floret Group',
    category: 'Interior',
    year: '2023',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad5c7c?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A plant-forward restaurant interior with living walls & warm oak.',
    caseStudy: {
      challenge:
        'Floret Group needed a flagship restaurant that doubled as an Instagrammable venue and a calm, comfortable dining room for repeat locals.',
      solution:
        'We designed the interior and brand environment together — living plant walls, warm oak banquettes, and a custom lighting scheme that shifts from lunch-bright to dinner-intimate.',
      result:
        'Ranked #1 on local “most beautiful restaurants” lists and saw a 60% increase in weekend covers.',
      gallery: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad5c7c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1466978913421-dad2ebd01d19?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
  {
    id: 'p10',
    name: 'Drift Surf Co.',
    client: 'Drift Apparel',
    category: 'Social Media',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A community-led social launch for a coastal apparel brand.',
    caseStudy: {
      challenge:
        'Drift Apparel was entering a crowded surf-wear market with zero following and a tight launch budget.',
      solution:
        'We built a community-first launch — seeding product with 30 local surfers, capturing UGC, and running a “First Wave” storytelling series across Reels and Stories.',
      result:
        '12k followers at launch, a sold-out first drop in 6 hours, and a 6.8% engagement rate sustained post-launch.',
      gallery: [
        'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502916205-1eb1f0aab7c5?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1490113112233-57d3b70b8c97?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502163140156-7c68846079f1?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  },
]
