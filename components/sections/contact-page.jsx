import TalkToUs from '@/components/sections/home/talk-to-us';
import { bindTalkForm } from '@/components/ui/talk-form';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';
import { ICONS as WHY_ICONS } from '@/components/sections/home/why-choose';

const FORM_ID = 'c-';
const SCREEN = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-start cu:*:w-full cu:[#contact&]:pt-10! cu:max-[640px]:[#contact&]:pt-8!';
const SCREEN_V2 = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-center cu:*:w-full';
const STACK = 'cu:gap-y-8! cu:[&>div:first-child>div:last-child]:w-full cu:[&>div:first-child>div:last-child]:max-w-[880px] cu:[&>form]:max-w-[880px]! cu:min-[641px]:[&>form_button[type=submit]]:max-w-[320px] cu:min-[641px]:[&>form_button[type=submit]]:mx-auto cu:[&>div:first-child>div:last-child]:mt-(--hd-gap)';

const BOXES = 'cu:grid cu:gap-3 cu:m-0 cu:p-0 cu:list-none cu:text-left cu:min-[641px]:grid-cols-3';
const BOXES_V2 = 'cu:grid cu:gap-3 cu:m-0 cu:p-0 cu:list-none cu:text-left cu:min-[641px]:grid-cols-3 cu:[&_h2]:text-[18px] cu:[&_p]:mt-1.5 cu:[&_p]:text-[14px] cu:[&_p]:[overflow-wrap:anywhere]';
const SPLIT = 'cu:min-[1101px]:items-stretch! cu:min-[1101px]:[&>div:first-child>div:last-child]:mt-auto cu:min-[1101px]:[&>div:first-child>div:last-child]:pt-(--hd-gap) cu:[&_h1]:text-left cu:min-[1101px]:grid-cols-[minmax(0,540px)_minmax(0,560px)]! cu:min-[1101px]:justify-center cu:min-[1101px]:gap-x-16!';
const BOX = 'cu:relative cu:flex cu:flex-col cu:p-[26px] cu:max-[640px]:p-[20px] cu:rounded-(--r-card) cu:paper-card cu:text-[#2B1206] cu:[transition:translate_.35s_var(--ease),box-shadow_.35s_var(--ease)] cu:fine:hover:-translate-y-1 cu:focus-within:-translate-y-1 cu:fine:hover:shadow-[0_0_0_1px_rgba(120,95,55,.16),inset_0_0_0_1px_rgba(255,255,255,.7),0_20px_32px_-20px_rgba(40,25,10,.4)] cu:motion-reduce:transition-none cu:motion-reduce:translate-none cu:before:[transition:border-color_.35s_var(--ease)] cu:fine:hover:before:border-(--brand) cu:focus-within:before:border-(--brand) cu:before:absolute cu:before:inset-[10px] cu:before:pointer-events-none cu:before:border cu:before:border-solid cu:before:border-[#E9B48A]';
const HIT = 'cu:absolute cu:inset-0 cu:z-[1] cu:rounded-(--r-card) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)';
const DISC = 'cu:grid cu:place-items-center cu:flex-none cu:size-[56px] cu:max-[640px]:size-[44px] cu:rounded-full cu:bg-white cu:text-(--brand)';
const GLYPH = 'cu:size-[30px] cu:max-[640px]:size-[26px] cu:fill-none cu:stroke-(--brand) cu:[stroke-width:3] cu:[stroke-linecap:round] cu:[stroke-linejoin:round]';
const TITLE = 'cu:m-0 cu:[font:600_22px/1.2_var(--f-title)] cu:max-[640px]:text-[20px] cu:tracking-[-.015em] cu:text-[#2A2016]';
const VAL = 'cu:mt-[12px] cu:mb-0 cu:text-[14.5px] cu:leading-[1.5] cu:text-[#5a4632] cu:text-balance';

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

function Details({ stacked = false }) {
  const D = P.details;
  const B = P.boxes;
  const boxes = [
    { id: 'phone', ...B.phone, val: CENTRE.phone.label, href: CENTRE.phone.href, label: `${B.phone.cta}: ${CENTRE.phone.label}` },
    { id: 'address', ...B.address, val: CENTRE.address, href: CENTRE.maps, ext: true, label: `${D.maps} to ${CENTRE.address} (opens in a new tab)` },
    { id: 'email', ...B.email, val: <>{CENTRE.email.split('@')[0]}@<wbr />{CENTRE.email.split('@')[1]}</>, href: `mailto:${CENTRE.email}`, label: `${B.email.cta} to ${CENTRE.email}` },
  ];
  return (
    <ul className={stacked ? BOXES_V2 : BOXES}>
      {boxes.map((b) => (
        <li key={b.id} className={BOX}>
          <a href={b.href} className={HIT} aria-label={b.label} {...(b.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} />
          <div className="cu:flex cu:items-center cu:gap-[14px]">
            <span aria-hidden="true" className={DISC}><svg viewBox="0 0 48 48" className={GLYPH}>{ICON[b.id]}</svg></span>
            <h2 className={TITLE}>{b.title}</h2>
          </div>
          <p className={VAL}>{b.val}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ContactPage() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro="" eyebrow={false} vertical aside={<Details />} className={SCREEN} innerClassName={STACK} />;
}

export function ContactPageV2() {
  return <TalkToUs p={FORM_ID} source="contact-page" heading="h1" title={P.talkTitle} intro={P.talkIntro} eyebrow={false} aside={<Details stacked />} className={SCREEN_V2} innerClassName={SPLIT} />;
}

export function initContactForm() {
  if (document.getElementById(`${FORM_ID}form`)) bindTalkForm(FORM_ID);
}
