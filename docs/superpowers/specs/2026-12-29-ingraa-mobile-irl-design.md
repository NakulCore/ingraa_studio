# INGRAA STUDIO: Mobile-First IRL Hub & Portfolio Redesign

**Date:** 2026-12-29
**Status:** Draft for Review
**Scope:** Mobile-first redesign of `ingraa_studio` (`index.html`, `styles.css`, `script.js`) for visitors arriving via IRL QR/NFC scans, adding frictionless contact, expanded studio introduction, modern smooth scrolling, and upcoming media-ready placeholders.

---

## 1. Design Read & Dials

> Reading this as: IRL QR-scan mobile-first fine art and spatial architecture studio hub for collectors, architects, and gallery visitors, in a tactile monochrome Obsidian and Alabaster monograph style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- **ENERGY 2 (Balanced):** Architectural monochrome restraint paired with crisp typographic hierarchy and immediate mobile calls to action.
- **RHYTHM 3 (Varied):** Each band uses a distinct composition: compact IRL-ready hero -> horizontal/asymmetric art collection -> structured two-column studio dossier & process ledger -> full-width interactive architecture console -> split direct-contact desk & compact footer.
- **MOTION 2 (Balanced):** Smooth scroll-progress hairline, `IntersectionObserver` staggered reveals (`transform` and `opacity` only), CSS scroll-snap horizontal rails on mobile, touch-swipe lightbox navigation, and subtle desktop hero framing depth. Zero infinite ambient loops, zero scroll-jacking, and full `prefers-reduced-motion: reduce` fallback.

### Visual Identity & Purpose Rules (antislop Mode 1)

- **Palette (R-25, R-29):** Monochrome Obsidian (dark default: `#050506` ground, `#111114` elevated surface, `#F5F5F7` primary ink, `#B0B0B6` muted ink, `#95959D` soft ink) and Alabaster (light mode: `#F3F3F5` ground, `#FFFFFF` elevated surface, `#09090B` primary ink, `#525259` muted ink, `#5C5C64` soft ink). High-contrast solid inversion (`#F5F5F7` on `#050506` and `#09090B` on `#FFFFFF`) serves as the single deliberate accent for primary actions and active states. Every foreground/background pair verified >= 4.5:1 normal text contrast.
- **Glassmorphism Cap (R-10):** `backdrop-filter` is limited strictly to **two** floating overlay chrome layers: the floating navigation/thumb-dock and the modal/drawer overlay container. Cards, filter chips, studio panels, and sub-surfaces use solid elevated backgrounds (`--bg-elev`) with hairline borders to preserve visual depth and eliminate mobile scroll compositing lag.
- **Background & Ambient Stage (R-01, R-07, R-19):** Remove the three infinitely animated blurred `.orb` blobs, full-page `.grid-veil`, and infinite `.pulse-dot` / `.scanLine` loops. Keep only a subtle static noise texture on the stage. Retain the architectural grid overlay exclusively inside the Architecture viewport's CAD/Blueprint modes where scale lines serve a functional purpose.
- **Copywriting & Punctuation (R-02, R-15, R-16, R-36, R-38):** Zero em dashes anywhere in copy or JS strings. Replace generic filler with direct studio language and specific CTAs (`Contact Studio`, `Save Contact`, `Explore Works`, `Inquire on Piece`). No fabricated testimonials, visitor counts, or unverified metrics.
- **Honest Placeholders (R-23, R-38):** All unprovided contact details, founder/practice biography text, and upcoming photo slots are stored in a single `STUDIO_CONFIG` object in `script.js` and rendered with clearly marked `[PLACEHOLDER]` indicators where real facts are pending.

---

## 2. Goals, Non-Goals, and Constraints

### Goals
1. **Mobile IRL Priority (Points 3 & 7):** Make the smartphone viewport after scanning a QR code or NFC tag the primary experience: immediate orientation above the fold, thumb-zone bottom navigation, 44x44px minimum touch targets with >= 8px gaps, touch-visible artwork metadata, swipeable lightbox, and zero horizontal overflow across all widths.
2. **Frictionless Contact (Point 2):** Provide both an inline `#contact` Studio Desk section and an ergonomic mobile bottom-sheet / desktop slide-over inquiry drawer, wired to instant actions (`mailto:`, WhatsApp/call slot, copy-email, native Web Share, and downloadable `.vcf` contact card) plus pre-filled inquiry intents.
3. **Expanded Studio Introduction (Point 4):** Turn the brief philosophy section into a clear About & Practice overview explaining who INGRAA STUDIO is, both creative divisions (Fine Art & Spatial Architecture), how commissions and private viewings work, studio hours/city, and upcoming photo slots.
4. **Modern Smooth Scrolling & Performance (Points 5 & 6):** Deliver 60/120fps native touch scrolling by cutting heavy blur/animation repaints, adding horizontal snap rails on mobile, smooth scroll-progress feedback, scroll-margin section alignment, explicit image dimensions (`R-40`), and `fetchpriority="high"` on the hero artwork.

### Non-Goals
- No build tooling, bundlers, CSS preprocessors, or JS frameworks (keep zero-build HTML/CSS/JS for static hosting).
- No backend server or paid third-party form SDK; form submission works client-side via validation, `mailto:` prefill handoff, and copyable inquiry summary.
- No invented testimonials, fake studio stats, or fabricated team portraits.

### Constraints
- Keep existing `assets/*.jpg` artwork and architecture images working seamlessly while supporting a clean swap-in slot structure for new pictures provided later.
- Support both `obsidian` and `alabaster` themes completely across all new and updated components (`R-34`).
- Support keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys in lightbox), visible focus rings, screen-reader labels, and `prefers-reduced-motion: reduce` (`R-32`, `R-39`).

---

## 3. Approaches Considered

1. **Approach 1: Mobile-First IRL Scroll Hub + Thumb Dock (Chosen)**
   - Single-page continuous vertical scroll with a slim top utility bar, safe-area-aware bottom thumb navigation (`<= 860px`), expanded About & Commission process chapter, touch-first Art & Architecture views, dedicated `#contact` section, and mobile bottom-sheet Inquiry drawer.
   - *Why chosen:* Zero extra network page hops on mobile cellular connections after an IRL scan, preserves continuous modern scroll rhythm, keeps deep links (`#collection`, `#studio`, `#architecture`, `#contact`, `#art=ig-001`) fast, and solves GPU scroll lag directly.
2. **Approach 2: Mobile Tab-Switched App Shell**
   - Bottom tabs hide/swap views instead of scrolling down one page on mobile.
   - *Rejected:* Breaks continuous modern vertical scrolling (`Point 5`) and turns the portfolio into disconnected tabs.
3. **Approach 3: Multi-Page Split (`about.html`, `contact.html`) + Smooth-Scroll Library**
   - Splits About and Contact onto separate pages and adds wheel-smoothing JS.
   - *Rejected:* Forces extra page loads for mobile IRL scanners and risks touch-scroll interference.

---

## 4. Point-by-Point Architecture & Feature Specification

### 4.1 Mobile-First Navigation & IRL Landing Flow (Points 3 & 7)
- **Top Utility Bar:** Compact single-row header (`56px` mobile height, `44px+` tap targets with `>= 8px` gap) containing the `INGRAA STUDIO` wordmark link, Obsidian/Alabaster theme toggle (`44x44px`), and one compact `Share` icon button (`44x44px`, `aria-label="Share INGRAA STUDIO"`, invoking `navigator.share` with clipboard URL fallback) on mobile `<= 860px` (or `Inquire` CTA on desktop `> 860px`). Remove the bare mobile hamburger menu and dropdown drawer.
- **Mobile Bottom Thumb Dock (`<= 860px`):** Fixed bottom pill/bar with 4 primary destinations (`Works`, `About`, `Arch`, `Contact`), each `>= 44px` tall with icon + text label, active section indicator via `IntersectionObserver`, and `padding-bottom: env(safe-area-inset-bottom)`. Add corresponding bottom body padding on mobile so the dock never covers footer links or form inputs.
- **Three-State Responsive Reflow:**
  - **Phone (`< 640px`):** Single-column stacked sections, horizontal `scroll-snap-type: x proximity` rails for filter pills and architecture project tabs, compact hero without `100svh` lock (`min-height: auto`), and bottom-sheet drawer for Inquiry.
  - **Tablet / Small Laptop (`640px - 1040px`):** 2-column balanced grids (`view-plates` 2-col, `view-grid` 3-col, 2-col Two Disciplines overview & 2-col arch index), keeping horizontal snap unneeded where items fit cleanly.
  - **Desktop (`> 1040px`):** Full 12-column asymmetric editorial plates, 2-column split hero and studio dossier, 1.45fr/0.75fr Architecture console, and side-by-side Contact desk.
- **Touch & Semantic Fixes:**
  - Every interactive button/link/filter/tab/close control meets `>= 44x44px` touch size (or `44px` hit box) with `>= 8px` spacing.
  - `view-grid` (Account Grid) cards always display concise title + code caption cleanly below/over a scrim on touch viewports (`@media (hover: none)` and `<= 860px`), eliminating hover-only metadata traps.
  - Replace clickable `<article role="button">` wrapping a nested save `<button>` with a non-interactive `<article>` wrapper containing a dedicated artwork trigger `<button>` and a sibling bookmark `<button>` so tab order and ARIA semantics stay clean.
  - Lightbox supports horizontal touch swipe (`pointerdown`/`pointerup` or `touchstart`/`touchend` with horizontal threshold >= 48px) and deep-linking via URL hash (`#art=ig-001`, `#arch=ar-01`).

### 4.2 Compact IRL Hero & Upcoming Media Slots (Points 4, 7)
- Remove the `EDITION 2026 / MONOCHROME ARCHIVE / clock` noise bar above the headline, the unmeaningful `01 Silent Palette` stat filler (keeping dynamic counts from `ARTWORKS.length` and `ARCH_PROJECTS.length` only where helpful), and the decorative floating `CURATOR'S PICK` pulse-dot chip on the hero image.
- Lead directly with discipline context (`Fine Art & Spatial Architecture`), the `INGRAA STUDIO` display `h1`, a concise two-line studio welcome tailored to first-time IRL visitors, and immediate 44px+ action buttons (`Explore Works` and `Contact Studio`).
- Keep the hero artwork (`assets/art-hero.jpg`, `864x1152`, `fetchpriority="high"`, eager) framed cleanly with explicit `width`/`height` attributes and an accessible `Inspect` button.

### 4.3 Expanded About, Studio Intro & Process (Point 4)
- Expand `#studio` from a brief blurb into a structured **About & Practice** section and remove the legacy equal-height 3-card `.studio-pillars` grid (folding those core ideas of form, light, and archival permanence directly into the studio introduction narrative instead), containing:
  1. **Studio Introduction & Media Slot:** Practice introduction, city/hours metadata from `STUDIO_CONFIG` (with marked `[PLACEHOLDER]` values), and an aspect-locked `4:5` (`864x1080` intrinsic dimensions) studio/practice image container displaying a clean geometric architectural placeholder frame labeled `[STUDIO PHOTO SLOT: UPCOMING]` until a real `studioPhoto` path is supplied in `STUDIO_CONFIG`.
  2. **Two Disciplines Overview:** Concrete 2-column comparison of **Division I (Fine Art & Editions: plaster reliefs, charcoal/sumi works, basalt monoliths, silver gelatin)** and **Division II (Spatial Architecture: private residences, exhibition chambers, daylight studies)**.
  3. **Commission & Acquisition Flow:** Honest 4-stage workflow row list (`01 Inquiry & Brief`, `02 Viewing or Site Review`, `03 Material & Spatial Proposal`, `04 Fabrication & Handover`) explaining how visitors go from scanning a work to acquiring or commissioning.
  4. **Selected Exhibitions & Monographs Index:** Clean responsive ledger preserving existing Mumbai / Bengaluru / Monograph entries.
- **Upcoming Photos Registry (`script.js`):** Centralize `STUDIO_CONFIG`, `ARTWORKS`, and `ARCH_PROJECTS` at the top of `script.js`. Include explicit `imageWidth`, `imageHeight`, and optional `placeholderLabel` support so adding upcoming photos (`studioPhoto` or new `ARTWORKS` / `ARCH_PROJECTS` entries) requires changing only data entries with zero layout shift.

### 4.4 Easy Dual-Surface Contact System (Point 2)
- **Guarded `STUDIO_CONFIG` Placeholder Rules:** Unprovided fields (`email: null`, `whatsapp: null`, `phone: null`, `address: null`, `hours: null`, `founderBio: null`, `studioPhoto: null`) remain nullable in `STUDIO_CONFIG` alongside existing live values (`instagramHandle: '@ingraa.studio'`, `instagramUrl: 'https://instagram.com/ingraa.studio'`). Until a field is configured (non-null):
  - Its direct external link (`Email`, `WhatsApp`, `Call`) renders visibly labeled `[PLACEHOLDER: Configure in STUDIO_CONFIG]` / `Coming soon` with `aria-disabled="true"` (preventing dead or fake external navigation per `antislop` R-26/R-38) and displays an informative toast if tapped.
  - Once configured in `STUDIO_CONFIG`, live `mailto:`, `https://wa.me/...`, and `tel:` actions activate automatically with zero HTML or logic changes.
- **Dedicated `#contact` Studio Desk Section:**
  - **Left Column (Instant Actions):**
    - Quick Contact cards rendered from `STUDIO_CONFIG`: Email (`mailto:` + Copy Email button), WhatsApp (`wa.me:` slot), Direct Call (`tel:` slot), Instagram (`@ingraa.studio`), **Save Contact (`.vcf`)** generator (downloads a valid vCard 3.0 blob containing `INGRAA STUDIO`, current page URL, `@ingraa.studio` note, plus any configured `EMAIL`/`TEL`/`ADR` fields while omitting unconfigured ones), and **Share Studio** button (`navigator.share` on mobile with clipboard URL fallback).
  - **Right Column (Fast Inquiry Builder):**
    - One-tap **Intent Chips** (`Art Acquisition`, `Architecture Commission`, `Studio Visit`, `Press & Exhibitions`) that update the active context and pre-populate the brief prompt.
    - Accessible form with visible `<label for>` elements, `16px` input font size (preventing mobile Safari zoom-on-focus), inline error banner + field highlighting, clear empty/validating/ready states, and honest submission behavior: validates input, displays a structured summary card with **`Copy Inquiry Brief`** (always active) and **`Open in Email App (mailto:)`** (active when `STUDIO_CONFIG.email` is configured, otherwise visibly labeled as waiting for studio email config).
- **Mobile Bottom-Sheet / Desktop Slide-Over Inquiry Drawer (`#inquiryDrawer`):**
  - Preserved for contextual inquiries launched directly from any Lightbox artwork (`Inquire About This Piece`) or Architecture project (`Request Project Dossier`), auto-filling division and reference code and sharing the exact same validation, summary card, Copy Brief, and `mailto:` handoff as `#contact`.
  - On viewports `<= 760px`, slides up from the bottom (`max-height: 88dvh`, rounded top corners, grab handle visual, `env(safe-area-inset-bottom)` padding, and `scrollIntoView` on focused fields so the soft keyboard never obscures inputs).
  - Implements full modal focus management: traps `Tab` inside the active dialog, closes on `Escape` or backdrop click, and restores focus to the triggering element on close.

### 4.5 Modern Smooth Scrolling & Performance (Points 5 & 6)
- **Scroll Progress Hairline:** `2px` fixed top bar scaled smoothly via `transform: scaleX(...)` on `requestAnimationFrame` scroll ticks.
- **Scroll Choreography:**
  - Elements enter with a subtle, short `280ms–550ms` `opacity` + `translateY(14px)` transition via `IntersectionObserver`, capped cleanly and skipped immediately under `prefers-reduced-motion: reduce`.
  - Section anchors use `scroll-margin-top: 84px` so scrolling never clips headings under the top bar.
  - Horizontal snap rails (`scroll-snap-type: x proximity`, hidden slim scrollbar, touch-momentum `-webkit-overflow-scrolling: touch`) for mobile filter chips and architectural project tabs so they never wrap into bulky multi-row blocks.
  - Desktop (`(pointer: fine)` + `(min-width: 1041px)`) gets subtle `rAF`-throttled scroll parallax on the hero frame; touch viewports stay 100% native momentum scroll with zero JS scroll interference.

---

## 5. File Structure & Planned Decomposition

Keep the codebase lean and cleanly separated by responsibility within the existing static site layout:
- `index.html`: Document landmarks, updated IRL-first Hero, Collection, expanded `#studio` (About & Process), `#architecture` Console, new `#contact` Studio Desk, mobile bottom thumb dock, updated Lightbox & Bottom-Sheet Inquiry Drawer, explicit media dimensions, and fixed ARIA roles.
- `styles.css`: Verified Obsidian/Alabaster contrast tokens, base `cursor: pointer` and `:focus-visible` ring rules, GPU-clean surface styling (capped `backdrop-filter`), three-breakpoint mobile-first grid/stacking rules, mobile bottom dock & bottom-sheet styles, horizontal snap rails, `16px` mobile form controls, and reduced-motion rules.
- `script.js`: Top-level `STUDIO_CONFIG`, `ARTWORKS`, and `ARCH_PROJECTS` registries (with upcoming photo slot support), `.vcf` generator & Web Share / clipboard helpers, accessible card & lightbox rendering with touch-swipe + deep-linking, focus-trap modal controller, dual-surface inquiry/contact handlers, and `rAF` scroll-progress + observer logic.

---

## 6. Verification Plan

Before marking the implementation complete:
1. Run WCAG contrast verification (`contrast-check.py`) against final Obsidian and Alabaster tokens.
2. Verify zero em dashes (`—`) remain across `index.html`, `styles.css`, and `script.js`.
3. Serve locally and inspect in a real headless browser / Playwright across `375x812` (mobile IRL primary), `768x1024` (tablet), and `1440x900` (desktop) in **both** Obsidian and Alabaster themes:
   - Confirm zero horizontal overflow (`scrollWidth <= innerWidth`) across all widths.
   - Click/tap through every control: bottom dock links, theme toggle, Share/Save Contact `.vcf`, gallery view switch (`Plates` / `Account Grid`), category filters + `Saved` empty state reset, card bookmark buttons, Lightbox open/prev/next/swipe/close/`Escape`, Architecture tabs + CAD/Matrix modes + solar slider, inline `#contact` intent chips + copy email + form validation/submit, and Inquiry bottom-sheet open/submit/`Escape`.
   - Confirm zero console errors and verify keyboard-only `Tab` traversal + visible focus outlines.

---

## 7. Builder Calls Made

- **Guarded `STUDIO_CONFIG` placeholders:** Unconfigured contact slots (`email`, `whatsapp`, `phone`) stay `null` and render clearly labeled placeholder states (`aria-disabled="true"`) rather than firing broken `mailto:`/`tel:` links, while `.vcf` card download, `Share Studio`, and `Copy Inquiry Brief` work live out of the box.
- **Removed `.studio-pillars` 3-card grid:** Merged those core ethos notes into the expanded Studio Introduction alongside the 2-column Two Disciplines overview so `#studio` avoids an equal-height 3-card template and maintains clean 2-column tablet reflow.
- **Mobile header quick action (`Share`):** Put a single `44x44px` `Share` icon button in the slim mobile top utility bar (preserving a clean single-row header at `375px`) and placed `Save Contact (.vcf)` inside the `#contact` Studio Desk reachable in one tap from the bottom dock.
