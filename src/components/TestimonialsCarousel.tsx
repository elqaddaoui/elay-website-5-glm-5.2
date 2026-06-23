import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../data/testimonials'

export function TestimonialsCarousel() {
  return (
    <div className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
      {testimonials.map((t, i) => (
        <motion.figure
          key={t.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
          className="card-surface w-[88%] shrink-0 snap-center p-7 md:w-[48%] lg:w-[31%]"
        >
          <div className="mb-4 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }).map((_, s) => (
              <Star key={s} size={15} className="fill-electric text-electric" />
            ))}
          </div>
          <blockquote className="text-sm leading-relaxed text-white/75 md:text-base">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
            <img
              src={t.avatar}
              alt={t.name}
              className="h-11 w-11 rounded-full object-cover ring-2 ring-electric/30"
              loading="lazy"
            />
            <div>
              <p className="text-sm font-semibold text-white">{t.name}</p>
              <p className="text-xs text-white/50">
                {t.role} · {t.company}
              </p>
            </div>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  )
}
