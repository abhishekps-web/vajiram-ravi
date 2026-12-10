// Site-wide configuration: switches read at build time by the layout and components.

/**
 * The preloader: the brand intro that plays on every load (the orange Vajiram & Ravi reveal, components/layout/preloader.jsx).
 * true:  it plays from the first paint, and holds scrolling until it lifts (about 2.5s, or Skip / Esc / scroll). Never under
 *        prefers-reduced-motion.
 * false: the page opens straight on the site: no overlay is rendered and scrolling is never held.
 */
export const ENABLE_PRELOADER = true;

/**
` * With the preloader on: false plays it on every page load, reloads included (user 2026-11-11); true (user 2026-11-25) plays it only on the
 * first page of a browser session (sessionStorage), so later pages and reloads open straight on the site. Back to every load: user 2026-11-26.
 * Once per session again: user 2026-12-08, "for every reload the preloader is not needed".
 */
export const INTRO_ONCE_PER_SESSION = true;

/**
 * The page-to-page curtain (components/layout/page-curtain.jsx): a curtain covers the screen on an internal link and lifts on the next page.
 * false (user 2026-12-10, "just hide the page to page transition"): neither the curtain nor its boot script is rendered, so links navigate
 * as plain links; its behaviour finds no curtain and does nothing. true brings it back as built.
 */
export const ENABLE_PAGE_CURTAIN = false;

/**
 * Where the course pages' "Write a review" form posts (JSON: rating, experience, name, phone, email, batch_year, course, page).
 * Empty: the form validates but sends nothing and says so (user 2026-12-03); set it once the reviews backend exists.
 */
export const REVIEW_ENDPOINT = '';
