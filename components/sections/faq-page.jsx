'use client';
import { useEffect } from 'react';
import SectionWrapper from '@/components/ui/section-wrapper';
import SideIndex from '@/components/ui/side-index';
import Button from '@/components/ui/button';
import { FaqList } from '@/components/ui/faq';
import { FAQ_PAGE as P, FAQ_SECTION as S, FAQ_GROUPS } from '@/lib/data/faq';

const INDEX = FAQ_GROUPS.map(g => ({ id: g.id, label: g.t, count: g.items.length }));

let accordionBound = false;

export default function FaqPage() {
  useEffect(() => {
    if (!accordionBound) {
      accordionBound = true;
      import('@/components/ui/accordion').then(m => m.default());
    }
    const hash = decodeURIComponent(location.hash.slice(1));
    const topic = hash.match(/^topic=([\w-]+)$/);
    const d = hash.startsWith('q-') ? document.getElementById(hash) : null;
    const target = d && d.tagName === 'DETAILS' ? d : topic ? document.getElementById(`faq-${topic[1]}`) : null;
    if (!target) return;
    if (target === d) d.open = true;
    let tries = 0;
    const go = () => {
      if (document.documentElement.classList.contains('vrv-lock') && tries++ < 50) { setTimeout(go, 200); return; }
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (target !== d) { target.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); return; }
      const off = -Math.max(0, (innerHeight - d.offsetHeight) / 2);
      if (window.__lenis) window.__lenis.scrollTo(d, { offset: off });
      else d.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    };
    setTimeout(go, 120);
  }, []);

  return (
    <SectionWrapper id="faq" labelledBy="faqHeroH" compact className="sheet sheet--pad sheet--gap faq cu:overflow-clip! cu:max-[1023px]:pt-0! cu:max-[1023px]:[--cf-top:calc(var(--hdr-h,76px)+var(--hdr-gap,14px))]! cu:max-[1023px]:[&_.cf-side]:py-[11px]! cu:[--cf-bar-h:0px] cu:[--cf-top:calc(var(--hdr-h,76px)+6px)]">
      <div className="cu:text-left cu:grid cu:grid-cols-[280px_minmax(0,1fr)] cu:items-start cu:gap-16 cu:max-[1180px]:gap-10 cu:max-[1180px]:grid-cols-[240px_minmax(0,1fr)] cu:max-[1023px]:grid-cols-1 cu:max-[1023px]:gap-0">
        <div className="cf-main">
          <div>
            {FAQ_GROUPS.map((g, n) => (
              <section key={g.id} id={`faq-${g.id}`} className="cf-group" aria-labelledby={`fqg-${g.id}`}>
                <header className="cf-group__head rv" style={{ '--d': n ? '0s' : '.1s' }}>
                  <h2 id={`fqg-${g.id}`} className="cf-group__t cu:[font:500_clamp(26px,2.6vw,36px)/1.15_var(--f-title)]!">{g.t}</h2>{/* 36px, 500, as the other info pages' section titles (user 2026-12-09); /courses keeps course-finder.css' 600 34px */}
                </header>
                <FaqList items={g.items} reveal className="cu:[#faq_&]:mt-5! cu:[#faq_&]:mx-0! cu:[#faq_&]:w-full! cu:[#faq_&]:max-w-none!" itemClassName="cu:scroll-mt-[calc(var(--hdr-h,76px)+24px)] cu:max-[1023px]:scroll-mt-[calc(var(--hdr-h,76px)+90px)]" />
              </section>
            ))}
          </div>
        </div>
        <SideIndex title={P.sideTitle} items={INDEX} prefix="faq-" hashKey="topic" style={{ '--d': '.2s' }}>
          <div className="cf-help">
            <p className="cf-help__k">{P.help.k}</p>
            <p className="cf-help__t">{P.help.t}</p>
            <p className="cf-help__p">{P.help.p}</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="">{S.cta}</Button>
          </div>
        </SideIndex>
      </div>
    </SectionWrapper>
  );
}
