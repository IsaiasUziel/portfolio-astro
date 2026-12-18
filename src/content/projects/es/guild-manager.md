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

Producto de Enstate Labs en producción, construido con el stack que uso a diario en el estudio.

Guild Manager es una plataforma para comunidades de juegos MMO. Un gremio organiza ahí su roster de miembros y personajes, sus eventos con la asistencia de cada miembro, el reclutamiento, los puntos DKP y el reparto de botín. La plataforma sincroniza el roster con los roles de Discord. Una configuración por juego, guardada en Convex, define cómo funciona cada juego, así que el mismo producto sirve a varios.

Formo parte del equipo de Enstate que diseña y construye Guild Manager. Participo en la ideación de funcionalidades, las desarrollo en todo el stack y mejoro las que ya existen.

## Aportes principales

- En cada funcionalidad trabajo el modelo de datos y los permisos en Convex, y la interfaz en TanStack Start y React.
- Trabajo en la app de escritorio para Windows, macOS y Linux. La app maneja inscripciones, asistencia y botín, y muestra un overlay dentro del juego.
- Construí perfiles de personaje que muestran los datos de cada juego.
- Construí el mercado del gremio, donde los miembros publican lo que ofrecen. Funciona en la web y en el overlay.
- Agregué versiones en Markdown de las páginas públicas para que buscadores y asistentes de IA puedan leerlas y citarlas.
- Trabajé en el tooling compartido: formato y lint con Biome, y chequeos de tipos.

## Cómo está construido

Convex guarda casi todos los datos del producto y ejecuta la lógica de servidor. Better Auth corre dentro de Convex y permite iniciar sesión con Discord. La web usa TanStack Start y React sobre Bun. El producto también tiene un bot de Discord y tareas programadas en Trigger.dev.

## Resultado obtenido

Guild Manager está en producción en guildmanager.app, con app web y de escritorio, y publica sus cambios en un changelog. De los casos de este portfolio, es el que mejor muestra cómo trabajo hoy en Enstate.
