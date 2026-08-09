/*
  The Student Pal mark: an open book curve with a spark node above it, inside
  the rounded frame the whole PAL product family shares. Geometry matches
  brand/student-pal/mark.svg on the Alignment Integration site, redrawn here to
  take its colour from currentColor so it works in both themes.
*/

export function Mark({ size = 34, className = "" }) {
  return (
    <svg
      className={`mark ${className}`}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="4" width="40" height="40" rx="10" strokeWidth="2.5" />
      <path
        d="M15 28C19 25 24 25 24 25s5 0 9 3M24 25v-8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15 32c4-3 9-3 9-3s5 0 9 3" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="14" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Wordmark({ sub = "" }) {
  return (
    <span className="wordmark">
      <Mark size={32} />
      <span className="wordmark-text">
        Student Pal
        {sub && <small>{sub}</small>}
      </span>
    </span>
  );
}
