# Design System

Palette: dark background #0A1020, dark surface #111C31, secondary dark #17253A,
primary blue #2563EB, accent violet #7C5CFC, light background #F5F7FB, white
#FFFFFF, text #172033, secondary text #64748B, borders #E2E8F0, success #16A36A,
warning #D99122, error #DC4545. Light and dark themes both ship, toggle persisted
locally, contrast checked for body text in both.
Fonts: Space Grotesk headings, Inter body, JetBrains Mono code, via next/font
with swap display.
Components: header with mega menus (hover, focus, Escape, click-outside), mobile
nav designed for small screens, search overlay, breadcrumbs, cards, chips, buttons
with hover/focus/active states, step component with progress, code blocks with
copy feedback, dialogs, back-to-top, reading progress, share and feedback controls.
Animation: hero entrance, staggered reveals, menu transitions, progress motion.
prefers-reduced-motion disables animation. Text is never hidden pending animation.
No emojis as UI icons; inline SVG only. No excessive gradients or glassmorphism.
