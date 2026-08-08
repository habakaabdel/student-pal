import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";

import Icon from "./components/Icon.jsx";
import { Wordmark } from "./components/Brand.jsx";
import { Footer } from "./components/Bits.jsx";
import Today from "./views/Today.jsx";
import Courses from "./views/Courses.jsx";
import Ask from "./views/Ask.jsx";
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

const VIEW_IDS = ["today", "courses", "ask", "map", "events"];

function viewFromHash() {
  const id = window.location.hash.replace("#", "");
  return VIEW_IDS.includes(id) ? id : "today";
}

export default function App() {
  // A hash picks the opening surface, so a link can point straight at Ask.
  // Written back with replaceState so the frame this app is embedded in never
  // collects history entries.
  const [view, setView] = useState(viewFromHash);
  const [openCode, setOpenCode] = useState(null);

  // ?theme=light|dark pins the theme, which is what the students page on
  // alignmentandintegration.com passes when it embeds this app in a frame.
  // Null keeps following the operating system.
  const [dark, setDark] = useState(() => {
    const t = new URLSearchParams(window.location.search).get("theme");
    return t === "light" ? false : t === "dark" ? true : null;
  });

  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  const mainRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (dark === null) {
      document.documentElement.removeAttribute("data-theme");
      return;
    }
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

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

  function toggleTheme() {
    setDark((prev) => (prev === null ? !systemDark : !prev));
  }

  function go(next) {
    setOpenCode(null);
    setView(next);
  }

  function openCourse(code) {
    setOpenCode(code);
    setView("courses");
  }

  const isDarkNow = dark === null ? systemDark : dark;

  return (
    <div className="app">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <Wordmark sub={`${term.label}, week ${term.week} of ${term.weeks}`} />
        <div className="topbar-right">
          <span className="who">
            <b>{student.name}</b>
            <small>
              {student.year}, using Student Pal since {student.usingSince}
            </small>
          </span>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Icon name={isDarkNow ? "sun" : "moon"} size={19} />
          </button>
        </div>
      </header>

      <div className="shell">
        <nav className="rail" aria-label="Sections">
          <ul>
            {TABS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={`rail-btn ${view === t.id ? "is-on" : ""}`}
                  aria-current={view === t.id ? "page" : undefined}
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
            {view === "ask" && <Ask />}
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
                className={`dock-btn ${view === t.id ? "is-on" : ""}`}
                aria-current={view === t.id ? "page" : undefined}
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
