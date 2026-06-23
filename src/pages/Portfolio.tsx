import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { CardStackCarousel } from '../components/CardStackCarousel'
import { ClientsMarquee } from '../components/ClientsMarquee'

export default function Portfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Work we’re <span className="text-gradient-blue">proud</span> of
          </>
        }
        description="A 3D stack of selected projects across web, brand, motion, social, and interior. Filter, drag, and click any card to dive into the full case study."
      />

      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <CardStackCarousel />
        </div>
      </section>

      <section className="border-y border-white/10 py-10" aria-label="Clients">
        <div className="container-px mx-auto mb-6 max-w-7xl">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-white/35">
            Brands we’ve partnered with
          </p>
        </div>
        <ClientsMarquee />
      </section>

      <section className="section-py text-center">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Your project could be next.
          </h2>
          <Link to="/contact" className="btn-primary mt-8 text-base">
            Start a project <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
