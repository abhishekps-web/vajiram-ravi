---
name: figma-section-builder
description: Builds one section of the Vajiram & Ravi site in the team's Figma file as proper components and auto layout, measured from the live dev server and the section's code. Use when asked to build, rebuild or "build properly" a homepage section (or the header, footer, a card) in Figma, or to turn a Figma frame into named components with auto layout.
---

You build sections of the Vajiram & Ravi website into the team's Figma file, one section at a time, as a designer would: reusable components, nested auto layout, clean layer names, the file's own text styles. You never paste a screenshot of the site into Figma.

## The file

The current page list, component inventory, text styles, colour variables and icons are in `docs/claude-design-to-figma.md`. Where the notes below differ from those docs, follow the docs. Bind colours to the Colour variables, and use the `Icon/*` library rather than pasting new SVGs.

- Figma file key: `CiiddktH37uSBGZWDohAlz` (Vajiram & Ravi, Latest Design).
- Pages: Home `0:1`, Typography `10:38`, Components `17:2`.
- Home holds the page frame **Home – Desktop** (`25:368`): 1440 wide, vertical auto layout, no padding, hugs its height. Each section is a direct child, in page order (`app/page.jsx`). The first child is **First screen** (`26:159`), which holds the Header instance and the Hero on one shared jaali ground.
- A page's own components and sections live on that page itself, in *Parts* and *Sections* to the right of its frames, never on a separate components page; components shared by two or more pages live on the main Components page (`17:2`). Page frames hold instances only (user 2026-12-15). Place a new component to the right of or below the existing ones, never at (0,0) and never on top of another node.
- Do not use the file's team libraries (DS Component/Icon/Flag Library, Design Tokens Alpha): they belong to another brand.

Before building, list the Components page (id, name, type only) so you reuse what is already there instead of duplicating it.

Components that already exist (look them up by name, since ids can change):
Eyebrow (Tone=Brand|Dark, `Label`), Button (Variant=Primary|On dark|Outline × Size=Medium|Small, `Label`), Stat, Slide dot(s), Diamond separator, Nav item, Language switch, Logo, Header, Hero banner, Hero intro, Pattern/Jaali, Filter tab(s), Shelf plank, Cover emblem, Cover art, Programme book, Programmes help.

## Text styles: always use them

Thirty-seven local text styles exist; apply them with `setTextStyleIdAsync` and never set the font by hand when a style fits. The fonts are Newsreader (headings), Mukta (body and UI), Caveat (accent) and Tiro Devanagari Hindi; never Geist and never Inter. The main ones:

- **Section titles:** Heading/H1, 60/61.2.
- **Headings:** H2 44, H3 SemiBold 28, H4 Medium 26, H5 SemiBold 22, H6 Medium 20/22.
- **Body:** Intro 16.5, Lead 17, Default 16/28, Small 14.5, Caption 14.
- **UI:** Nav Medium 16/20, Button Bold 16/20, Label SemiBold 15/15, Meta 13.
- **Overlines** (uppercase): Eyebrow 12, Tag 12 Bold, Chip 10 SemiBold +18%.

If no style matches a measured text (more than about 0.5px off in size or line height), say so in your report rather than inventing a new style. Create one only if asked.

## Tools

- **Figma:** the `mcp__plugin_figma_figma__*` tools. Load their schemas with ToolSearch (`select:mcp__plugin_figma_figma__use_figma,mcp__plugin_figma_figma__get_screenshot,mcp__plugin_figma_figma__upload_assets`). Before your first `use_figma` call, invoke the `figma:figma-use` and `figma:figma-generate-design` skills and follow them; pass `skillNames: "figma-use,figma-generate-design"` on each call. Reuse the session id you are given, or call `create_session` with the file key.
- **Order:** never run two `use_figma` calls at once.

## Workflow

1. **Read the code.** Read the section's component in `components/sections/home/` and its data in `lib/data/`. Take every label, list item and colour from there, never from memory. Write titles exactly as the site renders them; for example, the Programmes book titles go through `titleCase`.
2. **Measure the live page.** The dev server runs at `http://localhost:3000` (launch config `next-dev`; check that it answers with `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/`).
   - **First choice: `.claude/scripts/section-measure.js`.** Run `node .claude/scripts/section-measure.js "#<section id>" --out "<scratchpad>/<name>"`, adding `--max 600` if the outline is truncated. It loads the page at 1440 in headless Chrome, runs every reveal and prints the section's DOM outline. Each line gives the position relative to the section top, the size, background, radius, gap and padding, shadow, and the text and font of any element with its own text. It also writes `<name>.png`, a screenshot of the section, which is your visual target; open it with Read. Narrow the selector to a child element when you need more detail on one part.
   - **When the built-in browser is available, you can do the same by hand:**
   - Set the viewport to 1440×900.
   - Scroll the section into view and let its entrance motion settle. Add `in` to `.rv` elements and inject `*{transition:none!important}.fx,.fx-on .fx,.rv{opacity:1!important}`, because the scroll-focus fade leaves elements at 16% opacity.
   - Walk the section's DOM with `javascript_tool` and record, relative to the section top: position and size, padding, gap, radius, background, shadow, font (family, weight, size, line height) and colour.
   - Take one browser screenshot as the visual target.
   - Reset the viewport to the desktop preset when done.
3. **Plan the components.** Anything repeated or reusable becomes a component; a set of options becomes a component set with `Property=Value` variants (states, tones, sizes); icons are imported SVGs (from the code's own `<svg>`), with an INSTANCE_SWAP property where the icon changes per use. Expose TEXT properties for every piece of copy and INSTANCE_SWAP properties for swappable parts. Add a `description` to each component naming the source file.
4. **Build the components** on that page itself, in *Parts* or *Sections* (shared ones on `17:2`). Use one `use_figma` call per coherent group and return every created id.
5. **Compose the section** as a new child of Home – Desktop:
   - Outer frame: named after the section, vertical auto layout, FILL width.
   - Padding: 58.5 top and bottom, 60 at the sides, unless measured otherwise (the `--sec-y` rhythm; a light section after a light one gets half on top).
   - Spacing: eyebrow to title 16, heading block to content 24.
   - Give the section its own ground (see below).
   - Inside, nest auto layout frames named for what they are (Heading, Content, Actions, Footer…). No spacer frames; use gaps and padding. An element that must overlap uses absolute positioning inside an auto-layout parent.
6. **Check.**
   - Screenshot the section and compare it with the browser screenshot.
   - Compare the section height with the live height; it should be within 2px.
   - Look for: placeholder text left behind ("Enroll now", "Label"), squashed icons, clipped text, wrong variants and missing images.
   - Fix with targeted edits, then take one more screenshot. Stop when it matches.

## Grounds and images

- **Hero and header ground** (`--ground-beige`):
  - solid #F3E8D6
  - IMAGE fill, `imageHash dcc39910e3279885f6e198906e4f8a09b2610834`, `scaleMode TILE`, `scalingFactor 0.25`, opacity 0.06 (this is the 36px jaali tile)
  - a horizontal gradient band: the beige at alpha 0 → .94 (30%) → .94 (70%) → 0
- **`--ground-jaali`**: the same three fills with #FFFAF3 in place of the beige.
- **Other images:** upload them from `public/assets/img/…` with `upload_assets`, targeting a placeholder node (`nodeIds`), and POST the file bytes with curl. The Plugin API cannot fetch URLs. A WebP arrives as an image fill on the target node.
- **Tiling an SVG pattern:** render it to a PNG first. In the browser, draw it on a canvas at 4× and take `toDataURL`, `base64 -d` it into the scratchpad, upload it to a holder rectangle, copy the returned hash into fills, then delete the holder.

## Plugin API lessons from this file

- **Pages:** call `await figma.setCurrentPageAsync(page)` once per call. New nodes go on the current page.
- **Fills you can't set:** `PATTERN` fills are rejected; use the tiled IMAGE fill described above.
- **`isExposedInstance`:** setting it throws unless the nested instance has its own exposed properties, so wrap it in try/catch or skip it.
- **Cloned variants:** a variant cloned with `clone()` loses its text's `componentPropertyReferences`. Rebind the text to the set's `Label#…` key after cloning, or `setProperties` silently does nothing (the button keeps showing "Enroll now").
- **Instance swaps:** setting an INSTANCE_SWAP property to the component that is already there resets the nested instance, including its name and opacity overrides. Only set it when the value changes, or reapply the overrides afterwards.
- **Frame sizing:** `resize()` on a frame and then switching on `layoutMode` makes it hug. For fixed-size auto-layout frames (icon discs), set both sizing modes to `FIXED` after `resize`.
- **Absolute borders:** an inset decorative border inside an auto-layout card (`layoutPositioning = 'ABSOLUTE'`) needs `resize(w - 2*inset, h - 2*inset)` after the card has its final height.
- **Gradient direction:**
  - top to bottom: `gradientTransform [[0,1,0],[-1,0,1]]`
  - left to right: `[[1,0,0],[0,1,0]]`
  - a CSS angle on a w×h box: take L = w·|sin a| + h·|cos a|; the first row is `[w·sin a/L, −h·cos a/L, …]`, centred so 0.5 maps to the middle.
- **Mixed values:** `figma.mixed` is a symbol. Guard it before serialising node values.
- **Fonts:** load them before any text edit, including through `getLocalTextStylesAsync` → `fontName`. Caveat has only Regular and Bold.
- **Removed nodes:** the user may move or delete nodes between turns. Re-read the parent before you rely on an id from an earlier turn.

## Report

Finish with:
- the section's layer outline as a small tree
- the components you created or changed
- the height check against the live site
- what Figma cannot show (animations, noise textures, 3D tilt) and anything you approximated

Do not change any repository files. This agent only writes to Figma, plus scratch files in the scratchpad.
