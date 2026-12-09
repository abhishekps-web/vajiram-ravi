"use client";

import { useEffect } from "react";
import { bindDots } from "@/components/ui/rail";

/**
 * The Current affairs page's own behaviour: the sources' carousel. The header, the Let's talk dialog, the reveals, the FAQ accordion,
 * the footer and the WhatsApp button are the site's and run from the root layout (components/layout/site-behaviour).
 */
export default function CaBehaviour() {
  useEffect(() => {
    // the Why cards' phone dots, each group bound to the row it controls (benefits-whyCards here): WhyChoose's own initWhyDots looks
    // for #whyCards and is never run on this page, so the dots marked nothing and did not follow the swipe (user 2026-12-09, "fix the
    // carousel indicator")
    document.querySelectorAll<HTMLElement>(".fr-page .why__dots").forEach((g) => {
      const dots = [...g.querySelectorAll<HTMLButtonElement>("button[aria-controls]")];
      bindDots(document.getElementById(dots[0]?.getAttribute("aria-controls") ?? ""), dots);
    });
    // the sources' carousel (as the course page's rails), a page at a time: as many cards as are in view make a page (two on wide
    // screens, one on phones), the arrows turn a page and fade out at either end, one dot per page (his dots' look, CarouselDots;
    // the extra ones hidden) marks the page in view and turns to its own
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll<HTMLElement>("[data-car]").forEach((wrap) => {
      const track = wrap.querySelector<HTMLElement>("[data-car-track]");
      if (!track) return;
      const cards = [...track.children] as HTMLElement[];
      const dotBtns = [...wrap.querySelectorAll<HTMLButtonElement>("[role=group] > button")];
      const step = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);
      const perPage = () => Math.max(1, Math.round((track.clientWidth - parseFloat(getComputedStyle(track).paddingLeft) * 2 + parseFloat(getComputedStyle(track).columnGap || "0")) / (step() || 1)));
      const pages = () => Math.ceil(cards.length / perPage());
      const go = (p: number) => {
        const k = Math.max(0, Math.min(pages() - 1, p)) * perPage();
        track.scrollTo({ left: cards[k].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
      };
      const current = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        return track.scrollLeft >= max ? pages() - 1 : Math.round(track.scrollLeft / ((step() || 1) * perPage()));
      };
      const sync = () => {
        const n = pages(), at = current();
        wrap.querySelectorAll<HTMLButtonElement>("[data-car-btn]").forEach((b) => { b.disabled = b.dataset.dir === "-1" ? at <= 0 : at >= n - 1; });
        wrap.classList.toggle("is-static", n <= 1);
        dotBtns.forEach((d, i) => {
          d.hidden = i >= n;
          d.setAttribute("aria-label", `${wrap.dataset.carName || "Sources"}, page ${i + 1} of ${n}`);
          if (i === at) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
        });
      };
      dotBtns.forEach((d, i) => d.addEventListener("click", () => go(i)));
      wrap.querySelectorAll<HTMLButtonElement>("[data-car-btn]").forEach((b) => b.addEventListener("click", () => go(current() + Number(b.dataset.dir))));
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(current() + (e.key === "ArrowRight" ? 1 : -1)); }
      });
      track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
      addEventListener("resize", sync, { passive: true });
      requestAnimationFrame(sync);
    });
  }, []);
  return null;
}
