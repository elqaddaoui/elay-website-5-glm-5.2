import { type ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  className?: string
}

/**
 * Edge-faded infinite marquee. Children are duplicated for seamless loop.
 */
export function Marquee({ children, reverse = false, className = '' }: MarqueeProps) {
  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${
          reverse ? 'animate-marquee-rev' : 'animate-marquee'
        }`}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
