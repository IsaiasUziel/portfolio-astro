---
locale: es
published: true
title: Experiencia cartográfica React integrada en WordPress
excerpt: Aplicación React y TypeScript con OpenLayers, tiles personalizados y build optimizado para integrarse dentro de un sitio WordPress existente.
role: Desarrollador frontend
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

Caso de integración frontend donde una experiencia interactiva moderna debía convivir con un ecosistema WordPress existente.

La aplicación, hecha con React, TypeScript y OpenLayers, muestra un mapa interactivo de rutas con filtros y direcciones. Antes de construir el micro frontend, desarrollé un script para capturar todos los tiles de una zona específica con Mapbox. Con esos tiles generé una base cartográfica personalizada para la experiencia. Además de la interfaz, había que preparar los datos visuales del mapa y empaquetar la aplicación como una vista aislada dentro de WordPress, con control sobre dependencias, assets, estilos y rendimiento.

## Decisiones principales

- Construir la experiencia como una aplicación React independiente para encapsular la lógica interactiva.
- Crear un script previo de captura de tiles con Mapbox para personalizar la base visual del mapa según una zona definida.
- Usar TypeScript para definir contratos claros entre componentes, servicios, hooks y datos del mapa.
- Integrar OpenLayers para manejar mapas, tiles personalizados, marcadores y niveles de zoom.
- Separar en Vite los chunks de React y OpenLayers para simplificar la carga y el mantenimiento.
- Preparar la integración en WordPress mediante templates específicos y assets generados por el build.

## Resultado obtenido

La solución dejó disponible una experiencia de mapa moderna y mantenible, integrada como una vista aislada en WordPress sin convertir todo el sitio en una SPA ni comprometer la arquitectura existente.
