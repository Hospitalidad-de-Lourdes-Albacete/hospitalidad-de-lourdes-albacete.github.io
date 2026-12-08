---
name: optimizacion-web
description: Rendimiento y accesibilidad de la web estática de la Hospitalidad de Lourdes de Albacete (Core Web Vitals, imágenes, vídeo, fuentes). Úsala al añadir fotos o vídeos, cuando la web vaya lenta, al auditarla o antes de publicar.
---

# Optimización web

## Medir primero

Lighthouse en modo **móvil** (Chrome, F12 → Lighthouse) sobre `http://localhost:8000` o la web
publicada. Anota las cifras, corrige lo que falle y vuelve a medir. Sin medición no se optimiza.

Umbrales: **LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1**. INP se mide con uso real o con el panel
Performance; Lighthouse no lo da. No instales herramientas sin preguntar.

## Imágenes (`img/`)

- WebP o AVIF. Ancho ajustado al uso (máx. 1600 px). Objetivo: menos de 150–200 KB.
- `width` y `height` siempre, para evitar saltos (CLS).
- `loading="lazy" decoding="async"` en todas **salvo la principal**, que lleva
  `fetchpriority="high"`.
- `srcset`/`sizes` si la diferencia entre móvil y escritorio es grande.
- Sin metadatos EXIF ni GPS.

## Vídeo y audio

- Comprimido (H.264, máx. 1280 px), con `controls`, `preload="metadata"` y `poster`.
- Nunca autoplay con sonido. Con voz: subtítulos o transcripción.
- Si pesa mucho, pregunta antes de alojarlo fuera.

## Fuentes y código

- Preferir fuentes del sistema. Como mucho una familia y dos pesos, en WOFF2 autoalojado con
  `font-display: swap`.
- Un CSS y un JS (`<script src="js/main.js" defer>`). Sin librerías.
- Animar solo `transform` y `opacity`.

## Accesibilidad

- `lang="es"`, `<title>` y `meta viewport` sin bloquear el zoom.
- Enlace «Saltar al contenido», landmarks y jerarquía de títulos.
- `alt` en imágenes, `aria-label` en botones de solo icono, textos de enlace descriptivos.
- Todo manejable con teclado.

SEO: aplazado (ver `CLAUDE.md`). Su puntuación en Lighthouse no cuenta por ahora.

## Checklist final

- [ ] Medido antes y después en móvil
- [ ] LCP ≤ 2,5 s, CLS ≤ 0,1, sin bloqueos al interactuar
- [ ] Lighthouse: Rendimiento, Accesibilidad y Buenas prácticas ≥ 90
- [ ] Imágenes optimizadas, con dimensiones y carga diferida correcta
- [ ] Ningún vídeo con sonido automático
- [ ] Sin errores en consola ni archivos que den 404
