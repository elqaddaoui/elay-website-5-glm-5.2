import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ArrowUpRight,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initial: FormState = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial)
  const [sent, setSent] = useState(false)

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0A%0D%0A${encodeURIComponent(
      form.message,
    )}`
    const subject = encodeURIComponent(form.subject || 'New project inquiry')
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
    setForm(initial)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let’s start a <span className="text-gradient-blue">conversation</span>
          </>
        }
        description="Tell us about your project, your timeline, and your goals. We reply to every serious inquiry within one business day."
      />

      <section className="section-py">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="card-surface space-y-5 p-7 md:p-9"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" htmlFor="name">
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Jane Doe"
                    className="input"
                  />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    placeholder="jane@company.com"
                    className="input"
                  />
                </Field>
              </div>
              <Field label="Subject" htmlFor="subject">
                <input
                  id="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="New branding project"
                  className="input"
                />
              </Field>
              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell us about your project, goals, and timeline…"
                  className="input resize-none"
                />
              </Field>

              <button type="submit" className="btn-primary w-full text-base">
                {sent ? 'Opening your email…' : 'Send message'} <Send size={16} />
              </button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-electric-light"
                >
                  Your email client should be opening. If not, email us directly at{' '}
                  {site.email}.
                </motion.p>
              )}
            </form>
          </Reveal>

          {/* Contact details */}
          <div className="space-y-5">
            <Reveal>
              <div className="card-surface p-7">
                <h3 className="font-display text-lg font-semibold">Reach us directly</h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex items-center gap-3 text-white/70 transition-colors hover:text-electric-light"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
                        <Mail size={17} />
                      </span>
                      <span>
                        <span className="block text-xs text-white/40">Email</span>
                        {site.email}
                      </span>
                    </a>
                  </li>
                  {site.phones.map((phone) => (
                    <li key={phone.href}>
                      <a
                        href={`https://${phone.href}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-white/70 transition-colors hover:text-electric-light"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
                          <Phone size={17} />
                        </span>
                        <span>
                          <span className="block text-xs text-white/40">WhatsApp</span>
                          {phone.label}
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-white/70">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/12 text-electric-light ring-1 ring-electric/25">
                      <MapPin size={17} />
                    </span>
                    <span>
                      <span className="block text-xs text-white/40">Studio</span>
                      {site.address}
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={`https://${site.phones[0].href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-electric/30 bg-electric/[0.07] p-6 transition-colors hover:bg-electric/[0.12]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electric text-white">
                    <MessageCircle size={20} />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-white">
                      Chat on WhatsApp
                    </span>
                    <span className="block text-xs text-white/50">
                      Fastest way to reach us
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-electric-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-5 pb-24 sm:px-8 lg:px-16 xl:px-24" aria-label="Studio location">
        <Reveal>
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10">
            <iframe
              title="Elay Digital studio location — Casablanca, Morocco"
              src={site.mapEmbed}
              className="h-[360px] w-full grayscale-[0.4] md:h-[440px]"
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) grayscale(0.3)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/45">
        {label}
      </span>
      {children}
    </label>
  )
}
