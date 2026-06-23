import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Hero } from '../components/Hero'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'
import { CardStackCarousel } from '../components/CardStackCarousel'
import { ClientsMarquee } from '../components/ClientsMarquee'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { TestimonialsCarousel } from '../components/TestimonialsCarousel'
import { Reveal } from '../components/Reveal'
import { services } from '../data/services'

export default function Home() {
  return (
    <>
      <Hero />

      {/* Clients marquee */}
      <section className="border-y border-white/10 py-10" aria-label="Clients">
        <div className="container-px mx-auto mb-6 max-w-7xl">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-white/35">
            Trusted by ambitious brands
          </p>
        </div>
        <ClientsMarquee />
      </section>

      {/* Services */}
      <section id="services" className="section-py relative overflow-hidden">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Services built to <span className="text-gradient-blue">scale</span> your
                brand
              </>
            }
            description="Six disciplines, one studio. From strategy to pixel to launch — we cover the full creative spectrum."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured portfolio teaser — mini 3D stack */}
      <section className="section-py relative overflow-hidden bg-ink-300">
        <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-electric/10 blur-[140px]" aria-hidden="true" />
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title={
                <>
                  Featured <span className="text-gradient-blue">projects</span>
                </>
              }
              description="A glimpse of recent work. Drag, swipe, or use the arrows to explore the stack."
            />
            <Link to="/portfolio" className="btn-ghost shrink-0">
              View all <ArrowUpRight size={16} />
            </Link>
          </div>
          <CardStackCarousel limit={6} />
        </div>
      </section>

      {/* Process timeline */}
      <section className="section-py relative">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title={
              <>
                A process that <span className="text-gradient-blue">delivers</span>
              </>
            }
            description="Four focused phases that take you from blank page to polished launch."
            className="mb-16"
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-py relative overflow-hidden bg-ink-300">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Kind words"
            title={
              <>
                Loved by <span className="text-gradient-blue">clients</span>
              </>
            }
            description="Don’t take our word for it — here’s what partners say about working with us."
            className="mb-14"
          />
          <TestimonialsCarousel />
        </div>
      </section>

      {/* CTA */}
      <section className="section-py relative overflow-hidden">
        <div className="container-px mx-auto max-w-5xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-electric/20 via-ink-100 to-ink-100 p-10 text-center md:p-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-electric/30 blur-[100px]" aria-hidden="true" />
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
              >
                Let’s create something <span className="text-gradient-blue">unforgettable</span>.
              </motion.h2>
              <p className="relative mx-auto mt-5 max-w-xl text-white/60">
                Tell us about your brand, your goals, and your timeline. We’ll bring the craft.
              </p>
              <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary text-base">
                  Start a project <ArrowUpRight size={18} />
                </Link>
                <Link to="/portfolio" className="btn-ghost text-base">
                  See our work
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
