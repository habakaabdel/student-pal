import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import { Mark } from "../components/Brand.jsx";
import { exchanges, fallbackAnswer, matchExchange, student, suggestedPrompts } from "../data/semester.js";

/*
  Talk and Ask are one surface with two ways in. Both are scripted: holding the
  mic plays the next suggested question, and typing resolves to the nearest
  written exchange. Nothing is recorded, no permission is requested, and no
  request leaves the page. The mic is theatre and the page says so.
*/

const OPENING = {
  role: "pal",
  a: [
    `Seven months of your work is in here, ${student.name.split(" ")[0]}. Ask about a course, a deadline, or something you half remember from last term.`,
  ],
  memory: {
    label: "Holding right now",
    text: "Two terms of grades, 11 self quizzes, 32 items this term, nine changes caught, and every note you added in class.",
  },
};

function Bubble({ entry }) {
  if (entry.role === "you") {
    return (
      <li className="bub bub-you">
        <p>{entry.text}</p>
        {entry.spoken && (
          <span className="bub-tag">
            <Icon name="mic" size={13} />
            Spoken
          </span>
        )}
      </li>
    );
  }
  return (
    <li className="bub bub-pal">
      <span className="bub-mark" aria-hidden="true">
        <Mark size={22} />
      </span>
      <div className="bub-body">
        {entry.a.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {entry.memory && (
          <div className="recall">
            <span className="recall-tag">
              <Icon name="spark" size={14} />
              {entry.memory.label}
            </span>
            <p>{entry.memory.text}</p>
          </div>
        )}
        {entry.offer && <p className="offer">{entry.offer}</p>}
      </div>
    </li>
  );
}

export default function Ask() {
  const [entries, setEntries] = useState([OPENING]);
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [text, setText] = useState("");
  const [hint, setHint] = useState("Hold to talk");
  const feedRef = useRef(null);
  const promptIndex = useRef(0);
  const timer = useRef(null);
  // The hold state is kept in a ref as well as in state: press and release can
  // land in the same tick, and the release handler must not read a stale value.
  const holding = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Keep the newest turn in view. Skipped on first render so opening Ask does
  // not move the page underneath it.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = feedRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, thinking]);

  const answer = useCallback((question, spoken) => {
    const found = matchExchange(question);
    setEntries((prev) => [...prev, { role: "you", text: question, spoken }]);
    setThinking(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setThinking(false);
      setEntries((prev) => [...prev, { role: "pal", ...(found || fallbackAnswer) }]);
    }, 650);
  }, []);

  function send(e) {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText("");
    answer(q, false);
  }

  function startTalk() {
    if (thinking || holding.current) return;
    holding.current = true;
    setListening(true);
    setHint("Listening");
  }

  function endTalk(cancel) {
    if (!holding.current) return;
    holding.current = false;
    setListening(false);
    setHint("Hold to talk");
    if (cancel) return;
    const q = suggestedPrompts[promptIndex.current % suggestedPrompts.length];
    promptIndex.current += 1;
    answer(q, true);
  }

  function onKeyDown(e) {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      startTalk();
    }
  }

  function onKeyUp(e) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      endTalk(false);
    }
  }

  return (
    <div className="view view-ask">
      <header className="page-head tight">
        <p className="eyebrow">Talk and Ask</p>
        <h1>It answers from your semester, not from the internet.</h1>
        <p className="lede">
          Hold the mic and speak, or type. Every answer here reaches back into what you did last term as well as
          what you did this week.
        </p>
      </header>

      <div className="talk">
        <ul className="feed" ref={feedRef} aria-live="polite" aria-label="Conversation">
          {entries.map((entry, i) => (
            <Bubble key={i} entry={entry} />
          ))}
          {thinking && (
            <li className="bub bub-pal">
              <span className="bub-mark" aria-hidden="true">
                <Mark size={22} />
              </span>
              <div className="bub-body">
                <span className="typing" aria-label="Working on it">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </li>
          )}
        </ul>

        <div className="talk-controls">
          <ul className="chips" aria-label="Suggested questions">
            {exchanges.slice(0, 6).map((ex) => (
              <li key={ex.id}>
                <button type="button" className="chip-btn" onClick={() => answer(ex.q, false)} disabled={thinking}>
                  {ex.q}
                </button>
              </li>
            ))}
          </ul>

          <div className="talk-row">
            <button
              type="button"
              className={`ptt ${listening ? "is-live" : ""}`}
              aria-pressed={listening}
              aria-label="Hold to talk. Press and hold, or hold the spacebar."
              onPointerDown={startTalk}
              onPointerUp={() => endTalk(false)}
              onPointerLeave={() => endTalk(true)}
              onPointerCancel={() => endTalk(true)}
              onKeyDown={onKeyDown}
              onKeyUp={onKeyUp}
            >
              <span className="ptt-ring" aria-hidden="true" />
              <Icon name="mic" size={26} />
            </button>

            <form className="ask-form" onSubmit={send}>
              <label className="sr-only" htmlFor="ask-input">
                Type a question
              </label>
              <input
                id="ask-input"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask about a course, a deadline, or last term"
                autoComplete="off"
              />
              <button type="submit" className="send" disabled={!text.trim() || thinking} aria-label="Send">
                <Icon name="send" size={19} />
              </button>
            </form>
          </div>

          <p className="ptt-hint">
            <b>{hint}.</b> Hold the button, or hold the spacebar once it has focus. The mic is part of the
            demonstration: nothing is recorded and no permission is requested.
          </p>
        </div>
      </div>
    </div>
  );
}
