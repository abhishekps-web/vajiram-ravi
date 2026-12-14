# Site review, 9 Dec 2026 (staging, ab9ba96)

Read-only review: no code was changed. Each page was checked on the dev server (http://localhost:3000) at 1440×900 and at 390×844 (phone emulation). The checks were a headless-Chrome pass (console errors, failed requests, overflow, heading order, alt text, form labels, contrast, reveals that stay hidden, internal link status), screenshots of the whole page, and a reading of the source against the root `CLAUDE.md` and `components/CLAUDE.md`. Decisions dated in `components/CLAUDE.md` are not reported as bugs.

Severity: **high** = wrong information, a broken link or function, or a serious accessibility failure. **medium** = visible defect or rule break most visitors would notice. **low** = polish.

## Summary of top issues

The automated pass found the site technically clean: no JavaScript exceptions, no broken images, no missing alt text, no unlabelled form fields, no duplicate ids, and one h1 on every page at both widths. The real problems are wrong or contradictory **content and data**, **launch placeholders** still live, and a few **mobile layout** faults. The top issues, most important first:

1. **Prices disagree between pages** (F1, F2, CO1). StepUp Mentorship is ₹58,000 on /courses, ₹65,000 in the /fee-structure tables and ₹85,000 in that page's own FAQ. GS LIVE-Online is ₹1,60,000 on /courses and its course page but ₹1,80,000 on /fee-structure. `fee-structure.js` builds its tables from the old site's figures, not `course-finder.json`. Needs the client's figures, then one source.
2. **Broken menu link** (S1). Study materials › Daily current affairs goes to /current-affairs, a 404 since the page moved to /study-materials.
3. **The feedback widget ships to every page** (S2). fixh `widget.js` loads unconditionally, fails with a 500 on every page, and on phones covers the course pages' sticky "Enroll now" button.
4. **Placeholders that read as fact** (S8, C1, B1). "4.7 ★ (12,480 reviews)" beside "Read all 23 reviews"; "980,876 already enrolled"; invented batch dates on /upcoming-batches; one portrait for every topper. All deliberate for now, but they are launch blockers, and the invented ratings and counts are a consumer-protection risk.
5. **Target years contradict** (H1, C3). The homepage's SMART batch starts Jan 2027 for CSE 2026. The GS "Programme 2027" page plans everything for Prelims and Mains 2028 while its batch ticket says CSE 2027.
6. **Hero text waits for JavaScript** (P1, S7). The /upsc-previous-year-papers hero was blank for about 7s on the dev server: `TextPageHero` content is `.rv` and only shows once the heavy client page hydrates. This risks the 90-95 PageSpeed target.
7. **Floating buttons cover content on phones** (S3). The WhatsApp button (plus the widget) covers CTA arrows, table values and FAQ chevrons. At 1440 it covers the footer's last legal link.
8. **Side-index links point to the homepage** (F3, Q1). The in-page link rewrite turns `#toc=…` / `#topic=…` into `/#…` on /fee-structure, /faqs, /courses and the article pages. Clicks work, but new-tab, copy-link and no-JS go home. Fix: `data-local`.
9. **Mobile overflow**: the /popup-links CTA runs off the screen (PL1); /study-materials scrolls sideways by 3px (SM3); the /upsc-syllabus Download label runs into its icon (U1).
10. **Other things that look broken or misleading**: the EN / हिं toggle does nothing (S4); small orange caps labels are 2.70:1 (S17) and the Prelims ticket white text 3.66:1 (S18); stale content on /economic-survey ("2024") and /popup-links (2024 admission dates) (M1, PL2); /storybook and the duplicate /solomon-course-detail are indexable, with no robots or sitemap (S6, SO1); and the comparison page's brochure PDF is a 404 (SO2).

Totals: **11 high, 26 medium, 42 low** (some rows repeat a site-wide item under the page where it shows). Items 1, 4 and 5 need the client's figures; items 2, 3 and 8 are one-line fixes. Spelling ("enroll" / "Program") and the "five decades" wording are inconsistent across pages (S9, S10).

Not covered: the site-motion skill's `motion-check.js` was not run section by section (each interactive element's hover and focus was checked by its computed transition, and by eye on the screenshots); four of the course pages were sampled, not all; the production build and PageSpeed were not run, so the timings are the dev server's; Hindi-medium content, the static /toppers pages and the forms' submit path were not exercised.

---

## /fee-structure

Reviewed first, at the user's request. The automated pass found no overflow, no heading skips, no missing alt text and no unlabelled inputs at either width.

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| F1 | high | both | The page gives two prices for the StepUp Mentorship Programme 2027. Both tables say **₹65,000**, but the FAQ "How much does the … Mentorship Programme cost?" says **₹85,000**. The /courses card says **₹58,000**. | `lib/data/fee-structure.js` (`LIVE` row, `FEE_FAQ_LIVE` item 5); `course-finder.json` `courses-upsc-mentorship-program` | Get the correct figure from the client and use it in all three places. |
| F2 | high | both | The GS LIVE-Online programme is **₹1,80,000** here (online table and FAQ) but **₹1,60,000** on its /courses card (`course-finder.json`). The two pages disagree. | `lib/data/fee-structure.js` `LIVE[0].o`, `FEE_FAQ_LIVE`; `lib/data/course-finder.json` | Confirm with the client and make both pages use one source. |
| F3 | medium | both | The "On this page" links have `href="/#toc=offline"` etc.: the site-wide in-page link rewrite (off the homepage, `#…` becomes `/#…`) has turned them into homepage links. A normal click works because `SideIndex` calls `preventDefault`. Open in new tab, middle-click, copy link and no-JS all go to the homepage. The same happens on /faqs, /courses, /gs-postal-books and the article pages. | `components/ui/side-index.jsx:56` | Add `data-local` to the `cf-topic` link so the rewrite leaves it alone. |
| F4 | medium | both | The fixh feedback widget (`app/layout.jsx:68`) loads on every page, including production builds. Its comments call returns **500** (`fixh.vercel.app/api/widget/comments`), which logs a console error and a `[feedback] Error: Internal error` warning. Its round "N" launcher sits on top of the WhatsApp button at the bottom right. | `app/layout.jsx:68` | Load it only on staging or preview (an env flag), and move its launcher clear of `.wa`, or fix the 500. |
| F5 | medium | 390 | The floating WhatsApp/feedback buttons cover the right-hand column of the table cards (for example "30 weeks" on Mathematics, "26 weeks" on Master Course on PSIR Answer Writing) and the FAQ chevrons. At 1440 the WhatsApp button sits over the footer's "Grievance Redressal" link at the end of the page. | `.wa` tokens in `public/css/v49.css`; page bottom padding | Leave bottom room under the last content on phones (about 80px), or move the FAB up as it does for the GS books cart bar. |
| F6 | medium | both | The page's header comment says the tables follow `course-finder.json`, with the live page used "only to fill in". In fact `feeTables()` builds both tables from `LIVE` alone (line 170), which is why F1 and F2 happen. `FEE_FAQ` (the rewritten FAQ), `FEE_PAGE.help`, `.tones`, `.card`, `.modes`, `.note` and `.noun` are unused. | `lib/data/fee-structure.js:1-10, 155-170, 187` | Decide which source wins, update the comment, and delete the unused exports and keys. |
| F7 | low | both | The table head text (#8A6F5A on #FBF6EE, 12px caps) measures 4.34:1, below AA's 4.5:1. "Fee on request" and the "–" placeholders (#8A776A on white) measure 4.26:1. | `components/sections/fee-structure-page.jsx` `TH`, `T.noFee` span | Darken to about #7A6150 / #7A6A5E. |
| F8 | low | both | Copy problems in the official text (verbatim, so report them to the content team rather than editing): "Vajiram & Ravi Programmes **offers**" should be "offer"; US spellings "programs", "center" and "enroll" sit beside British "programme" and "enrol" (the help card's "with no pressure to enroll" is ours: `FAQ_PAGE.help.p` in `lib/data/faq.js`). The FAQ says "Prelims **Cum** Mains", the table "Prelims cum Mains". | `lib/data/fee-structure.js` `structure[2]`, `FEE_FAQ_LIVE`; `lib/data/faq.js:5,17,81` | Use "enrol" in our own copy; raise the rest with the content team. |
| F9 | low | both | The Hindi course names (स्टेपअप मेंटरशिप …, श्योर शॉट …) are drawn in Tiro Devanagari, a serif, on rows where every other name is Mukta 600 sans. The rows look like a different style. Mukta has a Devanagari set. | `NAME` in `fee-structure-page.jsx` (`:lang(hi)` → `--f-hi`) | In the table, keep Mukta for Hindi names, or load Mukta's Devanagari subset. |
| F10 | low | 390 | The chip row ("Offline fees · Online fees · About the fees · FAQs") cuts "FAQs" at the screen edge with no fade or other sign that it scrolls. | `.cf-side` chip list (course-finder.css) | Add an end fade mask, or let the last chip fit (shorter labels or less padding). |
| F11 | low | 1440 | The side index marks the section that is still underneath the header: "Online Classes" stays current while the "UPSC Coaching Fees Structure" heading is already near the top of the screen. | `SideIndex` active threshold | Move the trigger line nearer the top (about 30% of the screen). |
| F12 | low | 390 | The page is about 12,000px tall on a phone: about 75 table cards before the introduction and FAQs. | `fee-structure-page.jsx` | Consider collapsing each table after about 8 rows ("Show all 40 courses"), or Offline / Online tabs (tabs were tried and removed on 9 Dec, so only raise it with the user). |
| F13 | low | 1440 | One long name, "Political Science and International Relations (PSIR) Optional Coaching 2027", breaks with "2027" alone on the second line. | `lib/data/fee-structure.js` LIVE names | Use `text-wrap: balance` on `NAME`. |

What works: the h1 and h2 order is correct. Both tables have a caption, `scope` on the header cells and screen-reader labels on the phone cards. Every course link resolves (all 56 `/courses/<slug>` links return 200). The row hover and the link underline sweep work, and keyboard focus is visible. The reveals all finish (no stuck `.rv`). Each section heading uses the 36px block-title size by the user's 9 Dec call, not `--h2`.

Site-wide items seen from this page (repeated under their own heading below): the header and footer "Current Affairs" link goes to **/current-affairs, which returns 404** (there is no `app/current-affairs` route, though `lib/data/current-affairs.ts` exists). The footer's "Syllabus & Exam Pattern" goes to vajiramandravi.com/upsc-syllabus/ although this site has /upsc-syllabus. The footer says "Mentorship Program 2027" where the rest of the site says "Programme". The WhatsApp button's white label on #25D366 measures 1.98:1.

---

## Site-wide (header, footer, layout: every page)

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| S1 | high | both | The Study materials menu item "Daily current affairs" links to **/current-affairs, which is a 404**. That page was moved to /study-materials in c599629, and the menu link was not updated. | `lib/data/navigation.js:32` | Point it at `/study-materials`, or add a permanent redirect from /current-affairs (`public/_redirects`, `vercel.json`). |
| S2 | high | 390 | On course pages the feedback widget's round "N" launcher sits **on top of the sticky "Enroll now" button's arrow** in the phone dock. On every page it covers the WhatsApp button. Its comments call fails with a **500** on every page (console error and a `[feedback]` warning). | `app/layout.jsx:68` (fixh `widget.js`) | Load it only on staging or preview builds (an env flag), never in production, and give it an offset clear of `.wa` and the dock. |
| S3 | medium | 390 | The WhatsApp (and feedback) buttons cover content and CTAs at the bottom right: the arrow of "Get expert guidance" and "Find your course" (home), table durations (/fee-structure), FAQ chevrons, long CTA links. At 1440 the WhatsApp button covers the footer's "Grievance Redressal" link once the page reaches the bottom. | `.wa` tokens (`public/css/v49.css`), `components/layout/whatsapp-button.jsx` | Leave about 80px of bottom room under the last content block on phones, or hide or shrink the FAB while the footer is in view. |
| S4 | medium | both | The language toggle (EN / हिं) does nothing apart from changing its own pressed state (`initLangSwitch`, navigation-bar.jsx:364). A visitor who taps हिं gets no Hindi. | `components/layout/navigation-bar.jsx:32-35, 364` | Wire it to the Hindi site or pages, or hide it until a Hindi version exists. |
| S5 | medium | both | Every internal link is written without a trailing slash (`/courses`, `/faqs`, `/upcoming-batches` …) but the site serves with one, so **every navigation costs a 308 redirect** first. | `lib/data/navigation.js`, `footer.js`, links in `lib/data/*` | Write internal hrefs with the trailing slash (as the course and author links already do). |
| S6 | medium | both | No `robots.txt` and no sitemap. The internal pages /storybook and /solomon-course-detail are indexable, and the latter duplicates the GS course page (with its own rating, "4.5 · 23 reviews", and an older batch date, 24 Sep 2026). | `app/robots.js`, `app/sitemap.js` (missing); `app/solomon-course-detail`, `app/storybook` | Add `robots` and `sitemap`; set `robots: { index: false }` on /storybook and /solomon-course-detail, or delete the comparison route. |
| S7 | medium | both | Above-the-fold hero copy on the text pages (`TextPageHero`: /upsc-previous-year-papers, /disclaimer) and other `.rv` heroes is **invisible until the behaviours run**. On the dev server the PYQ hero (breadcrumb, h1, lede) appeared only **6.9s** after navigation (2.7s on /disclaimer). The heavy client `pyq-page.jsx` (57KB of paper data) delays hydration. This hurts LCP against the 90 to 95 PageSpeed target. | `components/sections/text-page.jsx` (hero `.rv`), `components/sections/pyq-page.jsx`, `lib/data/previous-year-papers.js` | Give hero text a CSS-only entrance (an animation that runs without JS, as `PageHero` does) and keep `.rv` for content below the fold; pass the paper list to a server component. |
| S8 | medium | both | Pricing and launch placeholders are still live: course ratings and review counts by family ("4.7 · 12,480 reviews", course-details.js:481 placeholders, VAJ-53) next to "Read all 23 reviews"; "**980,876 already enrolled**" under every fee card; the same placeholder portrait for every topper in the reel and record (user 2026-11-26); made-up batches on /upcoming-batches (`DUMMY_BATCHES`, user 2026-12-01); demo Kurukshetra covers. They are deliberate, but invented ratings and enrolment counts are a consumer-protection risk once public. | `lib/data/course-details.js:121, 481-484`; `lib/data/batches.js:320`; `components/sections/home/toppers-reel.jsx:6` | Track as launch blockers: replace with the client's real figures, or hide the rating line and the enrolled count until they arrive. |
| S9 | low | both | Spelling is mixed: "Enroll now", "enroll", "enrolled", "Mentorship Program 2027" (footer) beside "Programme" and "Enrol in five steps" elsewhere. | `lib/data/faq.js:5,17,81`, `course-details.js:97,119,812`, `hero.js:55`, `answer-sheets.js:93`, `batches.js` (ticket button), `footer.js` | Pick British "enrol" and "programme" (the site's house style) everywhere. |
| S10 | low | both | The institute's age is given four ways: "50+ Years of Experience" (home Why), "5+ decades" (hero intro), "nearly five decades" (about, FAQ), "over five decades" (fee page) and "five decades" (course page). 1976 to 2026 is 50 years. | `lib/data/why-choose.js:5`, `hero.js`, `about.js:66-68`, `faq.js:28`, `course-details.js:509,765` | Settle on one phrase ("50 years", or "since 1976") and use it everywhere. |
| S11 | low | both | Opening hours are written three ways: "Mon – Sat, 9 AM – 7 PM", "Mon – Sat, 9 am – 7 pm", "Monday to Saturday, 9 am to 7 pm". | `lib/data/contact.js`, `batches.js` (BATCHES_PAGE), home Programmes help card | Use one format. |
| S12 | low | both | The footer's "Syllabus & Exam Pattern" goes to vajiramandravi.com/upsc-syllabus/ although this site has /upsc-syllabus/. "Current Affairs" goes to the old site although /study-materials now exists. | `lib/data/footer.js` | Link the local pages. |
| S13 | low | both | The WhatsApp button's white label on #25D366 measures 1.98:1. | `.wa` in v49.css | Use the darker WhatsApp green (#128C7E) behind the text, or rely on the icon with an aria-label and no visible text. |
| S14 | low | 390 | Every chip row that scrolls sideways (/faqs, /courses, /upcoming-batches, /fee-structure, article pages) cuts its last chip at the screen edge with no fade or other sign that it scrolls. | `.cf-side` chip list, `public/css/course-finder.css` | Add a right-edge fade mask while the row can still scroll. |
| S15 | low | both | Breadcrumbs disagree: "Study material" (/study-materials, GS postal books data) vs "Study materials" (menu and the other pages); /answer-sheets is under "Toppers" in its crumb but lights "Study materials" in the header; Study materials is a link on some pages (now that /study-materials exists) and plain text on the magazine pages. | `PageHero` crumbs in each `lib/data/*` page copy; `initNavCurrent` | Use "Study materials" linked to /study-materials everywhere, and give /answer-sheets one parent. |
| S16 | low | both | Page `<title>` formats differ: "Disclaimer - Vajiram and Ravi" vs "… \| Vajiram & Ravi IAS Institute" on the rest. | `lib/data/disclaimer.js` title | Use the site's "\| Vajiram & Ravi IAS Institute" suffix. |
| S17 | medium | both | Caps labels in the system orange #E57512 on the cream grounds measure **2.70:1** at 12px (course Schedule phase labels "Phase 1 · Foundation" …, the magazine "How to use" pass labels), 3.05:1 on white ("Latest issue"). AA needs 4.5:1. components/CLAUDE.md notes this was raised with the user. | caps label classes in `components/sections/course/course-schedule.jsx`, `components/sections/magazine/magazine-sections.jsx`, `magazine-hero.jsx` | Use the darker brand #C2410C (5.1:1 on cream) for small caps text and keep #E57512 for large text and graphics. |
| S18 | medium | both | White text on the Prelims ticket head (#B47A20) measures **3.66:1** at 11.5-14px ("Batch starts", the month), on the homepage Batches and /upcoming-batches. The ticket's "Prelims" kicker in the same gold on white is 3.66:1 too. | `BFAM` / `BATCH_GROUPS` colours, `lib/data/batches.js`; `components/ui/batch-card.jsx` | Darken the Prelims tone to about #8F5F14. |
| S19 | low | both | The card meta labels "Batch starts", "Batch started" and "On Amazon" are 10px grey #8A776A on white (4.26:1). That is both below AA and below a readable size. | `.cf-card` small labels, `public/css/course-finder.css`; `components/ui/course-card.jsx` | 11-12px and #7A6A5E. |
| S20 | low | 390 | Cards that start off-screen in phone swipe rows keep `.rv` without `in` until they are swiped into view (course page reviews and proof rows, /gs-postal-books book rails, /answer-sheets folders, /about leadership list). This is expected if they reveal on swipe; check that a fast fling doesn't show blank cards. | the rail reveal observer (`lib/motion/`), rail items with `.rv` | Reveal rail items when their row enters the screen, not each card. |

---

## / (homepage)

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| H1 | high | both | The Batches ticket "SMART" (SMART Current Affairs Programme 2026) starts **17 Jan 2027** but targets **CSE 2026**, whose Prelims were in May 2026. "GS Comprehensive" starts 29 Jan 2027 and targets CSE 2027, while the GS course page plans every phase towards Prelims and Mains **2028** (see C3). | `lib/data/batches.js:12-15` | Confirm the targets with the client; fix the SMART row (CSE 2027). |
| H2 | medium | 390 | The WhatsApp and feedback buttons cover the arrow disc of "Get expert guidance" (Programmes help card) and "Find your course" (closing card). | S2/S3 | See S2/S3. |
| H3 | medium | both | The h1 band and the Why section repeat the same SEO line: "Best IAS Coaching in Delhi, India" (hero intro) and "50+ Years of Experience: The Best IAS Coaching in Delhi, India" (Why). | `lib/data/hero.js`, `lib/data/why-choose.js:5` | Keep the phrase in one heading only. |
| H4 | low | both | The Batches tickets say "Enroll now" (US spelling; see S9). The Talk to us intro says "no pressure to enroll". | `lib/data/batches.js`, `lib/data/talk-to-us.js` | "Enrol now". |
| H5 | low | both | The Toppers reel and the record list show one placeholder portrait for all 26 rank holders (deliberate, user 2026-11-26). It reads as a bug to a first-time visitor. | `components/sections/home/toppers-reel.jsx:6`, toppers-record | Swap in the real portraits already in `lib/data/toppers.js` (`src`) before launch. |
| H6 | low | both | The topper names in the Toppers reel are `h4` straight under the section's `h2` (h2 → h4 skip). | `components/sections/home/toppers-reel.jsx:22` | Make them `h3`, or plain text with the screen-reader suffix. |

## /about

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| A1 | low | both | The page says "Nearly five decades of experience" while the homepage says "50+ Years" (S10). | `lib/data/about.js:66-68` (official copy) | Raise with the content team; align with S10. |
| A2 | low | both | "Excellence in Civil Services Examination coaching." is centred on desktop but left-aligned on phones, unlike every other centred section title on the page. | about section heading classes | Keep the phone heading centred, or document it as deliberate. |

## /courses

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| CO1 | high | both | The cards' fees disagree with /fee-structure: GS LIVE-Online is ₹1,60,000 here and ₹1,80,000 there; StepUp Mentorship is ₹58,000 here and ₹65,000 there (₹85,000 in the fee FAQ). See F1/F2. | `lib/data/course-finder.json` vs `lib/data/fee-structure.js` | One source for fees. |
| CO2 | low | both | Every course in some categories carries the same status chip ("New 11" on all 11 Mains test series, "New 6" on all 6 mentorship cards), so the chip doesn't help anyone choose. | `components/sections/CourseFinder.jsx` status chips | Show a status chip only when it differs within the group. |

## /courses/&lt;slug&gt; (sampled: upsc-gs-course, upsc-csat-online-course, upsc-optional-subject-courses-law-classes, upsc-mains-test-series)

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| C1 | high | both | The hero says "4.7 ★ (12,480 reviews)" while the Reviews block offers "Read all 23 reviews". Under the fee card: "Starts Dec 28 · **980,876 already enrolled**". Both figures are placeholders (course-details.js:121, 481-484) and contradict each other. | `lib/data/course-details.js:121, 481-484` | Hide the rating count and the enrolled line until the client gives real figures (S8). |
| C2 | high | 390 | The feedback widget launcher covers the phone dock's "Enroll now" arrow (S2). | `app/layout.jsx:68` | See S2. |
| C3 | medium | both | The GS course page plans for **CSE 2028** ("from the first class to Mains 2028", "Before Prelims 2028", "Aiming for CSE 2028", FAQ "UPSC GS Course 2028") while the same programme is named "…Programme 2027", its batch ticket targets "UPSC CSE 2027" and /solomon-course-detail says "For UPSC CSE 2027". | `lib/data/course-details.js:588-594, 683, 696, 704-706, 729` | Confirm the target year with the client and make the course name, tickets and page copy agree. |
| C4 | medium | both | The GS Classroom lede says "over 11 months **or 2 years**" (the family line) on the 11-month programme's own page. | `course-details.js` / course family `line` | Use the course's own duration in its lede. |
| C5 | low | 1440 | The sticky section tabs keep "Curriculum" highlighted while the instructors, rank holders and "Straight from the toppers" blocks pass, because those blocks have no tab of their own. | `components/sections/course/course-tabs.jsx` | Map those blocks to the nearest tab ("Reviews" or a "Results" tab), or end Curriculum's range at the Yellow Books. |
| C6 | low | 390 | On phones the hero shows "‹ Back" in place of the breadcrumb, while every other inner page keeps its breadcrumb on phones. | `components/sections/course/hero.jsx` | Keep the breadcrumb, or document the choice. |
| C7 | low | both | On courses whose fee card has batches (law optional, mains test series) "Choose your batch" is an `h4` right after the page's `h2` (h2 → h4 skip). | `components/sections/course/fee-card.jsx` | `h3`, or a `p` styled as a label. |

## /upcoming-batches

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| B1 | high | both | Most tickets are **made-up batches** (`DUMMY_BATCHES`, "Not real dates", user 2026-12-01), for example two "Sociology Optional 2027 - December Batch" tickets on 14 and 20 Dec. Visitors will register for dates that don't exist. | `lib/data/batches.js:320-322, 66` | Remove `DUMMY_BATCHES` from `upcomingBatches()` before launch. |
| B2 | low | both | "Enroll now" on every ticket (S9). | `components/ui/batch-card.jsx` / data | "Enrol now". |

## /faqs

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| Q1 | medium | both | The topic index links are `/#topic=…` after the in-page link rewrite: open in new tab or copy link goes to the homepage (F3). | `components/ui/side-index.jsx:56` | `data-local` on the link. |
| Q2 | low | both | "Still have a question? … with no pressure to enroll." (S9). | `lib/data/faq.js:17` | "enrol". |

## /contact-us

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| CU1 | — | both | No page-specific issues. No console errors, no overflow; every field has a label; the cards' hover and focus lift works. The site-wide items (S2, S3, S9) apply. | — | — |

## /study-materials (current affairs study material; was /current-affairs)

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| SM1 | high | both | The old URL /current-affairs is a 404 and the menu still links there (S1). | `lib/data/navigation.js:32`; redirects | Redirect it and update the link. |
| SM2 | low | both | The crumb says "Study material" (singular); the menu and other pages say "Study materials" (S15). The h1 "Current Affairs 2026 Study Material" doesn't match the menu label "Daily current affairs". | `lib/data/current-affairs.ts` crumbs/h1 | Align the labels. |
| SM3 | medium | 390 | The resources grid (`ul.sm__grid.sm__grid--res`) spans −3px to 393px on a 390px screen, so the **whole page scrolls sideways by 3px**. | `ul.sm__grid--res` (study-materials sheet) | Remove the negative margin, or put `overflow-x: clip` on the section. |

## /upsc-study-materials/infographics and /prelims-quick-revision

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| I1 | low | both | The card titles under the covers use "Civilization" (Indus Valley Civilization) where the cover says "Civilisation". The rest of the site uses British spelling. | `lib/data/infographics.js` | "Civilisation". |
| I2 | low | both | The PDFs open through Google's viewer because the CDN serves `binary/octet-stream`. This is documented; the real fix is outside the code. | DigitalOcean bucket | Ask V&R to set `Content-Type: application/pdf` on the PDFs (components/CLAUDE.md already says so). |

## /upsc-study-materials/&lt;magazine&gt; (monthly-current-affairs-magazine, yojana-magazine-pdf, kurukshetra-magazine-pdf, analyst-newspaper-analysis, economic-survey, gs-mains-probable)

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| M1 | medium | both | /economic-survey's h1 is "Economic Survey **2024**" and its latest issue is 2023-24 (released 22 Jul 2024). The 2024-25 and 2025-26 surveys are out (Jan 2025, Jan 2026), so the page looks two years stale. Its "latest" PDF is 0.4 MB. | `lib/data/magazines.js:712-743` | Ask the content team for the 2024-25 and 2025-26 survey PDFs and highlights; until then drop the year from the h1. |
| M2 | low | both | The Kurukshetra archive uses the design team's demo covers for all 105 issues (deliberate, user 2026-12-09). | `lib/data/magazines.js` | Real covers before launch. |

## /gs-postal-books

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| G1 | medium | both | 16 of the 20 prices are marked `estimate: true` (placeholders from the static page) but are shown as real "On Amazon ₹350" prices. | `lib/data/gs-postal-books.js` (`GS_BOOKS`) | Confirm against Amazon, or hide the price where `estimate` is set. |
| G2 | low | both | The editions are mixed (World History 2027 edition beside Art & Culture 2026 edition) under one "postal books" set. | `GS_BOOKS` | Confirm with the client that both editions are current. |

## /answer-sheets

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| AS1 | low | both | The breadcrumb is Home › Toppers › Answer sheets, but the header lights "Study materials" (S15). | `lib/data/answer-sheets.js` crumbs; `STUDY_MENU` | Give the page one parent. |
| AS2 | low | both | Every folder card shows the same placeholder avatar. | `components/sections/answer-sheets-page.jsx` | Use the topper portraits from `lib/data/toppers.js` where the name matches. |
| AS3 | low | both | "Still unsure how to use these? … no pressure to enroll." (S9). | `lib/data/answer-sheets.js:93` | "enrol". |

## /upsc-previous-year-papers

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| P1 | high | both | The hero (breadcrumb, h1 "UPSC Previous Year Question Paper, Prelims & Mains PYQ's PDF", lede) is **blank for about 7s** after load on the dev server, because it is `.rv` and waits for the behaviours, which wait for the heavy client component to hydrate (S7). Both screenshot passes caught an empty beige band. | `components/sections/text-page.jsx` (`TextPageHero`), `components/sections/pyq-page.jsx` | A CSS-only entrance on the hero, and render the paper list on the server. |
| P2 | low | both | The h1 says "PYQ's" (an apostrophe in a plural). | `lib/data/previous-year-papers.js` | "PYQs" (if the official copy has it, report it to the content team). |

## /disclaimer

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| D1 | low | both | The h1 is "Disclaimer" but the only section is "Grievance Redressal". The footer's "Grievance Redressal" link should come here; check where it goes. | `lib/data/disclaimer.js`, `lib/data/footer.js` | Retitle the page or add the disclaimer text. |
| D2 | low | both | The title "Disclaimer - Vajiram and Ravi" breaks the site's title format (S16). | `lib/data/disclaimer.js` | "Disclaimer \| Vajiram & Ravi IAS Institute". |

## /upsc-syllabus

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| U1 | medium | 390 | In the two PDF cards the xs "Download" button's label runs into its arrow disc (no gap). It also uses an arrow where /economic-survey and /upsc-previous-year-papers use a download icon. | `components/sections/article-page.jsx` (files block), `ARTICLE_PAGE.downloadBtn` | `iconEnd="download"`, and check the xs size's label padding on phones. |
| U2 | low | both | The Interview syllabus list jumps h2 → h4 ("1. DAF and Personal Background"). The table head (#8A6F5A on #FBF6EE) is 4.34:1. | `lib/data/articles/upsc-syllabus.json` (h4 blocks), article table `th` classes | Use h3 for those items; darken the table head text (as F7). |

## /popup-links

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| PL1 | medium | 390 | The CTA "View the General Studies Prelims Cum Mains Programme" does not wrap and **runs off the right edge** of the screen (also "View the General Studies 2 Years PCM Fledgling Programme"). | `components/sections/article-page.jsx` (`cta` block, link Button) | Let the link Button's label wrap (`white-space: normal`, `text-wrap: balance`) in article CTAs. |
| PL2 | medium | both | The content is stale: "Date of Commencement: 13th March 2024", "14th April 2024", "Admission Open". In Dec 2026 that tells visitors that admissions from 2024 are open. | `lib/data/articles/popup-links.json` (official copy) | Ask the content team for current dates, or remove the dates. |

## /accomodation-pg-near-vajiram

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| AC1 | low | both | The URL keeps the official misspelling "accomodation" (deliberate, to match the official URL). | — | When the site replaces the official one, add /accommodation-pg-near-vajiram with a redirect to it. |

## /author/vajiram-content-team

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| AU1 | low | both | The crumb "Authors" is plain text (there is no authors index), so the trail has a dead middle step. | `lib/data/authors.js` crumbs | Drop the middle crumb: Home › Vajiram Content Team. |

## /storybook

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| SB1 | medium | both | The internal brand book is public and indexable (S6). | `app/storybook/page.jsx` | `robots: { index: false }`, or password-protect it on production. |

## /solomon-course-detail

| # | Sev | Viewport | Issue | Where to fix | Suggested fix |
|---|---|---|---|---|---|
| SO1 | medium | both | A comparison copy of the GS course page is live at its own URL with different facts: rating 4.5 · 23 reviews (vs 4.7 · 12,480), batch starts 24 Sep 2026 (vs 28 Dec 2026), a slash-style breadcrumb "Home / Courses /" unlike every other page. Search engines will index both. | `app/solomon-course-detail/page.tsx` | Delete the route once compared, or `noindex` it now. |
| SO2 | medium | both | The brochure link requests **/pdf/sure-shot-2027-brochure.pdf, which is a 404** (console error and a failed request at both widths). | `components/solomon-course-detail/*` (brochure href), `public/pdf/` | Add the file or remove the link (moot if the route is deleted). |

## 404 (app/not-found.jsx)

No issues found. "This page is not on the syllabus", Back to home, the header and footer all render.
