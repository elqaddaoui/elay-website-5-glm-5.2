# Elay Digital — Creative Agency Website

An award-winning creative agency site built with a premium dark aesthetic (canvas `#0A0A0A`, electric blue `#0066FF`, gradient highlights). The portfolio is presented as an interactive **3D perspective card-stack carousel**.

## ✨ Features

### Portfolio Logic #4 — 3D Card Stack Carousel
- Center card is focused & large; side cards tilt at **-25°/+25°** via CSS perspective + Framer Motion `rotateY`.
- Deeper cards are progressively **blurred** and scaled down.
- **Drag / swipe** or **arrow buttons** cycle through the stack (keyboard arrows too).
- **Filter buttons** above (All / Web Design / Social Media / Motion / Interior / Branding) rebuild the stack instantly.
- Each card: Unsplash image, project name, client, category, year.
- **Click the center card** → full-screen modal with a complete case study (challenge / solution / result + image gallery).
- **Fully responsive**: collapses to a single focused card on mobile.

### Pages (react-router-dom)
- **Home** — hero with rotating word cycler ("design / brand / motion / experience"), services (6 tilt-on-hover cards), featured portfolio teaser (mini 3D stack), clients marquee, process timeline, testimonials carousel, CTA, footer.
- **Services** — service grid + detailed breakdowns + process timeline.
- **Portfolio** — full 3D card stack carousel with filters + clients marquee.
- **About** — studio story, stats, values, testimonials.
- **Contact** — mailto contact form, direct contact details, WhatsApp links, Google Map embed (Casablanca).
- **404** — custom not-found page.

### Contact & Floating WhatsApp
- Phone numbers: **+212 626 900 460** and **+212 708 014 480**
- WhatsApp links: `wa.me/212626900460` and `wa.me/212708014480`
- Email: `hello@elaydigital.com`
- Address: Casablanca, Morocco
- Google Map embed iframe (Casablanca).
- **Floating WhatsApp bubble** (bottom-right) with expandable contact options — available on every page.
- Contact details also in the footer.

### Polish
- Fully responsive (mobile-first).
- Accessibility: ARIA labels, `aria-pressed`, `aria-modal`, semantic HTML, keyboard support.
- SEO: meta description, Open Graph, Twitter cards, theme-color, favicon.
- Smooth scroll, scroll-progress bar, scroll-to-top on route change.
- Inter + Space Grotesk fonts.

## 🧱 Tech Stack (strict)

| Package | Version |
|---|---|
| vite | 5.3.4 |
| react | 18.3.1 |
| react-dom | 18.3.1 |
| react-router-dom | 6.24.1 |
| framer-motion | 11.2.10 |
| lucide-react | 0.408.0 |
| tailwindcss | 3.4.6 |
| typescript | 5.5.3 |

Nothing else. No backend. Pure static SPA.

## 🎨 Design System

- **Canvas:** `#0A0A0A` (`ink`)
- **Accent:** `#0066FF` (`electric`) with light/dark/glow variants
- **Fonts:** Inter (body) + Space Grotesk (display)
- Custom Tailwind theme with grid background, radial glow, marquee & float keyframes.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Type-check + build for production
npm run build

# 4. Preview the production build
npm run preview
```

## 📂 File Tree

```
elay-digital/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .eslintrc.cjs
├── .gitignore
├── public/
│   └── logo.png
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── data/
    │   ├── projects.ts        # 10 projects + case studies
    │   ├── services.ts        # 6 services
    │   ├── testimonials.ts    # 4 testimonials
    │   ├── clients.ts         # 10 clients
    │   └── site.ts            # contact info, hero words, process, stats
    ├── hooks/
    │   ├── useScrollProgress.ts
    │   ├── useScrollToTop.ts
    │   └── useMediaQuery.ts
    ├── components/
    │   ├── Logo.tsx
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── ScrollProgress.tsx
    │   ├── WhatsAppBubble.tsx
    │   ├── Hero.tsx
    │   ├── WordCycler.tsx
    │   ├── SectionHeading.tsx
    │   ├── Reveal.tsx
    │   ├── Marquee.tsx
    │   ├── TiltCard.tsx
    │   ├── ServiceCard.tsx
    │   ├── CardStackCarousel.tsx   # ← 3D card stack centerpiece
    │   ├── ProjectModal.tsx        # ← case study modal
    │   ├── ClientsMarquee.tsx
    │   ├── ProcessTimeline.tsx
    │   ├── TestimonialsCarousel.tsx
    │   └── PageHeader.tsx
    └── pages/
        ├── Home.tsx
        ├── Services.tsx
        ├── Portfolio.tsx
        ├── About.tsx
        ├── Contact.tsx
        └── NotFound.tsx
```

## 📝 Notes

- Project images use Unsplash CDN URLs (no local storage needed).
- The logo is served from `/public/logo.png`.
- The contact form uses a `mailto:` action (opens the user's email client) — no backend required.
- The Google Map is embedded via iframe (no API key needed).

## 📦 Create the ZIP

```bash
zip -r elay-digital.zip elay-digital \
  -x "elay-digital/node_modules/*" \
  -x "elay-digital/dist/*"
```

## ▶️ Deploy

To deploy and make the site live, use the **Publish tab** to publish the project with one click and get your live URL.
