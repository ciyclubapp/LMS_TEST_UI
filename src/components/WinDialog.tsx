import { Link } from 'react-router-dom';
import { getLesson, getMission, lessonCount, missionCount } from '../data/curriculum';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { plural } from '../state/pandaTalk';
import { usePortal } from '../state/progress';
import { primaryButton, quietButton } from './buttons';
import { Confetti } from './Confetti';
import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { Panda } from './Panda';

interface Props {
  lab: Lab & { id: OpenLabId };
  level: number;
  mission: number;
  lesson: number;
  /** False when the student had finished this lesson before. */
  isNew: boolean;
  onStay: () => void;
}

export function WinDialog({ lab, level, mission, lesson, isNew, onStay }: Props) {
  const { student } = usePortal();
  const lessons = lessonCount(lab.id, level, mission);
  const missionOver = lesson >= lessons;
  const levelOver = missionOver && mission >= missionCount(lab.id, level);
  const labOver = levelOver && level >= lab.levels.length;

  let title = `Well done, ${student.name}!`;
  let text = `${plural(lessons - lesson, 'lesson')} left in this mission.`;
  let next = { to: paths.lesson(lab.id, level, mission, lesson + 1), label: 'Next lesson' };
  if (missionOver) {
    title = 'Mission complete!';
    text = `You finished ${getMission(lab.id, level, mission).name}.`;
    next = { to: paths.mission(lab.id, level, mission + 1), label: 'Next mission' };
  }
  if (levelOver) {
    title = labOver ? `You finished ${lab.name}!` : 'Level complete!';
    text = labOver ? 'Every level is done. What a climb!' : `Level ${level + 1} is open.`;
    next = { to: paths.lab(lab.id), label: 'See my levels' };
  }
  if (!missionOver) {
    const nextTitle = getLesson(lab.id, level, mission, lesson + 1).title;
    text += ` Next: ${nextTitle}${/[?!.]$/.test(nextTitle) ? '' : '.'}`;
  }

  return (
    <Dialog labelledBy="win-title" onClose={onStay}>
      <div className="relative overflow-hidden px-7 py-8 text-center">
        <Panda pose="cheer" className="animate-bob mx-auto w-44 [animation-duration:0.8s]" />
        <h2 id="win-title" className="mt-3 text-4xl font-black text-strong">{title}</h2>
        <p className="mt-2 mb-5 text-lg">{text}</p>
        {isNew && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-deep px-5 pt-2.5 pb-1.5 font-display text-xl font-extrabold text-white">
            <Icon name="star" className="text-accent" /> 5 new stars
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3.5">
          <Link data-autofocus to={next.to} className={primaryButton}>
            {next.label} <Icon name="next" />
          </Link>
          <button type="button" className={quietButton} onClick={onStay}>Stay here</button>
        </div>
      </div>
      <Confetti />
    </Dialog>
  );
}
