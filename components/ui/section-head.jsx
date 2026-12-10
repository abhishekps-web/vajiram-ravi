import { T_H2 } from '@/components/ui/type';
import '@/app/tailwind-sections.css';

const LEAD = 'cu:mb-0 cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:text-pretty';

export default function SectionHead({ id, title, lead, as: H = 'h2', lang, reveal = false, d = 0.05, titleFont = T_H2, titleClassName = '', leadWidth = 'cu:max-w-[62ch]', leadGap = 'cu:mt-(--hd-in)', leadClass = '' }) {
  const rv = reveal ? 'rv ' : '';
  const paras = lead ? [].concat(lead) : [];
  return (
    <>
      <H id={id} lang={lang} className={`${rv}cu:m-0 ${titleFont} ${titleClassName}`.trim()} style={reveal ? { '--d': `${d}s` } : undefined}>{title}</H>
      {paras.map((p, i) => (
        <p key={i} className={`${rv}${i ? 'cu:mt-4' : leadGap} ${LEAD} ${leadWidth}${leadClass ? ` ${leadClass}` : ''}`} style={reveal ? { '--d': `${d + 0.05}s` } : undefined}>{p}</p>
      ))}
    </>
  );
}
