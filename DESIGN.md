---
name: Mahesh Chandra Kotapati, portfolio
description: A deck of collectible trading cards dealt on a white table, every stat on them real.
colors:
  table: "#ffffff"
  ink: "#111111"
  ink-soft: "#4a4744"
  muted: "#6b6762"
  line: "#e7e3de"
  hover-wash: "#f4f1ec"
  work-orange: "#c94a18"
  work-orange-deep: "#a8400f"
  story-blue: "#3d69b0"
  story-blue-deep: "#2c4f8a"
  research-sun: "#f2b84b"
  research-sun-deep: "#9a6a0e"
  card-back-cream: "#fff8ec"
  work-tint: "#fdeee6"
  story-tint: "#e9f0fb"
  research-tint: "#fdf3dc"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.4rem + 3.4vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.028em"
    fontVariation: "\"wdth\" 96"
  closing-display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 1.4rem + 4.6vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 96"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.3rem + 2.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 96"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  card-name:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 85"
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  stat-numeral:
    fontFamily: "Big Shoulders Display, Bricolage Grotesque, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 900
    lineHeight: 0.95
    fontFeature: "tnum"
  runs-numeral:
    fontFamily: "Big Shoulders Display, Bricolage Grotesque, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 900
    lineHeight: 0.9
    fontFeature: "tnum"
  numeral-label:
    fontFamily: "Big Shoulders Display, Bricolage Grotesque, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  chip: "7px"
  tile: "10px"
  inset: "12px"
  button: "14px"
  button-big: "16px"
  fan-card: "18px"
  card: "20px"
  slab: "22px"
  pill: "999px"
spacing:
  gutter: "64px"
  gutter-tablet: "32px"
  gutter-phone: "20px"
  section: "92px"
  section-tablet: "80px"
  section-phone: "60px"
  nav-height: "68px"
  wrap-max: "1240px"
  card-padding: "12px"
  card-gap: "10px"
  deck-gap-row: "40px"
  deck-gap-col: "28px"
components:
  button-go:
    backgroundColor: "{colors.work-orange}"
    textColor: "{colors.table}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-go-hover:
    backgroundColor: "{colors.work-orange-deep}"
  button-plain:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-big:
    rounded: "{rounded.button-big}"
    padding: "0 40px"
    height: "64px"
  set-chip:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  set-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.table}"
  trading-card-work:
    backgroundColor: "{colors.work-orange}"
    textColor: "{colors.table}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  trading-card-story:
    backgroundColor: "{colors.story-blue}"
    textColor: "{colors.table}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  trading-card-research:
    backgroundColor: "{colors.research-sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  trading-card-back:
    backgroundColor: "{colors.card-back-cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  stat-tile:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    typography: "{typography.stat-numeral}"
    rounded: "{rounded.tile}"
    padding: "6px 9px 7px"
  scorecard-head:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.table}"
    typography: "{typography.numeral-label}"
    padding: "14px 28px"
  scorecard-row:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    padding: "20px 28px"
  sticker:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 16px 10px 12px"
  case-dialog:
    backgroundColor: "{colors.table}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slab}"
    width: "min(900px, calc(100% - 32px))"
---

# Design System: Mahesh Chandra Kotapati, portfolio

## Overview

**Creative North Star: "The Card Table"**

The page is a white table with a deck of collectible, cricket-style trading cards dealt on it. Each project is a card with a thick ink frame in its set colour, art in a bordered window, and real stats in white tiles. The visitor meets cartoon Mahesh as the player card, flips cards to read the case on the back, scans his career as a match scorecard, and picks him for their team. Everything physical about a card is honoured: it has a front and a back, it tilts toward the pointer, foil catches the light, it lands with a little bounce when dealt, and it casts a hard ink edge on the table.

The table itself stays quiet. White ground, ink type, a single hairline (`line`) for separation; colour lives only on the cards, the chips and the numerals. Words are set in Bricolage Grotesque; every number that is a stat is set in Big Shoulders Display, like a jersey number. Rejected: the minimal analyst résumé page with a project grid, and the plain corporate white page with nothing on it.

**Key Characteristics:**
- White table (`#ffffff`), ink (`#111111`) frames and type, colour reserved for card sets.
- Three sets, three frame colours: work orange, story blue, research sun.
- Thick ink borders (2 to 3px) on every object that sits on the table.
- Hard ink offset shadows under pressable and framed objects, with spring easing on arrivals.
- Two families: Bricolage Grotesque for words, Big Shoulders Display for stat numerals.
- Cards behave like cards: 3D flip, pointer tilt with foil, count-up stats, a slight resting rotation.

## Colors

A white table, black ink, and three saturated set colours that appear only where a card, chip or numeral claims them.

### Primary
- **Work Orange** (#c94a18): the work set's frame, the primary button fill, the "now" badge, the first run colour in the scorecard, and link underlines. Deepened from the briefed #D9541E so white bold text on it stays legible.
- **Work Orange Deep** (#a8400f): button hover fill, the work card's back-list labels, and the years numeral on phone scorecards.

### Secondary
- **Story Blue** (#3d69b0): the data-story set's frame, the focus ring, the SQL sticker, and every second run colour.
- **Story Blue Deep** (#2c4f8a): back-list labels on story cards.

### Tertiary
- **Research Sun** (#f2b84b): the research set's frame, text selection, and the intro timer numeral. Text on it is always ink, never white.
- **Research Sun Deep** (#9a6a0e): back-list labels on research cards and every third run colour, where the light sun would fail on white.

### Neutral
- **Table** (#ffffff): the page ground, button-plain fill, stat tiles, the case dialog.
- **Ink** (#111111): all frames, borders, hard shadows, primary type, the scorecard head, the active set chip.
- **Ink Soft** (#4a4744): secondary prose, stat captions, summaries.
- **Muted** (#6b6762): footnotes, captions, the footer.
- **Line** (#e7e3de): the scorecard row rules and the scrolled nav hairline.
- **Hover Wash** (#f4f1ec): hover fill for nav links and inactive set chips.
- **Card Back Cream** (#fff8ec): the back face of every card.
- **Set tints** (Work #fdeee6, Story #e9f0fb, Research #fdf3dc): card art windows and the matching intro extras.

### Named Rules
**The Set Colour Rule.** On a card, colour means set: orange is work, blue is data stories, yellow is research. A card's frame, back-list labels, dashed back border and case bar all take the colour of its set. Off the cards the three colours keep fixed jobs: orange is action (Go buttons, the play disc, link underlines, the "now" badge), blue is focus (the focus ring) and the SQL sticker, sun is selection and the film timer; the brand mark and close cards show all three as a little deck.

**The Ink On Sun Rule.** Anything set on Research Sun is ink, never white; white text on the yellow frame fails.

## Typography

**Word Font:** Bricolage Grotesque (with ui-sans-serif, system-ui), a variable grotesque with width and optical size axes; headings run narrowed to `wdth 96`, card names to `wdth 85`.
**Numeral Font:** Big Shoulders Display (falling back to Bricolage Grotesque), a condensed athletic display face used only for numbers and short numeral-row headers, in weights 800 and 900 with tabular figures.

### Hierarchy
- **Display** (700, clamp(2.6rem to 4.4rem), line-height 1, -0.028em): the hero headline only.
- **Closing Display** (700, clamp(2.8rem to 5.5rem), 1.02, -0.025em): the "Pick me for your team" close.
- **Headline** (700, clamp(2.2rem to 3.5rem), 1.02, -0.025em, max 15ch in section heads): section titles.
- **Title** (700, 1.375rem, 1.2, -0.015em): h3s such as the kit bag.
- **Card Name** (800, 1.0625rem, 1.1, `wdth 85`; 1rem in the deck): the name in a card's top bar.
- **Body** (400, 18px, 1.55; 17px on phones): prose, with secondary prose at 1.0625 to 1.1875rem in Ink Soft, capped near 44ch.
- **Label** (600, 0.9375rem): set chips, stickers, extras.
- **Stat Numeral** (Big Shoulders 900, 1.875rem, 0.95, tabular; 1.625rem in deck, 1.5rem on phones): card stat tiles.
- **Runs Numeral** (Big Shoulders 900, 2.5rem, 0.9, tabular; 2rem on phones): the scorecard runs column.
- **Numeral Label** (Big Shoulders 800, 1.125rem, 0.04em): scorecard head, case section heads, back-list labels.

### Named Rules
**The Jersey Number Rule.** A number that is a result (a percentage, a count, a run) is set in Big Shoulders Display at 800 to 900 with tabular figures. Prose never uses the numeral face, and numerals never sit in Bricolage when they are the point.

## Layout

A centred wrap of `min(1240px, 100% - 2 × gutter)`, with the gutter stepping 64px, 32px (at 1000px) and 20px (at 640px). Sections breathe on a vertical pad of 92px, 80px and 60px at the same steps. The fixed nav is 68px tall (58px on phones).

The hero splits into two equal columns with a 48px gap: copy on the left (max 560px), the card table on the right, a stage up to 660px tall with the player card (up to 400px wide) over four fanned project cards. Below 900px it stacks.

The deck is a 4-column grid (40px rows, 28px columns), stepping to 3 at 1100px and 2 at 900px; on phones it becomes a horizontal snap-scroll row of cards at 78% width. Cards rest at small alternating rotations (-1.5deg, 1deg, -0.5deg, 1.5deg). The scorecard is a 5-column table row (170px, 96px, 1.2fr, 1fr, 2fr), collapsing to 3 and then to a runs-left, details-right pair on phones. The intro pairs the film and text at 1.25fr to 1fr.

Breakpoints: 1100px, 1000px, 900px, 640px.

## Elevation & Depth

The table is flat; objects on it are lifted by a hard ink edge, like a printed card with a thick black keyline sitting on paper. Depth is structural, not ambient: shadows are solid ink offsets straight down, with zero blur.

**Shadow Vocabulary**
- **Button edge** (`0 3px 0 #111111`; hover `0 5px 0`, active `0 0 0`; `0 2px 0` on the nav button): the press-down edge of every button.
- **Sticker edge** (`0 3px 0 #111111`): the kit-bag stickers.
- **Card lift** (`0 22px 40px -20px rgba(17,17,17,0.45), 0 3px 0 #111111`): trading card faces, a soft table shadow paired with the ink edge.
- **Fan card lift** (`0 14px 30px -14px rgba(17,17,17,0.35)`): the background cards fanned behind the player card.
- **Scorecard edge** (`0 4px 0 #111111`), **film edge** (`0 6px 0 #111111`), **case edge** (`0 8px 0 #111111`): larger slabs get a deeper ink edge.

### Named Rules
**The Ink Edge Rule.** Anything framed in ink and sitting on the table casts a hard ink offset straight down, deeper for bigger objects (2px nav button to 8px case dialog). Pressing an object removes its edge. Soft shadow appears only paired with or beneath cards, as the table shadow of a physical card.

## Shapes

Rounded, chunky, printed. Every object on the table carries a solid ink border: 3px on card faces, the scorecard, the film and the case dialog; 2.5px on fan cards and art windows; 2px on buttons, chips, stat tiles, stickers and extras. Radii nest inward: card faces at 20px, art windows at 12px, stat tiles at 10px, number chips at 7px. Buttons are 14px (16px big), the case and film slabs 22px, chips and stickers fully round. Card backs carry a 2px dashed inner keyline in the set colour, inset 9px. Small playful rotations (-3deg on the player card, -1deg on the film, -2deg and 1.5deg on stickers) are part of the form language.

## Components

### Buttons
Chunky, pressable, printed. 52px tall, 24px side padding, 14px radius, 2px ink border, 700 weight 1rem, with the button edge shadow. **Go** fills Work Orange with white text and deepens to Work Orange Deep on hover; **Plain** is white with ink text. Hover lifts 2px and deepens the edge to 5px; active drops 3px and removes the edge. **Big** (close) is 64px tall, 40px padding, 16px radius, 1.25rem. Focus is a 3px Story Blue ring offset 3px.

### Set Chips
Pill filters for the deck: 2px ink border, white, 600 at 0.9375rem, 8px 16px. Hover fills Hover Wash; the active chip inverts to ink with white text; active press scales to 0.96.

### Trading Card (Signature Component)
A 5:7 card with a front and a back in a 1200px perspective. The front face is the set colour, 3px ink border, 20px radius, 12px padding, column with 10px gaps: a top bar (card name in white, or ink on research), an art window (2.5px ink border, 12px radius, set tint or white for charts), and a grid of white stat tiles. The back is Card Back Cream with a dashed set-colour keyline, a title, prose in Ink Soft, a ruled list with Numeral Label keys in the set's deep colour, and a "go" button to the case. A round 40px white flip button (2px ink border) sits top right and turns -90deg on hover. Flipping rotates the inner 180deg over 700ms ease-out. On fine pointers the card tilts toward the pointer (up to 7deg on Y, 6deg on X) and a soft-light radial foil sheen follows the pointer. Stats count up from zero over 1100ms (quartic ease-out) when the card enters view.

### Stat Tile
White, 2px ink border, 10px radius, 6px 9px 7px padding: a Stat Numeral over a 0.75rem caption in Ink Soft. In the deck, tiles run one per row with numeral and caption on a baseline.

### Scorecard
A 3px ink-bordered, 20px-radius slab with the scorecard edge. An ink head row in Numeral Label (white), then rows ruled by 2px Line: years (Big Shoulders 800, 1.25rem), runs (Runs Numeral, cycling orange, blue, sun deep), role (700, with an orange "now" pill), team and best shot in Ink Soft. Runs are real outcomes from the content, blank where a role has none.

### Stickers
Kit-bag tool badges: white pills, 2px ink border, sticker edge, 600 at 0.9375rem, a 22px brand icon, resting at alternating small rotations; hover springs them up 4px and tilts -3deg.

### Case Dialog
A modal sheet (max 900px) with 3px ink border, 22px radius and the 8px case edge, opened with a spring rise-and-settle. A sticky bar in the set colour holds the meta line and a round 42px white close button. Inside: a Headline, summary, outcome tiles (Big Shoulders 900 at 2.25rem), a snap-scrolling gallery of ink-framed pictures, and a 170px label column of Numeral Label heads. On phones it becomes a bottom sheet with top corners rounded and no edge shadow.

### Navigation
A fixed white bar, 68px, with a hairline that appears on scroll. The brand mark is a tiny rotated orange card with an ink border and a blue card peeking behind. Links are 500 weight with a Hover Wash fill; a compact Go button (42px) sits at the right. On phones the links hide and a full-width Go button bar slides up from the bottom.

## Do's and Don'ts

### Do:
- **Do** frame every object on the table in solid ink (#111111): 3px for cards and slabs, 2px for buttons, chips, tiles and stickers.
- **Do** give pressable and framed objects a hard ink offset shadow straight down with zero blur, and remove it on press.
- **Do** colour a card, its back labels, dashed keyline and case bar by its set: Work Orange (#c94a18), Story Blue (#3d69b0), Research Sun (#f2b84b).
- **Do** set every result number in Big Shoulders Display at 800 to 900 with tabular figures.
- **Do** use the spring curve `cubic-bezier(0.34, 1.45, 0.64, 1)` for things arriving on the table (deal, drop, case open, sticker hover) and `cubic-bezier(0.23, 1, 0.32, 1)` for state changes (flip, button lift, reveals).
- **Do** keep the page ground white (#ffffff) and let colour live on the cards.
- **Do** honour reduced motion: no deal, drop, flip transition, tilt or count-up.

### Don't:
- **Don't** put white text on Research Sun (#f2b84b); use ink.
- **Don't** frame a card in a colour that is not its set's, or give a set colour a new off-card job beyond those named in The Set Colour Rule.
- **Don't** use blurred, ambient shadows alone on buttons, chips, stickers or slabs; soft shadow belongs only under cards.
- **Don't** set prose or labels in Big Shoulders Display, or stat numbers in Bricolage Grotesque.
- **Don't** print a number on a card that is not traceable to content.js.
- **Don't** tint or texture the table; no gradients or patterns behind the cards.
