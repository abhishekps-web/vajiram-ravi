import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import Tabs, { initTabs } from '@/components/ui/tabs';
import { FAQ_SECTION, faqSlug } from '@/lib/data/faq';

const ANSWER_LINK = [
  'cu:inline-flex cu:items-center cu:gap-1.5 cu:ml-0.5 cu:font-semibold cu:text-(--brand) cu:no-underline',
  'cu:bg-[linear-gradient(currentColor,currentColor)] cu:bg-no-repeat cu:bg-[position:0_100%] cu:bg-[length:0_1.5px] cu:[transition:background-size_.35s_cubic-bezier(.7,0,.2,1)] cu:fine:hover:bg-[length:100%_1.5px]',
  "cu:after:content-['→'] cu:after:transition-transform cu:after:duration-300 cu:after:ease-(--ease) cu:fine:hover:after:translate-x-[3px]",
  'cu:focus-visible:outline-2 cu:focus-visible:outline-offset-3 cu:focus-visible:outline-(--brand) cu:focus-visible:rounded-[2px]',
  'cu:motion-reduce:transition-none cu:motion-reduce:after:transition-none',
].join(' ');

export function FaqItem({ item, className = '', style, hidden }) {
  const cls = ['qa', ...className.split(' ').filter((c) => c && c !== 'qa')].join(' ');
  return (
    <details id={`q-${faqSlug(item.q)}`} className={cls} style={style} hidden={hidden}>
      <summary>
        {item.q}
        <svg className="qa__ic" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <p>
        {item.a}
        {item.link && (
          <>
            {' '}
            <a className={ANSWER_LINK} href={item.link.href} {...(item.link.href.endsWith('#contact') ? { 'data-talk': 'expert' } : {})} {...(item.link.external ? { target: '_blank', rel: 'noopener' } : {})}>{item.link.label}</a>
          </>
        )}
      </p>
    </details>
  );
}

export function FaqList({ items, className = '', itemClassName = '', reveal = false, ...rest }) {
  return (
    <div className={`qas ${className}`.trim()} {...rest}>
      {items.map((it, i) => (
        <FaqItem key={it.q} item={it} className={`${reveal ? 'rv ' : ''}${itemClassName}`} style={reveal ? { '--d': `${Math.min(i, 6) * 0.06 + 0.1}s` } : undefined} />
      ))}
    </div>
  );
}

export function FaqCta({ contact = '#contact', more = false, className = '', d = '.28s' }) {
  return (
    <div className={`rv-btn rv cu:flex-wrap cu:gap-3 ${className}`.trim()} style={{ '--d': d }}>
      <Button href={contact} iconEnd="arrow" data-talk="expert">{FAQ_SECTION.cta}</Button>
      {more && <Button variant="outline" href="/faqs" iconEnd="arrow">{FAQ_SECTION.all}</Button>}
    </div>
  );
}

export function FaqTabs({ groups, label = FAQ_SECTION.title, className = '', variant }) {
  return (
    <div className={className} data-faq-tabs>
      <Tabs variant={variant} className="cu:mt-6 cu:max-w-full" label={label} items={groups.map((g) => ({ id: g.id, label: g.tab, domId: `faqT-${g.id}` }))} />
      {groups.map((g, i) => (
        <FaqList key={g.id} items={g.items} role="tabpanel" id={`faqP-${g.id}`} aria-labelledby={`faqT-${g.id}`} hidden={i > 0 || undefined} data-faq-panel={g.id} className="cu:mt-6! cu:mx-0! cu:max-w-none! cu:w-full cu:[&[hidden]]:hidden!" />
      ))}
    </div>
  );
}

export function initFaqTabs() {
  document.querySelectorAll('[data-faq-tabs]').forEach((box) => {
    const bar = box.querySelector('.tabs');
    if (!bar || bar.dataset.bound) return;
    bar.dataset.bound = '1';
    const panels = [...box.querySelectorAll('[data-faq-panel]')];
    initTabs(bar, {
      onSelect: (id) => {
        const panel = panels.find((p) => p.dataset.faqPanel === id);
        panels.forEach((p) => { p.hidden = p !== panel; });
        if (!panel || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        [...panel.children].forEach((r, i) => {
          r.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 6) * 50, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        });
      },
    });
  });
}

export const FAQ_TITLE_36 = 'cu:[font:500_clamp(26px,2.8vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)]! cu:tracking-[-.01em]!';

export default function FaqSection({ id = 'faq', headingId = 'faqH', title = FAQ_SECTION.title, intro = FAQ_SECTION.intro, items, cta = true, more = false, contact, small = false }) {
  return (
    <SectionWrapper id={id} labelledBy={headingId} compact className="sheet sheet--pad sheet--gap faq">
      <div className="faq__l">
        <h2 id={headingId} className={`h2 h2--sec rv cu:mt-0! ${small ? FAQ_TITLE_36 : ''}`} style={{ '--d': '.12s' }}>{title}</h2>
        {intro && <p className="intro rv" style={{ '--d': '.2s' }}>{intro}</p>}
        {cta && <FaqCta more={more} contact={contact} />}
      </div>
      <FaqList items={items} id="faqList" />
    </SectionWrapper>
  );
}
