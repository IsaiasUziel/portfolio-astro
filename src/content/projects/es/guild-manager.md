---
locale: es
published: true
title: Guild Manager, gestión de gremios para juegos en línea
excerpt: Plataforma pública para que las comunidades de juegos MMO organicen su roster, eventos, asistencia, reclutamiento y botín en un solo lugar, sincronizada con Discord.
role: Ingeniero de software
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

Caso de producto en producción de Enstate Labs, construido con el mismo stack que uso a diario.

Guild Manager es una plataforma para comunidades de juegos MMO. Reúne en un solo lugar lo que un gremio suele repartir entre planillas, bots y mensajes: el roster de miembros y personajes, los eventos con su asistencia, el reclutamiento, los puntos DKP y el reparto de botín. Mantiene sincronizados los roles de Discord y sirve a varios juegos desde una configuración por juego, sin duplicar el producto.

Formo parte del equipo que lo diseña y construye. Mi trabajo ha sido transversal: participo en la ideación de funcionalidades, las llevo de punta a punta, mejoro las existentes y cuido las herramientas que mantienen sano el código a medida que crece.

## Aportes principales

- Funcionalidades completas, desde el modelo de datos y los permisos en Convex hasta la interfaz en TanStack Start y React.
- Trabajo en la app de escritorio para Windows, macOS y Linux, que acerca inscripciones, asistencia y botín al momento de jugar.
- Perfiles de personaje y herramientas de gremio conectadas a los datos de cada juego.
- Un mercado interno del gremio, compartido entre la web y la app de escritorio.
- Páginas públicas preparadas para buscadores y asistentes de IA.
- Tooling compartido: formato y lint con Biome, y chequeos de tipos en todo el proyecto.

## Cómo está construido

Convex es la fuente de verdad de casi todos los dominios, y Better Auth corre dentro de Convex con inicio de sesión mediante Discord. La web usa TanStack Start sobre Bun. Un bot de Discord y tareas programadas completan el producto.

## Resultado obtenido

Guild Manager está en producción en guildmanager.app, con app web y de escritorio. Es el caso más cercano a mi trabajo actual: un producto real, un stack moderno y entregas continuas junto al equipo.
