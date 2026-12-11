# Implementation Plan — Aarav & Meera Royal Wedding Invitation Suite

## 1. North-Star Goal & Success Criteria
Deliver a production-ready, Awwwards-caliber interactive Indian wedding invitation web suite for **"Aarav & Meera"** (hosted at **Usha Kiran Palace, Gwalior** and **Rambagh Palace, Jaipur**, February 19–21, 2027) following the `luxury-wedding-studio` skill.

### Design & Technical Targets
- **Mobile-First Frame:** `390x844` primary mobile viewport, centered `480px` editorial stationery column on desktop (`#F8EDD1` warm cotton parchment, `#111827` deep slate ink, `#B8860B` brushed antique gold, `#E5D5B0` muted sand borders).
- **Typography:** `Cormorant Garamond` (editorial display serif, normal + italic) paired with `Plus Jakarta Sans` (clean UI sans-serif).
- **Tactile Unboxing (`EnvelopeGate`):** Full-screen textured parchment envelope with 3D-shaded circular antique gold wax seal (`A & M`), dynamic `?guest=` calligraphy on the envelope front, 3D `rotateX` flap unfold on tap, zero clipping, and smooth transition to the hero.
- **Architectural Hero (`HeroEditorial`):** Custom inline SVG Mughal/palace arch & chhatri facade with Framer Motion `pathLength` stroke-draw animation on reveal, parents' blessing lines, couple title, personalized guest greeting, and live ticking countdown.
- **Dynamic URL Routing & Filtering (`?guest=` & `?side=`):** `?side=` (`bride`, `groom`, `vip`, `all`) filters ceremonies (`Mehendi & Sundowner`, `Sangeet Night`, `Royal Baraat & Pheras`, `Grand Reception`), with interactive side pills, one-tap Google Maps buttons, and `.ics` calendar exports with 2-hour (`-PT2H`) reminders.
- **Wardrobe Lookbook (`DressCodeBoard`):** Tappable circular fabric color swatches per ceremony displaying color names, hex codes, and styling notes.
- **Concierge RSVP & Digital Entry Pass (`RsvpDrawer`):** Sticky bottom glassmorphic bar opening a slide-up hospitality drawer (attendance per function, guest count, dietary preference, flight/train arrival details), persisting to `localStorage` + `/api/rsvp`, and issuing a monogrammed digital entry pass.
- **OpenGraph Share Card (`/opengraph-image`):** `next/og` `ImageResponse` returning a `1200x630` cream-and-gold royal crest image for rich WhatsApp shares.

---

## 2. Team Roster & Non-Overlapping File Ownership

| Teammate | Role | Owned Files | Key Deliverables |
|---|---|---|---|
| **Teammate 1: `Research_ArtDirector`** | Luxury UX Research & Art Direction | `DESIGN_BRIEF.md` | Live competitive audit of Riley & Grey, Bliss & Bone, Patrika Studio, and Aarambh Invites; locked palette (`#F8EDD1`, `#111827`, `#B8860B`, `#E5D5B0`), typography (`Cormorant Garamond`, `Plus Jakarta Sans`), whitespace ratios, ceremony flow, and wardrobe/crest guidelines. |
| **Teammate 2: `Architect_Core`** | Data, Calendar & OpenGraph Specialist | `src/config/wedding.ts`, `src/utils/calendar.ts`, `src/app/opengraph-image.tsx`, `src/app/api/rsvp/route.ts` | Single typed data source (`weddingConfig` with `allowedSides`, dress-code swatches, concierge contacts), `.ics` export with `-PT2H` VALARM, `1200x630` `next/og` cream-and-gold crest card, self-contained `/api/rsvp` endpoint. |
| **Teammate 3: `Motion_UI_Engineer`** | Tactile Unboxing & Editorial Visuals | `src/components/EnvelopeGate.tsx`, `src/components/HeroEditorial.tsx` | Full-screen parchment envelope with 3D wax seal (`A & M`), `?guest=` calligraphy, 3D `rotateX` unfold without 404s or clipping; inline SVG palace arch facade with `pathLength` stroke-draw, parents' blessing line, and live countdown. |
| **Teammate 4: `Concierge_Features_Engineer`** | Itinerary, Wardrobe, RSVP & Assembly | `src/components/EventTimeline.tsx`, `src/components/DressCodeBoard.tsx`, `src/components/RsvpDrawer.tsx`, `src/app/page.tsx` (and supporting layout/shell wiring) | `?side=`-filtered ceremony cards, Maps + `.ics` triggers, interactive circular fabric swatches, sticky glassmorphic bar + slide-up RSVP drawer (`localStorage` + `/api/rsvp` + digital pass), `Suspense`-wrapped `480px` mobile-first editorial frame. |

---

## 3. Verification Gate
1. **Build & Type Safety:** `npm run build` passes with zero TypeScript, Next.js 16, or ESLint/build errors.
2. **Mobile Browser QA (`390x844`):**
   - Test `http://localhost:3000/?guest=Sharma+Family&side=all` and `http://localhost:3000/?guest=Vikram+Rathore&side=groom` in a dedicated mobile viewport (`390x844`).
   - Verify zero console errors, zero 404 network errors, and zero horizontal overflow/clipping.
   - Verify personalized guest name renders on both envelope and hero.
   - Tap the wax seal and verify smooth 3D flap unfold and hero `pathLength` reveal.
   - Verify `?side=groom` hides bride-only ceremonies (`Mehendi & Sundowner`) while `?side=all` displays all functions.
   - Verify `.ics` download, dress-code swatch tapping, and RSVP drawer submission producing the monogrammed digital entry pass.
   - Verify `/opengraph-image` returns HTTP 200 `image/png` at `1200x630`.
