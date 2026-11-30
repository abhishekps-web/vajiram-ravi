'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import SearchBox from '@/components/ui/search-box';
import SideIndex from '@/components/ui/side-index';
import { FAQ_PAGE as P, FAQ_GROUPS, faqSlug } from '@/lib/data/faq';
import { CENTRE } from '@/lib/data/contact';

const CHEVRON = (
  <svg className="qa__ic" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ICON = {
  call: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z m18 3-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7',
  visit: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0 M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
};

const Ico = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const EASE = 'cubic-bezier(.2, .7, .2, 1)';

let accordionBound = false;

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const groupsRef = useRef(null);
  const before = useRef(null);
  const change = v => {
    const el = groupsRef.current;
    if (el) before.current = { h: el.offsetHeight, shown: new Set([...el.querySelectorAll('details.qa:not([hidden]), .fq-group:not([hidden])')]) };
    setQuery(v);
  };

  useLayoutEffect(() => {
    const el = groupsRef.current, prev = before.current;
    before.current = null;
    if (!el || !prev || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const h = el.offsetHeight;
    if (h !== prev.h) {
      el.getAnimations().forEach(a => a.cancel());
      el.style.overflow = 'clip';
      const a = el.animate({ height: [`${prev.h}px`, `${h}px`] }, { duration: 420, easing: EASE });
      a.onfinish = a.oncancel = () => { el.style.overflow = ''; };
    }
    el.querySelectorAll('.fq-group:not([hidden]) .cf-group__head.rv:not(.in)').forEach(n => n.classList.add('in'));
    let i = 0;
    el.querySelectorAll('details.qa:not([hidden])').forEach(d => {
      if (!d.classList.contains('in')) { d.style.setProperty('--d', `${Math.min(i++, 6) * 0.04}s`); d.classList.add('in'); return; }
      if (prev.shown.has(d) && prev.shown.has(d.closest('.fq-group'))) return;
      d.animate({ opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, { duration: 380, delay: Math.min(i++, 6) * 40, easing: EASE, fill: 'backwards' });
    });
  }, [query]);
  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const shown = it => terms.every(w => `${it.q} ${it.a}`.toLowerCase().includes(w));
  const count = FAQ_GROUPS.reduce((n, g) => n + g.items.filter(shown).length, 0);
  const index = FAQ_GROUPS.map(g => ({ id: g.id, label: g.t, count: g.items.filter(shown).length })).filter(i => i.count > 0);

  useEffect(() => {
    if (!accordionBound) {
      accordionBound = true;
      import('@/components/ui/accordion').then(m => m.default());
    }
    const id = decodeURIComponent(location.hash.slice(1));
    const d = id.startsWith('q-') ? document.getElementById(id) : null;
    if (d && d.tagName === 'DETAILS') {
      d.open = true;
      let tries = 0;
      const go = () => {
        if (document.documentElement.classList.contains('vrv-lock') && tries++ < 50) { setTimeout(go, 200); return; }
        const off = -Math.max(0, (innerHeight - d.offsetHeight) / 2);
        if (window.__lenis) window.__lenis.scrollTo(d, { offset: off });
        else d.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      setTimeout(go, 120);
    }
  }, []);

  return (
    <SectionWrapper id="faqs" aria-label={P.listLabel} tight className="fq">
      <div className="cf-cols cu:p-0!">
        <div className="cf-main">
          <div className="fq-bar rv" style={{ '--d': '.1s' }}>
            <SearchBox value={query} onChange={change} label={P.searchLabel} className="fq-search" />
            <p className="fq-count" aria-live="polite">{count} {count === 1 ? P.one : P.many}</p>
          </div>
          <div className="fq-groups" ref={groupsRef}>
            {FAQ_GROUPS.map(g => {
              const n = g.items.filter(shown).length;
              return (
                <section key={g.id} id={`cat-${g.id}`} className="fq-group" aria-labelledby={`fg-${g.id}`} hidden={n === 0}>
                  <header className="cf-group__head rv">
                    <h2 id={`fg-${g.id}`} className="cf-group__t">{g.t}</h2>
                    <p className="cf-group__sub">{g.sub}</p>
                  </header>
                  <div className="qas">
                    {g.items.map((it, i) => (
                      <details key={it.q} id={`q-${faqSlug(it.q)}`} className="qa rv" style={{ '--d': `${Math.min(i, 6) * 0.06 + 0.08}s` }} hidden={!shown(it)}>
                        <summary>{it.q}{CHEVRON}</summary>
                        <p>
                          {it.a}
                          {it.link && (
                            <>
                              {' '}
                              <a className="fq-link" href={it.link.href} {...(it.link.external ? { target: '_blank', rel: 'noopener' } : {})}>{it.link.label}</a>
                            </>
                          )}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          {count === 0 && <p className="cf-none">{P.empty} <button type="button" className="cf-clear" onClick={() => change('')}>{P.clear}</button></p>}

          <aside className="fq-more rv" aria-labelledby="fqMoreH">
            <div className="fq-more__l">
              <h2 id="fqMoreH" className="fq-more__t">{P.more.title}</h2>
              <p className="fq-more__p">{P.more.text}</p>
              <Button href="/#contact" iconEnd="arrow">{P.more.cta}</Button>
            </div>
            <ul className="fq-more__list">
              <li><a className="fq-more__a" href={CENTRE.phone.href}><Ico d={ICON.call} /><span><b>{P.more.call}</b>{CENTRE.phone.label}</span></a></li>
              <li><a className="fq-more__a" href={`mailto:${CENTRE.email}`}><Ico d={ICON.mail} /><span><b>{P.more.mail}</b>{CENTRE.email}</span></a></li>
              <li><a className="fq-more__a" href={CENTRE.maps} target="_blank" rel="noopener"><Ico d={ICON.visit} /><span><b>{P.more.visit}</b>{CENTRE.address}</span></a></li>
            </ul>
          </aside>
        </div>
        <SideIndex title={P.sideTitle} items={index} style={{ '--d': '.2s' }}>
          <div className="cf-help">
            <p className="cf-help__k">{P.help.k}</p>
            <p className="cf-help__t">{P.help.t}</p>
            <p className="cf-help__p">{P.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth>{P.help.cta}</Button>
          </div>
        </SideIndex>
      </div>
      <div className="rv cu:mt-[40px] cu:flex cu:justify-center" style={{ '--d': '.1s' }}>
        <Button variant="secondary" href="/" iconStart="arrow-left">{P.back}</Button>
      </div>
    </SectionWrapper>
  );
}
