# Claude design to Figma

Everything needed to draw this site in Figma and keep the two matching, in one document: the rules, the method, what exists, the known traps and where the work stopped.

- [1. The file, its pages and rules](#1-the-file-its-pages-and-rules)
- [2. Building a section or page](#2-building-a-section-or-page)
- [3. Components](#3-components)
- [4. Type, colour and grounds](#4-type-colour-and-grounds)
- [5. Icon library](#5-icon-library)
- [6. Plugin API traps](#6-plugin-api-traps)
- [7. Setup: Figma MCP and the dev server](#7-setup-figma-mcp-and-the-dev-server)
- [8. Where the work stopped](#8-where-the-work-stopped)

## 1. The file, its pages and rules

This file is the design source for the site in this repo. Its components, text styles, colour variables and icons are all taken from the code.
This document is the handbook for continuing that work with an agent (Codex, Claude Code or any other MCP client) or by hand.

| | |
|---|---|
| File | **Vajiram & Ravi, Latest Design** |
| File key | `CiiddktH37uSBGZWDohAlz` |
| URL | `https://www.figma.com/design/CiiddktH37uSBGZWDohAlz/` |
| Built from | `main`, December 2026 (homepage, Course detail, Upcoming batches, Courses, FAQs, Contact us, About us, Fee structure, Previous year papers and UPSC syllabus done) |

### Pages

| Page | Id | Holds |
|---|---|---|
| 🏠 Home | `0:1` | The page frames (**instances only**), then the homepage's own *Parts* (`84:7812`) and *Sections* (`84:7813`) |
| 🔤 Typography | `10:38` | The text style specimen |
| 🎨 Colours | `61:8017` | A swatch for every colour variable |
| 🧩 Components | `17:2` | Only the components **shared** by two or more pages: 1. Shared parts, 2. Header and footer, 3. Inner pages – shared, 4. Content shared by pages |
| ✨ Icons | `57:7736` | The icon library (133 icon components) |
| 📖 Course Detail | `81:7980` | Course detail – Desktop (`81:7981`) and – Mobile (`81:8188`), complete, with *Parts* and *Sections* |
| 📅 Upcoming batches | `113:7948` | Upcoming batches – Desktop (`115:12171`) and – Mobile (`115:13723`), complete, with *Parts* and *Sections* |
| 🎓 Courses | `121:19211` | Courses – Desktop (`124:12462`) and – Mobile (`124:14619`), complete, with *Parts* (`121:19292`) and *Sections* |
| ❓ FAQs | `127:7889` | FAQs – Desktop (`127:8678`) and – Mobile (`127:9204`), complete, with *Parts* and *Sections* |
| ✉️ Contact us | `133:7631` | Contact us – Desktop (`136:7819`) and – Mobile (`136:8115`), complete, with *Parts* and *Sections* |
| 🏛️ About us | `141:7631` | About us – Desktop (`145:7833`) and – Mobile (`145:8293`), complete, with *Parts* and *Sections* |
| 💰 Fee structure | `148:7631` | Fee structure – Desktop (`150:9783`) and – Mobile (`150:11164`), complete, with *Parts* and *Sections* |
| 📄 Previous year papers | `153:7631` | Previous year papers – Desktop (`158:48335`) and – Mobile (`158:69220`), complete, with *Parts* and *Sections* |
| 📚 UPSC syllabus | `161:7631` | UPSC syllabus – Desktop (`164:9714`) and – Mobile (`164:11982`), complete, with *Parts* and *Sections* |

The "---" page is a divider someone added in the list; leave it.

Page names start with an emoji (user 2026-12-15). Give a new page one too.

#### Home

| Frame | Id | Size | What it is |
|---|---|---|---|
| Home – Desktop | `25:368` | 1440 × 11520 | Vertical auto layout, 15 section instances in page order (`app/page.jsx`) |
| Home – Mobile | `54:4177` | 390 × 13282 | The same 15 sections, each set to `Device=Mobile` |
| Phone menu – Mobile | `53:4828` | 390 × 844 | The Header set to `Device=Mobile, Menu=Open` |

Each section is a component set `Section/<name>` with `Device=Desktop|Mobile`. To change a section, edit its main component in *Sections*, to the right of the frames: both Home frames follow.

### Rules for anyone writing to the file

1. **Each page's own components and sections live on the page itself**, to the right of its frames, in two labelled sections, *Parts* and *Sections* (user 2026-12-15, "no need of separate page for it"; this replaces the earlier "↪ Components" pages). Anything used by two or more pages is shared and goes on the main **Components** page (`17:2`); icons go on the Icons page. Page frames hold instances only.
1. **No spacer frames** (user 2026-12-15, "why the gap build with frame!!!"): spacing is the auto layout's own. One `itemSpacing` per stack and padding at its ends; where the gaps between items differ, group the items into nested stacks, each with one gap. Never an empty "Gap" frame. The pages built with them (Contact us, About us, Fee structure, the paper drawing) were converted on 15 Dec 2026 with no change in height.
2. **Take content from the code, never from memory.** Copy, lists and colours come from `lib/data/` and the section's component in `components/sections/`.
3. **Use what exists.** That means text styles (never set a font by hand when a style fits), colour variables (never a raw hex when a variable matches), library icons (never paste a new SVG when one is in [5. Icon library](#5-icon-library)) and existing components (look them up by name in [3. Components](#3-components)).
4. **Auto layout everywhere.** Nest frames named for what they are (Heading, Content, Actions). Use gaps and padding, never spacer frames. Absolute positioning is only for decoration that overlaps.
5. **Desktop and mobile are variants of one component** (`Device=Desktop|Mobile`), not two components.
6. **No screenshots of the site inside the design.** A screenshot is only a visual target to compare against.
7. **Do not use the team libraries attached to the file** (DS Component, Icon and Flag Library, Design Tokens Alpha). They belong to another brand.
8. **Place new nodes in clear space.** Never at (0,0), and never on top of another node.
9. **Do not change repository files while building in Figma.** Scratch files go in a temp folder.

### Status

**Built:** the whole homepage, desktop and mobile, as components. That covers:
- header (with the phone menu)
- hero
- intro
- Programmes
- Toppers
- Stories
- Video stories
- Faculty
- Life at Vajiram & Ravi
- Batches
- Talk to us
- Resources
- Why choose us
- Contact us
- FAQ
- Closing
- footer

Every desktop and mobile section is within 2px of the live height.

**Upcoming batches is done** (`/upcoming-batches`), desktop and phone: 5,194px and 5,598px tall, within 1px of the live page.

**Course detail is done** (GS Comprehensive, `/courses/upsc-gs-course/`): every section, desktop and phone, with the footer. The frames are 15,683px and 18,611px tall, the same as the live page. See [8. Where the work stopped](#8-where-the-work-stopped).

**Shown as a single static frame:**
- Motion, hover and the 3D carousels (Faculty, Life gallery) are drawn flat.
- Only the first hero slide is shown.
- The map in Contact us is a placeholder.
- Hanken Grotesk is replaced by Mukta.
- About 40 rare colours, mostly shades of the book covers and photo frames, are still plain hex.

**Open clean-ups:**
- The slide dots are four near-identical components: `Slide dots`, `Faculty/Slide dots`, `Mobile/Video stories/Slide dots` and `Mobile/Resources/Carousel dots`.
- The carousel arrows are three: Video stories, Faculty and Batches.
- Each group should become one component set.

**Pages still to build**, in suggested order:
1. The other **course detail pages** (`/courses/<slug>`), if wanted: the same sections with each course's text.
2. **Answer sheets**, then the other article pages (**Accommodation near Vajiram**, **Popup links**: the same article template as UPSC syllabus): laid out like Courses, FAQs and Fee structure.
3. The study-material pages:
   - `/study-materials`
   - `/upsc-study-materials/*`
   - `/gs-postal-books`
   - `/answer-sheets`
   - `/upsc-previous-year-papers`
   - `/upsc-syllabus`
   
   Their drawn icons are already in the library.
5. The remaining pages:
   - `/fee-structure`
   - `/grievance-redressal`
   - `/accomodation-pg-near-vajiram`
   - `/vajiram-content-team`
   - `/solomon-course-detail`

Each new page gets:
- a frame `<Page> – Desktop` (1440 wide) on its own Figma page
- a frame `<Page> – Mobile` (390 wide) on the same page
- its sections as `Section/<Page>/<name>` sets with `Device=Desktop|Mobile`

## 2. Building a section or page

This is the method the homepage was built with. Follow it for every new section, page or card.

### 1. Read the code

- **Markup:** a homepage section is one file in `components/sections/home/`. Other pages are built in `app/<route>/page.*` from `components/sections/` and `components/`.
- **Content:** in `lib/data/`. Take every label, list item and colour from there.
- **Render it as the site does:** write titles exactly as the site renders them. For example, the Programmes book titles go through `titleCase`.
- **Styles:** in `public/css/` (tokens in `globals.css`, the layers `v25.css` → `v49.css`, plus each section's own sheet). The token values are in [4. Type, colour and grounds](#4-type-colour-and-grounds).

### 2. Measure the live page

Run `.claude/scripts/section-measure.js` (see [7. Setup: Figma MCP and the dev server](#7-setup-figma-mcp-and-the-dev-server)) at 1440 for desktop and at 390 for mobile. Open the PNG it writes; that is your target.

Homepage selectors:

| Section | Selector |
|---|---|
| Header | `#nav` |
| Hero | `#dlPin` |
| Intro | `#about-vr` |
| Programmes | `#courses` |
| Toppers | `#toppers` |
| Stories | `#stories` |
| Video stories | `#videos` |
| Faculty | `#educators` |
| Life at Vajiram & Ravi | `#lifeGal` |
| Batches | `#batches` |
| Talk to us | `#contact` |
| Resources | `#resources` |
| Why choose us | `#story` |
| Contact us | `#visit` |
| FAQ | `#faq` |
| Closing | `#closing` |
| Footer | `#site-footer` |
| Phone menu | `#drawer` (opened by `#burger`) |

On other pages, find the section's outer element in the page's markup (sections use `<SectionWrapper id=…>`).

### 3. Plan the components

- **List what exists.** Before building, list the Components page (id, name and type only) and check [3. Components](#3-components). Reuse what you can, and extend an existing set with a new variant rather than making a near-copy.
- **Repeated or reusable things become components.** A set of options becomes a component set with `Property=Value` variants (Device, State, Tone, Size…).
- **Desktop and mobile:** these are a `Device=Desktop|Mobile` variant pair, not two components.
- **Properties:**
  - every piece of copy gets a TEXT property
  - a part that changes per use (an icon, an emblem) gets an INSTANCE_SWAP property
  - an optional part gets a BOOLEAN property
- **Icons:** take them from the Icons page ([5. Icon library](#5-icon-library)). If one is missing, add it to the library first, from the code's own `<svg>`, never redrawn.
- **Descriptions:** give every component a `description` naming its source file.
- **Names:** `<Section>/<Part>` (for example `Batches/Ticket card`). Shared parts get a plain name (`Button`, `Eyebrow`, `Stat`). Whole sections are named `Section/<name>`; on another page, `Section/<Page>/<name>`.

### 4. Build

- **Where** (user 2026-12-15): build a page's own components and sections on that page, in *Parts* and *Sections* to the right of its frames (x 2430 on the inner pages). Only a component used by two or more pages goes on the main Components page (`17:2`).
- **Size:** use one `use_figma` call per coherent group, and return every id you create.
- **Text:** use text styles. If no style is within about 0.5px of a measured size or line height, say so in your report. Do not invent a style unless asked.
- **Colour:** use the colour variables, binding each paint with `figma.variables.setBoundVariableForPaint`. Pick the role by use: Text/* for text, Background/* or Surface/* for fills, Border/* for strokes, Brand/* or Accent/* for marks. Use a raw hex only when no variable matches.
- **Images:** load them with `upload_assets`, from `public/assets/img/…`, into a placeholder node. The Plugin API cannot fetch URLs.
- **Grounds:** follow the recipes in [4. Type, colour and grounds](#4-type-colour-and-grounds).

### 5. Compose

**The section's outer frame:**
- named after the section
- vertical auto layout, FILL width
- its own ground (fill)

**Padding:** take it from your measurement. The tokens behind it, all in `globals.css`:
- `--sec-y` at top and bottom is `clamp(64px, 6.25vw, 90px)`.
  - Some sections override it in the v* layers, so the measured value wins.
  - A light section that follows another light one gets half on top.
- `--px` at the sides is `clamp(16px, 5.5vw, 60px)`, which gives 60 at 1440 and 21.45 at 390.
  - The content column is capped at 1440 (`--site-w`).

**Heading spacing:**

| Between | Gap |
|---|---|
| Eyebrow and heading | 16 |
| Heading and intro | 16 |
| Heading block and content | 24 |

**Placement:** a homepage section goes into Home – Desktop and Home – Mobile as an instance of its `Section/…` set, at its place in page order. Set the instance to FILL width. A new page gets its own Figma page holding `<Page> – Desktop` (1440) and `<Page> – Mobile` (390), each a vertical auto layout frame of section instances.

### 6. Check

1. Screenshot the section and compare it with the measured PNG.
2. Compare heights: the section should be **within 2px** of the live height, for desktop and for mobile.
3. Look for:
   - placeholder text left behind ("Label", "Enroll now" on the wrong card)
   - squashed or stretched icons
   - clipped text
   - wrong variants
   - missing images
   - a wrong font (anything other than Newsreader, Mukta, Caveat or Tiro Devanagari Hindi)
4. Fix with targeted edits, then take one more screenshot. Stop when it matches.

### 7. Report

Finish with:
- the section's layer outline as a short tree
- the components you created or changed, with their ids
- the height check (live against Figma, desktop and mobile)
- what Figma cannot show (motion, hover, 3D, video) and anything you approximated

If you add a component, style, variable or icon, update the matching section of this document.

## 3. Components

**Where they live** (user 2026-12-15): a page's own components are on the page itself; shared ones are on the main Components page (`17:2`). Of the homepage components below, these are shared and stay on `17:2`, in *4. Content shared by pages* (`121:19186`): Batches/Ticket card, Lotus mark, Limited seats stamp, Rail arrow, Topper card, Topper shield, Rank, Year tab, FAQ/Question, and Talk to us/Form, Form field and Clause.

**How to read this list:**
- Property types: **T** text, **I** instance swap, **B** boolean, `Name=A|B` variant.
- Ids were correct on 15 Dec 2026. Look components up by name, because ids change when a set is rebuilt.

### Shared parts

| Component | Id | Properties | Notes |
|---|---|---|---|
| Button | `17:19` | Label T, Variant=Primary\|On dark\|Outline\|Dark\|On dark outline (Small only), Size=Medium\|Small, plus with icon, label only, icon only and ghost (`111:14141`) versions | Mirrors `components/ui/button.tsx` and `public/css/buttons.css`. Pick a variant; never restyle |
| Eyebrow | `19:108` | Label T, Tone=Brand\|Dark | `SectionLabel`. Dark only on Toppers and Talk to us |
| Stat | `56:7755` | Tone=Default\|On photo (white, for a photograph), | Figure T, Line 1 T, Line 2 T, Device | The intro figures |
| Logo | `56:7756` | Layout=Inline\|Stacked | Header and footer |
| Slide dot / Slide dots | `19:33` / `19:69` | State / Active slide=1–5 | Hero |
| Diamond separator | `20:41` | | |
| Nav item | `23:56` | Label T, Type=Menu\|Link, State=Default\|Hover | |
| Language switch | `23:67` | Language=EN\|HI | |
| Pattern/Jaali | `24:44` | | The 36px jaali tile |
| Filter tab / Filter tabs | `30:167` / `56:7744` | Label T, State / Device | Programmes filters; reuse it on Courses |

### Page chrome

| Component | Id | Properties |
|---|---|---|
| Header | `55:7814` | Device=Desktop\|Mobile, Menu=Closed\|Open, Page=Home\|Inner (Inner: every page but the homepage) |
| Footer | `55:7813` | Device |
| Mobile/Header/Burger | `53:3155` | State=Closed\|Open |
| Mobile/Header/Drawer | `53:3160` | |
| Mobile/Header/Drawer link | `53:3156` | Label T, Has submenu B |
| Footer/Link | `40:1187` | Label T, Size=Default\|Small |
| Footer/Social link | `40:1188` | Icon I |
| Footer/Store badge | `40:1195` | Kicker T, Name T, Icon I |
| Footer/Back to top | `40:1464` | Label T |

### Homepage sections

Each is a set with `Device=Desktop|Mobile`, placed in both Home frames.

| Section set | Id |
|---|---|
| Section/First screen (header, hero and intro on one ground) | `55:4186` |
| Section/Programmes | `55:4368` |
| Section/Toppers | `55:4895` |
| Section/Stories | `55:5504` |
| Section/Video stories | `55:5658` |
| Section/Faculty | `55:5776` |
| Section/Life at Vajiram & Ravi | `55:5879` |
| Section/Batches | `55:5978` |
| Section/Talk to us | `55:6896` |
| Section/Resources | `55:7031` |
| Section/Why choose us | `55:7309` |
| Section/Contact us | `55:7483` |
| Section/FAQ | `55:7556` |
| Section/Closing | `55:7695` |

The parts of the first screen are separate sets:

| Set | Id | Properties |
|---|---|---|
| Hero banner | `55:7815` | Title T, Description T, Lead T, Device |
| Hero intro | `55:7816` | Title T, Description T, Device |

### Course detail page

On the Course Detail page (`81:7980`), in *Parts* (`84:7814`) and *Sections* (`84:7815`).

| Component | Id | Properties |
|---|---|---|
| Section/Course detail/Hero | `81:7911` | Title T, Lead T, Device |
| Section/Course detail/Section tabs | `81:7942` | Device |
| Section/Course detail/Overview | `81:7979` | Lead T, Device |
| Course detail/Section heading | `79:7640` | Title T, Device (36px / 26px, no text style matches) |
| Course detail/Fact | `79:7663` | Label T, Value T, Icon I, Device |
| Course detail/Key point | `79:7670` | Title T, Body T |
| Course detail/Plan option | `79:7687` | Plan T, Price T, State=Selected\|Default |
| Course detail/Fee card | `80:7654` | Category T, Title T |
| Section/Course detail/How it helps | `104:10281` | Device |
| Section/Course detail/What’s included | `104:10282` | Device |
| Section/Course detail/Curriculum | `104:10283` | Device |
| Section/Course detail/Schedule | `104:10284` | Device |
| Section/Course detail/Yellow Books | `104:10285` | Device |
| Section/Course detail/Instructors | `104:10286` | Device |
| Section/Course detail/Rank holders | `104:10287` | Device |
| Section/Course detail/From the toppers | `104:10288` | Device |
| Section/Course detail/Reviews | `104:10289` | Device |
| Section/Course detail/Who it’s for | `104:10290` | Device |
| Section/Course detail/Fee and how to join | `104:10291` | Device |
| Section/Course detail/Programmes compared | `104:10292` | Device |
| Section/Course detail/How we compare | `104:10293` | Device |
| Section/Course detail/Why choose | `104:10294` | Device |
| Section/Course detail/Sample material | `104:10295` | Device |
| Section/Course detail/FAQ | `104:10296` | Device |
| Section/Course detail/Related courses | `104:10297` | Device |
| Section/Course detail/Talk to us | `104:10298` | Device |
| Course detail/Help card | `104:10264` | Number T, Title T, Text T, Device |
| Course detail/Included row | `104:10265` | Figure T, Unit T, Title T, Text T, Device |
| Course detail/Curriculum row | `104:10266` | Number T, Subject T, Topics T, Position=First\|Middle, Device |
| Course detail/Phase | `104:10267` | Label T, Title T, Text T, Position=Middle\|Last, Device |
| Course detail/Yellow book | `104:10268` | Title T, Volumes T, Stack=One\|Two\|Three\|More (phone: Two only), Device |
| Course detail/Instructor card | `104:10269` | Name T, Subject T, Device |
| Course detail/Topper photo | `104:10270` | Caption T, Device |
| Course detail/Rating bar | `104:10271` | Stars T, Share T, Device |
| Course detail/Review card | `104:10272` | Initial T, Name T, Batch T, Rating T, Text T, Device |
| Course detail/Fit point | `104:10273` | Title T, Text T, Device |
| Course detail/Fee plan card | `104:10274` | Plan T, Price T, Tax T, Text T, State=Selected\|Default, Device |
| Course detail/Join step | `104:10275` | Number T, Title T, Text T, Position=Middle\|Last, Device |
| Course detail/Comparison row | `104:10276` | Row T, This course T, Other T, Content=Text\|List\|Actions, Device |
| Course detail/Verdict row | `104:10277` | Row T, This course T, Elsewhere T, Device |
| Course detail/Reason card | `104:10278` | Title T, Text T, Device |
| Course detail/Course fact | `104:10279` | Text T, Device |
| Course detail/Course card | `104:10280` | Family T, Course T, Date label T, Date T, Device |
| Course detail/Stars | `98:7841` | Rating=5\|4.7\|4 |
| Course detail/Enrol bar | `101:13999` | phone only |

Every set with `Device` holds the desktop and the phone version as variants of one component.

### Inner pages, shared

On the main Components page (`17:2`), section *3. Inner pages – shared*. Reuse these on every inner page.

| Component | Id | Properties |
|---|---|---|
| Page hero | `112:7845` | Breadcrumb T (desktop), Title T, Lead T, Device |
| Search field | `112:7846` | Placeholder T |
| Filter dropdown | `112:7851` | Label T, Value T |
| Filter bar | `112:7886` | Device |
| Side index | `113:7947` | Title T, Device (up to ten links, three hidden; side list and help card; link tabs on phones) |
| Side index/Link | `112:7894` | Label T, Count T, State=Default\|Current |
| Side index/Help card | `112:7895` | Eyebrow T, Title T, Text T |
| Section tab | `79:7669` | Label T, State=Default\|Current |
| Carousel dots | `121:19201` | Tone=Light (`98:7842`)\|On brand. Show or hide dots to match; past eight cards, four dots and the Edge dot |

The current page in the Header is the nav item's `State=Hover`: the site draws both the same. The inner header arrives with none set on the phone and "All courses" on desktop, so set both items.

### Upcoming batches page

On the Upcoming batches page (`113:7948`).

| Component | Id | Properties |
|---|---|---|
| Upcoming batches/Batch group | `115:7976` | Title T, Intro T, Device. Set the instance's height (172 + card height on desktop, 155.9 + on phones) and the cards fill it |
| Section/Upcoming batches/Batches | `115:12170` | Device |

### Courses page

On the Courses page (`121:19211`).

| Component | Id | Properties |
|---|---|---|
| Courses/Cover | `121:19437` | Programme label T, Title T, Programme (8 looks: colour and photo), Device |
| Courses/Mode icon | by name | Mode=Classroom\|LIVE-Online |
| Courses/Filter chip | `122:7637` | Label T, Count T, State=Default\|Selected |
| Courses/Course card | `122:7834` | Duration, Time, Mode, Fee (T, each with a Show B), Date label T, Date T, Layout=Listing\|Featured\|Listing long date, Device. The cover and the mode icon are exposed |
| Courses/Featured courses | `123:8063` | Title T, Device |
| Courses/Course group | `123:8365` | Title T, Intro T, Device. Set the instance's height (216 + card height on desktop, 207.9 + on phones) |
| Section/Courses/Catalogue | `124:12461` | Device |

### FAQs page

On the FAQs page (`127:7889`). The questions are the shared `FAQ/Question` (`45:2217`), the same as the homepage's.

| Component | Id | Properties |
|---|---|---|
| FAQs/Topic | `127:8011` | Title T, Device. Seven questions; hide the ones a topic does not have |
| Section/FAQs/Questions | `127:8677` | Device |

### Contact us page

On the Contact us page (`133:7631`). The form is the shared `Talk to us/Form` (`56:7753`), the buttons the shared `Button`.

| Component | Id | Properties |
|---|---|---|
| Contact us/Form tab | `133:7641` | Label T, State=Selected\|Default, Device |
| Contact us/Ways to reach | `133:7674` | Lead, Call us label, Phone, Email us label, Email (all T), Device |
| Contact us/Visit card | `133:7709` | Label T, Address T, Hours T, Device. The map is a placeholder: Google Maps is live on the site |
| Section/Contact us/Contact | `134:7860` | Device. Desktop: details on cream (left half), form on orange; phone: form on orange, details on cream below |

### About us page

On the About us page (`141:7631`). Faculty and Contact us are the homepage's own sections (now shared, on `17:2` in *4. Content shared by pages*) with the page's padding set on the instance (desktop Faculty 56.75 / 29.25, Contact us 29.7 / 24; phone 41.8 / 20.8 and 20.8 / 24). The figures on the photograph are the shared `Stat` with `Tone=On photo`.

| Component | Id | Properties |
|---|---|---|
| About us/Value panel | `143:7671` | Number T, Title T, Text T, State=Open\|Closed, Device. The photograph is the Photo layer's fill |
| About us/Leader card | `143:7682` | Name T, Role T, Device. The photograph is the Photo layer's fill |
| Section/About us/Intro | `144:7747` | Device. Crumb, eyebrow, title, the institute photograph with its four figures, the introduction |
| Section/About us/Story | `144:7811` | Device |
| Section/About us/Values | `144:7886` | Device |
| Section/About us/Leaders | `145:7825` | Device |
| Section/About us/Notice | `145:7832` | Device. Fixed legal text, no text properties (they would drop the bold labels) |

### Fee structure page

On the Fee structure page (`148:7631`). The side list is the shared `Side index` (its links now wrap a long label onto a second line), the questions the shared `FAQ/Question`.

| Component | Id | Properties |
|---|---|---|
| Fee structure/Fee row | `148:7673` | Course T, Fee 1 T, Note 1 T + Show note 1 B, Second fee B, Fee 2 T, Note 2 T + Show note 2 B, Duration T, Fee=Price\|On request, Device. Hide the top border on a table's first row; a "–" duration is grey |
| Section/Fee structure/Hero | `148:7729` | Device. The article head: crumb, title, rule, byline and the institute photograph |
| Section/Fee structure/Fees | `150:9781` | Device. Both fee tables (39 and 40 rows), the explanation, FAQs, share row and Latest updates |

The share row and the Latest updates box will repeat on the other article pages (disclaimer, accommodation): make them shared components when the second page needs them.

### Previous year papers page

On the Previous year papers page (`153:7631`). The page hero is the shared `Page hero` with its new parent level (Show parent, Parent T: Home › Study materials › Previous year papers); the Why solve cards are the homepage's `Why choose us/Reason card`, now shared (`40:857`, on `17:2`).

| Component | Id | Properties |
|---|---|---|
| Previous year papers/Paper drawing | `153:7633` | Exam T, Paper T, Detail T + Show detail B. The question booklet; scale the instance for a smaller card |
| Previous year papers/Paper card | `153:7839` | Title T, Exam T, Device. The drawing is exposed (desktop 100%, phone 68.45%) |
| Previous year papers/Set heading | by name | Title T, Sub T + Show sub B, Device |
| Section/Previous year papers/Papers | `158:48173` | Device. 11 sets, 336 cards on wrapping grids (5 across, 2 on phones) |
| Section/Previous year papers/About | `158:48192` | Device. The beige band with the booklet picture; on phones the first paragraph cut to three lines with Read more |
| Section/Previous year papers/Why solve | `158:48306` | Device |

### UPSC syllabus page (the article template)

On the UPSC syllabus page (`161:7631`). The article is drawn from `lib/data/articles/upsc-syllabus.json`, block by block as `components/sections/article-page.jsx` renders it: H2/H3/H4, paragraphs with bold and link runs, diamond lists, roman lists, notes (brand left rule), the exam-pattern table (merged first column), file cards, the official-link CTA, link grids, the related-posts box and the FAQs (shared `FAQ/Question`). Spacing is nested auto-layout stacks (no spacer frames), each gap 0.5px under the site's to cancel Figma's whole-pixel text rounding.

| Component | Id | Properties |
|---|---|---|
| Article/File card | `161:8000` | Title T, Device (the icon disc on desktop only) |
| Article/Link row | `161:8001` | Label T |
| Section/UPSC syllabus/Hero | `161:8112` | Device |
| Section/UPSC syllabus/Article | by name | Device |
| Button, Variant=Primary, Size=XSmall | `161:7632` | the site's `size="xs"` (36px) |

The Article parts serve the accommodation and popup-links pages too: move them to `17:2` when the second article page is built.

### Section parts

| Component | Id | Properties |
|---|---|---|
| Programme book | `56:7743` | Title T, Category T, Emblem I, Art I, Device |
| Cover emblem | `31:236` | Emblem=Books\|Abacus\|Quill\|Layers\|Target\|Pen\|Compass\|Mic |
| Cover art | `31:285` | Art=Bars\|Circles\|Grid\|Arches\|Arcs\|Lines\|Target\|Quarters |
| Shelf plank | `30:179` | |
| Programmes help | `56:7745` | Question T, Device |
| Topper card | `56:7746` | Name T, Programme T, Device |
| Topper shield | `35:438` | Tone=GS\|Pre |
| Rank | `35:445` | Rank T, Size=Small\|Large |
| Rank badge | `36:459` | Label T, State=Default\|Active |
| Year tab | `36:475` | Year T, State=Default\|Selected |
| Record row | `56:7747` | Name T, Device, State=Default\|Active |
| Postcard | `56:7748` | Quote T, Name T, Rank line T, Device |
| Video stories/Video card | `40:1136` | |
| Video stories/Carousel arrow | `40:1135` | Direction=Next\|Previous |
| Mobile/Video stories/Slide dots | `53:2317` | |
| Faculty/Card | `56:7749` | Name T, Focus T, Tap hint B, Device, Position=Front\|Side |
| Faculty/Carousel arrow | `40:2054` | Direction |
| Faculty/Slide dots | `40:2055` | |
| Life gallery/Slide | `56:7750` | Name T, Detail T, Device, Type=Photo\|Video, State=Default\|Middle |
| Life gallery/Tabs | `40:1566` | |
| Life gallery/Play button | `40:1534` | |
| Batches/Ticket card | `40:2565` | Day, Month, Year, Target exam, Category, Title, Description, Study mode (all T), Limited seats B, Family=General Studies\|Prelims\|Current affairs\|Mains\|Mentorship, plus Optionals and Ethics & essay in the listing; Layout=Homepage\|Listing (22px title, no description) |
| Batches/Rail arrow | `40:1591` | Direction |
| Batches/Text link | `40:1577` | Label T |
| Batches/Limited seats stamp | `40:1592` | |
| Batches/Lotus mark | `40:1595` | |
| Talk to us/Form | `56:7753` | Heading T, Device |
| Talk to us/Form field | `40:1168` | Value T, Type=Input\|Select, State=Default\|Filled\|Focus |
| Talk to us/Clause | `56:7752` | Say T, Show prefix B, Device |
| Resources/Folder card | `40:1389` | Tag T, Title T, Description T |
| Resources/Folder button | `40:1383` | Label T |
| Mobile/Resources/Carousel dots | `53:4308` | |
| Why choose us/Reason card | `40:857` | Title T, Body T, Icon I (swap in an `Icon/Drawn/*`) |
| Contact us/Visit card | `56:7751` | Label T, Address T, Near T, Hours T, Device |
| Contact us/Contact link | `40:1212` | Label T, Icon I |
| Contact us/Map pin card | `40:1216` | Name T, Address T |
| FAQ/Question | `45:2217` | Question T, Answer T, State=Closed\|Open |
| Closing/Topper portrait | `40:2592` | Rank T, Name T, Side=Left\|Right |
| Closing/Proof pill | `56:7754` | Label T, Device |
| Closing/Lotus | `40:3088` | |

### Near-duplicates to merge

Each group below should become one component set:

- **Slide dots:** `Slide dots`, `Faculty/Slide dots`, `Mobile/Video stories/Slide dots`, `Mobile/Resources/Carousel dots`.
- **Carousel arrows:** `Video stories/Carousel arrow`, `Faculty/Carousel arrow`, `Batches/Rail arrow`.

When you merge them, swap every instance to the new set before deleting the old components. `getInstancesAsync()` also finds instances nested inside other instances.

## 4. Type, colour and grounds

### Fonts

| Font | Use | Notes |
|---|---|---|
| Newsreader | Headings | |
| Mukta | Body and UI | Also stands in for the site's Hanken Grotesk |
| Caveat | Handwritten accents | Regular and Bold only |
| Tiro Devanagari Hindi | The Hindi switch | |

Never use Inter or Geist.

### Text styles

There are 37 local styles; apply them with `node.setTextStyleIdAsync(style.id)`. Sizes are in px as `size/line height`; letter spacing is in % where it is set.

| Style | Font | Size | Notes |
|---|---|---|---|
| Heading/H1 | Newsreader Regular | 60/61.2 | −2%; every section title on desktop (`--h2` on the site) |
| Heading/H1 Mobile | Newsreader Regular | 40/40.8 | −2%; section titles on phones |
| Heading/H2 | Newsreader Regular | 44/48.4 | −2% |
| Heading/H3 | Newsreader SemiBold | 28/31.36 | −2% |
| Heading/H4 | Newsreader Medium | 26/31.2 | −1% |
| Heading/H5 | Newsreader SemiBold | 22/26.4 | −1.5% |
| Heading/H5 Medium | Newsreader Medium | 22/25.3 | −1% |
| Heading/H5 Compact | Newsreader SemiBold | 22/24.64 | −2% |
| Heading/Group | Newsreader SemiBold | 40/46 | |
| Heading/Group Mobile | Newsreader SemiBold | 26/29.9 | |
| Heading/Group Medium | Newsreader Medium | 40/46 | |
| Heading/H1 Article | Newsreader Medium | 48/51.84 | −2% |
| Heading/H1 Article Mobile | Newsreader Medium | 32/34.56 | −2% |
| Heading/Group Medium Mobile | Newsreader Medium | 26/29.9 | |
| Heading/H1 Compact | Newsreader Regular | 36/36.72 | −2.5% |
| Body/Hero lead | Mukta Medium | 18/27.9 | |
| Body/Hero lead Mobile | Mukta Medium | 16/24.8 | |
| Heading/H6 | Newsreader Medium | 20/22 | |
| Heading/H6 Regular | Newsreader Regular | 20/25 | −1% |
| Heading/H6 Question | Newsreader Medium | 19/25.65 | |
| Display/Stat | Newsreader Medium | 44/44 | −2% |
| Display/Date | Newsreader Bold | 38/38 | −3% |
| Link/Text link | Newsreader SemiBold | 16/20.8 | |
| Body/Large | Mukta Regular | 18/31.5 | |
| Body/Lead | Mukta Regular | 17/24.65 | |
| Body/Intro | Mukta Regular | 16.5/25.58 | −1% |
| Body/Default | Mukta Regular | 16/28 | |
| Body/Stat label | Mukta Regular | 16/21.6 | |
| Body/Small | Mukta Regular | 14.5/21.75 | |
| Body/Caption | Mukta Regular | 14/18.9 | |
| Body/Micro | Mukta Regular | 12.5/20 | |
| UI/Nav | Mukta Medium | 16/20 | |
| UI/Button | Mukta Bold | 16/20 | |
| UI/Label strong | Mukta SemiBold | 18/23.4 | |
| UI/Label | Mukta SemiBold | 15/15 | |
| UI/Footer link | Mukta Medium | 15/19 | |
| UI/Meta | Mukta SemiBold | 13/17.55 | +2% |
| Rank/Large | Mukta ExtraBold | 26/23.4 | |
| Rank/Small | Mukta ExtraBold | 18/16.4 | +5% |
| Overline/Eyebrow | Mukta Medium | 12/16 | +8%, upper case |
| Overline/Heading | Mukta SemiBold | 14/20 | +6%, upper case |
| Overline/Tag | Mukta Bold | 12/14.4 | +6%, upper case |
| Overline/Field | Mukta SemiBold | 10.5/15.75 | +6%, upper case |
| Overline/Chip | Mukta SemiBold | 10/13 | +18%, upper case |
| Accent/Handwriting | Caveat Regular | 22/26 | |
| Accent/Handwriting bold | Caveat Bold | 24/25 | |
| Hindi/Switch | Tiro Devanagari Hindi | 20/20 | |

Some phone sizes are still set by hand on the mobile variants rather than through a style.

### Colour variables

There are two collections. The **Colours** page shows every one as a swatch.

#### Primitives (72, mode "Value")

The raw palette.
- **Hidden from the colour pickers** (`scopes = []`): designers pick a role from Colour instead.
- **Groups:** Orange, Red, Yellow, Blue, Brown, Grey, Cream, Line, Neutral, Family.
- **Code syntax:** where a CSS variable exists, the variable carries it (`var(--brand)`, `var(--line)`…) and its description names it. The others are colours the CSS uses directly, often.

#### Colour (59, mode "Light")

The roles to use. Each is an alias of a primitive, scoped so it shows only in the right picker.

| Group | Roles | Scope |
|---|---|---|
| Text | Heading, Body, Muted, Warm, Warm strong, Warm soft, Caption, On dark, Brand, Label, Link hover, Postcard ink, Footer, Annotation | text |
| Background | Page, Beige, Peach, Ivory, Footer, Dark, Ground end | fills |
| Surface | Card, Paper, Tab, Soft, Sand, Peach, Light, Photo, Lesson | fills |
| Border | Card, Default, Strong, Rule, Dashed, On dark, Annotation | strokes |
| Brand | Primary, Deep, Flame, Saffron, Sun | all |
| Accent | Eyebrow dark, Gold, Gold light, Amber, Haldi, Peacock, Teal, Madder, Foil | all |
| Button | Ink, Flame | all |
| Status | Danger | all |
| Batch family | General Studies, Prelims, Current affairs, Mains, Mentorship, Optionals, Ethics & essay | all |

**The colours used most:**

| Role | Hex | CSS |
|---|---|---|
| Text/Heading | #1E1A17 | `--ink`. The second `:root` value wins; the first, #2E2E2E, is kept as Grey/Ink |
| Text/Body | #4A4A4A | `--body` |
| Text/Muted | #6B6B6B | `--muted` |
| Brand/Primary | #C2410C | `--brand` |
| Brand/Deep | #A8380A | `--brand-d` |
| Brand/Flame | #E85020 | `--flame` |
| Text/Label, Button/Flame | #E57512 | `--btn-flame` |
| Accent/Eyebrow dark | #2B1206 | The dark eyebrows |
| Background/Page | #FFFAF3 | The jaali ground base |
| Background/Beige | #F3E8D6 | `--hero-beige` |
| Background/Peach | #FDF1E4 | The peach ground base |
| Border/Card | #EADBC4 | |
| Accent/Foil | #F6C77A | The book cover lettering |
| Batch family | #C64613, #B47A20, #9D485B, #326F66, #3F5B87, #6A5A9C, #8A5A2B | `lib/data/batches.js` |

**Binding a colour in a script:**

```js
const v = (await figma.variables.getLocalVariablesAsync("COLOR")).find(x => x.name === "Brand/Primary");
node.fills = [figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v)];
```

Bind roles from the **Colour** collection, not primitives. The two collections hold similar-looking names (`Cream/Peach` is a primitive, `Surface/Peach` is a role), so when you look a variable up by name, also check its `variableCollectionId`.

**Translucent tints are plain hex with an opacity, on purpose:** a bound colour loses its opacity in new instances (see [6. Plugin API traps](#6-plugin-api-traps)).

**Still plain hex:** about 40 rare colours, mostly shades of the book covers and photo frames, and the YouTube red (on purpose).

If the site gains a new token in `public/css/globals.css`:
1. Add a primitive with its `var(--…)` code syntax.
2. Add a role that aliases it.
3. Add a swatch on the Colours page.

### Grounds

The site paints sections with layered backgrounds. In Figma each ground is three fills on the section frame, listed bottom to top:

| Ground | Base | Used by |
|---|---|---|
| `--ground-beige` | #F3E8D6 | Header and hero |
| `--ground-jaali` | #FFFAF3 | Most light sections |
| `--ground-peach` | #FDF1E4 | Peach sections |

Each of them is built the same way:
1. **Solid:** the base colour (bind it to the Background variable).
2. **Jaali tile:** an IMAGE fill.
   - `imageHash dcc39910e3279885f6e198906e4f8a09b2610834`
   - `scaleMode TILE`, `scalingFactor 0.25`
   - opacity 0.06
   - This is the 36px `bg-jaali.svg` tile.
3. **Horizontal band:** a linear gradient of the base colour at alpha 0 → .94 (30%) → .94 (70%) → 0, with `gradientTransform [[1,0,0],[0,1,0]]`.

`--ground` (`linear-gradient(180deg, #fff7ee, #fffbf5)`) is a plain vertical gradient, `gradientTransform [[0,1,0],[-1,0,1]]`.

### Spacing and size tokens

All of these are in `public/css/globals.css`:

| Token | Value | At 1440 | At 390 |
|---|---|---|---|
| `--sec-y` (section top and bottom) | `clamp(64px, 6.25vw, 90px)` | | |
| `--px` (side padding) | `clamp(16px, 5.5vw, 60px)` | 60 | 21.45 |
| `--site-w` (content column) | 1440 | | |
| `--hd-lbl` (eyebrow → heading) | 16 | | |
| `--hd-in` (heading → intro) | 16 | | |
| `--hd-gap` (heading block → content) | 24 | | |
| `--h2` (section titles) | `clamp(40px, 6vw, 60px)` | 60 | 40 |

`--hero-peek` is 176. The hero is the screen height minus the header and this peek, so the top of Programmes shows on the first screen.

## 5. Icon library

All 133 icons are on the **Icons** page (`57:7736`). Each one is a component made from the code's own SVG, imported with `createNodeFromSvg`, never redrawn.

**How every icon is built:**
- the frame has no fill and no clip
- every child has SCALE constraints
- the description names the source file and key, and lists what it replaces

| Family | Section on the page | Grid | Look |
|---|---|---|---|
| `Icon/UI/*` (72) | UI icons | 24 (some 16 or 14, noted in the description) | Lucide-style line icons in ink #1E1A17 |
| `Icon/Social/*` (8) | Social | 20 (LinkedIn and X 24) | The footer marks |
| `Icon/Store/*` (2) | Stores & media | 24 | App Store, Google Play |
| `Icon/Media/*` (2) | Stores & media | | YouTube badge (40×28) and YouTube logo (68×48), full colour |
| `Icon/Drawn/*` (49) | Drawn icons, from x 3200 | 48, shown at 30 | Line 3, brand orange, round caps; most have two rays at the top right |

### Using an icon

1. Add an instance of the icon, or set a component's INSTANCE_SWAP property to it. `Why choose us/Reason card` uses `Icon`, the footer and contact links use `Icon`.
2. Size it with `instance.rescale(target / native)`, not `resize`. `rescale` scales the line width too: a drawn icon at 30 then has a line of 1.88, as on the site. `resize` keeps the line at 3.
3. Colour it by binding its vector fills and strokes to a colour variable, for example Brand/Primary, Text/Footer or Text/On dark.

### Adding an icon

1. Search this page and the list below first. Many code icons are the same drawing under different names, and those are kept once.
2. Take the exact `<svg>` from the code. Give it `width` and `height`, and replace `currentColor` with #1E1A17.
3. Run `figma.createNodeFromSvg(svg)`, then `figma.createComponentFromNode(frame)`. Name it `Icon/<Family>/<Name>` and write a description naming the source file and key.
4. Place it in its section's grid with a `UI/Meta` text label under it. The label is not part of the component.

### What each icon replaces

**Drawn icons** (homepage reasons and other pages):

| Icon | Replaces |
|---|---|
| Medal, Board, Mentor, Notes, Place, Live | The `home/why-choose.jsx` ICONS. The same drawings are also in `current-affairs/WhyChoose.tsx` and `solomon-course-detail/icons.tsx` |
| Board | Also `course-fit` `cap` |
| Mentor | Also `people` |
| Notes | Also `books` |

Same key, different drawing, so each got its own name:

| Icon | Source |
|---|---|
| Stopwatch | answer-sheets `clock` |
| Timer | pyq `clock` |
| Balance | answer-sheets `scales` |
| Ribbon Medal | answer-sheets `medal` |
| Pencil | answer-sheets `pen` |
| Bullseye | pyq `target` |

The magazine `target` is drawn with one pair of fletchings fewer than `course-fit` `target`. It was merged into **Target**.

**UI icons:**

| Icon | Also replaces |
|---|---|
| Arrow right | Every 16/24-grid right arrow (button `PATHS.arrow`, nav, page-index, the educators `arrow-*.svg`) |
| Arrow left | The flipped button arrow and educators `arrow-l.svg` |
| Arrow up right | The nav `MX_EXT` arrow, the contact-us `GO` arrow and `arrow-ur.svg` |
| Chevron down | The button chevron, the FAQ and course-detail `qa__ic` chevron, and `chev-down.svg` |
| Check | The dropdown, review-form and course-included checks |
| Phone, Mail | The contact-us and contact-page versions, and the educators SVGs |
| Clock | Every 24-grid clock (the course hero and the facts strips) |
| Hourglass | `FACT_ICON.dur` |
| Classroom | `FACT.mode` |
| Building | `FACT_ICON.mode` (the course hero's Mode) |
| Monitor | `FACT_ICON.online` |
| Globe | `FACT_ICON.medium` |
| Book | The MX books |
| Book open | The programmes 16-grid open book |
| Document | The MX doc |

The rest are one-to-one; each description names its source.

**Social icons:** the footer marks. They also replace the share-article versions and the WhatsApp button.

**Left out on purpose:**
- the programme cover emblems and art (they are the `Cover emblem` and `Cover art` sets)
- clip paths
- the hand-drawn pointer arrow on the course page
- the answer-sheets "PDF" file icon (it contains text)
- the multicolour `public/images/free-resources/icon-*.svg` illustrations
- the static copies under `public/coursefinder`, `public/course-detail-v2` and `public/toppers`

### History

On 15 Dec 2026 every section stopped using its own icon components and switched to the library. These old components were deleted:
- `Why choose us/Icon/*`
- `Footer/Icon/*`
- `Contact us/Icon/*`
- `Resources/Icon/Arrow`
- `Batches/Icon/Arrow`
- `Video stories/Play badge`

Each instance kept its size, its scaled line width and its colour, now as a colour variable.

## 6. Plugin API traps

These are traps already hit while building this file, with the fix for each. Read them before writing `use_figma` scripts. They add to the general rules in the `figma-use` skill.

### Pages and calls

- **Switching pages:** call `await figma.setCurrentPageAsync(page)` once per call. Each call starts on the first page again. New nodes go on the current page.
- **Never run two `use_figma` calls at the same time.**
- **Ids from an earlier call:** read the node again before you trust one. People move and delete nodes between turns.
- **Read-only arrays:** `getInstancesAsync()` returns a read-only array. Copy it (`[...arr]`) before you call `sort`.

### Components and variants

- **Reading `componentPropertyDefinitions`:** read it only on a COMPONENT_SET, or on a component that is not inside a set. On a variant it throws.
- **Renaming before combining:** if you rename components before `figma.combineAsVariants`, and they come out of an existing set, their names get garbled (for example "=Mobile, =Header, =Bar…"). Combine first, then rename them `Device=Mobile, …`.
- **The old set disappears on its own** once all its variants have moved out.
- **`createComponentFromNode`** keeps the node's place in its parent.
- **Sizing before making a component:** set `layoutSizingHorizontal = "FIXED"` before turning a FILL frame into a component, then set FILL on the instances.
- **Cloned variants:** a variant cloned with `clone()` loses its text's `componentPropertyReferences`. Rebind the text to the set's `Label#…` key, or `setProperties` will silently do nothing.
- **`isExposedInstance`:** setting it throws unless the nested instance has properties of its own. Wrap it in try/catch.
- **INSTANCE_SWAP to the same value:** setting it to the component already in place resets the nested instance, including its name and opacity overrides. Only set it when the value changes.

- **Combining sets resets text (check for it every time):** `combineAsVariants` keeps one default per TEXT property, the first variant's. An instance of any other variant that was showing its own default, with no override, then shows the first variant's text. This put "Indian Polity & Governance" on two curriculum rows. Set every text on those instances explicitly after combining, then compare the texts with the live page.

### Instances

- **`getInstancesAsync()` includes nested instances.** A loop that calls `setProperties` on every instance therefore also overwrites the instances inside other components. This once reset all 24 Postcards to the same quote.
  - Filter to the instances you mean, by page and by parent.
  - Or set values per instance, from the data.
- **Swapping nested instances** (`swapComponent` on an instance inside another instance): this works, but `resize` and `rescale` there throw "This property cannot be overridden in an instance: size".
  - Swap the instance at the top level first; the nested ones then follow it.
  - A swapped nested instance keeps the slot's size. Set its colour afterwards, because it takes the new component's colour.
- **Line width:** `rescale(factor)` scales strokes, `resize` does not. Use `rescale` when an icon changes size.

### Fills, colour and variables

- **`PATTERN` fills are rejected.** For a repeating pattern, use an IMAGE fill with `scaleMode: "TILE"`. The grounds in section 4 show how.
- **`setBoundVariableForPaint` returns a new paint.** Put it back: `node.fills = [newPaint]`.
- **Never bind a translucent colour to a variable.** `setBoundVariableForPaint` drops the paint's `opacity`, and even when the opacity is put back, every new instance of the component shows the colour at 100%. On 15 Dec 2026 this turned the slide dots' pill solid black and hid the labels of the hovered nav items.
  - Store a tint (a 5% pill, a 10% hover, an 8% border) as a plain colour with `opacity`, unbound.
  - Bind only fully opaque colours.
  - The same loss hit the Batches ticket lotus: its lines are 10% and 18% white in `lotus-ticket.svg` and had become 100%. After importing an SVG with `stroke-opacity`, compare each stroke's `opacity` with the source file.
- **Text with mixed colours:** for text whose `fills` is `figma.mixed`, bind each part through `getStyledTextSegments(["fills"])` and `setRangeFills`.
- **`figma.mixed` is a symbol.** Check for it before serialising a node's values.
- **Gradient direction:**

  | Direction | `gradientTransform` |
  |---|---|
  | Top to bottom | `[[0,1,0],[-1,0,1]]` |
  | Left to right | `[[1,0,0],[0,1,0]]` |

  For a CSS angle `a` on a box w × h, let L = w·|sin a| + h·|cos a|. The first row is then `[w·sin a/L, −h·cos a/L, …]`, centred so that 0.5 maps to the middle.

### Text

- **Load fonts before any text change:** use `figma.loadFontAsync(fontName)`. For existing text, load the fonts it already uses (`getStyledTextSegments(["fontName"])`).
- **Caveat has only Regular and Bold.**
- **Wrapping text** needs `textAutoResize = "HEIGHT"` and a fixed width. FILL alone collapses it to a thin column.

### Layout

- **Fixed-size auto layout frames** (for example icon discs): call `resize()`, then set both sizing modes to `FIXED`. A frame resized before `layoutMode` is switched on otherwise hugs its content.
- **An inset decorative border** placed absolute inside an auto layout card (`layoutPositioning = "ABSOLUTE"`) needs `resize(w - 2*inset, h - 2*inset)` after the card has its final height.
- **`HUG` and `FILL`:** set these only after the node is inside an auto layout parent (`appendChild` first).

- **Negative shadow spread** is ignored on a frame that does not clip its content, so the shadow comes out far too strong. Set `clipsContent = true`.
- **A shadow seen through a cut-out** (the ticket's notches) needs `showShadowBehindNode: true` on the effect.
- **An icon swapped through INSTANCE_SWAP loses its scale and colour** (24px strokes in a 16px box, black). For a small icon with a few choices, make a tiny variant set of ready-scaled icons instead (`Courses/Mode icon`).
- **A translucent colour bound to a variable** shows solid in instances (the trap above). For a faded layer keep the paint at 100% and set the layer's `opacity` instead: the form fields' empty state is 38% that way (15 Dec 2026; it had been solid navy, unlike the site's placeholders).
- **A custom underline colour** (`textDecorationColor`) is accepted but not drawn; use `AUTO` (the text's colour).
- **A text bound to a component property loses mixed styling** (a bold label inside a sentence): keep such texts unbound.
- **Cloning a variant to add a new one** (Stat's On photo tone) drops its text properties' links: relink `componentPropertyReferences` on the clone.
- **One layer, two component properties** (a note's text and its show switch): set both in one `componentPropertyReferences` object; a second assignment replaces the first.
- **A rotated square for a diamond** pivots on its corner and gets cut by its frame: use the `Diamond separator` component, scaled.
- **Text heights round up to a whole pixel.** A two-line 19/25.65 question is 52px in Figma and 51.3 on the site, so a long list drifts. `FAQ/Question` uses a 25.5px line height for that reason (15 Dec 2026).
- **Boolean shapes have no `constraints`.** Set them on the shapes inside, so the notches stay round when the card is resized.
- **Hidden layers inside instances** are skipped by `findOne` / `findAll` until `figma.skipInvisibleInstanceChildren = false`.
- **A call that throws is rolled back whole**: check the page before resuming from the middle.
- **Forcing a line break** where the browser balances a title: use the line separator character, `String.fromCharCode(0x2028)`, in the text property.
- **Rotating in auto layout:** `rotation = 180` turns an absolutely placed node about its corner; add its width and height to `x` and `y`.

### Sending a lot of data in

`use_figma` takes at most 50,000 characters. For more (a measured page, a long script):

1. Write the text into an SVG as `<text>` elements with ids `p0`, `p1`, … and upload it with `upload_assets` (`image/svg+xml`).
2. In `use_figma`, read the `characters` of those text layers in order, join them, and `JSON.parse` the result.
3. Delete the holder when done.

### Images

- **The Plugin API cannot fetch URLs.**
  - Use the `upload_assets` tool with a placeholder node in `nodeIds`, then POST the file bytes with curl.
  - A WebP arrives as an image fill on the target node.
- **To tile an SVG pattern:**
  1. Render it to PNG (draw it on a canvas at 4× in a browser and take `toDataURL`).
  2. Upload the PNG to a holder rectangle.
  3. Copy the image hash into the fills where it is needed.
  4. Delete the holder.

## 7. Setup: Figma MCP and the dev server

Codex reads `AGENTS.md` at the repo root, which points here. To write to Figma, Codex needs two things: the Figma MCP server, and the site running locally so it can measure it.

### 1. Connect the Figma MCP server

Figma's remote MCP server is `https://mcp.figma.com/mcp`. To add it to Codex:

```powershell
codex mcp add figma --url https://mcp.figma.com/mcp
```

```powershell
codex mcp login figma
```

Or add it to `~/.codex/config.toml` by hand:

```toml
[mcp_servers.figma]
url = "https://mcp.figma.com/mcp"
```

Sign in with a Figma account that can **edit** file `CiiddktH37uSBGZWDohAlz`. Check against Figma's and OpenAI's current docs if a command has changed.

The tools you will use:

| Tool | Use |
|---|---|
| `create_session` | Call once per task with the file key; pass the returned `sessionId` to every later call |
| `use_figma` | Runs Plugin API JavaScript in the file. Every write goes through it |
| `get_screenshot` | Renders a node to PNG, for checking |
| `get_metadata` | The node tree, for structure checks |
| `upload_assets` | Puts a local image (from `public/assets/img/…`) into a node as an image fill |
| `search_design_system`, `get_libraries` | Only to confirm nothing new is needed. Do not use the attached team libraries |

**Read the Figma skills before the first `use_figma` call.** The server exposes them as MCP resources:
- `skill://figma/figma-use/SKILL.md` (always)
- `skill://figma/figma-generate-design/SKILL.md` (pages and sections)
- `skill://figma/figma-generate-library/SKILL.md` (components, variables, styles)

They hold the Plugin API rules: colours in 0–1, load fonts before editing text, one `setCurrentPageAsync` per call, return every id. On each `use_figma` call, pass `skillNames` with the skills you followed (for example `figma-use,figma-generate-design`).

**Run one `use_figma` call at a time**, never two at once.

### 2. Run the site locally

```powershell
npm install
```

```powershell
npm run dev
```

Check that it answers before measuring:

```powershell
curl.exe -s -o NUL -w "%{http_code}" http://localhost:3000/
```

### 3. Measure a section

`.claude/scripts/section-measure.js` loads the page in headless Chrome or Edge and runs every reveal. It needs Node, and no npm packages. Despite the folder name, any agent can use it.

```powershell
node .claude/scripts/section-measure.js "#courses" --out "$env:TEMP\m-courses"
```

```powershell
node .claude/scripts/section-measure.js "#courses" --width 390 --out "$env:TEMP\m-courses-phone"
```

It prints the section's DOM as an outline. Each line gives the position relative to the section top, the size, background, radius, gap, padding and shadow, and the text and font of any element with its own text.

It also writes `<out>.png`, a full-resolution screenshot, which is the visual target.

| Option | Default | Notes |
|---|---|---|
| `--width` | 1440 | Below 768 it emulates a touch phone |
| `--height` | 900 | |
| `--depth` | 10 | |
| `--max` | 400 | Number of lines; raise it if the outline is cut off |
| `--url` | `http://localhost:3000/` | Use `http://localhost:3000/courses/<slug>` for another page |

If it reports `no element`, the selector is wrong or the server is down. The homepage section ids are in [2. Building a section or page](#2-building-a-section-or-page).

### 4. A good first prompt for Codex

> Read docs/claude-design-to-figma.md. Build the course detail page (`/courses/<slug>`, pick the GS Comprehensive course) in the Figma file as a new page "Course detail", desktop then mobile, reusing the existing components, text styles, colour variables and icons. Measure with .claude/scripts/section-measure.js. Do not change repository files. Report what you built and the height check.

## 8. Where the work stopped

15 Dec 2026: **UPSC syllabus is complete**, desktop (`164:9714`, 21,976px against 21,955) and phone (`164:11982`, 35,215 against 35,176), both within 0.1%.

15 Dec 2026: **Previous year papers is complete**, desktop (`158:48335`, 33,486px against 33,482) and phone (`158:69220`, 55,526 against 55,539: two subjects' three-line captions are a little short on phones). The cards are drawn at rest; the Download button shows only on hover on the site.

15 Dec 2026: **Fee structure is complete**, desktop (`150:9783`, 8,163px against 8,156) and phone (`150:11164`, 11,629 against 11,618). The fee tables are the live ones of that day; the phone tables are 600px wide and cut by the screen, as on the site.

15 Dec 2026: **About us is complete**, desktop (`145:7833`, 5,052px against 5,051, every section starting where the live one does) and phone (`145:8293`, 6,673 against 6,671). The values row shows the first panel open, as the page loads; the hero photograph is the live 1440×900 height (508px). Section/Faculty and Section/Contact us and their parts moved to the shared Components page.

15 Dec 2026: **Contact us is complete**, desktop (`136:7819`, 1,541px, as live) and phone (`136:8115`, 2,946 against 2,944). The desktop section is the live 1440×900 screen's height (804px under the header). The shared form's empty fields now look like the site's placeholders (38%), on the homepage too.

15 Dec 2026: **FAQs is complete**, desktop (`127:8678`, 3,668px, as live) and phone (`127:9204`, 4,521px against 4,524: the two-line questions are 0.3px short each). All questions are shown closed, as the page loads.

15 Dec 2026: **Courses is complete**, desktop (`124:12462`, 8,232px) and phone (`124:14619`, 8,820px), within 1px of the live page. Each page's components were moved onto the page itself and the "↪ Components" pages removed. The Hindi course titles use Mukta Bold (the site falls back to a system font there, slightly larger).

15 Dec 2026: **Upcoming batches is complete**, desktop (`115:12171`) and phone (`115:13723`). The batches and dates are the ones live on that day; the site drops a batch once its date passes. The two new family colours and six new text styles are not on the Colours and Typography specimen pages yet.

15 Dec 2026: **Course detail is complete**, desktop (`81:7981`) and phone (`81:8188`), header to footer. Both frames hold instances only. Nothing is half built.

**How the page joins up** (for the other course pages):
- The course column is 852 wide, with 60 on its left and 528 on its right, inside a 1440 frame. On phones the side padding is 21.45.
- The fee card (desktop) and the enrol bar (phone) are layers over the frame, placed where they sit on the first screen. On the site the fee card sticks, and the bar hides over the fee cards, the form and the footer.
- Full-width bands: How it helps, Schedule, Rank holders, Reviews, Related courses and Talk to us. A section before a band carries the space above it.

**Small differences from the live page:**
- A few paragraphs break their lines one word earlier or later, since Figma has no `text-wrap: pretty`. The line counts match.
- The language switch in the header and the WhatsApp button are not drawn on this page.
- The paper grain on the beige cards is a flat gradient.

**Left over:**
- There is no text style for the 36px / 26px section titles.

**Next:** see "Pages still to build" in [Status](#status). Sign in to Figma and start a new session (`create_session`) first.
