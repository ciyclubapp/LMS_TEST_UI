type Tail = 'down' | 'left' | 'right' | 'up';

const TAIL: Record<Tail, string> = {
  down: '-bottom-3 left-1/2 -translate-x-1/2 rotate-45',
  up: '-top-3 left-1/2 -translate-x-1/2 -rotate-135',
  left: 'bottom-4 -left-3 rotate-135',
  right: 'bottom-4 -right-3 -rotate-45',
};

interface Props {
  title: string;
  text?: string;
  push?: boolean;
  tail?: Tail;
  className?: string;
}

export function SpeechBubble({ title, text, push, tail = 'down', className = '' }: Props) {
  return (
    <div
      role="status"
      // A new message pops in again.
      key={title + text}
      className={`animate-pop relative rounded-3xl border-4 border-edge px-4 py-3 font-display text-lg/tight font-extrabold ${
        push ? 'bg-accent text-night' : 'bg-card text-ink'
      } ${className}`}
    >
      {title}
      {text && <small className={`mt-1 block font-sans text-[15px]/snug font-bold ${push ? '' : 'text-mute'}`}>{text}</small>}
      <span aria-hidden="true" className={`absolute size-[18px] border-r-4 border-b-4 border-edge bg-inherit ${TAIL[tail]}`} />
    </div>
  );
}
