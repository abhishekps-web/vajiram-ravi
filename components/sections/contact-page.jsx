import TalkToUs from '@/components/sections/home/talk-to-us';
import { bindTalkForm } from '@/components/ui/talk-form';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';
import { ICONS as WHY_ICONS } from '@/components/sections/home/why-choose';

const FORM_ID = 'c-';
const SCREEN = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-start cu:*:w-full cu:[#contact&]:pt-10! cu:max-[640px]:[#contact&]:pt-8!';
const STACK = 'cu:gap-y-4! cu:[&>div:first-child]:w-full cu:[&>div:first-child>div:last-child]:w-full cu:[&>div:first-child>div:last-child]:max-w-[680px] cu:[&>form]:max-w-[680px]! cu:[&>div:first-child>div:last-child]:mt-(--hd-gap)';

const BOXES = 'cu:grid cu:gap-3 cu:w-full cu:m-0 cu:p-0 cu:list-none cu:text-left cu:min-[720px]:grid-cols-[auto_auto_auto]';
const BOX = 'cu:relative cu:flex cu:items-center cu:justify-center cu:gap-[10px] cu:px-[12px] cu:py-[16px] cu:rounded-(--r-card) cu:paper-card cu:text-[#2B1206] cu:[transition:translate_.35s_var(--ease),box-shadow_.35s_var(--ease)] cu:fine:hover:-translate-y-1 cu:focus-within:-translate-y-1 cu:fine:hover:shadow-[0_0_0_1px_rgba(120,95,55,.16),inset_0_0_0_1px_rgba(255,255,255,.7),0_20px_32px_-20px_rgba(40,25,10,.4)] cu:motion-reduce:transition-none cu:motion-reduce:translate-none cu:before:[transition:border-color_.35s_var(--ease)] cu:fine:hover:before:border-(--brand) cu:focus-within:before:border-(--brand) cu:before:absolute cu:before:inset-[6px] cu:before:rounded-[4px] cu:before:pointer-events-none cu:before:border cu:before:border-solid cu:before:border-[#E9B48A] cu:max-[719px]:justify-start';
const HIT = 'cu:absolute cu:inset-0 cu:z-[1] cu:rounded-(--r-card) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-white';
const DISC = 'cu:grid cu:place-items-center cu:flex-none cu:size-[36px] cu:rounded-full cu:bg-white cu:text-(--brand)';
const GLYPH = 'cu:size-[21px] cu:fill-none cu:stroke-(--brand) cu:[stroke-width:3] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]';
const TITLE = 'cu:m-0 cu:[font:600_18px/1.2_var(--f-title)] cu:tracking-[-.01em] cu:text-[#2A2016] cu:whitespace-nowrap';
const VAL = 'cu:mt-0.5 cu:mb-0 cu:[font:500_13.5px/1.35_var(--f)] cu:text-[#5a4632] cu:whitespace-nowrap';

const ICON = {
  phone: (
    <>
      <path d="M10 7h6.4l3.2 8.6-4.4 2.8a23 23 0 0 0 14.4 14.4l2.8-4.4 8.6 3.2V38a3.2 3.2 0 0 1-3.4 3.2A33 33 0 0 1 6.8 10.4 3.2 3.2 0 0 1 10 7Z" />
      <path d="M33 10.5l3-3M38 15.5l4-1" />
    </>
  ),
  address: WHY_ICONS.place,
  email: (
    <>
      <rect x="5" y="11" width="36" height="27" rx="4" />
      <path d="m6.5 14 16.5 12.5L39.5 14" />
      <path d="M40 5l2.5-2.5M44 9l3-.5" />
    </>
  ),
};

function Details() {
  const D = P.details;
  const B = P.boxes;
  const boxes = [
    { id: 'phone', ...B.phone, val: CENTRE.phone.label, href: CENTRE.phone.href, label: `${B.phone.cta}: ${CENTRE.phone.label}` },
    { id: 'address', ...B.address, val: D.maps, href: CENTRE.maps, ext: true, label: `${D.maps} to ${CENTRE.address} (opens in a new tab)` },
    { id: 'email', ...B.email, val: CENTRE.email, href: `mailto:${CENTRE.email}`, label: `${B.email.cta} to ${CENTRE.email}` },
  ];
  return (
    <ul className={BOXES}>
      {boxes.map((b) => (
        <li key={b.id} className={BOX}>
          <a href={b.href} className={HIT} aria-label={b.label} {...(b.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} />
          <span aria-hidden="true" className={DISC}><svg viewBox="0 0 48 48" className={GLYPH}>{ICON[b.id]}</svg></span>
          <div className="cu:min-w-0">
            <h2 className={TITLE}>{b.title}</h2>
            <p className={VAL}>{b.val}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro="" eyebrow={false} vertical aside={<Details />} className={SCREEN} innerClassName={STACK} />;
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
}
