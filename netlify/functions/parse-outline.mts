import Anthropic from "@anthropic-ai/sdk";

// Structured extraction: course outline text in, organized semester out.
// The schema guarantees the response is valid JSON matching the app's data model.

// The schema is deliberately FLAT: one array of assessments, each carrying its own
// course code and name, rather than assessments nested inside courses. A nested
// array-of-objects-inside-array-of-objects came back with the inner array always
// empty and neighbouring string fields filled with run-on fragments of the outline.
// The app groups these back into courses client-side.
const SEMESTER_SCHEMA = {
  type: "object",
  properties: {
    assessments: {
      type: "array",
      description: "Every graded or dated item across every course in the outline: assignments, tests, exams, labs, quizzes, projects, participation.",
      items: {
        type: "object",
        properties: {
          course_code: { type: "string", description: "Course code as written, e.g. PSYC 210. Empty string if not stated." },
          course_name: { type: "string", description: "Course title, e.g. Cognitive Psychology. Empty string if not stated." },
          title: { type: "string", description: "Name of this single item, e.g. Midterm test." },
          type: {
            type: "string",
            enum: ["assignment", "test", "exam", "quiz", "lab", "project", "presentation", "participation", "reading", "other"],
          },
          date: { type: "string", description: "Due or scheduled date in YYYY-MM-DD. Empty string when the outline gives no date. Never invent a date." },
          weight: { type: "number", description: "Percentage of final grade, 0-100. Use 0 when the outline gives no weight." },
          notes: { type: "string", description: "Short clarifying detail from the outline: format, length, submission method. Empty string if none." },
        },
        required: ["course_code", "course_name", "title", "type", "date", "weight", "notes"],
        additionalProperties: false,
      },
    },
    term: { type: "string", description: "Term or semester if the outline states one, e.g. Fall 2026. Empty string otherwise." },
    warnings: {
      type: "array",
      description: "Anything ambiguous or missing the student should double-check: weights that do not sum to 100, undated items, unclear grading language.",
      items: { type: "string" },
    },
  },
  required: ["assessments", "term", "warnings"],
  additionalProperties: false,
} as const;

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "POST only" }, { status: 405 });
  }

  let outlineText: string;
  try {
    const body = await req.json();
    outlineText = String(body.outlineText ?? "").trim();
  } catch {
    return Response.json({ error: "Body must be JSON with outlineText" }, { status: 400 });
  }

  if (!outlineText) {
    return Response.json({ error: "outlineText is empty" }, { status: 400 });
  }
  if (outlineText.length > 120_000) {
    return Response.json({ error: "Outline too long. Paste one outline at a time." }, { status: 413 });
  }

  try {
    // Constructed inside the try: with no API key configured the SDK throws here,
    // and that should surface as the "not configured" response rather than a raw crash.
    const client = new Anthropic();

    const response = await client.messages.create({
      model: "claude-opus-5",
      // Thinking is on by default on Opus 5 and shares this budget with the response,
      // so leave headroom for multi-course outlines.
      max_tokens: 16000,
      output_config: {
        effort: "medium",
        format: { type: "json_schema", schema: SEMESTER_SCHEMA },
      },
      system:
        "You extract structure from university course outlines. Every graded or dated item in the outline becomes exactly one entry in the assessments array, with its own course code, course name, date, weight, and type. " +
        "Be faithful to the outline: never invent dates, weights, or items that are not there. Resolve relative dates (like Week 5) only when the outline itself gives enough information to do so, and note the assumption in warnings. " +
        "If the text contains more than one course, put every course's items in the same flat array and set the course fields on each entry. " +
        "Write warnings as plain sentences a student would understand. Do not use em dashes anywhere in your output.",
      messages: [
        {
          role: "user",
          content: `Extract the semester structure from this course outline:\n\n${outlineText}`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return Response.json(
        { error: "That text could not be processed. Paste the course outline itself." },
        { status: 422 },
      );
    }
    if (response.stop_reason === "max_tokens") {
      return Response.json(
        { error: "That outline is too dense for one pass. Try pasting one course at a time." },
        { status: 422 },
      );
    }

    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") {
      return Response.json({ error: "No result produced. Try again." }, { status: 502 });
    }

    return Response.json(JSON.parse(text.text));
  } catch (err: unknown) {
    if (err instanceof Anthropic.AuthenticationError) {
      return Response.json({ error: "Service is not configured yet." }, { status: 503 });
    }
    if (err instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "Busy right now. Try again in a minute." }, { status: 429 });
    }
    if (err instanceof Anthropic.APIError) {
      return Response.json({ error: "Something went wrong reading the outline." }, { status: 502 });
    }
    return Response.json({ error: "Unexpected error." }, { status: 500 });
  }
};

export const config = { path: "/api/parse-outline" };
