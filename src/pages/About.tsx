import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Target, Eye, Heart } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { TestimonialsCarousel } from '../components/TestimonialsCarousel'
import { stats } from '../data/site'

const values = [
  {
    icon: Target,
    title: 'Craft over shortcuts',
    text: 'We obsess over the details others skip. Every pixel, frame, and material choice is intentional.',
  },
  {
    icon: Eye,
    title: 'Strategy first',
    text: 'Beautiful work that doesn’t move the needle is decoration. We start with outcomes.',
  },
  {
    icon: Heart,
    title: 'Genuine partnership',
    text: 'We treat your goals as our own — transparent, collaborative, and invested in your win.',
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            A studio built on <span className="text-gradient-blue">craft</span>
          </>
        }
        description="Elay Digital is a Casablanca-based creative agency founded in 2017. We’re a small, senior team of designers, motion artists, and developers who believe great work comes from deep care."
      />

      {/* Story + image */}
      <section className="section-py">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1497366811353-678bb7d9a01e?auto=format&fit=crop&w=1200&q=80"
                alt="Elay Digital studio workspace"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  From a two-person desk to an <span className="text-gradient-blue">award-winning</span> team
                </>
              }
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/60 md:text-base">
              <p>
                What started as a freelance design practice in 2017 has grown into a
                15-person studio working with brands across Europe, Africa, and the Middle
                East. We stayed small on purpose — senior people, end-to-end ownership, no
                handoffs to junior teams.
              </p>
              <p>
                We’re based in Casablanca but our work travels. We’ve shipped projects for
                fintech, hospitality, beauty, fitness, and film — and we bring the same
                craft-led approach to every brief, big or small.
              </p>
            </div>
            <Link to="/contact" className="btn-primary mt-8 text-base">
              Work with us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-ink-300 py-16">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-4xl font-bold text-gradient-blue md:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-white/45 md:text-sm">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="What we believe"
            title={
              <>
                Three values, <span className="text-gradient-blue">no compromises</span>
              </>
            }
            className="mb-14"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <Reveal key={v.title} delay={i * 0.1}>
                  <div className="card-surface h-full p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{v.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-py bg-ink-300">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="In their words"
            title={
              <>
                What clients <span className="text-gradient-blue">say</span>
              </>
            }
            className="mb-14"
          />
          <TestimonialsCarousel />
        </div>
      </section>
    </>
  )
}
