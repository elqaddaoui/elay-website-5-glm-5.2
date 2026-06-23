import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface WordCyclerProps {
  words: string[]
  interval?: number
  className?: string
}

export function WordCycler({
  words,
  interval = 2200,
  className = '',
}: WordCyclerProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval,
    )
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span
      className={`relative inline-flex h-[1.1em] overflow-hidden align-bottom ${className}`}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap text-gradient-blue"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
