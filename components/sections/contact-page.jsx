import TalkToUs from '@/components/sections/home/talk-to-us';
import { bindTalkForm } from '@/components/ui/talk-form';
import Button from '@/components/ui/button';
import { CONTACT_PAGE as P, CENTRE } from '@/lib/data/contact';

const FORM_ID = 'c-';
const SCREEN = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-start cu:*:w-full cu:[#contact&]:pt-10! cu:max-[640px]:[#contact&]:pt-8!';
const SCREEN_V2 = 'cu:min-h-[calc(100svh-var(--hdr-h)-var(--hdr-gap))] cu:flex cu:flex-col cu:justify-center cu:*:w-full';
const STACK = 'cu:gap-y-8! cu:[&>div:first-child>div:last-child]:w-full cu:[&>div:first-child>div:last-child]:max-w-[880px] cu:[&>form]:max-w-[880px]! cu:min-[641px]:[&>form_button[type=submit]]:max-w-[320px] cu:min-[641px]:[&>form_button[type=submit]]:mx-auto cu:[&>div:first-child>div:last-child]:mt-(--hd-gap)';

const BOXES = 'cu:grid cu:gap-3 cu:m-0 cu:p-0 cu:list-none cu:text-left cu:min-[641px]:grid-cols-3';
const BOXES_V2 = 'cu:grid cu:gap-3 cu:m-0 cu:p-0 cu:list-none cu:text-left cu:min-[641px]:grid-cols-3 cu:[&>li]:p-4 cu:[&_h2]:text-[18px] cu:[&_p]:mt-1.5 cu:[&_p]:text-[14px] cu:[&_p]:[overflow-wrap:anywhere]';
const SPLIT = 'cu:min-[1101px]:items-stretch! cu:min-[1101px]:[&>div:first-child>div:last-child]:mt-auto cu:min-[1101px]:[&>div:first-child>div:last-child]:pt-(--hd-gap) cu:[&_h1]:text-left cu:min-[1101px]:grid-cols-[minmax(0,540px)_minmax(0,560px)]! cu:min-[1101px]:justify-center cu:min-[1101px]:gap-x-16!';
const BOX = 'cu:flex cu:flex-col cu:p-5 cu:rounded-(--r-card) cu:bg-[#FFF6EC] cu:text-[#2B1206] cu:shadow-[0_14px_30px_-22px_rgba(43,18,6,.5)] cu:max-[640px]:p-4';
const TITLE = 'cu:m-0 cu:[font:500_22px/1.15_var(--f-title)] cu:text-[#2B1206]';
const VAL = 'cu:mt-2 cu:mb-0 cu:[font:600_15.5px/1.45_var(--f)] cu:text-[#2B1206] cu:text-balance';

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
          <div className="cu:flex cu:items-center cu:justify-between cu:gap-3">
            <h2 className={TITLE}>{b.title}</h2>
            <Button href={b.href} variant="outline" size={stacked ? 'xs' : 'sm'} iconEnd="arrow" iconOnly shadow={false} label={b.cta} ariaLabel={b.label} {...(b.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} />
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
