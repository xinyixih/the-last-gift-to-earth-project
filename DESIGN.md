# The Last Gift to Earth: Design System ("Held")

Design reference for the website. The live preview of this style is `style-guide-v3.html`. The previous "Field guide" style (Fraunces, olive, botanical prints) is on the `main` branch in git.

**The feeling:** at the end of life, wrapped in a blanket, lying in a wicker basket, set down in the forest. Every page should feel held: soft, warm, close, and calm. Never clinical, never dark, never cartoonish.

**How the pages express it**
1. **Look up through the trees.** The home page opens on a full-width canopy photo, seen from below. Inner pages open on a shorter photo band.
2. **The blanket tucks in.** A cream panel with a faint wool texture overlaps the bottom of the photo with a rounded top edge (`.tuck`).
3. **Layers fold over each other.** Where the background color changes, the next section overlaps the one before it with a rounded top edge and a soft shadow, like blankets laid on top of each other (`--fold`).
4. **The forest floor.** The "problem" content sits on the forest-floor photo with a dark warm overlay (`.floor`). Each closing invitation sits on the same photo (`.cta-band`).
5. **Gentle words.** Headings and lead text use a light serif, like a letter. Small labels are plain sentence case in wicker brown, never ALL CAPS.

---

## 1. Color palette

| Token | Hex | Name | Use |
|---|---|---|---|
| `--color-bg` | `#F7F0E4` | Blanket | Page background |
| `--color-surface` | `#FBF7F0` | Linen | Cards, header, dropdowns |
| `--color-tint` | `#EFE4D2` | Wool | Alternate sections, soft fills |
| `--color-ink` | `#3A3027` | Bark | Headings |
| `--color-text` | `#54493E` | Soil | Body text |
| `--color-muted` | `#776A5C` | Dust | Captions, small text |
| `--color-heading` | `#3E5634` | Leaf | Primary buttons, active nav, UI accents |
| `--color-leaf` | `#4F6B3F` | Fern | Links |
| `--color-wicker` | `#8C6434` | Wicker | Small labels (eyebrows, kickers), numbers |
| `--color-sun` | `#D3A464` | Sunlight | Icons and quote lines on dark photos, hover borders, progress bar |
| `--color-sage` | `#E3D5BF` | Line | Borders and dividers |
| `--color-blossom` / `--color-lavender` | `#E3BFB2` / `#B9AECB` | Accents | Tags and folder tabs only |

Footer: `#2F2A22` with cream text. Dark photo overlays: `rgba(34,30,22,.55–.88)`.

**Rules**
- Leaf green is the only strong color. Use it for things people click.
- Sunlight is for dark backgrounds only. It is not dark enough for text on cream.
- The cost chart keeps its own validated colors: greener `#4F6B3F`, traditional `#8E6FB0`.

---

## 2. Typography

| Role | Font | Size | Weight |
|---|---|---|---|
| H1 | Newsreader | clamp(2.5rem, 5vw, 3.9rem) | 300 |
| H2 | Newsreader | clamp(1.9rem, 3.2vw, 2.55rem) | 400 |
| H3 | Newsreader | 1.3rem | 400 |
| Lead text | Newsreader | 1.3rem | 300 |
| Quotes, reflection question | Newsreader italic | 1.2–2.5rem | 300–400 |
| Body | Source Sans 3 | 17px, line-height 1.7 | 400 |
| Labels (eyebrow, kicker) | Source Sans 3 | 0.94rem, sentence case, wicker | 500 |
| Buttons, nav | Source Sans 3 | 1rem | 500 |

Keep body text columns under about 75 characters.

---

## 3. Shape and space

- Card radius `--radius: 20px`; large panels 26–32px; photos 28px.
- Fold radius `--fold: 48px` (28px on phones).
- Section padding 104px (72px on phones).
- Buttons are pills with a 1px border. No lift on hover.
- Shadows are warm and soft: `rgba(60,40,20,.06–.14)`.

---

## 4. Images

All in `images/moodboard/web/` (AI-generated; originals are in `images/moodboard/`).

| File | Where |
|---|---|
| `canopy.jpg` | Home hero |
| `blanket.jpg` | Wool texture under the tucked panels and the Plan ahead section |
| `wicker-forest.jpg` | Home: "What is green burial?" |
| `forest-floor.jpg` | Learn hero, "problem" bands, closing invitations |
| `wicker-weave.jpg` | Host hero |
| `hands.jpg` | About hero |

Because these images are AI-generated, don't caption them as real places or people.

---

## 5. Components

- **Header:** solid linen bar, always visible. Learn and Host a session open dropdowns with an audience note. "Get the toolkit ↗" button on the right.
- **Path cards** (home): text only. Audience label, title, one line, and a round arrow button.
- **Truths** (`.truth`): thin line icon in sunlight plus a short title and sentence, on the forest floor.
- **Reflection chips** (home): pick an answer, get a gentle suggestion with a link to the matching option on Learn.
- **Conversation notes** (Learn, Plan ahead): slightly tilted paper notes on a wool background, with a Copy button.
- **Folder tabs, cost chart, agenda, FAQ:** same structure as before, in the new palette.

---

## 6. Motion

- The only ambient motion is on the home hero: the canopy slowly breathes and dappled light drifts.
- Sections fade in gently (opacity only).
- Everything stops when the visitor has "reduce motion" turned on.
