// Read, Download and Share for an issue (user 2026-12-05, "I am still not seeing download, share and view options", after the
// team's Figma archive: Read, then download and share icon buttons). The icons are shared by the hero and the archive cards; one
// document listener, `initMagazineActions` (site-wide), runs every [data-mag-dl] and [data-mag-share] button, so the archive's
// React re-renders need no rebinding.
//
// Download: the PDFs are on V&R's DigitalOcean Spaces, cross-origin, with no Content-Disposition and no CORS headers (checked
// 2026-12-05), so a link's `download` is ignored there. The button fetches the file and saves it where the host allows that;
// where it does not (today), it opens the PDF in a new tab, whose viewer has its own save button. It saves for real as soon as
// the host sends `Access-Control-Allow-Origin` for this site (or `Content-Disposition: attachment`).
// Share: the issue's own link on this page (`#issue-YYYY-MM`, which opens its year and scrolls to it), not the storage URL: the
// phone's share sheet on touch screens, else the link copied, with a "Link copied" note.

const SVG = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
export const READ_I = <svg {...SVG}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;
// the download glyph, drawn 1.5 units (about 1px in a disc) above the box's middle (user 2026-12-22, "fix the icon alignment": centred by
// its box, the arrowhead and base line weigh it down, so it read low in its disc)
export const DOWNLOAD_I = <svg {...SVG}><path d="M12 2.5v11" /><path d="m7 8.5 5 5 5-5" /><path d="M5 18.5h14" /></svg>;
// a disc button carrying the download glyph (discIcons={DL_DISC}) rolls it down on hover, not sideways as the arrow does (buttons.css
// rolls on X): the GS Mains Probable hero's Download Part buttons and edition cards (user 2026-12-08)
export const DL_DISC = [DOWNLOAD_I, DOWNLOAD_I];
export const DL_ROLL = String.raw`cu:[&_.btn\_\_disc>svg+svg]:[transform:translateY(-220%)]! cu:[&:hover_.btn\_\_disc>svg]:[transform:translateY(220%)]! cu:[&:hover_.btn\_\_disc>svg+svg]:[transform:none]!`;
export const SHARE_I =<svg {...SVG}><circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" /><path d="m8.3 13.3 7.4 4.4M15.7 6.3l-7.4 4.4" /></svg>;

export const issueHash = (key) => `issue-${key}`;
export const fileName = (name, label) => `${name} ${label}.pdf`.replace(/[^\w.&-]+/g, '-');

const NOTE = 'cu:fixed cu:left-1/2 cu:bottom-6 cu:z-[80] cu:px-4 cu:py-2.5 cu:rounded-full cu:bg-(--ink) cu:text-white cu:[font:500_14.5px/1.3_var(--f)] cu:shadow-[0_12px_28px_-14px_rgba(20,6,0,.6)] cu:pointer-events-none cu:[transform:translate(-50%,12px)] cu:opacity-0 cu:[transition:opacity_.25s_var(--ease),transform_.35s_var(--ease)] cu:data-[on]:opacity-100 cu:data-[on]:[transform:translate(-50%,0)] cu:motion-reduce:transition-none';

let noteTimer = 0;
function note(text) {
  let el = document.getElementById('magNote');
  if (!el) {
    el = document.createElement('p');
    el.id = 'magNote';
    el.className = NOTE;
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = text;
  requestAnimationFrame(() => el.setAttribute('data-on', ''));
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => el.removeAttribute('data-on'), 2200);
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall through */ }
  const t = Object.assign(document.createElement('textarea'), { value: text });
  t.style.cssText = 'position:fixed;opacity:0';
  document.body.append(t);
  t.select();
  const ok = document.execCommand('copy');
  t.remove();
  return ok;
}

async function download(btn) {
  const url = btn.dataset.magDl;
  btn.setAttribute('aria-busy', 'true');
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error(String(res.status));
    const href = URL.createObjectURL(await res.blob());
    const a = Object.assign(document.createElement('a'), { href, download: btn.dataset.magFile || '' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 4000);
  } catch {
    window.open(url, '_blank', 'noopener');
  } finally {
    btn.removeAttribute('aria-busy');
  }
}

async function share(btn) {
  const url = `${location.origin}${location.pathname}#${issueHash(btn.dataset.magShare)}`;
  const title = btn.dataset.magTitle || document.title;
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ title, url }); } catch { /* closed */ }
    return;
  }
  note((await copy(url)) ? btn.dataset.magCopied : url);
}

let bound = false;
export function initMagazineActions() {
  if (bound || !document.querySelector('[data-mag-years], [data-mag-dl]')) return;
  bound = true;
  document.addEventListener('click', (e) => {
    const dl = e.target.closest?.('[data-mag-dl]');
    if (dl) { e.preventDefault(); download(dl); return; }
    const sh = e.target.closest?.('[data-mag-share]');
    if (sh) { e.preventDefault(); share(sh); }
  });
}
