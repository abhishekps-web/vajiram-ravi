import { ABOUT_WHO, ABOUT_STORY, ABOUT_VALUES } from './about.js';
import { REASONS } from './why-choose.js';

export const STORYBOOK_META = {
  title: 'Storybook | Vajiram & Ravi IAS Institute',
  description: 'Everything that makes the Vajiram & Ravi website: the institute behind it, the brand, the design tokens, the motion and how it is built.',
};

export const STORYBOOK_HEAD = {
  title: 'Storybook.',
  lede: 'Everything that makes the Vajiram & Ravi website, from the institute to the code. How it looks, how it moves and how it is built, in one place for everyone who works on it.',
  caption: 'Vajiram & Ravi, since 1976',
  index: 'On this page',
};

export const STORYBOOK_GROUPS = [
  { id: 'narrative', label: 'Narrative' },
  { id: 'design', label: 'Design' },
  { id: 'development', label: 'Development' },
];

export const STORYBOOK_CHAPTERS = [
  { id: 'institute', group: 'narrative', label: 'The institute' },
  { id: 'values', group: 'narrative', label: 'Values' },
  { id: 'journey', group: 'narrative', label: 'The journey' },
  { id: 'motifs', group: 'narrative', label: 'The motifs' },
  { id: 'logo', group: 'design', label: 'Logo' },
  { id: 'colour', group: 'design', label: 'Colour' },
  { id: 'type', group: 'design', label: 'Typography' },
  { id: 'spacing', group: 'design', label: 'Spacing and grid' },
  { id: 'icons', group: 'design', label: 'Iconography' },
  { id: 'motion', group: 'design', label: 'Motion' },
  { id: 'components', group: 'design', label: 'Components' },
  { id: 'stack', group: 'development', label: 'Stack' },
  { id: 'pages', group: 'development', label: 'Pages' },
  { id: 'catalogue', group: 'development', label: 'Section catalogue' },
  { id: 'workflow', group: 'development', label: 'Tools and workflow' },
];

export const SB_INSTITUTE = {
  title: 'The institute',
  lead: ABOUT_WHO.intro,
  story: ABOUT_STORY.body[0],
  facts: [
    { fig: '1976', text: 'Founded in New Delhi by Prof. P. Velayutham' },
    { fig: '3', text: 'Stages of the UPSC exam, all taught under one roof' },
    { fig: '10/10', text: 'Top ten ranks in CSE 2025 prepared with us' },
  ],
};

export const SB_VALUES = {
  title: 'Values',
  lead: ABOUT_VALUES.intro,
  items: ABOUT_VALUES.items.map(({ title, text }) => ({ title, text })),
};

export const SB_JOURNEY = {
  title: 'The journey',
  lead: 'Every aspirant walks the same three stages, and the site is built around them: the programmes, the batches and the toppers all say which stage they belong to.',
  stages: [
    { n: '01', name: 'Prelims', line: 'The screening test.', text: 'Two objective papers, General Studies and CSAT, that decide who goes on to write the Mains.' },
    { n: '02', name: 'Mains', line: 'The written examination.', text: 'Nine descriptive papers: the essay, four General Studies papers, two on the optional subject and two qualifying language papers.' },
    { n: '03', name: 'Interview', line: 'The Personality Test.', text: 'A conversation with a UPSC board that completes the rank, and the step before the service.' },
  ],
  after: 'and then the service: IAS, IFS, IPS and the Central Services',
};

export const SB_MOTIFS = {
  title: 'The motifs',
  lead: 'The site borrows its ornament from Indian craft rather than from stock UI: lattice screens, temple cartouches, block-print butis. Each is drawn as a line or a tile, quiet enough to sit behind text.',
  items: [
    { name: 'Jaali', src: '/assets/img/patterns/bg-jaali.svg', tile: true, text: 'The carved stone lattice. A 36px tile under the header, the hero and Programmes (--ground-jaali), and under the beige sections.' },
    { name: 'Cartouche', src: '/assets/img/brand/cartouche-brand.svg', text: 'The pointed badge that holds every eyebrow. Brand orange, or dark brown on Toppers and Talk to us.' },
    { name: 'Mandala', src: '/assets/img/patterns/mandala.svg', text: 'The ring behind the logo in the intro, capped at 88% of the screen height.' },
    { name: 'Lotus', src: '/assets/img/brand/lotus-line.svg', text: 'Drawn in a single line, rising behind the closing call to action, and faint in the corner of every batch ticket.' },
    { name: 'Buti', src: '/assets/img/about/butta.svg', text: 'The small block-print flower in Programmes. Notes and lists take the brand diamond.' },
    { name: 'Kinari', src: '/assets/img/patterns/kinari.svg', tile: true, strip: true, text: 'The woven sari border along the foot of the intro’s curtain as it lifts.' },
  ],
};

export const SB_LOGO = {
  title: 'Logo',
  lead: 'The emblem (a tick that is also a V and an R, rising out of a sun, over a ribbon with the name) and the wordmark beside it. The header and footer set them as two images so each can be sized on its own: the wordmark at 47.6% of the emblem’s height.',
  lockups: [
    { name: 'On white', note: 'the full colour logo', src: '/assets/img/brand/logo.webp', w: 520, h: 122, ground: 'white' },
    { name: 'On brand', note: 'the white logo', src: '/assets/img/brand/logo-white.webp', w: 520, h: 122, ground: 'brand' },
  ],
  parts: [
    { name: 'Emblem', note: 'the header’s, 52px tall', src: '/assets/img/brand/logo-emblem.webp', w: 222, h: 227 },
    { name: 'Wordmark', note: '47.6% of the emblem’s height', src: '/assets/img/brand/logo-text.webp', w: 707, h: 127 },
  ],
  rules: [
    ['Header', 'The emblem 52px tall (49px under 1024px, 41px on phones), the wordmark beside it; it grows 3% on hover.'],
    ['Footer', 'The mark 72px tall (112px on phones) over the wordmark; it turns 8° on hover.'],
    ['Favicon', 'The emblem alone (emblem.png).'],
  ],
  downloads: [
    { label: 'Logo, full colour', file: '/assets/img/brand/logo.png', meta: 'PNG · 966 × 227' },
    { label: 'Logo, white', file: '/assets/img/brand/logo-white.png', meta: 'PNG · 966 × 227' },
    { label: 'Emblem', file: '/assets/img/brand/emblem.png', meta: 'PNG · 222 × 227' },
  ],
};

export const SB_COLOUR = {
  title: 'Colour',
  lead: 'Saffron and terracotta on warm paper. The oranges carry every action and accent; the inks are warm, never pure black; the grounds are creams and a beige, never pure white behind a section. Click a swatch to copy it.',
  groups: [
    {
      name: 'Brand',
      items: [
        { token: '--brand', hex: '#C2410C', use: 'Eyebrows, links, focus rings, the end of the button gradient' },
        { token: '--brand-d', hex: '#A8380A', use: 'Pressed and deep states' },
        { token: '--flame', hex: '#E85020', use: 'The middle of the button gradient' },
        { token: '--sun', hex: '#F57523', use: 'Warm highlights' },
        { token: '--haldi', hex: '#E8920C', use: 'Turmeric: gold accents' },
        { token: '--marigold', hex: '#FEAA1C', use: 'Top-ten badges, stars' },
      ],
    },
    {
      name: 'Ink',
      items: [
        { token: '--ink', hex: '#1E1A17', use: 'Headings', dark: true },
        { token: 'dark eyebrow', hex: '#2B1206', use: 'The dark cartouche, the selected tab on Toppers and Life at V&R', dark: true },
        { token: '--body', hex: '#4A4A4A', use: 'Body copy and intros', dark: true },
        { token: '--muted', hex: '#6B6B6B', use: 'Captions and meta', dark: true },
      ],
    },
    {
      name: 'Grounds',
      items: [
        { token: '--ivory', hex: '#FFF9F1', use: 'Cards on cream' },
        { token: 'jaali ground', hex: '#FFFAF3', use: 'Header, hero, Programmes, sticky bars' },
        { token: '--hero-beige', hex: '#F3E8D6', use: 'Toppers, Life at V&R, the faculty details' },
        { token: '--sand', hex: '#FFF2E6', use: 'Soft fills' },
        { token: '--peach', hex: '#FFE1C7', use: 'Hover fills' },
        { token: '--line', hex: '#F7DCC5', use: 'Hairlines on cream' },
      ],
    },
  ],
  gradient: { name: 'The button gradient', css: 'linear-gradient(135deg, #F06A2C 0%, #E85020 45%, #C2410C 100%)', token: '--btn-brand-grad' },
};

export const SB_TYPE = {
  title: 'Typography',
  lead: 'A serif for what is read as a headline, a Devanagari-ready sans for everything read at length, and a few specialists for small jobs. Newsreader and Mukta do almost all of the work.',
  families: [
    { name: 'Newsreader', role: 'Headings, the footer tagline, link buttons', weights: '300 to 600, italic', sample: 'Aa', font: '"Newsreader", Georgia, serif' },
    { name: 'Mukta', role: 'Body, intros, buttons, forms', weights: '400 to 700', sample: 'Aa', font: '"Mukta", sans-serif' },
    { name: 'Geist', role: 'The eyebrow in its cartouche', weights: '500, capitals', sample: 'Aa', font: '"Geist", sans-serif' },
    { name: 'Tiro Devanagari Hindi', role: 'Hindi: the language switch, Hindi programmes', weights: '400, italic', sample: 'अ', font: '"Tiro Devanagari Hindi", serif' },
  ],
  specialists: [
    ['Caveat', 'Handwriting: the postcards in Success stories and the Talk to us form'],
    ['Hanken Grotesk', 'The closing section’s small print'],
    ['Google Sans', 'Only inside the Google Play badge, as Google sets it'],
  ],
  scale: [
    { name: 'Section title', size: '60px → 40px on phones', spec: 'Newsreader 400, line height 1.02, tracking −0.02em', sample: 'Programmes for every stage of UPSC.', cls: 'sb-ts sb-ts--h2' },
    { name: 'Card title', size: '24px', spec: 'Newsreader 500', sample: 'General Studies Foundation', cls: 'sb-ts sb-ts--h3' },
    { name: 'Intro', size: '16.5px', spec: 'Mukta 400, line height 1.55', sample: 'Classroom and LIVE-Online programmes for Prelims, Mains and the Interview.', cls: 'sb-ts sb-ts--intro' },
    { name: 'Body', size: '17px', spec: 'Mukta 400, line height 1.5', sample: 'Every subject is taught by specialists, so aspirants build a clear understanding of the syllabus.', cls: 'sb-ts sb-ts--body' },
    { name: 'Small', size: '14.5px', spec: 'Mukta 400, line height 1.5', sample: 'Monday to Saturday · 9 am – 7 pm', cls: 'sb-ts sb-ts--small' },
    { name: 'Eyebrow', size: '12px', spec: 'Geist 500, capitals, tracking 0.08em', sample: 'Why Vajiram & Ravi?', cls: 'sb-ts sb-ts--eyebrow' },
    { name: 'Handwriting', size: '22px', spec: 'Caveat 500', sample: 'The test series made me write every day.', cls: 'sb-ts sb-ts--hand' },
  ],
};

export const SB_SPACING = {
  title: 'Spacing and grid',
  lead: 'One rhythm for every section, set once in v49.css and applied by SectionWrapper. A section never sets its own padding: it picks a size.',
  diagram: { gap: '--sec-y', head: '--hd-lbl', intro: '--hd-in', content: '--hd-gap' },
  stats: [
    { k: 'Between sections', v: '64 → 90px', token: '--sec-y' },
    { k: 'Content column', v: '1440px', token: '--site-w' },
    { k: 'Side gutter', v: '16 → 60px', token: '--px' },
  ],
  tokens: [
    ['--sec-y', 'clamp(64px, 6.25vw, 90px)', 'Above and below every section; half on top for a light section after a light one.'],
    ['--hd-lbl', '16px', 'Eyebrow to heading.'],
    ['--hd-in', '16px', 'Heading to intro.'],
    ['--hd-gap', '12px', 'Heading block to the section’s content.'],
    ['--px', 'clamp(16px, 5.5vw, 60px)', 'The side gutter; beyond 1440px it grows to centre the column. Section grounds stay full-bleed.'],
    ['--card-gap', 'clamp(14px, 2vw, 28px)', 'Between cards and tickets in a grid or rail.'],
    ['--hero-peek', '176px', 'How much of Programmes the first screen always shows under the hero.'],
  ],
  radii: [
    { token: '--r-form', v: '4px', use: 'Fields' },
    { token: '--r-card', v: '8px', use: 'Cards' },
    { token: '--r-box', v: '16px', use: 'Panels' },
    { token: '--btn-radius', v: '999px', use: 'Buttons, pills' },
  ],
  sizes: [
    ['(none)', '--sec-y / --sec-y', 'A standard section'],
    ['compact', '65% / 65%', 'Most homepage sections: the page is meant to be short'],
    ['tight', '50% / full', 'A light section after another light one'],
    ['half', '33% / 33%', 'A small, single-card section (Contact us)'],
    ['noBottom', '– / 0', 'Runs straight into the next section'],
    ['bleed', 'sides 0', 'Art that reaches the screen edges (never a carousel)'],
  ],
};

export const SB_ICONS = {
  title: 'Iconography',
  lead: 'Two families. The reasons in Why Vajiram & Ravi are drawn for the site on a 48 grid in one brand-orange line, round at the ends, with two small rays at the top right. Everything in the interface (phone, mail, map pin, clock) is Lucide, at the same stroke as the text beside it.',
  drawn: REASONS.map(r => ({ key: r.icon, name: r.t })),
  spec: ['48 × 48 grid, shown at 30px', 'Line 3, round caps and joins', 'Two rays, top right'],
  ui: [
    { key: 'arrow', name: 'arrow' },
    { key: 'arrow-left', name: 'arrow-left' },
    { key: 'chevron', name: 'chevron' },
    { key: 'close', name: 'close' },
  ],
};

export const SB_MOTION = {
  title: 'Motion',
  lead: 'The client asked for every section and every element to move, so nothing on the site appears or answers without motion. It is kept subtle: one entrance per element, one or two hover effects per card, transforms and opacity only, and nothing moves at all under reduced motion.',
  curves: [
    { token: '--ease', value: 'cubic-bezier(.2, .7, .2, 1)', use: 'The default: reveals and hovers' },
    { token: '--ease-out', value: 'cubic-bezier(.22, 1, .36, 1)', use: 'Things arriving' },
    { token: '--ease-in-out', value: 'cubic-bezier(.65, 0, .35, 1)', use: 'Things travelling' },
    { token: '--btn-roll', value: 'cubic-bezier(.7, 0, .2, 1)', use: 'The button label roll, rule sweeps' },
    { token: '--spring', value: 'cubic-bezier(.34, 1.4, .5, 1)', use: 'A little overshoot, sparingly' },
  ],
  play: 'Play the curves',
  rules: [
    ['Hover', '.25 – .5s'],
    ['Reveal', '.6 – .9s, rising 18px'],
    ['Stagger', '60 – 110ms per item'],
    ['Lift', 'at most 6px'],
    ['Image zoom', 'at most 1.06'],
  ],
  primitives: [
    ['.rv', 'Reveal on scroll. Stagger with style --d: .05s, .15s, .25s …'],
    ['.rise', 'A grid whose children rise in one by one (lib/motion/rise.js gives each its --i).'],
    ['.fx', 'A section’s entrance and the scroll-focus fade (the MAP in lib/motion/page-motion.js).'],
    ['Lenis', 'Smooth scrolling (lib/motion/scroll.js); data-lenis-prevent on anything that scrolls on its own.'],
    ['offscreen-pause', 'Pauses the CSS animations of sections that are off screen.'],
  ],
  replay: 'Replay the reveal',
  demo: ['Eyebrow', 'A heading rises in', 'then its intro, a beat later', 'then the content.'],
};

export const SB_COMPONENTS = {
  title: 'Components',
  lead: 'Shared pieces live in components/ui and are reused, never copied. Every button on the site is the Button component (or buttonHTML() in a behaviour); a section may place a button but never restyle it.',
  buttons: {
    title: 'Buttons',
    note: 'Hover them: the label rolls and the arrow swaps.',
    variants: [
      { variant: 'primary', label: 'Enroll now', iconEnd: 'arrow' },
      { variant: 'secondary', label: 'View course', iconEnd: 'arrow' },
      { variant: 'outline', label: 'All batches', iconEnd: 'arrow' },
      { variant: 'white', label: 'Download', iconEnd: 'arrow' },
      { variant: 'ghost', label: 'Read more' },
      { variant: 'link', label: 'View all toppers' },
    ],
    sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    states: [
      { label: 'Disabled', props: { disabled: true } },
      { label: 'Loading', props: { loading: true, loadingLabel: 'Sending' } },
      { label: 'Flat', props: { shadow: false } },
    ],
    icons: ['arrow', 'chevron', 'close'],
  },
  labels: {
    title: 'Eyebrows',
    note: 'SectionLabel: brand orange everywhere; dark brown only on Toppers and Talk to us.',
    items: [{ tone: 'brand', text: 'Our programmes' }, { tone: 'dark', text: 'CSE 2025 results' }],
  },
  shared: {
    title: 'Shared pieces',
    items: [
      ['SectionWrapper', 'components/ui/section-wrapper.jsx', 'The outer shell of every section: rhythm, gutter, heading spacing.'],
      ['SectionLabel', 'components/ui/section-label.tsx', 'The eyebrow in its cartouche.'],
      ['Button', 'components/ui/button.tsx', 'Every button and button-styled link. Look in public/css/buttons.css. A toggle can give its disc its own two icons (discIcons) and roll to another word (rollLabel), as Add to cart / Added / Remove on /gs-postal-books.'],
      ['PageHero', 'components/ui/page-hero.jsx', 'The head of every inner page: breadcrumb, eyebrow, title, lede.'],
      ['FaqSection', 'components/ui/faq.jsx', 'Every FAQ: the question, the list, topic tabs, the counsellor buttons and the split sheet.'],
      ['BatchCard', 'components/ui/batch-card.jsx', 'The batch ticket, on the homepage and /upcoming-batches.'],
      ['TalkForm', 'components/ui/talk-form.jsx', 'The counsellor form, written on paper: in Talk to us, the Let’s talk modal and /contact.'],
      ['Tabs', 'components/ui/tabs.jsx', 'Every tab bar: the sand bar and its sliding pill.'],
      ['Rail', 'components/ui/rail.jsx', 'The horizontal card rail with arrows in the gutter and dots on phones.'],
      ['CircularCarousel', 'components/ui/circular-carousel.tsx', 'The cylinder carousel of the faculty.'],
      ['FilterBar, SideIndex', 'components/ui/filter-bar.jsx, side-index.jsx', 'The sticky filters and section index of /courses, /upcoming-batches, /gs-postal-books and this page. With no filters the bar is search only (no phone filter button).'],
      ['Dialog', 'components/ui/dialog.jsx', 'Modals, on the native <dialog>.'],
    ],
  },
};

export const SB_STACK = {
  title: 'Stack',
  lead: 'A statically exported Next.js site. The markup is rendered on the server, the content sits in data files, and small behaviour modules bring it to life after hydration.',
  items: [
    { icon: 'next', name: 'Framework', text: 'Next.js 16 (App Router) and React 19, exported as static HTML (output: export). Some components in TypeScript.' },
    { icon: 'css', name: 'Styles', text: 'Plain CSS layers in public/css (v25 → v49), linked in cascade order and joined into one file for production by scripts/build-css.mjs. Newer sections use Tailwind CSS 4 with a cu: prefix and no preflight.' },
    { icon: 'warn', name: 'Why not bundled', text: 'Next’s CSS minifier folds transform, translate and scale into one transform, which froze reveals that animate them separately. So the layers stay outside the bundler.' },
    { icon: 'data', name: 'Content', text: 'Every list and line of copy in lib/data/, one file per section. Editing content means editing lib/data/ only.' },
    { icon: 'bolt', name: 'Behaviour', text: 'init…() functions that work on the server-rendered DOM, run once in the order set by lib/behaviour.js, yielding to the browser every 40ms. Off the homepage only the site-wide ones run.' },
    { icon: 'motion', name: 'Motion', text: 'CSS transitions and keyframes, scroll-driven animation where supported, Web Animations in Programmes, and Lenis for smooth scrolling.' },
    { icon: 'type', name: 'Fonts', text: 'Google Fonts, one request, preconnected.' },
    { icon: 'ship', name: 'Publishing', text: 'Feature branches merge into staging; main deploys to Vercel. npm run build must pass before every push.' },
  ],
};

export const SB_PAGES = {
  title: 'Pages',
  lead: 'One long homepage and a handful of inner pages that share its header, footer and parts.',
  items: [
    { path: '/', name: 'Home', file: 'app/page.jsx', text: 'Composes the homepage sections in order; nothing else.' },
    { path: '/about', name: 'About us', file: 'app/about/page.jsx', text: 'The institute, its story, values and leaders, then Faculty and Contact us from the homepage.' },
    { path: '/courses', name: 'Courses', file: 'app/courses/page.jsx', text: 'Every programme, with search, filters and the side index.' },
    { path: '/courses/<slug>', name: 'A course', file: 'app/courses/[slug]/page.tsx', text: 'One per programme, built from lib/data/programmes.ts.' },
    { path: '/upcoming-batches', name: 'Upcoming batches', file: 'app/upcoming-batches/page.jsx', text: 'Every batch that has not started, as tickets, grouped by course.' },
    { path: '/faqs', name: 'FAQs', file: 'app/faqs/page.jsx', text: 'The homepage FAQ section with every question, its topics as tabs; the homepage shows the ones marked home.' },
    { path: '/toppers', name: 'Toppers', file: 'public/toppers/', text: 'The full record of rank holders, static pages (the V2 design since 2 Dec 2026): CSE toppers at /toppers/, IFoS toppers at /toppers/ifos.html. The header’s Toppers dropdown opens either.' },
    { path: '/404', name: 'Page not found', file: 'app/not-found.jsx', text: 'Any unknown address: the 404 numeral, a way home or to a counsellor, and the popular pages.' },
    { path: '/storybook', name: 'Storybook', file: 'app/storybook/page.jsx', text: 'This page.' },
  ],
};

export const SB_CATALOGUE = {
  title: 'Section catalogue',
  lead: 'The homepage, top to bottom. Each section is one file in components/sections/home/ with its markup and behaviour; its words are in lib/data/.',
  note: 'Screenshots from the dev server: npm run dev, then node scripts/storybook-shots.mjs.',
  items: [
    { id: 'dlPin', name: 'Hero', file: 'hero.jsx, hero-banner.jsx', data: 'hero.js', text: 'The slide carousel: results, AIR 1, the programmes and the next batch, each with its own copy and buttons.' },
    { id: 'about-vr', name: 'Intro and stats', file: 'hero-intro.jsx', data: 'hero.js', text: 'The page’s only h1, the client’s paragraph and four figures that roll up.' },
    { id: 'courses', name: 'Programmes', file: 'programmes.tsx', data: 'programmes.ts', text: 'Programme cards on a wooden shelf that lean back and spring up under the pointer.' },
    { id: 'toppers', name: 'Toppers', file: 'toppers.jsx, toppers-reel.jsx, toppers-record.jsx', data: 'toppers.js', text: 'A drifting reel of CSE 2025 rank holders, then the record, year by year.' },
    { id: 'stories', name: 'Success stories', file: 'stories.jsx', data: 'stories.js', text: 'Handwritten postcards from toppers, a stack you swipe on phones.' },
    { id: 'videos', name: 'Topper talks', file: 'video-stories.jsx', data: 'videos.js', text: 'A rail of the toppers’ YouTube videos that play in a modal.' },
    { id: 'educators', name: 'Faculty', file: 'faculties.tsx, faculty-card.tsx', data: 'faculty.ts', text: 'The cylinder carousel; the front card shows its details on hover.' },
    { id: 'lifeGal', name: 'Life at Vajiram & Ravi', file: 'life-gallery.jsx', data: 'life-gallery.js', text: 'Photographs and videos of the campus, in tabs.' },
    { id: 'batches', name: 'Batches', file: 'batches.jsx', data: 'batches.js', text: 'The next batches as tickets that tilt under the pointer.' },
    { id: 'contact', name: 'Talk to us', file: 'talk-to-us.jsx', data: 'talk-to-us.js', text: 'The counsellor form, written on paper.' },
    { id: 'resources', name: 'Resources', file: 'resources.jsx', data: 'resources.js', text: 'Free material to begin preparing today.' },
    { id: 'story', name: 'Why Vajiram & Ravi', file: 'why-choose.jsx', data: 'why-choose.js', text: 'Fifty years of experience, then the six reasons with their drawn icons.' },
    { id: 'visit', name: 'Contact us', file: 'contact-us.jsx', data: 'contact.js', text: 'Address, hours and phone beside a map with a pop-up card.' },
    { id: 'faq', name: 'FAQ', file: 'faq.jsx', data: 'faq.js', text: 'Questions in an accordion.' },
    { id: 'closing', name: 'Closing', file: 'closing.jsx', data: '—', text: 'The last call to action, before the footer’s curtain.' },
  ],
};

export const SB_WORKFLOW = {
  title: 'Tools and workflow',
  lead: 'The site is built with Claude Code, working from written decisions rather than memory. Every decision the client or the team makes is dated and written down where the code is.',
  items: [
    { icon: 'book', name: 'CLAUDE.md', text: 'The site-wide rules (tokens, rhythm, styles, how a section is put together), read at the start of every session.' },
    { icon: 'log', name: 'components/CLAUDE.md', text: 'The decision log for each section and component, each entry dated: “user 2026-11-25”.' },
    { icon: 'frame', name: 'section-wrapper skill', text: 'Every new or changed section is a SectionWrapper with a size prop, never its own padding.' },
    { icon: 'motion', name: 'site-motion skill', text: 'Every change gets an entrance, reveals and hover states, then a headless Chrome check that lists anything that does not move.' },
    { icon: 'pin', name: 'Fixes', text: 'The review widget on every page: feedback pinned to an element with a screenshot, picked up and resolved from Claude Code.' },
    { icon: 'figma', name: 'Figma', text: 'The designs the inner pages are built from, such as About us.' },
    { icon: 'doc', name: 'The client direction', text: 'WEBSITE-DIRECTION-2026-11-11.md: the agreed section order, a short page, mobile first, a PageSpeed target of 90 to 95.' },
  ],
};

export const SB_CLOSING = {
  title: 'This storybook grows with the site.',
  text: 'When a token, a component or a section changes, it changes here too.',
};
