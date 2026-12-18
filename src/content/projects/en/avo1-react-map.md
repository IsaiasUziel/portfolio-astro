---
locale: en
published: true
title: React map experience integrated into WordPress
excerpt: React and TypeScript application with OpenLayers, custom tiles, and an optimized build designed to integrate into an existing WordPress site.
role: Frontend developer
stack:
  - React
  - TypeScript
  - Vite
  - OpenLayers
  - Mapbox
  - Tailwind CSS
featured: false
order: 4
---

Frontend integration case study where a modern interactive experience had to coexist with an existing WordPress ecosystem.

Built with React, TypeScript, and OpenLayers, the application shows an interactive route map with filters and directions. Before building the micro frontend, I developed a script to capture all tiles from a specific area with Mapbox. I used those tiles to build a custom cartographic base for the experience. Beyond the interface, I had to prepare the map's visual data and package the application as an isolated view inside WordPress, with control over dependencies, assets, styles, and performance.

## Key decisions

- Build the experience as an independent React application to encapsulate interactive logic.
- Create a preliminary Mapbox tile capture script to customize the map's visual base for a defined area.
- Use TypeScript to define clear contracts between components, services, hooks, and map data.
- Integrate OpenLayers to handle maps, custom tiles, markers, and zoom levels.
- Configure Vite with separated chunks for React and OpenLayers to reduce loading and maintenance friction.
- Prepare the WordPress integration through dedicated templates and build-generated assets.

## Outcome achieved

The solution delivered a modern, maintainable map experience integrated as an isolated view in WordPress without turning the whole site into a SPA or compromising the existing architecture.
