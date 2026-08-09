import Icon from "../components/Icon.jsx";
import { ChangeRow, ClassNote, CourseDot, ItemRow, Meter, SectionHead } from "../components/Bits.jsx";
import { courses, courseByCode, lastTerm, term } from "../data/semester.js";

function CourseCard({ course, onOpen }) {
  const left = course.items.filter((i) => !i.done).length;
  return (
    <li className="ccard" style={{ "--hue": course.hue }}>
      <button type="button" onClick={() => onOpen(course.code)}>
        <span className="ccard-top">
          <CourseDot course={course} size={34} />
          <span className="ccard-id">
            <b>{course.code}</b>
            <small>{course.name}</small>
          </span>
          <span className="ccard-mark">{course.standing.mark}%</span>
        </span>
        <Meter value={course.standing.of} max={100} label={`${course.standing.of} percent of the grade returned`} />
        <span className="ccard-foot">
          <span>{course.standing.label}</span>
          <span>{left} items left</span>
        </span>
      </button>
    </li>
  );
}

function CourseDetail({ course, back }) {
  const last = course.buildsOn ? lastTerm.courses.find((c) => c.code === course.buildsOn.code) : null;
  const done = course.items.filter((i) => i.done);
  const left = course.items.filter((i) => !i.done);

  return (
    <div className="view view-course" style={{ "--hue": course.hue }}>
      <button type="button" className="btn btn-quiet back" onClick={back}>
        <Icon name="back" size={18} />
        All courses
      </button>

      <header className="page-head course-head">
        <CourseDot course={course} size={44} />
        <p className="eyebrow">{course.code}</p>
        <h1>{course.name}</h1>
        <p className="lede">
          {course.instructor}. {course.meets} Room {course.room}.
        </p>
      </header>

      {course.buildsOn && last && (
        <section className="card card-link" aria-label="What this course follows">
          <p className="link-line">
            <Icon name="back" size={16} />
            {course.buildsOn.line}
          </p>
          <ul className="link-facts">
            <li>
              <b>{last.grade}</b>
              <span>Final grade in {last.code}</span>
            </li>
            <li>
              <b>{last.quizzes.length}</b>
              <span>Self quizzes kept from that course</span>
            </li>
            <li>
              <b>{Math.min(...last.quizzes.map((q) => q.score))}%</b>
              <span>Lowest of them, {last.quizzes.reduce((a, b) => (a.score <= b.score ? a : b)).topic}</span>
            </li>
          </ul>
          <p className="link-note">{last.struggled[0]}</p>
        </section>
      )}

      {course.team && (
        <section className="card card-team" aria-labelledby="h-team">
          <SectionHead id="h-team" title={course.team.name} aside="Team project" />
          <ul className="team">
            {course.team.members.map((m, i) => (
              <li key={i} className={m.name === "You" ? "is-you" : ""}>
                <b>{m.name}</b>
                <span>{m.role}</span>
              </li>
            ))}
          </ul>
          <p className="under">{course.team.note}</p>
        </section>
      )}

      <div className="two-up">
        <section className="card" aria-labelledby="h-stand">
          <SectionHead id="h-stand" title="Standing so far" />
          <p className="big-mark">
            {course.standing.mark}
            <small>%</small>
          </p>
          <p className="under">{course.standing.label}</p>
          <Meter value={course.standing.of} max={100} label={`${course.standing.of} percent returned`} />
          <p className="under">
            {course.standing.of}% of the grade has come back. {100 - course.standing.of}% is still to come.
          </p>
        </section>

        <section className="card" aria-labelledby="h-weight">
          <SectionHead id="h-weight" title="Weight coverage" />
          <ul className="wcov">
            {course.items.map((it, i) => (
              <li key={i} className={it.done ? "is-done" : ""} style={{ "--w": it.weight }}>
                <span className="wcov-bar" />
                <span className="wcov-label">
                  {it.title}
                  <b>{it.weight}%</b>
                </span>
              </li>
            ))}
          </ul>
          <p className="under">
            Adds to {course.weightCovered}%. Every graded item in the outline is accounted for.
          </p>
        </section>
      </div>

      <section aria-labelledby="h-left">
        <SectionHead id="h-left" title="Still to come" aside={`${left.length} items`} />
        <ul className="item-list">
          {left.map((it, i) => (
            <ItemRow key={i} item={it} course={course} showCourse={false} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-changes">
        <SectionHead id="h-changes" title="What moved" aside="Dated as it happened" />
        <ul className="chg-list">
          {course.changes.map((c, i) => (
            <ChangeRow key={i} change={{ ...c, course }} showCourse={false} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-notes">
        <SectionHead id="h-notes" title="Said in class" aside="Not in the outline, added by you" />
        <ul className="cnote-list">
          {course.classNotes.map((n, i) => (
            <ClassNote key={i} note={{ ...n, course }} showCourse={false} />
          ))}
        </ul>
      </section>

      <div className="two-up">
        <section className="card" aria-labelledby="h-mat">
          <SectionHead id="h-mat" title="Materials" />
          <ul className="mat">
            {course.materials.map((m, i) => (
              <li key={i}>
                <Icon name="note" size={16} />
                <span>
                  <b>{m.label}</b>
                  <small>{m.detail}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="h-done">
          <SectionHead id="h-done" title="Handed in" aside={`${done.length} items`} />
          <ul className="done-list">
            {done.map((it, i) => (
              <li key={i}>
                <Icon name="check" size={16} />
                <span className="dl-title">{it.title}</span>
                <span className="dl-mark">{it.mark}%</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default function Courses({ openCode, openCourse }) {
  const course = openCode ? courseByCode(openCode) : null;
  if (course) return <CourseDetail course={course} back={() => openCourse(null)} />;

  return (
    <div className="view">
      <header className="page-head">
        <p className="eyebrow">{term.short}</p>
        <h1>Five courses, and the term behind them.</h1>
        <p className="lede">
          Each course carries its own deadlines, its changes, and everything you wrote down in class. Open one to
          see where the grade actually sits, and what it is built on from last term.
        </p>
      </header>

      <ul className="ccards">
        {courses.map((c) => (
          <CourseCard key={c.code} course={c} onOpen={openCourse} />
        ))}
      </ul>

      <section className="card" aria-labelledby="h-last">
        <SectionHead id="h-last" title={`${lastTerm.label}, finished`} aside={lastTerm.gpaLabel} />
        <p className="under">
          Kept in full: every grade, every self quiz, and the topics that took more than one attempt. This is what
          the answers in Ask are built on.
        </p>
        <ul className="last-list">
          {lastTerm.courses.map((c) => (
            <li key={c.code}>
              <span className="ll-head">
                <b>{c.code}</b>
                <span className="ll-name">{c.name}</span>
                <span className="ll-grade">{c.grade}</span>
              </span>
              <ul className="quizzes">
                {c.quizzes.map((q, i) => (
                  <li key={i} className={q.score < 70 ? "is-low" : ""}>
                    <span>{q.topic}</span>
                    <b>{q.score}%</b>
                    <small>
                      {q.month}, {q.tries === 1 ? "one try" : `${q.tries} tries`}
                    </small>
                  </li>
                ))}
              </ul>
              <p className="ll-note">{c.struggled[0]}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
