// Shared pieces of the magazine pages (user 2026-12-05): the course body spine (title, lead, section gap) so every section of
// MagazinePage reads as one system with the course page, and the brand diamond for lists.

import { T_H2, T_LEAD } from '@/components/ui/type';

// the type scale's roles (components/ui/type.js, user 2026-12-05)
export const H2 = `cu:m-0 ${T_H2}`;
export const LEAD = `cu:mt-(--hd-in) cu:mb-0 ${T_LEAD}`;
// a section of the body: 32px of padding on the 32px column gap, 64px between sections (56px on phones), as on the course page
export const BOX = 'cu:pt-8 cu:first:pt-0 cu:max-[640px]:pt-7 cu:scroll-mt-[calc(var(--hdr-h)+var(--hdr-gap)+24px)]';

export function Diamond({ className = '' }) {
  return <span className={`cu:absolute cu:left-0.5 cu:top-[9px] cu:size-[7px] cu:bg-(--brand) cu:rotate-45 ${className}`.trim()} aria-hidden="true" />;
}

export function Head({ id, title, lead, d = 0.05 }) {
  return (
    <>
      <h2 id={id} className={`rv ${H2}`} style={{ '--d': `${d}s` }}>{title}</h2>
      {/* a lead of more than one paragraph (Economic Survey's Importance) is a list of them */}
      {lead && [].concat(lead).map((p, i) => <p key={i} className={`rv ${i ? `cu:mt-4 cu:mb-0 ${T_LEAD}` : LEAD}`} style={{ '--d': `${d + 0.05}s` }}>{p}</p>)}
    </>
  );
}
