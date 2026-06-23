import { Link } from 'react-router-dom'

interface LogoProps {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className = '', showWordmark = true }: LogoProps) {
  return (
    <Link
      to="/"
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="Elay Digital — home"
    >
      <img
        src="/logo.png"
        alt="Elay Digital logo"
        className="h-8 w-auto transition-transform duration-300 group-hover:scale-105"
        width={32}
        height={32}
      />
      {showWordmark && (
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          Elay<span className="text-electric"> Digital</span>
        </span>
      )}
    </Link>
  )
}
