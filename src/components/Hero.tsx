import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { WordCycler } from './WordCycler'
import { heroWords } from '../data/site'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
      aria-label="Hero"
    >
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-radial-glow" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-electric/10 blur-[120px]" aria-hidden="true" />

      <div className="container-px relative mx-auto w-full max-w-7xl">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur"
          >
            <Sparkles size={13} className="text-electric" />
            Award-winning creative agency
          </motion.div>

          <h1 className="font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              We craft
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              <WordCycler words={heroWords} className="font-bold" />
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block text-gradient"
            >
              that moves people.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/55 md:text-lg"
          >
            Elay Digital is a Casablanca-based creative studio designing brands, building
            digital experiences, and crafting motion for ambitious companies worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/portfolio" className="btn-primary text-base">
              View our work <ArrowUpRight size={18} />
            </Link>
            <Link to="/contact" className="btn-ghost text-base">
              Start a project
            </Link>
          </motion.div>

          {/* mini stats */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-14 flex gap-10 sm:gap-14"
          >
            {[
              { v: '120+', l: 'Projects' },
              { v: '48', l: 'Awards' },
              { v: '8yrs', l: 'Crafting' },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-semibold text-white md:text-3xl">
                  {s.v}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-white/40">
                  {s.l}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
