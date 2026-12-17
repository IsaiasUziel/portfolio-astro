---
version: 1
slug: "src-components-pages-homepage-astro"
primary_target: "src/components/pages/HomePage.astro"
related_targets: ["src/layouts/BaseLayout.astro","src/pages/es/resume.astro","src/pages/es/projects.astro","src/pages/es/projects/[slug].astro","src/pages/404.astro"]
---

## Scope

Whole site shell plus home, career, case archive, case detail and 404, in both locales. Visitor mode: Experience (portfolio), with a recruiter as the primary visitor.

## Audience and job

A recruiter or talent partner who needs title, years, companies, evidence and a way to reach Isaías within a minute. Proof: roles per case, seven recommendations (five from people he supervised), the full resume at resume.icordero.dev. Constraints: PRODUCT.md, bilingual parity, recommendations in their original language, no fabricated metrics.

## Chosen direction

The owner pinned the vCard4 style-2 template as the reference and kept his palette. Testimonial avatars come from the public `alohe/memojis` set (owner's choice, accepted that faces are not the real people). His photo is the sidebar face; his memoji appears on hover and on the 404.

## Direction contract

THESIS: Return the site to the vCard4 style-2 frame the owner chose, an identity card beside a tabbed content panel at the template's proportions, and refuse the landing-page hero that grew inside the panel.

OWN-WORLD: Navy canvas #161822, panels #1c1e2b with 1px navy borders, nav tab #292c3d, gold #ffdb6e to #ffbc5e reserved for the active tab, title bars, icon strokes, timeline dots and carousel dots. Poppins 300 body at 15px/1.65 and 600 headings at 32/24/18px. Rounded-square avatar boxes (radius 32), inner cards with a faint gold top-left edge that fades out, icon tiles of 48px with radius 12.

STORY: The visitor sees name, Senior Software Engineer, photo and contact rows at once in the sidebar, reads a short "Sobre mí", scans "Qué hago" (four real capabilities), sees three featured cases with role, and reads recommendations from people he led. Resume, email and LinkedIn stay one click away at any scroll position.

FIRST VIEWPORT: At 1200px and wider, a 297px sidebar card on the left (176px rounded-square photo, 26px name, title pill, separator, rows for Email, LinkedIn, Currículum and Ubicación, social row) and a 942px panel on the right with the nav tab in its top-right corner (Inicio, Trayectoria, Casos, Contacto, EN) and a 32px "Sobre mí" title with gold bar at top-left, two paragraphs, then "Qué hago" cards starting above the fold. Below 1200px a compact sidebar card sits on top (120px avatar, 80px on phones) with a contacts toggle in its corner; below 992px the nav is a fixed bottom bar. Primary actions are the sidebar Currículum and Email rows.

FORM: Pinned by the owner, seed: none (pinned): "mi inspiración siempre fue https://art-template.ru/vcard4/style-2/index.html siempre me gustó ese portfolio y es por eso que el mío es muy similar pero siento que comenzó a quedar desproporcionado y se fue alejando" and "Los colores que tengo son los que me gustaron siempre". Signature interaction: the sidebar avatar crossfades from photo to memoji on hover and focus. Motion grammar: vCard4's 0.3 to 0.4s ease-in-out hover transitions and one panel transition between tabs; reduced motion respected.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- New copy for "Sobre mí" and "Qué hago" needs the owner's approval before merge.
