# Raj Mehra (Raaz Mehra) — Personal Portfolio & Digital Authority Platform

> **Live Production Domain:** [https://theraazprofile.vercel.app/](https://theraazprofile.vercel.app/)  
> **Identity:** Raj Mehra (also known as Raaz Mehra)  
> **Title:** Full Stack Developer & App Developer  
> **Location:** Seoni, Madhya Pradesh, India (PIN 480661, Asia/Kolkata UTC+5:30)  
> **GitHub:** [https://github.com/Raaz-14](https://github.com/Raaz-14)  
> **LinkedIn:** [https://linkedin.com/in/raaz-mehra](https://linkedin.com/in/raaz-mehra)  
> **Instagram:** [https://instagram.com/theraazprofile](https://instagram.com/theraazprofile)  

---

## 🌟 Overview

This repository powers the official personal brand, portfolio, and digital authority platform for **Raj Mehra**. It features a modern **Dark + Electric Blue** aesthetic (`#05070D`, `#0A1020`, `#2563EB`, `#38BDF8`), subtle glassmorphism, responsive components, zero dead buttons, high-retention project case studies, and advanced multi-engine search optimization (SEO, GEO, AEO, and AI search agent readiness).

---

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router with Turbopack)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4 + Custom Design Tokens (`app/globals.css`)
- **Animation:** Framer Motion (with `prefers-reduced-motion` safety)
- **Language:** TypeScript 5
- **Icons:** Lucide React
- **Deployment:** Vercel Edge & Static Generation
- **Structured Data:** Schema.org JSON-LD (`Person`, `WebSite`, `LocalBusiness`, `TechArticle`, `SoftwareSourceCode`, `FAQPage`, `BreadcrumbList`)

---

## 📂 Site Architecture & Routes

The application generates **41 static pages** across key informational and authority silos:

### Core Pages
- `/` — Premium Homepage (Hero, Trust Intro, 8 Services, 6 Skill Domains, Featured Projects, Process Workflow, AEO FAQ, Contact Form, Footer)
- `/about-raj-mehra` *(Alias: `/about`)* — Complete verified professional biography, background, timeline, credentials, and ethos.
- `/author/raj-mehra` — Dedicated author authority page with entity validation.
- `/services` — Comprehensive services overview directory.
- `/web-development` — Dedicated modern web development service pillar.
- `/app-development` — Dedicated React Native & mobile app development service pillar.
- `/full-stack-development` — Dedicated full-stack system architecture service pillar.
- `/software-development-seoni` *(Alias: `/software-engineer-seoni`)* — Local SEO authority page for Seoni & Madhya Pradesh.
- `/projects` — Searchable and filterable portfolio project showcase.
- `/projects/[slug]` — 12 individual dynamic case studies (DeepEdu, Star News Networks, SmileyX, Ajax, Gatex, Lyf, Radharani, Roomy, Todos, etc.).
- `/blog` *(Alias: `/insights`)* — Technical insights and engineering guides.
- `/blog/[slug]` — 5 dynamic in-depth articles with key takeaways and schema.
- `/contact` — Dedicated contact and inquiry experience.
- `/privacy-policy` *(Alias: `/privacy`)* — Privacy policy compliant with international standards.
- `/terms` — Terms and conditions of service.

### Discovery & Crawler Protocols
- `/sitemap.xml` (via `app/sitemap.ts`) — Automated XML sitemap of all 41 routes.
- `/robots.txt` (via `app/robots.ts`) — Crawler permissions for Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot, and Applebot.
- `/llms.txt` (via `app/llms.txt/route.ts` & `public/llms.txt`) — Markdown manifest for LLM web search agents (ChatGPT Search, Perplexity, Claude, Gemini).

---

## 🛠️ Getting Started Locally

### 1. Prerequisites
- Node.js 18.17+ or 20+
- npm or pnpm

### 2. Installation
```bash
git clone https://github.com/Raaz-14/raaz-portfolioo.git
cd raaz-portfolioo
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Production Build & Static Export Verification
```bash
npm run build
```
Generates 41/41 static pages with zero TypeScript or JSX errors.

---

## 🔒 Contact Form & Backend Integration

The contact form is wired to `app/api/contact/route.ts`:
- **Spam Protection:** Silent honeypot trap (`_hp`) stops bots without annoying CAPTCHAs.
- **Client & Server Validation:** Validates required fields, email format, and message lengths.
- **Duplicate Prevention:** Protection against rapid double-clicks.
- **Fallback Email Delivery:** Optional Resend / Nodemailer integration configured via environment variables:
  ```env
  RESEND_API_KEY=your_resend_api_key
  CONTACT_RECEIVER_EMAIL=rajmehra.dev.contact@gmail.com
  ```
- **Direct Alternative Channels:** Always provides direct one-click WhatsApp message (`https://wa.me/917489244093`) and direct mailto links.

---

## 📊 Documentation Guides

- [`AUDIT.md`](./AUDIT.md) — Comprehensive technical audit of baseline repository.
- [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) — Architectural roadmap and milestones.
- [`SEO_KEYWORD_STRATEGY.md`](./SEO_KEYWORD_STRATEGY.md) — Complete keyword clusters and search intent mapping.
- [`GOOGLE_SEARCH_CONSOLE_GUIDE.md`](./GOOGLE_SEARCH_CONSOLE_GUIDE.md) — Step-by-step submission and verification instructions.
- [`YOUTUBE_SEO_STRATEGY.md`](./YOUTUBE_SEO_STRATEGY.md) — Channel setup, video templates, chapters, and VideoObject schema.
- [`SOCIAL_MEDIA_OPTIMIZATION_GUIDE.md`](./SOCIAL_MEDIA_OPTIMIZATION_GUIDE.md) — LinkedIn, GitHub, X, and Instagram entity synchronization playbook.

---

## ⚖️ License & Ownership

© 2026 Raj Mehra (Raaz Mehra). All Rights Reserved.  
Built and maintained by Raj Mehra.
