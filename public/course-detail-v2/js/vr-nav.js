/* The base site's header behaviour (abhishekps-web/vajiram-ravi staging, components/layout/navigation-bar.jsx: initNavMenus, setDrawer,
   setMega, initNavCurrent, initNavScrolled, initNavMore, initLangSwitch), as one plain script for the static pages. The markup, with its
   mega menus already rendered, and css/vr-nav.css come from .claude/scripts/port-nav.js. The current section is data-section on #nav
   (courses or study). The same file serves every static page that takes this header. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.2, .7, .2, 1)';
  const MORE_GAP = 40;
  const MORE_ORDER = ['contact', 'faq', 'batches', 'toppers'];
  const COURSES = document.getElementById('nav')?.dataset.courses || 'course-finder.html';   // (data-courses: where All courses goes, set by port-nav.js)

  const drawer = $('#drawer'), burger = $('#burger'), scrim = $('#megaScrim'), nav = $('#nav');
  if (!nav) return;
  const megas = [];

  const rise = (els, dy, step) => {
    if (reduce) return;
    els.forEach((el, i) => el.animate([{ opacity: 0, translate: `0 ${dy}px` }, { opacity: 1, translate: '0 0' }],
      { duration: 400, delay: i * step + 40, easing: EASE, fill: 'backwards' }));
  };

  const setDrawer = open => {
    if (!drawer) return;
    const was = !drawer.hidden;
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', open);
    if (!open) $$('[data-dm-btn]', drawer).forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (open && !was) {
      if (!reduce) drawer.animate([{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: EASE });
      rise([...drawer.children], 6, 25);
    }
  };
  const setMega = open => megas.forEach(m => m.set(open && m === megas[0]));

  const navMega = (wrap, btn, href) => {
    if (!wrap || !btn) return;
    const isOpen = () => wrap.hasAttribute('data-open');
    const set = open => {
      if (open) megas.forEach(m => m !== api && m.set(false));
      const was = isOpen();
      wrap.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', open);
      scrim?.toggleAttribute('data-open', megas.some(m => m.isOpen()));
      nav.toggleAttribute('data-mega', megas.some(m => m.isOpen()));
      if (open && !was) rise($$('[data-mega-col]', wrap), 8, 35);
    };
    let t;
    btn.addEventListener('click', e => {
      if (href && e.detail > 0 && matchMedia('(hover: hover)').matches) { location.assign(href); return; }
      set(!isOpen());
    });
    wrap.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); set(true); } });
    wrap.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') t = setTimeout(() => set(false), 160); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) set(false); });
    wrap.addEventListener('focusout', e => { if (!wrap.contains(e.relatedTarget)) set(false); });
    btn.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault(); set(true);
      $('[data-mega-col] a', wrap)?.focus();
    });
    wrap.addEventListener('click', e => { if (e.target.closest('[data-mega-close]')) set(false); });
    const api = { set, isOpen };
    megas.push(api);
  };

  // menus and the phone drawer
  if (drawer && burger) {
    burger.addEventListener('click', () => setDrawer(drawer.hidden));
    const subs = $$('[data-dm-btn]', drawer);
    subs.forEach(b => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      subs.forEach(o => o.setAttribute('aria-expanded', o === b && open));
      if (open) rise($$('section, a', $('#' + b.getAttribute('aria-controls'))), 6, 18);
    }));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
  }
  navMega($('#explore'), $('#exploreBtn'), COURSES);
  navMega($('#studyNav'), $('#studyBtn'));
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMega(false); setDrawer(false); } });

  // the current section (data-section on #nav, set by port-nav.js --current), and the menu items that are this page
  const section = { courses: '#exploreBtn', study: '#studyBtn' }[nav.dataset.section];
  if (section) $(section)?.setAttribute('data-current', '');
  const norm = p => p.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
  const here = norm(location.pathname);
  $$('#nav a[data-own-page]').forEach(a => { if (norm(new URL(a.getAttribute('href'), location.href).pathname) === here) { a.setAttribute('aria-current', 'page'); a.setAttribute('data-current', ''); } });

  // the bar is clear at the top of the page and fills once it scrolls
  let tick = false;
  const top = () => { tick = false; nav.toggleAttribute('data-top', scrollY <= 2); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(top); } }, { passive: true });
  top();

  // links that would come within 40px of the language switch move into "More"
  (() => {
    const wrap = $('#navMore'), btn = $('#moreBtn'), menu = $('#moreMenu'), links = $('#navLinks'), end = $('#navEnd');
    if (!wrap || !btn || !menu || !links || !end) return;
    const barLink = k => links.querySelector(`:scope > a[data-more="${k}"]`);
    const twin = k => menu.querySelector(`[data-more="${k}"]`);
    const isOpen = () => wrap.hasAttribute('data-open');
    const setOpen = open => {
      wrap.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', open);
      if (open) setMega(false);
    };
    const free = () => {
      const kids = [...links.children].filter(e => !e.hidden && e.getClientRects().length && getComputedStyle(e).display !== 'none');
      const right = Math.max(...kids.map(e => e.getBoundingClientRect().right));
      return end.getBoundingClientRect().left - right;
    };
    const fit = () => {
      MORE_ORDER.forEach(k => { barLink(k)?.removeAttribute('data-over'); const t = twin(k); if (t) t.hidden = true; });
      wrap.hidden = true;
      if (getComputedStyle(links).display !== 'none') {
        for (const k of MORE_ORDER) {
          if (free() >= MORE_GAP) break;
          barLink(k)?.setAttribute('data-over', '');
          const t = twin(k); if (t) t.hidden = false;
          wrap.hidden = false;
        }
      }
      if (wrap.hidden && isOpen()) setOpen(false);
    };
    let frame = 0;
    const refit = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };
    btn.addEventListener('click', e => { e.stopPropagation(); setOpen(!isOpen()); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', e => { if (isOpen() && !wrap.contains(e.target)) setOpen(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); } });
    wrap.addEventListener('focusout', e => { if (isOpen() && !wrap.contains(e.relatedTarget)) setOpen(false); });
    ['#exploreBtn', '#studyBtn'].forEach(s => $(s)?.addEventListener('click', () => setOpen(false)));
    addEventListener('resize', refit);
    document.fonts?.ready.then(refit);
    fit();
  })();

  // the EN / हिं switch (a mock, as on the base site: it only moves the thumb)
  $$('[data-lang-sw]').forEach(w => $$('button[data-lang]', w).forEach(b => b.addEventListener('click', () => {
    w.dataset.cur = b.dataset.lang;
    $$('button[data-lang]', w).forEach(x => x.setAttribute('aria-pressed', x === b));
  })));
})();
