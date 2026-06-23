import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden pt-36 pb-12 md:pt-44 md:pb-16">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 bg-radial-glow" aria-hidden="true" />
      <div className="container-px relative mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-electric" /> {eyebrow}
          </p>
        </Reveal>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        {description && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/55 md:text-lg">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  )
}
