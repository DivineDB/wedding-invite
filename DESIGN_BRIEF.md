# Design Brief & Competitive Art Direction — Aarav & Meera

**Suite Title:** *Aarav & Meera* (`#AaravKiMeera`) · Royal Wedding Invitation Web Suite  
**Dates & Venues:** February 19–21, 2027 · Usha Kiran Palace (Gwalior) & Rambagh Palace (Jaipur)  
**Owner:** `Research_ArtDirector` (Teammate 1)  
**Target Viewport:** Mobile-first `390×844` editorial frame, centered `480px` stationery column on desktop  

---

## 1. Competitive Luxury Benchmark Audit (Live Observations)

Four live luxury wedding invitation and editorial stationery benchmarks were inspected directly to establish verifiable visual, typographic, structural, and cultural baselines:

| Benchmark | Live Endpoint & Stack | Verified Typography & Palette Tokens | Key Editorial & UX Takeaways |
|---|---|---|---|
| **Riley & Grey** | `https://www.rileygrey.com/` *(Note: `www.rileyandgrey.com` returned connection refused on port 443; canonical live domain is `www.rileygrey.com`)* | `--font-serif: "LT Soul", ui-serif, serif`; `--font-sans: "Inter", sans-serif`; muted editorial rose & ice washes (`#FBF5F6`, `#F5E3E7`, `#F4F7FB`, `#E8EEF6`) | Strict **design restraint** over template bloat; curated serif + geometric sans pairings; coordinated paper-to-web identity; automatic mobile-first reflow where delicate serif alignment never collides on narrow viewports. |
| **Bliss & Bone** | `https://www.blissandbone.com/` (`/_css/global_style.css`) | `--serifFS: "Ethic Serif Light"`; `--sansFS: "NeueSwiss"`; `--headingFS: "Roboto Condensed SemiBold"`; fluid `clamp(28px, 3.4vw, 42px)` headings; tracked metadata (`letter-spacing: 0.02em`, `1px`, `--tracking35`, `--tracking100`); tactile neutrals (`#F7F6F3`, `#FAF9F8`, `#E9E6DF`, `#231F20`, `#6E6A64`) | **Digital–physical parity** modeled on 220 lb (600 gsm) cotton stock, blind letterpress, and metallic foil stamping; disciplined rule of restraint (max 2–3 type families, never two competing scripts); crisp hairline borders on warm alabaster surfaces. |
| **Patrika Studio** | `https://portfolio.patrikastudio.com/` (Next.js portfolio of 51 suites) | Dedicated filters for *Wedding Websites (10)*, *Digital Invites (9)*, *Video Invites (8)*, *Save The Date (16)*, *Wardrobe Guide (1)*; featured multi-day Indian suites (*Aarav & Rhea*, *Ishita & Mrigank*) | **Multi-day Indian ceremony packaging** + standalone **Royal Wedding Wardrobe Guide**; WhatsApp-ready vertical formatting; couple-branded monogram crests; event cards linking ceremony mood, attire, and venue navigation. |
| **Aarambh Invites** | `https://aarambhinvites.com/portfolio` (Next.js App Router) | `--font-heading: Playfair Display`; `--font-body: Inter`; `--font-accent: Cinzel`; `--font-subheading: Great Vibes`; warm parchment (`#FAF7F2`, `#FAF8F5`, `#ECE6DD`), deep slate (`#2E2E32`, `#1C1C1E`), royal maroon (`#6A1F35`) | **iPhone-framed `390px` mobile-native previews** ("Scrollable inside iPhone • No New Tab Needed"); dedicated **Couple Initials & Monograms** gallery; Mughal palace arches and sacred motifs; integrated live RSVP, ceremony timelines, and one-tap Google Maps GPS links. |

---

## 2. Synthesized Art Direction & Pattern Decisions

### 2.1 Editorial Typography Hierarchy
1. **Display Serif + Clean UI Sans Pairing:** Pair an expressive high-contrast editorial serif (`Cormorant Garamond`, weights `400` and `600`, normal & italic) with an airy modern geometric/humanist sans (`Plus Jakarta Sans`, weights `400`, `500`, `600`, `700`). Avoid stacking two cursive/script fonts.
2. **Italic Accents for Intimacy:** Reserve italic serif styling for the linking ampersand (`&`) in couple titles, personal guest salutations (*"Dearest Sharma Family, we await your presence"*), ceremony subtitles, and poetic closing signatures.
3. **Uppercase Micro-Tracking:** Use `9px–11px` sans-serif labels in uppercase with wide tracking (`0.18em`–`0.30em`) for section eyebrows (`SHUBH VIVAH`, `THE CELEBRATIONS`, `SARTORIAL GUIDE`, `GUEST HOSPITALITY`), dates, and filter chips—mirroring Bliss & Bone's `--tracking35`/`--tracking100` metadata discipline.
4. **Tabular Numerals:** Enforce `tabular-nums` on the live countdown digits so seconds tick without horizontal jitter inside the 4-column grid.

### 2.2 Whitespace, Mobile-First Framing & Tactile Cotton-Paper Surfaces
1. **390px Mobile-First / 480px Desktop Stationery Column:** Following Aarambh Invites' iPhone-scale framing and Riley & Grey's editorial lookbook proportions, render edge-to-edge on `390×844` mobile and frame as a centered `max-w-[480px]` vertical card on desktop (`md:rounded-2xl`, subtle outer backdrop contrast `#EFE4C4` vs. card `#F8EDD1`, soft elevation shadow, inner `1px` inset gold frame at `20%` opacity).
2. **Generous Breathing Room:** Maintain `px-6` (`24px`) horizontal margins and `py-8` (`32px`) vertical section rhythm, keeping roughly **35%–45% open parchment whitespace** around the palace illustration, headings, and card edges.
3. **Tactile Cotton-Paper Grain:** Simulate heavyweight cotton rag paper without external image requests using a multi-layered CSS radial micro-speckle + inline SVG `feTurbulence` noise overlay (`opacity: 0.045`) over warm parchment (`#F8EDD1`).
4. **Hairline Gold Dividers:** Separate major editorial sections and internal event headers with a `1px` center-weighted horizontal gradient rule (`transparent → rgba(184,134,11,0.45) → rgba(184,134,11,0.75) → transparent`) echoing letterpress brass rules.

### 2.3 Multi-Day Indian Ceremony Flow, Wardrobe Swatches & Royal Crest
1. **5-Ceremony Multi-Day Arc:** Structure the celebration chronologically across Gwalior and Jaipur:
   - **01 · Mehendi & Sundowner** *(Fri, Feb 19 · 1:30 PM – 5:30 PM · Usha Kiran Palace)* — Bride's side / VIP / All (`Sunlit Botanicals & Handloom`)
   - **02 · Sangeet Night** *(Fri, Feb 19 · 7:30 PM Onwards · Durbar Courtyard, Usha Kiran Palace)* — All sides (`Midnight Glamour & Zari`)
   - **03 · Haldi & Floral Shower** *(Sat, Feb 20 · 11:00 AM – 1:30 PM · Rambagh Palace Courtyard Lawns)* — All sides (`Saffron Sunshine & Ivory`)
   - **04 · Royal Baraat & Pheras** *(Sat, Feb 20 · 5:30 PM – 9:30 PM · Rambagh Palace Mughal Gardens)* — All sides (`Heirloom Heritage`)
   - **05 · Grand Reception** *(Sun, Feb 21 · 7:00 PM – 11:00 PM · Suvarna Mahal, Rambagh Palace)* — Groom's side / VIP / All (`Regal Black Tie`)
2. **Interactive Wardrobe Lookbook:** Elevate Patrika Studio's standalone wardrobe guide into per-ceremony cards with **4 tappable circular fabric swatches** (minimum `44×44px` hit target), revealing the exact shade name, hex token, and fabric/jewellery styling tip on tap.
3. **Royal Monogram Crest (`A & M`):** Anchor brand identity across four touchpoints: the scalloped antique-gold 3D wax seal on the envelope gate, the Mughal jharokha crest in the hero, the QR-style digital entry pass seal, and the `1200×630` OpenGraph WhatsApp preview card.

---

## 3. Locked Design System Tokens

### 3.1 Color System
| Token | Hex | Role & Usage |
|---|---|---|
| `--parchment` (Primary Surface) | `#F8EDD1` | Warm cotton parchment canvas for the main editorial column, envelope front pocket, and primary buttons' inverse text |
| `--ink` (Primary Text / CTA) | `#111827` | Deep slate ink for serif headings, body copy, active side-filter pills, sticky RSVP bar, and primary dark CTAs |
| `--gold` (Antique Accent) | `#B8860B` | Brushed antique gold for wax seal highlights, section eyebrows, italic `&` accents, icons, hairline dividers, and focus rings |
| `--sand-border` (Structural Hairline) | `#E5D5B0` | Muted sand borders for cards, countdown dividers, envelope folds, form inputs, and pill outlines |
| **Supporting Card Tone** | `#FAF2DC` | Elevated warm ivory-cream for event cards, inner letterpress card, dress-code cards, boarding pass, and OG inner frame |
| **Supporting Outer Backdrop** | `#EFE4C4` | Deeper sandstone-parchment backdrop framing the `480px` editorial sheet on desktop and surrounding the envelope gate |
| **Supporting Envelope Liner / Deep Parchment** | `#EFE0B9` / `#EAD6A6` | Recessed envelope back body and inner gold-tinted envelope liner revealed during the 3D flap unfold |

**Contrast & Accessibility Guardrails:**
- `#111827` on `#F8EDD1` / `#FAF2DC` exceeds `13:1` (AAA).
- Reserve `#B8860B` for large display accents, icons, borders, and uppercase micro-labels paired with `#111827` body text so readability stays crisp under bright outdoor daylight on mobile.

### 3.2 Typography System (`next/font/google`)
| Role | Font Family | Weights & Styles | CSS Variable | Size & Tracking Spec |
|---|---|---|---|---|
| **Display / Editorial Serif** | `Cormorant Garamond` | `400`, `600` (`normal` & `italic`) | `--font-cormorant` (`font-serif`) | Hero `H1`: `text-5xl` / `3.4rem`, tight tracking; Section `H2`: `text-3xl`; Card `H3`: `text-xl`–`2xl`; Italic `&` and guest salutations |
| **UI / Metadata Sans** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | `--font-jakarta` (`font-sans`) | Eyebrows: `9px–10px` uppercase, `tracking-[0.26em]–[0.30em]`; Body & notes: `11px–14px`, `leading-relaxed`; Form inputs: `16px` (`text-base`) to prevent iOS Safari auto-zoom |

---

## 4. Component & Interaction Specifications

### 4.1 Envelope Gate (`EnvelopeGate.tsx`)
- **Canvas & Aspect:** Full-screen fixed overlay (`z-50`, `#EFE4C4` + `.paper-grain` + subtle radial antique-gold glow) containing a centered envelope container (`max-w-[400px]` mobile / `420px` desktop, `aspect-[4/3.15]` to leave generous lower pocket room on `390×844` screens).
- **Front Personalization:** Lower envelope front (`top-[60%]`) prints `Cordially Addressed To` in `8.5px` uppercase gold above the dynamic `?guest=` value in `Cormorant Garamond` italic (`line-clamp-2`, `[overflow-wrap:anywhere]`, fallback `"Esteemed Guest"`), positioned cleanly below the wax seal so long family names never collide.
- **3D Wax Seal (`A & M`):** Centered scalloped SVG gold wax seal (`76×76px` mobile, `80×80px` desktop) using multi-stop radial gradients (`#E6C25A → #B8860B → #735004`), specular rim bevel, and recessed inner monogram ring.
- **3D Unfold Sequence:**
  1. Tap triggers `cracking` phase (`0–320ms`): seal scales (`1 → 1.08 → 0.9`), rotates (`-5deg → 6deg`), and fades out.
  2. `opening` phase (`320–1180ms`): top triangular flap unfolds via `rotateX(174deg)` around `transformOrigin: "top center"` with `transformStyle: "preserve-3d"` (`backfaceVisibility: "hidden"` revealing inner `#EAD6A6` liner past `90°`), while the inner `#FAF2DC` letterpress card gently slides upward (`y: -84`) before fading cleanly into the revealed hero.
  3. Respect `useReducedMotion()`: skip 3D rotation and cross-fade immediately (`240ms`).

### 4.2 Architectural Hero (`HeroEditorial.tsx`)
- **Palace Arch Stroke-Draw:** Centered `280×180` inline SVG depicting an outer jharokha arch (`#B8860B`, `1.25px`), inner cusped Mughal scalloped arch (`#111827` at `72%` opacity), flanking chhatri domes, courtyard plinth steps, and kalash finial. Animated with Framer Motion `pathLength: 0 → 1` staggered between `0.15s` and `0.95s` (`ease: [0.22, 1, 0.36, 1]`) only once `revealed === true`.
- **Personalized Greeting Pill:** When `?guest=` or `?side=` (not `all`) is present, render a subtle `#FAF2DC/80` pill (`border-[#E5D5B0]`) displaying `"Dearest {guestName}, we await your presence"` and the active side label (`Bride's Family & Friends`, `Groom's Family & Friends`, `Royal VIP Circle`).
- **Editorial Header Stack:** `SHUBH VIVAH · #AaravKiMeera` eyebrow → Palace SVG → Parents' blessing lines (`Smt. Vasundhara & Shri Rajendra Rathore` & `Smt. Nandini & Shri Vikramaditya Singhania`) → Couple `H1` (`Aarav` *`&`* `Meera`) → Dates (`February 19 – 21, 2027`) & Locations (`Usha Kiran Palace, Gwalior · Rambagh Palace, Jaipur`).
- **Live Countdown Card:** Four-column `divide-x divide-[#E5D5B0]` grid (`Days | Hours | Mins | Secs`) inside a `#FAF2DC/75` rounded container targeting `2027-02-20T19:00:00+05:30` (Royal Baraat & Pheras), initialized safely in `useEffect` to avoid SSR hydration mismatch.

### 4.3 Side-Filtered Itinerary (`EventTimeline.tsx`)
- **URL-Driven Filtering (`?side=`):** Reads `initialSide` (`all | bride | groom | vip`), defaulting to `all`. Filters `weddingConfig.events` against `allowedSides`:
  - `?side=groom` hides bride-only functions (*Mehendi & Sundowner*).
  - `?side=bride` hides groom-only functions (*Grand Reception*).
  - `?side=all` and `?side=vip` display all 5 ceremonies.
- **Interactive Pill Switcher:** Accessible `role="tablist"` with 4 pills (`All Ceremonies`, `Bride's Side`, `Groom's Side`, `VIP`); active pill uses solid `#111827` fill with `#F8EDD1` text.
- **Ceremony Cards & Actions:** Each card (`rounded-xl`, `border-[#E5D5B0]`, `bg-[#FAF2DC]/90`) displays date eyebrow, ordinal (`01`–`05`), serif title, italic subtitle, gold hairline, clock time, venue name & address, and a 2-column action footer (`min-h-[40px]`):
  - **Google Maps:** External deep link (`target="_blank"`, `rel="noopener noreferrer"`).
  - **Add to Calendar (`.ics`):** Client-side RFC-5545 `VCALENDAR` download (`downloadEventIcs`) including `DTSTART`/`DTEND` in UTC, venue location, dress-code description, and a 2-hour reminder (`BEGIN:VALARM` with `TRIGGER:-PT2H`), showing `"Saved .ics"` confirmation state for `2.4s`.

### 4.4 Wardrobe Lookbook Swatches (`DressCodeBoard.tsx`)
- **Per-Ceremony Cards:** Displays each function's title, uppercase gold dress-code theme (`Sunlit Botanicals & Handloom`, `Midnight Glamour & Zari`, `Saffron Sunshine & Ivory`, `Heirloom Heritage`, `Regal Black Tie`), and fabric guidance note.
- **Interactive Circular Fabric Swatches:** 4 circular color tokens per ceremony (`44×44px` accessible button wrapper around `36×36px` swatch disk with subtle `shadow-inner`). Active swatch scales to `110%` with a double `#111827` border + `#B8860B` offset ring (`ring-offset-[#FAF2DC]`).
- **Animated Styling Readout:** Selecting a swatch transitions (`AnimatePresence mode="wait"`) an inner `#F8EDD1/80` callout displaying swatch **Name**, **Hex Code** (monospace), and **Styling Tip**.

### 4.5 Concierge RSVP & Monogrammed Entry Pass (`RsvpDrawer.tsx`)
- **Sticky Bottom Glassmorphic Bar:** Fixed bottom trigger (`max-w-[448px]`, `bg-[#111827]/90`, `backdrop-blur-md`, `border-[#B8860B]/45`) visible after envelope reveal; displays `"Confirm Attendance & Travel"` + `"RSVP"` gold pill (or `"View Digital Entry Pass"` + `"Confirmed"` once saved).
- **Slide-Up Hospitality Drawer:** Native `<dialog>` (`dialog:modal` with `overscroll-behavior: contain` and `backdrop-filter: blur(4px)`) styled as a `rounded-t-3xl` parchment sheet (`max-h-[88vh]`, `max-w-[480px]`).
- **RSVP Form Fields:**
  - Full Name (`min-h-[48px]`, pre-filled from `?guest=`) & WhatsApp Number (validated `>= 8` digits)
  - Ceremony Checkboxes (scoped to `invitedEvents` for the active `?side=`)
  - Guest Count (`1–6`) & Dietary Preference (`Vegetarian`, `Jain`, `Non-Vegetarian`)
  - Arrival & Flight Details textarea (for GWL/JAI airport pickup coordination)
- **Persistence & Digital Entry Pass:** Submits `POST /api/rsvp` and persists to `localStorage` (`aarav_meera_rsvp_v1`), immediately issuing a **Royal Entry Pass** card featuring:
  - Pass code (`AM27-{PREFIX}-{4-DIGIT}`)
  - Dark `#111827` QR-styled **A&M Monogram Seal** badge
  - Party Size, Cuisine, Hotel Code (`AARAVMEERA27`), confirmed ceremony pills, airport notes, and `"Update Details"` / `"Done"` actions.

### 4.6 Supporting Touchpoints (`TravelConciergeSection.tsx` & `opengraph-image.tsx`)
- **Travel & Concierge Cards:** Three structured `#FAF2DC/85` cards (`Chauffeur & Airport Transfers`, `Usha Kiran Palace & Rambagh Palace` with one-tap `AARAVMEERA27` code copy, and `Hospitality Desk` with direct WhatsApp & phone actions), padded `pb-28` so the sticky RSVP bar never occludes footer content.
- **WhatsApp OpenGraph Card (`/opengraph-image`):** `1200×630` PNG rendered via `next/og` `ImageResponse` featuring double antique-gold frames on `#F8EDD1`/`#FAF2DC`, circular `A & M` crest, `SHUBH VIVAH · #AaravKiMeera`, serif couple title with italic gold `&`, gold hairline, and dates/palace venues.
