/* Small pieces shared by more than one surface. */

import Icon from "./Icon.jsx";
import { TYPE_LABELS, longDate, relativeDate, shortDate, urgency } from "../data/semester.js";

/** The two letter course badge, tinted by that course's hue. */
export function CourseDot({ course, size = 30 }) {
  return (
    <span
      className="cdot"
      style={{ "--hue": course.hue, width: size, height: size, fontSize: size <= 26 ? "12px" : "13px" }}
      aria-hidden="true"
    >
      {course.short}
    </span>
  );
}

export function Chip({ children, tone = "" }) {
  return <span className={`chip ${tone ? `chip-${tone}` : ""}`}>{children}</span>;
}

export function SectionHead({ title, aside, id }) {
  return (
    <div className="sec-head">
      <h2 id={id}>{title}</h2>
      {aside && <span className="sec-aside">{aside}</span>}
    </div>
  );
}

/** One deadline. Used on Today and inside a course. */
export function ItemRow({ item, course, showCourse = true, onOpenCourse }) {
  const state = urgency(item.date);
  const label = TYPE_LABELS[item.type] || "Item";
  return (
    <li className={`item item-${item.done ? "done" : state}`}>
      <span className="item-when">
        <b>{shortDate(item.date)}</b>
        <small>{item.done ? "Handed in" : relativeDate(item.date)}</small>
      </span>
      <span className="item-main">
        <span className="item-title">{item.title}</span>
        <span className="item-meta">
          {showCourse && (
            <>
              {onOpenCourse ? (
                <button type="button" className="linkish" onClick={() => onOpenCourse(course.code)}>
                  {course.code}
                </button>
              ) : (
                <span>{course.code}</span>
              )}
              <span className="dotsep" aria-hidden="true">
                ·
              </span>
            </>
          )}
          <span>{label}</span>
          <span className="dotsep" aria-hidden="true">
            ·
          </span>
          <span>{item.weight}% of the grade</span>
        </span>
        {item.note && <span className="item-note">{item.note}</span>}
      </span>
      <span className="item-right">
        {item.done ? (
          <span className="mark-pill" title="Returned grade">
            {item.mark}%
          </span>
        ) : (
          <span className={`state-pill state-${state}`}>
            {state === "now" ? "Due now" : state === "soon" ? "This week" : "Ahead"}
          </span>
        )}
      </span>
    </li>
  );
}

/** A dated change the app caught during the term. */
export function ChangeRow({ change, showCourse = true }) {
  return (
    <li className="chg">
      <span className="chg-ic" aria-hidden="true">
        <Icon name="change" size={16} />
      </span>
      <span className="chg-body">
        <span className="chg-what">{change.what}</span>
        <span className="chg-meta">
          {showCourse && (
            <>
              <b>{change.course.code}</b>
              <span className="dotsep" aria-hidden="true">
                ·
              </span>
            </>
          )}
          <span>{longDate(change.on)}</span>
          {change.why && (
            <>
              <span className="dotsep" aria-hidden="true">
                ·
              </span>
              <span>{change.why}</span>
            </>
          )}
        </span>
      </span>
    </li>
  );
}

/** Something said in class that is in no outline. Marked so it reads as such. */
export function ClassNote({ note, showCourse = true }) {
  return (
    <li className="cnote">
      <span className="cnote-tag">
        <Icon name="note" size={14} />
        Said in class
      </span>
      <p>{note.text}</p>
      <span className="cnote-meta">
        {showCourse && (
          <>
            <b>{note.course.code}</b>
            <span className="dotsep" aria-hidden="true">
              ·
            </span>
          </>
        )}
        Added {longDate(note.on)}
      </span>
    </li>
  );
}

/** A horizontal bar. value and max are numbers in the same unit. */
export function Meter({ value, max, tone = "mark", label }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="meter" role="img" aria-label={label}>
      <span className={`meter-fill meter-${tone}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <p className="foot-brand">Student Pal, by Alignment Integration.</p>
      <p className="foot-note">
        A demonstration built on sample data. The student, the courses and the university are invented.
      </p>
    </footer>
  );
}
