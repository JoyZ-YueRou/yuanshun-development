# Features

Each finished component gets a checkmark and a short note on how it works. Open items stay unchecked until they are done.

> This file was started after the project was under way, so everything up to 2026-12-09 was added at once from the existing code. From now on, each component is added here as soon as it is finished.

## Pages

- [x] **Home (`/`, English `/en/`)**: `src/views/HomePage.astro`. It has the hero, a short company summary with key figures and a photo, and a compact list of the four business segments. Each item links to its section on the About page (`/about#b1`–`#b4`).
- [x] **About (`/about`, English `/en/about`)**: `src/views/AboutPage.astro`. It has a page header with the full company text and the 企业宗旨 / 企业愿景 statements, then the business section and the member companies. This page has no hero, so the header is solid from the start.
- [x] **Route files**: each file in `src/pages/` is a single line that renders a page template with `lang="zh"` or `lang="en"`. Both languages share one template per page, so the layout can never drift apart.

## Layout and navigation

- [x] **BaseLayout**: `src/layouts/BaseLayout.astro` is the shared shell for every page:
  - the `<head>`, with per-page title, description, canonical URL, `hreflang` alternates and the share image;
  - the header, the sand content sheet with the photo layer, the footer, and the scripts.
  - If a page fills the `hero` slot, the sheet slides up over the bottom of the hero with rounded top corners. Otherwise it starts flush under the header.
- [x] **SiteHeader**: a fixed top bar with the logo, the page links and the language button.
  - Over the hero it is frosted glass, and it turns solid once you scroll past it. This uses an IntersectionObserver in `scripts/header.ts`.
  - The current page is marked with `aria-current="page"` and a 2px oxblood underline.
  - On phones, the brand links to Home. Both languages show About, Business, Members, and Contact. The English header uses the brand mark alone below 480px.
- [x] **Reading progress bar**: a 2px oxblood bar along the bottom of the header that fills as you scroll (`scripts/scroll-effects.ts`).
- [x] **Language switch (EN / 中文)**: a small outlined button at the right of the header that goes to the same page in the other language. `scripts/lang-switch.ts` carries the current anchor over, so `/about#b2` goes to `/en/about#b2`. Without JavaScript it still works and lands at the top of the page.
- [x] **Brand**: the logo symbol (vector SVG converted from `远顺发展.ai`) with 远顺发展 and *Yuanshun Development*. It always links to the home page in the current language.
- [x] **SiteFooter**: on both pages and the target of the 联系 / Contact link (`#contact`).
  - Starts with a large serif closing line on warm ink.
  - Then brand, navigation, business links and contact details (address, and a tap-to-call phone number), then the copyright.

## Content sections

- [x] **Hero**: a full-screen photo with the tagline, an oxblood rule, a one-sentence intro and two text links.
  - The image moves up to 16px as you scroll.
  - On phones everything fits on the first screen, and English uses a smaller headline.
- [x] **Facts**: `src/components/Facts.astro` is a 2 × 2 grid of key figures (area under management, homeowners, farmland, cities). Numbers are set in Cormorant italic, and the labels fade in.
- [x] **Business overview (home)**: a numbered list of segments, each with name, location tag and one sentence. On hover the name and arrow turn oxblood and the arrow nudges right.
- [x] **Business section (About)**:
  - **Layout:** a pinned index on the left (01–04 with location tags) and the four segments scrolling on the right.
  - **Index highlight:** the item in view is highlighted (`scripts/business-index.ts`). On phones the index becomes a sticky, horizontally scrolling tab bar.
  - **Variety:** each segment uses its own layout and photo ratio (`layout` and `aspect` in `business.ts`).
  - **Details:** each segment has a details list: operating companies, key figures, services and projects.
  - **Hidden links:** the 了解… links stay hidden until a segment's `href` is set to a real page.
- [x] **Member companies (About)**: five companies, each with number, name, founding date and segment, a description, and its projects or key figures.

## Visual system

- [x] **Photo**: `src/components/Photo.astro` shows a photo with a blur-up preview.
  - At build time, sharp makes a 20px preview and samples the average colour, so there is never an empty flash.
  - The full image fades in over 400ms. The component serves 1200px and 2400px WebP versions.
  - When one WebP version is missing, use the available version. When both are missing, show a labelled placeholder.
- [x] **Photo wash**: `src/components/Wash.astro` and `scripts/wash.ts` place a fixed, warm monochrome photo layer behind the sand sheet.
  - It is clipped to the sheet, so it never covers the hero or footer, and it doesn't use `background-attachment: fixed`, which breaks on iOS.
  - It cross-fades to a different photo as each section scrolls into view. Opacity 0.13 keeps body text at 7:1 contrast or better.
  - With reduced motion, a single static photo shows.
- [x] **Num**: `src/components/Num.astro` wraps Latin digits in Cormorant Garamond italic with tabular numbers, so years, figures and 01–04 match.
- [x] **Scroll motion**:
  - Photos drift up to 16px inside their frames, with no zoom or cropping.
  - Small text fades in (`scripts/fades.ts`), and images scale to 1.02 on hover.
  - All of it only runs without a reduced-motion preference, and all content is visible without JavaScript.
- [x] **Design tokens**: `src/styles/global.css` holds every colour, type size, spacing step and line as a `:root` variable. That includes the sand paper colour, one oxblood accent, a 1.333 type scale, a 4/8px spacing scale, and the 12/8/4-column grid. Details are in [`docs/设计规范.md`](docs/设计规范.md).

## Content and data

- [x] **Single source of truth**: all copy lives in `src/data/`. Pages contain no text of their own.
  - `site.ts`: site copy, interface labels, contact details and the photo-layer setup.
  - `business.ts`: the four segments.
  - `members.ts`: the five member companies.
  - `nav.ts`: every link.
- [x] **Bilingual content**: `src/i18n.ts` maps each Chinese path to its English counterpart. Business and member records keep the translations beside the Chinese copy and share their IDs, photos, and project references.
  - The Home headline and About vision use the same source line. The English reads “Cultivating lasting value, building an enduring enterprise together.”
  - Each page sets `<html lang>` to its own language.
- [x] **Contact details**: address and phone, shared by both languages where they don't need translating.

## Tooling

- [x] **Image pipeline**: `npm run images` (`scripts/process-images.mjs`) turns originals in `images-src/` into 1200px and 2400px WebP files under 300KB with the colour grade built in. It also creates the WeChat share image `og-cover.jpg`.
- [x] **Image processing** uses each generated image’s actual width in responsive markup and checks for duplicate source names before writing files.
- [x] **One-click launcher**: double-clicking `打开网站.command` installs dependencies on first run, starts the preview and opens the browser.
- [x] **Client recordings**: desktop and phone screen recordings are in `录屏/`. They show an earlier version, before the sand background, the new content and the two-page split.

## Still to do before launch

- [ ] **English names:** have the client confirm the English company and member names (my translations) and the pinyin project names.
- [ ] **Email and ICP number:** add them once the client provides them. They were removed from the footer for now.
- [ ] **Domain:** set the real domain in `astro.config.mjs` (`site`), which share cards and canonical links need.
- [ ] **Business detail pages:** build them, then set each `href` in `business.ts`.
- [ ] **AI-generated renders:** replace them or label them. The hero image carries a 豆包 watermark.
- [ ] **Client recordings:** re-record them so they show the current two-page, bilingual site.

## Course deployment

- [x] **Published on NYU i6**. The build prefixes navigation and assets with the course site's subdirectory. FileZilla uploaded the static build, and a browser check confirmed the homepage styling and images plus the English and About navigation.
