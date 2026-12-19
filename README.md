# Raman Nagar — Personal Brand & Portfolio

The personal portfolio and independent developer website of **Raman Nagar** — Frontend Engineer & Independent Web Developer specializing in React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.

> *“Building Digital Experiences That Move Businesses Forward.”*

## Live Website

- **Primary:** https://www.ramannagar.in
- **Alternate deployment:** https://my-portfolio-app-wheat-one.vercel.app/

## Highlights

- **Editorial Design System:** Warm off-white / charcoal foundation with a restrained terracotta accent, **Fraunces** display serif and **Inter** body typography, and system-aware light/dark mode.
- **Curated Work & Filters:** 8 independent products, applications, and website concepts organized into *SaaS & Web Applications* and *Business Websites & Digital Experiences*.
- **Enterprise Case Studies:** 3 sanitized *Experience-Based Case Studies* (wemindGo, The Credit Pros, Codeez LMS) with high-level architecture summaries and no proprietary code or confidential screenshots.
- **Dynamic Case Study Pages (`/work/[slug]`):** Statically generated routes detailing overview, objective, approach, contributions, implementation, features, and verification notes.
- **Services & Process:** Clear 4-service offering and 5-step development process (*Discovery → Launch & Handover*).
- **Dedicated Resume Page (`/resume`):** Accessible HTML view with print styling and direct PDF download (`/Raman-Resume.pdf`).
- **Project Inquiry Form:** Accessible form supporting Name, Email, Project Type, optional Budget Range, and Message via Nodemailer server action.
- **SEO & Accessibility:** Canonical URLs, Open Graph metadata, `Person` JSON-LD, dynamic `sitemap.xml`, `robots.txt`, skip-to-content link, keyboard navigation, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI:** React 19
- **Styling:** Tailwind CSS 3.3
- **Animation:** Framer Motion
- **Icons:** React Icons
- **Email & UX:** Nodemailer, React Hot Toast, React Intersection Observer

## Local Development

```bash
git clone https://github.com/Raman-Nagar/My-Portfolio-app.git
cd My-Portfolio-app
npm install
cp .env.sample .env.local
npm run dev
```

Open http://localhost:3000.

## Environment Variables

Configure these values in `.env.local` (or your hosting provider) for the contact form. Never commit real credentials:

```env
MAIL_SERVICE=gmail
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-google-app-password
MAIL_FROM=your-email@gmail.com
MAIL_TO=your-email@gmail.com
```

## Verification & Production

```bash
npx tsc --noEmit   # Type check
npm run lint       # ESLint check
npm run build      # Production build
npm start          # Run production server
```

*Note: If Turbopack hits a PostCSS worker issue in a specific local environment, `npx next build --webpack` can be used.*

## Project Structure

```text
app/
  page.tsx            # Homepage composition
  layout.tsx          # Fonts, metadata, JSON-LD, theme & motion providers
  resume/page.tsx     # Printable HTML resume + PDF download
  work/[slug]/        # Statically generated case study pages
  sitemap.ts          # Dynamic sitemap including /resume and /work/[slug]
actions/
  sendEmail.ts        # Nodemailer server action
components/           # Editorial UI sections and shared primitives
lib/
  data.ts             # Verified content, projects, services, experience & skills
  types.ts            # TypeScript interfaces
public/               # Authentic portrait, screenshots & Resume PDF
```

## Contact

- **Website:** https://www.ramannagar.in
- **LinkedIn:** https://www.linkedin.com/in/raman-nagar-733b78158
- **GitHub:** https://github.com/Raman-Nagar
