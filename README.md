# Student Pal

Paste your course outlines once, get your whole semester organized: every assignment, test, and lab as one item with a date, a weight, and a type.

Live at [student-pal.netlify.app](https://student-pal.netlify.app). First product feature of the student portal line at Alignment Integration.

The "Student portal" tile on alignmentandintegration.com used to open this page. Since 2026-07-27 it opens [pocket-student.netlify.app](https://pocket-student.netlify.app) instead, the fuller clickable demo with the hold-to-talk mic. Nothing public links here at the moment; this is the working product build, not the shop window.

## Stack

- Vite + React front end. The whole page is `src/App.jsx` plus `src/App.css`.
- Netlify Function back end: `netlify/functions/parse-outline.mts`, served at `/api/parse-outline`.
- Needs `ANTHROPIC_API_KEY` set on the Netlify site for the parser to work.
- Supabase (accounts, saved semesters) planned; deliberately not wired in yet.

## Run locally

```
npm install
netlify dev
```

`netlify dev` runs Vite plus the function together. Plain `npm run dev` serves the UI only and the parse call 404s.

**The parse call will not work locally.** The `ANTHROPIC_API_KEY` on the Netlify site is IP-bound, so calling it from anywhere else returns `403 mismatched_client_ip`. Local dev is for the page; test the parser against a deploy preview instead:

```
netlify deploy --build --skip-functions-cache --alias test
```

## Editing from any device

Push to `main` and Netlify builds automatically. That includes editing a file in the GitHub web UI on a phone: commit to `main`, the build fires, the site updates in about a minute.

Watch a build at [app.netlify.com/projects/student-pal/deploys](https://app.netlify.com/projects/student-pal/deploys).

If a push ever stops producing a build, the cause is almost always that the Netlify GitHub App lost access to the repo, not the Netlify site config. Fix at github.com/settings/installations → Netlify → Configure → confirm `student-pal` is in the repository list. Until that is fixed, deploy by hand:

```
netlify deploy --build --prod --skip-functions-cache
```

## How the parser is shaped

`parse-outline.mts` sends the outline to Claude with a JSON schema and returns one flat `assessments` array; each entry carries its own `course_code` and `course_name`. The client groups them back into courses in `groupByCourse()`.

Keep that array flat. An earlier version nested assessments inside a courses array, and the nested array-of-objects-inside-array-of-objects came back empty on every request, with fragments of the outline leaking into neighbouring string fields. Flattening it fixed the extraction outright.
