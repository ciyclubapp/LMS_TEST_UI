
const OUTLINE = {
  labs: (
    <>
      <path d="M9 3h6M10 3v6l-5.5 9a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3M7.5 15h9"/>
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="15" r="6"/>
      <path d="M8.5 10L5 3h5l2 4 2-4h5l-3.500 7"/>
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2.500" fill="currentColor"/>
      <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
    </>
  ),
  check: (
    <>
      <path d="M5 12.500l4.500 4.500L19 7.500"/>
    </>
  ),
  back: (
    <>
      <path d="M15 5l-7 7 7 7"/>
    </>
  ),
  next: (
    <>
      <path d="M9 5l7 7-7 7"/>
    </>
  ),
  undo: (
    <>
      <path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>
    </>
  ),
  redo: (
    <>
      <path d="M16 5l4 4-4 4M20 9H10a6 6 0 0 0 0 12h3"/>
    </>
  ),
  reset: (
    <>
      <path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4M8.500 15a6.500 6.500 0 1 1 7 0v.500h-7z"/>
    </>
  ),
  code: (
    <>
      <path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18"/>
    </>
  ),
  meet: (
    <>
      <path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/>
      <circle cx="12" cy="12" r="2.500"/>
    </>
  ),
  try: (
    <>
      <path d="M4 20l1-5L16 4l4 4L9 19z"/>
    </>
  ),
  fix: (
    <>
      <path d="M8 9a4 4 0 0 1 8 0M7 10h10v5a5 5 0 0 1-10 0zM7 12H3M21 12h-4M7 16l-3 3M17 16l3 3M7 9L4 6M17 9l3-3"/>
    </>
  ),
  quiz: (
    <>
      <path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .500-1.500 1.200-1.500 2.300M12 18.500v.100"/>
    </>
  ),
  make: (
    <>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>
    </>
  ),
};
const SOLID = {
  star: (
    <>
      <path d="M12 2.500l2.900 6.100 6.600.900-4.800 4.700 1.200 6.700-5.900-3.200-5.900 3.200 1.200-6.700L2.500 9.500l6.600-.900z" stroke="currentColor" strokeWidth="1.500" strokeLinejoin="round"/>
    </>
  ),
  play: (
    <>
      <path d="M7 4.500v15l13-7.500z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </>
  ),
  stop: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2"/>
    </>
  ),
  flag: (
    <>
      <path d="M5 3v18" stroke="#0f6b37" strokeWidth="3" strokeLinecap="round"/>
      <path d="M6 4q4-2.500 7 0t7 0v10q-4 2.500-7 0t-7 0z" fill="#22a35a" stroke="#0f6b37" strokeWidth="1.500"/>
    </>
  ),
};

export type IconName = keyof typeof OUTLINE | keyof typeof SOLID;

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const outline = name in OUTLINE;
  return (
    <svg
      className={`flex-none ${/\bsize-/.test(className) ? '' : 'size-[1.35em]'} ${className}`}
      viewBox="0 0 24 24"
      fill={outline ? 'none' : 'currentColor'}
      stroke={outline ? 'currentColor' : undefined}
      strokeWidth={outline ? 2.6 : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {outline ? OUTLINE[name as keyof typeof OUTLINE] : SOLID[name as keyof typeof SOLID]}
    </svg>
  );
}
