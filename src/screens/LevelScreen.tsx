import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { crumb } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Panda } from '../components/Panda';
import { SpeechBubble } from '../components/SpeechBubble';
import { getMission, lessonCount, levelLessons, missionCount } from '../data/curriculum';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { talkAbout, type PandaTalk } from '../state/pandaTalk';
import { usePortal } from '../state/progress';
import { MissionDialog } from './MissionDialog';

interface Props {
  lab: Lab & { id: OpenLabId };
  level: number;
  openMission?: number;
}

const ROW = 180;
/** Middle of the mission circle, from the top of its row. */
const CIRCLE_Y = 56;

type Point = [x: number, y: number];

/** The road turns back at the end of each row, so the curve bulges out on that side. */
function roadPath(points: Point[], width: number, cell: number) {
  const bulge = Math.min(108, (cell / 2 - 16) / 0.75);
  return points
    .map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = points[i - 1];
      if (y === py) return `L${x} ${y}`;
      const out = (x > width / 2 ? 1 : -1) * bulge;
      return `C${px + out} ${py} ${x + out} ${y} ${x} ${y}`;
    })
    .join('');
}

export function LevelScreen({ lab, level, openMission }: Props) {
  const portal = usePortal();
  const navigate = useNavigate();
  const count = missionCount(lab.id, level);
  const current = portal.currentMission(lab.id, level);
  const talk = talkAbout(portal, lab.id, level, 'level');
  const height = Math.min(1, (current - 1) / count);
  const [peekAt, setPeekAt] = useState<number | null>(null);

  const road = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!road.current) return;
    const watch = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    watch.observe(road.current);
    return () => watch.disconnect();
  }, []);

  const columns = Math.max(2, Math.min(5, Math.floor(width / 158)));
  const cell = width / columns;
  // Row 1 runs left to right, row 2 right to left, and so on.
  const points = Array.from({ length: count }, (_, i): Point => {
    const row = Math.floor(i / columns);
    const step = i % columns;
    const column = row % 2 ? columns - 1 - step : step;
    return [(column + 0.5) * cell, row * ROW + CIRCLE_Y];
  });

  return (
    <div className="wrap grid flex-1 gap-9 pt-3 pb-24 lg:grid-cols-[minmax(0,1fr)_270px]">
      <div>
        <Link to={paths.lab(lab.id)} className={crumb}>
          <Icon name="back" /> {lab.name}
        </Link>
        <h1 className="text-[clamp(32px,4.4vw,52px)] font-black text-strong">
          Level {level}: {lab.levels[level - 1].name}
        </h1>
        <p className="mt-2 text-lg">{lab.levels[level - 1].goal}</p>
        <p className="mt-1 flex flex-wrap gap-x-5 font-extrabold text-mute">
          <span>{Math.min(current - 1, count)} of {count} missions done</span>
          <span>{portal.levelDone(lab.id, level)} of {levelLessons(lab.id, level)} lessons done</span>
        </p>

        <div ref={road} className="relative mt-7" style={{ height: Math.ceil(count / columns) * ROW }}>
          {width > 0 && (
            <>
              <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={roadPath(points, width, cell)} stroke="light-dark(color-mix(in oklab, var(--lab) 26%, #fff), #2c3850)" strokeWidth="32" />
                <path d={roadPath(points.slice(0, current), width, cell)} className="stroke-lab" strokeWidth="32" />
                <path d={roadPath(points, width, cell)} stroke="light-dark(#fff, #0a0e18)" strokeWidth="4" strokeDasharray="2 16" />
              </svg>
              <ol>
                {points.map(([x, y], i) => (
                  <li key={i} className="absolute" style={{ left: x - cell / 2, top: y - CIRCLE_Y, width: cell }}>
                    <MissionStop
                      lab={lab.id}
                      level={level}
                      mission={i + 1}
                      current={current}
                      onPress={() => navigate(paths.mission(lab.id, level, i + 1))}
                      onPeek={(on) => setPeekAt(on ? i / count : null)}
                    />
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>

      <Bamboo talk={talk} height={peekAt ?? height} />
      <PeekingPanda talk={talk} />

      {openMission && <MissionDialog lab={lab.id} level={level} mission={openMission} onClose={() => navigate(paths.level(lab.id, level))} />}
    </div>
  );
}

interface StopProps {
  lab: OpenLabId;
  level: number;
  mission: number;
  current: number;
  onPress: () => void;
  onPeek: (on: boolean) => void;
}

function MissionStop({ lab, level, mission, current, onPress, onPeek }: StopProps) {
  const portal = usePortal();
  const { name } = getMission(lab, level, mission);
  const lessons = lessonCount(lab, level, mission);
  const done = portal.lessonsDone(lab, level, mission);
  const state = mission === current ? 'now' : portal.missionDone(lab, level, mission) ? 'done' : 'locked';
  const circle = {
    done: 'size-22 border-[light-dark(#fff,#0a0e18)] bg-lab text-3xl text-on shadow-[0_6px_0_var(--deep)]',
    now: 'size-26 border-[light-dark(#fff,#0a0e18)] bg-accent text-5xl text-night shadow-[0_7px_0_color-mix(in_oklab,var(--accent)_60%,#000)]',
    locked: 'size-22 border-[light-dark(color-mix(in_oklab,var(--lab)_32%,#fff),color-mix(in_oklab,var(--lab)_45%,#253047))] bg-[light-dark(#fff,#253047)] text-3xl text-mute',
  }[state];

  return (
    <button
      type="button"
      onClick={onPress}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onPeek(true)}
      onPointerLeave={() => onPeek(false)}
      aria-label={`Mission ${mission}, ${name}, ${done} of ${lessons} lessons done${state === 'locked' ? ', locked' : ''}`}
      className="group flex w-full cursor-pointer flex-col items-center gap-2 rounded-3xl px-1 text-center"
    >
      <span className="grid h-28 place-items-center">
        <span className={`relative grid place-items-center rounded-full border-6 font-display font-black transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 ${circle}`}>
          {state === 'now' && <span className="animate-ring absolute -inset-1.5 rounded-full border-6 border-accent" />}
          {state === 'done' ? <Icon name="check" className="size-11" /> : <span className="pt-1 leading-none">{mission}</span>}
          {state === 'locked' && (
            <span className="absolute -right-2 -bottom-1.5 grid size-8.5 place-items-center rounded-full bg-deep text-sm text-white">
              <Icon name="lock" />
            </span>
          )}
        </span>
      </span>
      <span className={`-mt-1 rounded-lg bg-page px-1.5 pt-0.5 font-display text-[17px]/tight font-extrabold ${state === 'locked' ? 'text-mute' : ''}`}>{name}</span>
      <span aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: lessons }, (_, i) => (
          <span key={i} className={`size-2.5 rounded-full ${i < done ? 'bg-[light-dark(var(--lab),var(--accent))]' : 'bg-[light-dark(color-mix(in_oklab,var(--lab)_30%,#fff),#46536c)]'}`} />
        ))}
      </span>
    </button>
  );
}

const LEAVES = [12, 24, 41, 55, 72, 86];

/** Pixel climbs as missions are finished. The star at the top is the end of the level. */
function Bamboo({ talk, height }: { talk: PandaTalk; height: number }) {
  const high = height > 0.5;
  const bottom = `calc(${height} * (100% - 250px))`;
  return (
    <aside aria-label="Your climb" className="sticky top-24 h-[calc(100dvh-120px)] max-h-[740px] min-h-[460px] max-lg:hidden">
      <div className="absolute top-11 bottom-0 left-8 w-[34px] rounded-t-2xl bg-[repeating-linear-gradient(0deg,#3f8f2c_0_6px,#79c94f_6px_66px)]">
        <div className="absolute inset-y-0 left-0 w-2/5 bg-white/30" />
        {LEAVES.map((top, i) => (
          <span
            key={top}
            className={`animate-leaf absolute h-5 w-13 ${i % 2 ? '-left-11.5 rounded-[100%_0_100%_0] bg-[#3f9a2b]' : 'left-7 rounded-[0_100%_0_100%] bg-[#4fae35]'}`}
            style={{ top: `${top}%` }}
          />
        ))}
      </div>
      <Icon name="star" className="absolute -top-2 left-[18px] size-[62px] text-accent drop-shadow-[0_3px_0_#0003]" />
      <div className="absolute left-11 z-10 w-40 transition-[bottom] duration-1000 ease-in-out" style={{ bottom }}>
        <div className="animate-climb">
          <Panda face={talk.face} pose="climb" />
        </div>
      </div>
      <div
        className="absolute inset-x-0 z-20 transition-[bottom] duration-1000 ease-in-out"
        style={{ bottom: high ? `calc(${bottom} - 112px)` : `calc(${bottom} + 212px)` }}
      >
        <SpeechBubble {...talk} tail={high ? 'up' : 'down'} />
      </div>
    </aside>
  );
}

/** Small screens have no room for the bamboo, so Pixel pops up from the bottom edge, then ducks down. */
function PeekingPanda({ talk }: { talk: PandaTalk }) {
  const [up, setUp] = useState(true);
  useEffect(() => {
    if (!up) return;
    const timer = setTimeout(() => setUp(false), 6000);
    return () => clearTimeout(timer);
  }, [up]);
  return (
    <div className={`fixed right-3 -bottom-9 z-10 w-26 transition-[translate] duration-500 lg:hidden ${up ? '' : 'translate-y-16'}`}>
      {up && <SpeechBubble {...talk} className="!absolute right-0 bottom-[calc(100%+12px)] w-64 max-w-[78vw]" />}
      <button type="button" aria-label="Talk to Pixel the panda" onClick={() => setUp(!up)} className="block w-full cursor-pointer">
        <Panda face={talk.face} pose={talk.pose} />
      </button>
    </div>
  );
}
