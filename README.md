# Osumare Landing Page

A responsive landing page for Osumare's real-estate digital marketing services, built from the provided Figma design with **React** and **Vite**.

**Live demo:** https://osumare-frontend-task.vercel.app/

---

## Contents
1. [Run locally](#run-locally)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [How each requirement is met](#how-each-requirement-is-met)
5. [Audit results](#audit-results)
6. [Differences from the Figma file](#differences-from-the-figma-file)
7. [Images](#images)
8. [Deploying](#deploying)

---

## Run locally

Requires **Node.js 20.19+ or 22.12+**.

```bash
git clone <this-repo-url>
cd <repo-folder>
npm install
npm run dev        # development server at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with instant reload |
| `npm run build` | Build the optimised production version into `dist/` |
| `npm run preview` | Serve the production build locally to check it |

---

## Tech stack

| | Why |
|---|---|
| **React 19** | The page repeats the same patterns (cards, grids, FAQ items); components and data arrays keep that in one place instead of copy-pasted HTML |
| **Vite** | Fast development server and a small, minified production build |
| **CSS Modules** | Each component has its own stylesheet; class names cannot clash between sections |
| **Plain CSS** (custom properties, grid, flexbox, `clamp()`) | No CSS framework needed; design tokens live in one file |

No UI library is used: every component was written for this page; icons and illustrations come from the Figma file.

---

## Project structure

```
public/
  fonts/                 Self-hosted fonts (Latin only, woff2)
  favicon.svg
  robots.txt             Allows all crawlers (needed for the Lighthouse SEO check)
src/
  main.jsx               Entry point
  App.jsx                Page layout: the sections in order
  styles/
    fonts.css            @font-face rules
    global.css           Design tokens, reset, shared helpers
  components/
    ui/                  Reusable building blocks
      Button             Link-or-button with one style
      Illustration       Image with fixed size + lazy loading (placeholder box if no image is given)
      SectionHeading     Centred title + subtitle
      MediaText          Image beside text (used twice)
      FeatureGrid        2 x 2 grid of round pictures (used twice)
    Header/  Hero/  Mastery/  Services/  Insights/  Conversions/
    Expertise/  PeaceOfMind/  Testimonials/  Faq/  Contact/  Footer/  Logo/
```

Content such as the 8 services, FAQs and testimonials is kept in small data files next to the component (e.g. `servicesData.js`) and rendered with `.map()`, so text changes do not touch the markup.

---

## How each requirement is met

### 1. Responsive design
- **Mobile-first CSS** with three main breakpoints: phones (< 560 px), tablets (560–1023 px) and desktop (≥ 1024 px).
- Font sizes and spacing scale smoothly between breakpoints with `clamp()`, so there are no sudden jumps.
- Grids change column count: service cards 1 → 2 → 4, feature grids 1 → 2, footer 1 → 2 → 3.
- Two-column sections stack on small screens (image first, then text).
- Checked at 320, 390, 768, 1024, 1440 and 1920 px: **no horizontal scrolling at any width**.

### 2. Pixel-perfect implementation
- Built against the 1440 px Figma frame: 1280 px content width, 80 px side margins.
- Fonts match the design: **Montserrat** (headings), **Open Sans** (body), **Poppins** (card titles).
- Colours, radii and shadows are stored as design tokens in [`global.css`](src/styles/global.css), so every section uses the same values.
- Each section was compared side by side with the design at desktop, tablet and mobile widths.

### 3. Images and assets
- **Icons are inline SVG** using the glyph paths from the Figma file: no icon font or image downloads, sharp on every screen.
- **Illustrations are vector SVG** exported from Figma. Each Figma illustration was made of up to 84 separate layers; they are merged into **one file per illustration** (4 requests instead of about 150), with coordinates rounded to 0.01 px. One 2 MB layer that was fully transparent (`opacity="0"`) was dropped. The sign text ("We Need Marketing", "We Are Expert") is converted to outlines, so no extra font is downloaded.
- The hero illustration is 13 KB gzipped (the earlier screenshot WebP was 40 KB), which helps Largest Contentful Paint.
- The hero skyline is drawn in SVG instead of being a large background image.
- **Fonts:** only the 4 Latin `woff2` files the page uses (about 100 KB in total), instead of every language subset.
- Every image goes through the `Illustration` component, which always sets `width` and `height` so the layout never jumps while images load.

### 4. Cross-browser compatibility
- Uses widely supported CSS (grid, flexbox, custom properties, `clamp()`, `aspect-ratio`, `:focus-visible`), all available in the current versions of Chrome, Firefox, Safari and Edge.
- `-webkit-` prefixes are included where Safari still needs them (`mask`, `text-size-adjust`).
- Vite builds for its default "widely available" browser baseline.

| Browser | Status |
|---|---|
| Chrome 158 (Windows) | Tested: automated checks (see below) and screenshots |
| Edge | _test manually and fill in_ |
| Firefox | _test manually and fill in_ |
| Safari (macOS / iOS) | _test manually and fill in_ |

### 5. Valid HTML and CSS, best practices
- Semantic structure: `header`, `main`, `section` (each named by its heading with `aria-labelledby`), `nav`, `footer`, `address`, `figure`/`blockquote`, lists for repeated items.
- One `h1`, then `h2` per section and `h3` inside sections: a correct heading outline.
- The rendered page passes **html-validate** (recommended rules) and the CSS passes **csstree-validator** with no errors.

### 6. Performance
- **Lazy loading:** images below the fold use `loading="lazy"` and `decoding="async"`; the hero image is marked `fetchpriority="high"` so it loads first.
- **Font preloading:** the two fonts used above the fold are preloaded in `index.html`, and all fonts use `font-display: swap` so text is never invisible.
- **No layout shift:** fixed image dimensions and preloaded fonts keep CLS at 0.
- Small production build: about 78 KB of gzipped JavaScript (mostly React) and 4 KB of gzipped CSS.

### 7. Accessibility (WCAG 2.1 AA)
- **Colour contrast** checked for every text and control colour (see [differences](#differences-from-the-figma-file)).
- **Keyboard:** a "Skip to main content" link is the first Tab stop; every control is a real `<a>` or `<button>`; a clear focus outline appears for keyboard users only (`:focus-visible`).
- **FAQ:** questions are buttons with `aria-expanded` / `aria-controls`; closed answers are hidden from keyboard and screen readers.
- **Testimonial slider:** no autoplay (WCAG 2.2.2); labelled arrow buttons; new slides are announced with `aria-live="polite"`.
- **Contact form:** real `<label>`s, `autocomplete` hints, errors linked with `aria-describedby` and `aria-invalid`, focus moves to the first invalid field, success message in a `role="status"` region.
- **Images** have descriptive `alt` text; decorative icons are `aria-hidden`.
- **Reduced motion:** animations and smooth scrolling are switched off when the user asks for less motion.

---

## Audit results

Run on the production build (`npm run build` + `npm run preview`), with the Figma SVG illustrations.

**Lighthouse 13.7 (Chrome 158), 4 December 2026.** Mobile figures are the median of three runs; the Performance score was 99 in all three.

| | Mobile | Desktop |
|---|---|---|
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| First Contentful Paint | 0.8 s | 0.4 s |
| Largest Contentful Paint | 2.0 s | 0.5 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 10 ms | 0 ms |

**Validation:** html-validate on the rendered page: 0 errors. csstree-validator on the CSS: 0 errors.

**Automated interaction checks (Chrome):** FAQ opens and closes one item at a time; the slider moves forward, backward and wraps around; the form flags all four empty fields, focuses the first, and shows the success message when valid; no console errors or failed requests.

To check yourself: `npm run build && npm run preview`, open the page in Chrome, then DevTools → **Lighthouse** → Analyze.

---

## Differences from the Figma file

| Design | Built | Reason |
|---|---|---|
| Blue `#0A7CFF` | `#0070F0` | White text on the original blue is 3.9:1, below the WCAG AA minimum of 4.5:1. The new blue looks the same and reaches 4.6:1. |
| Light grey input borders and placeholder text | Slightly darker | Input borders need 3:1 and placeholder text 4.5:1 contrast to be readable. |
| All three FAQ questions are the same text | Three different questions | The repeated text was a placeholder; question 3 keeps the design's text and answer. |
| Email placeholder "Enter your Total No of Vehicles:" | "Enter your email" | Copy-paste mistake in the design. |
| "© 2023" | Current year | Generated automatically, so it never goes out of date. |

The design's own wording is otherwise kept, including the repeated "Driving Property Inquiries to Conversions" heading. In the code, the second of those sections has its own accessible name so screen reader users can tell the two apart.

---

## Images

All images are in `src/assets/images/` and come from the Figma file:

| Files | Format | Size (gzipped) |
|---|---|---|
| `hero.svg`, `mastery.svg`, `insights.svg`, `conversions.svg` | Vector SVG, one file per illustration | 13–28 KB each, about 89 KB in total |
| `strategy-*.webp`, `case-*.webp` (round feature pictures) | WebP at the Figma size of 128 px | 1–6 KB each |
| `testimonial-*.webp` | WebP | 14 KB in total |

SVG files stay sharp at any screen size and density. Each image is passed to the `Illustration` component, which sets its size and lazy loading:

```jsx
import heroImage from '../../assets/images/hero.svg';

<Illustration src={heroImage} alt="House with a 'We Need Marketing' sign in front of it" width={796} height={538} priority />
```

Vite adds a content hash to the file name, so browsers can cache it long-term.

---

## Deploying

The site is static, so any static host works:

- **Netlify / Vercel:** import the GitHub repository, build command `npm run build`, output folder `dist`.

---

## Credits

Fonts: Montserrat, Open Sans and Poppins, licensed under the SIL Open Font License 1.1.
