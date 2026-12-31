/* A page of the client's with our comments pinned on it (user 2026-12-31). One tool for every page in public/review/<page>/: its index.html
   names the page, `page/` is a copy of the Final version from their Claude artifact (scripts/review-page.mjs), put together by their own rv.js.
   `comments.json` holds the comments: { sel the element, fx/fy the spot in it as a share of its size, fw/fh the size of the area when one was
   dragged, dev the screen size it was left on ('c' or 'm'), sec the section's title, text }.
   On localhost it is the editor, working as Figma's comments do: click a spot or drag an area, write beside it, Enter saves; a pin opens its
   comment, drags to move; C and Esc turn the tool on and off. Kept in this browser (vr-review-<page>) until written into comments.json.
   Everywhere else, and on localhost with ?view, it is read-only: what the client gets. */
const $ = (s) => document.querySelector(s);
const PAGE = document.body.dataset.page, KEY = `vr-review-${PAGE}`, WIDE = { c: 1440, m: 390 };
const EDIT = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !new URLSearchParams(location.search).has('view');
let frame = $('#page');
const stage = $('#stage'), list = $('#list'), panel = $('#panel');
const small = matchMedia('(max-width: 899px)');
let dev = small.matches ? 'm' : 'c', adding = EDIT, active = null, draft = null, scale = 1, layer = null, doc = null, ready = false;

const [final, stored] = await Promise.all([fetch('page/final.json').then((r) => r.json()), fetch('comments.json', { cache: 'no-store' }).then((r) => r.json())]);
let notes = stored.comments;
if (EDIT) { try { notes = JSON.parse(localStorage.getItem(KEY)) ?? notes; } catch {} }
// a comment belongs to the screen size it was left on, and is listed, pinned and numbered only there (user 2026-12-31)
const here = () => notes.filter((c) => c.dev === dev);
if (dev === 'm' && notes.length && !here().length) dev = 'c';
const keep = () => { localStorage.setItem(KEY, JSON.stringify(notes)); note('Saved here. Not shared yet.'); };

// ---- where a comment sits: the element it was left on, and the spot in it
const pathOf = (el) => { const out = []; for (let e = el; e && e !== doc.body; e = e.parentElement) out.unshift([...e.parentElement.children].indexOf(e) + 1); return out.join('/'); };
const nodeOf = (c) => { let e = doc?.body; for (const n of c.sel ? c.sel.split('/') : []) e = e?.children[n - 1]; return e || null; };
const spot = (c) => {
  const e = nodeOf(c); if (!e) return null;
  const r = e.getBoundingClientRect(); if (!r.width || !r.height) return null;
  const l = r.left + r.width * c.fx, t = r.top + r.height * c.fy + frame.contentWindow.scrollY, w = r.width * (c.fw || 0), h = r.height * (c.fh || 0);
  return { x: l + w, y: t, l, t, w, h };
};
const sectionOf = (el) => {
  for (let e = el; e && e !== doc.body; e = e.parentElement) {
    if (e.matches('header, footer, nav') && e.parentElement === doc.body) return e.matches('footer') ? 'Footer' : 'Header';
    const h = e.matches('section, article, main > *, [data-b], [data-vs]') && e.querySelector('h1, h2, h3');
    if (h) return h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70);
  }
  return el.closest('footer') ? 'Footer' : 'Page';
};

// ---- the page, drawn at a computer's or a phone's width and scaled to the space there is
const fit = () => {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w) return;
  const W = small.matches && dev === 'm' ? w : WIDE[dev];
  scale = Math.min(1, w / W);
  Object.assign(frame.style, { width: `${W}px`, height: `${h / scale}px`, transform: `scale(${scale})`, left: `${Math.max(0, (w - W * scale) / 2)}px` });
  requestAnimationFrame(place);
};
// drawn inside the page, so they travel with it; --k undoes the page's scale, so a pin is always the same size
const PINS = `#rvw{position:absolute;left:0;top:0;width:100%;height:0;z-index:2147483000}
#rvw button{all:unset;box-sizing:border-box;position:absolute;display:grid;place-items:center;width:34px;height:34px;margin:-34px 0 0;padding-top:2px;border-radius:50% 50% 50% 3px;background:#0B6BFF;color:#fff;font:700 15px/1 Mukta,Arial,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #fff,0 6px 14px 1px rgba(0,0,0,.4);scale:var(--k,1);transform-origin:0 100%;transition:background-color .2s;-webkit-user-select:none;user-select:none}
#rvw button.flip{margin-left:-34px;border-radius:50% 50% 3px 50%;transform-origin:100% 100%}
#rvw button:hover,#rvw button.is-on{background:#0047C2;z-index:2}
#rvw button:focus-visible{outline:3px solid #0B6BFF;outline-offset:4px}
#rvw i{position:absolute;box-sizing:border-box;pointer-events:none;border:calc(2px*var(--k,1)) solid #0B6BFF;border-radius:calc(4px*var(--k,1));box-shadow:0 0 0 calc(1px*var(--k,1)) rgba(255,255,255,.8);opacity:0;transition:opacity .2s}
#rvw i.is-on{opacity:1;background:rgba(11,107,255,.12)}
html.rvw-add,html.rvw-add *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Cpath d='M3 25V14a11 11 0 1 1 11 11z' fill='%230B6BFF' stroke='%23fff' stroke-width='2'/%3E%3Cpath d='M14 9.5v9M9.5 14h9' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 3 25,crosshair!important;-webkit-user-select:none!important;user-select:none!important}
html.rvw-add #rvw button{cursor:pointer!important}html.rvw-drag #rvw button{pointer-events:none}
@media (max-width:760px){html{scrollbar-width:none}}@media print{#rvw{display:none}}`;
let raf = 0, pop = null;
const place = () => { if (raf || !layer) return; raf = requestAnimationFrame(() => { raf = 0; layout(); }); };
const layout = () => {
  if (!layer) return;
  layer.style.setProperty('--k', 1 / scale);
  const W = frame.contentWindow.innerWidth;
  for (const e of layer.children) {
    if (!e._c || e._held) continue;
    const p = spot(e._c); e.style.display = p ? '' : 'none'; if (!p) continue;
    if (e.tagName === 'I') Object.assign(e.style, { left: `${p.l}px`, top: `${p.t}px`, width: `${p.w}px`, height: `${p.h}px` });
    else { e.style.left = `${p.x}px`; e.style.top = `${Math.max(36 / scale, p.y)}px`; e.classList.toggle('flip', p.x + 40 / scale > W); }
  }
  dock();
};
// the box beside its pin: it follows the page, and one being written never leaves the screen
const dock = () => {
  if (!pop) return;
  const p = spot(pop.c), H = stage.clientHeight, W = stage.clientWidth, w = pop.el.offsetWidth, h = pop.el.offsetHeight;
  const x = p ? frame.offsetLeft + p.x * scale : W / 2, y = p ? (p.y - frame.contentWindow.scrollY) * scale : H / 2;
  pop.el.style.visibility = pop.kind === 'new' || (p && y > -10 && y < H + 40) ? '' : 'hidden';
  const flip = p && p.x + 40 / scale > frame.contentWindow.innerWidth, R = x + (flip ? 12 : 46), L = x - w - (flip ? 46 : 12), right = R + w < W - 8, left = L > 8;
  pop.el.style.left = `${right ? R : left ? L : Math.max(12, Math.min(W - w - 12, x - w / 2))}px`;
  pop.el.style.top = `${Math.max(12, Math.min(H - h - 12, right || left ? (!right && p?.w && y - h - 8 > 12 ? y - h - 8 : y - 36) : y + 12))}px`;
};
const mark = () => {
  for (const e of layer?.children || []) e.classList.toggle('is-on', !!e._c && (e._c === draft || e._c.id === active || (e.tagName !== 'I' && e._c === pop?.c)));
  list.querySelectorAll('.item').forEach((x) => { const on = x.id === `c-${active}`; x.classList.toggle('is-on', on); x.querySelector('.item__b')?.setAttribute('aria-current', on); });
};
const pins = () => {
  if (!layer) return;
  layer.replaceChildren(...[...here(), ...(draft ? [draft] : [])].flatMap((c, i) => {
    const b = doc.createElement('button'), out = [b]; b.type = 'button'; b._c = c; b.textContent = i + 1; b.setAttribute('aria-label', `Comment ${i + 1}`);
    if (c.fw) { const a = doc.createElement('i'); a._c = c; out.unshift(a); }
    b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if (b._moved) { b._moved = false; return; } if (c !== draft) pick(c.id, 'pin'); };
    b.onmouseenter = () => { if (!pop && c !== draft && !held) { card(c, true); mark(); } };
    b.onmouseleave = () => { if (pop?.kind === 'peek') { shut(); mark(); } };
    return out;
  }));
  mark(); layout();
};

// ---- the boxes: one to write in, one to read
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const shut = () => { pop?.el.remove(); pop = null; };
const open = (node, c, kind) => { shut(); pop = { el: node, c, kind }; stage.append(node); dock(); };
const SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
const form = (value, onSave, onCancel) => {
  const f = el('form', 'write'), t = el('textarea'), ok = el('button', 'send');
  t.value = value; t.rows = 1; t.placeholder = 'Add a comment'; t.setAttribute('aria-label', 'Your comment'); ok.type = 'submit'; ok.innerHTML = SEND; ok.setAttribute('aria-label', 'Save comment'); ok.title = 'Save (Enter)';
  const grow = () => { t.style.height = 'auto'; t.style.height = `${Math.min(220, t.scrollHeight)}px`; ok.disabled = !t.value.trim(); dock(); };
  f.append(t, ok); t.oninput = grow; setTimeout(() => { grow(); t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); }, 30);
  f.onsubmit = (e) => { e.preventDefault(); const v = t.value.trim(); if (v) onSave(v); };
  t.onkeydown = (e) => { if (e.isComposing) return; if (e.key === 'Escape') { e.stopPropagation(); onCancel(); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
  return f;
};
const acts = (c, edit) => {
  const a = el('div', 'item__a'), e1 = el('button', '', 'Edit'), e2 = el('button', '', 'Delete'); e1.type = e2.type = 'button'; e1.onclick = edit; e2.onclick = () => drop(c);
  a.append(e1, e2); return a;
};
const card = (c, peek) => {
  const box = el('div', `pop${peek ? ' is-peek' : ''}`), top = el('div', 'pop__h'); box.setAttribute('role', peek ? 'tooltip' : 'dialog'); box.setAttribute('aria-label', `Comment ${here().indexOf(c) + 1}`);
  top.append(el('span', '', c.sec)); box.append(top);
  if (!peek) { const x = el('button', 'x'); x.type = 'button'; x.setAttribute('aria-label', 'Close comment'); x.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'; x.onclick = unpick; top.append(x); }
  const text = el('p', 'item__t', c.text); box.append(text);
  if (!peek && EDIT) {
    const a = acts(c, () => { const f = form(c.text, (v) => { c.text = v; keep(); paint(); card(c); mark(); }, () => card(c)); text.replaceWith(f); a.remove(); });
    box.append(a);
  }
  open(box, c, peek ? 'peek' : 'card');
};
const compose = (c) => {
  shut(); active = null; draft = c;
  const box = el('div', 'pop is-new'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', `Comment ${here().length + 1}`);
  box.append(form('', (text) => { const n = { ...c, text }; notes.push(n); draft = null; shut(); active = n.id; keep(); paint(); pins(); document.getElementById(`c-${n.id}`)?.scrollIntoView({ block: 'nearest' }); }, closeDraft));
  open(box, c, 'new'); pins();
};
const closeDraft = () => { if (pop?.kind === 'new') shut(); draft = null; pins(); };
const unpick = () => { shut(); active = null; mark(); };
// a click elsewhere puts away an empty box; one with words in it stays, so nothing written is lost
const busy = () => { const t = pop?.el.querySelector('textarea'); if (!t) return false; if (pop.kind === 'new' ? t.value.trim() : t.value.trim() !== pop.c.text) { t.focus({ preventScroll: true }); pop.el.classList.remove('nudge'); void pop.el.offsetWidth; pop.el.classList.add('nudge'); return true; } return false; };

// ---- the list
const note = (text, undo) => { const s = $('#saved'); s.replaceChildren(text); if (undo) { const b = el('button', 'undo', 'Undo'); b.type = 'button'; b.onclick = undo; s.append(' ', b); } };
const drop = (c) => { const i = notes.indexOf(c); if (i < 0) return; notes.splice(i, 1); shut(); active = null; keep(); paint(); pins(); note('Comment deleted.', () => { notes.splice(i, 0, c); keep(); paint(); pins(); }); };
const paint = () => {
  const mine = here(), n = mine.length;
  document.querySelectorAll('.seg button').forEach((b) => { const k = notes.filter((c) => c.dev === b.dataset.d).length; b.querySelector('span').textContent = k || ''; b.setAttribute('aria-label', `${b.dataset.d === 'c' ? 'Computer' : 'Mobile'}, ${k === 1 ? '1 comment' : `${k} comments`}`); });
  $('#count').textContent = $('#more').textContent = n === 1 ? '1 comment' : `${n} comments`;
  $('#hint').textContent = !EDIT ? 'Select a comment to see where it points.' : adding ? 'Click a spot, or drag over an area, then write.' : 'Press Comment to add one.';
  list.replaceChildren(...mine.map((c, i) => {
    const li = el('li', 'item'), b = el('button', 'item__b'); li.id = `c-${c.id}`; b.type = 'button';
    b.append(el('span', 'no', i + 1), el('span', 'item__s', c.sec), el('span', 'item__t', c.text)); b.onclick = () => pick(c.id, 'list'); li.append(b);
    return li;
  }));
  if (!n) list.append(el('li', 'empty', dev === 'm' ? 'No comments on the mobile view.' : 'No comments on the computer view.'));
  mark();
};
const pick = (id, from) => {
  if (busy()) return;
  if (draft) closeDraft();
  if (from === 'pin' && active === id && pop?.kind === 'card') { unpick(); return; }
  const c = notes.find((x) => x.id === id);
  active = id; card(c); mark();
  if (from === 'pin') document.getElementById(`c-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  else { if (small.matches) sheet(false); const p = spot(c); if (p) frame.contentWindow.scrollTo({ top: Math.max(0, p.y - frame.contentWindow.innerHeight * .4), behavior: 'smooth' }); }
};
const sheet = (on) => panel.classList.toggle('is-open', on);
const setMode = (on) => { adding = on && EDIT; const m = $('#mode'); m.classList.toggle('is-on', adding); m.setAttribute('aria-pressed', adding); doc?.documentElement.classList.toggle('rvw-add', adding); if (!adding && draft) closeDraft(); paint(); };
// their rv.js writes phone sizes into the page and never takes them out, so another screen size starts from a fresh page. A new frame, not a
// reload: Mobile pressed while the page was still loading reloaded an empty frame, which then never loaded
const fresh = () => { ready = false; layer = null; doc = null; stage.classList.remove('is-ready'); $('#wait').textContent = 'Loading the page'; const f = frame.cloneNode(); frame.replaceWith(f); frame = f; };
const setDev = (d) => { const swap = d !== dev && frame.getAttribute('src'); dev = d; document.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === d)); if (draft) closeDraft(); shut(); active = null; fit(); paint(); if (swap) fresh(); else pins(); };

// ---- marking a place: a click is a spot, a drag an area. Held to the smallest element that contains it
const under = (x, y) => doc.elementsFromPoint(x, y).find((n) => !n.closest('#rvw, #vr') && n !== doc.documentElement && n !== doc.body);
const anchor = (x1, y1, x2, y2) => {
  const l = Math.min(x1, x2), t = Math.min(y1, y2), r = Math.max(x1, x2), b = Math.max(y1, y2);
  const mid = under((l + r) / 2, (t + b) / 2) || doc.body; let e = mid;
  for (; e !== doc.body; e = e.parentElement) { const q = e.getBoundingClientRect(); if (q.left <= l + 1 && q.top <= t + 1 && q.right >= r - 1 && q.bottom >= b - 1) break; }
  const q = e.getBoundingClientRect(), f = (v) => +v.toFixed(4), area = r - l > 0 || b - t > 0;
  return { sel: pathOf(e), fx: f((l - q.left) / q.width), fy: f((t - q.top) / q.height), ...(area && { fw: f((r - l) / q.width), fh: f((b - t) / q.height) }), sec: sectionOf(mid) };
};
let held = null;
const marking = (w) => {
  const far = (e) => Math.hypot(e.clientX - held.x, e.clientY - held.y) * scale > 5;
  const drawn = (e) => ({ x: Math.max(0, Math.min(w.innerWidth, e.clientX)), y: Math.max(0, Math.min(w.innerHeight, e.clientY)) });
  const done = () => { held?.box?.remove(); if (held?.pin) held.pin._held = false; held = null; doc.documentElement.classList.remove('rvw-drag'); };
  w.addEventListener('mousedown', (e) => {
    const pin = e.target.closest?.('#rvw button');
    if (e.button || !EDIT || (!pin && !adding)) { if (!pin && !busy() && pop) unpick(); return; }
    if (pin && pin._c === draft) return;
    e.preventDefault(); if (!pin) e.stopImmediatePropagation();
    if (busy()) return;
    held = { x: e.clientX, y: e.clientY, sy: w.scrollY, pin, had: !pin && !!pop && pop.kind !== 'peek' };
  }, true);
  w.addEventListener('mousemove', (e) => {
    if (!held) return;
    if (!e.buttons) { done(); place(); return; }
    if (!held.on && !far(e)) return;
    const p = drawn(e);
    if (!held.on) {
      held.on = true; shut(); draft = null; doc.documentElement.classList.add('rvw-drag');
      if (held.pin) held.pin._held = true; else { pins(); held.box = doc.createElement('i'); held.box.className = 'is-on'; layer.append(held.box); }
    }
    if (held.pin) { held.pin.style.left = `${p.x}px`; held.pin.style.top = `${p.y + w.scrollY}px`; return; }
    const y0 = held.y + held.sy, y1 = p.y + w.scrollY;
    Object.assign(held.box.style, { left: `${Math.min(held.x, p.x)}px`, top: `${Math.min(y0, y1)}px`, width: `${Math.abs(p.x - held.x)}px`, height: `${Math.abs(y1 - y0)}px` });
  }, true);
  w.addEventListener('mouseup', (e) => {
    if (!held) return;
    const h = held, p = drawn(e), y0 = h.y + h.sy - w.scrollY; done();
    if (h.pin) {
      if (!h.on) return;
      const c = h.pin._c, s = spot(c); h.pin._moved = true; setTimeout(() => { h.pin._moved = false; }, 0);
      const to = c.fw && s ? anchor(p.x - s.w, p.y, p.x, p.y + s.h) : anchor(p.x, p.y, p.x, p.y);
      delete c.fw; delete c.fh; Object.assign(c, to); active = c.id; keep(); paint(); pins(); return;
    }
    // with a comment open, a plain click only closes it, as in Figma
    if (h.had && !h.on) { if (draft) closeDraft(); unpick(); return; }
    compose({ id: Math.random().toString(36).slice(2, 9), ...(h.on ? anchor(h.x, y0, p.x, p.y) : anchor(h.x, y0, h.x, y0)), dev });
  }, true);
  w.addEventListener('click', (e) => { if (adding && !e.target.closest?.('#rvw')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  w.addEventListener('dragstart', (e) => { if (adding) e.preventDefault(); }, true);
};
const keys = (e) => {
  if (e.target.closest?.('textarea, input, select, [contenteditable]')) return;
  if (e.key === 'Escape') { if (panel.classList.contains('is-open')) sheet(false); else if (draft) closeDraft(); else if (pop) unpick(); else setMode(false); }
  else if (EDIT && e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); setMode(!adding); }
};

const hook = () => {
  doc = frame.contentDocument;
  const s = doc.createElement('style'); s.textContent = PINS; doc.head.append(s);
  layer = doc.createElement('div'); layer.id = 'rvw'; doc.body.append(layer);
  const w = frame.contentWindow;
  marking(w); w.addEventListener('keydown', keys);
  w.addEventListener('scroll', layout, { passive: true }); w.addEventListener('resize', place); w.addEventListener('load', place, true);
  new w.ResizeObserver(place).observe(doc.body);
  setMode(adding); pins(); ready = true; stage.classList.add('is-ready');
};
// their page asks for the choices once it has loaded its parts, and answers again once they stand
addEventListener('message', (e) => {
  if (e.source !== frame.contentWindow || !e.data || e.data.vr !== PAGE) return;
  if (e.data.failed) { $('#wait').textContent = 'The page did not load. Please refresh.'; return; }
  if (e.data.ready && !ready) { frame.contentWindow.postMessage({ vrs2: { blocks: final.blocks, st: final.choices, hid: [], boxes: false, z: 1, act: -1 } }, '*'); const f = frame; setTimeout(() => { if (f === frame) hook(); }, 400); }
});
$('#mode').hidden = !EDIT; $('#foot').hidden = !EDIT;
$('#mode').onclick = () => setMode(!adding);
$('#more').onclick = () => { shut(); sheet(true); }; $('#shut').onclick = () => sheet(false);
document.querySelectorAll('.seg button').forEach((b) => { b.onclick = () => { if (!busy()) setDev(b.dataset.d); }; });
$('#copy').onclick = async () => { await navigator.clipboard.writeText([['c', 'Computer'], ['m', 'Mobile']].map(([d, name]) => [name, notes.filter((c) => c.dev === d)]).filter(([, l]) => l.length).map(([name, l]) => `${name}\n${l.map((c, i) => `${i + 1}. ${c.sec}: ${c.text}`).join('\n')}`).join('\n\n')); note('Copied.'); };
addEventListener('keydown', keys);
small.addEventListener('change', () => { if (!busy()) setDev(dev); });
new ResizeObserver(fit).observe(stage);
setDev(dev); setMode(adding);
frame.src = `page/${PAGE}-present.html#final`;
