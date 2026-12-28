const TRACES: [path: string, x: number, y: number][] = [
  ['M1200 70H1010L960 120H700', 688, 120],
  ['M1200 130H1060L950 240H820', 808, 240],
  ['M1200 330H1040L980 270H930', 918, 270],
  ['M900 0V50L860 90H560', 548, 90],
  ['M620 400V340L560 280H470', 458, 280],
  ['M1200 200H1120L1060 260V400', 1060, 200],
  ['M0 340H150L200 290H330', 342, 290],
  ['M380 0V30L330 80H210', 198, 80],
  ['M760 400V350L820 310', 829, 303],
];

/** The circuit lines from the CIY Club logo, as a background. It takes the text colour. */
export function Circuit({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full mask-[linear-gradient(to_right,transparent_35%,#000_65%)] ${className}`} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round">
      {TRACES.map(([path, x, y]) => (
        <g key={path}>
          <path d={path} />
          <circle cx={x} cy={y} r="12" />
        </g>
      ))}
    </svg>
  );
}
