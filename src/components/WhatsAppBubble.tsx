import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Phone } from 'lucide-react'
import { site } from '../data/site'

export function WhatsAppBubble() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-72 overflow-hidden rounded-2xl border border-white/10 bg-ink-100 shadow-card backdrop-blur-xl"
            role="dialog"
            aria-label="WhatsApp contact options"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-electric/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-electric text-white">
                  <MessageCircle size={16} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Chat with us</p>
                  <p className="text-[11px] text-white/50">We usually reply fast</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat options"
                className="rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="p-2">
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={`https://${phone.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-electric/15 text-electric-light">
                      <Phone size={15} />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-medium text-white">
                        {phone.label}
                      </span>
                      <span className="text-[11px] text-white/45">WhatsApp</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.9 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-electric text-white shadow-[0_0_40px_-8px_rgba(0,102,255,0.9)]"
        aria-label={open ? 'Close WhatsApp options' : 'Open WhatsApp options'}
        aria-expanded={open}
      >
        <span className="absolute inset-0 rounded-full bg-electric/40 motion-safe:animate-ping" />
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle size={24} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
