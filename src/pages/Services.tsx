import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Reveal } from '../components/Reveal'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-gradient-blue">stand out</span>
          </>
        }
        description="Six disciplines under one roof. Whether you need a full brand system or a single motion reel, we bring the same obsessive craft."
      />

      {/* Services grid */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed services */}
      <section className="section-py bg-ink-300">
        <div className="container-px mx-auto max-w-7xl space-y-6">
          {services.slice(0, 4).map((service, i) => {
            const Icon = service.icon
            const reversed = i % 2 === 1
            return (
              <Reveal key={service.id}>
                <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:grid-cols-2 md:p-10">
                  <div className={reversed ? 'md:order-2' : ''}>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">
                      {service.description}
                    </p>
                  </div>
                  <ul className={`grid gap-3 sm:grid-cols-2 ${reversed ? 'md:order-1' : ''}`}>
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/70"
                      >
                        <Check size={16} className="mt-0.5 shrink-0 text-electric" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="Process"
            title={
              <>
                From brief to <span className="text-gradient-blue">launch</span>
              </>
            }
            description="A clear, collaborative process that keeps you in the loop at every step."
            className="mb-16"
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-ink-300">
        <div className="container-px mx-auto max-w-5xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl font-semibold tracking-tight md:text-5xl"
          >
            Not sure which service you need?
          </motion.h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">
            Tell us your goal and we’ll recommend the right scope — no pressure, no jargon.
          </p>
          <Link to="/contact" className="btn-primary mt-8 text-base">
            Book a call <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
