import { Link } from 'react-router-dom';
import { primaryButton } from '../components/buttons';
import { Dialog } from '../components/Dialog';
import { Icon } from '../components/Icon';
import { getLesson, getMission, lessonCount, LESSON_KINDS, missionCount } from '../data/curriculum';
import type { OpenLabId } from '../data/types';
import { paths } from '../paths';
import { usePortal } from '../state/progress';

interface Props {
  lab: OpenLabId;
  level: number;
  mission: number;
  onClose: () => void;
}

export function MissionDialog({ lab, level, mission, onClose }: Props) {
  const portal = usePortal();
  const { name, goal } = getMission(lab, level, mission);
  const lessons = lessonCount(lab, level, mission);
  const done = portal.lessonsDone(lab, level, mission);
  const current = portal.currentMission(lab, level);
  const locked = mission > current;
  const finished = done >= lessons;

  return (
    <Dialog labelledBy="mission-title" onClose={onClose}>
      <div className="relative bg-lab py-6 pr-20 pl-7 text-on">
        <p>Mission {mission}</p>
        <h2 id="mission-title" className="text-4xl font-black">{name}</h2>
        <p className="mt-1.5">{locked ? `Finish mission ${mission - 1} to open this one.` : goal}</p>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center rounded-full bg-deep text-white">
          <Icon name="close" />
        </button>
      </div>
      <div className="p-5 sm:p-7">
        <ul className="mb-6 grid gap-2.5">
          {Array.from({ length: lessons }, (_, i) => {
            const n = i + 1;
            const lesson = getLesson(lab, level, mission, n);
            const state = n <= done ? 'done' : n === done + 1 && !locked ? 'next' : 'locked';
            const row = `grid grid-cols-[52px_1fr_auto] items-center gap-3.5 rounded-[20px] bg-card-2 py-2.5 pr-4 pl-2.5 ${state === 'next' ? 'outline-4 outline-accent' : ''}`;
            const tile = { done: 'bg-lab text-on', next: 'bg-accent text-night', locked: 'bg-line text-strong' }[state];
            const content = (
              <>
                <span className={`grid size-13 place-items-center rounded-2xl text-xl ${tile}`}>
                  <Icon name={lesson.kind} />
                </span>
                <span>
                  <strong className="block font-display text-lg/tight font-extrabold">{lesson.title}</strong>
                  <small className="text-sm text-mute">{LESSON_KINDS[lesson.kind]}</small>
                </span>
                <span className={`flex items-center gap-1 text-sm ${state === 'done' ? 'text-[light-dark(#1a7a42,#6fe0a0)]' : 'text-mute'}`}>
                  {state === 'done' ? <><Icon name="check" /> Done</> : state === 'next' ? 'Next' : <Icon name="lock" className="size-5" />}
                </span>
              </>
            );
            return (
              <li key={n}>
                {state === 'locked' ? (
                  <div className={row}>{content}</div>
                ) : (
                  <Link to={paths.lesson(lab, level, mission, n)} className={`${row} transition-[translate] hover:translate-x-1.5`}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        {locked ? (
          <Link data-autofocus to={paths.mission(lab, level, Math.min(current, missionCount(lab, level)))} className={primaryButton}>
            Go to my mission
          </Link>
        ) : (
          <Link data-autofocus to={paths.lesson(lab, level, mission, finished ? 1 : done + 1)} className={primaryButton}>
            <Icon name="play" /> {finished ? 'Play it again' : done ? 'Keep going' : 'Start mission'}
          </Link>
        )}
      </div>
    </Dialog>
  );
}
