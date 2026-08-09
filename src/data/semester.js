/*
  Sample data for the Student Pal demonstration.

  One invented second year mechanical engineering student at an invented
  Ontario university, eight weeks into a winter term, in the second semester of
  using the app. Everything here is written by hand. Nothing is fetched, and
  every answer in Talk and Ask leans on something already in this file, because
  that is the whole point of the product: it holds your record.

  Dates are ISO, and the app treats them as calendar days in UTC so a viewer's
  timezone never shifts a deadline by one day.
*/

export const TODAY = "2027-03-10"; // Wednesday, week 8 of 13

export const student = {
  name: "Jordan Vasilenko",
  year: "Second year",
  program: "Mechanical Engineering",
  university: "Northbridge University",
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
  examPeriod: "19 to 28 April",
};

/* ---------------------------------------------------------------
   Last term, finished and kept in full. This is the half of the
   record that makes the answers worth reading.
   --------------------------------------------------------------- */

export const lastTerm = {
  label: "Fall 2026",
  gpaLabel: "3.2 on a 4.0 scale",
  courses: [
    {
      code: "MECH 1110",
      name: "Statics",
      grade: "B",
      percent: 74,
      quizzes: [
        { topic: "Free body diagrams", score: 88, month: "October", tries: 1 },
        { topic: "Trusses, method of joints", score: 79, month: "October", tries: 1 },
        { topic: "Shear force and bending moment diagrams", score: 58, month: "November", tries: 2 },
        { topic: "Centroids and second moment of area", score: 71, month: "December", tries: 2 },
      ],
      struggled: [
        "Shear force and bending moment diagrams, November. Two attempts, and the sign convention was wrong in both of them.",
        "Reading a diagram back to check it. Quick to build one, slow to test whether it closes.",
      ],
      strong: ["Free body diagrams", "Truss analysis, full marks on both assignments"],
    },
    {
      code: "MECH 1120",
      name: "Dynamics",
      grade: "B+",
      percent: 78,
      quizzes: [
        { topic: "Kinematics of particles", score: 85, month: "October", tries: 1 },
        { topic: "Work and energy", score: 74, month: "November", tries: 2 },
        { topic: "Impulse and momentum", score: 80, month: "December", tries: 1 },
      ],
      struggled: ["Work and energy, November. Two attempts, and most of the lost marks were sign errors."],
      strong: ["Kinematics", "Rigid body rotation"],
    },
    {
      code: "MATH 1220",
      name: "Calculus II",
      grade: "B",
      percent: 73,
      quizzes: [
        { topic: "Integration by parts", score: 66, month: "October", tries: 2 },
        { topic: "Series and convergence", score: 70, month: "November", tries: 2 },
        { topic: "Polar and parametric", score: 84, month: "December", tries: 1 },
      ],
      struggled: [
        "Integration by parts, October. Two attempts before it went green.",
        "Choosing which convergence test to use, rather than running the test once chosen.",
      ],
      strong: ["Polar and parametric", "Volumes of revolution"],
    },
    {
      code: "MTLS 1300",
      name: "Materials Science",
      grade: "A-",
      percent: 82,
      quizzes: [
        { topic: "Crystal structures", score: 90, month: "October", tries: 1 },
        { topic: "Stress strain curves", score: 86, month: "November", tries: 1 },
      ],
      struggled: ["Nothing flagged. Every lab report went in on time."],
      strong: ["Phase diagrams", "Lab reports, full marks on three of four"],
    },
    {
      code: "ENGG 1500",
      name: "Engineering Computation",
      grade: "A-",
      percent: 84,
      quizzes: [
        { topic: "Loops and arrays", score: 92, month: "October", tries: 1 },
        { topic: "Numerical integration", score: 78, month: "November", tries: 1 },
      ],
      struggled: ["Nothing flagged."],
      strong: ["Plotting and data handling", "Finding your own bugs"],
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
    code: "MECH 2210",
    name: "Mechanics of Materials",
    short: "MM",
    hue: 268,
    instructor: "Dr. Ines Haddad",
    room: "Thistlewood 140",
    building: "Thistlewood Engineering",
    meets: "Mon, Wed, Fri 10:00 to 10:50. Tutorial Tue 13:00 to 13:50.",
    buildsOn: {
      code: "MECH 1110",
      line: "Follows MECH 1110 Statics, which you finished in December with a B.",
    },
    standing: { mark: 73, of: 38, label: "73% on the 38% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Tutorial set 1, statics review", type: "assignment", date: "2027-01-26", weight: 4, done: true, mark: 82 },
      { title: "Assignment 1, axial stress and strain", type: "assignment", date: "2027-02-04", weight: 6, done: true, mark: 74 },
      { title: "Lab 1, tensile test", type: "lab", date: "2027-02-10", weight: 6, done: true, mark: 85 },
      { title: "Term test 1", type: "test", date: "2027-02-25", weight: 16, done: true, mark: 64 },
      { title: "Lab 2, torsion of a shaft", type: "lab", date: "2027-03-04", weight: 6, done: true, mark: 78 },
      {
        title: "Lab 3, beam deflection",
        type: "lab",
        date: "2027-03-11",
        weight: 6,
        done: false,
        note: "Sample calculation section is now worth 8 marks of 20.",
      },
      {
        title: "Midterm",
        type: "test",
        date: "2027-03-12",
        weight: 20,
        done: false,
        note: "Moved back one week, from 5 March.",
      },
      { title: "Assignment 2, combined loading", type: "assignment", date: "2027-03-26", weight: 6, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-20", weight: 30, done: false },
    ],
    changes: [
      { on: "2027-03-08", what: "Midterm moved from 5 March to 12 March.", why: "Posted on the course site." },
      {
        on: "2027-03-08",
        what: "Room changed to Thistlewood 140 for the rest of term.",
        why: "The projector in the old room failed.",
      },
      {
        on: "2027-02-18",
        what: "Lab 3 rubric updated. The sample calculation is now worth 8 marks of 20, up from 4.",
        why: "New version posted.",
      },
    ],
    classNotes: [
      { on: "2027-03-08", text: "Prof said the midterm draws mainly from chapters 5 to 7. Chapter 8 is context only." },
      {
        on: "2027-03-08",
        text: "Bring the steel tables, they are not provided. Same for the second moment of area sheet.",
      },
      { on: "2027-02-27", text: "One double sided page of handwritten notes is allowed. Nothing printed." },
    ],
    materials: [
      { label: "Chapters 5 to 7", detail: "The midterm range, per class on 8 March" },
      { label: "Steel tables", detail: "Yours to bring, not provided in the room" },
      { label: "Term test 1 feedback", detail: "Returned 4 March, marks lost on shear diagrams" },
    ],
  },
  {
    code: "MECH 2340",
    name: "Thermodynamics I",
    short: "TH",
    hue: 212,
    instructor: "Dr. Priya Menon",
    room: "Thistlewood 210",
    building: "Thistlewood Engineering",
    meets: "Tue, Thu 08:30 to 09:50.",
    buildsOn: {
      code: "MATH 1220",
      line: "Leans on MATH 1220 Calculus II, which you finished in December with a B.",
    },
    standing: { mark: 79, of: 30, label: "79% on the 30% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Problem set 1, the first law", type: "assignment", date: "2027-01-29", weight: 5, done: true, mark: 80 },
      { title: "Problem set 2, property tables", type: "assignment", date: "2027-02-12", weight: 5, done: true, mark: 88 },
      { title: "Term test 1", type: "test", date: "2027-02-23", weight: 20, done: true, mark: 76 },
      {
        title: "Problem set 3, the second law",
        type: "assignment",
        date: "2027-03-16",
        weight: 5,
        done: false,
        note: "Moved off 12 March so it does not sit on the Mechanics midterm.",
      },
      { title: "Lab, steam quality", type: "lab", date: "2027-03-25", weight: 10, done: false },
      { title: "Term test 2", type: "test", date: "2027-04-01", weight: 20, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-24", weight: 35, done: false },
    ],
    changes: [
      {
        on: "2027-03-05",
        what: "Problem set 3 moved from 12 March to 16 March.",
        why: "She saw the Mechanics midterm on the same day.",
      },
      {
        on: "2027-02-11",
        what: "Property tables are printed in the test booklet from now on.",
        why: "Said in class, then confirmed by email.",
      },
    ],
    classNotes: [
      {
        on: "2027-03-09",
        text: "She said second law questions are where the class loses the most marks, and that she would say it again before the test.",
      },
      {
        on: "2027-03-04",
        text: "Separable differential equations turn up in the transient tank problems. Same method as MATH 2130 week 4.",
      },
      { on: "2027-02-10", text: "Non programmable calculator only. Nothing with an equation solver." },
    ],
    materials: [
      { label: "Property tables", detail: "In the booklet now, no need to print them" },
      { label: "Transient tank worked set", detail: "Handed out 4 March, not on the site" },
      { label: "Term test 1 feedback", detail: "Returned 2 March" },
    ],
  },
  {
    code: "MECH 2410",
    name: "Fluid Mechanics I",
    short: "FM",
    hue: 30,
    instructor: "Dr. Samuel Ntale",
    room: "Ashgrove 120",
    building: "Ashgrove Science Centre",
    meets: "Mon, Wed 13:00 to 14:20. Lab alternating Thu 14:00 to 16:50 in Kerr Fluids Lab 04.",
    buildsOn: {
      code: "MECH 1120",
      line: "Follows MECH 1120 Dynamics, which you finished in December with a B plus.",
    },
    standing: { mark: 79, of: 40, label: "79% on the 40% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Quiz 1, fluid statics", type: "quiz", date: "2027-01-22", weight: 5, done: true, mark: 90 },
      { title: "Lab 1, hydrostatic pressure", type: "lab", date: "2027-02-05", weight: 8, done: true, mark: 82 },
      { title: "Assignment 1, the Bernoulli equation", type: "assignment", date: "2027-02-12", weight: 7, done: true, mark: 71 },
      { title: "Term test", type: "test", date: "2027-03-02", weight: 20, done: true, mark: 77 },
      {
        title: "Lab 2, pipe friction",
        type: "lab",
        date: "2027-03-18",
        weight: 8,
        done: false,
        note: "In Kerr Fluids Lab 04, a 14 minute walk.",
      },
      { title: "Assignment 2, the momentum equation", type: "assignment", date: "2027-04-02", weight: 7, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-26", weight: 45, done: false },
    ],
    changes: [
      {
        on: "2027-03-06",
        what: "Lab 2 moved to Kerr Fluids Lab 04.",
        why: "The bench in Ashgrove is out of service until April.",
      },
      { on: "2027-02-20", what: "Assignment 2 may be done in pairs.", why: "Announced in the lab." },
    ],
    classNotes: [
      {
        on: "2027-03-04",
        text: "He said the control volume sketch carries marks on its own, even when the arithmetic afterwards goes wrong.",
      },
      { on: "2027-02-25", text: "Kerr is a 14 minute walk. He starts labs on time and the door is locked at ten past." },
    ],
    materials: [
      { label: "Moody chart", detail: "Printed copy needed for Lab 2" },
      { label: "Control volume examples", detail: "Worked in class 4 March, not posted" },
    ],
  },
  {
    code: "MATH 2130",
    name: "Calculus III, Ordinary Differential Equations",
    short: "C3",
    hue: 175,
    instructor: "Dr. Helena Fischer",
    room: "Ashgrove 305",
    building: "Ashgrove Science Centre",
    meets: "Mon, Wed, Fri 09:00 to 09:50.",
    buildsOn: {
      code: "MATH 1220",
      line: "Follows MATH 1220 Calculus II, where integration by parts took you two attempts.",
    },
    standing: { mark: 76, of: 26, label: "76% on the 26% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Webwork sets 1 to 4", type: "assignment", date: "2027-02-06", weight: 8, done: true, mark: 86 },
      { title: "Term test 1", type: "test", date: "2027-02-24", weight: 18, done: true, mark: 72 },
      {
        title: "Webwork sets 5 to 8",
        type: "assignment",
        date: "2027-03-15",
        weight: 8,
        done: false,
        note: "Closes 23:59. Moved from 11 March.",
      },
      { title: "Term test 2", type: "test", date: "2027-03-29", weight: 18, done: false },
      { title: "Final exam", type: "exam", date: "2027-04-19", weight: 48, done: false },
    ],
    changes: [
      {
        on: "2027-03-07",
        what: "Webwork sets 5 to 8 now close 15 March at 23:59, moved from 11 March.",
        why: "The server was down on 4 March.",
      },
    ],
    classNotes: [
      {
        on: "2027-03-05",
        text: "Term test 2 covers second order linear equations only. Laplace transforms come after the test.",
      },
      { on: "2027-02-17", text: "She works the tank mixing problem every year and it is always on the test." },
    ],
    materials: [
      { label: "Week 4 notes, separable equations", detail: "The ones Thermodynamics keeps pointing back at" },
      { label: "Term test 1 feedback", detail: "Returned 3 March" },
    ],
  },
  {
    code: "MECH 2500",
    name: "Mechanical Engineering Design",
    short: "DE",
    hue: 336,
    instructor: "Prof. Dana Rourke",
    room: "Foundry Hall 020",
    building: "Foundry Hall",
    meets: "Thu 10:00 to 12:50, studio.",
    buildsOn: {
      code: "MTLS 1300",
      line: "Carries MTLS 1300 Materials Science forward, which you finished in December with an A minus.",
    },
    team: {
      name: "Team 7, a bench top press for the machine shop",
      members: [
        { name: "You", role: "Decision matrix and the load path calculations" },
        { name: "Ravi", role: "Frame drawings, waiting on your load numbers" },
        { name: "Beatrice", role: "Costing and supplier quotes, in" },
        { name: "Tomasz", role: "Test plan, drafted" },
      ],
      note: "Milestone 2 is due 11 March at 23:59, and the pitch is in studio the same morning.",
    },
    standing: { mark: 89, of: 20, label: "89% on the 20% returned so far" },
    weightCovered: 100,
    items: [
      { title: "Team charter", type: "project", date: "2027-01-21", weight: 5, done: true, mark: 92 },
      { title: "Milestone 1, problem definition", type: "project", date: "2027-02-11", weight: 10, done: true, mark: 84 },
      { title: "Peer review, round 1", type: "assignment", date: "2027-02-26", weight: 5, done: true, mark: 95 },
      {
        title: "Milestone 2, concept selection",
        type: "project",
        date: "2027-03-11",
        weight: 15,
        done: false,
        note: "Your section is the decision matrix. Ten minute studio pitch as well as the document.",
      },
      { title: "Machine shop training sign off", type: "lab", date: "2027-03-20", weight: 5, done: false },
      { title: "Milestone 3, detail design", type: "project", date: "2027-04-08", weight: 20, done: false },
      { title: "Final presentation", type: "presentation", date: "2027-04-15", weight: 25, done: false },
      { title: "Peer review, round 2", type: "assignment", date: "2027-04-15", weight: 5, done: false },
      { title: "Reflective report", type: "assignment", date: "2027-04-16", weight: 10, done: false },
    ],
    changes: [
      {
        on: "2027-03-09",
        what: "Milestone 2 is now a ten minute studio pitch as well as the document.",
        why: "Announced in studio.",
      },
      {
        on: "2027-02-24",
        what: "Machine shop training is required before anyone on the team touches the mill.",
        why: "New shop rule.",
      },
    ],
    classNotes: [
      {
        on: "2027-03-09",
        text: "Prof said the decision matrix is where most teams wave their hands. Weights first, then scores, and justify the weights.",
      },
      { on: "2027-02-24", text: "Book machine shop training early. The March sessions fill in the first week." },
    ],
    materials: [
      { label: "Decision matrix template", detail: "Handed out in studio 9 March" },
      { label: "Milestone 1 feedback", detail: "Returned 20 February, the criteria section was thin" },
    ],
  },
];

export const weeksDone = [
  { week: 1, dates: "11 to 15 Jan", items: 0, note: "Term opened, nothing due" },
  { week: 2, dates: "18 to 22 Jan", items: 2, note: "Team charter in" },
  { week: 3, dates: "25 to 29 Jan", items: 2, note: "" },
  { week: 4, dates: "1 to 5 Feb", items: 3, note: "" },
  { week: 5, dates: "8 to 12 Feb", items: 4, note: "Heaviest week so far" },
  { week: 6, dates: "22 to 26 Feb", items: 4, note: "Three term tests in four days" },
  { week: 7, dates: "1 to 5 Mar", items: 2, note: "" },
];

export const progress = {
  itemsDone: 17,
  itemsTotal: 37,
  onTimeStreak: 17,
  averageThisTerm: 79,
  averageLastTerm: 76,
};

/* ---------------------------------------------------------------
   The day. Used by the schedule strip and by the walking route.
   --------------------------------------------------------------- */

export const todaySchedule = [
  { start: "09:00", end: "09:50", code: "MATH 2130", what: "Lecture", room: "Ashgrove 305" },
  { start: "10:00", end: "10:50", code: "MECH 2210", what: "Lecture", room: "Thistlewood 140", moved: true },
  { start: "13:00", end: "14:20", code: "MECH 2410", what: "Lecture", room: "Ashgrove 120" },
];

export const eveningsAhead = [
  { day: "Wednesday 10 March", state: "busy", why: "Fluids runs to 14:20, then Lab 3 and the decision matrix" },
  { day: "Thursday 11 March", state: "busy", why: "Lab 3 due 17:00, Milestone 2 due 23:59, studio pitch that morning" },
  { day: "Friday 12 March", state: "light", why: "Midterm at 10:00 and done by 11:00. You asked to keep the evening clear" },
  { day: "Saturday 13 March", state: "free", why: "Nothing due, nothing booked" },
  { day: "Sunday 14 March", state: "light", why: "Webwork sets 5 to 8 close Monday at 23:59" },
];

/* ---------------------------------------------------------------
   Study now. One guided session, picked from the semester state.
   Every number in the worked example and the questions is checked
   by hand: 6 m span, 12 kN at 2 m, reactions 8 kN and 4 kN,
   peak moment 8 x 2 = 16 kN m, confirmed from the far side as
   4 x 4 = 16 kN m.
   --------------------------------------------------------------- */

export const studySession = {
  courseCode: "MECH 2210",
  courseName: "Mechanics of Materials",
  sections: "Sections 6.1 to 6.2",
  topic: "Shear force and bending moment diagrams",
  minutes: 25,
  headline: "Mechanics of Materials, sections 6.1 to 6.2.",
  because: [
    "The midterm moved to 12 March, which gave you one extra week.",
    "Your prof flagged chapters 5 to 7 in class on 8 March.",
    "Bending moment diagrams cost you marks in Statics last November, twice.",
    "Term test 1 came back at 64 percent, and the same topic is on it.",
  ],
  updates: "Readiness for the 12 March midterm",

  recap: [
    "Shear at a cut is the running total of everything on one side of it. Start at a support, add each upward force, subtract each downward one, and what you have drawn is the diagram.",
    "Bending moment at a cut is the sum of the moments of those same forces about that cut. Work from whichever side of the cut has less on it.",
    "The two diagrams are linked. The slope of the moment diagram is the shear, so the moment peaks exactly where the shear passes through zero.",
    "Sign convention first, arithmetic second. An upward force to the left of the cut is positive shear, sagging is positive moment, and you pick that before you start rather than halfway through.",
    "A simple support carries no moment, so the moment diagram starts and ends at zero. If yours does not, go back and check the reactions.",
  ],

  worked: {
    title: "A simply supported beam with one point load",
    setup: "Span 6 m. Pin at A on the left, roller at B on the right. One downward load of 12 kN, sitting 2 m from A.",
    // The figure reveals in step with the list below: 0 and 1 show the beam,
    // 3 adds the shear trace, 4 adds the moment trace.
    steps: [
      {
        label: "Draw the free body and name the unknowns",
        body: "Two unknowns, both vertical: the reaction at A and the reaction at B. The load is 12 kN down at 2 m from A. Nothing is horizontal, so there is no third equation to worry about.",
      },
      {
        label: "Take moments about B to find the reaction at A",
        body: "The sum of moments about B is zero. The reaction at A acts over the full 6 m span, and the load sits 4 m from B. So R at A times 6 equals 12 times 4, which gives 48 over 6, which is 8 kN up.",
      },
      {
        label: "Use vertical equilibrium to find the reaction at B",
        body: "The two reactions carry the whole 12 kN, so R at B is 12 minus 8, which is 4 kN up. Check it the other way: moments about A give R at B times 6 equals 12 times 2, so R at B is 4 kN. Both routes agree, which is the check you skipped in November.",
      },
      {
        label: "Cut between A and the load",
        body: "Only the 8 kN reaction is to the left of the cut, so the shear is a flat plus 8 kN the whole way from 0 to 2 m. The moment is 8 times x, a straight line climbing from zero at the support to 16 kN m under the load.",
      },
      {
        label: "Cut between the load and B",
        body: "Now the reaction and the load are both to the left. Shear is 8 minus 12, which is minus 4 kN, and it stays flat at minus 4 all the way to B. The moment falls in a straight line from 16 kN m back to zero at the support.",
      },
      {
        label: "Read the diagram back and check it",
        body: "The shear steps down by exactly 12 kN at the load, which is the size of the load. It crosses zero at the load, and that is where the moment peaks at 16 kN m. Both diagrams close at zero at the supports. Three checks, all of them free.",
      },
    ],
  },

  quiz: [
    {
      id: "q1",
      stem: "The same beam: 6 m span, simply supported, one 12 kN load sitting 2 m from the left support. What is the reaction at the left support?",
      options: [
        {
          text: "4 kN",
          correct: false,
          why: "That is the right hand reaction. Taking moments about the right support gives the left one: R times 6 equals 12 times 4, so 8 kN. The load sits nearer the left, so the left support carries the bigger share.",
        },
        {
          text: "6 kN",
          correct: false,
          why: "That is the answer for a load at midspan, where the two reactions split it evenly. This load is at 2 m, not 3 m, so they are not equal.",
        },
        {
          text: "8 kN",
          correct: true,
          why: "Moments about B: R at A times 6 equals 12 times 4, so 48 over 6, which is 8 kN. The nearer support takes the bigger share, and the two reactions add back to 12 kN.",
        },
        {
          text: "12 kN",
          correct: false,
          why: "That is the whole load. Two supports share it, 8 kN on the left and 4 kN on the right, and those add back to 12.",
        },
      ],
    },
    {
      id: "q2",
      stem: "On that same beam, what is the shear force just to the right of the load?",
      options: [
        {
          text: "Plus 8 kN",
          correct: false,
          why: "That is the shear to the left of the load, between the support and the load. Crossing a downward load pulls the shear down by the size of that load.",
        },
        {
          text: "Plus 4 kN",
          correct: false,
          why: "Right size, wrong sign. Same slip as the November Statics quiz: sign convention on the shear diagram. The fix is the same rule. Upward forces to the left of the cut count as positive, so 8 up minus 12 down is minus 4, not plus 4.",
        },
        {
          text: "Minus 4 kN",
          correct: true,
          why: "Start at plus 8 kN, subtract the 12 kN load, and you land at minus 4 kN. It stays flat there until the right support, where the 4 kN reaction closes the diagram back at zero.",
        },
        {
          text: "Minus 12 kN",
          correct: false,
          why: "That is the load on its own. Shear is a running total, and the 8 kN reaction is already on the diagram before the load arrives.",
        },
      ],
    },
    {
      id: "q3",
      stem: "Where is the bending moment largest on that beam, and how big is it?",
      options: [
        {
          text: "16 kN m, under the load",
          correct: true,
          why: "Cut at the load and take the left side: 8 kN times 2 m is 16 kN m. Check it from the right side: 4 kN times 4 m is also 16 kN m. Two routes, same number, so it is right.",
        },
        {
          text: "18 kN m, at midspan",
          correct: false,
          why: "Midspan is not the peak here. The moment peaks where the shear crosses zero, which on this beam is under the load at 2 m, not at 3 m.",
        },
        {
          text: "24 kN m, under the load",
          correct: false,
          why: "That is 12 times 2, the load times its own distance. The moment at a cut uses the forces on one side of that cut, so it is the 8 kN reaction times 2 m, which is 16 kN m.",
        },
        {
          text: "8 kN m, at the left support",
          correct: false,
          why: "A simple support carries no moment, so the diagram is zero there. The 8 kN is a reaction force, not a moment.",
        },
      ],
    },
    {
      id: "q4",
      stem: "A different beam: simply supported, 8 m span, carrying a uniform load of 4 kN per metre across the whole span. What is the maximum bending moment?",
      options: [
        {
          text: "16 kN m",
          correct: false,
          why: "16 kN is each reaction, half of the 32 kN total. The moment is w L squared over 8, which is a different quantity and different units.",
        },
        {
          text: "32 kN m",
          correct: true,
          why: "w L squared over 8 is 4 times 64 over 8, which is 32 kN m, at midspan where the shear passes through zero. Worth memorising, it turns up in every deflection question after it.",
        },
        {
          text: "64 kN m",
          correct: false,
          why: "That is the answer for the whole 32 kN dropped at midspan as a point load, P L over 4. Spread the same load out along the span and the peak moment halves.",
        },
        {
          text: "128 kN m",
          correct: false,
          why: "That is w L squared over 2, which is the cantilever answer, fixed at one end and free at the other. This beam is supported at both ends.",
        },
      ],
    },
    {
      id: "q5",
      stem: "Across any span with no applied point moment, where does the bending moment reach its maximum?",
      options: [
        {
          text: "Where the shear force is largest",
          correct: false,
          why: "That is where the moment diagram is steepest, not where it peaks. A steep slope means the moment is changing fast, which is the opposite of a maximum.",
        },
        {
          text: "Where the shear force crosses zero",
          correct: true,
          why: "The slope of the moment diagram is the shear, so the moment stops changing exactly where the shear is zero. That one rule locates the peak on every diagram in chapters 5 to 7 without solving anything.",
        },
        {
          text: "At midspan, always",
          correct: false,
          why: "Only when the loading is symmetric. Move the load off centre and the peak moves with it, which is what happened in the first three questions.",
        },
        {
          text: "At the supports",
          correct: false,
          why: "A simple support carries no moment. That is what makes it simple, and it is the check that tells you a diagram has closed properly.",
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------
   Talk and Ask. One written set, two ways in. Every answer leans on
   something the app has been holding since last September, and each
   one carries a single follow up so it plays as a conversation
   rather than a soundboard.
   --------------------------------------------------------------- */

export const exchanges = [
  {
    id: "bending-stress",
    q: "Explain bending stress",
    keys: [
      "bending stress",
      "bending",
      "flexural",
      "sigma",
      "second moment",
      "neutral axis",
      "explain bending",
      "how does bending",
    ],
    a: [
      "Bend a beam and one face stretches while the other squashes. Somewhere between them is a layer that does neither, and that layer is the neutral axis. Bending stress is the axial stress caused by that stretching and squashing, and it grows in a straight line as you move away from the neutral axis.",
      "The formula is sigma equals M y over I. M is the bending moment at the section you care about, y is how far you are from the neutral axis, and I is the second moment of area, which is the shape of the cross section fighting back. Biggest stress is always at the outside face, where y is largest.",
    ],
    memory: {
      label: "From your record",
      text: "You scored 71 percent on the centroids and second moment of area quiz in MECH 1110 last December, over two attempts. The I in this formula is that same quantity, so the calculation is one you have already done.",
    },
    offer:
      "You are solid on axial stress from Statics, and this is the same idea spread across the section. The part to watch is the sign convention that got you in November. Want the 25 minute session on it?",
    followUp: {
      chip: "Go deeper",
      a: [
        "The part people skip is where M comes from. Sigma equals M y over I is useless until you know the bending moment at that section, which means drawing the moment diagram first. That is why chapter 6 sits where it does, right after the diagrams in chapter 5.",
        "Two things fall out of it. First, doubling the depth of a rectangular section multiplies I by eight, which is why an I beam puts its material at the top and bottom rather than in the middle. Second, the stress at the neutral axis is zero, so material near the middle carries almost nothing in bending. That is the whole argument for the shape.",
      ],
      memory: {
        label: "Where this bites",
        text: "Term test 1 came back at 64 percent on 4 March. The feedback said the section calculations were fine and the moment values feeding them were wrong. So the gap is chapter 5, not chapter 6.",
      },
    },
  },
  {
    id: "midterm-ready",
    q: "Am I ready for the Mechanics midterm?",
    keys: [
      "ready",
      "midterm",
      "prepared",
      "mechanics test",
      "mechanics midterm",
      "am i ready",
      "friday",
      "pass the",
      "2210",
      "how prepared",
    ],
    a: [
      "Close on four of the five topics, thin on the fifth. Eight weeks in you have handed in all five MECH 2210 items on time and you are at 73 percent on the 38 percent returned. The tensile lab at 85 and the torsion lab at 78 are carrying you. Term test 1 at 64 is the number holding the average down.",
      "The midterm is 12 March at 10:00 in Thistlewood 140, and it draws mainly from chapters 5 to 7, which you wrote down in class on 8 March. Chapters 6 and 7 are covered by your two labs. Chapter 5, shear force and bending moment diagrams, is the thin one, and it is also where term test 1 lost its marks.",
    ],
    memory: {
      label: "The pattern",
      text: "Shear force and bending moment diagrams scored 58 percent in MECH 1110 last November, over two attempts, with the sign convention wrong both times. Term test 1 this term lost marks on the same thing. That is two terms of the same gap on the topic sitting at the centre of Friday's paper.",
    },
    offer: "The 25 minute session on chapter 5 is the highest value thing you can do tonight. Want it?",
    followUp: {
      chip: "What should I do tonight?",
      a: [
        "Tonight is short, so do one thing. Twenty five minutes on shear and moment diagrams, then stop. Lab 3 and the Milestone 2 decision matrix both land tomorrow, and staying up on chapter 5 tonight costs you both of them.",
        "Then use Friday properly. The midterm ends at 11:00 and nothing is due until Monday, so the whole weekend is clear. Saturday is your only genuinely empty evening between now and 20 March.",
      ],
      memory: {
        label: "Worth knowing",
        text: "Last term you booked over four of the five reading week evenings and then asked for two of them back. Saturday 13 March is currently clean, and it is the only one.",
      },
    },
  },
  {
    id: "changed",
    q: "What changed this week?",
    keys: ["changed", "change", "moved", "new", "update", "this week", "anything move", "shifted", "different"],
    a: [
      "Four things. The MECH 2210 midterm moved from 5 March to 12 March. The MECH 2210 room changed to Thistlewood 140 for the rest of term. Thermodynamics problem set 3 moved from 12 March to 16 March, because Dr. Menon saw the midterm on the same day. And Milestone 2 is now a ten minute studio pitch as well as the document.",
      "Your plan re-spread across the extra week. Chapter 5 moved off Tuesday night, which was already carrying Lab 3, and onto tonight and Saturday, which were both lighter. Chapters 6 and 7 stayed where they were. Nothing else shifted.",
    ],
    memory: {
      label: "Caught for you",
      text: "The midterm move was posted on the course site on 8 March. You have not opened that site since 5 March, so this is the first time you are seeing it here.",
    },
    followUp: {
      chip: "What did that free up?",
      a: [
        "About four hours, and it landed in a useful place. Tuesday night was the only slot chapter 5 had before the old 5 March date, and it was competing with the Lab 3 write up. Now chapter 5 has tonight and Saturday, and Lab 3 has Tuesday to itself.",
        "The Thermodynamics move helped more than it looks. Problem set 3 was going to be due the same morning as the midterm. At 16 March it now sits on a clear Tuesday, after the webwork sets close on Monday.",
      ],
    },
  },
  {
    id: "free-evening",
    q: "When is my next free evening?",
    keys: ["free", "evening", "night", "when am i free", "spare", "break", "night off", "time off", "downtime"],
    a: [
      "Saturday 13 March. Nothing due, nothing booked, and the next thing after it is the webwork close on Monday at 23:59.",
      "Before that: tonight the fluids lecture runs to 14:20 and both Lab 3 and the decision matrix need work. Thursday has the studio pitch in the morning, Lab 3 due at 17:00 and Milestone 2 at 23:59. Friday is lighter than it looks, because the midterm is done by 11:00, and you asked me to keep that evening clear for review anyway.",
    ],
    memory: {
      label: "From your record",
      text: "Last term you booked over four of five reading week evenings and then asked for two of them back. Saturday is the only clean one before 20 March, and the engineering society social is that Friday at 20:00 if you would rather use the lighter night.",
    },
    followUp: {
      chip: "Book something into it",
      a: [
        "Two things are worth the slot. The design team recruiting night is Thursday 18 March at 17:30 in Foundry Hall, which is not this Saturday but is the one event tied to a course you are already in. The machine shop training on Saturday 20 March is worth 5 percent of MECH 2500 and the March sessions fill in the first week.",
        "If Saturday 13 March is genuinely for nothing, keep it for nothing. You have had one empty evening since reading week.",
      ],
    },
  },
  {
    id: "due-next",
    q: "What is due next?",
    keys: ["due", "next", "deadline", "coming up", "what do i have", "whats due", "hand in", "submit"],
    a: [
      "Tomorrow, Thursday 11 March, two things. Lab 3 beam deflection at 17:00, worth 6 percent. Milestone 2 concept selection at 23:59, worth 15 percent, and the studio pitch for it is that morning at 10:00.",
      "Then Friday 12 March, the MECH 2210 midterm at 10:00, worth 20 percent. After that it opens up until the webwork sets close on Monday 15 March.",
    ],
    memory: {
      label: "Worth knowing",
      text: "The Lab 3 rubric changed on 18 February. The sample calculation section is now worth 8 marks of 20, up from 4. Your Lab 2 sample calculation was the weakest part of that report, and Lab 2 came back at 78.",
    },
    followUp: {
      chip: "Which one first?",
      a: [
        "Milestone 2, and not because it is worth more. Ravi cannot start the frame drawings until your load path numbers are in, so your section is blocking someone else's. Lab 3 only blocks you.",
        "The decision matrix is the part Prof. Rourke called out in studio yesterday. Weights first, then scores, and justify the weights. Milestone 1 came back at 84 with the note that the criteria section was thin, which is the same section in a different coat.",
      ],
    },
  },
  {
    id: "odes-thermo",
    q: "Where do the Calculus III equations show up in Thermodynamics?",
    keys: [
      "differential equation",
      "differential equations",
      "odes",
      "ode",
      "calc iii",
      "calculus iii",
      "2130",
      "separable",
      "overlap",
      "cross over",
      "thermo",
      "show up",
      "connect",
    ],
    a: [
      "In the transient tank problems, and Dr. Menon said so out loud on 4 March. You write an energy balance on a tank that is filling or emptying, the rate of change of the contents sits on one side, and what you have is a separable first order equation. Same method as MATH 2130 week 4, different letters.",
      "It shows up again in the second law material coming after reading week, and it will show up a third time in Fluid Mechanics when unsteady flow arrives. Three courses, one technique, which is why the week 4 notes are worth keeping open.",
    ],
    memory: {
      label: "The link",
      text: "MATH 2130 webwork sets 1 to 4 came back at 86 percent, and the separable equations were the strong part of that set. So the maths is not the problem here. Setting up the balance before you separate it is the part that has never been tested on you.",
    },
    followUp: {
      chip: "Quiz me on it",
      a: [
        "One question, out loud. A rigid tank holds air, a valve opens, and mass flows out. Before you write anything, which conservation law goes first, and what is the one term people forget on the energy side?",
        "The answer is mass first, then energy, and the term people drop is the enthalpy carried out by the escaping flow. Write the mass balance, substitute it into the energy balance, and only then separate. Dr. Menon marks the setup, not the integration.",
      ],
      memory: {
        label: "Set for you",
        text: "You needed two attempts on integration by parts in MATH 1220 last October and one on the December set. This one starts at the December level.",
      },
    },
  },
  {
    id: "fluids-standing",
    q: "How am I doing in Fluid Mechanics?",
    keys: [
      "fluid",
      "fluids",
      "2410",
      "how am i doing",
      "standing",
      "grade",
      "doing in",
      "hows fluids",
      "bernoulli",
      "ntale",
    ],
    a: [
      "79 percent on the 40 percent that has come back, which is your second best course. Quiz 1 at 90 and the hydrostatics lab at 82 are strong. The Bernoulli assignment at 71 is the low one, and the marks came off two questions where the control volume was never drawn.",
      "Next is Lab 2 pipe friction on 18 March, worth 8 percent, and it moved to Kerr Fluids Lab 04. That is a 14 minute walk from Thistlewood and Dr. Ntale locks the door at ten past.",
    ],
    memory: {
      label: "The pattern",
      text: "Work and energy in MECH 1120 took two attempts last November, and most of the lost marks there were sign errors on the direction of a force. The Bernoulli marks came off the same habit, which is starting the algebra before the sketch is finished.",
    },
    offer: "He said in class on 4 March that the control volume sketch carries marks on its own. Want that as a rule to check against?",
    followUp: {
      chip: "What do I bring to Lab 2?",
      a: [
        "A printed Moody chart, because it is not provided, and your own copy of the Lab 1 data sheet for the comparison section. Leave from Thistlewood by 13:46 to make a 14:00 start, and the door locks at 14:10.",
        "Lab 2 is worth 8 percent and it pairs with the Assignment 2 momentum work due 2 April, which can be done in pairs since the 20 February announcement.",
      ],
    },
  },
  {
    id: "design-milestone",
    q: "What does the design team need from me?",
    keys: [
      "design",
      "team",
      "milestone",
      "2500",
      "decision matrix",
      "studio",
      "rourke",
      "project",
      "teammates",
      "group",
      "need from me",
    ],
    a: [
      "The decision matrix and the load path calculations, both by 23:59 tomorrow. Beatrice has the costing in and Tomasz has drafted the test plan. Ravi cannot start the frame drawings until your load numbers exist, so you are the one thing on the critical path.",
      "The pitch is tomorrow morning at 10:00 in Foundry Hall 020, ten minutes, and that is new as of yesterday. Your matrix is the part that gets talked through, so it has to exist before the pitch, not before midnight.",
    ],
    memory: {
      label: "From your record",
      text: "Milestone 1 came back at 84 percent on 20 February and the one criticism was that the criteria section was thin. The decision matrix is that same section with numbers attached, and Prof. Rourke said in studio yesterday that weights come first and have to be justified.",
    },
    followUp: {
      chip: "How do I structure the matrix?",
      a: [
        "Criteria down the left, concepts across the top. Weight every criterion first and write one line of justification for each weight, before you look at any concept. That order is what she was asking for, and doing it the other way is how teams talk themselves into the concept they already liked.",
        "Then score each concept against each criterion on the same scale, multiply through, and show the totals. Put the unweighted scores next to the weighted ones so the reader can see what the weights actually did.",
      ],
    },
  },
];

/** Chips on the Talk panel, in the order the hold to talk button walks them. */
export const suggestedPrompts = exchanges.map((ex) => ex.q);

export const fallbackAnswer = {
  a: [
    "That one is not written into the demonstration. What is in here is your semester: five courses this term, five from last term, every deadline, every change caught, and every note you added in class.",
    "Try one of these, or ask about a course, a deadline, or something you half remember from last term.",
  ],
  chips: ["Am I ready for the Mechanics midterm?", "What changed this week?", "What is due next?"],
};

/* ---------------------------------------------------------------
   Campus navigation. Building to building only, and the room number
   never comes from the map: it comes from the course info entered.
   --------------------------------------------------------------- */

export const walkRoute = {
  from: { building: "Ashgrove Science Centre", code: "MATH 2130", ends: "09:50", room: "Ashgrove 305" },
  to: { building: "Thistlewood Engineering", code: "MECH 2210", starts: "10:00", room: "Thistlewood 140" },
  walk: { minutes: 8, distance: "600 m", leaveBy: "09:51" },
  transit: {
    line: "Campus shuttle, north loop",
    minutes: 11,
    detail:
      "Two stops, plus 4 minutes of walking at each end. Slower than walking on this pair. It is worth it for the Thursday fluids lab, where the walk is 14 minutes.",
  },
  steps: [
    "Leave Ashgrove by the north doors, not the main entrance",
    "Cross the green on the paved path, past the foundry chimney",
    "Follow Foundry Walk to the end",
    "Thistlewood is the brick building on your right, and 140 is on the ground floor",
  ],
  otherRoutes: [
    { from: "Thistlewood Engineering", to: "Kerr Fluids Lab", minutes: 14, distance: "1.1 km", transit: "Shuttle, 9 minutes" },
    { from: "Ashgrove Science Centre", to: "Foundry Hall", minutes: 7, distance: "550 m" },
    { from: "Thistlewood Engineering", to: "Central Library", minutes: 4, distance: "300 m" },
  ],
  bounds:
    "Building to building only. Room numbers come from your course info, never from the map. No indoor directions and nothing about what is inside a building.",
};

/* ---------------------------------------------------------------
   Campus events, as posted by the university.
   --------------------------------------------------------------- */

export const events = [
  {
    id: "ev-shop-training",
    title: "Machine shop training session",
    when: "Saturday 20 March, 09:00 to 13:00",
    where: "Foundry Hall 010",
    kind: "Training",
    tie: "This is the sign off your MECH 2500 milestone needs, worth 5 percent. The March sessions fill in the first week.",
  },
  {
    id: "ev-design-teams",
    title: "Design team recruiting night",
    when: "Thursday 18 March, 17:30 to 20:00",
    where: "Foundry Hall, atrium",
    kind: "Clubs",
    tie: "Baja and the concrete toboggan team both build two doors down from your MECH 2500 studio.",
  },
  {
    id: "ev-careers",
    title: "Co-op and careers fair",
    when: "Tuesday 23 March, 10:00 to 15:00",
    where: "Kerr Building, concourse",
    kind: "Careers",
    tie: "Thermodynamics ends at 09:50 and your tutorial is not until 13:00, so you have three clear hours in the middle of it.",
  },
  {
    id: "ev-society",
    title: "Engineering society social",
    when: "Friday 12 March, 20:00",
    where: "The Boiler Room, student centre",
    kind: "Clubs",
    tie: "The evening after your Mechanics midterm, and nothing is due Saturday.",
  },
  {
    id: "ev-seminar",
    title: "Seminar, additive manufacturing in small runs",
    when: "Wednesday 24 March, 18:00",
    where: "Thistlewood 210",
    kind: "Lecture",
    tie: "Same room as your Thermodynamics lecture, and it overlaps the Milestone 3 detail design work due 8 April.",
  },
  {
    id: "ev-help-centre",
    title: "Maths help centre, extended hours",
    when: "Monday 15 to Friday 19 March, 12:00 to 18:00",
    where: "Central Library, lower level",
    kind: "Support",
    tie: "Opens the day MATH 2130 webwork sets 5 to 8 close, and term test 2 is 29 March.",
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

/*
  Pick the closest written exchange to whatever was typed.

  Two signals, added together. A written key found anywhere in the input scores
  its own length, so a long specific phrase beats a short generic one. Then any
  word of four letters or more that also appears in the question or in the keys
  scores a flat 3, which is what catches a phrasing nobody wrote down. Below
  the threshold the caller falls back, on purpose: guessing wrongly reads worse
  than saying it is not in here.
*/
const MATCH_THRESHOLD = 6;

export function matchExchange(input) {
  const text = String(input || "").toLowerCase().trim();
  if (!text) return null;

  const words = text.split(/[^a-z0-9]+/).filter((w) => w.length >= 4);

  let best = null;
  let bestScore = 0;

  for (const ex of exchanges) {
    let score = 0;
    for (const key of ex.keys) {
      if (text.includes(key)) score += key.length;
    }
    if (text.includes(ex.q.toLowerCase())) score += 40;

    const haystack = `${ex.q.toLowerCase()} ${ex.keys.join(" ")}`;
    for (const w of words) {
      if (haystack.includes(w)) score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      best = ex;
    }
  }

  return bestScore >= MATCH_THRESHOLD ? best : null;
}
