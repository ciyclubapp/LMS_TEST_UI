import { LESSON_KINDS } from '../data/curriculum';
import type { BlocksLesson, PythonLesson } from '../data/types';
import type { PandaTalk } from '../state/pandaTalk';
import { Icon } from './Icon';
import { Panda } from './Panda';
import { SpeechBubble } from './SpeechBubble';

/** What to do in this lesson, with steps that tick themselves off, a hint and Pixel. */
export function LessonTask({ lesson, ticks, talk }: { lesson: PythonLesson | BlocksLesson; ticks: boolean[]; talk: PandaTalk }) {
  return (
    <section className="grid content-start gap-x-7 gap-y-4 rounded-[26px] bg-lab p-5 text-on md:max-xl:col-span-full md:max-xl:grid-cols-2 xl:flex xl:flex-col">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-2xl bg-deep px-3.5 py-1 font-display text-[15px] font-extrabold text-white">
          <Icon name={lesson.kind} /> {LESSON_KINDS[lesson.kind]}
        </span>
        <h1 className="mt-3 text-3xl font-black">{lesson.title}</h1>
        <p className="mt-2 text-[17px]">{lesson.text}</p>
      </div>
      <div>
        <ul className="grid gap-2">
          {lesson.steps.map((step, i) => (
            <li key={step.label} className="flex items-center gap-2.5 rounded-[14px] bg-on/15 px-3 py-2.5 leading-snug">
              <span className={`grid size-7 flex-none place-items-center rounded-full border-3 text-sm ${ticks[i] ? 'animate-pop border-accent bg-accent text-night' : 'border-current'}`}>
                {ticks[i] && <Icon name="check" />}
              </span>
              {step.label}
              {ticks[i] && <span className="sr-only">, done</span>}
            </li>
          ))}
        </ul>
        <details className="mt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-display text-lg font-extrabold [&::-webkit-details-marker]:hidden">
            <Icon name="bulb" /> Give me a hint
          </summary>
          <p className="rounded-[14px] bg-deep px-3.5 py-3 text-[15px] whitespace-pre-wrap text-white [overflow-wrap:anywhere]">{lesson.hint}</p>
        </details>
      </div>
      <Buddy talk={talk} className="mt-auto md:max-xl:col-span-full" />
    </section>
  );
}

export function Buddy({ talk, className = '' }: { talk: PandaTalk; className?: string }) {
  return (
    <div className={`flex items-end gap-4 ${className}`}>
      <Panda face={talk.face} pose={talk.pose} className="animate-bob w-23 flex-none" />
      <SpeechBubble {...talk} tail="left" className="mb-5 !px-3 !py-2.5 text-base/tight" />
    </div>
  );
}
