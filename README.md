# AiM Business Solutions & Consulting — Next.js Website

A high-end, futuristic, enterprise-level website for AiM Business Solutions & Consulting. Built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter + Space Grotesk (Google Fonts)
- **Deployment:** Vercel-ready

## Getting Started

### 1. Install dependencies

```bash
cd aim-nextjs
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Project Structure

```
aim-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with metadata & font imports
│   ├── page.tsx            # Homepage (assembles all sections)
│   └── globals.css         # Global styles, CSS variables, animations
├── components/
│   ├── NeuralCanvas.tsx    # Animated particle network background
│   ├── Navbar.tsx          # Sticky nav with mobile menu
│   ├── Hero.tsx            # Full-screen hero with floating dashboard
│   ├── StatsStrip.tsx      # Animated counter stats bar
│   ├── Services.tsx        # 10-service glassmorphism card grid
│   ├── AISolutions.tsx     # Interactive AI solutions selector
│   ├── About.tsx           # Company positioning & values
│   ├── DigitalProducts.tsx # Premium product marketplace layout
│   ├── Consulting.tsx      # 4-phase consulting process
│   ├── Testimonials.tsx    # Client testimonials
│   ├── CTABanner.tsx       # Conversion banner
│   ├── Contact.tsx         # Contact form + info
│   └── Footer.tsx          # Full footer with links
├── public/                 # Static assets (add your images here)
├── package.json
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## Deploying to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Vercel auto-detects Next.js — click Deploy
4. Your site will be live in ~2 minutes

## Customization Checklist

- [ ] Replace placeholder email `hello@aim-solutions.ai` in `Contact.tsx`
- [ ] Replace placeholder phone in `Contact.tsx`
- [ ] Wire up the contact form to your CRM or email service (Resend, Mailchimp, etc.)
- [ ] Add your Calendly/Cal.com link to the "Book a Call" buttons
- [ ] Update product prices and descriptions in `DigitalProducts.tsx`
- [ ] Add real testimonials and case study links
- [ ] Add `favicon.ico` and `og-image.png` to `/public`
- [ ] Update `metadata` in `app/layout.tsx` with your real domain
- [ ] Configure Google Analytics or Plausible in `app/layout.tsx`

## Color Palette

| Token          | Value     | Usage                  |
|----------------|-----------|------------------------|
| Blue           | `#0066FF` | Primary brand color    |
| Navy           | `#040D1F` | Page background        |
| Cyan           | `#00E5FF` | Accent, highlights     |
| Violet         | `#7B2FFF` | Secondary accent       |
| Orange         | `#FF6B1A` | Logo "i" dot, CTA pop  |
| Gunmetal       | `#1A1F2E` | Card backgrounds       |

## Typography

- **Headings:** Inter (800–900 weight)
- **Body:** Space Grotesk (300–700 weight)

---

Built by AiM Business Solutions & Consulting.
