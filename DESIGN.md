# Design Direction — MEHRÉ

## Brief

For Pakistani fashion readers, culture followers and design-literate professionals who want a slower, more considered publication than the feed, MEHRÉ is a digital editorial magazine that treats Pakistani style as a living cultural language. The site must drive reading — into the current issue, the cover story and the archive. The register is assured, tactile and quietly luxurious. Proof available: original editorial photography, named cities and ateliers, real craft references, and a written archive of 49 stories. Constraints: React + TypeScript, vanilla CSS, no backend, no stock photography, fully responsive.

## Final direction — The Emerald Edition

**Concept:** A cool-toned collector’s issue printed on eucalyptus paper: oversized Cormorant headlines, hairline folio rules, vermilion annotations and a black back page. The system stays editorial without becoming a generic card grid.

**Lineage:** Mid-century fashion annuals, museum catalogues, newspaper feature pages and Pakistani textile colour.

**Type:** Cormorant Garamond for voice; Manrope for utility, labels and data. Two families only.

**Palette:** Eucalyptus paper `#EDF2EC`, forest ink `#101A16`, vermilion `#E4572E` with a deep rust `#A33A21`, plum `#7A4A5F`, sage `#C8D8CC`, and a near-black back page `#080D0A`.

**Grid:** 12 columns, asymmetric editorial blocks, full-bleed image moments, generous narrative gaps and tight data rows.

**Navigation:** Masthead with a date line and utility row; a docked contents bar that appears on scroll with the logo at its left; full-width mega menus with numbered category indexes and a featured story; a full-screen typographic Index for mobile and deep navigation.

**Hero:** A full-bleed cover-story image under a dark editorial overlay, with the headline set in cream and vermilion and a solid paper “Inside the issue” card at the right. One focal point, one primary action.

**Footer:** “The Back Page” — a black closing spread with the brand statement, a vermilion-lit newsletter card, the current issue cover, a numbered sitemap, contact details and a typeset colophon.

**Motion:** Image curtain reveals, restrained fades and short ease-out transitions. Reduced motion removes non-essential movement. No parallax and no scroll-jacking.

**Risk:** A black footer and a large full-bleed hero can overpower the reading pages if used everywhere; the light editorial system, generous paper space and quiet article typography keep the balance.

## Three directions considered

1. **The Embroidered Index** — warm ivory, muted gold and dusty rose; a polite print folio. Chosen initially, then re-cut as The Emerald Edition when the brief moved toward a cooler, sharper palette and a more immersive cover.
2. **Bazaar Noir** — lamp black, oxblood and antique gold; cinematic Karachi nightlife. Rejected because it made beauty, food and travel stories feel falsely dramatic.
3. **Paper & Marigold** — cream, marigold and hand-set type; a sunny bazaar broadsheet. Rejected because it lacked the authority and range the archive needed.

## Guardrails

- No decorative gradient text, glassmorphism, floating dashboard mockups or three equal icon cards.
- No hover-only information and no animation that delays reading.
- Every page keeps one clear focal point and one clear next action.
- All colour, type, spacing and motion values come from `src/styles/tokens.css`.
