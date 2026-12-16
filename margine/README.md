# MARGINE — *The Hour Between* (V3)

A static, dependency-free architecture-monograph site for **MARGINE**, a fictional studio between Palermo and Lisbon. Built from the V2 "Tide Atlas" raw material as a new V3 direction: **The Hour Between** — a contemporary architectural monograph that breathes, where the architecture is never covered and the interactions are about edges, light and tide.

No frameworks, no build step, no external CDNs, no network assets. Open `index.html` behind any static server (the QA scripts use `python3 -m http.server 4371 --bind 127.0.0.1` from this folder).

---

## 1. Direction in one paragraph

A split editorial stage puts the studio's voice on paper and gives the building a full-height, uninterrupted plate. Fraunces (roman, `opsz 144`, weight 340–420) is the display voice; Instrument Sans is body/nav/UI; DM Mono appears only for real data (tide readouts, plate numbers, times, scale/axis values). The palette is fixed: limewash paper `#F1ECE2`, deep sea ink `#11201E`, sea glass `#1B6662`, sun oxide `#C55A32` (large/graphic accent only; small oxide text uses the AA-safe tint `#9A4526`), and travertine tints. Three prototypes were built first (`../prototypes/`): D1 Cinematic Stage, D2 Editorial Rail, D3 Plan Navigator. **D2 was selected**, with D3's drafting-plan linework/poché and numbered-room logic imported into the tidal sheet and folio index.

---

## 2. File map

```
site/
  index.html            semantic markup: header, hero, folio, hours, tidal, position, practice, contact, dossier, mobile menu
  css/style.css         design tokens, type, grid, all components, responsive (1728 → 390), reduced-motion
  js/main.js            vanilla ES module: interactions, dossier data, 1:100 SVG tide, no dependencies
  assets/fonts/         Fraunces.ttf, Fraunces-Italic.ttf, InstrumentSans.ttf, DMMono-Regular.ttf, DMMono-Medium.ttf (all OFL)
  assets/img/           12 plate files at the fixed interface paths (currently placeholders; see §5)
  README.md             this file
```

Related project folders (owned alongside `site/`):

- `prototypes/d1-cinematic/`, `prototypes/d2-editorial-rail/`, `prototypes/d3-spatial/`, `prototypes/NOTES.md`
- `previews/` — final captures (`desktop-*`, `tablet-*`, `mobile-*`, `proto-d1/2/3.png`) and `qa.json`
- `logs/site/` — `qa.mjs` (QA + capture script), `prep_plates.py` (placeholder generator), `qa-run.log`, `hours-placeholder-sheet.jpg`
- `reference-v2/` — read-only V2 plates used to build placeholders (not edited)

---

## 3. Page structure

| Section | What it does |
|---|---|
| Masthead (`header.site-header`) | Sticky paper bar, 76px → 62px on scroll. Brand + "Studio di architettura · Palermo / Lisbona". Desktop nav: Folio, Tidal Section, Practice, Contact with active underline + `aria-current="location"`. `studio@margine.archi`. At ≤1000px a Menu button opens the ink full-screen panel. |
| Hero (`#top`) | 35/65 split. Left paper rail: kicker, H1 (68–74px at 1440, 4-line break, sea-glass "another."), lede, primary `See the folio`, secondary `Tidal Section`, and the **tide datum** control. Right: full-height `hero.jpg` bleeding to the top/right/bottom edges of the stage with only a paper place tag, a 1px datum line, a paper drag handle and a datum label. At 1440×900 the whole hero fits (824px stage). |
| Folio (`#folio`) | "Four works, one element." 12-col grid: sticky 3-col chapter index with large oxide folio counter, active chapter following scroll, `Open chapter NN`; 9-col column of four asymmetric chapters. Each chapter: large oxide number, roman title + roman sea-glass subtitle, meta, 3:2 primary plate (click opens dossier), caption, then a secondary plate/quote or (Stanza del Vento) quote + three numbers. 8 plate numbers across 4 works. |
| One room, four hours (`#hours`) | Paper-2 band. Left: title, intro, big clock readout (interpolated while scrubbing), caption and mood line. Right: 3:2 image stage with four absolutely stacked images, plus a scrub rail (0–300) and four stop buttons (07:10 / 13:00 / 18:40 / 21:15). Clicking a stop tweens with rAF (720ms); dragging the range crossfades linearly; midpoint scrubbing interpolates the clock (e.g. 10:05, 19:58). |
| Tidal Section (`#tidal`) | "A room that agrees with the sea." A drafting-sheet frame on paper: hand-authored 1:100 SVG section (1000×640 viewBox) with pochéd walls/piers/foundations, three vaults, reef stair, sea gate, tidal basins, refectory with table/lamps, roof garden with pergola, seven drafted figures, threshold zone, scale bar, datum axis and six useful labels. Water pattern is clipped to sea + gate + lower interior and rises with the level. Right state panel: readout, one plain-English sentence, slider (−0.40…+2.10, step 0.01), four preset rows, `Play the tide`. |
| Position (`#position`) | Paper-2 band. Manifesto headline and letter from the studio on the left; three principles on the right. Nav active state clears here. |
| Practice (`#practice`) | "Small on purpose." `casa-detail.jpg` plate with caption left; lede, paragraph and studio facts right. |
| Contact (`#contact`) | Ink section. "Write to us. We answer as people, not a form.", large `studio@margine.archi` mailto link, Palermo/Lisboa details, new-work note, colophon and back-to-top. |
| Dossier (`#dossier`) | Full-screen book spread: paper page left (title, roman subtitle, meta, two paragraphs, six facts, plate thumbnails, prev/next, caption) + full-bleed plate right (caption, arrows, place/count, close chip). |
| Mobile menu (`#mobileMenu`) | Ink panel with five large links (Folio, One room four hours, Tidal Section, Practice, Contact), email and studios. |

### Fixed copy facts
- Dossier title mark: **MARGINE — The Hour Between · Studio di architettura, Palermo / Lisbona**.
- Works and plates (plate numbers are global 01–08):
  1. **Casa Anfora** — Favignana, 2026 — public bathhouse & tidal rooms — PL. 01 `hero.jpg`, PL. 02 `casa-bath.jpg`, PL. 03 `casa-detail.jpg`
  2. **Soglia Civica** — Palermo, 2025 — civic market hall — PL. 04 `soglia.jpg`, PL. 05 `soglia-interior.jpg`
  3. **Stanza del Vento** — Pantelleria, 2024 — cliff belvedere — PL. 06 `stanza.jpg`
  4. **Corte Salina** — Favignana, 2024 — courtyard house — PL. 07 `corte.jpg`, PL. 08 `salina-detail.jpg`

---

## 4. Interactions & accessibility

### Hero tide datum
- **Slider** `#heroTide` (`input[type=range]`, min −0.40, max 2.10, step 0.05, default 0.80): native semantics, arrows/Home/End/Page keys, `aria-valuetext` updated with level + status sentence.
- **Drag on the photograph** `#heroPlate`: pointer down/move/up maps vertical position to level (−0.40…+2.10), synced to the slider, readout and status text. `touch-action: pan-y` keeps vertical page scrolling on touch devices; touch users use the slider. Keyboard users use the slider.
- Waterline maps 86% → 24% from top across the range; below it `.tide-water` fills with a sea-glass gradient capped at **0.38 opacity** plus faint horizontal hairlines. Datum line is 1px paper with a 28px oxide tick; handle is a 38px paper disc with two lines.
- Status thresholds: `≤ −0.05` Low water (reef stair open) · `< 0.85` The threshold holds · `< 1.55` The lower loggia takes the water · `≥ 1.55` The ground floor is given to the sea. Default +0.80 reads `TIDE DATUM +0.80 M` / "The threshold holds."

### Folio & dossier
- Clicking any folio plate, `View dossier` caption, or `Open chapter NN` opens `#dossier`. Thumbnails and arrow buttons also work.
- **Hash deep links**: `#work/<work-id>/<plate>` where `<plate>` is 1-based. Examples: `#work/casa-anfora/2`, `#work/soglia-civica/2`, `#work/stanza-del-vento/1`. Opening pushes a history entry; cycling plates uses `replaceState`; closing uses `replaceState` to clean URL, so Back does not re-open a closed dossier. Browser Back/Forward (`popstate`) and direct hash edits (`hashchange`) are handled. The old hash is cleared on close.
- **Keys**: `Esc` closes; `←`/`→` cycle plates (wrap within the work; single-plate works disable arrows); `Tab`/`Shift+Tab` are trapped inside the open dialog.
- **Focus**: on open, focus moves to the close chip; on close, focus returns to the exact opener button. Header, main and footer are made `inert` while the dossier or mobile menu is open; body scroll is locked.
- **Mobile dossier**: plate sits on top (42svh, min 310px), paper page below; close chip stays over the plate, and a second `Close ×` sits in the page bar. The entire overlay scrolls vertically.

### One room, four hours
- `#hourRange` (`min 0`, `max 300`, `step 1`) maps 0–300 to positions 0–3. Opacity per layer = `clamp(1 − |p − k|, 0, 1)`, so between stops the two neighbours crossfade and opacities sum to 1. Scale settles from 1.028 → 1 for the dominant image.
- Stop buttons `data-hour-btn="0..3"` tween to their integer position with a 720ms cubic ease in/out on rAF; dragging/arrowing the range updates immediately and interpolates the clock minute-by-minute. Captions are the four supplied lines; mood lines add lived context.
- `aria-pressed` on stop buttons; `aria-valuetext` on the range; non-active images are `aria-hidden="true"`.

### Tidal section
- `#tideRange`: −0.40…+2.10 step 0.01, default 0.00. Input paints immediately; preset clicks and keyboard steps ease over 620ms on rAF. `#svgWater` is a pattern-filled `<rect>` inside `clipPath#sWaterClip`; its `y`/`height` and `#svgDatum` `y1/y2` plus `#axisDot` move with the level. Mapping: `y = 453 − level × 52.381` (mean 453, +1.00 → 400.6, +2.10 → 343, −0.40 → 473.95).
- Presets: `−0.40 Low water / reef stair exposed`, `±0.00 Mean sea level / water at the threshold`, `+1.00 Spring tide / lower loggia floods`, `+2.10 Equinoctial tide / ground floor given to the sea`. Active row gets a travertine tint, oxide left rule and `aria-pressed="true"`.
- Sentences: low (`< −0.15`), mean (`< 0.55`), spring (`< 1.55`), equinoctial (`≥ 1.55`).
- **Play the tide**: starts at low water, animates a full cosine rise/fall over **9 seconds** (representing 12 hours) once, then resets the button to "Play the tide" and ends at low water. Clicking while playing pauses ("Resume the tide"); clicking again resumes from the paused point. Any slider input or preset click cancels playback and takes over. With `prefers-reduced-motion: reduce`, Play jumps straight to equinox (+2.10) without animation and the hint says "Shown at equinox — motion reduced".
- **Legibility**: the SVG has 6 content labels (Roof garden, Refectory + "above the tide", Tidal baths, Reef stair, Threshold zone legend, scale bar, METRES axis + four datum ticks). At 1440/1280/1024 all rendered text is ≥ 11px (minimum 11.15px at 1280). At ≤1180px the sheet stacks above the panel; at ≤820px the drawing becomes a horizontally scrollable `860px`-wide region (`.sheet-scroll`, `tabindex="0"`, `role="region"`, with a "Swipe to pan the section →" hint) so labels stay ≥ 12.4px on 768/390 screens.
- At 1440×900 the title and complete sheet fit in one viewport (sheet bottom 869px).

### Motion, focus, reduced motion
- `html.js` gates reveal states. `.reveal` (fade + 16px rise, 0.9s) and `.reveal-img` (scale 1.045 → 1, 1.5s) are triggered by `IntersectionObserver` with `unobserve` after entering; fallback adds `.is-in` to everything if IO is unavailable. Hero image has a one-time 1.8s settle. No looping/decorative animations.
- Dossier transition uses `clip-path` + opacity over `0.52s cubic-bezier(.2,.75,.2,1)`; plate changes crossfade via 175ms + opacity 0.24s. All interaction durations are short and state-driven.
- `:focus-visible` uses a 2px oxide outline on paper, paper outline on ink surfaces, 3px offset. Skip link to `#main`. One `h1`. Every `img` has an `alt` attribute (decorative thumbnails use `alt=""` inside labelled buttons).
- `prefers-reduced-motion: reduce` disables smooth scroll and animations, makes all reveals visible immediately, and switches Play the tide / hours stops to instant state changes.

### Contrast
Computed in QA (`previews/qa.json → contrast`): ink/paper 14.28, sea/paper 5.71, oxide-ink `#9A4526`/paper 5.48, paper/ink 14.28, salmon `#F0A786`/ink 8.47, oxide on paper 3.65 and oxide on ink 3.91 (used only for large display numerals, rules, dots and decorative marks — never for small text).

---

## 5. Plates, placeholders & swapping final renders

The site is built against the fixed plate interface. **All layout is final; only the pixels are placeholders.**

| File | Intended size / ratio | Placeholder currently in `site/assets/img/` | Primary use |
|---|---|---|---|
| `hero.jpg` | 16:9, ~2400×1350 | 16:9 crop of V2 `casa-anfora.jpg` | Hero right stage (`object-position: 54% 50%`), folio PL. 01, dossier plate 1 |
| `casa-bath.jpg` | 3:2, 1800×1200 | V2 `anfora-baths.jpg` resized | Folio PL. 02, dossier plate 2 |
| `casa-detail.jpg` | 3:2, 1800×1200 | right-side crop of V2 `anfora-baths.jpg` | Practice figure, dossier plate 3 |
| `soglia.jpg` | 3:2, 1800×1200 | V2 `soglia-civica.jpg` | Folio PL. 04, dossier |
| `soglia-interior.jpg` | 3:2, 1800×1200 | V2 `soglia-detail.jpg` | Folio PL. 05, dossier plate 2 |
| `stanza.jpg` | 3:2, 1800×1200 | V2 `stanza-del-vento.jpg` | Folio PL. 06, dossier (single plate) |
| `corte.jpg` | 3:2, 1800×1200 | V2 `corte-salina.jpg` | Folio PL. 07, dossier |
| `salina-detail.jpg` | 3:2, 1800×1200 | crop of V2 `corte-salina.jpg` | Folio PL. 08, dossier plate 2 |
| `hours/0710.jpg` | 3:2, 1800×1200 | graded placeholder from V2 `anfora-baths.jpg` (pale, lifted, cool-rose morning) | Hours layer 0 |
| `hours/1300.jpg` | 3:2, 1800×1200 | graded placeholder (bright, crisp, slight warm) | Hours layer 1 |
| `hours/1840.jpg` | 3:2, 1800×1200 | graded placeholder (amber/golden, lower exposure) | Hours layer 2 |
| `hours/2115.jpg` | 3:2, 1800×1200 | graded placeholder (deep blue dusk, faint warm doorway glow) | Hours layer 3 |

Placeholders were produced by `logs/site/prep_plates.py` from `reference-v2/` only. **Do not re-run `prep_plates.py` after final plates are copied in** — it overwrites `site/assets/img/` with placeholders. `hours/*` are **graded stand-ins** (same vault interior at four tones), not true different-hour renders; the four final hours plates will make this section much stronger. `casa-bath`/`casa-detail` and `salina-detail` are placeholders with the right subject, not final crops. `previews/test-*` files in `previews/` are produced by the plate artist's pipeline and are not part of this site build.

### To swap in final plates
1. Overwrite the 12 files in `site/assets/img/` **using the exact filenames** above. Keep JPEG (progressive, sRGB), `hero.jpg` 16:9 ~2400×1350, everything else 3:2 ~1800×1200. File size target: hero ≤ 500 KB, others ≤ 300 KB.
2. No HTML/CSS edits are needed if ratios and names match. `object-fit: cover` crops:
   - Hero: `css/style.css → .hero-media img { object-position: 54% 50% }` — keep the loggia/arches across the centre/right of a 16:9 hero. At 1440×900 the visible crop is ~1.14:1, so roughly 36% of the 16:9 width is trimmed (about 18% each side, slightly more on the left because of 54%). Keep the main architectural subject inside the central 64% of the 16:9 frame.
   - Folio plates: 3:2 at `50% 50%` — full plate, no crop at 1440.
   - Practice `casa-detail.jpg`: 4:3 crop at `50% 46%`.
   - Hours `hours/*.jpg`: 3:2 (4:3 at ≤720px, 1:1 at ≤420px) at `50% 50%` — keep the room's key light/people within a central square safe zone for mobile.
   - Dossier right plate: tall crop (~0.93:1 at 1440×900) at `50% 50%` by default. Per-plate `object-position` can be tuned in `js/main.js → WORKS[].plates[].pos` (e.g. `'54% 50%'`). Keep the subject near the centre; some side cropping is intentional.
3. If new plates need different alt/caption copy, update both the static `<img alt>` / `<figcaption>` in `index.html` and the matching `WORKS` entry in `js/main.js` (dossier uses the JS copy; folio uses static markup).
4. Re-run the QA + capture script (below). It will overwrite all final screenshots and `previews/qa.json`. Read `previews/qa.json` for pass counts and inspect the new captures with your eyes.

---

## 6. QA script & results

**Script path:** `logs/site/qa.mjs` (relative to the project root; the QA script is intentionally kept outside the published `site/` folder, in the project's `logs/site/` area).

```bash
# 1. static server for the site
cd "benchmark-03-workspace/project-a-margine-v3/site"
python3 -m http.server 4371 --bind 127.0.0.1 &

# 2. static server for prototypes (port 4373 is used instead of 4372 to avoid another agent's server)
cd "benchmark-03-workspace/project-a-margine-v3"
python3 -m http.server 4373 --bind 127.0.0.1 &

# 3. run QA + capture (Chrome headless via Playwright; ~70s)
node logs/site/qa.mjs
```

If port 4372 is free on your machine you may use it for prototypes, but update `PROTO` in `logs/site/qa.mjs` accordingly. The site itself only needs port 4371 (or any static server; all paths are relative).

**Outputs**
- `previews/qa.json` — machine-readable report: `summary`, `checks[]` (group, id, pass, detail), `issues` (console/pageerror/failed/bad/external), `contrast`, `screenshots[]`.
- `previews/desktop-*.png`, `tablet-*.png`, `mobile-*.png`, `proto-d1/2/3.png` — 42 final captures (full page + key states).
- `logs/site/qa-run.log` — plain-text run summary.

**Latest result (after final edits): 101 / 101 assertions passed; 0 console errors or warnings; 0 page errors; 0 failed requests; 0 HTTP errors; 0 external requests.** Covered:

- Semantics: exactly one `h1`, all images have `alt`, all images load, landmarks (header/nav/main/footer), skip link, `lang="en"`, title.
- Overflow: 0px horizontal overflow at 1440×900, 1280×800, 1024×768, 768×900, 390×844 (including after mobile interactions) and 1728×1000.
- Hero: 1440×900 and 1280×800 fit; 35/65 split; plate bleeds right/bottom; default +0.80 / "The threshold holds."; water gradient max alpha 0.38; slider ArrowRight/Home/End; pointer drag on the plate synced to slider; `aria-valuetext`; mobile order copy → plate → tide; mobile slider works.
- Folio: active index follows scroll for chapters 01/02/04; `Open chapter` state updates.
- Hours: initial 07:10; buttons 13:00, 18:40, 21:15 with opacity/pressed checks; range scrub at 250 → 19:58 with 0.5/0.5 crossfade and `aria-valuetext`.
- Tidal: fits 1440×900 (title top below header, sheet bottom 869px); mean initial state; preset equinox (+2.10 → y=343, single active preset); Home key low (−0.40 → y=473.95); End key equinox; slider +1.00 spring (y=400.6); Play starts rAF; user input cancels playback; full 12-hour cycle completes once and returns to low water; pause/resume; labels ≥ 11px at 1440/1280/1024/768; sheet stacks at 1024; sheet pans at 768 and 390; mobile preset works.
- Position/Practice/Contact: active nav clears in Position (no stale highlight), Tidal/Practice/Contact active states; Practice lede stays Fraunces display ≥ 26px; contact mailto + 3 columns + colophon.
- Dossier: opens as spread (dialog semantics, inert background, body lock, focus close, hash push, 3 thumbs, 6 facts, 2 paragraphs, all alt); next button; ArrowRight cycles and wraps; ArrowLeft cycles back; thumbnail selects plate; 24-tab focus trap; Esc closes, clears hash, restores focus to opener; deep link `#work/soglia-civica/2` opens at plate 2 with correct title/image/focus; prev button; close cleans URL; single-plate deep link disables all four arrows; browser Back closes; mobile opens plate-first, no horizontal overflow, page-bar Close restores focus.
- Mobile menu: opens with focus inside, `aria-expanded`, main inert; fits 390px; all five links ≥ 44px tall; Esc closes and returns focus to Menu; link closes menu, unlocks body and lands on Contact.
- Reduced motion: reveals visible immediately; Play jumps to +2.10 with "motion reduced" hint and no playing class; hours switch instant.
- Prototypes: all three captured at 1440×900 and their signature interactions smoke-tested (D1 thumb swap, D2 tide slider, D3 plan node swap).
- Contrast: AA text pairs verified numerically.

### Capture script behaviour / notes
- The 1440 flow modifies state during tests (sliders, presets, play cycle, open/close dossier) and resets hero/tidal to resting states before leaving; all final screenshots are captured before the corresponding state is changed.
- `desktop-1440-full.png` and `mobile-390-full.png` are full-page captures after forcing reveal classes, so below-the-fold sections are not blank. This is only for the full-page capture; normal browsing reveals on scroll.
- The QA script uses one browser with sequential contexts and waits for `networkidle`; a single-threaded local server can be overwhelmed if many contexts are opened simultaneously, so keep it sequential.

---

## 7. Decisions, limitations & notes

- **Art direction choice**: D2 Editorial Rail won over D1 (strong photography but hero overlay habit and slideshow feel) and D3 (distinctive plan navigator but a fictional map to learn and weaker at holding eight plates). D3's plan linework and numbered thresholds became the folio index and the tidal drafting sheet.
- **Italics**: Fraunces italic is reserved for the studio signature in Position (`— The studio, Palermo & Lisboa`) and nothing else; work subtitles and dossier subtitles were deliberately switched to roman Fraunces after a review round to avoid the italic-serif-everywhere formula.
- **DM Mono**: used only for tide readouts, slider scales, datum/axis/scale values, plate numbers (PL. 01), hour stops/clock, folio plate count, dossier plate refs, and mobile menu numbers. Section refs ("Folio · 01", "Field study · 02") are Instrument Sans, not mono eyebrows.
- **Hero drag**: pointer drag is mouse/pen-driven; touch uses the slider so vertical page scroll is never hijacked. A drag on touch screens would require `touch-action: none` on the plate, which hurts mobile scrolling.
- **Motion**: `Play the tide` compresses 12 hours into 9 seconds for usability; the curve is symmetric cosine (low → equinox → low), not a real harmonic tide. Reduced-motion users get a direct jump to equinox, documented in the hint.
- **Architecture**: the 1:100 section is a designed illustrative drawing, not a constructible engineering section; levels map linearly for legibility (equinoctial reaches the slab soffit at y=343). At equinox the external quay/reef stair are under water (no figure stands on the submerged quay); the right terrace is shown as higher ground.
- **Dossier crops**: right-hand plates use `cover` to keep the book-spread full bleed; on tall/narrow panels some left/right image area is cropped. `pos` values in `WORKS` allow per-plate tuning after final plates land.
- **Mobile tidal drawing**: horizontal pan inside the sheet is intentional to preserve ≥ 11px drafting labels; the sheet starts at the left (sea + reef stair + tidal baths) and pans right to the refectory/datum axis. A visible "Swipe to pan the section →" hint and `role="region"` / `tabindex="0"` make it discoverable and keyboard-scrollable.
- **Placeholders**: all plates and especially the four `hours/*.jpg` are placeholders. The hours section is designed for true different-hour renders; with graded placeholders the light change is subtler than the final will be. After final plates are swapped in, the producer should re-run `logs/site/qa.mjs` and visually re-check crops (hero safe zone, dossier `pos` values, hours central square safe zone).
- **No analytics, cookies, forms, or third-party requests**. Email/phone links use fictional studio details supplied in the brief; phone numbers are illustrative.
- **Fonts**: Fraunces (Undercase Type), Instrument Sans (Instrument), DM Mono (Colophon Foundry) — all local OFL files copied from `shared/fonts/` into `site/assets/fonts/`; the unused V2 font files were removed from `site/`.
- **V2 reference**: the older `site/` copy (V2 Tide Atlas HTML/CSS/JS) was replaced; `reference-v2/` and the V2 workspace were not modified.
