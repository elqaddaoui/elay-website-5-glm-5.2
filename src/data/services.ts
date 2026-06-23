import {
  MonitorSmartphone,
  Share2,
  Clapperboard,
  Sofa,
  PenTool,
  Aperture,
  type LucideIcon,
} from 'lucide-react'

export interface Service {
  id: string
  title: string
  icon: LucideIcon
  short: string
  description: string
  deliverables: string[]
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Design',
    icon: MonitorSmartphone,
    short: 'High-conversion websites & web apps.',
    description:
      'We design and build fast, responsive, conversion-focused websites and web apps — from headless commerce to product marketing sites.',
    deliverables: [
      'UX strategy & wireframes',
      'UI design system',
      'Headless development',
      'Performance & SEO',
    ],
  },
  {
    id: 'social',
    title: 'Social Media',
    icon: Share2,
    short: 'Thumb-stopping content & campaigns.',
    description:
      'Full-funnel social media management — content strategy, scroll-stopping creative, community management, and paid amplification.',
    deliverables: [
      'Content strategy',
      'Daily creative production',
      'Community management',
      'Paid social campaigns',
    ],
  },
  {
    id: 'motion',
    title: 'Motion',
    icon: Clapperboard,
    short: 'Animation, reels & title sequences.',
    description:
      'Kinetic type, 2D/3D animation, brand reels, and title sequences crafted frame-for-frame with synced sound design.',
    deliverables: [
      'Brand reels & station IDs',
      '2D & 3D animation',
      'Product motion demos',
      'Sound design',
    ],
  },
  {
    id: 'interior',
    title: 'Interior',
    icon: Sofa,
    short: 'Spatial brand experiences.',
    description:
      'We design interiors and spatial brand experiences — from boutique hospitality to retail flagships — pairing local craft with modern calm.',
    deliverables: [
      'Spatial concept & layout',
      'Material & lighting design',
      'Wayfinding & signage',
      'Brand environment',
    ],
  },
  {
    id: 'branding',
    title: 'Branding',
    icon: PenTool,
    short: 'Identity systems that scale.',
    description:
      'End-to-end identity systems — naming, logo, typography, color, packaging, and brand guidelines that scale from a 15ml bottle to a billboard.',
    deliverables: [
      'Brand strategy & naming',
      'Logo & identity system',
      'Packaging design',
      'Brand guidelines',
    ],
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Aperture,
    short: 'Immersive & interactive design.',
    description:
      'Interactive installations, AR experiences, and immersive web — where brand meets technology in memorable, shareable moments.',
    deliverables: [
      'Interactive web experiences',
      'AR & immersive concepts',
      'Event activations',
      'Prototyping & R&D',
    ],
  },
]
