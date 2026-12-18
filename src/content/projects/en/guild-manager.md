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

An Enstate Labs product in production, built on the stack I use every day at the studio.

Guild Manager is a platform for MMO gaming communities. A guild uses it to run its roster of members and characters, its events with each member's attendance, recruitment, DKP points, and loot distribution. The platform syncs the roster with Discord roles. A per-game configuration stored in Convex defines how each game works, so the same product serves several games.

I'm part of the Enstate team that designs and builds Guild Manager. I take part in shaping features, build each one across the whole stack, and improve the ones that already exist.

## Main contributions

- On each feature I work on the data model and permissions in Convex and the interface in TanStack Start and React.
- I work on the desktop app for Windows, macOS, and Linux. The app handles sign-ups, attendance, and loot, and shows an overlay inside the game.
- I built character profiles that show each game's data.
- I built the guild market, where members post what they offer. It works on the web and in the overlay.
- I added Markdown versions of the public pages so search engines and AI assistants can read and cite them.
- I worked on the shared tooling: formatting and linting with Biome, and type checks.

## How it's built

Convex stores almost all of the product's data and runs the server logic. Better Auth runs inside Convex and handles Discord sign-in. The web app uses TanStack Start and React on Bun. The product also has a Discord bot and scheduled jobs on Trigger.dev.

## Outcome

Guild Manager is in production at guildmanager.app, with web and desktop apps, and publishes its changes in a changelog. Of the cases in this portfolio, it best shows how I work at Enstate today.
