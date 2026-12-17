'use client';
/* The course finder (/courses). Layout from the Figma "Courses page – final style – 1440" (node 203:6519): a left-aligned title block,
   then two columns: the courses in groups (a mode filter on top, each group a heading, one line and a three-across card grid) and a
   sticky category list with a help card; a closing "Ready to start" block with two paths. Look: this site's own (ground, type, tab bar,
   buttons). `#cat=<family or group>` opens a group. Data: lib/data/course-finder.json (slimmed from the finder's CF_DATA); banners in
   public/assets/img/courses. Styles: public/css/course-finder.css. */
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import CarouselDots from '@/components/ui/carousel-dots';
import CardRail from '@/components/ui/card-rail';
import Button from '@/components/ui/button';
import FilterBar from '@/components/ui/filter-bar';
import SideIndex from '@/components/ui/side-index';
import DATA from '@/lib/data/course-finder.json';
import { GROUPS, MODES, MEDIUMS, FEATURED, FEATURED_START } from '@/lib/data/course-finder';
import CourseCard from '@/components/ui/course-card';
import { startDates } from '@/lib/course-format';

const groupOf = key => GROUPS.find(g => g.id === key || g.fams.includes(key));

const TABS = [['all', 'All'], ['new', 'New'], ['upcoming', 'Upcoming']];
// Every course is in exactly one: Upcoming when a batch date is still ahead, otherwise New (already running, or no date yet).
const status = (raw, now) => {
  if (now == null) return '';
  const ds = startDates(raw);
  return ds.some(d => d >= now) ? 'upcoming' : 'new';
};
/* A category's cards: the shared CardRail (components/ui/card-rail.jsx), with the New / Upcoming pills once the date is known. */
const CourseRail = memo(function CourseRail({ items, now, seeAll }) {
  return <CardRail items={items} noun={['course', 'courses']} tabsLabel="Filter courses" seeAll={seeAll} tabs={now == null ? [] : TABS} tabOf={it => status(it.start, now)} renderItem={it => <CourseCard it={it} now={now} />} />;
});

export default function CourseFinder() {
  const [mode, setMode] = useState('all');
  const [medium, setMedium] = useState('all');
  const [query, setQuery] = useState('');
  const row = useRef(null);
  const [arw, setArw] = useState({ prev: false, next: true, n: 1, i: 0 });
  const [now, setNow] = useState(null);   // set after mount: the batch start shown is the next date still ahead
  const reduce = useRef(false);

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);

  const featured = useMemo(() => FEATURED.map(id => DATA.items.find(i => i.id === id)).filter(Boolean), []);
  const filtering = mode !== 'all' || medium !== 'all' || terms.length > 0;

  // a page = the whole cards that fit the row (the row's padding, kept for the cards' hover room, does not count), so every move lands on a card
  const metrics = tr => {
    const cs = getComputedStyle(tr);
    const gap = parseFloat(cs.columnGap) || 0;
    const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const card = tr.firstElementChild?.getBoundingClientRect().width || tr.clientWidth;
    const step = card + gap;
    const per = Math.max(1, Math.floor((tr.clientWidth - pad + gap + 1) / step));
    return { page: per * step, n: Math.max(1, Math.ceil(tr.children.length / per)), max: tr.scrollWidth - tr.clientWidth };
  };
  const arrows = () => {
    const tr = row.current;
    if (!tr) return;
    const { page, n, max } = metrics(tr);
    const i = tr.scrollLeft >= max - 2 ? n - 1 : Math.min(n - 1, Math.max(0, Math.round(tr.scrollLeft / page)));
    setArw({ prev: tr.scrollLeft > 2, next: tr.scrollLeft < max - 2, n, i });
  };
  const slide = dir => {
    const tr = row.current;
    if (tr) tr.scrollBy({ left: dir * metrics(tr).page, behavior: reduce.current ? 'auto' : 'smooth' });
  };
  const goPage = i => {
    const tr = row.current;
    if (tr) tr.scrollTo({ left: i * metrics(tr).page, behavior: reduce.current ? 'auto' : 'smooth' });
  };
  useEffect(() => {
    arrows();
    window.addEventListener('resize', arrows);
    return () => window.removeEventListener('resize', arrows);
  }, [filtering]);

  const groups = useMemo(() => GROUPS.map(g => ({
    ...g,
    items: DATA.items.filter(it => g.fams.includes(it.f) && (mode === 'all' || it.k === mode || it.k === 'both') && (medium === 'all' || it.l === medium) && terms.every(w => it.t.toLowerCase().includes(w))),
  })).filter(g => g.items.length > 0), [mode, medium, terms]);

  const count = groups.reduce((n, g) => n + g.items.length, 0);
  const clearAll = () => { setMode('all'); setMedium('all'); setQuery(''); };

  const scrollTo = (id, smooth = true) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) el.scrollIntoView({ behavior: smooth && !reduce.current ? 'smooth' : 'auto', block: 'start' });
  };

  useEffect(() => {
    reduce.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setNow(new Date().setHours(0, 0, 0, 0));
    const m = location.hash.match(/^#cat=([\w-]+)/);
    const g = m && groupOf(m[1]);
    if (g) setTimeout(() => scrollTo(g.id, false), 0);
  }, []);

  const featBlock = !filtering && featured.length > 0 && (
      <section className="cf-feat" aria-labelledby="cfFeatH">
        <h2 id="cfFeatH" className="cf-feat__t">Our featured courses</h2>
        <div className="cf-feat__car">
          <div className="cf-feat__grid" ref={row} onScroll={arrows} tabIndex={0} role="region" aria-label="Featured courses">
            {featured.map((it, k) => <CourseCard key={it.id} it={it} now={now} start={FEATURED_START[k]} />)}
          </div>
          <Button variant="outline" size="sm" iconOnly iconStart="arrow-left" label="Previous featured courses" className="cf-arw cf-arw--prev" hidden={!arw.prev} onClick={() => slide(-1)} />
          <Button variant="outline" size="sm" iconOnly iconStart="arrow" label="Next featured courses" className="cf-arw cf-arw--next" hidden={!arw.next} onClick={() => slide(1)} />
        </div>
        {arw.n > 1 && <div className="cf-feat__dots"><CarouselDots tone="hero" label="Choose featured courses" labels={Array.from({ length: arw.n }, (_, k) => `Show featured courses ${k + 1}`)} active={arw.i} onSelect={goPage} /></div>}
      </section>
  );

  return (
    <>
      <FilterBar query={query} onQuery={setQuery} searchLabel="Search courses" count={count} noun={['course', 'courses']}
        filters={[{ label: 'Mode', value: mode, onChange: setMode, items: MODES }, { label: 'Medium', value: medium, onChange: setMedium, items: MEDIUMS }]} />

      <section className="cf-cols" aria-label="Course catalogue">
        <div className="cf-main">
          {featBlock}
          <div id="cfGroups">
            {groups.map(g => (
              <section key={g.id} id={`cat-${g.id}`} className="cf-group" aria-labelledby={`cfg-${g.id}`}>
                {/* a category with its own page: "View all" beside the title opens it, in place of "See all" under the cards (client feedback, user 2026-12-17) */}
                <header className="cf-group__head">
                  <div className="cf-group__top">
                    <h2 id={`cfg-${g.id}`} className="cf-group__t">{g.label}</h2>
                    {g.page && <Button variant="link" href={`/courses/${g.page}`} iconEnd="arrow" aria-label={`View all ${g.label} courses`}>View all</Button>}
                  </div>
                  <p className="cf-group__sub">{g.sub}</p>
                </header>
                <CourseRail items={g.items} now={now} seeAll={!g.page} />
              </section>
            ))}
            {groups.length === 0 && <p className="cf-none">No courses match your search or filters. <button type="button" className="cf-clear" onClick={clearAll}>Clear filters</button></p>}
          </div>
        </div>

        <SideIndex title="Categories" items={groups.map(g => ({ id: g.id, label: g.label, count: g.items.length }))} tabs style={{ '--d': '.2s' }}>
          <div className="cf-help">
            <p className="cf-help__k">Talk to us</p>
            <p className="cf-help__t">Not sure which course fits?</p>
            <p className="cf-help__p">Get a free session with our expert counsellor to guide you.</p>
            <Button href="/#contact" iconEnd="arrow" fullWidth data-talk="expert">Talk to a counsellor</Button>
          </div>
        </SideIndex>
      </section>
    </>
  );
}
