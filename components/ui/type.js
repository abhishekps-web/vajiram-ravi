// The magazine pages' type roles, each the value a delivered page already uses (user 2026-12-05, "make sure everything is
// consistent with the overall website"; this replaces the 17/28 scale of earlier the same day, which set the magazine apart from
// the course page and the homepage). One role per job; the source block in brackets:
//   H2     section title     Newsreader 500  clamp(26px,2.8vw,40px)/1.15   (36px on desktop, user 2026-12-09; the magazine hero card keeps 30px)
//   H3     card title        Newsreader 600  18/1.2                        (course-method's card titles)
//   ITEM   point title       Mukta 600       17/1.3                        (course-fit's item titles)
//   LEAD   section intro     Mukta 400       --body-fs/--body-lh, 62ch      (every course body lead)
//   BODY   running text      Mukta 400       --body-fs/--body-lh, 62ch      (course-schedule's phase text)
//   SMALL  card text         Mukta 400       14.5/1.5                       (course-method's card text)
//   META   captions, labels  Mukta 500       13/1.35                        (course-strip's stat labels)
//   FIG    a figure          Newsreader 500  24/1.2                         (course-schedule's day title size)
//   CAPS   overline          Mukta 700       12/1.2, .06em, #E57512          (course-schedule's phase labels)
// A new section takes these, never its own size. Classes are plain literals so Tailwind sees them (a `${}` inside a class is
// never generated).

export const T_H2 = 'cu:[font:500_clamp(26px,2.8vw,40px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance';
export const T_H3 = 'cu:[font:600_18px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.015em] cu:text-(--ink) cu:text-balance';
export const T_ITEM = 'cu:[font:600_17px/1.3_var(--f)] cu:text-(--ink)';
export const T_LEAD = 'cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:max-w-[62ch] cu:text-pretty';
export const T_BODY = 'cu:[font:400_var(--body-fs)/var(--body-lh)_var(--f)] cu:text-(--body) cu:max-w-[62ch] cu:text-pretty';
export const T_SMALL = 'cu:[font:400_14.5px/1.5_var(--f)] cu:text-(--body)';
export const T_META = 'cu:[font:500_13px/1.35_var(--f)] cu:text-[#6B5A4E]';
export const T_FIG = 'cu:[font:500_24px/1.2_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink)';
export const T_CAPS = 'cu:[font:700_12px/1.2_var(--f)] cu:tracking-[.06em] cu:uppercase cu:text-[#E57512]';
export const T_H2_COURSE = 'cu:[font:500_clamp(26px,2.8vw,36px)/1.15_var(--f-title,Newsreader,Georgia,serif)] cu:tracking-[-.01em] cu:text-(--ink) cu:text-balance';
