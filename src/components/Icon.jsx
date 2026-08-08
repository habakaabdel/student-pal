/* One stroked icon set, drawn on a 24 grid, coloured by currentColor. */

const PATHS = {
  today: <><rect x="3" y="4.5" width="18" height="16" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /><path d="M7.5 14h4" /></>,
  courses: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v14H6.5A2.5 2.5 0 0 0 4 19.5z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H19v-5" /></>,
  ask: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4z" /><path d="M8.5 8.2h7M8.5 11.6h4" /></>,
  map: <><path d="M9 3 3 5.6v15L9 18l6 3 6-2.6v-15L15 6z" /><path d="M9 3v15M15 6v15" /></>,
  events: <><rect x="3" y="4.5" width="18" height="16" rx="3" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /><circle cx="12" cy="14.5" r="1.6" /></>,
  mic: <><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7" /></>,
  send: <><path d="M4 12 20.5 4l-6 16.5-3.2-7z" /><path d="m11.3 13.5 9.2-9.5" /></>,
  change: <><path d="M3.5 8.5h13l-3.2-3.4M20.5 15.5h-13l3.2 3.4" /></>,
  note: <><path d="M6 3.5h9l4 4v13H6z" /><path d="M15 3.5v4h4" /><path d="M9 12h6M9 15.5h4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5.4l3.4 2" /></>,
  walk: <><circle cx="13.5" cy="4" r="1.8" /><path d="M11 21.5 12.6 15l-2.6-2.4.9-4.4 3-.6 2.3 3.2 2.6 1M9.4 12.2 7 14.2l-.7 3.3M12.6 15l2.9 3 .8 3.5" /></>,
  transit: <><rect x="5" y="3.5" width="14" height="13" rx="3" /><path d="M5 11h14M8.5 20.5l1.5-4M15.5 20.5 14 16.5" /><circle cx="8.8" cy="13.8" r=".9" /><circle cx="15.2" cy="13.8" r=".9" /></>,
  check: <><path d="m5 12.6 4.4 4.4L19 7.4" /></>,
  save: <><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" /></>,
  saved: <><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" fill="currentColor" /></>,
  sun: <><circle cx="12" cy="12" r="4.4" /><path d="M12 2.5v2.4M12 19.1v2.4M21.5 12h-2.4M4.9 12H2.5M18.7 5.3l-1.7 1.7M7 17l-1.7 1.7M18.7 18.7 17 17M7 7 5.3 5.3" /></>,
  moon: <><path d="M20 14.4A8.6 8.6 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4z" /></>,
  spark: <><path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.4 10.1 12.8 4.5 10.9 10.1 9z" /></>,
  back: <><path d="M14.5 5 8 12l6.5 7" /></>,
  next: <><path d="M9.5 5 16 12l-6.5 7" /></>,
  pin: <><path d="M12 21.5s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" /><circle cx="12" cy="10.4" r="2.6" /></>,
  flag: <><path d="M6 21V4h11l-1.8 3.6L17 11H6" /></>,
};

export default function Icon({ name, size = 20, className = "" }) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      className={`ico ${className}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {path}
    </svg>
  );
}
