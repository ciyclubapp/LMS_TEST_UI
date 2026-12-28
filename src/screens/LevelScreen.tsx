import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { crumb } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Panda } from '../components/Panda';
import { SpeechBubble } from '../components/SpeechBubble';
import { getMission, lessonCount, levelLessons, missionCount } from '../data/curriculum';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { talkAbout } from '../state/pandaTalk';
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

const CORNER = 18;

/** A circuit line, like the ones in the logo. It turns back at the end of each row with cut corners. */
function tracePath(points: Point[], width: number, cell: number) {
  const reach = Math.min(84, cell / 2 - 6);
  return points
    .map(([x, y], i) => {
      if (!i) return `M${x} ${y}`;
      const [px, py] = points[i - 1];
      if (y === py) return `L${x} ${y}`;
      const side = x > width / 2 ? 1 : -1;
      const out = x + side * reach;
      const cut = out - side * CORNER;
      return `L${px === x ? cut : px} ${py} L${out} ${py + CORNER} L${out} ${y - CORNER} L${cut} ${y} L${x} ${y}`;
    })
    .join('');
}

export function LevelScreen({ lab, level, openMission }: Props) {
  const portal = usePortal();
  const navigate = useNavigate();
  const count = missionCount(lab.id, level);
  const current = portal.currentMission(lab.id, level);
  const talk = talkAbout(portal, lab.id, level, 'level');

  const road = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!road.current) return;
    const watch = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    watch.observe(road.current);
    return () => watch.disconnect();
  }, []);

  const columns = Math.max(2, Math.min(7, Math.floor(width / 158)));
  const cell = width / columns;
  // Row 1 runs left to right, row 2 right to left, and so on.
  const points = Array.from({ length: count }, (_, i): Point => {
    const row = Math.floor(i / columns);
    const step = i % columns;
    const column = row % 2 ? columns - 1 - step : step;
    return [(column + 0.5) * cell, row * ROW + CIRCLE_Y];
  });

  return (
    <div className="wrap flex-1 pt-3 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div>
        <Link to={paths.lab(lab.id)} className={crumb}>
          <Icon name="back" /> {lab.name}
        </Link>
        <h1 className="text-[clamp(32px,4.4vw,52px)] font-bold text-strong">
          Level {level}: {lab.levels[level - 1].name}
        </h1>
        <p className="mt-2 text-lg">{lab.levels[level - 1].goal}</p>
        <p className="mt-1 flex flex-wrap gap-x-5 font-extrabold text-mute">
          <span>{Math.min(current - 1, count)} of {count} missions done</span>
          <span>{portal.levelDone(lab.id, level)} of {levelLessons(lab.id, level)} lessons done</span>
        </p>
        </div>
        <div className="flex items-end gap-5">
          <SpeechBubble {...talk} tail="right" className="mb-7 max-w-72" />
          <Panda face={talk.face} pose={talk.pose} className="w-28 sm:w-36" />
        </div>
      </div>

        <div ref={road} className="relative mt-7" style={{ height: Math.ceil(count / columns) * ROW }}>
          {width > 0 && (
            <>
              <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={tracePath(points, width, cell)} className="stroke-line" strokeWidth="10" />
                <path d={tracePath(points.slice(0, current), width, cell)} className="stroke-lab" strokeWidth="10" />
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
                    />
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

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
}

function MissionStop({ lab, level, mission, current, onPress }: StopProps) {
  const portal = usePortal();
  const { name } = getMission(lab, level, mission);
  const lessons = lessonCount(lab, level, mission);
  const done = portal.lessonsDone(lab, level, mission);
  const state = mission === current ? 'now' : portal.missionDone(lab, level, mission) ? 'done' : 'locked';
  const circle = {
    done: 'size-20 border-lab bg-lab text-3xl text-on',
    now: 'size-26 border-night bg-accent text-5xl text-night',
    locked: 'size-20 border-line bg-white text-3xl text-mute',
  }[state];

  return (
    <button
      type="button"
      onClick={onPress}
      aria-label={`Mission ${mission}, ${name}, ${done} of ${lessons} lessons done${state === 'locked' ? ', locked' : ''}`}
      className="group flex w-full cursor-pointer flex-col items-center gap-2 rounded-3xl px-1 text-center"
    >
      <span className="grid h-28 place-items-center">
        <span className={`relative grid place-items-center rounded-full border-8 font-display font-bold transition-transform duration-200 group-hover:scale-110 ${circle}`}>
          {state === 'done' ? <Icon name="check" className="size-11" /> : <span className="leading-none">{mission}</span>}
          {state === 'locked' && (
            <span className="absolute -right-2 -bottom-1.5 grid size-8.5 place-items-center rounded-full bg-deep text-sm text-white">
              <Icon name="lock" />
            </span>
          )}
        </span>
      </span>
      <span className={`-mt-1 rounded-lg bg-page px-1.5 font-display text-[17px]/tight font-bold ${state === 'locked' ? 'text-mute' : ''}`}>{name}</span>
      <span aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: lessons }, (_, i) => (
          <span key={i} className={`size-2.5 rounded-full ${i < done ? 'bg-lab' : 'bg-line'}`} />
        ))}
      </span>
    </button>
  );
}
