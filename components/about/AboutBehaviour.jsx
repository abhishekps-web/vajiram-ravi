'use client';
import { useEffect } from 'react';

// The About page's own two behaviours, after hydration: the figures over its photograph rolling in (the homepage intro's
// initHeroStats, on its `.hx__stats` row) and the Since 1976 photographs taking turns (initStoryPhotos). The site-wide ones (the
// header, the reveals, the footer) run as on every page (components/layout/SiteBehaviour.jsx, lib/behaviour.js).
export default function AboutBehaviour() {
  useEffect(() => {
    let off = false;
    Promise.all([import('@/components/sections/home/hero-intro'), import('./AboutStory')]).then(([intro, story]) => {
      if (off) return;
      for (const init of [intro.initHeroStats, story.initStoryPhotos]) {
        try { init(); } catch (e) { console.error(`[about] ${init.name} failed`, e); }
      }
    });
    return () => { off = true; };
  }, []);
  return null;
}
