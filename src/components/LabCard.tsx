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
  'scene-card relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[30px] bg-deep text-left text-white ' +
  'shadow-[0_8px_0_color-mix(in_oklab,var(--deep)_70%,#000),0_22px_34px_-14px_#0006] transition-transform duration-200 hover:-translate-y-2';

/** The card carries its own lab's colours, whatever screen it is on. */
const colours = ({ theme }: Lab) => ({ '--lab': theme.lab, '--deep': theme.deep, '--accent': theme.accent, '--on': theme.on }) as CSSProperties;

export function OpenLabCard({ lab }: { lab: Lab }) {
  const done = usePortal().labDone(lab.id);
  const total = labLessons(lab.id);
  return (
    <Link to={paths.lab(lab.id)} className={card} style={colours(lab)}>
      <LabScene lab={lab.id} className="aspect-[320/160]" />
      <span className="absolute top-4 left-4 flex h-11 items-center gap-1.5 rounded-full bg-accent px-4 font-display text-lg font-extrabold text-night lg:right-5 lg:left-auto">
        <span className="pt-1">{done ? 'Continue' : 'Start'}</span>
        <Icon name="next" />
      </span>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h2 className="text-3xl font-black">{lab.name}</h2>
        <p>{lab.line}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 pt-2">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-4xl/none font-black text-accent">{done}</span> of {total} lessons done
          </p>
          <p>{lab.missionCounts.length} levels</p>
        </div>
        <ProgressBar done={done} total={total} />
      </div>
    </Link>
  );
}

export function LockedLabCard({ lab, onPress }: { lab: Lab; onPress: () => void }) {
  const total = labLessons(lab.id);
  return (
    <button type="button" onClick={onPress} aria-label={`${lab.name}, locked. ${total} lessons.`} className={`${card} scene-locked group`} style={colours(lab)}>
      <LabScene lab={lab.id} className="aspect-[320/170]" />
      <span className="absolute top-4 right-4 grid size-13 place-items-center rounded-full bg-white text-xl text-deep shadow-[0_5px_0_#0003] group-hover:animate-shake">
        <Icon name="lock" />
      </span>
      <div className="flex w-full flex-1 flex-col gap-2 p-5">
        <h3 className="text-2xl font-black">{lab.name}</h3>
        <p>{lab.line}</p>
        <div className="mt-auto flex flex-wrap justify-between gap-x-4 pt-1">
          <p>0 of {total} lessons done</p>
          <p>{lab.missionCounts.length} levels</p>
        </div>
        <ProgressBar done={0} total={total} />
      </div>
    </button>
  );
}
