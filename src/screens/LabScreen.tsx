import { useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { crumb, primaryButton } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Panda } from '../components/Panda';
import { ProgressBar } from '../components/ProgressBar';
import { SpeechBubble } from '../components/SpeechBubble';
import { labLessons, levelLessons } from '../data/curriculum';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { talkAbout, type PandaTalk } from '../state/pandaTalk';
import { usePortal } from '../state/progress';

/** Height of each step on wide screens. The panda stands on top of it. */
const stepHeight = (i: number) => 236 + i * 56;

/** The levels of a lab as a staircase that Pixel climbs. On small screens the steps go down the page. */
export function LabScreen({ lab }: { lab: Lab & { id: OpenLabId } }) {
  const portal = usePortal();
  const navigate = useNavigate();
  const current = portal.currentLevel(lab.id);
  const [at, setAt] = useState(current);
  const [shaking, setShaking] = useState(0);

  const isOpen = (level: number) => level <= current;
  const talk: PandaTalk = isOpen(at)
    ? talkAbout(portal, lab.id, at, 'lab')
    : { face: 'calm', pose: 'stand', title: `Level ${at} is locked`, text: `Finish level ${current} first.` };

  const done = portal.labDone(lab.id);
  const total = labLessons(lab.id);
  const count = lab.levels.length;

  const press = (level: number) => {
    setAt(level);
    if (isOpen(level)) navigate(paths.level(lab.id, level));
    else setShaking(level);
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <svg viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full fill-lab opacity-15 max-lg:hidden">
        <path d="M0 330Q160 230 330 300T660 210T980 120T1200 90V500H0z" />
        <path d="M0 420Q240 320 480 380T900 240T1200 200V500H0z" />
      </svg>

      <div className="wrap relative z-10 pt-3 lg:pointer-events-none">
        <div className="max-w-xl lg:pointer-events-auto">
          <Link to={paths.labs} className={crumb}>
            <Icon name="back" /> All labs
          </Link>
          <h1 className="text-[clamp(36px,5vw,60px)] font-black text-strong">{lab.name}</h1>
          <p className="mt-2 text-lg">{lab.line}</p>
          <div className="my-4 flex items-center gap-3 font-display text-lg font-extrabold text-strong">
            <span>{done} of {total} lessons</span>
            <ProgressBar done={done} total={total} fill="bg-lab" className="max-w-72 flex-1" />
          </div>
          <Link to={paths.studio(lab.id)} className={primaryButton}>
            <Icon name={lab.id === 'python' ? 'code' : 'make'} />
            {lab.id === 'python' ? 'Open the code studio' : 'Open the block studio'}
          </Link>
        </div>
      </div>

      <ol
        className="relative mt-auto flex flex-col pt-10 lg:-mt-52 lg:grid lg:flex-1 lg:grid-flow-col lg:auto-cols-fr lg:items-end lg:pt-44"
        onPointerLeave={() => setAt(current)}
      >
        {lab.levels.map((level, i) => {
          const n = i + 1;
          const lessons = levelLessons(lab.id, n);
          const lessonsDone = portal.levelDone(lab.id, n);
          const open = isOpen(n);
          const here = at === n;
          return (
            <li key={n} className={`transition-[margin] duration-300 max-lg:relative ${here ? 'max-lg:mt-26' : ''}`} style={{ '--i': i } as CSSProperties}>
              {here && (
                <div className="pointer-events-none absolute right-3 bottom-[calc(100%-10px)] z-10 flex items-end gap-4 lg:hidden">
                  <SpeechBubble {...talk} tail="right" className="mb-3 max-w-60 text-base/tight" />
                  <Panda face={talk.face} pose={talk.pose} className="w-22" />
                </div>
              )}
              <button
                type="button"
                aria-label={`Level ${n}, ${level.name}, ${lessonsDone} of ${lessons} lessons done${open ? '' : ', locked'}`}
                onClick={() => press(n)}
                onFocus={() => setAt(n)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(n)}
                onAnimationEnd={(e) => e.animationName === 'shake' && setShaking(0)}
                className={`flex w-full cursor-pointer flex-col items-start gap-2 border-t-12 px-5 py-4 text-left text-white transition-[filter] hover:brightness-110 focus-visible:-outline-offset-8 lg:h-(--height) lg:px-[clamp(14px,1.8vw,28px)] lg:py-5 ${
                  shaking === n ? 'animate-shake' : 'lg:animate-rise'
                }`}
                style={{
                  '--height': `${stepHeight(i)}px`,
                  animationDelay: shaking === n ? undefined : `${i * 90}ms`,
                  background: `color-mix(in oklab, var(--step), var(--deep) ${i * 22}%)`,
                  borderColor: `color-mix(in oklab, var(--accent), var(--step) ${i * 10}%)`,
                } as CSSProperties}
              >
                <span className="flex items-center gap-3 font-display text-6xl/none font-black">
                  {n}
                  {lessonsDone >= lessons ? <Icon name="check" className="size-9" /> : !open && <Icon name="lock" className="size-7" />}
                </span>
                <span className="font-display text-2xl/tight font-extrabold">{level.name}</span>
                <span className="text-[15px]/snug">{level.goal}</span>
                <span className="text-[15px] font-extrabold">
                  {lab.missionCounts[i]} missions, {open ? `${lessonsDone} of ${lessons}` : lessons} lessons
                </span>
                {open && <ProgressBar done={lessonsDone} total={lessons} className="w-full max-w-52 flex-none" />}
              </button>
            </li>
          );
        })}
        <li
          aria-hidden="true"
          className="pointer-events-none absolute z-10 w-32 -translate-x-1/2 transition-[left,bottom] duration-500 ease-[cubic-bezier(0.4,0,0.2,1.3)] max-lg:hidden"
          style={{ left: `${((at - 0.5) * 100) / count}%`, bottom: stepHeight(at - 1) - 8 }}
        >
          <div key={at} className="animate-hop">
            <Panda face={talk.face} pose={talk.pose} />
          </div>
          <SpeechBubble
            {...talk}
            tail={at === count ? 'right' : 'left'}
            className={`!absolute bottom-14 w-max max-w-56 ${at === count ? 'right-[calc(100%+14px)]' : 'left-[calc(100%+14px)]'}`}
          />
        </li>
      </ol>
    </div>
  );
}
