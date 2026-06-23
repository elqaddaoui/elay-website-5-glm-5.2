import { Marquee } from './Marquee'
import { clients } from '../data/clients'

export function ClientsMarquee() {
  return (
    <Marquee className="py-2">
      {clients.map((c) => (
        <span
          key={c.id}
          className="mx-6 font-display text-2xl font-semibold tracking-tight text-white/25 transition-colors hover:text-white/60 md:mx-10 md:text-3xl"
        >
          {c.name}
        </span>
      ))}
    </Marquee>
  )
}
