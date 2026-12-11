# Visual Capture Report — Luxury Wedding Suite Benchmark & Art Direction

**Project:** `aarav-ki-meera` (*Aarav & Meera* · `#AaravKiMeera`)  
**Role:** `Research_ArtDirector` (Milestone M1A)  
**Capture Engine:** Isolated Playwright Chromium (`channel="chrome"`, `headless=True`) with live `getComputedStyle(...)` DOM extraction  
**Target Mobile Frame:** `390×844` mobile-first editorial column (`max-w-[480px]` centered stationery frame on desktop)

---

## 1. Live URLs Visited, Resolved Endpoints & Captured Artifacts

| Benchmark | Requested URL | Exact Resolved URL | Screenshot Artifact | Dimensions & Size |
|---|---|---|---|---|
| **Patrika Studio Portfolio** | `https://portfolio.patrikastudio.com` | `https://portfolio.patrikastudio.com/` | `.agents/refs/patrika-portfolio.png` | `1440×900` PNG (`806,844` bytes) |
| **Patrika Case Study (Inspected)** | `https://portfolio.patrikastudio.com/work/balram-payal-jaipur-wedding` | `https://portfolio.patrikastudio.com/work/balram-payal-jaipur-wedding` | *(DOM + CSS extracted)* | `2708px` scroll height |
| **Aarambh Invites Portfolio** | `https://aarambhinvites.com/portfolio` | `https://aarambhinvites.com/portfolio` | `.agents/refs/aarambh-portfolio.png` | `1440×900` PNG (`472,915` bytes) |
| **Live Indian Demo 1 (AP Forever)** | `https://www.apforever.com/` *(discovered in Aarambh iframe #1)* | `https://www.apforever.com/` | `.agents/refs/aarambh-demo-1.png` | `860×1800` PNG (`430×900` @2x, `1,648,967` bytes) |
| **Live Indian Demo 2 (Nitin & Esther)** | `https://nitin-esther.aarambhinvites.com/` *(discovered in Aarambh iframe #4)* | `https://nitin-esther.aarambhinvites.com/` | `.agents/refs/aarambh-demo-2.png` | `860×1800` PNG (`430×900` @2x, `1,233,193` bytes) |
| **Live Indian Demo 3 (Inspected)** | `https://gurreetforever.aarambhinvites.com/` *(discovered in Aarambh iframe #3)* | `https://gurreetforever.aarambhinvites.com/` | *(DOM + CSS extracted)* | `430×900` @2x |
| **Riley & Grey** | `https://www.rileyandgrey.com` | `https://www.rileygrey.com/` *(Note: `www.rileyandgrey.com:443` returned `net::ERR_CONNECTION_REFUSED`; canonical live host is `https://www.rileygrey.com/`)* | `.agents/refs/riley-grey.png` | `1440×900` PNG (`430,058` bytes) |
| **Framer Wedfully Marketplace** | `https://www.framer.com/marketplace/templates/wedfully/` | `https://www.framer.com/marketplace/templates/wedfully/` | `.agents/refs/wedfully.png` | `1440×900` PNG (`920,694` bytes) |
| **Wedfully Live Demo (Inspected)** | `https://wedfully.framer.website/` *(linked from "Show Preview" / "View Live Demo")* | `https://wedfully.framer.website/` | *(DOM + CSS extracted)* | `16,924px` scroll height |

All 6 PNG files in `.agents/refs/` were verified via Pillow (`Image.open(...).format == "PNG"`) and inspected visually.

---

## 2. Extracted Computed Typography Scales (`getComputedStyle`)

| Site / Demo | Element | Computed `font-family` | `font-size` | `font-weight` | `letter-spacing` | `line-height` | `color` |
|---|---|---|---|---|---|---|---|
| **Patrika Portfolio** | `h1` | `Georgia, "Times New Roman", serif` | `72px` | `600` | `-2.52px` (`-0.035em`) | `74.88px` (`1.04`) | `rgb(35, 41, 32)` |
| **Patrika Portfolio** | Eyebrow `p` | `Arial, Helvetica, system-ui, sans-serif` | `11px` | `700` | `1.76px` (`0.16em`) | `16.5px` (`1.5`) | `rgb(107, 119, 69)` |
| **Patrika Portfolio** | Body `p` | `Arial, Helvetica, system-ui, sans-serif` | `15px` | `400` | `normal` | `25.5px` (`1.7`) | `rgb(106, 109, 101)` |
| **Patrika Jaipur Suite** | `h1` / `h2` | `Georgia, "Times New Roman", serif` | `76px` / `28px` | `400` | `normal` | `114px` / `42px` | `rgb(35, 41, 32)` |
| **Aarambh Portfolio** | `h2` | `Playfair Display, Georgia, serif` | `48px` (sec) / `36px` | `700` | `-1.2px` / `-0.9px` | `48px` / `40px` | `rgb(92, 36, 56)` (`#5C2438`) |
| **Aarambh Portfolio** | `h3` (Suite Title) | `Playfair Display, Georgia, serif` | `30px` | `700` | `-0.75px` | `36px` (`1.2`) | `rgb(92, 36, 56)` |
| **Aarambh Portfolio** | Body `p` | `Inter, system-ui, sans-serif` | `16px` / `12px` | `400` / `500` | `normal` | `24px` / `16px` | `rgb(82, 82, 82)` |
| **Live Demo 1 (`apforever.com`)** | `h1` (Couple Hero) | `"Mussica Swash", cursive` | `30.4px` (`36.8px` `h2`) | `700` | `1.52px` / `1.84px` | `36.48px` / `53.36px` | `rgb(110, 31, 47)` (`#6E1F2F`) & `rgb(250, 245, 235)` |
| **Live Demo 1 (`apforever.com`)** | `h2` (Dates & Headers) | `Cinzel, serif` | `32px` (date) / `24px` | `500` | `normal` / `1.2px` | `54.4px` / `normal` | `rgb(179, 135, 40)` (`#B38728`) |
| **Live Demo 1 (`apforever.com`)** | `h2`/`h3` (Script Subheads) | `"Great Vibes", cursive` | `40px` / `24px` | `400`–`500` | `normal` | `48px` (`1.2`) | `rgb(201, 162, 39)` (`#C9A227`) & `rgb(110, 31, 47)` |
| **Live Demo 1 (`apforever.com`)** | `h3` (Micro Cue) | `Cinzel, serif` | `16px` | `500` | `3.2px` (`0.20em`) | `normal` | `rgb(110, 31, 47)` |
| **Live Demo 1 (`apforever.com`)** | Body `p` (Blessings/Story) | `"Cormorant Garamond", serif` | `15.2px`–`17.6px` | `500` | `normal` (`0.8px` parents) | `27.36px`–`31.68px` (`1.8`) | `rgb(47, 47, 47)` |
| **Live Demo 2 (`nitin-esther`)** | `h1` (Couple Names) | `"Alex Brush", "Great Vibes", cursive` | `36px` | `400` | `normal` | `31.68px` (`0.88`) | Deep plum `#4B1D33` |
| **Live Demo 2 (`nitin-esther`)** | `h2` (Section Titles) | `"Cormorant Garamond", Georgia, serif` | `24px` | `400`–`600` | `normal` | `32px` (`1.33`) | Deep charcoal / plum |
| **Live Demo 3 (`gurreetforever`)** | `h2` (Section Titles) | `"Dream Avenue", "Cormorant Garamond", serif` | `24px`–`30px` | `400` | `normal` / `0.7px` | `32px`–`36px` | Warm charcoal |
| **Riley & Grey** | `h1` / `h2` | `"LT Soul", ui-serif, serif` | `64px` (`h1`) / `48px` (`h2`) | `400` | `-1.6px` / `-1.2px` (`-0.025em`) | `64px` / `48px` (`1.0`) | `oklch(0.21 0.034 264.665)` |
| **Riley & Grey** | `h3` / Body `p` | `Inter, sans-serif` | `18px` (lead) / `16px` / `14px` | `400`–`600` | `normal` | `32px` (`1.77`) / `24px` / `20px` | `oklch(0.446 0.03 256.802)` |
| **Wedfully Live Demo** | `h1` (Hero Couple) | `"Playfair Display", serif` | `180px` (desktop) / `36px` (nav) | `400` | `-7.2px` (`-0.04em`) | `160px` (`0.89`) | `rgb(255, 254, 250)` (`#FFFEFA`) |
| **Wedfully Live Demo** | `h2` / `h3` | `"Playfair Display", serif` | `72px` (`h2`) / `48px` (`h3`) | `400`–`500` | `-3px` / `-0.96px` | `80px` (`1.11`) / `45.6px` | `rgb(51, 75, 71)` (`#334B47` emerald-teal) |
| **Wedfully Live Demo** | Eyebrow `p` | `Manrope, sans-serif` | `14px` | `500` | `2.5px` (`0.18em`) | `22.4px` (`1.6`) | `rgb(255, 254, 250)` |

### Typographic Synthesis for `aarav-ki-meera`
- **Display Serif (`Cormorant Garamond`, `400/500/600/700`, normal & italic):** Pair tight negative tracking on large hero titles (`-0.025em` to `-0.035em`, line-height `0.95`–`1.05`, matching Riley & Grey and Patrika) with `1.65`–`1.8` line-height for poetic blessings and story prose (matching `apforever.com`'s `Cormorant Garamond` `17.6px / 31.68px`).
- **UI & Micro-Tracking Sans (`Plus Jakarta Sans`, `400/500/600/700`):** Use `9px–11px` uppercase eyebrows with `0.20em–0.30em` letter-spacing (matching Wedfully's `2.5px` tracked `Manrope` and `apforever.com`'s `3.2px` tracked `Cinzel` labels), and `16px` (`text-base`) inputs to prevent iOS Safari zoom.

---

## 3. Grid, Container & Spacing Measurements

1. **Mobile-First Stationery Framing (`390px`–`430px` vs. `1280px`–`1440px`):**
   - `aarambhinvites.com/portfolio` embeds live mobile websites inside `max-w-[340px]` (`318×698` viewport) phone frames arranged in a `grid-cols-1 md:grid-cols-2` layout (`472px 472px`, `gap: 80px`, `max-w-[1024px]`).
   - `apforever.com` and `nitin-esther.aarambhinvites.com` run full-bleed `430×900` mobile canvases (`section` height `900px` hero, `682px` couple/blessing, `1362px` story, `5173px` multi-day timeline), proving that full-viewport (`min-h-[100dvh]`) narrative acts feel cinematic on mobile.
   - `portfolio.patrikastudio.com` uses a `max-w-[1440px]` masonry showcase (`display: flex`, `gap: 16px`, `padding: 0 24px 80px`), where every card is a vertical `9:16` / `720×1280` mobile invitation preview featuring dark emerald, royal crimson, or midnight backgrounds with centered metallic gold seals.
   - `rileygrey.com` centers content inside `max-w-7xl` (`1280px`, `padding: 96px 32px`) with `max-w-2xl` (`576px`) editorial text blocks and generous `32px–96px` vertical section breathing room.
   - `wedfully.framer.website` uses `1140px` desktop content columns inside `1440px` full-bleed bands (`hero: 900px`, `savethedate: 900px`, `journey: 3966px`, `weddingday: 2921px`, `dresscode: 3280px`, `rsvp: 1231px`).
2. **Adopted Layout Contract for `aarav-ki-meera`:**
   - Edge-to-edge on `390×844` mobile; centered `max-w-[480px]` vertical stationery column on desktop over a deep emerald `#0B1F1A` damask backdrop.
   - Five distinct `min-h-[100dvh]` narrative Acts (`#act-1` through `#act-5`), with `px-6` (`24px`) horizontal breathing room, `py-10`–`py-12` vertical cadence, and `pb-28` clearance above the sticky bottom RSVP bar.

---

## 4. Scroll Reveal Pacing, Multi-Plane Depth, Auspicious Headers & Chapter Storytelling

### 4.1 Scroll Reveal Pacing & Tactile Unsealing
- **Interactive Gate-to-Story Reveal:** Both `apforever.com` (*"TAP TO BEGIN"* over an `AP` crimson-and-gold wax seal on wrought-iron palace doors), `gurreetforever.aarambhinvites.com` (embossed cotton-paper envelope with gold botanical wax seal & pearl tassels + bottom-right audio button), and multiple Patrika Studio suites (*"TAP THE SEAL TO OPEN"* on deep emerald `#0B1F1A` with vertical gold ribbon lines) gate the invitation behind a tactile seal unlock that simultaneously starts ambient music.
- **Scroll Reveal Pacing:** `apforever.com` and `wedfully.framer.website` transition section containers from `opacity: 0` to `opacity: 1` with `transform: matrix(1,0,0,1,0,0)` across `0.3s–0.8s` `cubic-bezier(0.4, 0, 0.2, 1)` curves, staggering headings (`0.1s`), decorative rules (`0.2s`), and cards (`0.3s+`). Under `prefers-reduced-motion`, transitions collapse immediately.
- **Audio UX:** Both `apforever.com` (`gold-record` icon) and `nitin-esther` / `gurreetforever` anchor a floating circular mute/play control (adapted in `aarav-ki-meera` as a spinning vinyl-disc toggle at `top-4 right-4` so it never collides with the bottom sticky RSVP bar).

### 4.2 Multi-Plane Depth Techniques
- **Foreground / Midground / Background Layering:**
  - `nitin-esther.aarambhinvites.com` frames the couple midground behind stone classical columns/archway and foreground botanical rose/foliage clusters, against a soft hazy mountain/lake horizon (`aarambh-demo-2.png`).
  - `apforever.com` places floral wisteria/rose garlands in the foreground, gilded wrought-iron palace gates + satin bow + wax seal in the midground, and an illuminated night palace facade behind the gate (`aarambh-demo-1.png`).
  - `wedfully.framer.website` blends sheer silk drapery and gold rings/ribbon in foreground frames (`wedfully.png`).
- **Application to `aarav-ki-meera` Act II:** Drive three distinct parallax speeds via Framer Motion `useScroll({ target: heroRef, offset: ["start end", "end start"] })` + `useTransform`:
  1. `parallax-bg-layer`: Radiant gold mandala sun & distant skyline (`y: [18, -28]`).
  2. `parallax-mid-layer`: Seamless `#F8EDD1`-feathered Rajasthani palace courtyard watercolor (`palace-courtyard.png`, `y: [-8, 12]`).
  3. `parallax-fg-layer`: Ornate Mughal jharokha stone pillars & hanging temple bells (`palace-pillars.svg`, `y: [-16, 30]`).

### 4.3 Auspicious Sanskrit / Sacred Invocation & Header Patterns
- **Observed Pattern:** Indian luxury suites consistently open the main invitation act *after* the seal gate with a sacred scriptural blessing centered above the parents' formal invitation (e.g., `apforever.com` opens Section 2 with a centered Gurmukhi invocation *`ੴ ਸਤਿਗੁਰੂ ਦਾਤੇ ਕਾਜਿ ਰਚਾਇਆ...`* in warm gold/maroon above *"We Cordially Invite You"* and both sets of parents; Patrika Studio suites pair marigold/temple-bell torans with Shubh Vivah crests).
- **Application to `aarav-ki-meera` Act II:**
  - Top marigold/lotus/mango-leaf toran (`botanical-frame.svg`) with subtle wind-sway animation.
  - Golden Ganesh & Shubh Vivah emblem (`|| श्री गणेशाय नमः ||`) + Sanskrit shloka (*"वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ..."*) with concise English translation, followed by the embossed `A & M` gold-foil crest (`crest-seal.svg`) and parents' blessings.

### 4.4 Chapter Storytelling Patterns
- **Observed Pattern:**
  - `wedfully.framer.website` structures *"The Journey That Brought Us Here"* into chronological dated chapters (`15 JAN 2022 · The Day We Met`, `21 JUNE 2024 · The Proposal`, `25 NOV 2025 · A New Chapter`, `30 SEP 2026 · The Celebration`), pairing concise narrative prose with tilted/framed memory cards (`640×480` artwork).
  - `apforever.com` and `gurreetforever.aarambhinvites.com` weave couple story vignettes between the sacred prelude and the multi-day ceremony itinerary.
- **Application to `aarav-ki-meera` Act III:** A swipeable & scrollable 3-chapter deck (*Chapter I: How They Met*, *Chapter II: The Proposal*, *Chapter III: Journey to the Wedding*) featuring bespoke couple illustrations (`couple-story-1.svg`, `couple-story-2.svg`, `story-couple.png`), 3D-tilting memory frames, and handwritten-style sindoor-pinned margin notes.

---

## 5. Locked Royal Heritage Palette (`aarav-ki-meera`)

Synthesizing Patrika Studio's deep emerald-and-gold seal gates (`#0B1F1A` / `#D4AF37`), Aarambh Invites' royal maroon/sindoor headings (`#6A1F35` / `#6E1F2F`) and warm ivory cotton paper (`#FAF5EB` / `#FAF7F2`), and Wedfully's botanical emerald accents (`#334B47`), the `aarav-ki-meera` design system locks these 4 core tokens:

| Token | Hex | Heritage Role & Usage |
|---|---|---|
| **Deep Royal Emerald** (`--royal-emerald`) | `#0B1F1A` | Outer desktop damask backdrop, Act I Sealed Royal Farman envelope body, Royal Entry Pass dark seal/QR badge, high-contrast sticky concierge bar |
| **Warm Cotton Parchment** (`--parchment`) | `#F8EDD1` | Primary editorial paper canvas (with `.paper-grain` cotton rag noise), raster art feather-blend target (`palace-courtyard.png`, `story-couple.png`), inverse text on emerald/ink |
| **Metallic Gold Foil** (`--gold-foil`) | `#D4AF37` | Foil-stamped couple typography (`Aarav & Meera`), wax seal specular highlights, double hairline stationery borders, mandala & crest filigree |
| **Sindoor Crimson** (`--sindoor`) | `#8B2635` | Auspicious accents, italic ampersand / marginalia wax pins, ceremonial eyebrows, secondary heritage highlights & wardrobe accents |

*Supporting Neutrals & Accents:* Elevated Vellum `#FAF2DC` / `#FCF7E8`, Antique Gold `#B8860B`, Deep Gold `#996515`, Sand Hairline `#E5D5B0`, Deep Slate Ink `#111827`.
