import Button from '@/components/ui/button';
import SectionWrapper from '@/components/ui/section-wrapper';
import '@/app/tailwind-sections.css';

const GRID = 'cu:grid cu:grid-cols-4 cu:gap-x-6 cu:gap-y-10 cu:max-w-[1200px] cu:mx-auto cu:my-0 cu:p-0 cu:list-none cu:max-[1100px]:grid-cols-3 cu:max-[640px]:grid-cols-2 cu:max-[640px]:gap-x-3.5 cu:max-[640px]:gap-y-7';
// the card's pieces are exported for the GS Mains Probable editions (magazine-archive.jsx, user 2026-12-08), the same card with a title under it
const ITEM = 'cu:group cu:relative';
export const CARD = 'cu:block cu:rounded-(--r-card,12px) cu:no-underline cu:focus-visible:outline-2 cu:focus-visible:outline-offset-4 cu:focus-visible:outline-(--brand)';
export const FRAME = [
  'cu:relative cu:isolate cu:block cu:overflow-hidden cu:rounded-(--r-card,12px) cu:bg-[#EADBC4]',
  'cu:border cu:border-solid cu:border-[rgba(45,18,4,.08)] cu:shadow-[0_18px_36px_-26px_rgba(45,18,4,.55)]',
  'cu:[transition:transform_.4s_var(--ease),box-shadow_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:[transform:translateY(-6px)] cu:fine:group-hover:shadow-[0_28px_44px_-24px_rgba(45,18,4,.55)]',
].join(' ');
export const GO = [
  'cu:pointer-events-none cu:absolute cu:inset-x-0 cu:bottom-[18px] cu:z-[1] cu:flex cu:justify-center cu:scale-75 cu:opacity-0',
  'cu:[transition:opacity_250ms_var(--ease-out),scale_350ms_cubic-bezier(.22,1,.36,1),transform_.4s_var(--ease)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:scale-100 cu:fine:group-hover:opacity-100 cu:fine:group-hover:[&>*]:pointer-events-auto cu:fine:group-hover:[transform:translateY(-6px)]',
  'cu:has-[:focus-visible]:scale-100 cu:has-[:focus-visible]:opacity-100 cu:has-[:focus-visible]:[&>*]:pointer-events-auto',
].join(' ');
export const SHADE = [
  // plain frosted glass (user 2026-12-09, "remove the orange shade and add a plain glassmorphism effect, but it should cover the cta top also, now
  // the bottom part is much covered"): an even 12px blur under a light white tint, no colour; 108px tall (96px on two-up phone cards),
  // so it clears the 44px View button's top (18px up, lifting 6px) by about 40px; only its top 22% fades (mask), the rest is one even pane.
  // Was a brand orange gradient (#C2410C to clear over a third of the cover), heaviest at the foot, which covered the bottom and ended at the button
  'cu:pointer-events-none cu:absolute cu:inset-x-0 cu:bottom-0 cu:h-[108px] cu:max-[640px]:h-[96px] cu:z-[1] cu:bg-[rgba(255,255,255,.16)]',
  'cu:backdrop-blur-[12px] cu:[mask-image:linear-gradient(to_top,#000_78%,transparent)]',
  'cu:opacity-0 cu:[transform:translateY(100%)] cu:[transition:transform_350ms_cubic-bezier(.22,1,.36,1),opacity_250ms_var(--ease-out)] cu:motion-reduce:transition-none',
  'cu:fine:group-hover:opacity-100 cu:fine:group-hover:[transform:none] cu:group-has-[:focus-visible]:opacity-100 cu:group-has-[:focus-visible]:[transform:none]',
].join(' ');
const TITLE = 'cu:block cu:mt-3.5 cu:no-underline cu:[font:500_16px/1.4_var(--f)] cu:text-(--ink) cu:text-balance cu:[transition:color_.25s_ease] cu:group-hover:text-(--brand) cu:max-[640px]:mt-2.5 cu:max-[640px]:text-[15px]';
export const IMG = 'cu:block cu:size-full cu:object-cover cu:[transition:transform_.7s_var(--ease)] cu:motion-reduce:transition-none cu:fine:group-hover:[transform:scale(1.05)]';

const open = (m) => (m.big || m.inline ? m.pdf : `https://docs.google.com/viewer?url=${encodeURIComponent(m.pdf)}`);
const BIG_ACTION = 'Download PDF';

export default function DownloadGrid({ id, labelledBy, items, action, w, h }) {
  return (
    <SectionWrapper id={id} labelledBy={labelledBy} tight>
      <ul className={GRID}>
        {items.map((m, i) => (
          <li key={m.pdf} className={`rv ${ITEM}`} style={{ '--d': `${0.05 + (i % 4) * 0.07}s` }}>
            <div className="cu:relative">
              <a className={CARD} href={open(m)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                <span className={FRAME} style={{ aspectRatio: `${w} / ${h}` }}>
                  <img className={IMG} src={m.cover} alt="" width={w} height={h} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
                  <span className={SHADE} />
                </span>
              </a>
              <span className={GO}>
                <Button variant="white" size="sm" iconEnd="arrow" href={open(m)} target="_blank" ariaLabel={`${m.title}: ${m.big ? BIG_ACTION : action} (opens in a new tab)`}>{m.big ? BIG_ACTION : action}</Button>
              </span>
            </div>
            <a className={TITLE} href={open(m)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">{m.title}</a>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}

