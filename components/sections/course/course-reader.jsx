import Button, { setButtonLabel, setButtonLoading } from '@/components/ui/button';
import { COURSE_READER } from '@/lib/data/course-reader';

const PAGE = 'cu:block cu:w-full cu:h-auto cu:bg-white cu:shadow-[0_3px_0_-1px_#fff,0_3px_0_0_rgb(120_95_55/.2),0_6px_0_-2px_#fff,0_6px_0_-1px_rgb(120_95_55/.18),0_26px_44px_-24px_rgb(40_20_0/.6)] cu:[&[hidden]]:block cu:[&[hidden]]:invisible cu:max-[640px]:[&[hidden]]:hidden';

// See the material first (user 2026-12-08, "this feels so simple … search and find some reference and get inspired", then "my issue is the
// UI style of this, can we do a better UI for this Sure Shot Test Series"): no longer a viewer's three bands (a white title bar, the
// stage, a white counter bar) but one warm surface, as a publisher's "look inside" shows a book on a table (Penguin Random House's
// Insight widget, Amazon's Look Inside, Issuu's reader): the stage colour #D9BFA5 under the How it helps paper grain, the title in the
// serif on it (its "13 sample pages" line removed, user 2026-12-08 "13 sample pages no need"), Download and Full screen as the outline buttons of Talk to a counsellor filled white at the top right (brand on white 5.2:1, on the sand hover 4.7:1; the bare outline on the stage was 2.95:1; user 2026-12-08 "improve the accessibility of the top button", then "use this same style [Talk to a counsellor] ... maybe a white colour"), the spread open in the middle (a shade
// down its spine, two page edges under each page, the page turn as before), larger now the arrows have left its sides, and one white
// control under it, ← 1–2 of 13 →. A strip of page thumbnails was tried the same day and dropped ("adding a page indicator is not my issue").
export default function CourseReader({ v }) {
  if (!v.reader) return null;
  const x = { ...COURSE_READER, ...(typeof v.reader === 'object' ? v.reader : {}) };
  const n = x.pages.length;
  const copy = { alt: x.alt, full: x.full, exitFull: x.exitFull, preparing: x.preparing, retry: x.retry, download: x.download, file: x.file };
  return (
    <div id="reader" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-0 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.5vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{x.title}</h2>
      <figure data-rd="" data-pages={JSON.stringify(x.pages)} data-copy={JSON.stringify(copy)} className="rv cu:@container cu:flex cu:flex-col cu:mx-0 cu:mb-0 cu:mt-(--hd-gap) cu:overflow-hidden cu:rounded-[18px] cu:[background:var(--paper-grain),#D9BFA5] cu:shadow-[inset_0_0_0_1px_rgb(120_95_55/.16),0_10px_28px_-24px_rgb(60_15_0/.22)] cu:[&:fullscreen]:rounded-none cu:data-[full]:fixed cu:data-[full]:inset-0 cu:data-[full]:z-[300] cu:data-[full]:m-0! cu:data-[full]:rounded-none cu:data-[full]:[transform:none]!" style={{ '--d': '0.12s' }}>
        <figcaption className="cu:flex cu:items-center cu:justify-between cu:gap-4 cu:px-7 cu:pt-6 cu:max-[640px]:px-4 cu:max-[640px]:pt-4">
          <span className="cu:min-w-0">
            <span className="cu:block cu:[font:500_22px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.005em] cu:text-(--ink) cu:text-balance cu:max-[640px]:text-[18px]">{x.name}</span>
          </span>
          <span className="cu:inline-flex cu:flex-none cu:items-center cu:gap-2.5 cu:[&_.btn[hidden]]:hidden cu:max-[640px]:gap-2">
            <Button variant="outline" size="sm" className="cu:[--btn-bg:#fff]! cu:[--btn-bg-hover:var(--sand)]! cu:[--btn-edge:0_0_0_0_transparent]! cu:[--btn-edge-hover:0_0_0_0_transparent]! cu:@max-[620px]:w-(--btn-h)! cu:@max-[620px]:px-0! cu:@max-[620px]:gap-0! cu:@max-[620px]:justify-center cu:@max-[620px]:[&_.btn\_\_label]:hidden!" label={x.download} ariaLabel={x.downloadLabel} iconStart={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v11" /><path d="M7 10l5 5 5-5" /><path d="M5 20h14" /></svg>} data-rd-dl="" />
            <Button variant="outline" size="sm" className="cu:[--btn-bg:#fff]! cu:[--btn-bg-hover:var(--sand)]! cu:[--btn-edge:0_0_0_0_transparent]! cu:[--btn-edge-hover:0_0_0_0_transparent]! cu:@max-[620px]:w-(--btn-h)! cu:@max-[620px]:px-0! cu:@max-[620px]:gap-0! cu:@max-[620px]:justify-center cu:@max-[620px]:[&_.btn\_\_label]:hidden!" label={x.full} ariaLabel={x.full} iconStart={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 9V4h5" /><path d="M20 9V4h-5" /><path d="M4 15v5h5" /><path d="M20 15v5h-5" /></svg>} data-rd-full="" />
          </span>
        </figcaption>
        <div className="cu:flex cu:items-center cu:justify-center cu:px-7 cu:pt-6 cu:pb-2 cu:max-[640px]:px-4 cu:max-[640px]:pt-5 cu:[:is(:fullscreen,[data-full])>&]:flex-auto cu:[:is(:fullscreen,[data-full])>&]:min-h-0">
          <div data-rd-spread="" className="cu:relative cu:grid cu:grid-cols-2 cu:min-w-0 cu:grow-0 cu:shrink cu:basis-[min(100%,max(380px,calc((100svh_-_400px)*2000/1415)))] cu:before:content-[''] cu:before:absolute cu:before:z-1 cu:before:inset-y-0 cu:before:left-[calc(50%-28px)] cu:before:w-14 cu:before:pointer-events-none cu:before:[background:linear-gradient(90deg,transparent,rgb(40_20_0/.07)_38%,rgb(40_20_0/.2)_50%,rgb(40_20_0/.07)_62%,transparent)] cu:data-one:before:hidden cu:max-[640px]:before:hidden cu:max-[640px]:grid-cols-1 cu:max-[640px]:basis-[260px] cu:max-[640px]:w-[260px] cu:max-[640px]:max-w-full cu:[:is(:fullscreen,[data-full])_&]:basis-[min(calc(100vw_-_96px),calc((100svh_-_200px)*2000/1415))] cu:max-[640px]:[:is(:fullscreen,[data-full])_&]:basis-[min(calc(100vw_-_32px),calc((100svh_-_200px)*1000/1415))] cu:max-[640px]:[:is(:fullscreen,[data-full])_&]:w-auto">
            <img data-rd-l="" className={PAGE} src={x.pages[0]} alt={`${x.alt} 1`} width="1000" height="1415" decoding="async" loading="lazy" />
            {/* phones read one page at a time: the right page is never shown at 640px and under, whatever state the behaviour left it in
                (user 2026-12-08, a phone shot with the two pages stacked, "in the mobile show single page") */}
            {n > 1 && <img data-rd-r="" className={`${PAGE} cu:max-[640px]:hidden!`}src={x.pages[1]} alt={`${x.alt} 2`} width="1000" height="1415" decoding="async" loading="lazy" />}
          </div>
        </div>
        <div className="cu:flex cu:justify-center cu:px-4 cu:pt-5 cu:pb-6 cu:max-[640px]:pb-4">
          <span className="cu:inline-flex cu:items-center cu:gap-1 cu:p-1 cu:rounded-full cu:bg-white cu:shadow-[0_6px_16px_-10px_rgb(40_20_0/.45)]">
            <Button variant="ghost" size="sm" iconOnly iconStart="arrow-left" label={x.prev} disabled data-rd-prev="" />
            <span className="cu:min-w-[104px] cu:px-1 cu:text-center cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body) cu:tabular-nums" aria-live="polite"><b data-rd-label="" className="cu:font-semibold cu:text-(--ink)">{n > 1 ? '1–2' : '1'}</b> {x.of} {n}</span>
            <Button variant="ghost" size="sm" iconOnly iconStart="arrow" label={x.next} disabled={n <= 2} data-rd-next="" />
          </span>
        </div>
      </figure>
    </div>
  );
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

const toJpeg = (img) => new Promise((ok, no) => {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
  c.toBlob((b) => (b ? b.arrayBuffer().then((a) => ok({ w: c.width, h: c.height, bytes: new Uint8Array(a) })) : no()), 'image/jpeg', 0.9);
});

function buildPdf(shots) {
  const enc = new TextEncoder();
  const parts = [];
  const offs = [];
  let len = 0;
  const put = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (k, body) => { offs[k] = len; put(`${k} 0 obj\n`); body(); put('\nendobj\n'); };
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const n = shots.length;
  const kids = shots.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => put(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
  shots.forEach((s, i) => {
    const p = 3 + i * 3;
    const W = 595.28;
    const H = +(W * s.h / s.w).toFixed(2);
    const draw = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`;
    obj(p, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`));
    obj(p + 1, () => put(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    obj(p + 2, () => { put(`<< /Type /XObject /Subtype /Image /Width ${s.w} /Height ${s.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${s.bytes.length} >>\nstream\n`); put(s.bytes); put('\nendstream'); });
  });
  const total = 3 + n * 3;
  const xref = len;
  put(`xref\n0 ${total}\n0000000000 65535 f \n`);
  for (let k = 1; k < total; k++) put(`${String(offs[k]).padStart(10, '0')} 00000 n \n`);
  put(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}

export function initCourseReader() {
  document.querySelectorAll('[data-rd]').forEach((rd) => {
    if (rd.dataset.bound) return;
    let pages = [];
    let t = {};
    try { pages = JSON.parse(rd.dataset.pages || '[]'); t = JSON.parse(rd.dataset.copy || '{}'); } catch { return; }
    if (!pages.length) return;
    rd.dataset.bound = '1';
    const q = (s) => rd.querySelector(s);
    const L = q('[data-rd-l]');
    const R = q('[data-rd-r]');
    const spread = q('[data-rd-spread]');
    const prev = q('[data-rd-prev]');
    const next = q('[data-rd-next]');
    const lab = q('[data-rd-label]');
    const one = matchMedia('(max-width: 640px)');
    let at = 0;
    const step = () => (one.matches ? 1 : 2);

    // The page turn (user 2026-12-07, "the page turing animation is missing add that"; it was a 18px slide of the whole spread):
    // a leaf pinned at the spine carries the page that leaves on its front and the page that arrives on its back, so a spread turns
    // as a book's does. The half the leaf uncovers is held on its old page until the leaf has passed over it, or the new page would
    // show before the turn reached it. One page at a time (phones) and reduced motion keep the slide.
    const slide = (dir) => spread.animate([{ opacity: 0, transform: `translateX(${dir * 18}px)` }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.7,.2,1)' });
    const TURN = 620;
    const flip = (dir, was) => {
      if (step() !== 2 || !R || R.hidden || !was.r) return slide(dir);
      spread.querySelectorAll('[data-rd-leaf]').forEach((el) => el.remove());
      spread.style.position = 'relative';
      spread.style.perspective = '2200px';
      const sheet = (src, css) => {
        const d = document.createElement('div');
        d.dataset.rdLeaf = '';
        d.setAttribute('aria-hidden', 'true');
        d.style.cssText = `position:absolute;top:0;bottom:0;pointer-events:none;background:#fff url("${src}") center/100% 100% no-repeat;${css}`;
        return d;
      };
      const hold = sheet(dir > 0 ? was.l : was.r, `z-index:2;${dir > 0 ? 'left:0;right:50%;' : 'left:50%;right:0;'}`);
      const leaf = document.createElement('div');
      leaf.dataset.rdLeaf = '';
      leaf.setAttribute('aria-hidden', 'true');
      leaf.style.cssText = 'position:absolute;z-index:3;top:0;bottom:0;left:50%;right:0;transform-style:preserve-3d;transform-origin:left center;pointer-events:none;will-change:transform;box-shadow:0 0 44px rgb(40 20 0 / .3);';
      const front = sheet(dir > 0 ? was.r : R.src, 'left:0;right:0;backface-visibility:hidden;');
      const back = sheet(dir > 0 ? L.src : was.l, 'left:0;right:0;backface-visibility:hidden;transform:rotateY(180deg);');
      leaf.append(front, back);
      spread.append(hold, leaf);
      const turn = leaf.animate([{ transform: `rotateY(${dir > 0 ? 0 : -180}deg)` }, { transform: `rotateY(${dir > 0 ? -180 : 0}deg)` }], { duration: TURN, easing: 'cubic-bezier(.42,.03,.26,1)' });
      setTimeout(() => hold.remove(), TURN * 0.52);
      const clear = () => { leaf.remove(); hold.remove(); };
      turn.finished.then(clear, clear);
    };

    const show = (dir = 0) => {
      const was = { l: L.src, r: R && !R.hidden ? R.src : '' };
      const n = step();
      if (n === 2) at -= at % 2;
      L.src = pages[at];
      L.alt = `${t.alt} ${at + 1}`;
      const pair = n === 2 && R && pages[at + 1];
      if (R) {
        if (pair) { R.src = pages[at + 1]; R.alt = `${t.alt} ${at + 2}`; R.hidden = false; }
        else { R.hidden = true; R.alt = ''; }
      }
      lab.textContent = pair ? `${at + 1}–${at + 2}` : `${at + 1}`;
      spread.toggleAttribute('data-one', !pair);
      const focused = document.activeElement;
      prev.disabled = at === 0;
      next.disabled = at + n >= pages.length;
      if (focused === prev && prev.disabled && !next.disabled) next.focus();
      if (focused === next && next.disabled && !prev.disabled) prev.focus();
      pages.slice(at + n, at + 2 * n).forEach((u) => { const im = new Image(); im.src = u; });
      if (dir && !reduced()) flip(dir, was);
    };

    prev.addEventListener('click', () => { if (at > 0) { at = Math.max(0, at - step()); show(-1); } });
    next.addEventListener('click', () => { if (at + step() < pages.length) { at += step(); show(1); } });
    one.addEventListener('change', () => show());
    rd.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    });

    const full = q('[data-rd-full]');
    if (full) {
      const label = (on) => { setButtonLabel(full, on ? t.exitFull : t.full); full.setAttribute('aria-label', on ? t.exitFull : t.full); };
      const spot = document.createComment('');
      const fake = (on) => {
        rd.toggleAttribute('data-full', on);
        if (on) { rd.before(spot); document.body.append(rd); } else if (spot.isConnected) spot.replaceWith(rd);
        document.documentElement.style.overflow = on ? 'hidden' : '';
        window.__lenis?.[on ? 'stop' : 'start']?.();
        label(on);
      };
      // Some browsers accept the request and never answer it (no fullscreenchange, the promise never settles: the Claude app's
      // browser pane, embedded webviews), so the click did nothing (user 2026-12-08, "full screen is not working"). If the page is
      // not full screen 400ms after the request, the reader fills the window instead; a late answer is undone.
      full.addEventListener('click', () => {
        if (rd.hasAttribute('data-full')) return fake(false);
        if (document.fullscreenElement) return document.exitFullscreen();
        if (!rd.requestFullscreen || !document.fullscreenEnabled) return fake(true);
        let done = false;
        const fall = () => { if (done) return; done = true; if (document.fullscreenElement !== rd) fake(true); };
        const wait = setTimeout(fall, 400);
        rd.requestFullscreen().then(() => { clearTimeout(wait); if (done && rd.hasAttribute('data-full')) document.exitFullscreen().catch(() => {}); done = true; }, () => { clearTimeout(wait); fall(); });
      });
      document.addEventListener('fullscreenchange', () => label(document.fullscreenElement === rd || rd.hasAttribute('data-full')));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && rd.hasAttribute('data-full')) fake(false); });
    }

    const dl = q('[data-rd-dl]');
    if (dl) {
      let busy = false;
      dl.addEventListener('click', async () => {
        if (busy) return;
        busy = true;
        setButtonLabel(dl, t.download);
        setButtonLoading(dl, true, t.preparing);
        let failed = false;
        try {
          const shots = [];
          for (const src of pages) shots.push(await toJpeg(await loadImg(src)));
          const url = URL.createObjectURL(buildPdf(shots));
          const a = Object.assign(document.createElement('a'), { href: url, download: `${t.file || 'sample-pages'}.pdf` });
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
        } catch {
          failed = true;
        } finally {
          setButtonLoading(dl, false);
          if (failed) setButtonLabel(dl, t.retry);
          busy = false;
        }
      });
    }

    show();
  });
}
