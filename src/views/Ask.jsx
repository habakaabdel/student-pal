import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import { Mark } from "../components/Brand.jsx";
import { exchanges, fallbackAnswer, matchExchange, student } from "../data/semester.js";

/*
  The typed panel. Same written set as Talk, reached by keyboard instead of by
  holding a button. What you type is scored against the written questions and
  their keys, and the closest one answers. Below the threshold it says so
  rather than guessing, because a confident wrong answer reads worse than an
  honest miss.

  The history lives outside the component so that leaving for Today and coming
  back does not wipe the conversation. It is memory for as long as the page is
  open and nothing more: no storage, no request, nothing kept on reload.
*/

let history = [];
let openFollow = null;

const OPENING = {
  role: "pal",
  text: `Seven months of your work is in here, ${student.name.split(" ")[0]}. Ask about a course, a deadline, or something you half remember from last term.`,
  memory: {
    label: "Holding right now",
    text: "Two terms of grades, 14 self quizzes, 37 items this term, 10 changes caught, and every note you added in class.",
  },
  complete: true,
};

const MS_PER_CHAR = 12;

function Bubble({ turn }) {
  if (turn.role === "you") {
    return (
      <li className="bub bub-you">
        <p>{turn.text}</p>
      </li>
    );
  }

  const done = turn.complete;
  const shown = done ? turn.text : turn.text.slice(0, turn.reveal || 0);

  return (
    <li className="bub bub-pal">
      <span className="bub-mark" aria-hidden="true">
        <Mark size={22} />
      </span>
      <div className="bub-body">
        <p className={done ? "" : "is-reading"}>
          {shown}
          {!done && <span className="caret" aria-hidden="true" />}
        </p>
        {done && turn.memory && (
          <div className="recall">
            <span className="recall-tag">
              <Icon name="spark" size={14} />
              {turn.memory.label}
            </span>
            <p>{turn.memory.text}</p>
          </div>
        )}
        {done && turn.offer && <p className="offer">{turn.offer}</p>}
      </div>
    </li>
  );
}

export default function Ask({ go }) {
  const [turns, setTurns] = useState(() => (history.length ? history : [OPENING]));
  const [text, setText] = useState("");
  const [follow, setFollow] = useState(openFollow);
  const [busy, setBusy] = useState(false);

  const feedRef = useRef(null);
  const inputRef = useRef(null);
  const rafRef = useRef(0);
  const timerRef = useRef(0);

  // Whatever is on screen is the history, so a trip to Today and back returns
  // to the same conversation.
  useEffect(() => {
    history = turns;
  }, [turns]);
  useEffect(() => {
    openFollow = follow;
  }, [follow]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timerRef.current);
    },
    [],
  );

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = feedRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const render = useCallback(
    (question, answer, nextFollow) => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timerRef.current);

      const body = answer.paragraphs.join(" ");
      const pal = {
        role: "pal",
        text: body,
        memory: answer.memory,
        offer: answer.offer,
        chips: answer.chips,
        reveal: reduceMotion ? body.length : 0,
        complete: reduceMotion,
      };

      setFollow(null);
      setBusy(true);
      setTurns((prev) => [...prev, { role: "you", text: question }, pal]);

      const settle = () => {
        setBusy(false);
        setTurns((prev) => prev.map((t, i) => (i === prev.length - 1 ? { ...t, complete: true } : t)));
        setFollow(nextFollow || null);
      };

      if (reduceMotion) {
        timerRef.current = setTimeout(settle, 250);
        return;
      }

      const started = performance.now();
      const tick = (now) => {
        const shown = Math.min(body.length, Math.floor((now - started) / MS_PER_CHAR));
        setTurns((prev) => prev.map((t, i) => (i === prev.length - 1 ? { ...t, reveal: shown } : t)));
        if (shown < body.length) rafRef.current = requestAnimationFrame(tick);
        else settle();
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [reduceMotion],
  );

  function ask(question) {
    const found = matchExchange(question);
    if (found) {
      render(question, { paragraphs: found.a, memory: found.memory, offer: found.offer }, found.followUp);
    } else {
      render(question, { paragraphs: fallbackAnswer.a, chips: fallbackAnswer.chips }, null);
    }
  }

  function send(e) {
    e.preventDefault();
    const q = text.trim();
    if (!q || busy) return;
    setText("");
    ask(q);
  }

  /* A chip writes into the box rather than answering on its own, so the typing
     interaction stays the real one. */
  function insert(value) {
    setText(value);
    if (inputRef.current) inputRef.current.focus();
  }

  const last = turns[turns.length - 1];
  const fallbackChips = last && last.role === "pal" && last.complete ? last.chips : null;

  return (
    <div className="view view-ask">
      <header className="page-head tight">
        <p className="eyebrow">Ask</p>
        <h1>It answers from your semester, not from the internet.</h1>
        <p className="lede">
          Type anything. It reads what you wrote, finds the nearest thing it knows, and answers from two terms of
          your own work. If it does not know, it says so.
        </p>
      </header>

      <button type="button" className="talk-cta" onClick={() => go("talk")}>
        <span className="talk-cta-ic" aria-hidden="true">
          <Icon name="mic" size={20} />
        </span>
        <span>
          <b>Talk out loud instead</b>
          <small>Hold a button, hear the answer, and read it at the same time.</small>
        </span>
        <Icon name="next" size={18} />
      </button>

      <div className="talk">
        <ul className="feed" ref={feedRef} aria-live="polite" aria-label="Conversation">
          {turns.map((t, i) => (
            <Bubble key={i} turn={t} />
          ))}
        </ul>

        <div className="talk-controls">
          {follow && follow.chip && (
            <div className="followup">
              <span className="followup-lab">Carry on</span>
              <button type="button" className="chip-btn is-follow" onClick={() => insert(follow.chip)}>
                {follow.chip}
                <Icon name="next" size={15} />
              </button>
            </div>
          )}

          <ul className="chips" aria-label="Suggested questions">
            {(fallbackChips || exchanges.map((ex) => ex.q)).map((q) => (
              <li key={q}>
                <button type="button" className="chip-btn" onClick={() => insert(q)}>
                  {q}
                </button>
              </li>
            ))}
          </ul>

          <form className="ask-form" onSubmit={send}>
            <label className="sr-only" htmlFor="ask-input">
              Type a question
            </label>
            <input
              id="ask-input"
              ref={inputRef}
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask about a course, a deadline, or last term"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" className="send" disabled={!text.trim() || busy} aria-label="Send">
              <Icon name="send" size={19} />
            </button>
          </form>

          <p className="ptt-hint">
            A demonstration on sample data. The answers are written in advance and nothing leaves this page.
          </p>
        </div>
      </div>
    </div>
  );
}
