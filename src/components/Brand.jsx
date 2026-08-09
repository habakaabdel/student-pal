/*
  The Alignment Integration monogram. Geometry is the one on
  alignmentandintegration.com, unchanged: an open arc with a node at its break,
  a stem, and the two leaves of the second mark. Drawn in currentColor so the
  header, the footer and the conversation bubbles can all set it from --mark.
*/

export function Mark({ size = 30, className = "", title = "" }) {
  const labelled = Boolean(title);
  return (
    <svg
      className={`monogram ${className}`}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : "true"}
      focusable="false"
      fill="currentColor"
      stroke="currentColor"
    >
      <g>
        <path d="M35.5 6.4 A21 21 0 1 0 44.1 18.5" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="41" cy="11.7" r="2.6" stroke="none" />
        <path d="M24 38 C24 30 24 27 24 23" fill="none" strokeWidth="2.7" strokeLinecap="round" />
        <path d="M24 24 C16.5 24 12.5 19 12 12 C19 12.5 24 16.5 24 24 Z" stroke="none" />
        <path
          d="M24.5 22 C25.5 16.5 29 13.5 34.5 13 C34 18.5 31 22 25.5 23"
          fill="none"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.4" stroke="none" />
      </g>
    </svg>
  );
}

/** The header lockup: monogram, product name, and who made it. */
export function Wordmark({ sub = "" }) {
  return (
    <span className="wordmark">
      <Mark size={30} />
      <span className="wordmark-text">
        <b>Student Pal</b>
        <span className="wordmark-by">by Alignment Integration</span>
        {sub && <small>{sub}</small>}
      </span>
    </span>
  );
}
