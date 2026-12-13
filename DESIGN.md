# Design Direction — MEHRÉ

## Brief

For Pakistani fashion enthusiasts, culture readers and design-literate professionals who want a slower, more considered fashion publication than the feed, MEHRÉ is a digital editorial magazine that treats Pakistani style as a living cultural language. The homepage must drive reading — into the current issue, the cover story and the archive. The register is assured, tactile and quietly luxurious. Proof available: original editorial photography, named cities and ateliers, real craft references, and a written archive of 40+ stories. Constraints: React/TypeScript, vanilla CSS, no backend, no stock photography, fully responsive.

## Chosen direction

**Name:** The Embroidered Index  
**Concept:** A collector's fashion issue built around a rigorous print folio system — oversized Cormorant headlines, hairline rules, issue numbers and marginal notes — softened by the colours of Pakistani textiles and the craft detail in the photography.  
**Why this one:** The brief asks for a luxurious international magazine with a Pakistani soul. A folio/index system gives us editorial authority and a distinctive navigation and page rhythm that survives without images, while the palette and imagery carry the local identity. It also scales gracefully across 40+ stories, categories, archives and reading pages without turning into a card grid.

## Three directions considered

### 1. The Embroidered Index (chosen)

Concept: A digital issue with a visible spine — folio numbers, margin notes, engraving-like rules and couture photography.
Lineage: Mid-century fashion annuals, museum catalogues, and the discipline of a well-set newspaper feature page.
Type: Cormorant Garamond (voice) + Manrope (utility).
Palette: warm ivory, ink, muted gold, dusty rose, warm beige.
Grid: 12 columns, left folio rail, asymmetrical editorial blocks, full-bleed image moments.
Navigation: masthead + section contents bar + a full-screen typographic Index.
Hero: type-led left panel, tall photograph bleeding right, cover story inset.
Motion: image curtain reveals and a slow-moving issue ticker; almost no bounce.
Risk: could feel too print-like and cold — mitigated with warm paper tones, tactile imagery and hand-set captions.

### 2. Bazaar Noir

Concept: A night-time, cinematic view of Pakistani glamour, all shadow, gold and saturated jewel tones.
Lineage: 1990s fashion films and Karachi nightlife photography.
Type: Bodoni Moda + Archivo.
Palette: lamp black, oxblood, antique gold, bone.
Grid: full-bleed cinematic bands with centred titles.
Navigation: a fixed side rail with icon labels.
Hero: a single cinematic image with a small, floating title.
Motion: slow cross-fades and parallax.
Risk: contradicts the requested light, elegant default, and makes beauty, food and travel stories feel falsely dramatic.

### 3. Paper & Marigold

Concept: A hand-assembled zine of Pakistani pop culture, with cut-paper shapes, marigold orange and Urdu display lettering.
Lineage: Independent South Asian arts publishing and risograph posters.
Type: Fraunces + IBM Plex Sans.
Palette: marigold, cobalt, newsprint, scarlet.
Grid: broken collage grid, rotated labels, dense layering.
Navigation: a sticker-like tab bar.
Hero: an overlapping collage of portraits and type.
Motion: paper-flip interactions and playful stagger.
Risk: reads as folkloric rather than luxury, and the orange/collage language is too close to existing projects in the workspace.

## Identity

- Display type: Cormorant Garamond (400/500/600, italic for emphasis)
- Text type: Manrope Variable (400/500/600/700)
- Palette (OKLCH approximations):
  - paper `oklch(0.958 0.012 85)` / #F7F3EC
  - paper-soft `oklch(0.975 0.006 85)` / #FFFFFF
  - ink `oklch(0.22 0.004 60)` / #191919
  - ink-soft `oklch(0.29 0.004 60)` / #252525
  - gold `oklch(0.69 0.055 78)` / #B79B67
  - rose `oklch(0.74 0.045 20)` / #C99D9C
  - beige `oklch(0.85 0.025 75)` / #DCCFC0
  - grey `oklch(0.58 0.004 60)` / #888888
- Surfaces: warm paper, white inset panels, occasional full-bleed ink sections. Dark reading theme is a warm charcoal, not an inversion.
- Grid / max width: 1440px, 12 columns, 24px gutters, 5rem folio rail on large screens.
- Radii / borders / shadows: near-sharp 2–4px radii, 1px hairlines, no floating card shadows. Depth comes from photography and rules.
- Motion durations + easings: 180–280ms micro, 500–700ms image reveals, cubic-bezier(.22,1,.36,1); reduced-motion removes transforms and reveals.

## Navigation

A tall masthead: issue line on top, wordmark, date/city, utility actions; a contents bar of sections with folio numbers below. The "Index" action opens a full-screen typographic index with numbered sections, featured images and direct utility links. Mobile replaces the contents bar with a typographic full-screen menu. A slim, fixed reading rail appears on article pages.

## Hero

1440: asymmetric 55/45 split. Left: cover story label, oversized headline across six lines, deck, byline/date, primary CTA. Right: a full-height portrait bleeding to the top and right edges, with a small caption and a vertical issue marker. A short "In this issue" list sits at the bottom left.  
390: image first as a tall 4:5 crop, followed by label, headline, deck and CTA. No content is hidden; the issue marker becomes a horizontal strip.

## Section order and job of each section

1. Announcement + masthead — establish the issue and utility.
2. Hero — state the cover story and the promise of the publication.
3. Issue ticker — signal breadth (fashion, beauty, culture, cities).
4. Editor's Picks — prove editorial judgment with a lead story and two supporting reads.
5. Fashion Spotlight — show the visual world and the depth of fashion coverage.
6. Beauty & Wellness — offer practical, locally grounded serviced journalism.
7. Culture & Lifestyle — demonstrate range and a distinct dark interlude.
8. Cover Story / The Issue — connect the archive of covers to the current issue.
9. Trending Now — give returning readers a quick, data-flavoured entry point.
10. Newsletter — a quiet conversion moment with a clear promise.
11. Colophon footer — brand, navigation, cities, legal, ownership.

## Signature detail

The folio: a numbered margin system (`01 — 08`) with hairline rules, issue metadata and small captions set in italic Cormorant. It appears on the homepage, category pages and article margins, making every page feel part of one printed object.

## Anti-patterns for this project

- Centred hero with pill badge and two buttons.
- Gradient text, aurora gradients, glass cards, three equal icon cards.
- Rounded card grids and dashboard-like surfaces.
- Fake metrics, fake designer quotes attributed to real people, invented collaborations.
- Stock photography or external image URLs.
- Hiding the storyline behind hover-only interactions.
