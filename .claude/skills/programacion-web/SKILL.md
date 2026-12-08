---
name: programacion-web
description: Convenciones de código y recetas para la web de la Hospitalidad de Lourdes de Albacete (HTML, CSS y JS sin dependencias). Úsala siempre que haya que crear o editar index.html, css/estilos.css o js/main.js, añadir secciones, contenido, imágenes, documentos o enlaces.
---

# Programación web

HTML, CSS y JavaScript sin dependencias ni build. Archivos previstos: `index.html`,
`css/estilos.css`, `js/main.js`, `img/`, `docs/`. Mientras el proyecto esté vacío son una
propuesta: confirma antes de crear la primera versión. Si el código real difiere, síguelo y
actualiza esta skill.

## Principios

- **Cambio mínimo**: toca solo lo necesario. No refactorices ni reformatees lo demás.
- **Respeta lo existente**: mismo estilo de nombres, sangría y sintaxis que el archivo.
- **HTML semántico**: `header`, `nav`, `main`, `section`, `article`, `footer`; `button` para
  acciones y `a` para navegar. Un solo `h1` y títulos sin saltos de nivel.
- **Mejora progresiva**: el contenido se lee y se navega sin JavaScript.
- **Seguridad**: `textContent` antes que `innerHTML`. `innerHTML` solo con cadenas propias y
  fijas, nunca con datos externos.
- **Enlaces externos**: `rel="noopener"` siempre que lleven `target="_blank"`.
- **Nombres** en español, sin tildes ni espacios: clases, ids y archivos (`quienes-somos`,
  `img/gruta-800.webp`).
- Rutas relativas. `localStorage`, si se usa, dentro de `try/catch`.

## Recetas

### Añadir una sección
1. En `index.html`, dentro de `<main>`:
   `<section id="voluntariado" aria-labelledby="t-voluntariado"><h2 id="t-voluntariado">…</h2></section>`.
2. Añade su enlace en `<nav>` (`href="#voluntariado"`).
3. Estilos en `css/estilos.css`, reutilizando variables y clases (ver `estetica-web`).
4. Comprueba que la cabecera fija no tapa el título al navegar (`scroll-margin-top`).

### Añadir o cambiar contenido
1. Usa solo textos y datos facilitados por la persona usuaria o la asociación.
2. Lo que falte: `[PENDIENTE: dato]`, y avisa al terminar.
3. Fechas con `<time datetime="AAAA-MM-DD">`.
4. Busca con Grep si el dato aparece en más sitios y actualízalos todos.

### Traducciones
La web es solo en español y no hay sistema de idiomas. No lo montes por adelantado. Si se pide
otro idioma, propón primero cómo hacerlo; desde entonces todo texto nuevo lleva su traducción.

### Añadir una imagen
1. Confirma el permiso si salen personas (ver privacidad en `CLAUDE.md`).
2. Optimiza y quita metadatos (ver `optimizacion-web`). Guarda en `img/`.
3. `<img src="img/…" alt="…" width="…" height="…" loading="lazy" decoding="async">`.
   La imagen principal va sin `loading="lazy"` y con `fetchpriority="high"`.
4. `alt` describe lo que se ve, sin nombres de personas. Decorativas: `alt=""`.

### Añadir un documento
PDF en `docs/`, sin datos personales ni en el texto ni en las propiedades del archivo. El
enlace indica formato y tamaño: «Hoja informativa (PDF, 200 KB)».

### Pie de página
Incluye siempre la nota de asistencia de IA con los modelos usados, igual que en `README.md`.

## Checklist final

- [ ] Sin errores en la consola del navegador
- [ ] Enlaces internos y externos funcionan
- [ ] Se usa con teclado y el foco se ve
- [ ] Revisado a 360 y 1280 px
- [ ] Se lee con JavaScript desactivado
- [ ] Sin datos inventados ni marcas `[PENDIENTE` olvidadas
- [ ] Sin teléfono, dirección, DNI, secretos ni datos de personas
- [ ] Nota de IA presente en el pie y en el README
- [ ] Sin commit ni push si no se ha pedido
