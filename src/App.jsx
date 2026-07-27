import { useMemo, useState } from "react";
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

function fmtDate(iso) {
  if (!iso) return "No date";
  const d = new Date(iso + "T12:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
}

function courseWeight(course) {
  return course.items.reduce((sum, it) => sum + (it.weight || 0), 0);
}

export default function App() {
  const [outlineText, setOutlineText] = useState("");
  const [semester, setSemester] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const timeline = useMemo(() => {
    if (!semester) return [];
    const rows = [];
    for (const course of semester.courses) {
      for (const item of course.items) {
        rows.push({ ...item, course: course.code || course.name });
      }
    }
    return rows.filter((r) => r.date).sort((a, b) => a.date.localeCompare(b.date));
  }, [semester]);

  const undated = useMemo(() => {
    if (!semester) return [];
    const rows = [];
    for (const course of semester.courses) {
      for (const item of course.items) {
        if (!item.date) rows.push({ ...item, course: course.code || course.name });
      }
    }
    return rows;
  }, [semester]);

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
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app">
      <header>
        <div className="mark" aria-hidden="true">SP</div>
        <div>
          <h1>Student Pal</h1>
          <p className="tag">Paste your course outlines once. Get your whole semester organized.</p>
        </div>
      </header>

      {!semester && (
        <section className="intake">
          <label htmlFor="outline">Your course outline</label>
          <textarea
            id="outline"
            value={outlineText}
            onChange={(e) => setOutlineText(e.target.value)}
            placeholder="Paste the text of a course outline here. One course or several. The grading table, due dates, and schedule are the parts that matter."
            rows={14}
          />
          <div className="intake-actions">
            <label className="file-btn">
              Add a .txt file
              <input type="file" accept=".txt,.md,text/plain" onChange={handleFile} hidden />
            </label>
            <button className="primary" onClick={organize} disabled={busy || !outlineText.trim()}>
              {busy ? "Organizing your semester..." : "Organize my semester"}
            </button>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
        </section>
      )}

      {semester && (
        <section className="results">
          <div className="results-bar">
            <h2>Your semester</h2>
            <button className="ghost" onClick={() => setSemester(null)}>
              Start over
            </button>
          </div>

          {semester.warnings?.length > 0 && (
            <div className="warnings">
              <strong>Worth double-checking:</strong>
              <ul>
                {semester.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {timeline.length > 0 && (
            <div className="panel">
              <h3>Everything, in order</h3>
              <ol className="timeline">
                {timeline.map((item, i) => (
                  <li key={i}>
                    <span className="tl-date">{fmtDate(item.date)}</span>
                    <span className={`chip chip-${item.type}`}>{TYPE_LABELS[item.type] || "Item"}</span>
                    <span className="tl-title">{item.title}</span>
                    <span className="tl-course">{item.course}</span>
                    {item.weight > 0 && <span className="tl-weight">{item.weight}%</span>}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {semester.courses.map((course, ci) => (
            <div className="panel" key={ci}>
              <h3>
                {course.code && <span className="course-code">{course.code}</span>}
                {course.name || "Course"}
                <span className="course-weight">{Math.round(courseWeight(course))}% of grade accounted for</span>
              </h3>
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
                        <td>{item.weight > 0 ? `${item.weight}%` : "-"}</td>
                        <td className="notes">{item.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {undated.length > 0 && (
            <div className="panel muted">
              <h3>No date given in the outline</h3>
              <ul className="undated">
                {undated.map((item, i) => (
                  <li key={i}>
                    <span className={`chip chip-${item.type}`}>{TYPE_LABELS[item.type] || "Item"}</span>
                    {item.title} <span className="tl-course">{item.course}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <footer>
        <p>Early build. Free while we learn from real students. Your outline is processed to organize it and is not stored.</p>
      </footer>
    </div>
  );
}
