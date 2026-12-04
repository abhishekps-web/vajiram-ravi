import Button from '@/components/ui/button';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { bindModal } from '@/components/ui/modal';
import { COURSE_PROOF as R } from '@/lib/data/course-proof';

const YT = (
  <svg viewBox="0 0 40 28" aria-hidden="true" focusable="false"><rect width="40" height="28" rx="7" fill="#FF0000" /><path d="M16 8.5v11l9.5-5.5z" fill="#fff" /></svg>
);

export default function CourseProof() {
  return (
    <div id="proof" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }} data-course-proof>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{R.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty">{R.lead}</p>
      <Tabs className="cu:mt-6 cu:max-w-full" label={R.label} items={R.tabs.map((t) => ({ id: t.id, label: t.label, domId: `prfT-${t.id}` }))} />
      {R.tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`prf-${t.id}`} aria-labelledby={`prfT-${t.id}`} hidden={i > 0 || undefined} data-proof-panel={t.id}>
          <p className="cu:mt-5 cu:mb-0 cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)">{t.note}</p>
          {t.id === 'photos' && (
            <div className="cu:relative cu:mt-4" data-proof-rail>
            <ul className="cu:flex cu:gap-4 cu:m-0 cu:p-0 cu:list-none cu:overflow-x-auto cu:overscroll-x-contain cu:snap-x cu:snap-mandatory cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)" data-proof-track tabIndex={0} aria-label={t.label} data-lenis-prevent-horizontal="">
              {R.photos.map(([src, name, line, w, h]) => (
                <li key={src} className="cu:group cu:shrink-0 cu:basis-[calc((100%-48px)/3.5)] cu:max-[900px]:basis-[calc((100%-32px)/2.5)] cu:max-[560px]:basis-[78%] cu:snap-start cu:m-0" data-proof-item>
                  <span className="cu:relative cu:block cu:overflow-hidden cu:rounded-[10px] cu:bg-[#F4EEE6] cu:aspect-[5/6]"><img className="cu:block cu:size-full cu:object-cover cu:[transition:transform_.9s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.04)]" src={src} alt={`${name}, ${line}`} width={w} height={h} loading="lazy" decoding="async" /></span>
                  <p className="cu:grid cu:gap-0.5 cu:mt-2.5 cu:[&_b]:[font:600_15px/1.3_var(--f)] cu:[&_b]:text-(--ink) cu:[&_small]:[font:400_13.5px/1.35_var(--f)] cu:[&_small]:text-[#7A6A58]"><b>{name}</b><small>{line}</small></p>
                </li>
              ))}
            </ul>
            <div className="cu:flex cu:justify-center cu:gap-3 cu:mt-5 cu:[&[hidden]]:hidden cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[-22px] cu:min-[1024px]:top-0 cu:min-[1024px]:bottom-[52px] cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:items-center cu:min-[1024px]:justify-between cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto cu:min-[1024px]:[&_.btn]:[--btn-bg:#fff] cu:min-[1024px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[1024px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]" data-proof-nav hidden>
              <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={R.prev} data-proof-prev="" />
              <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={R.next} data-proof-next="" />
            </div>
            </div>
          )}
          {t.id === 'videos' && (
            <div className="cu:relative cu:mt-4" data-proof-rail>
            <ul className="cu:flex cu:gap-4 cu:m-0 cu:p-0 cu:list-none cu:overflow-x-auto cu:overscroll-x-contain cu:snap-x cu:snap-mandatory cu:[scrollbar-width:none] cu:[&::-webkit-scrollbar]:hidden cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)" data-proof-track tabIndex={0} aria-label={t.label} data-lenis-prevent-horizontal="">
              {R.videos.map((v) => (
                <li key={v.id} className="cu:group cu:shrink-0 cu:basis-[clamp(240px,32%,300px)] cu:snap-start" data-proof-item>
                  <button type="button" className="cu:block cu:w-full cu:p-0 cu:border-0 cu:bg-transparent cu:text-left cu:cursor-pointer cu:rounded-[10px] cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand)" aria-label={R.play(v)} aria-haspopup="dialog" data-proof-vid={v.id}>
                    <span className="cu:relative cu:block cu:overflow-hidden cu:rounded-[10px] cu:bg-[#F4EEE6] cu:aspect-video">
                      <img className="cu:block cu:size-full cu:object-cover cu:[transition:transform_.9s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.04)]" src={`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`} alt="" width="1280" height="720" loading="lazy" decoding="async" />
                      <span className="cu:absolute cu:left-3 cu:bottom-3 cu:w-10 cu:h-7 cu:[transition:transform_.3s_var(--ease)] cu:fine:group-hover:[transform:scale(1.1)]">{YT}</span>
                    </span>
                    <span className="cu:grid cu:gap-0.5 cu:mt-2.5 cu:[&_b]:[font:600_15px/1.3_var(--f)] cu:[&_b]:text-(--ink) cu:[&_small]:[font:400_13.5px/1.35_var(--f)] cu:[&_small]:text-[#7A6A58]"><b>{v.name}</b><small>AIR {v.rank} · {v.kind}</small></span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="cu:flex cu:justify-center cu:gap-3 cu:mt-5 cu:[&[hidden]]:hidden cu:min-[1024px]:absolute cu:min-[1024px]:inset-x-[-22px] cu:min-[1024px]:top-0 cu:min-[1024px]:bottom-[52px] cu:min-[1024px]:z-2 cu:min-[1024px]:m-0 cu:min-[1024px]:items-center cu:min-[1024px]:justify-between cu:min-[1024px]:pointer-events-none cu:min-[1024px]:[&>*]:pointer-events-auto cu:min-[1024px]:[&_.btn]:[--btn-bg:#fff] cu:min-[1024px]:[&_.btn]:[--btn-shadow:0_8px_18px_-10px_rgba(60,25,5,.45)] cu:min-[1024px]:[&_.btn:disabled]:opacity-0 cu:[&_.btn]:[transition:opacity_.3s_var(--ease)]" data-proof-nav hidden>
              <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label={R.prev} data-proof-prev="" />
              <Button variant="outline" size="sm" iconOnly iconStart="arrow" label={R.next} data-proof-next="" />
            </div>
            </div>
          )}
          {t.id === 'forms' && (
            <div className="cu:grid cu:grid-cols-3 cu:gap-x-5 cu:gap-y-6 cu:mt-4 cu:max-[640px]:grid-cols-2">
              {R.forms.map(([src, name, rank, year, w, h]) => (
                <figure key={src} className="cu:group cu:m-0" data-proof-item>
                  <span className="cu:relative cu:block cu:overflow-hidden cu:rounded-[10px] cu:bg-[#F4EEE6] cu:aspect-[5/7] cu:border cu:border-solid cu:border-[#EADBC4] cu:shadow-[0_14px_28px_-22px_rgba(60,25,5,.35)]">
                    <img className="cu:block cu:size-full cu:object-cover cu:[transition:transform_.9s_cubic-bezier(.22,.8,.24,1)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.04)]" src={src} alt={R.formAlt(name)} width={w} height={h} loading="lazy" decoding="async" />
                    <span className="cu:absolute cu:right-2.5 cu:top-2.5 cu:grid cu:justify-items-center cu:px-2.5 cu:py-1.5 cu:rounded-lg cu:bg-(--brand) cu:text-white cu:[&_b]:[font:700_14px/1.1_var(--f)] cu:[&_small]:[font:500_11px/1.2_var(--f)] cu:[&_small]:opacity-85"><b>AIR {rank}</b><small>{year}</small></span>
                  </span>
                  <figcaption className="cu:grid cu:gap-0.5 cu:mt-2.5 cu:[&_b]:[font:600_15px/1.3_var(--f)] cu:[&_b]:text-(--ink) cu:[&_small]:[font:400_13.5px/1.35_var(--f)] cu:[&_small]:text-[#7A6A58]"><b>{name}</b><small>{R.formKind}</small></figcaption>
                </figure>
              ))}
            </div>
          )}
          {t.id === 'notes' && (
            <div className="cu:grid cu:grid-cols-3 cu:gap-5 cu:mt-4 cu:items-start cu:max-[760px]:grid-cols-1">
              {R.notes.map(([src, name, line, w, h]) => (
                <figure key={src} className="cu:m-0" data-proof-item>
                  <span className="cu:group cu:relative cu:block cu:p-3 cu:rounded-[10px] cu:bg-white cu:border cu:border-solid cu:border-[#EADBC4] cu:[&_img]:block cu:[&_img]:w-full cu:[&_img]:h-auto"><img src={src} alt={R.noteAlt(name)} width={w} height={h} loading="lazy" decoding="async" /></span>
                  <figcaption className="cu:grid cu:gap-0.5 cu:mt-2.5 cu:[&_b]:[font:600_15px/1.3_var(--f)] cu:[&_b]:text-(--ink) cu:[&_small]:[font:400_13.5px/1.35_var(--f)] cu:[&_small]:text-[#7A6A58]"><b>{name}</b><small>{line}</small></figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      ))}
      <dialog className="cu:w-[min(960px,calc(100vw-32px))] cu:max-w-none cu:m-auto cu:p-0 cu:border-0 cu:rounded-[12px] cu:bg-black cu:overflow-hidden cu:outline-none cu:backdrop:bg-[rgba(26,10,2,.72)] cu:backdrop:backdrop-blur-[6px]" id="proofVid" tabIndex={-1} aria-label={R.tabs[1].label}>
        <div className="cu:aspect-video" data-proof-frame />
        <Button variant="outline" size="sm" iconOnly iconStart="close" label={R.close} shadow={false} className="cu:fixed cu:top-4 cu:right-4 cu:[--btn-bg:#fff]!" data-proof-close="" />
      </dialog>
    </div>
  );
}

export function initCourseProof() {
  const box = document.querySelector('[data-course-proof]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '';
  const panels = [...box.querySelectorAll('[data-proof-panel]')];
  initTabs(box.querySelector('.tabs'), {
    onSelect: (id) => {
      panels.forEach((p) => { p.hidden = p.dataset.proofPanel !== id; });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      box.querySelectorAll(`[data-proof-panel="${id}"] [data-proof-item]`).forEach((r, i) => {
        r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 6) * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      });
    },
  });
  box.querySelectorAll('[data-proof-rail]').forEach(bindRail);
  const dlg = box.querySelector('#proofVid');
  const frame = dlg.querySelector('[data-proof-frame]');
  const { open, close } = bindModal(dlg);
  dlg.addEventListener('close', () => { frame.replaceChildren(); });
  dlg.querySelector('[data-proof-close]').addEventListener('click', () => close());
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-proof-vid]');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.proofVid}?autoplay=1&rel=0`;
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.className = 'cu:block cu:size-full cu:border-0';
    frame.replaceChildren(f);
    open();
  });
}

function bindRail(rail) {
  const track = rail.querySelector('[data-proof-track]');
  const nav = rail.querySelector('[data-proof-nav]');
  const prev = rail.querySelector('[data-proof-prev]');
  const next = rail.querySelector('[data-proof-next]');
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
  const sync = () => {
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('keydown', (e) => { if (e.target !== track) return; if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  addEventListener('resize', sync, { passive: true });
  new ResizeObserver(sync).observe(track);
  sync();
}
