import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";

import Icon from "./components/Icon.jsx";
import { Wordmark } from "./components/Brand.jsx";
import { Footer } from "./components/Bits.jsx";
import Today from "./views/Today.jsx";
import Courses from "./views/Courses.jsx";
import Ask from "./views/Ask.jsx";
import Talk from "./views/Talk.jsx";
import Study from "./views/Study.jsx";
import Navigate from "./views/Navigate.jsx";
import Events from "./views/Events.jsx";
import { student, term } from "./data/semester.js";

const TABS = [
  { id: "today", label: "Today", icon: "today" },
  { id: "courses", label: "Courses", icon: "courses" },
  { id: "ask", label: "Ask", icon: "ask" },
  { id: "map", label: "Getting there", short: "Map", icon: "map" },
  { id: "events", label: "On campus", short: "Campus", icon: "events" },
];

/*
  Talk and Study are real surfaces with their own hash, so a link can point at
  either, but neither takes a slot in the five button navigation. Talk opens
  from the conversation button on Ask and from Today. Study opens from the
  Study now button on Today and from the offers inside a conversation.
*/
const VIEW_IDS = ["today", "courses", "ask", "talk", "study", "map", "events"];

/** The navigation button that stays lit while a satellite surface is open. */
const TAB_FOR_VIEW = { talk: "ask", study: "today" };

function viewFromHash() {
  const id = window.location.hash.replace("#", "");
  return VIEW_IDS.includes(id) ? id : "today";
}

export default function App() {
  // A hash picks the opening surface. Written back with replaceState so the
  // frame this app is embedded in never collects history entries.
  const [view, setView] = useState(viewFromHash);
  const [openCode, setOpenCode] = useState(null);

  const mainRef = useRef(null);

  useLayoutEffect(() => {
    const el = mainRef.current;
    if (el) el.scrollTop = 0;
  }, [view, openCode]);

  useEffect(() => {
    const url = `${window.location.pathname}${window.location.search}#${view}`;
    window.history.replaceState(null, "", url);
  }, [view]);

  useEffect(() => {
    const onHash = () => {
      setOpenCode(null);
      setView(viewFromHash());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((next) => {
    setOpenCode(null);
    setView(next);
  }, []);

  const openCourse = useCallback((code) => {
    setOpenCode(code);
    setView("courses");
  }, []);

  const litTab = TAB_FOR_VIEW[view] || view;

  return (
    <div className="app">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <Wordmark sub={`${term.label}, week ${term.week} of ${term.weeks}`} />
        <span className="who">
          <b>{student.name}</b>
          <small>
            {student.year} {student.program}, using Student Pal since {student.usingSince}
          </small>
        </span>
      </header>

      <div className="shell">
        <nav className="rail" aria-label="Sections">
          <ul>
            {TABS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={`rail-btn ${litTab === t.id ? "is-on" : ""}`}
                  aria-current={litTab === t.id ? "page" : undefined}
                  onClick={() => go(t.id)}
                >
                  <Icon name={t.icon} size={21} />
                  <span>{t.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="rail-foot">Sample data, for demonstration.</p>
        </nav>

        <main className="main" id="main" ref={mainRef} tabIndex={-1}>
          <div className="main-inner">
            {view === "today" && <Today go={go} openCourse={openCourse} />}
            {view === "courses" && <Courses openCode={openCode} openCourse={setOpenCode} />}
            {view === "ask" && <Ask go={go} />}
            {view === "talk" && <Talk go={go} />}
            {view === "study" && <Study go={go} />}
            {view === "map" && <Navigate />}
            {view === "events" && <Events />}
            <Footer />
          </div>
        </main>
      </div>

      <nav className="dock" aria-label="Sections">
        <ul>
          {TABS.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                className={`dock-btn ${litTab === t.id ? "is-on" : ""}`}
                aria-current={litTab === t.id ? "page" : undefined}
                onClick={() => go(t.id)}
              >
                <Icon name={t.icon} size={21} />
                <span>{t.short || t.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
