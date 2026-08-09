# Student Pal

A working prototype of Student Pal in the middle of a term. The student in the demo is a second year mechanical engineering undergraduate, seven months into using the app and in week 8 of 13 of a second semester with it. That is the state the product spends most of its life in: the longer it runs, the more it holds, and the more useful every answer gets.

Live at [student-pal.netlify.app](https://student-pal.netlify.app). First product of the PAL line at Alignment Integration. The students page on [alignmentandintegration.com](https://alignmentandintegration.com/students/) embeds this app in a frame using `?theme=light`.

## What the demo shows

Seven surfaces, all running on one sample semester:

- **Today**: what is due, what moved during the term, where the student has to be, how the term is going, and the one study session worth doing next.
- **Study now**: a guided session picked from the semester state, which says why it picked it. Three beats: a five point recap, a worked example stepped through click by click against a live beam diagram, then five questions with real feedback on every option. Wrong answers explain the error, and one of them names the same mistake from last November.
- **Courses**: five courses, each with deadlines, weight coverage, a dated changes log, notes taken in class, and the standing so far. Each opens onto the course it follows from last semester, which is what makes the answers in Talk and Ask work. The design course also carries its team and who is waiting on whom.
- **Talk**: hold the button, or hold the spacebar, and the answer is spoken by the browser's own speech synthesis while the same words appear in step with it. Every exchange carries one follow up, so it runs as a conversation. The microphone is theatre: nothing is recorded and no permission is ever requested.
- **Ask**: the same written set, typed. What you type is scored against the written questions and the closest one answers. Below the threshold it says so rather than guessing.
- **Getting there**: a mock map panel for building to building travel, walking first, transit as the alternative.
- **On campus**: the university's own events, with the ones that touch this student's world called out.

Everything is sample data. The student, the courses, the university and the events are invented. Nothing is generated at runtime: the eight exchanges, the session content and the quiz feedback are all written by hand, and every number in the worked example and the questions is checked by hand.

## Stack

- Vite + React. No router, no state library, no network at runtime.
- All sample data lives in one file, `src/data/semester.js`. Change the term there and the whole demo follows.
- Design system in `src/styles/tokens.css`: colour, type scale, spacing, radius, motion. One theme, set to the Alignment Integration palette.
- Fonts are self hosted from `src/fonts` (Plus Jakarta Sans and IBM Plex Mono, both SIL Open Font Licence). The app makes zero external requests.
- `netlify/functions/parse-outline.mts` is kept in the repo but nothing in the demo calls it. It was the back end for the retired outline paste UI.

## Identity

The app runs the Alignment Integration identity in the students voice: lilac paper, ink slate type, purple marks, hairline rules, monospace in the margins. The header carries the Alignment Integration monogram.

`alignmentandintegration.com` runs one identity with a per audience accent, and the students page overrides three tokens off the base:

```css
body[data-theme="students"] { --paper: #f5f4f9; --mark: #5a3d9e; --mark-deep: #432b78; }
```

Those three are copied verbatim into `src/styles/tokens.css`, because the students page is the page that frames this app and the two have to read as one surface to somebody who never leaves it. Everything else is the base identity, with the supporting neutrals pulled cool so they sit under a lilac paper rather than the warm paper they were drawn for.

## Theme

There is one theme and no toggle. `?theme=light` and `?theme=dark` are both accepted and both ignored, because the students page still appends `?theme=light` to the frame source and that link has to keep working. Anything else in the parameter is ignored the same way.

## Deep links

A hash opens a surface directly: `#today`, `#courses`, `#ask`, `#talk`, `#study`, `#map`, `#events`. The hash is written back with `replaceState`, so a page embedding this app never collects history entries.

## Run locally

```
npm install
npm run dev
```

`npm run build` writes to `dist`, and `npm run preview` serves that build. `npm run lint` runs oxlint.

## Deploy

Push to `main` and Netlify builds automatically, including a commit made in the GitHub web UI from a phone. Watch a build at [app.netlify.com/projects/student-pal/deploys](https://app.netlify.com/projects/student-pal/deploys).

If a push stops producing a build, the cause is almost always that the Netlify GitHub App lost access to the repo rather than the Netlify site config. Fix at github.com/settings/installations, Netlify, Configure, and confirm `student-pal` is in the repository list. Until then, deploy by hand:

```
netlify deploy --build --prod --skip-functions-cache
```

## Do not change without checking the embed

`netlify.toml` carries `Content-Security-Policy: frame-ancestors 'self' https://alignmentandintegration.com`. That header is what lets the students page embed this app and stops anybody else doing it. X-Frame-Options must stay absent, because it would block the frame outright.
