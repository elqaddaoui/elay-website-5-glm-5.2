import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { processSteps } from '../data/site'

export function ProcessTimeline() {
  return (
    <div className="relative">
      {/* vertical line on mobile / horizontal rail on desktop */}
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-electric/40 via-white/10 to-transparent md:left-0 md:top-1/2 md:h-px md:w-full md:bg-gradient-to-r" aria-hidden="true" />

      <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
        {processSteps.map((step, i) => (
          <motion.li
            key={step.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="relative pl-12 md:pl-0 md:text-center"
          >
            {/* node */}
            <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-electric/40 bg-ink text-xs font-bold text-electric-light md:relative md:mx-auto md:mb-5">
              {step.step}
            </span>
            <div className="md:px-2">
              <h3 className="font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {step.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mt-12 text-center">
        <Link to="/services" className="btn-ghost">
          See how we work
        </Link>
      </div>
    </div>
  )
}
