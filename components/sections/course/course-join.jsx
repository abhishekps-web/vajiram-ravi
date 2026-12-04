
export default function CourseJoin({ v }) {
  if (!v.join) return null;
  const x = v.join;
  return (
    <div id="join" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <div className={'cu:relative cu:isolate cu:overflow-hidden cu:p-[clamp(28px,3.4vw,44px)] cu:rounded-[20px] cu:text-white cu:max-[560px]:px-5 cu:max-[560px]:py-7 cu:bg-[radial-gradient(48%_60%_at_85%_20%,rgba(255,190,130,.3),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(170,70,30,.25),transparent_70%),linear-gradient(135deg,#E8683A_0%,#D45A2A_55%,#C24E22_100%)] cu:before:content-[""] cu:before:absolute cu:before:-inset-11 cu:before:-z-1 cu:before:pointer-events-none cu:before:opacity-[.14] cu:before:bg-[url(/assets/img/patterns/jaali.svg)] cu:before:[mask:radial-gradient(78%_70%_at_50%_55%,transparent_40%,#000_100%)]'}>
        <h2 className="cu:m-0 cu:[font:500_clamp(26px,2.6vw,34px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-white cu:text-balance">{x.title}</h2>
        <p className="cu:mt-3 cu:mb-0 cu:[font:400_16px/1.6_var(--f)] cu:text-white/85 cu:text-pretty">{x.lead}</p>
        <ol className="cu:grid cu:mt-[26px] cu:mb-0 cu:p-0 cu:list-none">
          {x.steps.map(([t, p], i) => (
            <li key={t} className="rv cu:group cu:relative cu:grid cu:gap-0.5 cu:pl-[58px] cu:pb-[22px] cu:last:pb-0 cu:[&:not(:last-child)]:after:content-[''] cu:[&:not(:last-child)]:after:absolute cu:[&:not(:last-child)]:after:left-[18px] cu:[&:not(:last-child)]:after:top-[41px] cu:[&:not(:last-child)]:after:bottom-[9px] cu:[&:not(:last-child)]:after:border-l-2 cu:[&:not(:last-child)]:after:border-solid cu:[&:not(:last-child)]:after:border-white/40" style={{ '--d': `${0.14 + i * 0.07}s` }}>
              <span className="cu:absolute cu:left-0 cu:-top-[3px] cu:grid cu:place-items-center cu:size-[38px] cu:rounded-full cu:bg-white/15 cu:shadow-[inset_0_0_0_1px_rgba(255,255,255,.5)] cu:[font:600_13px/1_var(--f)] cu:tracking-[.03em] cu:tabular-nums cu:text-white cu:[transition:background-color_.35s_var(--ease),color_.35s_var(--ease),box-shadow_.35s_var(--ease),transform_.45s_var(--spring,ease)] cu:motion-reduce:transition-none cu:fine:group-hover:bg-white cu:fine:group-hover:text-(--brand) cu:fine:group-hover:shadow-[0_8px_18px_-8px_rgba(80,20,0,.55)] cu:fine:group-hover:[transform:scale(1.08)]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <b className="cu:[font:500_19.5px/1.3_var(--f-title,Newsreader,Georgia,serif)] cu:text-white">{t}</b>
              <span className="cu:mt-0.5 cu:[font:400_15px/1.55_var(--f)] cu:text-white/85 cu:text-pretty">{p}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
