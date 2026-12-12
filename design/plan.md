# Portfolio rebuild — design plan

## Brief
- **Subject:** Mahesh Chandra Kotapati, who works in founders' offices and turns manual, messy operations into systems that run themselves (automation, BI, analytics).
- **Audience:** founders, hiring managers for operations / BI / founder's-office roles, recruiters.
- **Primary job:** within ten seconds, show *what changes when he arrives*, prove it with numbers, then make it easy to email him or grab the résumé.
- **Fixed by the client:** cream `#F3EEE3`, ink `#111111`, burnt orange `#D9541E` (orange only for things you click).

## Tokens
| Name | Hex | Role |
|---|---|---|
| Cream | `#F3EEE3` | page |
| Ink | `#111111` | text, dark bands, the "after" system |
| Burnt orange | `#D9541E` | buttons, links, focus, the slider handle |
| Kraft | `#E2D6BF` | the "before" desk: paper, sheets, manual work |
| Graphite | `#5F594F` | secondary text (7:1 on cream) |
| Rust | `#B4461B` | orange text at small sizes (AA on cream) |

**Type:** one family, Archivo (variable width 62–125). Display: width 62–68, weight 800–900, tight; it reads like warehouse signage and dispatch boards — the operations world he comes from. Body: width 100, 400, 17px / 1.6. Figures: tabular. No monospace, no all-caps labels, no italic accent words.

**Layout:** left-aligned, 12-column grid, 1240px max. Dark ink bands for evidence, cream for reading.

```
┌ nav: name ··························· Work  About  Experience  Contact  [Résumé] ┐
│ SYSTEMS TO SOLVE REAL BUSINESS PROBLEMS.        (condensed, ~11vw)              │
│ one-sentence promise              [Email me] [See the work]                      │
├──────────────── stage (drag) ─────────────────────────────────────────────────────┤
│  BEFORE: kraft desk, four sheets      ║ ◀▶ ║   AFTER: ink, live pipeline         │
│  "copy · paste · repeat"              ║    ║   sources → automation → BI → daily │
└────────────────────────────────────────────────────────────────────────────────────┘
┌ ink band: "What changed when I got there" — index bars, 100 = before ─────────────┐
│ Manual reporting, KCP        ████████████████████ → ████  −80%                    │
│ Fulfilment efficiency, SLU   ████████████████████ → ████████████████████████ +22% │
└────────────────────────────────────────────────────────────────────────────────────┘
┌ Work: case-file browser ─────────────────────────────────────────────────────────┐
│ list of 8 (title, org, year)  │  open case: summary, outcomes, real diagram/chart │
│                               │  "Read the full case" expands problem → lessons   │
└────────────────────────────────────────────────────────────────────────────────────┘
  About + what I'm brought in for · Experience timeline (a real sequence: numbered) · Research & writing
┌ ink band: Have a problem worth solving?  email (copy)  LinkedIn  Résumé ───────────┐
```

## Principles
1. **One memorable thing:** the before/after stage. Everything else is quiet.
2. **Show, then claim.** Every number sits next to the work that produced it.
3. **Real artefacts over stock photos.** Diagrams of his actual pipelines and his own charts; no generic skyscrapers or circuit boards.
4. **One motion moment:** the stage sweeps from before to after once on load. Everything else moves only when you act.
5. **Orange means "you can press this."**

## Review against generic defaults (what changed)
- Cream + high-contrast serif + clay accent is the most common generated look. The palette is the client's call, so the escape is **type**: dropped the serif display for a condensed industrial grotesk that belongs to logistics and ops.
- Dropped the old site's monospace all-caps labels, "FIG. 01", "(02)" counters, middle-dot meta strings and italic accent words.
- Replaced the "big number + small label" stat strip with **index bars** (before = 100), which say what changed rather than just showing a figure.
- Replaced eight one-off "visual identities" with one consistent case-file browser, so projects are comparable.
- Numbers appear only on the experience timeline, which is a real sequence.
- Removed stock photography.
