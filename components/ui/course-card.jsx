import Button from '@/components/ui/button';
import Cover from '@/components/sections/CourseFinder/Cover';
import { modeText, startInfo, isUpcoming, durText, timeText, courseHref } from '@/lib/course-format';

const Ico = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.map(x => <path key={x} d={x} />)}</svg>
);
const I_DUR = ['M12 12C15.866 12 19 8.86599 19 5H5C5 8.86599 8.13401 12 12 12ZM12 12C15.866 12 19 15.134 19 19H5C5 15.134 8.13401 12 12 12Z', 'M5 2L12 2L19 2', 'M5 22H12L19 22'];
const I_TIME = ['M12 6L12 12L18 12', 'M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z'];
const I_ROOM = ['M22 4.6V17.4C22 17.7314 21.7314 18 21.4 18H2.6C2.26863 18 2 17.7314 2 17.4V4.6C2 4.26863 2.26863 4 2.6 4H21.4C21.7314 4 22 4.26863 22 4.6Z', 'M8.5 21.5L12 18L15.5 21.5', 'M12 2V4', 'M9 12V14', 'M12 10V14', 'M15 8V14'];
const I_LIVE = ['M15 12V16.4C15 16.7314 14.7314 17 14.4 17H3.6C3.26863 17 3 16.7314 3 16.4V7.6C3 7.26863 3.26863 7 3.6 7H14.4C14.7314 7 15 7.26863 15 7.6V12ZM15 12L20.0159 7.82009C20.4067 7.49443 21 7.77232 21 8.28103V15.719C21 16.2277 20.4067 16.5056 20.0159 16.1799L15 12Z'];
const I_BELL = ['M18 8.4C18 6.7 17.37 5.07 16.24 3.87C15.12 2.67 13.59 2 12 2C10.41 2 8.88 2.67 7.76 3.87C6.63 5.07 6 6.7 6 8.4C6 15.87 3 18 3 18H21C21 18 18 15.87 18 8.4Z', 'M13.73 21C13.55 21.3 13.3 21.55 13 21.73C12.69 21.9 12.35 22 12 22C11.65 22 11.31 21.9 11 21.73C10.7 21.55 10.45 21.3 10.27 21'];
const I_FEE = ['M2 7.6C2 6.7 2.7 6 3.6 6H20.4C21.3 6 22 6.7 22 7.6V16.4C22 17.3 21.3 18 20.4 18H3.6C2.7 18 2 17.3 2 16.4V7.6Z', 'M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z', 'M5.5 9.5V14.5', 'M18.5 9.5V14.5'];

// `notify`: the course listings (/courses and the category pages). An upcoming course has a "Notify me" label in its picture's
// top right corner (user 2026-12-17), which opens the site's pop-up form on that course (talk-modal.jsx); every card's button is View course (client feedback, user 2026-12-17)
export default function CourseCard({ it, now, start, notify = false }) {
  const begins = startInfo(start ?? it.start, now);
  const soon = notify && isUpcoming(it, now, start ?? it.start);
  const facts = [
    it.dur && [I_DUR, durText(it.dur)],
    it.time && [I_TIME, timeText(it.time)],
    [it.k === 'online' ? I_LIVE : I_ROOM, modeText(it.k)],
    it.fee && [I_FEE, `${it.fee} incl. GST`],
  ].filter(Boolean);
  return (
    <article className="cf-card">
      <a className="cf-card__a" href={courseHref(it)} tabIndex={-1} aria-hidden="true" />
      <span className="cf-card__pic"><Cover it={it} /></span>
      {soon && <button type="button" className="cf-card__notify" aria-haspopup="dialog" aria-label={`Notify me: ${it.t}`} data-talk="notify" data-prog={it.t} data-batch={`${modeText(it.k)}, ${begins.val}`}><span className="cf-card__notify-on"><Ico d={I_BELL} />Notify me</span><span className="cf-card__notify-done"><Ico d={I_BELL} />On the list</span></button>}
      <div className="cf-card__body">
        <h3 className="cf-card__t">{it.t}</h3>
        <ul className="cf-card__facts">
          {facts.map(([icon, t]) => <li key={t}><Ico d={icon} /><span>{t}</span></li>)}
        </ul>
      </div>
      <div className="cf-card__ft">
        <div className="cf-card__start">
          <span><small>{begins.label}</small><b>{begins.val}</b></span>
        </div>
        <Button className="cf-card__go" href={courseHref(it)} variant="outline" size="sm" iconEnd="arrow" aria-label={`View course: ${it.t}`}>View course</Button>
      </div>
    </article>
  );
}
