import Anthropic from "@anthropic-ai/sdk";

// Structured extraction: course outline text in, organized semester out.
// The schema guarantees the response is valid JSON matching the app's data model.

const SEMESTER_SCHEMA = {
  type: "object",
  properties: {
    courses: {
      type: "array",
      items: {
        type: "object",
        properties: {
          code: { type: "string", description: "Course code as written in the outline, e.g. PSYC 101. Empty string if not stated." },
          name: { type: "string", description: "Course title. Empty string if not stated." },
          term: { type: "string", description: "Term or semester exactly as stated, e.g. Fall 2026. Empty string otherwise. Never repeat the value or append the class schedule." },
          // Named `assessments`, not `items`: a property named `items` collides with the
          // JSON Schema `items` keyword during schema compilation, which silently returned
          // an empty array and leaked schema fragments into neighbouring fields.
          assessments: {
            type: "array",
            description: "Every graded or dated item in the outline: assignments, tests, labs, quizzes, participation, projects.",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                type: {
                  type: "string",
                  enum: ["assignment", "test", "exam", "quiz", "lab", "project", "presentation", "participation", "reading", "other"],
                },
                date: { type: "string", description: "Due or scheduled date in YYYY-MM-DD. Empty string when the outline gives no date. Never invent a date." },
                weight: { type: "number", description: "Percentage of final grade, 0-100. Use 0 when the outline gives no weight." },
                notes: { type: "string", description: "Short clarifying detail from the outline: format, length, submission method. Empty string if none." },
              },
              required: ["title", "type", "date", "weight", "notes"],
              additionalProperties: false,
            },
          },
        },
        required: ["code", "name", "term", "assessments"],
        additionalProperties: false,
      },
    },
    warnings: {
      type: "array",
      description: "Anything ambiguous or missing the student should double-check: weights that do not sum to 100, undated items, unclear grading language.",
      items: { type: "string" },
    },
  },
  required: ["courses", "warnings"],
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
        "You extract structure from university course outlines. Every graded or dated item becomes one entry in that course's assessments array, with a date, a weight, and a type. " +
        "Be faithful to the outline: never invent dates, weights, or items that are not there. Resolve relative dates (like Week 5) only when the outline itself gives enough information to do so, and note the assumption in warnings. " +
        "If the text contains more than one course, return one course entry per course.",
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
