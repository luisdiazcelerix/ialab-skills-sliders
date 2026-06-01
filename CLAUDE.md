# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **LECTURA OBLIGATORIA al iniciar cada chat.** Este archivo es la fuente de verdad del estilo y de cómo se crea una slide. No re-decidir paleta ni estilo: respetar lo definido acá. Si algo cambia, actualizar este archivo en el mismo cambio.

## Objetivo del proyecto

Sistema de **slides** (diapositivas de presentación) con estilo propio, NO genérico. Se construye **poco a poco**: una slide por vez, siguiendo los lineamientos de abajo.

## Stack

- **Vite + React** (sin framework extra)
- **CSS plano** (o CSS Modules) — sin Tailwind ni librerías de UI
- **react-icons** — para logos de tópico e iconografía. Preferir sets `Lu` (lucide) o `Tb` (tabler) por trazo fino y coherente.

> El proyecto aún no está scaffoldeado. Cuando se cree: `npm create vite@latest . -- --template react` y `npm i react-icons`.

## Formato obligatorio de una slide (lineamientos fijos)

Toda slide DEBE tener, sin excepción:

- **Header (arriba, itálica, gris `--muted`):** `Nombre de la presentación - Nombre de la sección` en la que se trabaja. Fuente Inter italic.
- **Logo (arriba a la derecha):** logo del tópico de la slide. Color = acento del tópico.
- **Número de slide (abajo a la derecha):** número correlativo. Fuente JetBrains Mono, color `--muted`.
- **Color por tópico:** cada tópico tocado tiene UN color de acento asignado y UN logo asignado. Consistente en todas las slides de ese tópico.
- **Figuras:** toda figura va con enumeración (`Fig. N`) y un caption de explicación debajo. Sin excepción. La numeración es **consecutiva automática a través de TODA la presentación** (no se reinicia por slide); el offset se calcula sumando las figuras de las slides anteriores. No hardcodear el número.
- **Portada (`kind: 'cover'`):** slide principal. NO lleva breadcrumb ni número ni figuras. Muestra: logo de marca grande (acento aqua por defecto), título XL = `presentation`, `subtitle` opcional, y meta `author · date` abajo-izquierda en JetBrains Mono. Contenido centrado vertical (única excepción al no-centrado). Va siempre primera.
- **Apertura de sección (`sectionOpener: true`):** la primera slide de una sección es de apertura. Su título grande = nombre de la sección (coincide con el del header) y lleva el logo del tópico al lado del título (tamaño ~40px, color = acento).

## Paleta — "Pastel Suave" (modo claro, fondo blanco)

Tema único, claro. Fondo siempre blanco.

| Token        | Hex       | Uso |
|--------------|-----------|-----|
| `--bg`       | `#FFFFFF` | fondo de slide |
| `--surface`  | `#FAFAFB` | tarjetas / paneles |
| `--ink`      | `#1F2933` | texto principal |
| `--muted`    | `#8A8F98` | header itálico, número de slide, captions |
| `--line`     | `#ECECEC` | bordes, divisores |

**Acentos por tópico (uno por tópico, fijo):**

| Tópico ejemplo | Hex       | Nombre |
|----------------|-----------|--------|
| Cálido/energía | `#FF8A8A` | rosa cálido |
| Luz/nivel      | `#FFC95C` | amarillo suave |
| Agua/frío      | `#5FC9C0` | aqua |

Acento de marca por defecto (UI general, foco): **aqua `#5FC9C0`**.

Regla de acento por categoría (para tópicos nuevos):
- Cálido / energía / calor → familia rosa-coral
- Luz / nivel / cantidad → familia amarillo-ámbar
- Agua / frío / aire → familia aqua-teal

## Tipografía — "Moderno Techy"

Vía Google Fonts. Cargar en `index.html` (`<link>`) o `@import` en el CSS global.

| Rol | Fuente | Pesos | Uso |
|-----|--------|-------|-----|
| Display / títulos | **Space Grotesk** | 500, 700 | títulos de slide |
| Cuerpo / texto | **Inter** | 400, 500, 600 | cuerpo, header itálico |
| Numéricos / datos | **JetBrains Mono** | 500 | número de slide, datos mono |

Stacks de fallback:
- `font-family: 'Space Grotesk', system-ui, sans-serif;`
- `font-family: 'Inter', system-ui, sans-serif;`
- `font-family: 'JetBrains Mono', ui-monospace, monospace;`

Reglas:
- Header de presentación/sección SIEMPRE en Inter italic, color `--muted`.
- Número de slide SIEMPRE en JetBrains Mono, color `--muted`.

Anti-genérico: nada de azul SaaS por defecto, nada de sombras duras, nada de gradientes salvo que se pida.

## Cómo crear una nueva slide (contrato)

Cada slide se define como un objeto de datos + se renderiza con el componente compartido. NO duplicar markup ni estilos por slide.

Forma del objeto:

```js
{
  id: 'intro-temperatura',        // único, kebab-case
  presentation: 'Mi Presentación',// nombre de la presentación (header)
  section: 'Temperatura',         // nombre de la sección (header)
  topic: 'temperatura',           // tópico → define accent + logo
  accent: '#FF8A8A',              // acento del tópico (ver tabla)
  logo: LuThermometer,            // componente react-icons (sin instanciar), arriba a la derecha
  number: 1,                      // número de slide (abajo a la derecha)
  sectionOpener: true,            // opcional; apertura de sección → título = section + logo al lado
  title: 'Título de la slide',    // ignorado si sectionOpener (usa section)
  figures: [                      // opcional; cada una con caption
    { src: '...', caption: 'Explicación de la figura' },
  ],
}
```

Pasos para agregar una slide:
1. Elegir tópico → acento + logo según la regla de categoría (consistentes por tópico).
2. Definir `presentation` y `section` para el header itálico.
3. Asignar `number` correlativo.
4. Si hay figuras: enumerarlas (`Fig. N`) y darle caption a cada una.
5. Agregar el objeto a la lista de slides (fuente de datos única).
6. Verificar en navegador: header itálico arriba, logo arriba-derecha, número abajo-derecha, figuras con caption.

Cuando se definan lineamientos nuevos en el camino, agregarlos a esta sección.

## Navegación / presentación

- Una slide a pantalla completa por vez (ocupa todo el viewport, sin tarjeta ni márgenes externos).
- Navegación por teclado: `→` / `↓` / `Espacio` avanza, `←` / `↑` retrocede. Sin loop (clamp en primera/última).
- Tipografía escala con el viewport (`clamp`) para mantener proporción en cualquier pantalla.

## Workflow

- Trabajar **de a una slide**. No adelantarse.
- Notificación de sonido y reglas globales: ver `~/.claude/CLAUDE.md`.
