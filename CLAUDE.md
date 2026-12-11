# Web de la Hospitalidad de Lourdes de Albacete

Sitio web estático para la Hospitalidad de Lourdes de Albacete. Solo en español.

**Estado (2026-12-11):** parte informativa por temas (portada con mosaico y una página por
tema, en bloques cortos de texto con su foto; servicios en desplegables), sin publicar todavía.
Los textos están resumidos del documento original: conviene que la asociación los revise. Test publicado (`test.html`, `js/test.js`). Falta el
texto de «cómo participar». Los textos de la portada vienen del documento «Signos de Lourdes»
de la organización (no se sube).

**Fotos (orden expresa):** no pongas ni subas ninguna sin permiso de quien lleva el proyecto.
Autorizadas: `img/*.webp`. No añadas avisos de autorización en la web. Cada foto nueva necesita
permiso. Los originales `.jpeg` no se suben.

- Preguntas y puntuación del test: `BANCO` (`js/preguntas.js`); cada partida saca `POR_PARTIDA`
  (`js/test.js`). Cada pregunta lleva una respuesta por servicio. Los textos vienen de un PDF de la
  organización que **no se sube**: sus imágenes son capturas de móvil con datos personales.

- Repositorio: `Hospitalidad-de-Lourdes-Albacete/hospitalidad-de-lourdes-albacete.github.io`
- Web: https://hospitalidad-de-lourdes-albacete.github.io/ (GitHub Pages desde `deployment`)
- Tendrá dos partes: una informativa y un test que orienta sobre en qué servicio encaja mejor
  cada persona.
- **La información es lo principal y el test es secundario.** El test queda como un acceso
  discreto al final de la portada y en el menú.

## Diseño

Paleta «Luz de vela»: fondo blanco; ámbar y marrón en detalles, botones y respuesta elegida.
Respuestas con aspecto de botón. Variables en `css/estilos.css`; letras autoalojadas en `fonts/`
(Cormorant Garamond y Source Sans 3, OFL). En móvil, compacto.

- Símbolo: el emblema de la web oficial (https://hospitalidadlourdesalbacete.org/), en
  `img/simbolo.png`, `img/favicon.png` e `img/icono-144.png`.
- Botones: contorno ámbar (los secundarios, gris), letra normal sin negrita y flecha en ámbar.
  Los efectos de movimiento van solo dentro de `prefers-reduced-motion: no-preference`.
- En los resultados el título va aparte: nunca sobre una foto.
- Fotos en los resultados del test y dentro de las secciones de la portada (decisión del
  2026-12-10). Nunca con un título encima.
- No gustan: azules, colores pastel, grandes paneles de color, arcos o semibóvedas, fondos
  oscuros ni rótulos pequeños encima de los títulos.

## Por confirmar (no darlo por hecho)

- Nombre oficial completo, y si esta es la web oficial de la asociación.
- Objetivo y público. Hipótesis de trabajo: informar a personas enfermas, mayores, familias y
  voluntariado. Por eso se prioriza la legibilidad.
- Secciones y textos. Propuesta: inicio, quiénes somos, peregrinación, voluntariado, contacto.
- Logotipo, colores, fotos y si habrá tema oscuro.
- Dominio propio.
- Preguntas, servicios y resultados del test. Propuesta: calcularlo en el navegador, sin
  guardar ni enviar respuestas.

## Tecnología propuesta

HTML, CSS y JavaScript sin dependencias ni build.

```
index.html        # portada: lema, foto y mosaico de temas
lourdes.html      # signos de Lourdes
jovenes.html      # los jóvenes en la Hospitalidad
scouts.html       # los scouts y otras formas de servir
servicios.html    # los servicios, en desplegables (<details>)
css/estilos.css   # variables y estilos
test.html         # test de servicios
js/preguntas.js   # banco de preguntas del test
js/test.js        # lógica del test; el resto de la web se lee sin JS
img/              # imágenes optimizadas
docs/             # documentos públicos aprobados (PDF)
README.md         # qué es, cómo verla, derechos y asistencia de IA
.claude/skills/   # skills del proyecto
```

## Comandos

- Previsualizar: `python -m http.server 8000` en la raíz y abrir `http://localhost:8000`.
- No hay build, tests ni linter.
- Desplegar: ver «Ramas». Un `push` a `main` o `dev` no cambia la web.

## Ramas

| Rama | Contenido |
|---|---|
| `dev` | Desarrollo. Aquí se trabaja. |
| `main` | Proyecto completo y revisado. Recibe `dev`. |
| `deployment` | Solo lo necesario para que la web funcione. Es la que se publica. |

Flujo: `dev` → `main` → `deployment`. Pasar de una rama a otra solo cuando se pida.

- `dev` a `main`: `git switch main; git merge --ff-only dev; git push; git switch dev`
- Publicar: **nunca hagas merge hacia `deployment`** (arrastraría `CLAUDE.md`). Se copian solo
  los archivos de la web, desde Git Bash:

```
git worktree add "$TEMP/publicar" deployment
cd "$TEMP/publicar"
git rm -rq . && git checkout main -- '*.html' css js img fonts
git commit -m "Publicar: <qué cambia>" && git push
cd - && git worktree remove "$TEMP/publicar"
```

Si la web usa `img/`, añádela a esa lista. Otras carpetas nuevas, igual.

## Arquitectura propuesta

- Una página por tema, todas con el mismo `<header>`, `<nav>` y `<footer>`. En cada página
  el título del tema es el único `<h1>`, y al final hay un paso al tema siguiente
  (`.paginador`). Para textos largos, mejor partir en páginas o desplegables que alargar una
  página.
- Rutas relativas (`img/…`, no `/img/…`), para que funcione en una subcarpeta de GitHub Pages.
- Colores, espaciado y tipografía salen de variables CSS en `:root`.
- Sin sistema de traducción: la web es solo en español (`<html lang="es">`). Si algún día es
  multilingüe, todo texto nuevo llevará su traducción.

## Reglas obligatorias

1. Respeta la tecnología del proyecto. No añadas dependencias, frameworks ni build sin
   preguntar. En un proyecto vacío, propón primero HTML, CSS y JS sin dependencias.
2. Móvil primero y accesibilidad siempre.
3. Haz commit o push solo cuando se pida.
4. Commits en español, cortos y descriptivos. **Sin líneas `Co-Authored-By` ni menciones a la
   IA en los commits.**
5. La asistencia de IA, con los modelos usados, se indica en el `README.md` y en la propia
   página (pie). Modelos usados hasta ahora: Claude Sonnet 5.5. Añade los nuevos.
6. Verifica en el navegador antes de dar algo por terminado y di lo que no hayas podido probar.

## Privacidad (el repositorio será público)

- Nunca commitees ni envíes a servicios externos secretos, `.env`, tokens ni datos personales.
- No publiques teléfono, dirección ni DNI.
- **Nunca datos de peregrinos, enfermos o voluntariado**: nombres, listados, inscripciones,
  habitaciones, necesidades médicas. Los datos de salud y de creencias religiosas tienen
  protección especial.
- **Fotos y vídeos de personas** solo con permiso confirmado. Especial cuidado con menores y
  personas enfermas. Si no consta el permiso, pregunta antes de añadirlos al repositorio: lo
  que entra en el historial de git es difícil de borrar.
- Quita los metadatos (EXIF, ubicación GPS) de las imágenes.
- Los archivos originales con datos (hojas de cálculo, formularios, fotos sin revisar) se
  guardan fuera de esta carpeta.
- Sin formularios, analítica, cookies, mapas ni vídeos incrustados sin preguntar: envían datos
  de quien visita a terceros y pueden exigir textos legales.
- No redactes aviso legal ni política de privacidad como definitivos: debe revisarlos la
  asociación.

## Contenido y tono

- No inventes contenido, experiencia, cifras ni títulos. Tampoco fechas de peregrinación,
  precios, historia, cargos, citas ni testimonios.
- Si falta un dato, deja una marca visible `[PENDIENTE: …]` y avisa. No publicar con marcas.
- Tono cercano y profesional. Frases cortas. Sin exageraciones.
- Lenguaje claro, sin tecnicismos. Trato respetuoso hacia las personas enfermas, sin
  paternalismo ni sensacionalismo.

## Derechos y SEO

- Repositorio público **sin licencia**: todos los derechos reservados. No añadas `LICENSE`.
- Logotipos, fotos, textos o himnos ajenos solo con permiso y, si procede, con su autoría.
- SEO: aplazado. Solo `<title>`, `meta description` y `lang="es"`. Pregunta antes de añadir
  Open Graph, datos estructurados, sitemap o `noindex`.

## Skills del proyecto (`.claude/skills/`)

| Skill | Cuándo usarla |
|---|---|
| `programacion-web` | Crear o editar HTML, CSS o JS: secciones, contenido, imágenes |
| `estetica-web` | Colores, tipografía, espaciado, layout, animaciones, móvil |
| `optimizacion-web` | Rendimiento, imágenes y vídeo, fuentes, accesibilidad, revisión previa a publicar |
| `ahorro-tokens` | Tareas grandes o archivos largos |

## Flujo de trabajo

1. Si el cambio es grande, propón un plan breve y espera el visto bueno.
2. Busca la zona con Grep y lee solo ese rango.
3. Edita lo mínimo.
4. Verifica en el navegador a 360 y 1280 px.
5. Resume lo hecho, lo no probado y las dudas. Commit solo si se pide.
