import { lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { crumb } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Buddy, LessonTask } from '../components/LessonTask';
import { WinDialog } from '../components/WinDialog';
import { getLesson, getMission, lessonCount } from '../data/curriculum';
import type { BlocksLesson, Lab, OpenLabId, PythonLesson, QuizLesson as Quiz, Step } from '../data/types';
import { paths } from '../paths';
import { PythonCode } from '../python/highlight';
import { PythonWorkbench } from '../python/PythonWorkbench';
import type { PandaTalk } from '../state/pandaTalk';
import { usePortal } from '../state/progress';

const ScratchWorkbench = lazy(() => import('../scratch/ScratchWorkbench').then((m) => ({ default: m.ScratchWorkbench })));

interface Props {
  lab: Lab & { id: OpenLabId };
  level: number;
  mission: number;
  lesson: number;
}

export default function LessonScreen({ lab, level, mission, lesson }: Props) {
  const portal = usePortal();
  const content = getLesson(lab.id, level, mission, lesson);
  const lessons = lessonCount(lab.id, level, mission);
  const done = portal.lessonsDone(lab.id, level, mission);
  const [won, setWon] = useState<{ isNew: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Waits a moment, so the student sees their result before the dialog covers it. */
  const win = (delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      portal.finishLesson(lab.id, level, mission, lesson);
      setWon({ isNew: lesson > done });
    }, delay);
  };

  return (
    <div className="flex flex-1 flex-col px-3 pt-2 pb-4 sm:px-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <Link to={paths.level(lab.id, level)} className={crumb}>
          <Icon name="back" /> Mission {mission}: {getMission(lab.id, level, mission).name}
        </Link>
        <nav aria-label="Lessons in this mission" className="flex flex-wrap gap-2 font-display font-extrabold">
          {Array.from({ length: lessons }, (_, i) => {
            const n = i + 1;
            const shape = 'grid h-11 min-w-11 place-items-center rounded-full px-3';
            if (n > done + 1) return <span key={n} aria-label={`Lesson ${n}, locked`} className={`${shape} bg-card text-mute`}>{n}</span>;
            const look = n === lesson ? 'bg-accent text-night' : n <= done ? 'bg-lab text-on' : 'bg-card text-strong';
            return (
              <Link key={n} to={paths.lesson(lab.id, level, mission, n)} aria-label={`Lesson ${n}${n <= done ? ', done' : ''}`} aria-current={n === lesson ? 'step' : undefined} className={`${shape} ${look}`}>
                {n <= done && n !== lesson ? <Icon name="check" /> : n}
              </Link>
            );
          })}
        </nav>
      </div>

      {content.type === 'quiz' ? (
        <QuizLesson quiz={content} onRight={() => win(1600)} />
      ) : (
        <Workshop lesson={content} level={level} doneBefore={lesson <= done} draftKey={`${lab.id}-${level}-${mission}-${lesson}`} onWin={() => win(900)} />
      )}

      {won && <WinDialog lab={lab} level={level} mission={mission} lesson={lesson} isNew={won.isNew} onStay={() => setWon(null)} />}
    </div>
  );
}

interface WorkshopProps {
  lesson: PythonLesson | BlocksLesson;
  level: number;
  doneBefore: boolean;
  draftKey: string;
  onWin: () => void;
}

function Workshop({ lesson, level, doneBefore, draftKey, onWin }: WorkshopProps) {
  const { name } = usePortal().student;
  const [ticks, setTicks] = useState(() => lesson.steps.map(() => false));
  const tries = useRef(0);
  const won = useRef(false);
  const [talk, setTalk] = useState<PandaTalk>(() => {
    if (doneBefore) return { face: 'calm', pose: 'stand', title: 'You did this one.', text: 'Play with it again!' };
    if (lesson.kind === 'fix') return { face: 'calm', pose: 'stand', title: 'Hmm, a bug!', text: 'Bugs are puzzles.' };
    return { face: 'calm', pose: 'stand', title: 'Ready when you are.' };
  });

  /** Ticks the steps and lets Pixel react. "ended" is true when the program has finished. */
  function check<T>(steps: Step<T>[], result: T, ended: boolean, failed = false) {
    const now = steps.map((step) => step.done(result));
    setTicks(now);
    const all = now.every(Boolean) && !failed;
    if (all) {
      if (won.current) return;
      won.current = true;
      setTalk({ face: 'happy', pose: 'cheer', title: 'You did it!' });
      onWin();
      return;
    }
    if (!ended) return;
    tries.current++;
    const encourage = { face: 'push', pose: 'fist', push: true, title: `Hey, ${name}, you can do it!` } as const;
    if (failed) setTalk({ ...encourage, text: 'Read the red box. It tells you where to look.' });
    else if (tries.current > 1) setTalk({ ...encourage, text: 'Open the hint if you are stuck.' });
    else {
      const next = steps[now.indexOf(false)].label;
      setTalk({ face: 'calm', pose: 'stand', title: 'Nearly there!', text: `Next: ${next[0].toLowerCase()}${next.slice(1)}.` });
    }
  }

  const columns = lesson.type === 'python'
    ? 'xl:grid-cols-[300px_minmax(0,1fr)_minmax(0,0.92fr)] xl:grid-rows-1 md:grid-cols-2 md:grid-rows-[auto_1fr]'
    : 'xl:grid-cols-[280px_minmax(0,1.3fr)_minmax(300px,1fr)] xl:grid-rows-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,1fr)] md:grid-rows-[auto_1fr]';
  return (
    <div className={`grid min-h-[600px] flex-1 gap-3.5 ${columns}`}>
      <LessonTask lesson={lesson} ticks={ticks} talk={talk} />
      {lesson.type === 'python' ? (
        <PythonWorkbench code={lesson.code} draftKey={draftKey} stage={level > 1} onRun={(run) => check(lesson.steps, run, true, !!run.error)} />
      ) : (
        <ScratchWorkbench start={lesson.start} draftKey={draftKey} onReport={(report, ended) => check(lesson.steps, report, ended)} />
      )}
    </div>
  );
}

function QuizLesson({ quiz, onRight }: { quiz: Quiz; onRight: () => void }) {
  const { name } = usePortal().student;
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const right = picked === quiz.answer;

  let talk: PandaTalk = { face: 'calm', pose: 'stand', title: 'Take your time.', text: 'Count the turns of the loop.' };
  if (right) talk = { face: 'happy', pose: 'cheer', title: 'Yes!', text: quiz.why };
  else if (picked !== null) talk = { face: 'push', pose: 'fist', push: true, title: `Hey, ${name}, you can do it!`, text: 'Not that one. Try again.' };

  const pick = (i: number) => {
    if (right) return;
    setPicked(i);
    if (i === quiz.answer) onRight();
    else setWrong([...wrong, i]);
  };

  return (
    <div className="m-auto grid w-full max-w-[860px] gap-5 rounded-[30px] bg-card p-[clamp(20px,4vw,40px)]">
      <div>
        <h1 className="text-[clamp(28px,4vw,42px)] font-black text-strong">{quiz.title}</h1>
        <p className="mt-2 text-lg">{quiz.text}</p>
      </div>
      <PythonCode code={quiz.code} />
      <div className="grid gap-3.5 sm:grid-cols-2">
        {quiz.options.map((option, i) => (
          <button
            key={option}
            type="button"
            onClick={() => pick(i)}
            className={`min-h-18 cursor-pointer rounded-[20px] border-4 px-3 pt-1.5 pb-0.5 font-display text-xl font-extrabold transition-[translate] ${
              right && i === picked
                ? 'border-[#1a7a42] bg-[#1a7a42] text-white'
                : wrong.includes(i)
                  ? 'animate-shake border-line bg-card-2 text-mute line-through'
                  : 'border-line bg-card-2 hover:-translate-y-1'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <Buddy talk={talk} />
    </div>
  );
}
