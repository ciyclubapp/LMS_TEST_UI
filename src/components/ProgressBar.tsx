interface Props {
  done: number;
  total: number;
  /** Tailwind background class for the filled part. */
  fill?: string;
  className?: string;
}

export function ProgressBar({ done, total, fill = 'bg-accent', className = '' }: Props) {
  // A small start is still visible.
  const width = done ? Math.max(4, Math.round((100 * done) / total)) : 0;
  return (
    <div role="img" aria-label={`${done} of ${total} lessons done`} className={`h-3.5 overflow-hidden rounded-full bg-current/25 ${className}`}>
      <div className={`animate-fill h-full origin-left rounded-full ${fill}`} style={{ width: `${width}%` }} />
    </div>
  );
}
