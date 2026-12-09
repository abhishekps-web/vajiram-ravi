'use client';
import { useEffect, useRef, useState } from 'react';

// "Share article" (user 2026-12-09, "for these pages fee structure, disclaimer, accommodation we need a option like this to share the
// article, this can be placed in the hero under the read time", after a "SHARE ARTICLE" box with X, LinkedIn, Facebook and a link icon):
// a caps label over six 40px icon controls (WhatsApp and Instagram added, user 2026-12-09, "add insta and whats app too"); first in the hero, under the read time.
// The share links are built from the page's own address once it is in the browser (the page knows no host when it is built); before
// that they point at nothing and are not focusable. X, LinkedIn, Facebook and WhatsApp open their share pages in a new tab; Instagram opens the phone's share sheet (or copies the link); the link icon copies
// the address and says "Link copied" for 2s (also read out). Hover (fine pointers) and focus: brand, lifting 2px.
// Moved out of the hero to just before the FAQs, as one row (user 2026-12-09, "remove the share article from the hero and move it just
// before faq", after a reference row: "Send this article to someone who'd like it." with grey LinkedIn, Facebook, Twitter and link
// icons beside it): the line 600 18px ink, the icons the body grey, no hairlines (user 2026-12-09, "remove the line"); the icons wrap under the line on phones.
const LABEL = 'cu:m-0 cu:[font:600_18px/1.35_var(--f)] cu:text-(--ink) cu:max-[640px]:text-[17px]';
const ICON = 'cu:inline-grid cu:place-items-center cu:size-11 cu:rounded-full cu:text-[#5A4632] cu:no-underline cu:bg-transparent cu:border-0 cu:p-0 cu:cursor-pointer cu:[transition:color_.25s_var(--ease),translate_.35s_var(--ease-out,cubic-bezier(.16,1,.3,1)),background-color_.25s_var(--ease)] cu:fine:hover:text-(--brand) cu:fine:hover:-translate-y-0.5 cu:fine:hover:bg-[rgba(194,65,12,.08)] cu:focus-visible:text-(--brand) cu:focus-visible:outline-2 cu:focus-visible:outline-offset-2 cu:focus-visible:outline-(--brand) cu:[-webkit-tap-highlight-color:transparent]';
const SVG = { width: 22, height: 22, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' };
const ICONS = {
  x: <svg {...SVG} fill="currentColor"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.57l11.1 14.47Z" /></svg>,
  linkedin: <svg {...SVG} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 10.5V16" /><circle cx="8" cy="7.9" r=".6" fill="currentColor" stroke="none" /><path d="M11.5 16v-5.5M11.5 13.2c0-1.6 1-2.7 2.3-2.7s2.2.9 2.2 2.6V16" /></svg>,
  facebook: <svg {...SVG} fill="currentColor"><path d="M13.5 21v-7.5h2.55l.4-3h-2.95V8.6c0-.85.25-1.45 1.5-1.45h1.55V4.5a20 20 0 0 0-2.3-.12c-2.25 0-3.8 1.38-3.8 3.9v2.22H8v3h2.45V21h3.05Z" /></svg>,
  whatsapp: <svg {...SVG} fill="currentColor"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm0 17.2c-1.4 0-2.8-.4-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.8 7.8 0 1 1 12 19.7Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.7 1.6.6 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1 0-.2-.2-.2-.4-.3Z" /></svg>,
  instagram: <svg {...SVG} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.9" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" stroke="none" /></svg>,
  link: <svg {...SVG} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13.5a4.5 4.5 0 0 0 6.36.4l2.8-2.8a4.5 4.5 0 0 0-6.36-6.36l-1.3 1.3" /><path d="M14 10.5a4.5 4.5 0 0 0-6.36-.4l-2.8 2.8a4.5 4.5 0 0 0 6.36 6.36l1.3-1.3" /></svg>,
};
const NETS = [
  ['linkedin', 'Share on LinkedIn', (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ['facebook', 'Share on Facebook', (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`],
  ['x', 'Share on X', (u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
  ['whatsapp', 'Share on WhatsApp', (u, t) => `https://wa.me/?text=${t}%20${u}`],
];

export default function ShareArticle({ label = 'Send this article to someone who’d like it.', copied = 'Link copied', copyLabel = 'Copy the link', instaLabel = 'Share on Instagram', groupLabel = 'Share this article', className = '' }) {
  const [page, setPage] = useState(null);
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => {
    const u = new URL(location.href); u.hash = '';
    setPage({ url: u.toString(), title: document.title });
    return () => clearTimeout(timer.current);
  }, []);
  const copy = async () => {
    if (!page) return;
    try { await navigator.clipboard.writeText(page.url); } catch {
      const t = document.createElement('textarea'); t.value = page.url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.append(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove();
    }
    setDone(true); clearTimeout(timer.current); timer.current = setTimeout(() => setDone(false), 2000);
  };
  // Instagram has no share link for a web address: the phone's share sheet (which lists Instagram) where there is one, else the link is
  // copied to paste into Instagram
  const insta = async () => {
    if (!page) return;
    if (navigator.share) { try { await navigator.share({ title: page.title, url: page.url }); return; } catch (e) { if (e?.name === 'AbortError') return; } }
    copy();
  };
  const u = page ? encodeURIComponent(page.url) : '', t = page ? encodeURIComponent(page.title) : '';
  return (
    <div className={`rv cu:flex cu:flex-wrap cu:items-center cu:gap-x-10 cu:gap-y-2 ${className}`}>
      <p className={LABEL}>{label}</p>
      <div className="cu:flex cu:items-center cu:gap-1 cu:-mx-2.5" role="group" aria-label={groupLabel}>
        {NETS.map(([k, name, href]) => (
          <a key={k} className={ICON} href={page ? href(u, t) : undefined} tabIndex={page ? undefined : -1} target="_blank" rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}>{ICONS[k]}</a>
        ))}
        <button type="button" className={ICON} onClick={insta} aria-label={instaLabel}>{ICONS.instagram}</button>
        <button type="button" className={ICON} onClick={copy} aria-label={copyLabel}>{ICONS.link}</button>
        <span role="status" className={`cu:ml-1 cu:[font:600_13px/1.2_var(--f)] cu:text-(--brand) cu:[transition:opacity_.25s_var(--ease)] ${done ? 'cu:opacity-100' : 'cu:opacity-0'}`}>{done ? copied : ''}</span>
      </div>
    </div>
  );
}
