import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { SectionHead } from "../components/Bits.jsx";
import { events, student } from "../data/semester.js";

export default function Events() {
  const [saved, setSaved] = useState(() => new Set(["ev-shop-training"]));

  function toggle(id) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="view view-events">
      <header className="page-head tight">
        <p className="eyebrow">On campus</p>
        <h1>What is on at {student.university} this month.</h1>
        <p className="lede">
          Pulled from the university events page. Anything that touches your courses or your free evenings is
          called out.
        </p>
      </header>

      <SectionHead title="March" aside={`${saved.size} saved`} />
      <ul className="evs">
        {events.map((ev) => {
          const on = saved.has(ev.id);
          return (
            <li key={ev.id} className={`ev ${ev.tie ? "has-tie" : ""}`}>
              <span className="ev-kind">{ev.kind}</span>
              <h3>{ev.title}</h3>
              <p className="ev-when">
                <Icon name="clock" size={15} />
                {ev.when}
              </p>
              <p className="ev-where">
                <Icon name="pin" size={15} />
                {ev.where}
              </p>
              {ev.tie && (
                <p className="ev-tie">
                  <Icon name="spark" size={15} />
                  {ev.tie}
                </p>
              )}
              <button
                type="button"
                className={`btn btn-quiet ev-save ${on ? "is-on" : ""}`}
                aria-pressed={on}
                onClick={() => toggle(ev.id)}
              >
                <Icon name={on ? "saved" : "save"} size={16} />
                {on ? "Saved" : "Save"}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="src-note">
        Sample events for a university that does not exist. Saving is part of the demonstration and nothing
        leaves this page.
      </p>
    </div>
  );
}
