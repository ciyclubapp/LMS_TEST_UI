import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Panda } from '../components/Panda';
import { ProgressBar } from '../components/ProgressBar';
import { SpeechBubble } from '../components/SpeechBubble';
import { BADGES } from '../data/badges';
import { labLessons, levelLessons } from '../data/curriculum';
import { getLab, LABS } from '../data/labs';
import type { LabTheme } from '../data/types';
import { paths } from '../paths';
import { plural } from '../state/pandaTalk';
import { usePortal } from '../state/progress';

const colours = (theme: LabTheme) => ({ '--lab': theme.lab, '--deep': theme.deep, '--accent': theme.accent, '--on': theme.on }) as CSSProperties;
const HEXAGON = '[clip-path:polygon(50%_0,94%_25%,94%_75%,50%_100%,6%_75%,6%_25%)]';

export function ProgressScreen() {
  const portal = usePortal();
  const earned = BADGES.filter((b) => portal.missionDone(b.lab, b.level, b.mission));
  const next = BADGES.find((b) => !earned.includes(b));

  return (
    <div className="wrap pt-6 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h1 className="py-4 text-[clamp(34px,4.8vw,58px)] font-black text-strong">Look how far you are!</h1>
        <div className="flex items-end gap-5">
          <SpeechBubble
            title={`${plural(earned.length, 'badge')} already!`}
            text={next ? `Next one: ${next.name}.` : 'You have them all.'}
            tail="right"
            className="mb-6"
          />
          <Panda pose="cheer" className="w-28" />
        </div>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        {LABS.filter((lab) => lab.open).map((lab) => (
          <Link key={lab.id} to={paths.lab(lab.id)} style={colours(lab.theme)} className="block rounded-[28px] bg-lab p-6 text-on transition-[translate] hover:-translate-y-1">
            <h2 className="text-3xl font-black">{lab.name}</h2>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-5xl font-black">{portal.labDone(lab.id)}</span> of {labLessons(lab.id)} lessons done
            </p>
            <ul className="mt-4 grid gap-3">
              {lab.levels.map((level, i) => {
                const done = portal.levelDone(lab.id, i + 1);
                const total = levelLessons(lab.id, i + 1);
                return (
                  <li key={level.name} className="grid grid-cols-[minmax(0,140px)_1fr_auto] items-center gap-3 text-[15px] font-extrabold">
                    <span>{level.name}</span>
                    <ProgressBar done={done} total={total} fill="bg-white" />
                    <span className="min-w-13 text-right">{done}/{total}</span>
                  </li>
                );
              })}
            </ul>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 mb-5 text-3xl font-extrabold text-strong">My badges</h2>
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-4">
        {BADGES.map((badge) => {
          const has = earned.includes(badge);
          const lab = getLab(badge.lab);
          return (
            <li key={badge.name} style={lab && colours(lab.theme)} className="group grid justify-items-center gap-1 text-center">
              <span className={`grid size-28 place-items-center text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${HEXAGON} ${has ? 'bg-deep' : 'bg-[light-dark(#aab6c8,#3a465c)]'}`}>
                <span className={`grid size-22 place-items-center ${HEXAGON} ${has ? 'bg-lab text-on' : 'bg-[light-dark(#d4dce8,#28334a)] text-[light-dark(#56637a,#94a2bb)]'}`}>
                  <Icon name={!has ? 'lock' : badge.lab === 'python' ? 'code' : 'make'} />
                </span>
              </span>
              <strong className="mt-1 font-display text-lg/tight font-extrabold">{badge.name}</strong>
              <span className="text-sm/snug text-mute">{has ? 'You earned it' : badge.how}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
