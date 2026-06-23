import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { site } from '../data/site'

const footerNav = [
  { name: 'Home', to: '/' },
  { name: 'Services', to: '/services' },
  { name: 'Portfolio', to: '/portfolio' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-300">
      <div className="container-px mx-auto max-w-7xl">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-center">
          <div>
            <p className="eyebrow mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" /> Let’s build
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
              Have a project in mind?
            </h2>
          </div>
          <Link to="/contact" className="btn-primary text-base">
            Start a project <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              An award-winning creative agency crafting design, brand, motion & digital
              experiences from Casablanca.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerNav.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/65 transition-colors hover:text-electric-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-electric-light"
                >
                  <Mail size={16} className="text-electric" />
                  {site.email}
                </a>
              </li>
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={`https://${phone.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-electric-light"
                  >
                    <Phone size={16} className="text-electric" />
                    {phone.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-white/65">
                <MapPin size={16} className="text-electric" />
                {site.address}
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Follow
            </h3>
            <ul className="space-y-3">
              {site.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-electric-light"
                  >
                    {social.name}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} Elay Digital. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with intent in Casablanca
            <span className="inline-block h-3 w-px bg-white/20" />
            <MessageCircle size={13} className="text-electric" />
          </p>
        </div>
      </div>
    </footer>
  )
}
