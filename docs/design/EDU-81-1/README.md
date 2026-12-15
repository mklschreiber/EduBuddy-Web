# EDU-81 — Design copy: Eulino Landing-Page V2

| | |
|---|---|
| Issue | [EDU-81 Landing-Page V2](https://mklschreiber.atlassian.net/browse/EDU-81) |
| Artifact | https://claude.ai/artifact/PGd8BarGkPdC2gwAALvuog (title "Eulino Landing-Page") |
| Artifact version | `1797315851-85d1` |
| Copied | 2026-12-15, from the user's full project export of the artifact (`_runtime/` and the export README left out) |
| Design system | "EduBuddy" (namespace `edubuddy`), version `1796884883-4b34`, copied into the artifact 2026-12-10 — tokens in [`ds/edubuddy/tokens.json`](ds/edubuddy/tokens.json) |
| Language of the texts | German |

**This copy is the source of truth for EDU-81**, not the artifact (which may change).

- The HTML files and `tokens.json` are the source of every value (colors, spacing, radii,
  type sizes, states, texts). Never read values off a PNG.
- The `.dc.html` files do not render without the design tool's runtime (`./_runtime/*.js`,
  not copied). The PNGs next to them are 2× renders (headless Chrome, board size from
  `canvas.json`) for the overall layout and for visual comparison.
- In `Landing.jpg` / `Landing-Mobile.jpg` every phone frame shows the start screen: the
  export runtime does not start the embedded screens in their own state. Which screen sits
  in which frame is given by the HTML (`<dc-import name="Screen-…">`) and the table below;
  the screens themselves are in `Screen-*.png`.

## Files

```
canvas.json                 board layout (artboards, positions, sizes, titles)
ds/edubuddy/tokens.json     design-system tokens (color light/dark, type, spacing, radius, shadow, opacity)
screens/<Name>.dc.html      one HTML file per board
screens/<Name>.png          2× render of that board (Landing and Landing-Mobile: 1× JPEG, to keep the folder small)
```

## Screens

| Board (title in `canvas.json`) | Size (CSS px) | Shows | Files |
|---|---|---|---|
| Landing-Page · Desktop | 1440 × 5800 | The whole landing page, desktop layout (≥ 1160 px): sticky glass nav pill, hero with two phones, "So funktioniert's", two feature rows, Eulenkind, Für Eltern, FAQ, download, footer. Fixed forest scene behind everything. Light/dark switch in the nav. | `screens/Landing.dc.html`, `screens/Landing.jpg` |
| Landing-Page · Mobil | 390 × 8000 | The same page (`<dc-import name="Landing">`) at 390 px: single column, menu button instead of links, one phone per visual. | `screens/Landing-Mobile.dc.html`, `screens/Landing-Mobile.jpg` |
| App · Start | 390 × 844 | App start: Elly and the owl child on a branch in the forest, two wooden signposts "Lerneinheit" and "Schnelle Frage", history and settings buttons top right. | `screens/Screen-Start.dc.html`, `screens/Screen-Start.png` |
| App · Lerneinheit | 390 × 844 | Lesson: Elly explains in a speech bubble, the owl child listens; progress pill "Thema vorstellen", pause/stop controls. | `screens/Screen-Zuhoeren.dc.html`, `screens/Screen-Zuhoeren.png` |
| App · Lerneinheit mit Bild | 390 × 844 | Lesson with an image card (volcano cross-section with tappable points Krater / Schlot / Magmakammer). | `screens/Screen-Bild.dc.html`, `screens/Screen-Bild.png` |
| App · Schnelle Frage | 390 × 844 | Quick question to Elly. | `screens/Screen-Frage.dc.html`, `screens/Screen-Frage.png` |

The four app screens are the **placeholder screenshots** of the ticket ("like in the
concept"). On the landing page they sit in phone frames:

| Section | Phones (screen, scale `--s`) |
|---|---|
| Hero | Screen-Start (`.ph.low`, offset 64 px down) + Screen-Zuhoeren (`.ph.second`, overlaps −28 px); scale .62 (≥ 1160 px), .68 (< 1160 px), .74 (< 600 px); second phone hidden < 700 px |
| Feature "Lerneinheit" | Screen-Zuhoeren + Screen-Bild (`.ph.sm`, .6; second overlaps −24 px, 48 px down; hidden < 600 px) |
| Feature "Schnelle Frage" (reversed: visual left ≥ 1160 px) | Screen-Frage (`.ph.m`, .72) |

Phone frame: 8 px padding, radius 40 px, background `inverse-surface`, shadow `elevation-3`;
screen 390 × 844 scaled by `--s`, radius 32 px, background `surface`.

## Key values

### Colors (from `tokens.json`; light / dark)

| Token | Light | Dark | Used for |
|---|---|---|---|
| primary | `#00696a` | `#80d4d4` | filled button, eyebrow text, icons, focus ring, switch "on" |
| on-primary | `#ffffff` | `#003737` | text on primary |
| primary-container / on- | `#9cf1f1` / `#002020` | `#004f50` / `#9cf1f1` | parent-card icon circles, avatar 1 |
| secondary-container / on- | `#cce8e7` / `#051f1f` | `#324b4b` / `#cce8e7` | step icon circles, avatar 2 |
| tertiary-container / on- | `#ffdcbe` / `#2c1600` | `#693c00` / `#ffdcbe` | avatar 3, egg spots |
| surface | `#f4fbfa` | `#0e1514` | phone screen background |
| on-surface | `#161d1d` | `#dde4e3` | primary text |
| on-surface-variant | `#3f4948` | `#bec9c8` | secondary text (`.muted`), nav links |
| outline | `#6f7979` | `#899392` | outlined button border, switch border/handle (off) |
| surface-container-high | `#e3e9e9` | `#252b2b` | hero tag chips |
| surface-container-highest | `#dde4e3` | `#303636` | switch track (off), avatar 4 |
| inverse-surface | `#2b3231` | `#dde4e3` | phone frame |
| scene-sky-1/2/3 | `#cdeff0` `#e6f6e2` `#bfe3a8` | `#0b1f26` `#10302d` `#12291f` | page sky gradient (180°, 0 / 55 / 100 %); page background = sky-3 |
| scene-tree-far / -mid | `#a9cdb4` / `#7fae8a` | `#17382f` / `#0f2a24` | forest tree rows |
| scene-bush-1 / -2 | `#5aa24f` / `#3f8a46` | `#1d5232` / `#123d27` | bushes |
| scene-grass-1 / -2 | `#9fd27a` / `#7cbd62` | `#1b4a2e` / `#143a24` | grass strip |
| scene-leaf-a/b/c | `#6fbf5a` `#4fa04a` `#9bd36f` | `#2f7a46` `#245f39` `#3f9456` | leaves, bush highlights (leaf-c, 70 %) |
| scene-ray | `#ffffff` | `#9cf1f1` | light rays (opacity .20 / .16 / .14; hidden in dark) |
| scene-bark / -wood | `#4a2c20` / `#8a5a3c` | same | egg illustration branch |

**Glass surfaces** (nav, hero text, section heads, feature text, cards, FAQ, egg card, CTA,
footer): light `rgba(255,255,255,.60)`, border `rgba(255,255,255,.80)`; dark
`rgba(20,30,29,.55)`, border `rgba(255,255,255,.16)`; `backdrop-filter: blur(24px)
saturate(1.7)`; shadow light `0 8px 32px rgba(0,50,50,.14), inset 0 1px 0
rgba(255,255,255,.85), inset 0 -1px 0 rgba(255,255,255,.3)`, dark `0 8px 32px
rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.12)`. Strong glass (form, mobile menu):
`.78` alpha (menu `.72`).

**Dark mode extras:** fireflies (`#f4efa0`) and stars (`#fff`) as radial gradients over the
forest at opacity .9; light rays hidden; egg drawn darker (`brightness(.8)`, teal glow).

### Type (Lexend = brand, Noto Sans = plain; Google Fonts, weights 400/500)

| Class | Font | Size / line height | Use |
|---|---|---|---|
| `.t-display` | Lexend 400 | 45/52 (< 600 px: 36/44) | hero title |
| `.t-hl` | Lexend 400 | 32/40 (< 600 px: 28/36) | section titles |
| `.t-tl` | Lexend 400 | 22/28 | card titles |
| `.t-tm` | Lexend 500 | 16/24, .15 px | character names |
| `.t-bll` | Noto Sans 400 | 18/28, .3 px | hero lead, CTA text |
| `.t-bl` | Noto Sans 400 | 16/24, .5 px | body |
| `.t-bm` | Noto Sans 400 | 14/20, .25 px | small body |
| `.t-lm` | Noto Sans 500 | 12/16, .5 px | copyright |
| `.eyebrow` | Noto Sans 500 | 14/20, .1 px, primary | section eyebrows |
| brand | Lexend 500 | 22/28 | "Eulino" next to the 40 px app icon (radius 22 %) |
| FAQ summary | Lexend 500 | 16/24 | questions |

### Spacing, radii, layout

- Content width `max-width: 1200px`, side padding 24 px (< 600 px: 16 px).
- Sections `padding: 64px 0` (< 600 px: 48 px); section head max 640 px, 40 px below.
- Radii: glass panels 28 px (section heads, cards 24 px, FAQ 20 px), buttons/nav pill/links
  `9999px`, chips/pill 8 px, store badges 12 px, phone 40/32 px.
- Grids: hero `1fr 1.1fr` gap 48; steps & parent cards 3 columns gap 16; features 2 columns
  gap 48; characters 4 columns gap 16 (< 1160 px: 2, < 600 px: 1).
- Breakpoints: **1160 px** (below: single column, nav links → menu button + dropdown panel),
  **700 px** (second hero phone hidden), **600 px** (mobile type/padding), **420 px**
  (nav "App laden" button hidden — in the design the nav has no such button, only switch +
  menu).
- Header is `position: sticky; top: 0` with 12 px top padding; nav pill height 64 px.
- Forest background is `position: fixed`, 100vh (max 1100 px); the glass panels scroll over it.

### Buttons and states

- Height 48 px, padding 0 24 px, radius full, label Noto Sans 500 14/20.
- `.filled` primary / on-primary ("App laden"), `.outlined` transparent, text primary,
  1 px inset outline ("So funktioniert's").
- State layer: `currentColor` overlay, hover .08, pressed .10 (150 ms).
- Focus: `outline: 3px solid primary; outline-offset: 2px`.
- `prefers-reduced-motion: reduce` turns animations/transitions off.

### Light/dark switch (Material 3 switch)

- `button role="switch"`, `aria-checked`, `aria-label="Dunkelmodus"`, title
  "Hell / Dunkel"; 56 × 32 px, 2 px border.
- Off (light): track `surface-container-highest`, border/handle `outline`, sun icon in the
  24 px handle at left 2 px.
- On (dark): track and border `primary`, handle `on-primary` with moon icon at left 26 px.
- Transitions .25 s (handle `cubic-bezier(.2,0,0,1)`).
- The design's initial state comes from a board property (`theme`, default `light`); it does
  not read the system setting or persist the choice.

### Texts (German, as in the design)

- Nav: "So funktioniert's", "Eulenkind", "Für Eltern", "Fragen"; mobile menu adds "App laden".
- Hero: "Lernen mit Elly." — "Eulino ist die Lern-App, in der Kinder mit Elly, der klugen
  Eule, sprechen, nachfragen und Neues entdecken. Ganz ohne Tippen, in ihrem eigenen Tempo."
  Buttons "App laden", "So funktioniert's"; chips "Sprechen statt tippen", "Mit Bildern",
  "Eigenes Eulenkind".
- "So funktioniert's — Antippen, zuhören, mitreden" with three steps: "Wegweiser
  antippen", "Elly erklärt, ihr sprecht", "Das Eulenkind wächst".
- Feature "Lerneinheit — Elly erklärt, dein Kind hört zu" (3 checks); feature
  "Schnelle Frage — Kurz gefragt, kurz geantwortet" (2 checks).
- "Eulenkind — Was schlüpft da wohl?" with an egg illustration and four names: Lotta, die
  Neugierige; Ronja, die Mutige; Fini, die Freche; Mina, die Bedachte.
- "Für Eltern — Du behältst die Kontrolle": Alter einstellbar; Dein eigener Schlüssel
  (Gemini); Datenschutz ("Eulino verwendet keine personenbezogenen Daten.").
- FAQ "Gut zu wissen": Wo bekomme ich Eulino? / Auf welchen Geräten läuft Eulino? / Für
  welches Alter ist Eulino gedacht? (6–10) / Was kostet Eulino? — first one open.
- Download "Lade Eulino herunter" — "Eulino ist für iOS verfügbar. Die Android-Version folgt
  in Kürze." with two self-made store tiles ("Für iOS — Im App Store laden", "Für Android —
  Bald bei Google Play"). **EDU-81 replaces these with the official "Download on the App
  Store" badge.**
- Footer: brand, "Lerne mit Elly, die weiße Eule.", links Impressum / Datenschutz / Kontakt
  (all `#` in the design), "© 2026 michaelschreiber.net".

The canvas notes say the app screens come from EduBuddy V2, and that date, age range, price,
privacy text and provider were placeholders in an earlier version of the design.
