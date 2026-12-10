import '@/app/tailwind-sections.css';

// The phone "Back" link that replaces the breadcrumb on every page (user 2026-12-10, "we are removing the breadcrumbs idea and moving
// to a back button idea like the course detail page", phones only, as there): the course detail page's Back (course/hero.jsx `BACK`,
// `BACK_ARROW`, `BACK_T`; change both together): 600 16px/24px Mukta in ink (user 2026-12-10, "in all pages the back button back text colour has to be black"; it was brand, as the course page's still is), a 24px brand disc with a left chevron that turns dark on
// hover and focus, the label's 1px underline sweeping in, the chevron nudging 2px left on a mouse hover. Up to 760px only; the
// breadcrumb stays from 761px. `href` is the page one level up (the last linked crumb before the page), used when the visitor did not
// come from this site; from this site, `initBackLink` goes back in history instead.
const LINK = 'cu:group cu:flex cu:w-fit cu:min-[761px]:hidden! cu:items-center cu:gap-2 cu:h-6 cu:[font:600_16px/24px_var(--f)] cu:text-(--ink) cu:no-underline cu:rounded-sm cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand) cu:[&_svg]:size-3.5 cu:[&_svg]:shrink-0 cu:[&_svg]:[transition:transform_.3s_var(--ease)] cu:fine:hover:[&_svg]:[transform:translateX(-2px)] cu:motion-reduce:[&_svg]:transition-none';
const DISC = 'cu:grid cu:place-items-center cu:size-6 cu:shrink-0 cu:rounded-full cu:bg-(--brand) cu:text-[#FFF8EE] cu:[transition:background-color_.3s_var(--ease)] cu:group-hover:bg-[#2A1A0C] cu:group-focus-visible:bg-[#2A1A0C] cu:motion-reduce:transition-none';
const LABEL = 'cu:[background:linear-gradient(currentColor,currentColor)_0_100%/0_1px_no-repeat] cu:[transition:background-size_.3s_var(--ease)] cu:group-hover:[background-size:100%_1px] cu:group-focus-visible:[background-size:100%_1px]';

export default function BackLink({ href = '/', label = 'Back', className = '', style }) {
  return (
    <a href={href} className={`${LINK} ${className}`} style={style} data-back="">
      <span className={DISC} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="m15 18-6-6 6-6" /></svg>
      </span>
      <span className={LABEL}>{label}</span>
    </a>
  );
}

// Where Back goes (user 2026-12-10, "clicking the back button will leave to the back page which the user comes … should be
// professional"): the browser's own Back, the pattern app-like sites use for an in-page Back (a history Back, with the page's parent as
// the way out when there is no history to go back to):
// - came from another page of this site in this tab: back to that page, where the visitor left it (scroll, filters, open tab), skipping
//   any same-page entries (hash jumps); the Navigation API finds that entry where the browser has it (it lists only this site's entries
//   in this tab), else document.referrer and history.back()
// - opened in a new tab, from a bookmark or typed, or from another site (Google, WhatsApp): the link's own href, the page one level up,
//   so Back never sends the visitor off the site or does nothing
// - a modified click (new tab, new window) or a middle click: the link's href, as any link
const path = (u) => u.pathname.replace(/\/+$/, '').replace(/\/index\.html$/, '') || '/';
export function goBack() {
  const nav = typeof window !== 'undefined' ? window.navigation : null;
  if (nav?.entries && nav.currentEntry) {
    const here = path(new URL(nav.currentEntry.url));
    const list = nav.entries();
    for (let i = nav.currentEntry.index - 1; i >= 0; i--) {
      let u; try { u = new URL(list[i].url); } catch { continue; }
      if (u.origin !== location.origin) break;
      if (path(u) !== here) { nav.traverseTo(list[i].key); return true; }
    }
    return false;
  }
  let ref = null;
  try { ref = document.referrer && new URL(document.referrer); } catch { ref = null; }
  if (!ref || ref.origin !== location.origin || history.length < 2) return false;
  history.back();
  return true;
}

let bound = false;
export function initBackLink() {
  if (bound) return;
  bound = true;
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('[data-back]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (goBack()) e.preventDefault();
  });
}
