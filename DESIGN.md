---
name: Isaías Cordero · Portfolio
description: A navy identity card beside a tabbed content panel, after the vCard4 style-2 frame, lit by one gold signal.
colors:
  gold: "#ffdb6e"
  gold-deep: "#ffbc5e"
  canvas: "#161822"
  surface-1: "#1c1e2b"
  surface-2: "#292c3d"
  surface-3: "#1f2130"
  line: "#313447"
  edge-gray: "#464a63"
  matte-light: "#3b3e54"
  matte-dark: "#2b2e40"
  heading: "#fcfcfc"
  body: "#d6d6d6"
  muted: "#a4a7b8"
  ink: "#161822"
typography:
  headline:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
  title-sm:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
  name:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 300
    lineHeight: 1.65
  body:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 300
    lineHeight: 1.65
  nav:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.65
  button:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.2
  button-small:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.2
  badge:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 300
    lineHeight: 1.3
  label:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "0.875rem"
  lg: "1rem"
  xl: "1.25rem"
  2xl: "2rem"
spacing:
  gutter: "0.9375rem"
  card-phone: "1.25rem"
  column-gap: "1.5625rem"
  card: "1.875rem"
  section: "2.5rem"
  shell-top: "3.75rem"
components:
  panel:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.body}"
    rounded: "{rounded.xl}"
    padding: "1.875rem"
  panel-phone:
    padding: "1.25rem 0.9375rem"
  card-inner:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.body}"
    rounded: "{rounded.lg}"
    padding: "1.875rem"
  card-inner-phone:
    rounded: "{rounded.md}"
    padding: "1.25rem"
  button:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.gold}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "1rem 1.5rem"
    height: "2.75rem"
  button-small:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.gold}"
    typography: "{typography.button-small}"
    rounded: "{rounded.md}"
    padding: "0.625rem 1rem"
    height: "2.5rem"
  text-link:
    textColor: "{colors.gold}"
  badge:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.body}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: "0.5rem 1rem"
  icon-tile:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.gold}"
    rounded: "{rounded.sm}"
    size: "3rem"
  icon-tile-phone:
    rounded: "{rounded.xs}"
    size: "2.25rem"
  nav-tab:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.body}"
    typography: "{typography.nav}"
    rounded: "{rounded.xl}"
    height: "4rem"
    padding: "0 2.375rem"
  nav-tab-active:
    textColor: "{colors.gold}"
  nav-bar-mobile:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.xl}"
    height: "3.8125rem"
  nav-bar-phone:
    rounded: "{rounded.sm}"
    height: "3.25rem"
  avatar:
    backgroundColor: "{colors.matte-light}"
    rounded: "{rounded.2xl}"
  avatar-compact:
    size: "7.5rem"
  avatar-phone:
    rounded: "{rounded.xl}"
    size: "5rem"
  testimonial-avatar:
    backgroundColor: "{colors.matte-light}"
    textColor: "{colors.heading}"
    rounded: "1.125rem"
    size: "5rem"
  case-cover:
    rounded: "{rounded.lg}"
  stack-chip:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.heading}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.75rem 0.25rem 0.25rem"
  dialog:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.body}"
    rounded: "{rounded.xl}"
    padding: "1.875rem"
    width: "42rem"
---

# Design System: Isaías Cordero · Portfolio

## Overview

**Creative North Star: "The Card Beside the Folder"**

The whole site is one frame: a calling card (photo, name, title, contact rows) standing beside a folder whose tab sits in its top-right corner. The frame is the vCard4 style-2 template, a binding reference chosen by the owner. Its proportions are kept, its grays are replaced by his navy and gold. Every page is a sheet inside the same folder (home, career, case archive, case detail, 404), so nothing grows in the panel that the template would not hold.

Density is calm and evenly paced on a 15/30px rhythm. Depth is stacked navy surfaces with 1px edges and low, soft black shadows. Gold is a signal, not a surface. What makes the frame his rather than the template's is his photo turning into his memoji, his gold, the abstract case covers and recommendations from people he led. Motion is short and quiet: 0.3s expo-out hovers, one panel transition between pages and one signature crossfade.

Confirmed rejections: a landing-page hero, big-number stats or marketing bands inside the panel; numbered case cards with tag chips; client screenshots, logos and invented metrics.

**Key Characteristics:**
- Identity card and content panel side by side at the template's 297/942 proportions from 1200px up.
- Navigation as a folder tab in the panel's top-right corner on desktop, a bottom bar on touch widths.
- Four navy layers separated by 1px hairlines and soft downward shadows.
- One warm gold accent for state and action, drawn as a gradient on shapes only.
- Poppins throughout: light 300 body, semibold 600 headings.
- Rounded-square faces: his photo, his memoji and the recommenders' memoji avatars.

## Colors

Deep navy layers with a single warm gold signal.

### Primary
- **Signal Gold** (#ffdb6e): The active nav tab, icon strokes, button labels, text links, dates (timeline periods, recommendation date), skill-group labels, case-body bullets, the focus ring, text selection, caret and `accent-color`. The gold gradient starts here.
- **Amber Deep** (#ffbc5e): The second stop of the gold gradient (137.84deg, 26% to 94%) that fills the title bar, timeline dots, the active carousel dot and the case-cover orb. It is also the amber stack-chip tone.

### Neutral
- **Night Canvas** (#161822): Page background, `theme-color` and scrollbar track.
- **Panel Navy** (#1c1e2b): The two outer panels (identity card and content panel) and the dialog.
- **Tab Slate** (#292c3d): The nav tab, title badge, inline code, scrollbar thumb and close-button hover.
- **Well Navy** (#1f2130): The base of inner cards, icon tiles, buttons and stack chips, under a faint diagonal sheen.
- **Hairline** (#313447): 1px panel borders, separators, the timeline rail and the nav's language divider.
- **Edge Gray** (#464a63): The at-rest 1px gradient edge of inner cards, icon tiles and buttons. It fades out from the top-left corner.
- **Matte** (#3b3e54 to #2b2e40): The gradient behind the avatar photo, the memojis and the recommender avatars.
- **Heading White** (#fcfcfc): Headings, `strong`, the sidebar name, contact values and card titles.
- **Body Gray** (#d6d6d6): Running text and inactive nav labels.
- **Muted Lavender-Gray** (#a4a7b8): Data labels, roles, locations, helper text and timeline bullets. It reaches about 6.9:1 on Panel Navy.
- **Ink** (#161822): Text on gold (selection, skip link).

### Named Rules
**The Gold Is a Signal Rule.** Gold marks state, action and time: the current tab, links, button labels, dates, icon strokes and markers. It never fills a panel or card, never colors paragraphs or page and section titles, and its gradient only fills small shapes (the 40×5px title bar, dots, the orb).

**The Edge Lights on Hover Rule.** Inner cards, icon tiles and buttons wear the gray gradient edge at rest. The gold edge and gold wash are the hover state of buttons, recommendation cards and the next-case link. (The direction contract described a gold edge at rest; the build keeps gold for hover, and the build is the record.)

**The Contained Hue Rule.** Hues other than navy and gold live only inside two components: the six case-cover tints and the seven stack-chip tones. They never reach text, borders or surfaces elsewhere.

## Typography

**Display Font:** Poppins (self-hosted through the Astro Fonts API from `@fontsource/poppins`, weights 300/400/500/600, Latin subset, with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Poppins (same family)

**Character:** One geometric, friendly sans that does every job. Light 300 body gives the template's airy texture, and 600 headings carry the hierarchy without a second face.

### Hierarchy
- **Headline** (600, 2rem, 1.3): One per page, the page title with the gold title bar under it ("Sobre mí", "Trayectoria", case titles, "Casos"). 1.5rem on phones (≤580px).
- **Title** (600, 1.5rem, 1.3): Section titles ("Qué hago", "Recomendaciones", "Experiencia"). 1.125rem on phones.
- **Title Small** (600, 1.125rem, 1.3): Card, timeline-role and recommender titles. 1rem on phones.
- **Name** (500, 1.625rem): The sidebar name only. 1.0625rem on phones.
- **Lead** (300, 1.0625rem): The case excerpt under the case title, max 40rem. Body size on phones.
- **Body** (300, 0.9375rem, 1.65): All running text. Measure 34–36rem (about and contact 36rem, case body and timeline bullets 34rem). Case prose opens up to 1.8 line height.
- **Nav** (500, 0.9375rem): Tab labels. 0.875rem below 768px, 0.8125rem on phones.
- **Button** (400, 1rem, 1.2): Button labels; small buttons use 0.8125rem. 0.875rem on phones.
- **Label** (400, 0.75rem, 0.04em, uppercase): Data labels only, in Muted Lavender-Gray.

Emphasis is weight, not color: `strong` steps to 500 in Heading White. Headings balance (`text-wrap: balance`), paragraphs use `pretty`, and timeline dates use tabular numerals.

### Named Rules
**The Label Is Data Rule.** The 12px uppercase label names the value directly beneath it (contact rows Email, LinkedIn, Currículum, Ubicación; case facts Rol and Stack). It never sits above a heading as an eyebrow or kicker.

**The One Title Bar Rule.** Only the page's single h1 carries the gold title bar. Section titles stand on weight and size alone.

## Layout

The shell is a two-column grid at 1200px and wider: identity card and content panel at 297fr/942fr with a 25px gap. Content spans 1110px at 1200px, 1200px at 1300px and 1264px at 1400px (the shell adds a 15px gutter on each side), where the columns land on exactly 297/942. The shell sits 60px from the top. The sidebar is sticky (30px from the top) only when the viewport is at least 55rem tall, so a short screen never traps the contact rows.

Below 1200px the identity card stacks on top as a compact horizontal card: a 120px avatar (80px on phones), name and title badge, and a contacts toggle in its top-right corner. The contact rows collapse behind the toggle into a two-column grid (one column below 768px). The shell caps at 540/720/960px (15px gutters included) from 576/768/992px.

Below 992px the nav leaves the panel and becomes a fixed bottom bar. At 580px and below it floats inset 12px from the edges. The shell reserves 5.5–6.5rem of bottom padding so the bar never covers the last action.

At 992px and wider the nav tab overlaps the panel's top-right corner by 1px, and the page title starts at the panel's top-left, level with the tab.

Rhythm: 30px panel and card padding, 30px gaps between cards, 40px between home sections (32px on phones), 20px under section titles. On phones it tightens to 15/20px. Grids: services 1→2 columns at 992px; case gallery 1→2→3 at 768/992px; skills two columns at 768px; case facts split into a Rol column of up to 14rem beside the Stack column at 768px. The recommendation carousel is a horizontal scroll-snap row that bleeds to the panel edges, one card per view and two from 992px.

## Elevation & Depth

Depth is a hybrid: tonal navy layers (canvas → panel → inner card) plus 1px edges plus soft, downward, black shadows at 15–25% opacity. No shadow is colored and none is a hard offset. Overlays add a scrim, and blur only where content passes underneath: the touch nav bar at 82% Tab Slate with 8px blur, and the dialog scrim with 4px blur.

### Shadow Vocabulary
- **Panel lift** (`box-shadow: -4px 8px 24px rgba(0, 0, 0, 0.25)`): The two outer panels.
- **Tile lift** (`box-shadow: 0 16px 30px rgba(0, 0, 0, 0.25)`): Icon tiles, avatars, small buttons, the touch nav bar and inner cards on phones.
- **Button lift** (`box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25)`): Buttons and the dialog card.
- **Card float** (`box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15)`): Inner cards above 580px.

### Named Rules
**The Template Edge Rule.** Edge and shadow travel together because that is the vCard4 material: outer panels pair a 1px Hairline border with Panel lift, inner pieces pair a 1px gradient edge with Card or Tile lift. Add nothing on top: no inner glow, no colored halo, no second border.

## Shapes

A strict radius ladder, largest outside: panels and the dialog 20px, inner cards 16px (14px on phones), case covers 16px, buttons 14px, icon tiles and stack chips 12px (8px on phones for tiles), badges, the title bar and the focus ring 8px. Faces are rounded squares, never circles: the avatar box at 32px (20px on phones) and recommender avatars at 18px (14px on phones). Circles are only for markers: timeline dots, list bullets, carousel dots and the case-cover orb.

The nav tab has a folder-tab silhouette: rounded at the top-right, where it shares the panel's corner, and at the bottom-left, square elsewhere. The compact sidebar's contacts toggle repeats the move, rounding only the corner it shares with the card. Gradient edges are 1px, drawn as a gradient background behind an inset `::before` fill, so they follow every radius.

## Components

### Buttons
Quiet navy keys with a gold voice.
- **Shape:** Gently rounded (14px), at least 44px tall.
- **Primary:** Well Navy fill with a faint slate sheen, Edge Gray gradient edge, a Signal Gold 16px/400 label and a 16px leading or trailing stroke icon, padded 16px 24px, with Button lift. No filled-gold button exists; the gold label on navy is the primary action.
- **Hover / Focus:** The edge turns gold and the fill takes a gold wash (300ms expo-out). Focus uses the global 2px gold ring at a 3px offset.
- **Small:** 13px label, 40px tall, Tile lift. Used for the contacts toggle and the 404's English actions; the toggle hides its label to an icon on phones.

### Text Links
- **Style:** Signal Gold 400, underline on the label only at 35% gold, full gold on hover (160ms), and a trailing arrow (→ internal, ↗ external).
- **Inline case-body links:** Gold with a 40% gold underline.

### Cards / Containers
- **Outer panel:** Panel Navy, 1px Hairline border, 20px radius, Panel lift, 30px padding (20px/15px on phones). Exactly two per page: the identity card and the content panel.
- **Inner card:** Well Navy with sheen, gray gradient edge, 16px radius, Card float, 30px padding. Holds services, recommendations, skills, case facts and the next-case link. Never nested inside another inner card.
- **Service card:** A 40px gold line icon beside a Title Small and a body paragraph; stacked and centered on phones.
- **Badge:** The title pill under the sidebar name: Tab Slate, 8px radius, 13px/300.

### Navigation
- **Desktop (≥992px):** A Tab Slate tab, 64px tall, in the panel's top-right corner. Labels are 15px/500 Body Gray with 44px between them; the language switch (globe icon plus EN/ES) sits after a Hairline divider. The current page is Signal Gold with `aria-current`. Hover shifts the label to Muted Gray (#a4a7b8, about 5.7:1 on the tab); never dim it with opacity, which drops below 4.5:1.
- **Touch (<992px):** A fixed bottom bar, 61px, top corners rounded, translucent Tab Slate with 8px blur and Tile lift. At 580px and below it floats inset 12px with a 12px radius; the language globe hides.
- **404:** The same tab without the language switch, since one page carries both languages.

### Identity Card (signature)
The calling card. A matte avatar box holds his photo (cover, top-aligned). On hover (hover-capable pointers only) or whenever focus is inside the card, the photo fades out and his memoji fades in, rising from 6% lower at 96% scale onto the matte (450ms opacity, 600ms transform, expo-out). Reduced motion keeps only a 120ms linear opacity fade. Below sit the name, the title badge, a Hairline separator, and four contact rows: an icon tile, a Label, and a 14px Heading White value that turns gold on hover. Social icons (40px targets) rest at 60% opacity and turn gold on hover. In compact mode the contacts open by animating `grid-template-rows` from 0fr to 1fr (350ms), and the toggle's chevron rotates.

### Case Cover (signature)
An honest geometric illustration, never a screenshot. Every cover has a rotated grid over a tinted ground with a gold glow, plus an SVG motif drawn for its case (`src/components/ui/CaseCover.astro`). Each motif uses the same parts: pale rounded panels, ink lines, pale traces and one gold accent, with a soft drop shadow.

| Case | Motif |
|---|---|
| WordPress modernization | Modules slotting into a base |
| Teletón landing | A light page with a live signal and incoming traffic |
| AVO1 map | Map tiles with a route and a pin |
| Cómputo Teletón | A segment counter with a shield |
| AI agents playbook | A playbook linked to an agent graph |
| Design system ops | Tokens feeding components |
| Portfolio | Two pages with ES/EN tags |
| Guild Manager | A guild banner beside a roster and an event card with gold attendance dots |

A case without a motif falls back to two panels, two lines and a gold orb. Six tones vary the tint and glow position. A case's tone comes from a hash of its slug (`getCoverTone` in `src/lib/content/projects.ts`), so the same case wears the same tone on its card and its page hero.
- **Gallery card:** An open composition with no enclosing box: cover, then a 15px/400 white title and a 14px muted role. A stretched link makes the whole card the target. On hover or focus the art scales to 1.05 (600ms), the overlay darkens and a 56px gold-edged arrow tile fades in at the center; reduced motion drops the scale.
- **Case hero:** The same cover at `clamp(13rem, 30vw, 25rem)` tall.

### Recommendation Card
An inner card whose 80px avatar overhangs the top edge by 60px (the vCard4 overhang), with the name as Title Small, the role in 13px muted (one line with ellipsis, two on phones), the quote clamped to three lines, and a gold quote-mark SVG at 35% in the corner. The whole card is a button that opens the dialog; hover lights the gold edge. Avatars come from the MIT-licensed `alohe/memojis` set (`public/testimonials/LICENSE.txt`), accepted by the owner as illustrations rather than likenesses, with an initials fallback. Quotes stay in their original language with an honest `lang`; on `/en` a muted note says so. Carousel dots have 24px targets around a 10px mark; the active one stretches to a 20px gold-gradient pill.

### Dialog
A full-viewport scrim (navy-black at 72%, 4px blur) around a 42rem Panel Navy card with a Hairline border, 20px radius and Button lift. It enters in 320ms (rising 1.5rem from 96% scale, expo-out) and exits in 180ms ease-in, with no motion under reduced motion. It has a 40px close button in the corner, the date in gold, a body that scrolls internally, and a relation footnote under a Hairline divider. Focus returns to the card that opened it.

### Timeline
Career entries hang on a 1px Hairline rail: a 9px gold-gradient dot with a faint gold ring, the role as Title Small, the company in white with location in muted, the period in gold tabular numerals, and bullets with 5px muted dots. Each section head pairs an icon tile with a Title.

### Stack Chips
Well Navy chips with a Hairline border and 12px radius. Each holds a 30px badge tinted at 14% with a stroke icon in one of seven tones (amber #ffbc5e, blue #78a5ff, cyan #5ee7ff, green #94e2a8, violet #b7a7ff, rose #ff8fa6, neutral Body Gray) and a 14px white name.

### Next-Case Link
An inner card spanning the panel: the next case's title (17px/500 white) on the left and a gold "Siguiente caso →" cue on the right. Hover lights the gold edge and wash and nudges the arrow 4px right (no nudge under reduced motion). It wraps from the last case to the first.

## Do's and Don'ts

### Do:
- **Do** keep the vCard4 frame at its proportions: 297/942 columns with a 25px gap, the nav tab in the panel's top-right corner, and the identity card always present.
- **Do** keep gold for state, action and time, and put Ink on any gold fill.
- **Do** draw every icon as authored inline SVG in `currentColor` with round-capped strokes of 1.5–2; the LinkedIn and GitHub marks and the quote mark are the only filled icons.
- **Do** frame every face as a rounded square on the Matte gradient.
- **Do** theme the browser's own surfaces from the palette: gold selection on Ink, gold caret, `accent-color`, the 2px gold focus ring at a 3px offset, navy scrollbar colors and tabular numerals in dates.
- **Do** give every new transition a reduced-motion branch, as the crossfade, cover zoom, dialog and panel transition already do.
- **Do** keep hit targets at 24px or more (carousel dots 24px, tabs and the language switch 40px, buttons 40–44px).
- **Do** draw a new case's motif from the same parts (panels, ink lines, traces, one gold accent), derive its tone from its slug, and keep it geometric: no screenshots, logos or figures.

### Don't:
- **Don't** put a kicker, eyebrow or uppercase label above a heading; the 12px uppercase label names data only.
- **Don't** use gradient text; the gold gradient fills shapes only.
- **Don't** put a bar down one side of a rounded box; use the full 1px edge, a tint or a leading icon.
- **Don't** use unicode glyphs or emoji as icons.
- **Don't** show client screenshots, client logos, traffic or performance numbers, or any metric not written in the case files.
- **Don't** build a landing-page hero, big-number stats or a marketing band inside the panel.
- **Don't** number case cards or add tag chips to them.
- **Don't** crop faces into circles.
- **Don't** add a second accent color outside the case covers and stack chips.
- **Don't** translate a recommendation or drop its `lang` attribute.
