# Student Pal

A clickable prototype of Student Pal in the middle of a term. The student in the demo has been using the app for seven months and is in week 8 of 13 of her second semester, which is the state the product spends most of its life in: the longer it runs, the more it holds, and the more useful every answer gets.

Live at [student-pal.netlify.app](https://student-pal.netlify.app). First product of the PAL line at Alignment Integration. The students page on [alignmentandintegration.com](https://alignmentandintegration.com/students/) embeds this app in a frame using `?theme=light`.

## What the demo shows

Five surfaces, all running on one sample semester:

- **Today**: what is due, what moved during the term, where the student has to be, and how the term is going.
- **Courses**: five courses, each with deadlines, weight coverage, a dated changes log, notes taken in class, and the standing so far. One course opens onto last semester's record, which is what makes the answers in Ask work.
- **Ask**: hold to talk or type. Eight written exchanges, every one of them reaching back into last term as well as this week.
- **Getting there**: a mock map panel for building to building travel, walking first, transit as the alternative.
- **On campus**: the university's own events, with the ones that touch this student's world called out.

Everything is sample data. The student, the courses, the university and the events are invented.

## Stack

- Vite + React. No router, no state library, no network at runtime.
- All sample data lives in one file, `src/data/semester.js`. Change the term there and the whole demo follows.
- Design system in `src/styles/tokens.css`: colour, type scale, spacing, radius, motion, both themes.
- Fonts are self hosted from `src/fonts` (Plus Jakarta Sans and IBM Plex Mono, both SIL Open Font Licence). The app makes zero external requests.
- `netlify/functions/parse-outline.mts` is kept in the repo but nothing in the demo calls it. It was the back end for the retired outline paste UI.

## Theme

`?theme=light` or `?theme=dark` pins the theme, and the attribute is set before the first paint so an embed never flashes the wrong one. With no parameter the app follows the operating system, and the toggle in the header switches from wherever it currently sits.

## Deep links

A hash opens a surface directly: `#today`, `#courses`, `#ask`, `#map`, `#events`. The hash is written back with `replaceState`, so a page embedding this app never collects history entries.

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
