---
name: ahorro-tokens
description: Cómo trabajar en este proyecto gastando pocos tokens (buscar antes de leer, leer por rangos, editar sin reescribir, filtrar salidas). Úsala antes de tareas grandes, al tocar archivos largos o al revisar toda la web.
---

# Ahorro de tokens

## Leer

- Busca antes de leer: Grep de `id="voluntariado"`, `--color-marca` o el nombre de la función en
  `index.html`, `css/estilos.css` o `js/main.js`.
- Lee solo el rango necesario (`offset` y `limit`).
- No leas enteros archivos enormes, minificados, SVG largos ni PDF. No abras imágenes salvo que
  haga falta verlas.
- No releas lo que acabas de editar.

## Editar

- `Edit` con fragmentos cortos y únicos. No reescribas archivos completos.
- No reformatees ni reordenes: genera diffs enormes.
- Agrupa los cambios relacionados (HTML y su CSS) en una misma tanda.

## Comandos

- Filtra la salida: `git status --short`, `git diff --stat`, `git log --oneline -10`.
- En PowerShell, `Select-Object -First N`; nada de listados recursivos sin filtro.

## Planificar

- Antes de un cambio grande (nueva sección, rediseño), un plan de pocas líneas y visto bueno.
- Sin subagentes salvo que se pidan.
- Entre tareas sin relación, sugiere `/clear`.
- `CLAUDE.md` por debajo de 200 líneas; lo específico va en las skills.

## Checklist final

- [ ] Se buscó antes de leer
- [ ] Solo se leyeron los rangos necesarios
- [ ] Ediciones mínimas, sin reformateo
- [ ] Salidas de comandos filtradas
- [ ] Resumen final breve
