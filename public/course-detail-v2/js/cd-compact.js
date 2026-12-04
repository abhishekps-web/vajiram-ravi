/* The enrol card folds down once the hero has scrolled away (user 2026-12-03, after Udemy's course card: "see how the course card behaves
   when scrolled down, and when the image collapses, there should be a text to show the course heading"). Where the card sticks beside
   the page (1280px and wider), scrolling past the hero folds its picture away and shows the course's name in a line of text at the top
   instead (.cd-hx__mini); scrolling back up to the hero brings the picture back. Narrower, the card sits in the page flow and stays whole */
(() => {
  const card = document.querySelector('.cd-hx__tk'), hero = document.getElementById('top-hero');
  if (!card || !hero) return;
  const wide = matchMedia('(min-width: 1280px)');
  let raf = 0;
  const set = () => {
    raf = 0;
    // folded once the hero's bottom edge has gone up past the card's sticky top (under the nav and the section tabs)
    const stick = parseFloat(getComputedStyle(card).top) || 0;
    card.classList.toggle('is-compact', wide.matches && hero.getBoundingClientRect().bottom < stick);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(set); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  if (wide.addEventListener) wide.addEventListener('change', ask);
  set();
})();
