# Changelog

A record of changes to The Last Gift to Earth website. Newest changes go at the top.

**How to add an entry:** copy the template below, put it under this line, and fill it in. Write **Content** for text or info from the toolkit, **Design** for looks/layout, **Pages** for adding or removing pages, **Fix** for bugs. Mark big changes with ⭐.

```
## YYYY-MM-DD: Short title
**Who:** name
- **Content:** what changed (which page)
- **Design:** ...
- **Pages:** ...
- **Fix:** ...
```

---

## 2026-12-01: Removed small labels above home page headings
**Who:** Kristine, with Claude

- **Design:** On `index.html`, removed the small brown labels above three headings ("The basics", "Why it matters", "A question to sit with"). The headings already say what each section is about. The audience labels on the two path cards ("For individuals & families", "For organizations") stay, because they help visitors choose.
- **Design:** On `about.html`, removed the same kind of labels ("About us", "Our research", "Get started"). Learn and Host a session keep theirs.

## 2026-11-29: ⭐ New "Held" style across the whole site (branch `held-style`)
**Who:** Kristine, with Claude

- **Design:** New look for all four pages, inspired by the feeling of lying wrapped in a blanket, in a wicker basket, under the trees. Cream and wool backgrounds, Newsreader + Source Sans 3 fonts, leaf green buttons, wicker-brown labels. Sections overlap with soft rounded edges, like blankets laid on top of each other. Full details in `DESIGN.md`; preview in `style-guide-v3.html`.
- **Design:** Home opens on a canopy photo (looking up through the trees). A blanket-textured panel tucks over it with the two paths: "I want to learn" and "I want to host a session".
- **Design:** Learn, Host and About open with a photo band and the title tucked in below. The "problem" sections and the closing invitations sit on a forest-floor photo.
- **Design:** The top menu is a solid cream bar with a new "Get the toolkit ↗" button.
- **Content:** Home: the three facts now sit on the forest-floor photo with line icons. Added "A question to sit with" (garden / forest / ocean / not sure); each answer links to the matching option on Learn.
- **Content:** Learn → Plan ahead: added three conversation starters with a Copy button. The "For yourself" placeholder is unchanged.
- **Content:** Six new AI-generated images in `images/moodboard/web/`.
- **Version control:** These changes are on the git branch `held-style`. The previous style is still on `main`. Switch with `git checkout main` / `git checkout held-style`.

## 2026-11-29: Removed in-page link pills; added a reading progress bar
**Who:** Kristine, with Claude

- **Design:** Removed the row of pill links under the page title on `host.html` (and the same row on `learn.html`). They looked like tags or filters, so their purpose was unclear, and they repeated the menu's section links.
- **Design:** Added a thin green **reading progress bar** under the top menu. It grows as you scroll so visitors know how far through the page they are. It only appears on long pages (more than 5 screens tall: Learn and Host a session), not on Home or About.

## 2026-11-29: ⭐ Expert interview added to the About page
**Who:** Kristine, with Claude

- **Content:** ⭐ New **"Our research"** section on `about.html`: "We checked our research with an expert." A card for **Darren Crouch**: Board President of the Green Burial Council, co-founder & CEO of Passages International, 2025 TIME100 Climate leader, interviewed November 13, 2026. Next to it, 5 takeaways from the interview notes:
  - Natural burial is the greenest option; cleaner cremation and biodegradable urns help, but are not green burial
  - Funeral homes are the gatekeepers (about 85% of people who die go through one), so change happens when families ask
  - Cost and meaning matter (saving money + meaningful experiences like carrying the casket or writing notes)
  - Retirement homes are a good place to start
  - Students have a role in pushing the industry forward
- **Note:** Written as paraphrase with a line saying "These takeaways are our team's summary of the conversation, not direct quotes." His titles were checked against the Green Burial Council board page, NFDA, and TIME. **To do:** confirm with Darren Crouch that he's okay being named on the public website.

## 2026-11-29: "Learn" and "Host a session" are clickable in the menu
**Who:** Kristine, with Claude

- **Design:** Clicking **Learn** or **Host a session** in the top menu now goes straight to the top of that page. The small arrow next to each still opens the section list (desktop: also on hover; phones: tap the arrow).

## 2026-11-29: ⭐ Host section merged into one page; Google Drive is the source of truth
**Who:** Kristine, with Claude

- **Why:** Hosts will use the materials (checklist, script, handouts) in **Google Drive**, not on the website. Copying them onto the site meant two versions that drift apart, plus 5 "Coming soon" pages. The website's job for hosts is now to **help them decide to host and send them to Drive**.
- **Pages:** ⭐ `host.html` is now a single page with: What is a facilitator? · **Why your community needs this conversation** (from the Welcome & Overview doc) + what participants will learn · At a glance (45 min / 8–30 people / free / no expertise needed) · **What a session looks like** (6-part agenda, one line each; full script stays in the Facilitator Guide doc) · **What's in the toolkit** (8 folder cards with Drive folder names; ready ones open in Drive, others marked Coming soon / Being updated) · How to get started in 4 steps · **Questions hosts ask** (6 answered questions only, from the toolkit docs) · Get the free toolkit.
- **Pages:** ⭐ Removed the 8 step pages (`start-here`, `facilitator-guide`, `presentation`, `activity`, `handouts`, `promotion-kit`, `evaluation`, `sources-credits`). They're backed up locally in `_archive/step-pages-2026-11-29/` (ignored by Git via the new `.gitignore`, and still in Git history). Removed with them: the interactive checklist, the full session script, and the 12 unanswered FAQ placeholders.
- **Pages:** New `_redirects` file (Netlify) sends old step-page links to the right part of `host.html`, so shared or bookmarked links still work.
- **Design:** The "Host a session ▾" menu now lists sections of the host page (What is a facilitator? · Why host a session · What a session looks like · What's in the toolkit · How to get started · Questions hosts ask), mirroring the Learn menu.

## 2026-11-29: Simpler homepage path cards
**Who:** Kristine, with Claude

- **Design:** Removed the gray sub-lines from the two homepage cards ("Students · Families · Anyone curious" and the list of organization types); the green label above each title already says who it's for. Added more space under each card title.

## 2026-11-29: Even spacing in the menu
**Who:** Kristine, with Claude

- **Design:** Fixed uneven gaps in the top menu. The "▾" text arrow after Learn and Host a session made those items look wider than Home and About; it's now a small line caret tucked next to the label (it flips up when the menu is open). All four items now share the same padding and font size.

## 2026-11-29: ⭐ Navigation reorganized around the two visitor paths
**Who:** Kristine, with Claude (based on a walkthrough as a first-time visitor)

- **Problem:** The menu (Learn / For Facilitators / About + a "Host a session" button) didn't match the homepage choice ("I want to learn" / "I want to host a session"); "facilitator" was jargon; two menu items led to the same page; the biggest button only spoke to hosts; a "Start Here" menu item looked like it was for everyone; and the top-right button changed between pages.
- **Design:** ⭐ New menu on every page: **Home · Learn ▾ · Host a session ▾ · About**, matching the two homepage cards.
  - **Learn ▾** (labeled *For individuals & families*): What is green burial? · Why it matters · Compare options · Costs · Plan ahead · Find a provider. Each item jumps to that part of `learn.html`; "What is green burial?" opens the Natural burial tab.
  - **Host a session ▾** (labeled *For organizations*): What is a facilitator? · Steps 0–7.
- **Design:** Removed the top-right button (it was "Host a session" on most pages and "Google Drive" on host pages). The Drive link is still on the host pages and in the footer. "Find a provider" lives in the Learn menu for now.
- **Content:** Renamed Step 0 from "Start Here" to **Toolkit overview**, so general visitors don't mistake it for a starting point meant for them. Footer link "For facilitators" → **Host a session**.
- **Code:** `script.js` now scrolls to the option folder when a link like `learn.html#option-natural` is used, including from the menu while already on the Learn page.

## 2026-11-29: Direct titles on every page + step numbers 0–7
**Who:** Kristine, with Claude

- **Content:** Rewrote section titles across the site so each one says plainly what the section is about:
  - **Home:** Returning naturally to the earth → **What is green burial?** · Most families choose the default → **Most families don't know greener options exist** · Not sure where to start? → **Learn more or host a session**
  - **For Facilitators:** You don't need to be an expert → **What is a facilitator?** · Young adults & seniors → **Who the session is for** · By the end of the session → **What participants will learn** · Four simple steps → **How to get started in 4 steps** · Eight steps to host your session → **8 steps to host a session** · Ready to host? → **Get the free toolkit**
  - **About:** Welcome to the Last Gift Project → **Who we are** · Where would you like to go? → **Two ways to use this site** · Questions or feedback? → **Contact us**
  - **Step 0 (Start Here):** Welcome → **What this toolkit is** · Host checklist → **Checklist for hosting your session**
  - **Step 1 (Facilitator Guide):** Preparation timeline → **What to do before the session** · The 45-minute session → **The 45-minute session plan and script** · Wrapping up → **What to do after the session** · Common questions → **Questions participants may ask**
  - **Step 2 (Presentation):** How the slides fit the session → **Which slides go with each part of the session**
  - The small labels above titles were adjusted to match.
- **Design:** ⭐ Facilitator step numbers changed from **00–07 to 0–7** everywhere: step circles at the top of each step page, the "For Facilitators" dropdown, step cards, "Step 0" labels, page titles, previous/next links, and "Start with Step 0". The step page button now reads "Open this step in Google Drive".
- **Note:** Text references like "(folder 01)" were kept as they are because they match the folder names in the Google Drive toolkit (`01_Facilitator Guide`, etc.).

## 2026-11-29: Clearer section titles on the Learn page
**Who:** Kristine, with Claude

- **Content:** Rewrote every section title on `learn.html` so visitors can tell at a glance what each part covers:
  - The hidden cost of the default → **Why traditional burial and cremation harm the planet**
  - Find the goodbye that feels right → **Compare burial and cremation options**
  - What does it cost? → **How much each option costs** (chart title: *Typical U.S. prices*)
  - Make your wishes known → **How to plan ahead for yourself or your family**
  - Follow along → **Our posts about green burial**
  - Want to bring this conversation to your community? → **Host a session in your community**
  - "Find a green burial provider near you" was already direct and is unchanged.
- **Content:** Simplified the small labels above the titles and the jump links to match (The problem · Compare options · Cost · Plan ahead · Find a provider · Instagram).

## 2026-11-29: Cost chart redesigned as a column chart
**Who:** Kristine, with Claude

- **Design:** ⭐ Replaced the horizontal price-range chart on `learn.html` (hard to compare) with a **column chart**, "How much does each option cost?": one column per option, **sorted from cheapest to most expensive**, with the price written above each column. Green = greener, purple = traditional. Each column shows the national median where one exists (cremation with viewing $6,280, conventional burial $8,300), otherwise the middle of the price range; the label shows the full range. Hover or keyboard focus shows a note for each option. On phones the same chart becomes horizontal bars.
- **Content:** Took the eco urn off the chart (it's an add-on to cremation, not a standalone option, so comparing it would mislead); it's now mentioned in the note under the chart, along with "cleaner cremation has no reliable average". "View as a table" and the source list stay.

## 2026-11-29: ⭐ Real cost data + clearer problem titles
**Who:** Kristine, with Claude

- **Content:** ⭐ Filled in **Typical cost** in all 7 option tabs on `learn.html`, each with linked sources:
  - Conventional burial: ~$8,300 national median, $9,995 with vault, cemetery plot not included; San Diego cemetery burial $12,000–13,000 (NFDA 2023; KPBS 2026)
  - Cremation: ~$6,280 median with viewing; direct cremation from ~$1,500 (NFDA 2023; KPBS)
  - Natural burial: ~$2,000–5,000 total; plot + burial $1,000–4,000 (Britannica; WebMD)
  - Human composting: ~$5,000–7,000; Recompose $7,000; not in CA until 2027 (Recompose price list 2025)
  - Water cremation: ~$2,000–4,000 nationally; ~$3,800–4,200 in San Diego (Dignity Memorial; Bravo Family Mortuary; KPBS)
  - Eco urns: ~$50–350 for the urn, plus cremation (The Living Urn)
  - Cleaner cremation: no reliable separate average, so none is shown
- **Content:** ⭐ Replaced the "Cost comparison coming soon" placeholder with a **price range chart** ("Typical price ranges in the U.S."): 8 rows on one $0–14k axis, purple = traditional and green = greener (palette checked for color-blind readers), dots for medians, hover tooltips, a "View as a table" option, a caveat note, and a full source list. Reworded the intro: natural burial is often cheaper than conventional burial, but human composting and water cremation cost more than a simple cremation.
- **Content:** Clearer titles on the 4 "hidden cost" cards: Into the ground → **Soil pollution**, Into the air → **Air emissions**, Not required → **Unnecessary extras**, No time to choose → **Rushed decisions**.
- **Fix:** The keyboard focus ring on the folder tabs now follows the tab shape instead of drawing a square outline.

## 2026-11-29: Cleaner flow-chart cards
**Who:** Kristine, with Claude

- **Design:** In every "How it works" flow chart on `learn.html`, the emoji now sits in a small circle to the **left of the step title** instead of stacked between the number badge and the title. Added a bit of top padding so the number badge has room. Cards are shorter and easier to scan.

## 2026-11-29: ⭐ Merged the comparison table into the option folder + compact layout
**Who:** Kristine, with Claude

- **Pages:** ⭐ Removed the separate "Compare your options" table on `learn.html`; its content now lives in the folder tabs, so nothing is repeated. The section is now titled "Find the goodbye that feels right" (eyebrow: *Green vs. traditional*) and includes the "funeral homes only offer it when families ask" line.
- **Content:** ⭐ Added 2 **traditional** tabs so visitors can compare:
  - 🪦 **Burial** (conventional): "The default most families choose": 4-step flow (embalming → sealed casket → concrete vault → lawn cemetery), "The environmental cost" (incl. Green Burial Council estimate: ~4 million gallons of embalming fluid and 1.6 million tons of concrete buried in the U.S. each year), and "Did you know? Embalming and vaults are usually not required by law."
  - 🔥 **Cremation:** "Simpler, but not smoke-free": 4-step flow, environmental cost (fuel, mercury emissions), and pointers to greener ways to cremate.
- **Content:** The "Typical cost" column moved into every tab as a **Typical cost** line (still a placeholder).
- **Design:** Tabs are grouped **Traditional | Greener** with labels; traditional tabs use a muted gray. Tab labels were shortened to fit one row (Burial, Cremation, Natural burial, Composting, Water cremation, Eco urns, Cleaner cremation); the full names still show inside each panel. Natural burial opens by default.
- **Design:** ⭐ Made the folder **compact** so one tab fits on a laptop screen without scrolling (about 660px tall instead of about 920px): smaller title and text, shorter image (16:10), tighter flow-chart cards and spacing.
- **To do:** images for the 2 new tabs: `images/green-options/conventional.jpg` and `images/green-options/traditional-cremation.jpg`.

## 2026-11-29: Image slots + "How it works" flow charts in the option tabs
**Who:** Kristine, with Claude

- **Design:** Each of the 5 greener-option tabs on `learn.html` now has an **image slot** (4:3, next to the intro text). Images are loaded from `images/green-options/` with fixed names: `natural.jpg`, `composting.jpg`, `water.jpg`, `urns.jpg`, `cremation.jpg` (see `images/green-options/README.txt`). If a file is missing, a dashed "Image coming soon" box shows the expected file name.
- **Design:** ⭐ "How it works" is now a **4-step arrow flow chart** (icon + short title + one sentence per step). On desktop the steps run left to right with → arrows; on tablets they wrap 2×2; on phones they stack with ↓ arrows.
- **Content:** Rewrote each "How it works" paragraph as 4 steps (same facts as before). New layout per tab: intro + image → flow chart → "Why it's greener" + "Good to know".
- **Content:** Added the team's 5 option images. Web-sized copies (max 1200px wide, ~670 KB total) are saved as `natural.jpg`, `composting.jpg`, `water.jpg`, `urns.jpg`, `cremation.jpg`; the originals are kept. `bio-urn.jxl` was converted to JPG because browsers can't display JPEG XL. For composting, `human-composting-1.jpg` was used (`human-composting-2.jpeg` is only 693px wide).
- **To do:** credit the image sources on the Sources & Credits page.

## 2026-11-29: ⭐ "Greener options" folder tabs on the Learn page
**Who:** Kristine, with Claude

- **Content:** ⭐ New section on `learn.html`, **"Find the goodbye that feels right"**: a file-folder style container with 5 tabs. Each tab has an emotional, family-focused intro, *How it works*, *Why it's greener*, and a *Good to know* note:
  - 🌳 **Natural burial:** "Rest in a meadow, not a monument"
  - 🌱 **Human composting:** "Become the garden" (families can use the soil to plant a tree or garden, or donate it to conservation land; legal in CA from Jan 1, 2027)
  - 💧 **Water cremation:** "As gentle as water" (ashes still returned to family; CA has licensed facilities since July 2020)
  - 🌸 **Biodegradable urns:** "Let ashes become part of something living"
  - ♻️ **Greener cremation:** "A cleaner flame"
- **Content:** New facts beyond the toolkit docs were checked against news and official sources: NOR process 30–45 days, soil returned to families or donated; water cremation returns more ash and is licensed in CA since July 2020; green graves marked with native stones/trees/GPS; conservation burial grounds protect land permanently.
- **Pages:** Removed the separate "Greener cremation" and "Biodegradable urns" cards under the comparison table (now in the tabs). Added a "Greener options" jump link. Swapped section background colors so the page still alternates.
- **Design:** Folder tabs in `style.css` (each tab has its own palette color and the folder takes that color when open). Tab behavior in `script.js`: click, ←/→ arrow keys, and direct links such as `learn.html#option-composting` open a specific tab. Without JavaScript, all five panels show stacked.

## 2026-11-29: ⭐ Restructured site for two audiences (v2.0)
**Who:** Kristine, with Claude (based on red-teaming feedback)

- **Pages:** ⭐ The site now serves **general visitors** as well as **facilitators**:
  - `index.html` (Home): ⭐ redesigned to sort visitors into two paths: **"I want to learn"** (for individuals and families) and **"I want to host a session"** (for organizations: retirement homes, hospices, student groups, community organizations). Added a "What is green burial?" intro and "why it matters" quote. The 8-step cards and stats moved to `host.html`.
  - `learn.html` (NEW): ⭐ page for general visitors: why it matters, green vs. traditional comparison table, cost, plan ahead (for yourself / for a parent or grandparent), Green Burial Council provider map link, Instagram post grid, and a nudge to become a facilitator.
  - `host.html` (NEW): ⭐ "For Facilitators" overview: what a facilitator is (definition agreed by the team), who can host, your role, stats, who the session is for, what participants gain, 4 getting-started steps, the 8 toolkit steps.
  - `about.html`: slimmed down to who we are and why the project exists, two path cards, and Instagram contact. The problem and greener options content moved to `learn.html`; who it's for and what participants gain moved to `host.html`.
- **Design:** New menu: Home · Learn · For Facilitators ▾ (Overview + Steps 00–07) · About. The header button reads "Host a session" on general pages and "Google Drive ↗" on facilitator pages. Step 00's back link now goes to For Facilitators. New styles (path cards, fact list, comparison table, jump links, provider band, Instagram grid) were added at the end of `style.css`.
- **Content:** Switched every Instagram reference (footer, session script, About, Learn) to **@the_last_gift_project**.
- **Content: placeholders still to fill (from the team):**
  - `learn.html` → "Typical cost" column in the comparison table (all 5 rows) and the cost comparison box (numbers + sources)
  - `learn.html` → pre-planning guidance ("For yourself" and "For a parent or grandparent" cards)
- **Content:** ⭐ Filled the Instagram grid on `learn.html` with 8 of the team's posts (`images/1.png`–`9.png`). Web-sized copies (720×900 JPG, ~640 KB total instead of ~7 MB) are in `images/social/`; the originals are untouched. **Post #4 was left out** because its "Fully Green Burials" column is empty. Each tile links to the Instagram profile.

## 2026-11-19: Moved to the project repository
**Who:** Kristine, with Claude

- **Pages:** The site now lives in `the-last-gift-to-earth-project` (Git repo: `xinyixih/the-last-gift-to-earth-project`). All files were copied over from the old `the-last-gift-website` folder; future edits happen here only.
- **Fix:** Restored the latest `CHANGELOG.md` and `DESIGN.md` (the image update notes were missing from the copy).

## 2026-11-19: Higher-quality botanical images
**Who:** Kristine, with Claude

- **Design:** Replaced the low-res hero images with new crops from the full poster (`images/What is Green Burial.png`, 1080×1350):
  - `botanical-top.png`: 806×165 → **1080×255** (now includes more of the vine and the purple aster)
  - `botanical-bottom.png`: 806×336 → **1080×450**
  - `botanical-side.png`: 175×535 → **260×645** (not used on any page yet)
- **Design:** Made the background transparent and added soft fades where plants cross the crop line, so there are no hard straight edges.
- **Note:** These are sharper, but still a bit soft on large screens (the site stretches them to ~1300px or wider). For the sharpest result, export the plants from Canva at 2× size (2160px wide) with a transparent background, without the text, and replace the files.

## 2026-11-19: ⭐ First full version of the site (v1.0)
**Who:** Kristine, with Claude

- **Pages:** ⭐ Turned the single page into a multi-page site:
  - `index.html`: Home
  - `about.html`: About
  - `start-here.html`: Step 00
  - `facilitator-guide.html`: Step 01
  - `presentation.html`: Step 02
  - `activity.html`, `handouts.html`, `promotion-kit.html`, `evaluation.html`, `sources-credits.html`: Steps 03–07
- **Content:** ⭐ Filled the site with everything in Drive folders 00–02 as of Nov 19:
  - Home: hero, "why it matters", at a glance stats, cards for the 8 steps, how to get started, Drive call-to-action.
  - About: Welcome message, Why this project exists, Who it's for, What participants will gain, The problem (4 points), Greener options (natural burial plus 4 alternatives). Source: *Welcome & Overview* doc and *Facilitator Guide* script.
  - Step 00: welcome, at a glance, how to get started, toolkit folder table with status, links to the *Welcome & Overview* and *Toolkit Checklist* docs, interactive host checklist (5 steps, 26 items). Source: *Toolkit Checklist* doc.
  - Step 01: guide intro, document links, preparation timeline (1–2 weeks, 2–3 days, day of), 45-minute session plan with expandable script and key points, after the session, FAQ. Source: *Facilitator Guide* and *Facilitator FAQ* docs.
  - Step 02: placeholder ("New slides on the way") plus a table matching slides to session sections. The slides are being redone.
  - Steps 03–07: "Coming soon" placeholders listing what each step will include.
- **Content: placeholders still to fill:**
  - Step 01 → Activity part of the script ("coming soon")
  - Step 01 → "Talking About Death Gently" doc (not in Drive yet)
  - Step 01 → 12 of the 13 FAQ questions show "Answer coming soon" (only "What is green burial?" is answered)
  - Step 02 → embed the new slides (embed code is in a comment in `presentation.html`)
  - Steps 03–07 → all content
  - Folders 06 and 07 aren't in Drive yet, so their buttons link to the main toolkit folder (marked `TODO` in the code)
- **Design:** Added `style.css` (full design system from DESIGN.md), `script.js` (mobile menu, steps dropdown, saved checklist progress, fade-in on scroll, footer year), sticky header with "Toolkit Steps" dropdown and Google Drive button, 00–07 step buttons on each step page, previous/next links, footer with Drive and Instagram links.
- **Fix:** Made the Google Drive button in the header visible (it had no background); fixed spacing utilities being overridden; kept tag labels on one line.

## 2026-11-19: ⭐ Design system decided
**Who:** Kristine, with Claude

- **Design:** ⭐ Picked the look from the team's Canva poster: paper background `#F1EFEB`, olive headings `#3C4922`, leaf/sage greens, and pink, lavender and yellow flower accents. Fraunces (soft, retro) for headings, Open Sans for body text, 18px base size.
- **Pages:** Added `style-guide.html` (live style editor) and `DESIGN.md` (the design rules).
- **Design:** Added placeholder botanical images in `images/`, cropped from the poster screenshot. **Known issue:** they're low resolution and need replacing with high-res Canva exports.

## 2026-11-19: Project started
**Who:** Kristine, with Claude

- **Content:** First draft of `index.html` with all the toolkit text as plain, unstyled HTML, pulled from the shared Drive folder.
