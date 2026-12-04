import Button from '@/components/ui/button';
import { COURSE_PAGE as P } from '@/lib/data/course-details';

export default function CourseJoin({ v }) {
  if (!v.join) return null;
  const x = v.join;
  const fees = x.fees;
  const Title = fees ? 'h3' : 'h2';
  return (
    <div id="join" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      {fees && (
        <>
          <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)">{x.heading}</h2>
          <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{x.lead}</p>
          <ul className="cu:grid cu:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] cu:gap-4 cu:mt-8 cu:mb-0 cu:p-0 cu:list-none" data-fees>
            {fees.map((c, i) => (
              <li key={c.key} className="rv cu:group cu:flex" style={{ '--d': `${0.1 + i * 0.07}s` }} data-fee-card data-current={c.current ? '' : undefined} data-plan={c.plan ?? undefined} data-on={c.current && (!c.plan || i === 0) ? '' : undefined}>
                <div className={`cu:relative cu:flex cu:flex-col cu:w-full cu:pt-6 cu:px-5 cu:pb-5 cu:rounded-[14px] cu:border cu:border-solid cu:border-[#EADBC4] cu:bg-white cu:[transition:border-color_.3s_var(--ease),background-color_.3s_var(--ease),box-shadow_.3s_var(--ease),transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:hover:[transform:translateY(-3px)] cu:fine:hover:shadow-[0_14px_30px_-22px_rgba(60,25,5,.45)] cu:group-data-[on]:border-(--brand) cu:group-data-[on]:bg-[#FFF8F0] cu:group-data-[on]:shadow-[0_14px_30px_-24px_rgba(194,65,12,.55)]${c.current && c.plan ? ' cu:cursor-pointer' : ''}`}>
                <span className="cu:absolute cu:-top-3 cu:left-5 cu:inline-flex cu:items-center cu:h-6 cu:px-2.5 cu:rounded-full cu:bg-(--brand) cu:text-white cu:[font:700_11px/1_var(--f)] cu:tracking-[.06em] cu:uppercase cu:opacity-0 cu:[transform:translateY(4px)_scale(.92)] cu:[transition:opacity_.25s_var(--ease),transform_.35s_var(--spring,ease)] cu:motion-reduce:transition-none cu:group-data-[on]:opacity-100 cu:group-data-[on]:[transform:none]">{x.selected}</span>
                <p className="cu:m-0 cu:[font:700_11.5px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A776A] cu:[transition:color_.25s_var(--ease)] cu:group-data-[on]:text-(--brand)">{c.kind}</p>
                <p className="cu:flex cu:items-baseline cu:gap-1.5 cu:mt-2 cu:mb-0 cu:[font:400_13px/1.3_var(--f)] cu:text-(--body)"><b className="cu:[font:600_26px/1.15_var(--f)] cu:tracking-[-.01em] cu:tabular-nums cu:text-(--ink)">{c.fee}</b>{P.card.gst}</p>
                <p className="cu:flex-1 cu:mt-2.5 cu:mb-0 cu:[font:400_14px/1.55_var(--f)] cu:text-(--body) cu:text-pretty">{c.text}</p>
                <Button href={c.href} variant="outline" size="sm" iconEnd="arrow" className="cu:mt-4 cu:self-start" {...(c.current ? { 'data-talk': '' } : {})}>{c.cta}</Button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className={`cu:@container cu:relative cu:isolate cu:overflow-hidden cu:p-[clamp(28px,3.4vw,44px)] cu:rounded-[20px] cu:text-white cu:max-[560px]:px-5 cu:max-[560px]:py-7 cu:bg-[radial-gradient(48%_60%_at_85%_20%,rgba(255,190,130,.3),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(170,70,30,.25),transparent_70%),linear-gradient(135deg,#E8683A_0%,#D45A2A_55%,#C24E22_100%)] cu:before:content-[''] cu:before:absolute cu:before:-inset-11 cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.14] cu:before:bg-[url(/assets/img/patterns/jaali.svg)] cu:before:[mask:radial-gradient(78%_70%_at_50%_55%,transparent_40%,#000_100%)]${fees ? ' rv cu:mt-8' : ''}`} style={fees ? { '--d': '0.12s' } : undefined}>
        <div className="cu:grid cu:gap-y-7 cu:@min-[720px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] cu:@min-[720px]:grid-rows-[auto_1fr] cu:@min-[720px]:gap-x-12">
          <div>
            <Title className="cu:m-0 cu:[font:500_clamp(26px,2.6vw,34px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-white cu:text-balance">{x.title}</Title>
            {!fees && <p className="cu:mt-3 cu:mb-0 cu:[font:400_16px/1.6_var(--f)] cu:text-white/85 cu:text-pretty">{x.lead}</p>}
          </div>
          <ol className="cu:grid cu:m-0 cu:p-0 cu:list-none cu:@min-[720px]:[grid-area:1/2/3/3]">
            {x.steps.map(([t, p], i) => (
              <li key={t} className="rv cu:group cu:relative cu:pl-[58px] cu:pb-[22px] cu:last:pb-0 cu:[&:not(:last-child)]:after:content-[''] cu:[&:not(:last-child)]:after:absolute cu:[&:not(:last-child)]:after:left-[18px] cu:[&:not(:last-child)]:after:top-[41px] cu:[&:not(:last-child)]:after:bottom-[9px] cu:[&:not(:last-child)]:after:border-l-2 cu:[&:not(:last-child)]:after:border-solid cu:[&:not(:last-child)]:after:border-white/40" style={{ '--d': `${0.14 + i * 0.07}s` }}>
                <span className="cu:absolute cu:left-0 cu:-top-[3px] cu:grid cu:place-items-center cu:size-[38px] cu:rounded-full cu:bg-white/15 cu:shadow-[inset_0_0_0_1px_rgba(255,255,255,.5)] cu:[font:600_13px/1_var(--f)] cu:tracking-[.03em] cu:tabular-nums cu:text-white cu:[transition:background-color_.35s_var(--ease),color_.35s_var(--ease),box-shadow_.35s_var(--ease),transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:bg-white cu:fine:group-hover:text-(--brand) cu:fine:group-hover:shadow-[0_8px_18px_-8px_rgba(80,20,0,.55)] cu:fine:group-hover:[transform:scale(1.08)]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="cu:m-0 cu:[font:500_19.5px/1.3_var(--f-title,Newsreader,Georgia,serif)] cu:text-white">{t}</h4>
                <p className="cu:mt-1 cu:mb-0 cu:[font:400_15px/1.55_var(--f)] cu:text-white/85 cu:text-pretty">{p}</p>
              </li>
            ))}
          </ol>
          {x.cta && (
            <div className="rv cu:@min-[720px]:[grid-area:2/1] cu:@min-[720px]:self-start" style={{ '--d': '0.2s' }}>
              <Button href="#contact" data-talk variant="white" iconEnd="arrow">{x.cta}</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
    const c = e.target.closest('[data-fee-card][data-current][data-plan]');
    const radio = c && document.querySelector(`input[name="coursePlan"][value="${c.dataset.plan}"]`);
    if (!radio || radio.checked) return;
    radio.checked = true;
    radio.dispatchEvent(new Event('change', { bubbles: true }));
  });
  const checked = document.querySelector('input[name="coursePlan"]:checked');
  if (checked) mark(checked.value);
}
