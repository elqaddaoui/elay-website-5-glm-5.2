export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
  avatar: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Elay Digital didn’t just redesign our site — they rebuilt our growth engine. Mobile conversion jumped 62% in the first quarter after launch.',
    name: 'Yasmine El Fassi',
    role: 'Head of Digital',
    company: 'Nexus Retail Group',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'The identity they crafted for Aura is the reason we’re on shelf in 240 stores. Every detail feels considered and timeless.',
    name: 'Karim Benali',
    role: 'Founder',
    company: 'Aura Beauty Co.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Their motion reel opened three festival selections for us. The craft is on another level — frame-for-frame precision with real weight.',
    name: 'Sofia Marchetti',
    role: 'Creative Director',
    company: 'Atlas Studios',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a32d82b8d7?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't4',
    quote:
      'Our boutique hotel won “Best New” and hit 94% occupancy in one quarter. Elay understood the craft heritage and made it feel modern.',
    name: 'Omar Tahiri',
    role: 'General Manager',
    company: 'Lumen Hospitality',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
]
