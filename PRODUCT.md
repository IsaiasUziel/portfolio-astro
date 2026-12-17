# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is a recruiter or talent partner, usually not technical, who reaches icordero.dev from LinkedIn, a shared link, or a search for Isaías's name. They filter fast: current title, years of experience, companies, stack, languages, and how to reach him or save the profile. They often read in English while most source material is in Spanish.

## Product Purpose

A personal-brand site for Isaías Cordero, Senior Software Engineer. Since 2026-12 there is no active job search: the site backs his profile whenever someone looks him up. Success is a recruiter who, within about a minute, knows his title, that he has worked professionally since 2017, the companies he worked for, what he is strong at (frontend architecture and hands-on technical leadership), and where to get the full resume or contact him.

## Positioning

He led the development area of a digital agency (Want, 2021–2026) while staying close to the code, after growing from full-stack developer at Agencia Fixu (2017–2021). The evidence is specific and his own: three consecutive years as lead developer of the Teletón Chile live-event landing, the secure tool that updates the public Teletón total, an agency-wide WordPress architecture modernization, a React and OpenLayers map embedded in WordPress, an AI-agent adoption playbook for a development team, design-system operations, and seven LinkedIn recommendations, five from people he supervised.

## Operating Context

- Bilingual site: Spanish is the default at `/` (also `/es`), English at `/en`. Every page exists in both locales with matching routes, canonical URLs, and hreflang.
- Pages: home, resume ("Trayectoria"), case archive, one page per case, and a bilingual 404.
- The full resume, exportable to PDF, lives on a separate site: `https://resume.icordero.dev/` (es) and `https://resume.icordero.dev/en/`.
- Contact channels are email and LinkedIn, from `src/content/contact-social/`. Location: Rengo, Chile.

## Capabilities and Constraints

- Astro 7 static site with Tailwind CSS v4 and Content Collections, deployed on Vercel, built with Bun on Node 26.
- All copy comes from `src/content/` or the per-locale copy objects in the page components; the redesign changes presentation, not facts.
- Release gate (`scripts/release-quality-gate.mjs`): required routes, a JS budget, robots.txt and a sitemap of canonical pages.
- Unit tests (Vitest) and e2e tests (Playwright) cover content governance, routes, accessibility, and visual polish; they must keep passing or be updated with the change.
- Open decision: none recorded.

## Brand Commitments

- Name "Isaías Cordero" and the title "Senior Software Engineer" everywhere, read from the profile `headline`.
- The gold brand color (the current `#ffdb6e` family) stays as his color.
- His photo is the primary face of the site; the memoji (`public/avatar/my-avatar-memoji.png`) appears as a secondary, more personal detail.
- Testimonials keep their original wording and language on every locale; they are never translated.
- Visual reference, binding by the user's choice on 2026-12-17: the vCard4 "style-2" portfolio template (`https://art-template.ru/vcard4/style-2/index.html`). The site keeps that structure and its proportions: an identity card beside a content panel with tabs in its corner. It uses the user's own palette (navy canvas and panels, gold accent) instead of the template's grays.
- Tone: personal and warm but serious. It must not feel playful or loud for a senior and leadership profile, and must not feel cold or generic. Because the frame follows a known template, what makes the site his own is his photo and memoji, his palette, the case visuals, and real evidence.

## Evidence on Hand

- Profile, availability line, and summary: `src/content/profile/{es,en}/index.md`.
- Experience: `src/content/experience/{es,en}/` (Want, Agencia Fixu).
- Seven case studies with role, stack, decisions, and outcomes: `src/content/projects/{es,en}/`.
- Skills by category: `src/content/skills/{es,en}/index.md`.
- Seven recommendations with name, role, relationship, date, and LinkedIn URL: `src/content/testimonials/` (all in Spanish).
- Photos and memoji: `public/avatar/`. Default social image: `public/og/`.
- Absent, and not to be fabricated: traffic or performance numbers, client logos, screenshots of client work, team sizes, and any metric not written in the case files. Case visuals are honest abstract illustrations.

## Product Principles

1. Evidence before self-description: title, years, companies, roles, and recommendations carry the seniority claim.
2. A first-time visitor finds the title, experience span, resume, and contact without hunting.
3. Personal but serious: his own face, voice, and color, in a register that fits a senior engineer and team lead.
4. Both languages are first-class; original-language quotes are marked as such.

## Accessibility & Inclusion

WCAG 2.2 AA: keyboard reachable with a visible focus ring, honest `lang` on content shown in a language other than the page's, reduced-motion support, readable line lengths, and touch targets of at least 24 px.
