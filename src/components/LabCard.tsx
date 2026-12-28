import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { labLessons } from '../data/curriculum';
import type { Lab } from '../data/types';
import { paths } from '../paths';
import { usePortal } from '../state/progress';
import { Icon } from './Icon';
import { LabScene } from './LabScene';
import { ProgressBar } from './ProgressBar';

const card =
  'relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[28px] bg-white text-left text-night shadow-[0_8px_0_var(--lab)] transition-[translate] duration-200 hover:-translate-y-1.5';

/** The card carries its own lab's colours, whatever screen it is on. */
const colours = ({ theme }: Lab) => ({ '--lab': theme.lab, '--deep': theme.deep }) as CSSProperties;

export function OpenLabCard({ lab }: { lab: Lab }) {
  const done = usePortal().labDone(lab.id);
  const total = labLessons(lab.id);
  return (
    <Link to={paths.lab(lab.id)} className={card} style={colours(lab)}>
      <LabScene lab={lab.id} className="aspect-[320/150]" />
      <div className="flex flex-1 flex-col gap-1 p-6">
        <h2 className="text-3xl font-bold text-deep">{lab.name}</h2>
        <p>{lab.line}</p>
        <p className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="font-display text-4xl/none font-bold text-deep">{done}</span> of {total} lessons done
        </p>
        <ProgressBar done={done} total={total} fill="bg-lab" className="mt-1 text-lab" />
      </div>
    </Link>
  );
}

export function LockedLabCard({ lab, onPress }: { lab: Lab; onPress: () => void }) {
  const total = labLessons(lab.id);
  return (
    <button type="button" onClick={onPress} aria-label={`${lab.name}, locked. 0 of ${total} lessons done.`} className={`${card} scene-locked group`} style={colours(lab)}>
      <LabScene lab={lab.id} className="aspect-[320/150]" />
      <span className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-white text-lg text-deep group-hover:animate-shake">
        <Icon name="lock" />
      </span>
      <div className="flex w-full flex-1 flex-col gap-1 p-5">
        <h3 className="text-2xl font-bold text-deep">{lab.name}</h3>
        <p>{lab.line}</p>
        <p className="mt-auto pt-2 text-mute">0 of {total} lessons done</p>
      </div>
    </button>
  );
}
