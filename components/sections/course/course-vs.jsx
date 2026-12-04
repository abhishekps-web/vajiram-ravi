
const sxIc = (d) => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={d} /></svg>;


export default function CourseVs({ v }) {
  if (!v.vs) return null;
  const x = v.vs;
  return (
    <div id="vs" className="rv cu:pt-8 cu:border-0 cu:border-t cu:border-solid cu:border-[rgba(45,18,4,.1)] cu:first:pt-0 cu:first:border-t-0 cu:[[data-page-chaps]+&]:pt-0 cu:[[data-page-chaps]+&]:border-t-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+132px)]" style={{ '--d': '0.05s' }}>
      <h2 className="cu:m-0 cu:[font:500_clamp(24px,2.2vw,30px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance">{x.title}</h2>
      <p className="cu:mt-3 cu:mb-0 cu:max-w-[62ch] cu:[font:400_15.5px/1.65_var(--f)] cu:text-(--body) cu:text-pretty">{x.lead}</p>
      <div className="rv cu:mt-7 cu:overflow-hidden cu:border cu:border-solid cu:border-[#EADBC4] cu:rounded-[12px] cu:bg-white" style={{ '--d': '0.12s' }}>
        <table className="cu:w-full cu:border-separate cu:[border-spacing:0] cu:table-fixed cu:max-[860px]:block">
          <caption className="cu:sr-only">{x.caption}</caption>
          <thead className="cu:max-[860px]:block">
            <tr className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <td className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:w-[22%] cu:pl-[30px]! cu:max-[860px]:w-auto cu:max-[860px]:pl-4! cu:pt-[26px]! cu:pb-[22px]! cu:align-bottom! cu:max-[860px]:hidden" />
              <th scope="col" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:pt-[26px]! cu:pb-[22px]! cu:align-bottom! cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF] cu:shadow-[inset_0_3px_0_var(--brand)]"><span className="cu:block cu:[font:600_11px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A776A] cu:text-(--brand)">{x.us[0]}</span><span className="cu:block cu:mt-2 cu:[font:500_22px/1.25_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.005em] cu:text-(--ink) cu:max-[860px]:text-[18px]">{x.us[1]}</span></th>
              <th scope="col" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:pt-[26px]! cu:pb-[22px]! cu:align-bottom!"><span className="cu:block cu:[font:600_11px/1.3_var(--f)] cu:tracking-[.1em] cu:uppercase cu:text-[#8A776A]">{x.them[0]}</span><span className="cu:block cu:mt-2 cu:[font:500_22px/1.25_var(--f-title,Newsreader,Georgia),serif] cu:tracking-[-.005em] cu:text-(--ink) cu:max-[860px]:text-[18px]">{x.them[1]}</span></th>
            </tr>
          </thead>
          <tbody className="cu:max-[860px]:block">
            {x.rows.map(([k, us, them]) => (
              <tr key={k} className="cu:max-[860px]:grid cu:max-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <th scope="row" className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:w-[22%] cu:pl-[30px]! cu:max-[860px]:w-auto cu:max-[860px]:pl-4! cu:[font:500_17px/1.35_var(--f-title,Newsreader,Georgia),serif]! cu:text-(--ink)! cu:max-[860px]:col-span-full cu:max-[860px]:pt-3.5 cu:max-[860px]:pb-2.5 cu:max-[860px]:border-b-0 cu:max-[860px]:bg-[#FCF8F2] cu:max-[860px]:text-[16px]!">{k}</th>
                <td className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:relative cu:pl-[60px]! cu:max-[860px]:pl-11! cu:bg-[#FFF8F0] cu:border-b-[#F3E2CF] cu:text-(--ink)!"><span className="cu:absolute cu:left-[26px] cu:top-5 cu:grid cu:place-items-center cu:size-5 cu:rounded-full cu:[&_svg]:size-3.5 cu:max-[860px]:left-3.5 cu:max-[860px]:top-[15px] cu:bg-[linear-gradient(135deg,#F06A2C_0%,#E85020_45%,#C2410C_100%)] cu:text-white cu:shadow-[0_3px_8px_-3px_rgb(194_65_12/.55)] cu:[&_path]:[stroke-width:2.2]">{sxIc('M4.5 8.2l2.3 2.3 4.7-5')}</span><span className="cu:sr-only">{x.us[1]}: </span>{us}</td>
                <td className="cu:text-left cu:align-top cu:px-[26px] cu:py-[18px] cu:border-0 cu:border-b cu:border-solid cu:border-[#EADBC4] cu:[font:400_15.5px/1.55_var(--f)] cu:text-(--body) cu:max-[860px]:px-4 cu:max-[860px]:py-3.5 cu:max-[860px]:text-[14.5px] cu:[tr:last-child>&]:border-b-0 cu:relative cu:pl-[60px]! cu:max-[860px]:pl-11! cu:text-[#6B6B6B]!"><span className="cu:absolute cu:left-[26px] cu:top-5 cu:grid cu:place-items-center cu:size-5 cu:rounded-full cu:[&_svg]:size-3.5 cu:max-[860px]:left-3.5 cu:max-[860px]:top-[15px] cu:bg-[linear-gradient(135deg,#BDB2A8_0%,#A89C91_45%,#8F8378_100%)] cu:text-white cu:shadow-[0_3px_8px_-3px_rgb(110_98_88/.45)] cu:[&_path]:[stroke-width:2.2]">{sxIc('M5 8h6')}</span><span className="cu:sr-only">{x.them[1]}: </span>{them}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
