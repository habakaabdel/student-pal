# Student Pal

Paste your course outlines once, get your whole semester organized: every assignment, test, and lab as one item with a date, a weight, and a type.

First product feature of the student portal line at Alignment Integration.

## Stack

- Vite + React front end
- Netlify Functions back end (`netlify/functions/parse-outline.mts`, served at `/api/parse-outline`)
- Requires the `ANTHROPIC_API_KEY` environment variable on the Netlify site for the parser to work
- Supabase (accounts, saved semesters) planned; deliberately not wired in yet

## Run locally

```
npm install
netlify dev
```

`netlify dev` runs Vite plus the function together. Plain `npm run dev` serves the UI only; the parse call will 404.

## Deploy

Netlify builds from this repo: `npm run build`, publish `dist`, functions auto-bundled.
