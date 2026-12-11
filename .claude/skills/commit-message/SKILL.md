---
name: commit-message
description: Write the commit message for a change to the Vajiram & Ravi site in the repo's house style. Use whenever you commit in this repository (asked to commit, push, "push to staging", merge with a message), and when asked to draft or improve a commit message. Covers the subject line, the body (bullets or a short paragraph), what to name and leave out, and the attribution line.
---

# Commit messages for the Vajiram & Ravi site

The team reads `git log` to see what changed on which page, so a message says **what a visitor would now see, page by page**, in plain words, the way the commit history already does. Match the last 20 non-merge commits (`git log --no-merges -20 --format='%h %s%n%b'`) before writing; when they and this file disagree, follow the log and update this file.

## 1. Look before you write

- `git status --short` and `git diff --staged --stat` (or `git diff --stat` if nothing is staged): every file going in.
- Read the diff of anything you did not change yourself in this session. A teammate's edit picked up by `git add -A` is named in the message, not silently folded into yours.
- Never stage `page-pass/`, `.env*`, generated files that are gitignored (`public/css/base.bundle.css`), or line-ending-only changes (`git diff --stat` shows the file with no `+`/`-`: `git checkout -- <file>`).

## 2. Subject line

- One line, no trailing full stop, sentence case, no `feat:` / `fix:` prefixes, no ticket numbers unless the change is a VAJ fix (then end with `(Fixes VAJ-31)`).
- Lead with the **page or section**, then a colon or the change: `Magazine hero card: no jump on scroll or on Read more / Show less`, `GS postal books: benefit cards as the answer-sheets cards`, `Course details page section titles 36px on desktop (26px phones)`.
- Several unrelated changes: join them with `;` or `,` in the order of importance: `Link tabs in place of chips on phones; fee structure tweaks`.
- Say the result, not the activity: "Review quotes a little larger", not "Update font size in course-reviews.jsx".
- Aim for under about 90 characters; the log has longer ones, but shorter reads better in `--oneline`.

## 3. Body

Leave a blank line after the subject. Skip the body only for a one-idea change the subject fully says.

- **Several changes**: one `- ` bullet each, starting with the page, section or file in question: `- /contact-us: …`, `- The Recitals, Yojana, Kurukshetra: …`, `- scripts/toppers-footer.mjs: …`. Wrap long bullets with a two-space hanging indent.
- **One change with a reason worth keeping**: a short paragraph, wrapped at about 72 characters: what was wrong (measured: "the cover stack held for 0-19px then moved on"), what it does now, and the pages it touches on a last line of their own.
- Use the site's own words: page names (The Recitals, Yojana, /fee-structure, the course detail page), section names (Read alongside, How it started, Related courses), component and token names in backticks only when a developer needs them (`SectionHead`, `--hd-gap`, `initMagazineIntro`).
- Give numbers where the change is a number: sizes, gaps, widths, breakpoints, both desktop and phone ("40px desktop / 26px phones", "16px under the title", "up to 640px").
- Say which pages are **not** changed when the change sounds site-wide but is scoped ("the homepage keeps 60px").
- No user quotes, no "as requested", no dates, no names of who asked (that lives in `components/CLAUDE.md`), no file-by-file inventory that the diff already shows.

## 4. Attribution

End with a blank line and the attribution the session's system reminder gives, currently:

```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## 5. Show it first

Before every commit, show the user the full message in a fenced block, with the list of files going in, and wait for their OK
(user 2026-12-11, "Yes, show first"). Commit only after a clear yes; on any change they ask for, rewrite and show it again. A
"push" or "push to staging" request does not skip this step. Merges of staging into main (`--no-edit`) need no message to show.

## 6. Committing

Pass the message through a heredoc or `-m` with real newlines, never `\n` escapes:

```bash
git commit -q -F - <<'EOF'
Toppers pages: header and footer fixed on phones

- Footer sheet linked before the nav sheets and every rule bound to
  #site-footer, so the nav copy and the footer no longer override each other
- App badges, Follow us and Back to top centred, as on the site footer

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
```

A merge of staging into main keeps git's default `Merge branch 'staging'` (`--no-edit`). Never amend a pushed commit; commit again.

## Examples from the log

```
Read more and figure labels in the body text size

Every Read more / Show less matches the text it opens (16.5px; 17px on
/study-materials, 16px on the author page), on phones and desktop. The
Recitals' Time budget labels and, on phones, the magazine hero card's
figure labels take the card text's 16.5px size and colour.
```

```
Magazine cover skeleton, picker arrow off state, toppers menu links

- Magazine archives: a cover still loading shows a skeleton (a soft light
  band sweeping across the sand frame), then fades in; still under reduced
  motion
- Month and part picker: an arrow that can't step has no disc, only a faint
  chevron; a live one keeps the sand disc, a little deeper under a mouse
```
