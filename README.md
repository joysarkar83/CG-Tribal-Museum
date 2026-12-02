# Chhattisgarh Tribal Museum & Tribal Freedom Fighters Museum

Production React + TypeScript application for the **Chhattisgarh Tribal Museum and Shaheed Veer Narayan Singh Memorial & Tribal Freedom Fighters Museum** (Naya Raipur).

- **Live Reference (Govt.):** https://tffm.cg.gov.in/
- **Tech Stack:** Vite, React 18, TypeScript, React Router, Tailwind CSS, `react-helmet-async`, ESLint, Prettier.

---

## Setup & Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and set your Cloudinary base delivery URL (without a trailing slash):

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_CLOUDINARY_BASE_URL=https://res.cloudinary.com/<your-cloud-name>/image/upload
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

4. **Available scripts**

   - `npm run dev` — Start Vite development server
   - `npm run build` — Run TypeScript typecheck (`tsc --noEmit`) and Vite production bundle (`vite build`)
   - `npm run preview` — Preview the production build locally
   - `npm run lint` — Run ESLint using `config/eslint.config.js`
   - `npm run format` / `npm run format:check` — Format or check formatting with Prettier

---

## Folder Structure

```text
├── index.html                  # Root HTML shell & Google Fonts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + inline PostCSS/Tailwind configuration
├── vercel.json                 # SPA rewrite rule for deep links on Vercel
├── .env.example                # Environment variable template
├── config/
│   ├── eslint.config.js        # ESLint flat config
│   └── tailwind.config.js      # Tailwind theme colors & font families
└── src/
    ├── config/
    │   └── assets.ts           # Cloudinary URL builder, presets & asset registry
    ├── data/                   # Typed content modules (edit text/exhibits here)
    │   ├── about.ts
    │   ├── artifacts.ts
    │   ├── bookTicket.ts
    │   ├── freedomFighterCollection.ts
    │   ├── freedomFighterGallery.ts
    │   ├── freedomFighterMuseum.ts
    │   ├── home.ts
    │   ├── messages.ts
    │   ├── navigation.ts
    │   ├── tribalGallery.ts
    │   ├── tribalMuseum.ts
    │   └── vision.ts
    ├── hooks/                  # Reusable hooks (useCountUp, useTilt, useParallax, etc.)
    ├── components/
    │   ├── about/              # MuseumTabs, HighlightsSection, ComparisonTable
    │   ├── common/             # CloudinaryImage, MuseumCarousel, ParallaxHero, InfoCardsSection, etc.
    │   ├── freedom-fighter/    # UprisingTimeline, CollectionCard, ArtifactDetailModal
    │   ├── home/               # HeroSlideshow, DualMuseumBanner, LeadershipSection, Ticket, Impact, FAQ
    │   ├── layout/             # Navbar, Footer, Layout, ScrollToTop, Seo
    │   └── messages/           # LeaderMessageCard
    ├── pages/                  # One route component per page + NotFoundPage (404)
    ├── App.tsx                 # React Router route definitions
    ├── main.tsx                # Entry point with HelmetProvider
    └── index.css               # Tailwind layers, CSS variables, keyframe animations
```

---

## Routes

| Route | Page |
| :--- | :--- |
| `/` | Home |
| `/about` | About Our Museums |
| `/vision` | Vision & Mission |
| `/message` | Messages from Our Leaders |
| `/artifacts` | Tribal Ornaments Collections |
| `/tribal-museum` | Chhattisgarh Tribal Museum |
| `/tribal-gallery` | Tribal Museum Gallery |
| `/freedom-fighter-museum` | Shaheed Veer Narayan Singh Tribal Freedom Fighters Museum |
| `/freedom-fighter-gallery` | Freedom Fighters Museum Gallery |
| `/freedom-fighter-collection` | Freedom Fighter Collection |
| `/book-ticket` | Book Ticket & Quick WhatsApp Booking |
| `*` | 404 Not Found |

---

## How to Edit Content (`src/data/`)

All copy, exhibit descriptions, leader messages, FAQs, booking text, navigation links, and gallery lists live in typed TypeScript modules under `src/data/` so you can update content without touching React components:

- **Navbar & Footer links/hours/address:** edit `src/data/navigation.ts`
- **Homepage slideshow, leaders, metrics, FAQs:** edit `src/data/home.ts`
- **About page tabs, highlights, comparison table:** edit `src/data/about.ts`
- **Vision, mission, core values, strategic objectives:** edit `src/data/vision.ts`
- **Leader messages:** add or edit entries in `LEADER_MESSAGES` inside `src/data/messages.ts`
- **Book Ticket copy & WhatsApp link:** edit `src/data/bookTicket.ts`
- **Freedom fighter gallery exhibits & collection items:** edit `src/data/freedomFighterGallery.ts` and `src/data/freedomFighterCollection.ts`
- **Tribal gallery categories & counts:** edit `src/data/tribalGallery.ts` (and `src/config/assets.ts` if adding new image files)

---

## How to Add Images via Cloudinary

No images or videos are bundled into the Vite build. Every image is loaded from `VITE_CLOUDINARY_BASE_URL` under the `cg-tribal-museum/` Cloudinary folder via `buildCloudinaryUrl()` in `src/config/assets.ts`, using tiered transformation presets:

- `LOGO`: `f_auto,q_auto:best,dpr_auto,w_240,c_limit`
- `THUMB`: `f_auto,q_auto:good,dpr_auto,w_600,c_limit,e_sharpen:40`
- `HERO`: `f_auto,q_auto:best,dpr_auto,w_1600,c_limit`
- `FULL`: `f_auto,q_auto:best,w_2400,c_limit`

Folder spaces are preserved while filenames are automatically normalized (e.g., `IMG (1).JPG` -> `IMG_1.jpg`).

1. Upload the new image into the `cg-tribal-museum/` folder in your Cloudinary account (e.g., `cg-tribal-museum/Gallery/IMG_29.jpg`).
2. Add an entry to `ASSETS` in `src/config/assets.ts`:
   ```ts
   myNewImage: {
     publicId: 'Gallery/IMG (29).JPG',
     width: 1200,
     height: 900,
     alt: 'Descriptive alt text for accessibility',
   }
   ```
3. Reference that entry in the relevant `src/data/*.ts` file and render it with `<CloudinaryImage asset={...} />` (which sets `loading="lazy"`, `decoding="async"`, `width`, `height`, and responsive `srcSet`, or `priority` for above-the-fold hero/logo images).

---

## Deployment on Vercel

`vercel.json` is configured to rewrite all routes to `/index.html` so direct visits or refreshes on deep links (e.g. `/tribal-gallery`, `/book-ticket`) resolve properly.

Remember to add `VITE_CLOUDINARY_BASE_URL` in your Vercel Project Settings -> Environment Variables before deploying.
