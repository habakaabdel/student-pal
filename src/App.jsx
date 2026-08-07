import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const TYPE_LABELS = {
  assignment: "Assignment",
  test: "Test",
  exam: "Exam",
  quiz: "Quiz",
  lab: "Lab",
  project: "Project",
  presentation: "Presentation",
  participation: "Participation",
  reading: "Reading",
  other: "Item",
};

const SAMPLE_OUTLINE = `PSYC 210 — Cognitive Psychology
Fall 2026, Tue/Thu 11:30

Evaluation
Reading response 1 .......... 10% .......... due Sept 25
Midterm test ................ 25% .......... in class, Oct 15
Research paper .............. 30% .......... due Nov 20, 2000 words, APA 7
Final exam .................. 35% .......... during exam period

Weekly readings are posted on the course site. Participation is expected but not graded.`;

function fmtDate(iso) {
  if (!iso) return "No date";
  const d = new Date(iso + "T12:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
}

// The API returns one flat `assessments` array; each entry carries its own course.
// Group them back into courses here, preserving the order the courses first appear.
function groupByCourse(assessments) {
  const groups = [];
  const byKey = new Map();
  for (const item of assessments) {
    const key = item.course_code || item.course_name || "Course";
    let group = byKey.get(key);
    if (!group) {
      group = { code: item.course_code || "", name: item.course_name || "", items: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    group.items.push(item);
  }
  return groups;
}

function courseLabel(item) {
  return item.course_code || item.course_name || "Course";
}

function totalWeight(items) {
  return items.reduce((sum, it) => sum + (it.weight || 0), 0);
}

/* ---------- phone preview: a sample of what comes back ---------- */

const PREVIEW_ROWS = [
  { short: "EN", h: 255, title: "Essay 1 draft", course: "ENGL 102 · Assignment", weight: "15%", date: "Oct 3", lvl: "n" },
  { short: "BI", h: 150, title: "Lab report 2", course: "BIOL 201 · Lab", weight: "10%", date: "Oct 8", lvl: "n" },
  { short: "PS", h: 30, title: "Midterm test", course: "PSYC 210 · Test", weight: "25%", date: "Oct 15", lvl: "w" },
];

function PhonePreview() {
  const [clock, setClock] = useState("9:41");
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="phone-stage">
      <div className="phone">
        <div className="screen">
          <div className="statusbar">
            <span>{clock}</span>
            <span className="r"><span>Fall term</span><span>100%</span></span>
          </div>
          <div className="screen-head">
            <h2>Your semester</h2>
            <div className="hd-date">3 outlines read</div>
          </div>
          <div className="view-scroll">
            <div className="hero">
              <div className="greet">From 3 course outlines</div>
              <div className="head">You have <b>17 graded items</b> between now and the exam period.</div>
              <div className="strip">
                <div className="pill"><b>17</b><span>items</span></div>
                <div className="pill"><b>3</b><span>courses</span></div>
                <div className="pill"><b>95%</b><span>weighted</span></div>
              </div>
            </div>

            <div className="sec-label">Everything, in order <span className="mini">earliest first</span></div>
            {PREVIEW_ROWS.map((r, i) => (
              <div className="dl" key={i} style={{ "--h": r.h }}>
                <div className="dl-top">
                  <span className="cdot">{r.short}</span>
                  <span className="dt">
                    <span className="tt">{r.title}</span>
                    <span className="cs">{r.course} · {r.weight}</span>
                  </span>
                  <span className={`cd ${r.lvl}`}>{r.date}</span>
                </div>
              </div>
            ))}

            <div className="sec-label">Worth checking</div>
            <div className="flagcard">
              <div className="fc-ic">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
              </div>
              <div className="fc-t">
                <b>BIOL 201 weights reach 95%</b>
                <span>The outline never says where the last 5% sits. Ask your instructor.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="phone-caption">A sample of what comes back. The section below runs on your own outline.</p>
    </div>
  );
}

/* ---------- page ---------- */

export default function App() {
  const [outlineText, setOutlineText] = useState("");
  const [semester, setSemester] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // ?theme=light|dark pins the theme, for the page on alignmentandintegration.com
  // that embeds this app in a frame. Null keeps following the OS setting.
  const [dark, setDark] = useState(() => {
    const t = new URLSearchParams(window.location.search).get("theme");
    return t === "light" ? false : t === "dark" ? true : null;
  });
  const resultsRef = useRef(null);

  useEffect(() => {
    if (dark === null) return;
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  function toggleTheme() {
    setDark((prev) => {
      if (prev !== null) return !prev;
      return !window.matchMedia("(prefers-color-scheme: dark)").matches;
    });
  }

  const assessments = useMemo(() => semester?.assessments || [], [semester]);

  const timeline = useMemo(
    () => assessments.filter((r) => r.date).sort((a, b) => a.date.localeCompare(b.date)),
    [assessments],
  );

  const undated = useMemo(() => assessments.filter((r) => !r.date), [assessments]);

  const courses = useMemo(() => groupByCourse(assessments), [assessments]);

  const totalItems = assessments.length;

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setOutlineText((prev) => (prev ? prev + "\n\n" + text : text));
    e.target.value = "";
  }

  async function organize() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/parse-outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ outlineText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSemester(data);
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="wrap">
        <section className="pitch">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Switch theme">Dark / Light</button>
          <div className="brandrow">
            <div className="brandmark">SP</div>
            <div className="bt">Student Pal<span>Semester organizer</span></div>
          </div>
          <p className="eyebrow">One paste, one organized semester</p>
          <h1>Every deadline in your outlines, in one list.</h1>
          <p className="lede">
            Paste your course outlines once. Student Pal reads them and gives back every assignment,
            test, and lab as a single item with a date, a weight, and a type. All of your courses,
            in one order, earliest first.
          </p>

          <div className="cta-row">
            <a className="cta" href="#try">
              Paste an outline
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14" /><path d="M19 12l-7 7-7-7" /></svg>
            </a>
            <a className="cta ghost" href="#what">See what comes back</a>
          </div>

          <div className="try">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
            Working demo further down the page
          </div>

          <ul className="steps">
            <li className="step">
              <span className="n" aria-hidden="true">1</span>
              <p><b>Paste</b>. One outline or all of them at once. The grading table and the weekly schedule are the parts that carry the dates.</p>
            </li>
            <li className="step">
              <span className="n" aria-hidden="true">2</span>
              <p><b>It reads</b>. Every graded or dated line becomes one item, with its title, its type, its due date, and what it is worth.</p>
            </li>
            <li className="step">
              <span className="n" aria-hidden="true">3</span>
              <p><b>It orders</b>. All items from all courses merge into one timeline, plus a table per course so you can see where the grade actually sits.</p>
            </li>
            <li className="step">
              <span className="n" aria-hidden="true">4</span>
              <p><b>It flags</b>. Weights that do not add to 100, items with no date, wording that could mean two things. Those come back as questions, not guesses.</p>
            </li>
          </ul>

          <p className="note">
            Nothing gets invented. If your outline does not give a date, the item comes back without one
            and lands in its own list instead of being filled in.
          </p>
        </section>

        <PhonePreview />
      </div>

      <main className="page">
        {/* ---- the working demo ---- */}
        <section className="band" id="try">
          <div className="demo">
            <div className="demo-label">Try it</div>
            <h2>Paste an outline. See your semester.</h2>
            <p className="demo-lede">
              This is the real thing, not a picture of it. Paste the text of a course outline below,
              or load the sample, and read what comes back.
            </p>

            {!semester && (
              <div className="intake">
                <label className="field-label" htmlFor="outline">Your course outline</label>
                <textarea
                  id="outline"
                  value={outlineText}
                  onChange={(e) => setOutlineText(e.target.value)}
                  placeholder="Paste the text of a course outline here. One course or several. The grading table, the due dates, and the weekly schedule are the parts that matter."
                  rows={14}
                />
                <div className="intake-actions">
                  <button className="primary" onClick={organize} disabled={busy || !outlineText.trim()}>
                    {busy ? "Reading your outline..." : "Organize my semester"}
                  </button>
                  <label className="file-btn">
                    Add a .txt file
                    <input type="file" accept=".txt,.md,text/plain" onChange={handleFile} hidden />
                  </label>
                  <button className="sample-btn" onClick={() => setOutlineText(SAMPLE_OUTLINE)}>
                    Load a sample outline
                  </button>
                </div>
                {error && <p className="error" role="alert">{error}</p>}
              </div>
            )}

            {semester && (
              <section className="results" ref={resultsRef}>
                <div className="results-bar">
                  <h3>Your semester</h3>
                  <span className="sum">
                    {totalItems} item{totalItems === 1 ? "" : "s"} across {courses.length}{" "}
                    course{courses.length === 1 ? "" : "s"}
                  </span>
                  <button className="ghost" onClick={() => { setSemester(null); setError(""); }}>
                    Start over
                  </button>
                </div>

                {semester.warnings?.length > 0 && (
                  <div className="warnings">
                    <strong>Worth double checking</strong>
                    <ul>
                      {semester.warnings.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                )}

                {timeline.length > 0 && (
                  <div className="panel">
                    <h4>Everything, in order</h4>
                    <ol className="timeline">
                      {timeline.map((item, i) => (
                        <li key={i}>
                          <span className="tl-date">{fmtDate(item.date)}</span>
                          <span className={`chip chip-${item.type}`}>{TYPE_LABELS[item.type] || "Item"}</span>
                          <span className="tl-title">{item.title}</span>
                          <span className="tl-course">{courseLabel(item)}</span>
                          {item.weight > 0 && <span className="tl-weight">{item.weight}%</span>}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {courses.map((course, ci) => (
                  <div className="panel" key={ci}>
                    <h4>
                      {course.code && <span className="course-code">{course.code}</span>}
                      {course.name || "Course"}
                      <span className="course-weight">{Math.round(totalWeight(course.items))}% of the grade accounted for</span>
                    </h4>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Item</th>
                            <th>Type</th>
                            <th>Date</th>
                            <th>Weight</th>
                            <th>Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {course.items.map((item, ii) => (
                            <tr key={ii}>
                              <td>{item.title}</td>
                              <td><span className={`chip chip-${item.type}`}>{TYPE_LABELS[item.type] || "Item"}</span></td>
                              <td>{fmtDate(item.date)}</td>
                              <td>{item.weight > 0 ? `${item.weight}%` : "not stated"}</td>
                              <td className="notes">{item.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}

                {undated.length > 0 && (
                  <div className="panel">
                    <h4>No date given in the outline</h4>
                    <ul className="undated">
                      {undated.map((item, i) => (
                        <li key={i}>
                          <span className={`chip chip-${item.type}`}>{TYPE_LABELS[item.type] || "Item"}</span>
                          <span className="tl-title">{item.title}</span>
                          <span className="tl-course">{courseLabel(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}
          </div>
        </section>

        {/* ---- what comes back ---- */}
        <section className="band" id="what">
          <div className="band-head">
            <p className="eyebrow">What comes back</p>
            <h2>Three views of the same semester.</h2>
            <p>
              One outline gives you a grading table and a schedule that do not talk to each other.
              Five outlines give you that problem five times over. This puts them together.
            </p>
          </div>
          <div className="cards">
            <div className="card">
              <div className="cic">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></svg>
              </div>
              <h3>One timeline</h3>
              <p>Every dated item from every course in a single list, earliest first, with what it is worth beside it.</p>
            </div>
            <div className="card">
              <div className="cic">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 10v10" /></svg>
              </div>
              <h3>A table per course</h3>
              <p>Each course keeps its own breakdown with types, dates, and weights, so you can see where the grade really sits.</p>
            </div>
            <div className="card">
              <div className="cic">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4" /><path d="M12 17h.01" /><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
              </div>
              <h3>Flags, not guesses</h3>
              <p>Missing dates, weights that do not add up, and vague wording come back as things to check rather than filled in silently.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="fb">
          <div className="brandmark">SP</div>
          Student Pal
        </div>
        <p>
          Early build. Your outline is read to organize it and is not stored.
          Always check the result against the outline your instructor gave you.
        </p>
      </footer>
    </>
  );
}
