import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { SectionHead } from "../components/Bits.jsx";
import { studySession } from "../data/semester.js";

/*
  The guided session. Three beats, all of them clicked through: a recap, a
  worked example that appears one step at a time, then five questions with
  feedback on every option. The content is in the data module, and the numbers
  in it are checked by hand.
*/

const BEATS = [
  { id: "recap", label: "Recap" },
  { id: "worked", label: "Worked example" },
  { id: "quiz", label: "Questions" },
  { id: "end", label: "Done" },
];

/*
  The beam, drawn to scale. 6 m span across 360 units, so 60 units per metre,
  and the 12 kN load sits at 2 m, which is 120 units in from the left support.
  The shear trace is 4 units per kN and the moment trace 4 units per kN m,
  which puts the plus 8 kN step and the 16 kN m peak at the same height and
  makes the two diagrams easy to read against each other.
*/
function BeamFigure({ reveal }) {
  const showShear = reveal >= 3;
  const showMoment = reveal >= 4;

  return (
    <figure className="beamfig">
      <svg
        viewBox="0 0 490 384"
        className="beamsvg"
        role="img"
        aria-label={
          "A 6 metre simply supported beam carrying a 12 kilonewton point load 2 metres from the left support. " +
          "Reactions are 8 kilonewtons up on the left and 4 kilonewtons up on the right. " +
          (showShear
            ? "The shear diagram runs at plus 8 kilonewtons for the first 2 metres, then steps down to minus 4 for the remaining 4 metres. "
            : "") +
          (showMoment
            ? "The bending moment diagram rises in a straight line to 16 kilonewton metres under the load, then falls back to zero at the right support."
            : "")
        }
      >
        {/* ---- the beam ---- */}
        <g className="bf-beam">
          <rect x="60" y="52" width="360" height="10" rx="2" />
          {/* pin at A */}
          <path d="M60 62 L46 84 H74 Z" />
          <path d="M42 86 H78" className="bf-ground" />
          {/* roller at B */}
          <circle cx="420" cy="72" r="10" className="bf-roller" />
          <path d="M402 86 H438" className="bf-ground" />
        </g>

        {/* ---- the load ---- */}
        <g className="bf-load">
          <path d="M180 12 V44" />
          <path d="M172 36 L180 50 L188 36 Z" className="bf-head" />
          <text x="192" y="26">12 kN</text>
        </g>

        {/* ---- reactions, drawn where they act ---- */}
        <g className="bf-react">
          <path d="M60 118 V94" />
          <path d="M54 102 L60 90 L66 102 Z" className="bf-head" />
          <text x="60" y="138">8 kN</text>
          <path d="M420 118 V94" />
          <path d="M414 102 L420 90 L426 102 Z" className="bf-head" />
          <text x="420" y="138">4 kN</text>
        </g>

        {/* ---- dimensions, clear of the reaction labels ---- */}
        <g className="bf-dim">
          <path d="M60 158 H180" />
          <path d="M60 153 v10 M180 153 v10" />
          <text x="120" y="180">2 m</text>
          <path d="M180 158 H420" />
          <path d="M420 153 v10" />
          <text x="300" y="180">4 m</text>
        </g>

        {/* ---- shear ---- */}
        <g className={`bf-trace ${showShear ? "is-on" : ""}`}>
          <path d="M60 236 H420" className="bf-axis" />
          <path d="M60 236 V204 H180 V252 H420 V236" className="bf-shear" />
          <text x="60" y="198" className="bf-tick" textAnchor="middle">+8</text>
          <text x="400" y="270" className="bf-tick" textAnchor="middle">-4</text>
          <text x="432" y="241" className="bf-caption">V</text>
        </g>

        {/* ---- moment ---- */}
        <g className={`bf-trace ${showMoment ? "is-on" : ""}`}>
          <path d="M60 362 H420" className="bf-axis" />
          <path d="M60 362 L180 298 L420 362" className="bf-moment" />
          <text x="180" y="290" className="bf-tick" textAnchor="middle">16 kN m</text>
          <text x="432" y="367" className="bf-caption">M</text>
        </g>
      </svg>
      <figcaption>
        The beam, then the shear, then the moment. Each one appears as you reach the step that builds it.
      </figcaption>
    </figure>
  );
}

function Recap({ onNext }) {
  return (
    <section className="card study-card" aria-labelledby="h-recap">
      <SectionHead id="h-recap" title="The five things it comes down to" aside={studySession.sections} />
      <ol className="recap">
        {studySession.recap.map((line, i) => (
          <li key={i}>
            <span className="recap-n">{i + 1}</span>
            <p>{line}</p>
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-go full" onClick={onNext}>
        Work an example
        <Icon name="next" size={18} />
      </button>
    </section>
  );
}

/*
  Focus deliberately stays on the Next step button as the list grows: moving it
  onto each new step would make a keyboard user tab back to the button every
  time. The list announces itself instead, and the figure is sticky so the
  traces appearing at steps four and five stay in view.
*/
function Worked({ onNext }) {
  const [shown, setShown] = useState(1);
  const steps = studySession.worked.steps;
  const all = shown >= steps.length;

  return (
    <section className="card study-card" aria-labelledby="h-worked">
      <SectionHead
        id="h-worked"
        title={studySession.worked.title}
        aside={`Step ${shown} of ${steps.length}`}
      />
      <p className="under setup">{studySession.worked.setup}</p>

      <BeamFigure reveal={shown - 1} />

      <ol className="wsteps" aria-live="polite">
        {steps.slice(0, shown).map((s, i) => (
          <li key={i}>
            <span className="wstep-n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <b>{s.label}</b>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {all ? (
        <button type="button" className="btn btn-go full" onClick={onNext}>
          Try five questions
          <Icon name="next" size={18} />
        </button>
      ) : (
        <button type="button" className="btn btn-go full" onClick={() => setShown((n) => n + 1)}>
          Next step
          <Icon name="next" size={18} />
        </button>
      )}
    </section>
  );
}

function Quiz({ onDone }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const q = studySession.quiz[at];
  const last = at === studySession.quiz.length - 1;

  function pick(i) {
    if (picked !== null) return;
    setPicked(i);
    if (q.options[i].correct) setRight((n) => n + 1);
  }

  function next() {
    if (last) {
      onDone(right);
      return;
    }
    setPicked(null);
    setAt((n) => n + 1);
  }

  const chosen = picked === null ? null : q.options[picked];

  return (
    <section className="card study-card" aria-labelledby="h-quiz">
      <SectionHead
        id="h-quiz"
        title={`Question ${at + 1} of ${studySession.quiz.length}`}
        aside={`${right} right so far`}
      />
      <div className="qbar" role="img" aria-label={`Question ${at + 1} of ${studySession.quiz.length}`}>
        {studySession.quiz.map((_, i) => (
          <span key={i} className={i < at ? "is-done" : i === at ? "is-now" : ""} />
        ))}
      </div>

      <p className="qstem">{q.stem}</p>

      <ul className="qopts">
        {q.options.map((o, i) => {
          const state =
            picked === null ? "" : o.correct ? "is-right" : i === picked ? "is-wrong" : "is-off";
          return (
            <li key={i}>
              <button
                type="button"
                className={`qopt ${state}`}
                onClick={() => pick(i)}
                disabled={picked !== null}
                aria-describedby={picked !== null && (o.correct || i === picked) ? `fb-${q.id}` : undefined}
              >
                <span className="qopt-key" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="qopt-text">{o.text}</span>
                {picked !== null && o.correct && <Icon name="check" size={18} />}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="qfeed" aria-live="polite">
        {chosen && (
          <div className={`fb ${chosen.correct ? "fb-right" : "fb-wrong"}`} id={`fb-${q.id}`}>
            <b>{chosen.correct ? "Right." : "Not this one."}</b>
            <p>{chosen.why}</p>
            {!chosen.correct && (
              <p className="fb-answer">
                The answer is {q.options.find((o) => o.correct).text}. {q.options.find((o) => o.correct).why}
              </p>
            )}
          </div>
        )}
      </div>

      {picked !== null && (
        <button type="button" className="btn btn-go full" onClick={next}>
          {last ? "See how you did" : "Next question"}
          <Icon name="next" size={18} />
        </button>
      )}
    </section>
  );
}

function End({ score, onAgain, go }) {
  const total = studySession.quiz.length;
  return (
    <section className="card study-card study-end" aria-labelledby="h-end">
      <p className="eyebrow">Session complete</p>
      <h2 id="h-end" className="end-score">
        {score}
        <small>of {total}</small>
      </h2>
      <p className="lede">
        {score === total
          ? "Clean sweep, including the sign convention question. That is the one that has cost you marks in two terms."
          : score >= 3
            ? "Solid, with the gaps in the places you would expect. Worth one more pass before Friday."
            : "Worth running again. The sign convention rule is doing most of the damage, and it is one rule."}
      </p>

      <ul className="end-facts">
        <li>
          <b>{studySession.updates}</b>
          <span>Updated from this session</span>
        </li>
        <li>
          <b>{studySession.minutes} min</b>
          <span>Logged against {studySession.courseCode}</span>
        </li>
      </ul>

      <div className="end-actions">
        <button type="button" className="btn btn-go" onClick={onAgain}>
          Run another set
          <Icon name="next" size={18} />
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => go("today")}>
          <Icon name="back" size={18} />
          Back to Today
        </button>
      </div>
    </section>
  );
}

export default function Study({ go }) {
  const [beat, setBeat] = useState(0);
  const [score, setScore] = useState(0);

  function restart() {
    setScore(0);
    setBeat(0);
  }

  return (
    <div className="view view-study">
      <button type="button" className="btn btn-quiet back" onClick={() => go("today")}>
        <Icon name="back" size={18} />
        Leave the session
      </button>

      <header className="page-head">
        <p className="eyebrow">{studySession.courseCode}, study now</p>
        <h1>{studySession.headline}</h1>
        <p className="lede">
          {studySession.topic}. About {studySession.minutes} minutes.
        </p>
        <ul className="because">
          {studySession.because.map((line, i) => (
            <li key={i}>
              <Icon name="spark" size={15} />
              {line}
            </li>
          ))}
        </ul>
      </header>

      <ol className="beats" aria-label="Session progress">
        {BEATS.map((b, i) => (
          <li key={b.id} className={i < beat ? "is-done" : i === beat ? "is-now" : ""}>
            <span className="beat-dot" aria-hidden="true">
              {i < beat ? <Icon name="check" size={13} /> : i + 1}
            </span>
            {b.label}
          </li>
        ))}
      </ol>

      {beat === 0 && <Recap onNext={() => setBeat(1)} />}
      {beat === 1 && <Worked onNext={() => setBeat(2)} />}
      {beat === 2 && (
        <Quiz
          onDone={(n) => {
            setScore(n);
            setBeat(3);
          }}
        />
      )}
      {beat === 3 && <End score={score} onAgain={restart} go={go} />}
    </div>
  );
}
