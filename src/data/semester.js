/*
  All sample data for the Student Pal demo lives here and nowhere else.
  One fictional student, one fictional university, one term in progress.
  Edit this file to change what the demo shows.

  The demo is pinned to Wednesday 10 March 2027, week 8 of 13 in the winter
  term. Nothing reads the real clock, so the demo says the same thing every
  time somebody opens it.
*/

export const TODAY = "2027-03-10"; // Wednesday, week 8

export const student = {
  name: "Nadia Okonkwo",
  year: "Second year",
  program: "Life Sciences, minor in Public Communication",
  university: "Wexford University",
  usingSince: "September 2026",
  monthsIn: 7,
};

export const term = {
  label: "Winter term",
  short: "Winter 2027",
  starts: "2027-01-11",
  ends: "2027-04-16",
  readingWeek: "15 to 19 February",
  week: 8,
  weeks: 13,
  examPeriod: "20 to 28 April",
};

/* ---------------------------------------------------------------
   Last term. The record that makes this term's answers useful.
   --------------------------------------------------------------- */

export const lastTerm = {
  label: "Fall 2026",
  gpaLabel: "3.3 on a 4.0 scale",
  courses: [
    {
      code: "BIOC 1010",
      name: "Cell Biochemistry",
      grade: "B+",
      percent: 78,
      quizzes: [
        { topic: "Cell membranes", score: 92, month: "October", tries: 1 },
        { topic: "Enzyme kinetics", score: 60, month: "November", tries: 3 },
        { topic: "Glycolysis, first pass", score: 71, month: "November", tries: 2 },
        { topic: "Final review set", score: 84, month: "December", tries: 1 },
      ],
      struggled: [
        "Enzyme kinetics, November. Two retries before the self quiz went green.",
        "Rate equations under time pressure. Fine untimed, slow on the final.",
      ],
      strong: ["Membrane transport", "Lab write ups, full marks on three of four"],
    },
    {
      code: "STAT 1500",
      name: "Statistics for the Life Sciences",
      grade: "B",
      percent: 74,
      quizzes: [
        { topic: "Describing data", score: 88, month: "September", tries: 1 },
        { topic: "Sampling distributions", score: 76, month: "October", tries: 1 },
        { topic: "Hypothesis tests", score: 58, month: "November", tries: 3 },
        { topic: "Confidence intervals", score: 69, month: "November", tries: 2 },
      ],
      struggled: [
        "Hypothesis tests, November. Three tries, and the same three marks came off the final.",
        "Choosing the right test for the question, rather than running the test.",
      ],
      strong: ["Reading a plot", "Describing a data set in plain words"],
    },
    {
      code: "ENGL 1900",
      name: "Reading and Writing Arguments",
      grade: "A-",
      percent: 82,
      quizzes: [{ topic: "Citation practice", score: 95, month: "October", tries: 1 }],
      struggled: ["Nothing flagged. Every piece went in on time."],
      strong: ["Structure", "Editing down to the word count"],
    },
    {
      code: "PSYC 2300",
      name: "Brain and Behaviour",
      grade: "B+",
      percent: 79,
      quizzes: [
        { topic: "Neurotransmission", score: 81, month: "October", tries: 1 },
        { topic: "Research designs", score: 64, month: "November", tries: 2 },
      ],
      struggled: ["Research designs, November. Two tries."],
      strong: ["Anatomy naming", "Case study questions"],
    },
  ],
};

/* ---------------------------------------------------------------
   This term.
   type: assignment | test | exam | quiz | lab | project | presentation
   done: true means it is handed in, and mark is the returned grade
   --------------------------------------------------------------- */

export const courses = [
  {
    code: "BIOC 2010",
    name: "Metabolism and Enzyme Function",
    short: "BI",
    hue: 268,
    instructor: "Dr. Amara Fenn",
    room: "Hartley Hall 210",
    building: "Hartley Hall",
    meets: "Mon, Wed, Fri 11:00 to 11:50. Lab Thu 14:00 to 16:50.",
    buildsOn: {
      code: "BIOC 1010",
      line: "Follows BIOC 1010, which you finished in December with a B+.",
    },
    standing: { mark: 74, of: 35, label: "74% on the 35% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Lab 1, spectrophotometry", type: "lab", date: "2027-01-28", weight: 5, done: true, mark: 88 },
      { title: "Problem set 1, rate equations", type: "assignment", date: "2027-02-05", weight: 5, done: true, mark: 72 },
      { title: "Lab 2, enzyme assay", type: "lab", date: "2027-02-11", weight: 5, done: true, mark: 80 },
      { title: "Term test 1", type: "test", date: "2027-02-26", weight: 15, done: true, mark: 68 },
      { title: "Lab 3, glycolysis tracer", type: "lab", date: "2027-03-04", weight: 5, done: true, mark: 76 },
      { title: "Lab 4, respiration rates", type: "lab", date: "2027-03-11", weight: 5, done: false },
      { title: "Midterm", type: "test", date: "2027-03-12", weight: 20, done: false, note: "Moved back one week." },
      { title: "Problem set 2, pathway maps", type: "assignment", date: "2027-03-26", weight: 5, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-22", weight: 35, done: false },
    ],
    changes: [
      { on: "2027-03-08", what: "Midterm moved from 5 March to 12 March.", why: "Announced on the course site." },
      { on: "2027-03-08", what: "Room changed to Hartley Hall 210 starting this week.", why: "The old room is being rewired." },
      { on: "2027-02-19", what: "Lab 4 rubric updated. Method section now worth 8 of 20.", why: "New version posted." },
    ],
    classNotes: [
      { on: "2027-03-08", text: "The midterm draws mainly from chapters 5 to 7. Chapter 8 is background only." },
      { on: "2027-03-08", text: "One page of handwritten notes allowed. No printed sheets." },
      { on: "2027-02-25", text: "Lab 4 data will be shared as a class set, so missing a reading is survivable." },
    ],
    materials: [
      { label: "Chapters 5 to 7", detail: "The midterm range, per class" },
      { label: "Problem set 1 solutions", detail: "Posted 8 February" },
      { label: "Pathway map handout", detail: "Given out in class, not on the site" },
    ],
  },
  {
    code: "PSYC 2400",
    name: "Research Methods and Statistics",
    short: "PS",
    hue: 200,
    instructor: "Dr. Ruth Vasquez",
    room: "Meridian Building 118",
    building: "Meridian Building",
    meets: "Mon, Wed 12:00 to 12:50. Tutorial Tue 15:00 to 15:50.",
    buildsOn: {
      code: "STAT 1500",
      line: "Picks up where STAT 1500 left off, including the hypothesis testing you retried three times.",
    },
    standing: { mark: 79, of: 35, label: "79% on the 35% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Tutorial set 1", type: "assignment", date: "2027-01-26", weight: 5, done: true, mark: 90 },
      { title: "Method critique", type: "assignment", date: "2027-02-09", weight: 10, done: true, mark: 84 },
      { title: "Term test 1", type: "test", date: "2027-02-24", weight: 20, done: true, mark: 73 },
      { title: "Tutorial set 2", type: "assignment", date: "2027-03-16", weight: 5, done: false },
      { title: "Data analysis report", type: "project", date: "2027-03-30", weight: 25, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-24", weight: 35, done: false },
    ],
    changes: [
      { on: "2027-03-03", what: "Data analysis report moved from 23 March to 30 March.", why: "The data set went up late." },
      { on: "2027-02-12", what: "Tutorial set 2 now marked for completion, not accuracy.", why: "Said in tutorial, then confirmed by email." },
    ],
    classNotes: [
      { on: "2027-03-09", text: "No tutorial next week. The room is booked for the faculty seminar." },
      { on: "2027-03-03", text: "Section 6.2, choosing the right test, is the part most people lose marks on. She said it twice." },
      { on: "2027-02-10", text: "The report can use the sample data set. You do not have to collect your own." },
    ],
    materials: [
      { label: "Sample data set", detail: "Posted 3 March, use it for the report" },
      { label: "Section 6.2 worksheet", detail: "Handed out in tutorial" },
      { label: "Term test 1 feedback", detail: "Returned 5 March" },
    ],
  },
  {
    code: "BUSI 2050",
    name: "Business Law and Ethics",
    short: "BU",
    hue: 28,
    instructor: "Prof. Dale Whitmore",
    room: "Rowan Hall 305",
    building: "Rowan Hall",
    meets: "Tue, Thu 09:30 to 10:50.",
    standing: { mark: 82, of: 30, label: "82% on the 30% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Case brief 1", type: "assignment", date: "2027-01-29", weight: 10, done: true, mark: 78 },
      { title: "Participation, first half", type: "assignment", date: "2027-02-27", weight: 5, done: true, mark: 90 },
      { title: "Term test", type: "test", date: "2027-03-02", weight: 15, done: true, mark: 82 },
      { title: "Case brief 2", type: "assignment", date: "2027-03-11", weight: 10, done: false },
      { title: "Group presentation", type: "presentation", date: "2027-03-25", weight: 15, done: false },
      { title: "Take home final", type: "exam", date: "2027-04-20", weight: 45, done: false },
    ],
    changes: [
      { on: "2027-03-04", what: "Group presentation order posted. You are in the second block, 25 March.", why: "Sign up sheet closed." },
      { on: "2027-02-20", what: "Case brief 2 word limit raised from 800 to 1000.", why: "Announced in class." },
    ],
    classNotes: [
      { on: "2027-03-09", text: "Bring a printed copy of the case brief on Thursday. He will not mark from a screen." },
      { on: "2027-03-04", text: "He said the take home final reuses one of the term cases. He would not say which." },
    ],
    materials: [
      { label: "Case pack, part two", detail: "Cases 5 to 9" },
      { label: "Brief template", detail: "Same one as case brief 1" },
    ],
  },
  {
    code: "ENGL 2130",
    name: "Writing for Public Audiences",
    short: "EN",
    hue: 152,
    instructor: "Dr. Priya Raman",
    room: "Cranbrook Library 214",
    building: "Cranbrook Library",
    meets: "Wed 14:00 to 16:50, seminar.",
    standing: { mark: 86, of: 35, label: "86% on the 35% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Short piece 1", type: "assignment", date: "2027-01-27", weight: 10, done: true, mark: 88 },
      { title: "Peer review round 1", type: "assignment", date: "2027-02-10", weight: 5, done: true, mark: 92 },
      { title: "Feature draft", type: "assignment", date: "2027-03-03", weight: 20, done: true, mark: 83 },
      { title: "Peer review round 2", type: "assignment", date: "2027-03-17", weight: 5, done: false },
      { title: "Final feature", type: "assignment", date: "2027-04-07", weight: 35, done: false },
      { title: "Portfolio note", type: "assignment", date: "2027-04-14", weight: 25, done: false },
    ],
    changes: [
      { on: "2027-02-25", what: "Seminar runs online on 17 March.", why: "She is away at a conference." },
    ],
    classNotes: [
      { on: "2027-03-03", text: "She wants the final feature pitched to one named publication, not to a general reader." },
    ],
    materials: [
      { label: "Feature draft, marked", detail: "Comments in the margin, returned 9 March" },
      { label: "Style sheet", detail: "Canadian spelling, no headings under 200 words" },
    ],
  },
  {
    code: "GEOG 2200",
    name: "Cities and Climate",
    short: "GE",
    hue: 340,
    instructor: "Dr. Owen Marchetti",
    room: "Fielding Science Centre 120",
    building: "Fielding Science Centre",
    meets: "Tue, Thu 13:00 to 14:20.",
    standing: { mark: 77, of: 25, label: "77% on the 25% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Map exercise", type: "assignment", date: "2027-02-03", weight: 10, done: true, mark: 80 },
      { title: "Reading quiz set", type: "quiz", date: "2027-02-24", weight: 15, done: true, mark: 75 },
      { title: "Field report", type: "assignment", date: "2027-03-18", weight: 20, done: false },
      { title: "Term paper", type: "assignment", date: "2027-04-08", weight: 25, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-26", weight: 30, done: false },
    ],
    changes: [
      { on: "2027-03-06", what: "Field report site list narrowed to three neighbourhoods.", why: "Two sites are under construction." },
    ],
    classNotes: [
      { on: "2027-03-04", text: "The field report wants photographs with times on them. He said undated photos lose marks." },
    ],
    materials: [
      { label: "Site list, narrowed", detail: "Three neighbourhoods, posted 6 March" },
      { label: "Reading pack, weeks 8 to 10", detail: "On the course site" },
    ],
  },
];

/* ---------------------------------------------------------------
   Weeks 1 to 7, closed out. Week 8 is the one being lived in.
   --------------------------------------------------------------- */

export const weeksDone = [
  { week: 1, dates: "11 to 15 Jan", items: 2, note: "Term opened" },
  { week: 2, dates: "18 to 22 Jan", items: 2, note: "" },
  { week: 3, dates: "25 to 29 Jan", items: 3, note: "First case brief in" },
  { week: 4, dates: "1 to 5 Feb", items: 2, note: "" },
  { week: 5, dates: "8 to 12 Feb", items: 3, note: "" },
  { week: 6, dates: "22 to 26 Feb", items: 2, note: "Two term tests" },
  { week: 7, dates: "1 to 5 Mar", items: 2, note: "" },
];

export const progress = {
  itemsDone: 16,
  itemsTotal: 32,
  onTimeStreak: 16,
  averageThisTerm: 80,
  averageLastTerm: 78,
};

/* ---------------------------------------------------------------
   The day. Used by the schedule strip and by the walking route.
   --------------------------------------------------------------- */

export const todaySchedule = [
  { start: "11:00", end: "11:50", code: "BIOC 2010", what: "Lecture", room: "Hartley Hall 210", moved: true },
  { start: "12:00", end: "12:50", code: "PSYC 2400", what: "Lecture", room: "Meridian Building 118" },
  { start: "14:00", end: "16:50", code: "ENGL 2130", what: "Seminar", room: "Cranbrook Library 214" },
];

export const eveningsAhead = [
  { day: "Wednesday 10 March", state: "busy", why: "Seminar runs to 16:50, then Lab 4 write up" },
  { day: "Thursday 11 March", state: "busy", why: "Lab 4 due 17:00, case brief 2 due 23:59" },
  { day: "Friday 12 March", state: "busy", why: "Midterm at 11:00, and you asked to keep the evening for review" },
  { day: "Saturday 13 March", state: "free", why: "Nothing due, nothing booked" },
  { day: "Sunday 14 March", state: "light", why: "Peer review round 2 opens, due Wednesday" },
];

/* ---------------------------------------------------------------
   Talk and Ask. Every answer is written by hand and every answer
   leans on something the app has been holding since last term.
   --------------------------------------------------------------- */

export const suggestedPrompts = [
  "Explain glycolysis",
  "Am I ready for the midterm?",
  "What changed this week?",
  "When is my next free evening?",
  "What is due next?",
  "How am I doing in PSYC 2400?",
];

export const exchanges = [
  {
    id: "glycolysis",
    keys: ["glycolysis", "explain glyco", "sugar", "pathway", "atp", "explain"],
    q: "Explain glycolysis",
    a: [
      "Glycolysis is the first stage of breaking down glucose. One six carbon sugar splits into two three carbon molecules, and the cell nets two ATP and two NADH. It needs no oxygen, which is why it runs in every cell you have.",
      "Ten steps, three of them one way. Those three are the control points, and they are where BIOC 2010 spends most of its time.",
    ],
    memory: {
      label: "From your record",
      text: "You saw the setup for this in BIOC 1010 last November. You scored 60 percent on the enzyme kinetics self quiz back then, and this unit builds directly on it.",
    },
    offer: "Want a two minute refresher on enzyme kinetics first?",
  },
  {
    id: "midterm-ready",
    keys: ["ready", "midterm", "prepared", "study", "bioc midterm", "am i ready"],
    q: "Am I ready for the BIOC midterm?",
    a: [
      "Close, with one gap. Seven weeks in you have handed in all five BIOC items on time and you are sitting at 74 percent on the 35 percent returned. Labs are carrying you. Term test 1 at 68 percent is the number pulling the average down.",
      "The midterm is on 12 March and draws mainly from chapters 5 to 7, which you wrote down in class on 8 March. Chapters 5 and 6 are covered by your lab work. Chapter 7 is the thin part: nothing you have handed in has touched it yet.",
    ],
    memory: {
      label: "From your record",
      text: "Rate equations cost you marks on the BIOC 1010 final in December, and problem set 1 this term came back at 72 percent on the same skill. That is the pattern to break before Friday.",
    },
    offer: "Want a chapter 7 set, twelve questions, about twenty minutes?",
  },
  {
    id: "changed",
    keys: ["changed", "change", "moved", "new", "update", "this week"],
    q: "What changed this week?",
    a: [
      "Three things. The BIOC 2010 midterm moved from 5 March to 12 March. The BIOC room changed to Hartley Hall 210 starting this week. And there is no PSYC tutorial next week, the room is booked for a seminar.",
      "Your study plan re-spread across the extra week. Chapter 7 moved off Tuesday night, which was crowded, and onto Saturday, which was empty. Nothing else shifted.",
    ],
    memory: {
      label: "Caught for you",
      text: "The midterm move was posted on the course site on 8 March. You have not opened the course site since 6 March.",
    },
  },
  {
    id: "free-evening",
    keys: ["free", "evening", "night", "when am i free", "spare", "break"],
    q: "When is my next free evening?",
    a: [
      "Saturday 13 March. Nothing due, nothing booked, and the two things after it are not due until Wednesday.",
      "Tonight the seminar runs to 16:50 and Lab 4 needs writing up. Thursday has Lab 4 due at 17:00 and case brief 2 at 23:59. Friday is the midterm, and you asked me to keep that evening clear for review.",
    ],
    memory: {
      label: "From your record",
      text: "Last term you booked over four of five reading week evenings and then asked for two of them back. Saturday is currently the only clean one before 20 March.",
    },
  },
  {
    id: "due-next",
    keys: ["due", "next", "deadline", "coming up", "what do i have"],
    q: "What is due next?",
    a: [
      "Tomorrow, Thursday 11 March: Lab 4 respiration rates at 17:00, worth 5 percent, and case brief 2 at 23:59, worth 10 percent.",
      "Then Friday 12 March, the BIOC midterm, worth 20 percent. After that it eases off until 16 March.",
    ],
    memory: {
      label: "Worth knowing",
      text: "The Lab 4 rubric changed on 19 February. The method section is now worth 8 marks of 20, up from 4. Your Lab 3 method section was the weakest part of that report.",
    },
  },
  {
    id: "psyc-standing",
    keys: ["psyc", "how am i doing", "standing", "grade", "2400", "stats", "statistics"],
    q: "How am I doing in PSYC 2400?",
    a: [
      "79 percent on the 35 percent that has come back. Tutorial set 1 at 90 and the method critique at 84 are both strong. Term test 1 at 73 is the low one, and the marks came off two questions about choosing the right test.",
      "Next up is tutorial set 2 on 16 March, marked for completion, then the data analysis report on 30 March, worth 25 percent.",
    ],
    memory: {
      label: "The pattern",
      text: "Hypothesis tests cost you on the STAT 1500 final in December, after three tries on the November self quiz. The equivalent gap this term is section 6.2, choosing the right test, which Dr. Vasquez flagged twice in class.",
    },
    offer: "Want to run the section 6.2 worksheet as a quiz?",
  },
  {
    id: "tomorrow",
    keys: ["tomorrow", "bring", "printed", "busi", "class tomorrow", "law"],
    q: "What do I need for BUSI tomorrow?",
    a: [
      "A printed copy of case brief 2. Prof. Whitmore said on 9 March that he will not mark from a screen, and that is not in the outline anywhere.",
      "Class is 09:30 in Rowan Hall 305. The word limit went up to 1000 on 20 February, so the old 800 word note in your draft folder is out of date.",
    ],
    memory: {
      label: "Class only",
      text: "You added the printed copy note yourself on 9 March. Nothing on the course site mentions it.",
    },
  },
  {
    id: "quiz-krebs",
    keys: ["quiz", "test me", "citric", "krebs", "cycle", "practice"],
    q: "Quiz me on the citric acid cycle",
    a: [
      "Three questions, starting easy. One: the cycle takes in acetyl CoA and gives back four things. Name them.",
      "Say your answer out loud or type it. I will keep the set short so it fits before your seminar at 14:00.",
    ],
    memory: {
      label: "Set for you",
      text: "You needed two tries on the glycolysis set in BIOC 1010 last November and one try on the December review set. I am starting this one at the December level, not the November one.",
    },
  },
];

export const fallbackAnswer = {
  a: [
    "I do not have that one scripted. This is a demonstration, so the answers here are written in advance.",
    "Try one of the suggestions, or ask about the midterm, what changed this week, or how a course is going.",
  ],
};

/* ---------------------------------------------------------------
   Campus navigation. Building to building only, and the room number
   never comes from the map: it comes from the course info entered.
   --------------------------------------------------------------- */

export const walkRoute = {
  from: { building: "Hartley Hall", code: "BIOC 2010", ends: "11:50", room: "Hartley Hall 210" },
  to: { building: "Meridian Building", code: "PSYC 2400", starts: "12:00", room: "Meridian Building 118" },
  walk: { minutes: 9, distance: "700 m", leaveBy: "11:51" },
  transit: {
    line: "Campus shuttle, east loop",
    minutes: 11,
    detail: "Two stops, plus 3 minutes of walking. Slower than walking today.",
  },
  steps: [
    "Leave Hartley Hall by the west doors",
    "Cross the quad path toward the library",
    "Follow Ellis Walk past Cranbrook Library",
    "Meridian Building is the glass entrance on your left",
  ],
  otherRoutes: [
    { from: "Cranbrook Library", to: "Rowan Hall", minutes: 6, distance: "450 m" },
    { from: "Rowan Hall", to: "Fielding Science Centre", minutes: 12, distance: "1.0 km", transit: "Shuttle, 8 minutes" },
    { from: "Meridian Building", to: "Cranbrook Library", minutes: 4, distance: "300 m" },
  ],
  bounds:
    "Building to building only. Room numbers come from your course info, never from the map. No indoor directions and nothing about what is inside a building.",
};

/* ---------------------------------------------------------------
   Campus events, as posted by the university.
   --------------------------------------------------------------- */

export const events = [
  {
    id: "ev-bio-night",
    title: "Biology research night",
    when: "Thursday 18 March, 17:00 to 20:00",
    where: "Fielding Science Centre, atrium",
    kind: "Faculty",
    tie: "Two of your BIOC 2010 topics are on the poster list: enzyme regulation and metabolic tracers.",
  },
  {
    id: "ev-careers",
    title: "Spring careers fair",
    when: "Tuesday 23 March, 10:00 to 15:00",
    where: "The Grove Athletic Centre",
    kind: "Careers",
    tie: "Free that morning. Your first class is not until 13:00.",
  },
  {
    id: "ev-intramural",
    title: "Intramural signup closes",
    when: "Friday 19 March, 23:59",
    where: "Online, or the Grove front desk",
    kind: "Sport",
  },
  {
    id: "ev-lecture",
    title: "Guest lecture, cities after the heat",
    when: "Wednesday 24 March, 18:30",
    where: "Meridian Building 118",
    kind: "Lecture",
    tie: "Same room as your PSYC lecture, and it overlaps the GEOG 2200 term paper topic.",
  },
  {
    id: "ev-wellness",
    title: "Wellness week, drop in stretch and tea",
    when: "Monday 22 to Friday 26 March, 12:00 daily",
    where: "Cranbrook Library, lower level",
    kind: "Wellness",
  },
  {
    id: "ev-club",
    title: "Club night, Wexford Radio launch party",
    when: "Saturday 13 March, 20:00",
    where: "Rowan Hall, common room",
    kind: "Clubs",
    tie: "This lands on your one free evening before 20 March.",
  },
];

/* ---------------------------------------------------------------
   Small helpers over the data above.
   --------------------------------------------------------------- */

export const TYPE_LABELS = {
  assignment: "Assignment",
  test: "Test",
  exam: "Exam",
  quiz: "Quiz",
  lab: "Lab",
  project: "Project",
  presentation: "Presentation",
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parse(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function dayCount(iso, from = TODAY) {
  return Math.round((parse(iso) - parse(from)) / 86400000);
}

export function shortDate(iso) {
  const d = parse(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)}`;
}

export function longDate(iso) {
  const d = parse(iso);
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

export function relativeDate(iso) {
  const n = dayCount(iso);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  if (n === -1) return "Yesterday";
  if (n < 0) return `${Math.abs(n)} days ago`;
  if (n < 7) return `In ${n} days`;
  if (n < 14) return "Next week";
  return `In ${Math.round(n / 7)} weeks`;
}

export function urgency(iso) {
  const n = dayCount(iso);
  if (n < 0) return "past";
  if (n <= 2) return "now";
  if (n <= 7) return "soon";
  return "later";
}

/** Every unfinished item across every course, earliest first. */
export function upcoming(limit = 99) {
  return courses
    .flatMap((c) => c.items.filter((i) => !i.done).map((i) => ({ ...i, course: c })))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit);
}

/** Every change from every course, most recent first. */
export function recentChanges(limit = 99) {
  return courses
    .flatMap((c) => c.changes.map((ch) => ({ ...ch, course: c })))
    .sort((a, b) => b.on.localeCompare(a.on))
    .slice(0, limit);
}

/** Every class only note from every course, most recent first. */
export function recentClassNotes(limit = 99) {
  return courses
    .flatMap((c) => c.classNotes.map((n) => ({ ...n, course: c })))
    .sort((a, b) => b.on.localeCompare(a.on))
    .slice(0, limit);
}

export function courseByCode(code) {
  return courses.find((c) => c.code === code);
}

/** Pick the closest scripted exchange to whatever was typed. */
export function matchExchange(input) {
  const text = input.toLowerCase().trim();
  if (!text) return null;
  let best = null;
  let bestScore = 0;
  for (const ex of exchanges) {
    let score = 0;
    for (const key of ex.keys) {
      if (text.includes(key)) score += key.length;
    }
    if (text.includes(ex.q.toLowerCase())) score += 40;
    if (score > bestScore) {
      bestScore = score;
      best = ex;
    }
  }
  return bestScore >= 4 ? best : null;
}
