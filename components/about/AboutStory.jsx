import CarouselDots from '@/components/ui/carousel-dots';
import SectionWrapper from '@/components/ui/section-wrapper';
import SectionLabel from '@/components/ui/section-label';
import { photoSrcSet } from '@/lib/photo';
import '@/app/tailwind-sections.css';
import { ABOUT_STORY, ABOUT_PHOTOS } from '@/lib/data/about';

// How it started (Since 1976): the homepage's "Why Vajiram & Ravi" photograph-and-story block (components/sections/WhyChoose.jsx,
// its classes as they are), with the About page's story, and the institute's photographs taking turns in its frame as the homepage
// banner shows its slides: each fades in over the last and drifts slowly closer while it shows, and CarouselDots (tone "hero", the
// current dot filling as it plays) sit over the photograph's foot on a dark fade; a dot, the arrow keys or a swipe changes it
// (initStoryPhotos, run by AboutBehaviour). The slides' own styles: public/css/about.css (.ab-slide …).
export default function AboutStory() {
  return (
    <SectionWrapper id="started" labelledBy="started-legacyH" compact className="cu:[background:var(--ground-jaali)] cu:overflow-clip">
      <div className="cu:grid cu:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] cu:max-[900px]:grid-cols-1 cu:items-center cu:gap-x-[clamp(24px,5vw,72px)] cu:gap-y-[28px] cu:text-left">
        <figure className="rv ab-car cu:m-0 cu:aspect-[3/4] cu:w-[min(100%,calc((100svh-var(--hdr-h)-64px)*.75))] cu:max-[900px]:w-[min(100%,360px)] cu:max-[640px]:w-full cu:max-[640px]:aspect-video cu:overflow-hidden cu:rounded-(--r-card) cu:bg-[#eadbc4] cu:[box-shadow:0_24px_48px_-32px_rgb(80_48_16/.35)]" style={{ '--d': '.05s' }}>
          {ABOUT_PHOTOS.map((p, i) => (
            <img key={p.src} src={p.src} srcSet={photoSrcSet(p.src, p.w)} sizes="(max-width: 900px) 92vw, 30vw" alt={p.alt} width={p.w} height={p.h}
              decoding="async" loading={i ? 'lazy' : undefined} className={i ? 'ab-slide' : 'ab-slide on'} style={p.pos ? { objectPosition: p.pos } : undefined} />
          ))}
          <span aria-hidden="true" className="ab-car__fade" />
          <div className="ab-car__dots">
            <CarouselDots as="p" tone="hero" className="ab-dots" label="Choose a photograph" labels={ABOUT_PHOTOS.map(p => `Show ${p.name}`)} active={0} />
          </div>
        </figure>
        <header id="started-legacy" className="cu:flex cu:flex-col cu:items-start">
          <SectionLabel>{ABOUT_STORY.label}</SectionLabel>
          <h2 id="started-legacyH" className="h2 h2--sec rv cu:mt-(--hd-lbl) cu:mb-0 cu:max-w-[22ch] cu:text-balance cu:max-[640px]:max-w-none" style={{ '--d': '.12s' }}>{ABOUT_STORY.title}</h2>
          {ABOUT_STORY.body.map((para, i) => <p key={i} className={`rv cu:mb-0 cu:text-[clamp(16px,1.25vw,18px)] cu:leading-[1.75] cu:text-[#4a3f35] ${i ? 'cu:mt-[1em]' : 'cu:mt-(--hd-in)'}`} style={{ '--d': `${0.2 + 0.08 * i}s` }}>{para}</p>)}
        </header>
      </div>
    </SectionWrapper>
  );
}

// The photographs' turns, timed as the homepage banner's (initHeroCarousel): 6.5s each, the current dot filling as it plays; it runs
// only while the frame is on screen and the tab is shown, holds while keyboard focus is inside or the pointer is on the dots, and does
// not run at all for reduced motion (the dots still change the photograph).
export function initStoryPhotos() {
  document.querySelectorAll('.ab-car').forEach(fig => {
    if (fig.dataset.on) return;
    fig.dataset.on = '1';
    const DUR = 6.5;
    const slides = [...fig.querySelectorAll('.ab-slide')], N = slides.length;
    const dots = [...fig.querySelectorAll('.ab-dots button')];
    if (N < 2) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0, raf = 0, clock = 0, last = 0, inView = false, tabOn = !document.hidden, hovered = false, focused = false;
    const show = n => {
      cur = n;
      slides.forEach((s, i) => s.classList.toggle('on', i === n));
      dots.forEach((b, i) => { if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    const fill = (i, p) => dots.forEach((el, k) => el.style.setProperty('--p', k === i ? p.toFixed(4) : '0'));
    const held = () => hovered || focused;
    const frame = now => {
      raf = 0;
      clock = (clock + Math.min(100, now - (last || now)) / 1000) % (DUR * N); last = now;
      const i = Math.floor(clock / DUR);
      if (i !== cur) show(i);
      fill(i, clock / DUR - i);
      sync();
    };
    const sync = () => { if (!still && inView && tabOn && !held() && !raf) raf = requestAnimationFrame(frame); };
    const hold = () => { if (held()) { cancelAnimationFrame(raf); raf = 0; } else { last = 0; sync(); } };
    const seek = n => {
      n = (n + N) % N; clock = n * DUR; last = 0;
      show(n); fill(n, still ? 1 : 0);
      sync();
    };
    fill(0, still ? 1 : 0);
    dots.forEach((b, i) => b.addEventListener('click', () => seek(i)));
    const row = fig.querySelector('.ab-dots');
    row?.addEventListener('pointerenter', () => { hovered = true; hold(); });
    row?.addEventListener('pointerleave', () => { hovered = false; hold(); });
    fig.addEventListener('focusin', e => { focused = !!e.target.matches?.(':focus-visible'); hold(); });
    fig.addEventListener('focusout', e => { if (!fig.contains(e.relatedTarget)) { focused = false; hold(); } });
    fig.addEventListener('keydown', e => { if (e.key === 'ArrowRight') seek(cur + 1); else if (e.key === 'ArrowLeft') seek(cur - 1); });
    let x0 = null;
    fig.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    fig.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) seek(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    document.addEventListener('visibilitychange', () => { tabOn = !document.hidden; last = 0; sync(); });
    new IntersectionObserver(es => { inView = es[0].isIntersecting; last = 0; sync(); }, { threshold: .3 }).observe(fig);
  });
}
