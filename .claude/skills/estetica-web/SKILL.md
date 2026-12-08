---
name: estetica-web
description: Guía de diseño visual de la web de la Hospitalidad de Lourdes de Albacete (variables CSS, contraste, tipografía, espaciado, móvil, animaciones). Úsala al definir o cambiar colores, fuentes, layout, tarjetas, botones, animaciones o el aspecto en móvil.
---

# Estética web

Tono visual: sereno, cálido y claro. La legibilidad va antes que la decoración: puede haber
personas mayores o con baja visión.

## Sistema de diseño

Paleta «Luz de vela», definida en `css/estilos.css`. Reutilízala.

| Variable | Uso |
|---|---|
| `--color-fondo`, `--color-texto`, `--color-texto-suave` | blanco y texto |
| `--color-acento` | palabra destacada y avisos |
| `--color-llama`, `--color-llama-oscura` | botones, respuesta elegida, filetes, relieve |
| `--color-borde`, `--color-borde-control`, `--color-foco` | separadores, controles, foco |
| `--esp-1` … `--esp-8` | 4, 8, 12, 16, 24, 32, 48, 64 px |
| `--radio`, `--sombra` | forma y relieve |
| `--fuente-titulo`, `--fuente` | Cormorant Garamond y Source Sans 3, en `fonts/` |

Símbolo oficial en `img/simbolo.png`. Títulos nunca sobre fotos. Fotos solo en los resultados. Sin azules, pasteles, grandes paneles de color, arcos, fondos
oscuros ni rótulos encima de los títulos.

## Reglas

1. **Siempre variables CSS** para color y espaciado.
2. **Tema oscuro**: no está decidido. Si existe, define cada color en claro y oscuro
   (`prefers-color-scheme`) y revisa los dos.
3. **Contraste AA**: texto ≥ 4,5:1; texto grande, iconos, bordes de controles y foco ≥ 3:1.
   Sobre fotos, añade un velo que garantice el contraste.
4. **Foco visible** con `:focus-visible`. Nunca `outline: none` sin sustituto.
5. **Tipografía**: base ≥ 18 px, en `rem`; interlineado ≈ 1,6; líneas de 60–70 caracteres.
   Solo las dos familias de `fonts/`.
6. **Espaciado** en escala de 4/8 px.
7. **Táctil**: botones y enlaces de navegación de al menos 44 × 44 px.
8. **Móvil primero**: estilos base para móvil y `@media (min-width: …)` para ampliar.
9. **Movimiento** discreto (transiciones de 150–300 ms) y anulado con
   `@media (prefers-reduced-motion: reduce)`. Sin parpadeos ni carruseles automáticos.
10. El color nunca es la única señal: acompáñalo de texto, icono o subrayado.

## Checklist final

- [ ] Revisado a 360 y 1280 px, sin scroll horizontal
- [ ] Contraste AA comprobado en los colores tocados
- [ ] Foco visible en todos los controles
- [ ] Objetivos táctiles de 44 px
- [ ] Zoom al 200 % sin cortes
- [ ] Animaciones respetan `prefers-reduced-motion`
- [ ] Tema oscuro revisado, si existe
