import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const navigate = useNavigate()

  // Lock scroll + escape to close
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/80 px-4 py-10 backdrop-blur-md sm:px-6 md:items-center md:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink-100 shadow-card"
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur transition-colors hover:bg-electric"
            >
              <X size={18} />
            </button>

            {/* Hero image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-100 via-ink-100/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <span className="inline-flex rounded-full bg-electric/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-electric-light ring-1 ring-electric/30">
                  {project.category}
                </span>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  {project.name}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              {/* Meta */}
              <div className="mb-8 grid grid-cols-2 gap-4 border-b border-white/10 pb-6 sm:grid-cols-4">
                <Meta label="Client" value={project.client} />
                <Meta label="Category" value={project.category} />
                <Meta label="Year" value={project.year} />
                <Meta label="Project" value={project.name} />
              </div>

              {/* Case study */}
              <div className="grid gap-6 md:grid-cols-3">
                <CaseBlock title="Challenge" text={project.caseStudy.challenge} />
                <CaseBlock title="Solution" text={project.caseStudy.solution} />
                <CaseBlock title="Result" text={project.caseStudy.result} highlight />
              </div>

              {/* Gallery */}
              <div className="mt-8">
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Gallery
                </h4>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {project.caseStudy.gallery.map((src, i) => (
                    <div
                      key={src + i}
                      className="aspect-square overflow-hidden rounded-xl border border-white/10"
                    >
                      <img
                        src={src}
                        alt={`${project.name} gallery ${i + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                type="button"
                className="btn-primary mt-8 w-full sm:w-auto"
                onClick={() => {
                  onClose()
                  navigate('/contact')
                }}
              >
                Start a similar project <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-1 text-sm font-medium text-white">{value}</p>
    </div>
  )
}

function CaseBlock({
  title,
  text,
  highlight = false,
}: {
  title: string
  text: string
  highlight?: boolean
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlight
          ? 'border-electric/30 bg-electric/[0.07]'
          : 'border-white/10 bg-white/[0.02]'
      }`}
    >
      <p
        className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${
          highlight ? 'text-electric-light' : 'text-white/40'
        }`}
      >
        {title}
      </p>
      <p className="text-sm leading-relaxed text-white/70">{text}</p>
    </div>
  )
}
