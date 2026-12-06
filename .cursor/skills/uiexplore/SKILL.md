---
name: uiexplore
description: Generates 3 distinct Apple-style minimalist homepage layout concepts for Vijay Kumar Konduru's portfolio and renders them, switchable, on a Cursor Canvas for side-by-side comparison before implementing in src/app/page.tsx. Use when the user runs /uiexplore, or asks to explore, compare, or prototype homepage/landing-page layout directions for this portfolio.
disable-model-invocation: true
---

# /uiexplore

Explore homepage layout directions on a `.canvas.tsx` before touching `src/app/page.tsx`. Read
`~/.cursor/skills-cursor/canvas/SKILL.md` first (file rules, anti-slop checklist, canvas location)
— this skill only adds the content spec and layout recipe on top of it.

## Content spec (verbatim — reuse exactly)

**Identity & hierarchy**
- Name: Vijay Kumar Konduru
- Role / tagline: Senior Product Designer & Entrepreneur (Focus: Crafting scalable 0-to-1 products,
  venture design, and high-performance design systems)
- Availability badge (discreet): "Available for select design advisory & product leadership"

**Navigation** — floating glassmorphic pill header: Home, About, Case Studies, Contact

**Hero** — minimalist typographic focus, generous negative space, subtle 1px zinc border treatment,
soft ambient spotlight glow.

**Work (5 case studies)** — balanced asymmetric Bento:
- 2 Flagship (large hero cards): category tag, a metric (e.g. `+45% conversion`, `1.2M users`),
  subtle hover elevation.
- 3 Supporting (compact grid tiles): crisp typography, understated preview mockup.

**About & Philosophy** — a concise, punchy 2-sentence design thesis balancing consumer craft with
business outcomes.

**Closing / Contact** — minimal inquiry module: email, LinkedIn, X, local time / availability
indicator.

**Aesthetic** — Apple-inspired: neutral monochrome (zinc-950/zinc-900 dark, or crisp editorial
light), razor-thin borders, no saturated rainbow gradients. Indicate (don't necessarily execute)
where Framer Motion spring hovers and blur-fade entrances occur — pull the exact spring values
(stiffness 260, damping 20) from this repo's `.cursor/rules/design.mdc`.

Real case-study names, metrics beyond the two given, bio stats, and contact handles are not known —
invent clearly-generic placeholders and flag them once in a top-of-canvas `Callout` so they're never
mistaken for real content.

## Layout recipe

Produce exactly 3 structurally distinct concepts sharing the same content above (don't reuse one
layout with palette swaps):

1. **Editorial** — light tokens, centered hero, asymmetric L-shaped bento (one wide flagship + one
   tall flagship spanning two rows + supporting tiles filling the remainder), centered pull-quote
   about, centered contact bar.
2. **Glass / depth** — dark tokens, floating glass nav overlapping the hero, spotlight glow behind
   the name, two-column split bento (flagships stacked left, supporting stacked right), left-aligned
   philosophy block, contact rendered as pill chips.
3. **Structured grid** — nav integrated into a bordered top row (not floating), hero split into a
   headline column + stat/availability column, literal 2-large-top + 3-small-bottom bento matrix,
   two-column about+contact-cards closing section.

Force each concept's palette independently via `canvasTokensLight` / `canvasTokens` (not
`useHostTheme()`'s color fields) so light vs dark directions render regardless of the IDE's current
theme; still read `useHostTheme().radius` for corner radii since that's theme-agnostic.

## Build notes (cursor/canvas constraints)

- No npm imports (no `framer-motion`) — implement the hover elevation for real with a plain
  `onMouseEnter`/`onMouseLeave` + CSS `transform`/`transition` (native, allowed); annotate the
  *entrance* motion (blur-fade) with a small dashed-border `Text`/`span` tag since it can't run in a
  static preview.
- `JSX.Element` is not globally available in this environment — do not annotate function return
  types; let TypeScript infer them. For a prop that must hold a JSX child, type it as
  `ReturnType<typeof SomeAlreadyDefinedComponent>` instead of importing `ReactNode`/`JSX` from
  `"react"`.
- `Card` cannot nest `Card`; `CardHeader` children must be plain text (a trailing `Pill` is fine for
  one metric/status).
- Simulate the "spotlight glow" as a single flat `accent.primary` circle at low opacity with
  `filter: blur(...)` — not a `background` gradient and not `box-shadow`.
- Put the 3 concepts behind a `Pill`-row switcher persisted with `useCanvasState`, each wrapped in a
  simple browser-chrome frame (thin border + 3 flat dots + url label) so they read as homepage
  previews, not raw component trees.

## Output

Write one canvas at `canvases/uiexplore-homepage-concepts.canvas.tsx` (or an incrementing suffix if
the user wants to keep a previous run). Close by asking which concept to carry into
`src/app/page.tsx`, or whether to iterate on one direction further.
