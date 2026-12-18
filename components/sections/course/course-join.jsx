import Button from '@/components/ui/button';
import { COURSE_PAGE as P } from '@/lib/data/course-details';
import SectionHead from '@/components/ui/section-head';
import { T_H2_COURSE } from '@/components/ui/type';

export default function CourseJoin({ v }) {
  if (!v.join) return null;
  const x = v.join;
  const fees = x.fees;
  const Title = fees ? 'h3' : 'h2';
  return (
    <div id="join" className="rv cu:pt-8 cu:first:pt-0 cu:[[data-page-chaps]+&]:pt-6 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      {fees && (
        <>
          <SectionHead titleFont={T_H2_COURSE} title={x.heading} lead={x.lead} leadWidth={v.leadWide ? '' : undefined} />
          {/* The buttons must fit their card (user 2026-12-08, "smaller screens ui issue with cta": "Enroll in LIVE-Online", 211px, ran
              out of cards down to 210px). The grid is the approved one, untouched (a 248px minimum that put two across was undone the same
              day: "this was not our layout"). Instead, only on narrow cards (smaller laptops; user, "reduce the side padding of the cards
              in smaller screen to adjust the cta, only in smaller screens of laptop"), each card a container: under 250px the card's side
              padding is 14px (was 20) and the badge moves with it; under 240px the button's padding and disc tighten; under 229px (three
              across from about 1250px) the card's padding is 12px and the button 15px with a 30px disc.
              Every button is the card's full width (the system's `fullWidth`, as the sticky fee card's two; user 2026-12-08, "not centre
              aligned", then on a bigger screen "the right side of the card has empty space, fix it properly"): the label centred, the disc
              at the right end, so the three match at every width. Under 250px the full-width button's empty left column (the disc's
              width, which keeps the label centred) becomes the button's padding, so the label still fits (about 182px of 184 at 1250). */}
          <ul className="cu:grid cu:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] cu:gap-4 cu:mt-(--hd-gap) cu:mb-0 cu:p-0 cu:list-none" data-fees>
            {fees.map((c, i) => (
              <li key={c.key} className="rv cu:group cu:@container cu:flex" style={{ '--d': `${0.1 + i * 0.07}s` }} data-fee-card data-current={c.current ? '' : undefined} data-plan={c.plan ?? undefined} data-on={c.current && (!c.plan || i === 0) ? '' : undefined}>
                <div className={`cu:relative cu:flex cu:flex-col cu:w-full cu:pt-6 cu:px-5 cu:@max-[249px]:px-3.5! cu:@max-[228px]:px-3! cu:pb-5 cu:rounded-[14px] cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-transparent cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),box-shadow_.3s_var(--ease),transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-3px)] cu:fine:hover:shadow-[0_14px_30px_-22px_rgba(60,25,5,.45)] cu:group-data-[on]:border-(--brand) cu:group-data-[on]:bg-white cu:group-data-[on]:border-2 cu:group-data-[on]:pt-[23px] cu:group-data-[on]:px-[19px] cu:group-data-[on]:pb-[19px] cu:group-data-[on]:shadow-[0_14px_30px_-24px_rgba(194,65,12,.55)]${!c.current || c.plan ? ' cu:cursor-pointer' : ''}`}>
                <span className="cu:absolute cu:-top-[13px] cu:left-[19px] cu:@max-[249px]:left-[13px] cu:@max-[228px]:left-[11px] cu:inline-flex cu:items-center cu:h-6 cu:px-2.5 cu:rounded-full cu:bg-(--brand) cu:text-white cu:[font:700_11px/1_var(--f)] cu:tracking-[.06em] cu:uppercase cu:opacity-0 cu:[transform:translateY(4px)_scale(.92)] cu:[transition:opacity_.25s_var(--ease),transform_.35s_var(--spring,ease)] cu:motion-reduce:transition-none cu:group-data-[on]:opacity-100 cu:group-data-[on]:[transform:none]">{x.selected}</span>
                <p className="cu:m-0 cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A776A] cu:[transition:color_.25s_var(--ease)] cu:group-data-[on]:text-(--brand)">{c.kind}</p>
                <p className="cu:flex cu:items-baseline cu:gap-1.5 cu:mt-2 cu:mb-0 cu:[font:400_13px/1.3_var(--f)] cu:text-(--body)"><b className="cu:[font:600_26px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)">{c.fee}</b>{P.card.gst}</p>
                <p className="cu:flex-1 cu:mt-2.5 cu:mb-6 cu:max-[640px]:mb-5 cu:[font:400_14px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{c.text}</p>
                <Button href={c.href} variant="outline" size="sm" iconEnd="arrow" fullWidth className="cu:@max-[249px]:[grid-template-columns:var(--btn-px)_minmax(0,1fr)_var(--btn-disc)]! cu:@max-[239px]:[--btn-px:14px]! cu:@max-[239px]:[--btn-gap:8px]! cu:@max-[239px]:[--btn-disc:32px]! cu:@max-[228px]:[--btn-px:10px]! cu:@max-[228px]:[--btn-gap:6px]! cu:@max-[228px]:[--btn-disc:30px]! cu:@max-[228px]:[--btn-fs:15px]!" {...(c.current ? { 'data-talk': '' } : { 'data-course-mode': '' })}>{c.cta}</Button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      {/* the steps card: flat brand orange, the selected tab's colour (user 2026-12-04, "change the bg colour to the same as the tabs
          colour the dark orange colour"; was the Talk to us gradient, #E8683A to #C24E22), the jaali pattern kept over it */}
      <div className={`cu:relative cu:isolate cu:overflow-hidden cu:p-[clamp(28px,3.4vw,44px)] cu:rounded-[20px] cu:text-white cu:max-[560px]:px-5 cu:max-[560px]:py-7 cu:bg-(--brand) cu:before:content-[''] cu:before:absolute cu:before:-inset-11 cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.14] cu:before:bg-[url(/assets/img/patterns/jaali.svg)] cu:before:[mask:radial-gradient(78%_70%_at_50%_55%,transparent_40%,#000_100%)]${fees ? ' rv cu:mt-8' : ''}`} style={fees ? { '--d': '0.12s' } : undefined}>
        <Title className="cu:m-0 cu:[font:500_clamp(26px,2.6vw,34px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-white cu:text-balance">{x.title}</Title>
        {!fees && x.lead && <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-white/85 cu:text-pretty">{x.lead}</p>}
        <ol className="cu:grid cu:gap-[22px] cu:mt-[26px] cu:mb-0 cu:p-0 cu:list-none" data-join-steps="">
          {x.steps.map(([t, p], i) => (
            <li key={t} className="rv cu:relative cu:grid cu:grid-cols-[52px_minmax(0,1fr)] cu:items-start cu:max-[560px]:grid-cols-[44px_minmax(0,1fr)] cu:before:content-[''] cu:last:before:hidden cu:before:absolute cu:before:left-[17.5px] cu:before:top-[40px] cu:before:-bottom-[18px] cu:before:w-px cu:before:bg-[rgba(255,248,238,.35)] cu:max-[560px]:before:left-[15.5px] cu:max-[560px]:before:top-9" style={{ '--d': `${0.14 + i * 0.07}s` }}>
              <span className="cu:grid cu:place-items-center cu:size-9 cu:rounded-full cu:box-border cu:border cu:border-solid cu:border-[rgba(255,248,238,.55)] cu:bg-(--brand) cu:[font:400_14px/1_var(--f)] cu:tabular-nums cu:text-white cu:max-[560px]:size-8 cu:max-[560px]:text-[13px]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="cu:pt-1.5 cu:max-[560px]:pt-1">
                {/* the curriculum's section titles, Mukta (the secondary font) 600 18px (user 2026-12-04, "use the same size as the headings
                    ... for the Indian Polity & Governance under Curriculum and also use secondary font"; was Newsreader 500 20px) */}
                <h4 className="cu:m-0 cu:[font:600_18px/1.35_var(--f)] cu:text-white">{t}</h4>
                {/* the hero facts' label cream (#FFF8EE) at 70% (user 2026-12-04, "keep the colour cream at 70% opacity"; the label is 60%),
                    in regular weight ("try regular"), at the body size */}
                <p className="cu:mt-1 cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-[rgba(255,248,238,.7)] cu:text-pretty">{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// the plan of the other mode's card that was clicked (Classroom · GS + CSAT on the LIVE-Online page): chosen once that mode's page is in
let pendingPlan = null;

export function initCourseFees() {
  const list = document.querySelector('[data-fees]');
  if (!list || list.dataset.bound) return;
  list.dataset.bound = '';
  const cards = [...list.querySelectorAll('[data-fee-card]')];
  const mark = (plan) => cards.forEach((c) => c.toggleAttribute('data-on', c.hasAttribute('data-current') && (!c.dataset.plan || c.dataset.plan === plan)));
  const onChange = (e) => {
    if (!list.isConnected) { document.removeEventListener('change', onChange); return; }
    if (e.target.name === 'coursePlan') mark(e.target.value);
  };
  document.addEventListener('change', onChange);
  list.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    // the other mode's card (LIVE-Online on the classroom page; user 2026-12-08, "LIVE-Online · GS only make it selectable"): a click
    // anywhere on it selects that mode, through its own link, which carries `data-course-mode`, so the page swaps in place as from the
    // fee card's mode tabs (no reload) and that card comes back as the current selection
    const other = e.target.closest('[data-fee-card]:not([data-current])');
    if (other) { pendingPlan = other.dataset.plan || null; other.querySelector('a[data-course-mode]')?.click(); return; }
    const c = e.target.closest('[data-fee-card][data-current][data-plan]');
    const radio = c && document.querySelector(`input[name="coursePlan"][value="${c.dataset.plan}"]`);
    if (!radio || radio.checked) return;
    radio.checked = true;
    radio.dispatchEvent(new Event('change', { bubbles: true }));
  });
  const want = pendingPlan && document.querySelector(`input[name="coursePlan"][value="${pendingPlan}"]`);
  pendingPlan = null;
  if (want && !want.checked) { want.checked = true; want.dispatchEvent(new Event('change', { bubbles: true })); }
  const checked = document.querySelector('input[name="coursePlan"]:checked');
  if (checked) mark(checked.value);
}
