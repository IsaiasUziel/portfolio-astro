---
locale: en
published: true
title: Guild Manager, guild management for online games
excerpt: A public platform where MMO gaming communities run their roster, events, attendance, recruitment, and loot in one place, synced with Discord.
role: Software Engineer
stack:
  - TanStack Start
  - React
  - TypeScript
  - Convex
  - Better Auth
  - Tailwind CSS
  - Bun
href: https://guildmanager.app
featured: true
order: 0
---

An Enstate Labs product case study in production, built on the same stack I use every day.

Guild Manager is a platform for MMO gaming communities. It brings together what a guild usually spreads across spreadsheets, bots, and messages: the roster of members and characters, events and their attendance, recruitment, DKP points, and loot distribution. It keeps Discord roles in sync and serves several games from a per-game configuration, without duplicating the product.

I'm part of the team that designs and builds it. My work has been cross-cutting: I take part in shaping features, carry them end to end, improve existing ones, and look after the tooling that keeps the codebase healthy as it grows.

## Main contributions

- Complete features, from the data model and permissions in Convex to the interface in TanStack Start and React.
- Work on the desktop app for Windows, macOS, and Linux, which brings sign-ups, attendance, and loot to the moment of play.
- Character profiles and guild tools connected to each game's data.
- An internal guild market shared between the web and the desktop app.
- Public pages prepared for search engines and AI assistants.
- Shared tooling: formatting and linting with Biome, and type checks across the project.

## How it's built

Convex is the source of truth for almost every domain, and Better Auth runs inside Convex with Discord sign-in. The web app uses TanStack Start on Bun. A Discord bot and scheduled jobs round out the product.

## Outcome

Guild Manager is in production at guildmanager.app, with web and desktop apps. It's the case closest to my current work: a real product, a modern stack, and continuous delivery with the team.
