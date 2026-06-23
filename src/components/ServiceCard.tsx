import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TiltCard } from './TiltCard'
import type { Service } from '../data/services'

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000"
    >
      <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-electric/40 md:p-8">
        {/* glow blob */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-electric/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex h-full flex-col" style={{ transform: 'translateZ(40px)' }}>
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
            <Icon size={22} />
          </div>

          <h3 className="font-display text-xl font-semibold tracking-tight text-white">
            {service.title}
          </h3>
          <p className="mt-2 text-sm text-white/55">{service.short}</p>

          <ul className="mt-5 space-y-2">
            {service.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-center gap-2 text-xs text-white/45"
              >
                <span className="h-1 w-1 rounded-full bg-electric" />
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-electric-light opacity-0 transition-all duration-300 group-hover:opacity-100">
            Learn more <ArrowUpRight size={15} />
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
