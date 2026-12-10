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
// `rail`: the cards as one sliding row at every width with prev / next arrows and a dot per scroll position (the magazine pages'
// Read alongside with more than three cards, user 2026-12-11, "if there are more cards we are using a carousel approach", the
// sliding row of the course page's Related courses); the homepage keeps its grid and phone swipe row.
export default function Resources({ items = RESOURCES, label = 'Free resources', title = 'Your preparation can begin today.', intro = 'Daily current affairs, a monthly magazine and the official papers, free, from the Vajiram & Ravi editorial desk.', titleClass = '', className = '', rail = false }) {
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
        {rail ? (
          <div className="sm__rail">
          <ul className="sm__grid sm__grid--res" id="resGrid" data-rail="">
            {items.map(r => <ResourceCard key={r.title} {...r} />)}
          </ul>
          <div className="sm__nav">
            <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label="Previous resources" className="sm__arw" data-res-prev="" />
            <CarouselDots className="sm__dots" tone="light" label="Choose a resource" labels={items.map((r, i) => `Show ${i + 1} of ${items.length}`)} controls="resGrid" />
            <Button variant="outline" size="sm" iconOnly iconStart="arrow" label="Next resources" className="sm__arw" data-res-next="" />
          </div>
          </div>
        ) : (
          <>
            <ul className="sm__grid sm__grid--res" id="resGrid">
              {items.map(r => <ResourceCard key={r.title} {...r} />)}
            </ul>
            <CarouselDots className="sm__dots" tone="light" label="Choose a resource" labels={items.map(r => `Show ${r.title}`)} controls="resGrid" />
          </>
        )}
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
  const track = document.getElementById('resGrid');
  if (track?.hasAttribute('data-rail')) return initResourceRail(track);
  bindDots(track, $$('#resources .sm__dots > button'));
}

// the sliding row (`rail`): one step is a card and its gap; a dot per scroll position (the cards that can lead the row), the spare
// dots hidden; the arrows step one card and turn off at the ends
function initResourceRail(track) {
  const dots = $$('#resources .sm__dots > button'), prev = document.querySelector('[data-res-prev]'), next = document.querySelector('[data-res-next]');
  const cards = [...track.children];
  const smooth = () => (reduce ? 'auto' : 'smooth');
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);
  const stops = () => Math.max(1, cards.length - Math.round((track.clientWidth - parseFloat(getComputedStyle(track).paddingLeft) - parseFloat(getComputedStyle(track).paddingRight) + (step() - cards[0].offsetWidth)) / (step() || 1)) + 1);
  let tick = 0;
  const sync = () => {
    tick = 0;
    const n = stops(), max = track.scrollWidth - track.clientWidth;
    const at = track.scrollLeft >= max - 2 ? n - 1 : Math.min(n - 1, Math.round(track.scrollLeft / (step() || 1)));
    dots.forEach((d, i) => { d.hidden = i >= n; if (i === at) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max - 2;
  };
  dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * step(), behavior: smooth() })));
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(sync); }, { passive: true });
  addEventListener('resize', sync, { passive: true });
  sync();
}
