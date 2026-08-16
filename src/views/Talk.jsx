import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import { Mark } from "../components/Brand.jsx";
import { exchanges, student } from "../data/semester.js";

/*
  The voice panel.

  Hold the button, or hold the spacebar, and on release a written exchange
  plays: the question lands as a transcript line, and the answer is spoken by
  the browser's own speech synthesis while the same words appear on screen in
  step with it. Every exchange carries one follow up, so it runs as a
  conversation rather than a soundboard.

  The microphone is theatre. Nothing is recorded, getUserMedia is never called,
  and no permission is ever requested. Speech synthesis is a browser API and
  needs no network, so the panel makes no request of any kind. If the browser
  reports no installed voices, the same words appear on the same schedule with
  a small note saying so.
*/

/* Roughly the pace a default voice reads at, in milliseconds per character.
   About 165 words a minute, which is where most default voices sit at rate 1.
   Only used to drive the reveal: real boundary events override it whenever the
   browser sends them. */
const MS_PER_CHAR_SPOKEN = 62;

/* With no voice to keep up with there is nothing to pace against, so the
   text-only fallback runs at reading speed instead. Matching speech speed
   with the sound switched off would leave someone watching a paragraph
   assemble itself for half a minute. */
const MS_PER_CHAR_SILENT = 12;

const ABBR = new Set(["dr", "prof", "mr", "mrs", "ms", "st", "vs", "etc", "fig", "no"]);

/*
  Split into speakable chunks. Long utterances get truncated by some browsers,
  so each sentence is queued separately. The pieces concatenate back to exactly
  the input, which is what lets a boundary event inside chunk n map onto an
  index in the whole answer.
*/
function sentences(text) {
  const out = [];
  const toks = text.split(/([.!?]+\s+)/);
  let buf = "";
  for (let i = 0; i < toks.length; i += 1) {
    buf += toks[i];
    if (i % 2 === 0) continue;
    const prev = (toks[i - 1] || "").trim();
    const lastWord = prev.split(/\s+/).pop().toLowerCase();
    if (ABBR.has(lastWord)) continue;
    out.push(buf);
    buf = "";
  }
  if (buf) out.push(buf);
  return out.filter(Boolean);
}

function Transcript({ turn, reveal }) {
  if (turn.role === "you") {
    return (
      <li className="bub bub-you">
        <p>{turn.text}</p>
        <span className="bub-tag">
          <Icon name="mic" size={13} />
          Spoken
        </span>
      </li>
    );
  }

  const shown = reveal === null ? turn.text : turn.text.slice(0, reveal);
  const done = reveal === null || reveal >= turn.text.length;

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

export default function Talk({ go }) {
  const [turns, setTurns] = useState([]);
  const [reveal, setReveal] = useState(null); // chars shown of the newest answer
  const [speaking, setSpeaking] = useState(false);
  const [holding, setHolding] = useState(false);
  const [voices, setVoices] = useState(null); // null while unknown
  const [openFollowUp, setOpenFollowUp] = useState(null);

  const feedRef = useRef(null);
  const holdRef = useRef(false);
  const walkRef = useRef(0);
  const rafRef = useRef(0);
  const timersRef = useRef([]);
  const played = useRef(new Set());

  const reduceMotion = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

  /* An utterance with no voice set plays the platform's first default, which
     is usually the old robotic one. Every platform ships something better
     behind getVoices(): Edge marks its neural voices "Natural", macOS and iOS
     mark theirs "Premium"/"Enhanced", and Chrome's Google network voices beat
     its local default. Scored once the list is non-empty. */
  const voiceScore = (v) => {
    if (/natural/i.test(v.name)) return 5;
    if (/premium|enhanced/i.test(v.name)) return 4;
    if (/^google/i.test(v.name)) return 3;
    if (/samantha/i.test(v.name)) return 2;
    return v.default ? 1 : 0;
  };
  const bestVoice = () => {
    const list = window.speechSynthesis.getVoices();
    if (!list.length) return null;
    const english = list.filter((v) => v.lang?.toLowerCase().startsWith("en"));
    const pool = english.length ? english : list;
    return pool.reduce((best, v) => (voiceScore(v) > voiceScore(best) ? v : best));
  };

  /* Voices arrive asynchronously in some browsers. Ask once, listen for the
     change event, and give up after a moment so the note is only shown when
     there really is nothing to speak with. */
  useEffect(() => {
    if (!canSpeak) {
      setVoices(false);
      return undefined;
    }
    let settled = false;
    const read = () => {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length) {
        settled = true;
        setVoices(true);
      }
    };
    read();
    window.speechSynthesis.addEventListener("voiceschanged", read);
    const t = setTimeout(() => {
      if (!settled) setVoices(window.speechSynthesis.getVoices().length > 0);
    }, 1200);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", read);
      clearTimeout(t);
    };
  }, [canSpeak]);

  const clearAll = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    // Only cancel when there is something to cancel. Calling cancel and then
    // speak in the same tick with an empty queue leaves Safari's queue stuck
    // and the next utterance never starts.
    if (canSpeak && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
  }, [canSpeak]);

  useEffect(() => clearAll, [clearAll]);

  // Keep the newest line in view without moving the page on first paint.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = feedRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, reveal]);

  /* Reveal the answer in step with the speech. The clock drives it, and a real
     boundary event snaps it back onto the words actually being read. */
  const play = useCallback(
    (question, answer) => {
      clearAll();
      const text = answer.paragraphs.join(" ");

      setTurns((prev) => [
        ...prev,
        { role: "you", text: question },
        { role: "pal", text, memory: answer.memory, offer: answer.offer },
      ]);
      setOpenFollowUp(null);

      if (reduceMotion) {
        setReveal(null);
      } else {
        setReveal(0);
      }

      const finish = () => {
        cancelAnimationFrame(rafRef.current);
        setReveal(null);
        setSpeaking(false);
        setOpenFollowUp(answer.followUp || null);
      };

      const willSpeak = canSpeak && voices !== false;
      const pace = willSpeak ? MS_PER_CHAR_SPOKEN : MS_PER_CHAR_SILENT;

      // The clock. Runs whether or not anything is spoken, so the words appear
      // either way.
      let base = 0; // characters confirmed spoken by a boundary event
      let baseAt = performance.now();
      const total = text.length;

      if (!reduceMotion) {
        const tick = (now) => {
          const shown = Math.min(total, base + Math.floor((now - baseAt) / pace));
          setReveal(shown);
          if (shown < total) rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      }

      if (!willSpeak) {
        // Text only. Close the turn when the reveal would have finished.
        timersRef.current.push(setTimeout(finish, reduceMotion ? 0 : total * pace + 200));
        return;
      }

      const chunks = sentences(text);
      const offsets = [];
      let run = 0;
      for (const c of chunks) {
        offsets.push(run);
        run += c.length;
      }

      setSpeaking(true);
      const voice = bestVoice();
      chunks.forEach((chunk, i) => {
        const u = new SpeechSynthesisUtterance(chunk);
        u.rate = 1;
        u.pitch = 1;
        u.lang = "en-CA";
        if (voice) {
          u.voice = voice;
          u.lang = voice.lang;
        }
        u.onboundary = (e) => {
          if (typeof e.charIndex !== "number") return;
          base = offsets[i] + e.charIndex;
          baseAt = performance.now();
        };
        if (i === chunks.length - 1) {
          u.onend = finish;
          u.onerror = finish;
        }
        window.speechSynthesis.speak(u);
      });

      // A browser that accepts the utterance but never fires onend would leave
      // the turn open, so the clock closes it as a backstop.
      timersRef.current.push(setTimeout(finish, total * MS_PER_CHAR_SPOKEN + 8000));
    },
    [canSpeak, clearAll, reduceMotion, voices],
  );

  function playExchange(ex) {
    played.current.add(ex.id);
    play(ex.q, { paragraphs: ex.a, memory: ex.memory, offer: ex.offer, followUp: { ...ex.followUp, from: ex.id } });
  }

  function playFollowUp(fu) {
    play(fu.chip, { paragraphs: fu.a, memory: fu.memory });
  }

  /** The next exchange nobody has heard yet, walking the set in order. */
  function nextExchange() {
    for (let i = 0; i < exchanges.length; i += 1) {
      const ex = exchanges[(walkRef.current + i) % exchanges.length];
      if (!played.current.has(ex.id)) {
        walkRef.current = (exchanges.indexOf(ex) + 1) % exchanges.length;
        return ex;
      }
    }
    const ex = exchanges[walkRef.current % exchanges.length];
    walkRef.current = (walkRef.current + 1) % exchanges.length;
    return ex;
  }

  function startHold() {
    if (speaking || holdRef.current) return;
    holdRef.current = true;
    setHolding(true);
  }

  function endHold(cancel) {
    if (!holdRef.current) return;
    holdRef.current = false;
    setHolding(false);
    if (cancel) return;
    playExchange(nextExchange());
  }

  function onKeyDown(e) {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      startHold();
    }
  }

  function onKeyUp(e) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      endHold(false);
    }
  }

  function stop() {
    clearAll();
    setReveal(null);
    setSpeaking(false);
  }

  const lastIndex = turns.length - 1;
  const silent = voices === false;

  return (
    <div className="view view-talk">
      <div className="talk-top">
        <button type="button" className="btn btn-quiet back" onClick={() => go("ask")}>
          <Icon name="back" size={18} />
          Type instead
        </button>
      </div>

      <header className="page-head tight">
        <p className="eyebrow">Talk</p>
        <h1>Hold the button and it answers out loud.</h1>
        <p className="lede">
          Every answer reaches back into what you did last term as well as what you did this week. The words are
          spoken and printed at the same time, so you never have to rely on hearing them.
        </p>
      </header>

      <div className="talk">
        <ul className="feed voice-feed" ref={feedRef} aria-live="polite" aria-label="Conversation">
          {turns.length === 0 && (
            <li className="bub bub-pal">
              <span className="bub-mark" aria-hidden="true">
                <Mark size={22} />
              </span>
              <div className="bub-body">
                <p>
                  Seven months of your work is in here, {student.name.split(" ")[0]}. Hold the button and ask, or
                  pick one below.
                </p>
              </div>
            </li>
          )}
          {turns.map((t, i) => (
            <Transcript key={i} turn={t} reveal={i === lastIndex && t.role === "pal" ? reveal : null} />
          ))}
        </ul>

        <div className="talk-controls">
          {openFollowUp && openFollowUp.chip && (
            <div className="followup">
              <span className="followup-lab">Carry on</span>
              <button type="button" className="chip-btn is-follow" onClick={() => playFollowUp(openFollowUp)}>
                {openFollowUp.chip}
                <Icon name="next" size={15} />
              </button>
            </div>
          )}

          <ul className="chips" aria-label="Suggested questions">
            {exchanges.map((ex) => (
              <li key={ex.id}>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => playExchange(ex)}
                  disabled={speaking}
                >
                  {ex.q}
                </button>
              </li>
            ))}
          </ul>

          <div className="talk-row">
            <button
              type="button"
              className={`ptt ${holding ? "is-live" : ""}`}
              aria-pressed={holding}
              aria-label="Hold to talk. Press and hold this button, or hold the spacebar once it has focus."
              disabled={speaking}
              onPointerDown={startHold}
              onPointerUp={() => endHold(false)}
              onPointerLeave={() => endHold(true)}
              onPointerCancel={() => endHold(true)}
              onKeyDown={onKeyDown}
              onKeyUp={onKeyUp}
            >
              <span className="ptt-ring" aria-hidden="true" />
              <Icon name="mic" size={26} />
            </button>

            <div className="talk-state">
              <b>{holding ? "Listening" : speaking ? "Speaking" : "Hold to talk"}</b>
              <small>
                {holding
                  ? "Let go and it answers."
                  : speaking
                    ? "The words appear as they are said."
                    : "Hold the button, or hold the spacebar once it has focus."}
              </small>
            </div>

            {speaking && (
              <button type="button" className="btn btn-stop" onClick={stop}>
                <Icon name="stop" size={17} />
                Stop
              </button>
            )}
          </div>

          <p className="ptt-hint">
            The microphone is part of the demonstration. Nothing is recorded, no permission is requested, and
            nothing leaves this page.
            {silent && " This browser reports no installed voices, so the answers are printed rather than spoken."}
          </p>
        </div>
      </div>
    </div>
  );
}
