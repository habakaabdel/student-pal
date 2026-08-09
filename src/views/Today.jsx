import Icon from "../components/Icon.jsx";
import { ChangeRow, ClassNote, CourseDot, ItemRow, Meter, SectionHead } from "../components/Bits.jsx";
import {
  TODAY,
  courseByCode,
  courses,
  longDate,
  progress,
  recentChanges,
  recentClassNotes,
  student,
  studySession,
  term,
  todaySchedule,
  upcoming,
  walkRoute,
  weeksDone,
} from "../data/semester.js";

function WeekBar() {
  const weeks = Array.from({ length: term.weeks }, (_, i) => i + 1);
  return (
    <div className="weekbar" role="img" aria-label={`Week ${term.week} of ${term.weeks} in the winter term`}>
      {weeks.map((w) => {
        const done = weeksDone.find((d) => d.week === w);
        return (
          <span
            key={w}
            className={`wk ${w < term.week ? "is-done" : ""} ${w === term.week ? "is-now" : ""}`}
            title={
              done
                ? `Week ${w}, ${done.dates}. ${done.items} items checked off.`
                : `Week ${w}${w === term.week ? ", this week" : ""}`
            }
          />
        );
      })}
    </div>
  );
}

/* The one prominent action on this surface. It states what it picked and why
   before you press it, because the reasoning is the product. */
function StudyNow({ go }) {
  return (
    <section className="studynow" aria-labelledby="h-studynow">
      <div className="studynow-body">
        <p className="eyebrow">Study now</p>
        <h2 id="h-studynow">
          {studySession.headline} <span>{studySession.topic}.</span>
        </h2>
        <ul className="because">
          {studySession.because.map((line, i) => (
            <li key={i}>
              <Icon name="spark" size={15} />
              {line}
            </li>
          ))}
        </ul>
      </div>
      <div className="studynow-act">
        <button type="button" className="btn btn-go btn-big" onClick={() => go("study")}>
          Start the session
          <Icon name="next" size={19} />
        </button>
        <p className="studynow-meta">About {studySession.minutes} minutes, three parts, five questions.</p>
      </div>
    </section>
  );
}

export default function Today({ go, openCourse }) {
  const next = upcoming(5);
  const changes = recentChanges(3);
  const notes = recentClassNotes(2);

  return (
    <div className="view view-today">
      <header className="page-head">
        <p className="eyebrow">{longDate(TODAY)}</p>
        <h1>
          Week {term.week} of {term.weeks}, and two things land tomorrow.
        </h1>
        <p className="lede">
          {student.name.split(" ")[0]}, you have been running this term for eight weeks. Here is what moved, what
          is close, and where you have to be today.
        </p>
        <WeekBar />
        <p className="weekbar-key">
          Weeks 1 to 7 closed out, {weeksDone.reduce((n, w) => n + w.items, 0)} items checked off. Reading week
          was {term.readingWeek}, and the term ends {longDate(term.ends).replace("Friday ", "")}.
        </p>
      </header>

      <StudyNow go={go} />

      <section className="card card-flag" aria-labelledby="h-changed">
        <SectionHead
          id="h-changed"
          title="Changed since you last looked"
          aside="Caught for you, not buried in a course page"
        />
        <ul className="chg-list">
          {changes.map((c, i) => (
            <ChangeRow key={i} change={c} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-due">
        <SectionHead id="h-due" title="Due next" aside={`${upcoming().length} items left this term`} />
        <ul className="item-list">
          {next.map((item, i) => (
            <ItemRow key={i} item={item} course={item.course} onOpenCourse={openCourse} />
          ))}
        </ul>
      </section>

      <div className="two-up">
        <section className="card" aria-labelledby="h-day">
          <SectionHead id="h-day" title="Today" />
          <ul className="sched">
            {todaySchedule.map((s, i) => {
              const course = courseByCode(s.code);
              return (
                <li key={i}>
                  <span className="sched-time">
                    {s.start}
                    <small>to {s.end}</small>
                  </span>
                  {course && <CourseDot course={course} size={26} />}
                  <span className="sched-main">
                    <b>{s.code}</b>
                    <small>
                      {s.what}, {s.room}
                      {s.moved && <em> new room this week</em>}
                    </small>
                  </span>
                </li>
              );
            })}
          </ul>
          <button type="button" className="btn btn-quiet full" onClick={() => go("map")}>
            <Icon name="walk" size={18} />
            {walkRoute.walk.minutes} minute walk between your first two classes, leave by {walkRoute.walk.leaveBy}
          </button>
        </section>

        <section className="card" aria-labelledby="h-standing">
          <SectionHead id="h-standing" title="Where you stand" />
          <div className="stat-grid">
            <div className="stat">
              <b>
                {progress.itemsDone}
                <small>of {progress.itemsTotal}</small>
              </b>
              <span>Items handed in</span>
              <Meter
                value={progress.itemsDone}
                max={progress.itemsTotal}
                label={`${progress.itemsDone} of ${progress.itemsTotal} items handed in`}
              />
            </div>
            <div className="stat">
              <b>
                {progress.averageThisTerm}
                <small>%</small>
              </b>
              <span>
                Average on returned work, up {progress.averageThisTerm - progress.averageLastTerm} from last term
              </span>
              <Meter
                value={progress.averageThisTerm}
                max={100}
                tone="good"
                label={`Average ${progress.averageThisTerm} percent`}
              />
            </div>
          </div>
          <ul className="course-mini">
            {courses.map((c) => (
              <li key={c.code}>
                <button type="button" onClick={() => openCourse(c.code)}>
                  <CourseDot course={c} size={26} />
                  <span className="cm-code">{c.code}</span>
                  <span className="cm-mark">{c.standing.mark}%</span>
                  <Icon name="next" size={16} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="h-class">
        <SectionHead id="h-class" title="Said in class" aside="Information that is in no outline" />
        <ul className="cnote-list">
          {notes.map((n, i) => (
            <ClassNote key={i} note={n} />
          ))}
        </ul>
      </section>

      <div className="nudges">
        <button type="button" className="ask-nudge" onClick={() => go("talk")}>
          <span className="ask-nudge-ic" aria-hidden="true">
            <Icon name="mic" size={18} />
          </span>
          <span>
            <b>Talk to it out loud</b>
            <small>Hold the button and ask. Try "am I ready for the Mechanics midterm".</small>
          </span>
          <Icon name="next" size={18} />
        </button>

        <button type="button" className="ask-nudge" onClick={() => go("ask")}>
          <span className="ask-nudge-ic" aria-hidden="true">
            <Icon name="ask" size={18} />
          </span>
          <span>
            <b>Or type a question</b>
            <small>Seven months of your work is in here, including last term.</small>
          </span>
          <Icon name="next" size={18} />
        </button>
      </div>
    </div>
  );
}
