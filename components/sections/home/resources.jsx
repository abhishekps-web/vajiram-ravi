import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import CarouselDots from '@/components/ui/carousel-dots';
import SectionLabel from '@/components/ui/section-label';
import Stylesheet from '@/components/ui/stylesheet';
import { bindDots } from '@/components/ui/rail';
import { $$, SITE, reduce } from '@/lib/site';
import { RESOURCES } from '@/lib/data/resources';


function ResourceCard({ title, desc, action, tab, image, href, target }) {
  return (
    <li className="sm__card sm__card--res rf">
      <span className="rf__back" aria-hidden="true" />
      <div className="rmk rmk--photo" aria-hidden="true">
        <div className="rmk__obj"><img src={image.src} alt="" width={image.w} height={image.h} loading="lazy" decoding="async" /></div>
      </div>
      <div className="rf__front">
        <span className="rf__tag">{tab}</span>
        <h3 className="sm__t">{title}</h3>
        <p className="sm__d">{desc}</p>
        <div className="rf__stub">
          {href
            ? <Button onDark className="sm__act" href={href} target={target} iconEnd="arrow">{action}</Button>
            : <Button onDark className="sm__act" href="#" data-rs="" iconEnd="arrow">{action}</Button>}
        </div>
      </div>
    </li>
  );
}

// The homepage's Free resources; other pages pass their own cards and heading (the magazine pages' Read alongside, user 2026-12-05):
// `label` null drops the eyebrow. The id stays `resources`, so its styles and behaviours apply (one per page).
// `titleClass`: extra classes for the title (the magazine pages set it to their 36px section titles, user 2026-12-09).
// `className`: extra classes for the section (the magazine pages' beige ground, user 2026-12-10).
export default function Resources({ items = RESOURCES, label = 'Free resources', title = 'Your preparation can begin today.', intro = 'Daily current affairs, a monthly magazine and the official papers, free, from the Vajiram & Ravi editorial desk.', titleClass = '', className = '' }) {
  return (
    <SectionWrapper id="resources" labelledBy="resrcH" compact className={`sm${className ? ` ${className}` : ''}`}>
      <Stylesheet href="/css/resources.css" />
      <div className="sm__in">
        <div className="sm__head">
          <div className="sm__titles">
            {label && <SectionLabel>{label}</SectionLabel>}
            <h2 id="resrcH" className={`h2 h2--sec rv${label ? '' : ' cu:mt-0!'}${titleClass ? ` ${titleClass}` : ''}`} style={{ '--d': '.12s' }}>{title}</h2>
            {intro && <p className="intro rv" style={{ '--d': '.2s' }}>{intro}</p>}
          </div>
        </div>
        <ul className="sm__grid sm__grid--res" id="resGrid">
          {items.map(r => <ResourceCard key={r.title} {...r} />)}
        </ul>
        <CarouselDots className="sm__dots" tone="light" label="Choose a resource" labels={items.map(r => `Show ${r.title}`)} controls="resGrid" />
      </div>
    </SectionWrapper>
  );
}

export function initResourceLinks() {
  $$('[data-rs]').forEach(a => { a.href = SITE; a.target = '_blank'; a.rel = 'noopener'; });
}

export function initResourceCards() {
  $$('#resources .rf').forEach(card => {
    const link = card.querySelector('a.sm__act');
    if (!link) return;
    card.addEventListener('click', e => { if (!e.target.closest('a')) link.click(); });
  });
}

export function initResourceFloat() {
  if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cards = $$('#resources .rf').map(el => ({ el, obj: el.querySelector('.rmk__obj'), k: 0, goal: 0, phase: Math.random() * 6 })).filter(c => c.obj);
  if (!cards.length) return;
  const LIFT = 20, BOB = 7, TILT = 2.4;
  let raf = 0, last = 0;

  const frame = now => {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    let busy = false;
    for (const c of cards) {
      c.k += (c.goal - c.k) * (1 - Math.exp(-dt * (c.goal ? 7 : 5)));
      if (Math.abs(c.goal - c.k) < .001) c.k = c.goal;
      if (c.goal) c.phase += dt * 2.1;
      if (c.k === 0 && !c.goal) { c.obj.style.transform = ''; continue; }
      busy = true;
      const bob = Math.sin(c.phase);
      c.obj.style.transform = `translate3d(0, ${(-LIFT * c.k - bob * BOB * c.k).toFixed(2)}px, 0) rotate(${(-TILT * c.k + bob * .8 * c.k).toFixed(2)}deg)`;
    }
    if (busy) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
  };
  const go = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  cards.forEach(c => {
    const on = () => { c.goal = 1; go(); }, off = () => { c.goal = 0; go(); };
    c.el.addEventListener('pointerenter', on); c.el.addEventListener('pointerleave', off);
    c.el.addEventListener('focusin', on); c.el.addEventListener('focusout', e => { if (!c.el.contains(e.relatedTarget)) off(); });
  });
}

export function initResourceDots() {
  bindDots(document.getElementById('resGrid'), $$('#resources .sm__dots > button'));
}
