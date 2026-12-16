# MEHRÉ — Free Pakistani Fashion & Lifestyle Magazine Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/mehre-fashion-magazine-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/mehre-fashion-magazine-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/mehre.html](https://docs.jawadiftikhar.com/docs/mehre.html) - setup, customisation, deployment and connecting real data.

A premium, fully responsive Pakistani fashion, beauty, culture and lifestyle magazine — a free, open-source React + TypeScript website template that you can download, customise and deploy.

**Tagline:** Style has a story. Make yours matter.

**Live demo:** https://mehre.jawadiftikhar.com/  
**Repository:** https://github.com/jawadcraft/mehre-fashion-magazine-template

> Looking for a free React website template to download? This entire magazine — design system, pages, content architecture and image direction — is open source under the MIT licence. You can clone it, make it yours, or hire the designer to build a fully custom version.

## Download the template

- **GitHub repository:** [jawadcraft/mehre-fashion-magazine-template](https://github.com/jawadcraft/mehre-fashion-magazine-template)
- **Source code:** [github.com/jawadcraft/mehre-fashion-magazine-template](https://github.com/jawadcraft/mehre-fashion-magazine-template)
- **Live demo:** [mehre.jawadiftikhar.com](https://mehre.jawadiftikhar.com/)

```bash
git clone https://github.com/jawadcraft/mehre-fashion-magazine-template.git
cd mehre-fashion-magazine-template
npm install
npm run dev
```

The download is free for personal and commercial projects. The source code is MIT licensed; the original MEHRÉ editorial imagery remains the property of Jawad Iftikhar and is not included in the MIT licence.

![MEHRÉ social card](public/assets/images/promotional/mehre-social-card.jpg)

## Run locally

```bash
npm install
npm run dev
```

The app runs with Vite. For a production build:

```bash
npm run build
npm run preview
```

### Deploy to GitHub Pages

The included workflow at `.github/workflows/deploy.yml` builds the magazine on every push to `main` and force-publishes the production build to the `gh-pages` branch. In the repository, open **Settings → Pages** and set **Source** to **Deploy from a branch**, then choose `gh-pages` / `(root)`.

The site is published at:

`https://mehre.jawadiftikhar.com/`

The custom domain is configured with `public/CNAME` and the Hostinger DNS record `mehre` → `jawadcraft.github.io`. The Vite build uses the site root (`/`). The build script generates `404.html`, `.nojekyll` and a static app shell for every sitemap route so deep links return a 200 response on GitHub Pages.

## Hire the designer

MEHRÉ was designed and built by **Jawad Iftikhar**. If you want this template customised, or need a complete website with premium design, content architecture, integrations, e-commerce, CMS or deployment, get in touch:

- Website: [jawadiftikhar.com](https://www.jawadiftikhar.com)
- Contact: [jawadiftikhar.com/#contact](https://www.jawadiftikhar.com/#contact)
- Email: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- WhatsApp: [+92 307 6987496](https://wa.me/923076987496)
- All projects: [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

Available for full website builds, redesigns, frontend engineering, design systems, integrations and launch support.

## SEO keywords

MEHRÉ is intended to be discoverable for topics including: free React website template, free website template download, React TypeScript website, fashion magazine website template, Pakistani fashion magazine, Pakistani lifestyle website, luxury editorial website, Vite React template, Jawad Iftikhar developer, and custom website development Pakistan.

If you use this template, please keep the visual asset ownership notice and replace the fictional editorial content with your own. The code is MIT licensed; the original MEHRÉ visual assets are not.

## Stack

- React 19 + TypeScript
- React Router DOM
- Vanilla CSS (tokens, base, layout, components, pages, article, refinements)
- Framer Motion, with reduced-motion support
- React Hook Form + Zod for newsletter and contact forms
- Zustand with localStorage persistence
- Lucide React icons
- `@fontsource` Cormorant Garamond + Manrope, self-hosted

No backend, database, external API or analytics service is used. Newsletter and contact submissions are simulated in the browser.

## Pages

- Editorial home page, story archive, article detail, featured/trending/editor's picks
- Magazine covers and issue detail
- Author directory and profiles
- Fashion, beauty, wellness, lifestyle, culture, entertainment and celebrity sections, each with subcategories
- Designer and brand directories and profiles
- Eight shopping guides
- Search with filters and result highlighting
- Newsletter sign-up, success and preference management
- About, editorial team, contact and information pages
- Full legal and policy set, including licensing and the visual asset ownership statement
- Saved reading list and a custom 404

## Content architecture

Local typed data lives in `src/data/`:

- 49 articles across fashion, beauty, wellness, lifestyle and culture
- 32 category records
- 10 contributors, 4 fictional designer studios and 8 real-brand editorial overviews
- 8 shopping guides with 32 unique product images and illustrative PKR pricing
- 6 magazine issues
- 15 ranked trending stories
- Navigation, legal and information page copy

Fictional editorial examples — contributor profiles, designer studios, sample products and prices — are labelled throughout. References to real Pakistani brands are independent editorial overviews, not sponsorships or endorsements.

## Imagery and licensing

All visual assets used on the site were created specifically for MEHRÉ and are stored locally under `public/assets/images/`. No stock photography is used and no external image URLs are referenced.

The full ownership statement appears on `/copyright` and `/licensing`:

> All original visual assets, editorial imagery, fashion photography, artwork, and graphics created specifically for MEHRÉ are commissioned and generated for this publication and are claimed as website assets by Jawad Iftikhar, the creator and owner of MEHRÉ. These visual assets are protected by applicable intellectual property laws. Unauthorized copying, reproduction, redistribution, or commercial reuse is prohibited without prior written permission from the rights holder.

## Utility scripts

```bash
node scripts/generate-seo.mjs      # regenerate sitemap.xml and robots.txt
node scripts/optimize-images.mjs   # re-encode images and regenerate the social card
node scripts/validate.mjs          # check content refs, image paths and counts
```

## Accessibility and performance notes

- Semantic landmarks, skip link, visible focus, keyboard-operable overlays, labelled fields and alt text.
- Light editorial theme and a warm charcoal dark reading theme, persisted in localStorage.
- `prefers-reduced-motion` support through CSS and Framer Motion's `MotionConfig`.
- Lazy-loaded imagery below the fold, eager hero imagery, route-level code splitting and optimized WebP assets.
- SEO metadata, canonical URLs, Open Graph/Twitter cards, JSON-LD, sitemap and robots are generated client-side or served statically.

## Demo notice

MEHRÉ is a fictional editorial demonstration. It does not sell products, process payments or send email. All content is illustrative unless explicitly stated otherwise.
