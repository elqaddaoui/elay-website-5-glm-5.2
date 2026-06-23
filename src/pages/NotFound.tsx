import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 bg-radial-glow" aria-hidden="true" />

      <div className="relative text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="font-display text-[7rem] font-bold leading-none text-gradient-blue md:text-[12rem]"
        >
          404
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-4xl"
        >
          This page drifted off-canvas.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-4 max-w-md text-white/55"
        >
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/" className="btn-primary text-base">
            <Home size={18} /> Back home
          </Link>
          <Link to="/portfolio" className="btn-ghost text-base">
            <ArrowLeft size={18} /> View portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
