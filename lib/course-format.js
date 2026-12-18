// How a course from lib/data/course-finder.json reads: its page slug, mode, batch start, duration and timing. Shared by the course
// finder (/courses, a client component) and the course pages (app/courses/[slug]), so a card and its page always agree.

import { NOT_UPCOMING } from '@/lib/data/course-finder';

export const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
export const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// the course's page, /courses/<slug>: its path on vajiramandravi.com without the leading "courses/", slashes as hyphens
export const courseSlug = it => new URL(it.u).pathname.replace(/^\/(courses\/)?|\/$/g, '').replace(/\//g, '-');
export const courseHref = it => it.href || `/courses/${courseSlug(it)}`;

export const modeText = k => (k === 'classroom' ? 'Classroom' : k === 'online' ? 'LIVE-Online' : 'Classroom & LIVE-Online');
export const mediumText = l => (l === 'hi' ? 'Hindi' : 'English');

export const startDates = raw => [...String(raw || '').matchAll(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+),?\s+(\d{4})/g)]
  .map(m => { const mo = MONTHS.indexOf(m[2].toLowerCase()); return mo < 0 ? null : new Date(+m[3], mo, +m[1]); }).filter(Boolean);

// the batch's start, as the original finder showed it: the next date the course gives ("Batch starts"), or its last once all have
// passed ("Batch started"); nothing to read, "To be announced". Before mount (now unknown) the first date is shown.
export const startInfo = (raw, now) => {
  const ds = startDates(raw);
  if (!ds.length) return { label: 'Batch starts', val: 'To be announced' };
  const next = now == null ? ds[0] : ds.filter(d => d >= now).sort((a, b) => a - b)[0];
  const d = next || ds[ds.length - 1];
  return { label: next ? 'Batch starts' : 'Batch started', val: `${d.getDate()} ${MON3[d.getMonth()]} ${d.getFullYear()}` };
};

// Upcoming: a batch date is still ahead (the "Upcoming" pill and "Notify me" on /courses); false before mount, when now is unknown
// a course in NOT_UPCOMING counts as New whatever its date
export const isUpcoming = (it, now, start = it.start) => now != null && !NOT_UPCOMING.includes(it.id) && startDates(start).some(d => d >= now);

// a duration as written on the course page, tidied ("16th November to 11th December" -> "16 Nov – 11 Dec")
export const durText = d => String(d || '').trim().replace(/\b0(\d)\b/g, '$1').replace(/(\d)(?:st|nd|rd|th)\b/g, '$1')
  .replace(/\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/gi, m => MON3[MONTHS.indexOf(m.toLowerCase())]).replace(/\s+to\s+/gi, ' – ');
export const timeText = t => { const x = String(t || '').replace(/\(.*$/, '').trim(); return /announc/i.test(x) ? 'Timing to be announced' : x.replace(/\b0(\d):/g, '$1:').replace(/\s+/g, ' '); };
