import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AnimatePresence,
  motion,
  type PanInfo,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import {
  projects,
  categories,
  type Category,
  type Project,
} from '../data/projects'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { ProjectModal } from './ProjectModal'

interface CardStackCarouselProps {
  /** limit how many projects are shown (e.g. teaser on home) */
  limit?: number
}

export function CardStackCarousel({ limit }: CardStackCarouselProps) {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [active, setActive] = useState(0)
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const isMobile = useMediaQuery('(max-width: 767px)')

  const filtered = useMemo(() => {
    const list =
      filter === 'All'
        ? projects
        : projects.filter((p) => p.category === filter)
    return limit ? list.slice(0, limit) : list
  }, [filter, limit])

  // Clamp active when the filtered set changes
  useEffect(() => {
    setActive((a) => Math.min(a, Math.max(0, filtered.length - 1)))
  }, [filtered.length])

  const count = filtered.length

  const next = useCallback(() => {
    setActive((a) => (a + 1) % Math.max(count, 1))
  }, [count])

  const prev = useCallback(() => {
    setActive((a) => (a - 1 + Math.max(count, 1)) % Math.max(count, 1))
  }, [count])

  // Keyboard arrows when carousel region is focused
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  const onDragEnd = (_e: unknown, info: PanInfo) => {
    const threshold = 60
    if (info.offset.x < -threshold) next()
    else if (info.offset.x > threshold) prev()
  }

  return (
    <div className="select-none">
      {/* Filters */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 sm:text-sm ${
              filter === cat
                ? 'bg-electric text-white shadow-[0_0_30px_-8px_rgba(0,102,255,0.9)]'
                : 'border border-white/10 bg-white/[0.03] text-white/55 hover:border-electric/40 hover:text-white'
            }`}
            aria-pressed={filter === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div
        className="relative flex items-center justify-center"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Project portfolio carousel"
        onKeyDown={onKeyDown}
      >
        <div
          className="perspective-1400 relative flex h-[420px] w-full items-center justify-center sm:h-[480px] md:h-[540px]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              // relative offset from the active card (wraps around)
              let offset = i - active
              const half = Math.ceil(count / 2)
              if (offset > half) offset -= count
              if (offset < -half) offset += count

              const absOffset = Math.abs(offset)
              const isCenter = offset === 0

              // Mobile: only show center + immediate neighbours faintly
              if (isMobile && absOffset > 0) return null

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{
                    opacity: absOffset > 2 ? 0 : isCenter ? 1 : 1 - absOffset * 0.28,
                    scale: isCenter ? 1 : 0.82 - absOffset * 0.06,
                    rotateY: offset * 25,
                    x: `${offset * 58}%`,
                    zIndex: 20 - absOffset,
                    filter: isCenter
                      ? 'blur(0px)'
                      : `blur(${Math.min(absOffset * 3, 8)}px)`,
                  }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 30,
                    opacity: { duration: 0.25 },
                  }}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={onDragEnd}
                  onClick={() => (isCenter ? setModalProject(project) : setActive(i))}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`absolute w-[78%] max-w-[380px] cursor-pointer rounded-3xl border border-white/10 bg-ink-100 shadow-card sm:w-[340px] md:w-[380px] ${
                    isCenter ? 'glow-blue' : ''
                  }`}
                  aria-hidden={!isCenter}
                  aria-label={
                    isCenter
                      ? `${project.name}, ${project.category}. Click to view case study.`
                      : undefined
                  }
                >
                  <StackCard project={project} isCenter={isCenter} />
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Empty state */}
          {count === 0 && (
            <p className="text-white/40">No projects in this category yet.</p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-all hover:border-electric hover:bg-electric/15 active:scale-90"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2" aria-hidden="true">
          {filtered.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to project ${i + 1}: ${p.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-6 bg-electric'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-all hover:border-electric hover:bg-electric/15 active:scale-90"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Counter */}
      <p className="mt-4 text-center text-xs text-white/40">
        <span className="font-semibold text-white">{String(active + 1).padStart(2, '0')}</span>
        {' / '}
        {String(count).padStart(2, '0')} — {filtered[active]?.category ?? ''}
      </p>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </div>
  )
}

function StackCard({ project, isCenter }: { project: Project; isCenter: boolean }) {
  return (
    <div className="pointer-events-none flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-3xl">
        <img
          src={project.image}
          alt={project.name}
          className="h-full w-full object-cover"
          draggable={false}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-100 via-ink-100/20 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur ring-1 ring-white/15">
          {project.category}
        </span>
        {isCenter && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-electric px-3 py-1.5 text-[11px] font-semibold text-white"
          >
            View case study <ArrowUpRight size={13} />
          </motion.span>
        )}
      </div>

      {/* Info */}
      <div className="rounded-b-3xl border-t border-white/5 bg-ink-100 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-white">
              {project.name}
            </h3>
            <p className="mt-0.5 text-sm text-white/50">{project.client}</p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-electric-light">
            {project.year}
          </span>
        </div>
        {isCenter && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/60"
          >
            {project.tagline}
          </motion.p>
        )}
      </div>
    </div>
  )
}
