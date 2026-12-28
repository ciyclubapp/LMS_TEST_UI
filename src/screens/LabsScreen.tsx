import { useState } from 'react';
import { Link } from 'react-router-dom';
import { primaryButton } from '../components/buttons';
import { Circuit } from '../components/Circuit';
import { Dialog } from '../components/Dialog';
import { Icon } from '../components/Icon';
import { LockedLabCard, OpenLabCard } from '../components/LabCard';
import { Panda } from '../components/Panda';
import { getMission, labLessons } from '../data/curriculum';
import { getLab, LABS } from '../data/labs';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { usePortal } from '../state/progress';

/** The lab the student is furthest into. */
function useCurrentLab(): OpenLabId {
  const { labDone } = usePortal();
  const open = LABS.filter((lab) => lab.open).map((lab) => lab.id as OpenLabId);
  return open.reduce((best, id) => (labDone(id) > labDone(best) ? id : best));
}

/** Takes the student straight back to the lesson they were on. */
function KeepGoing() {
  const portal = usePortal();
  const id = useCurrentLab();
  const { level, mission, lesson, count } = portal.nextLesson(id);
  return (
    <div className="mt-6 flex w-full max-w-xl flex-wrap items-center gap-x-6 gap-y-4 rounded-3xl bg-white p-5 text-ink">
      <div className="min-w-48 flex-1">
        <p className="text-[15px] text-mute">
          {getLab(id)?.name}, level {level}, mission {mission}
        </p>
        <p className="font-display text-2xl font-bold">{getMission(id, level, mission).name}</p>
        <div className="mt-1.5 flex items-center gap-2 text-[15px]">
          <span className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className={`size-3 rounded-full ${i < lesson - 1 ? 'bg-brand' : i === lesson - 1 ? 'bg-accent' : 'bg-line'}`} />
            ))}
          </span>
          Lesson {lesson} of {count}
        </div>
      </div>
      <Link to={paths.lesson(id, level, mission, lesson)} className={`${primaryButton} max-sm:w-full`}>
        <Icon name="play" /> Keep going
      </Link>
    </div>
  );
}

export function LabsScreen() {
  const { student } = usePortal();
  const [locked, setLocked] = useState<Lab | null>(null);

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-night">
        <Circuit className="text-white/35" />
        <div className="wrap relative flex items-end justify-between gap-6 pt-10 pb-24">
          <div className="flex-1">
            <h1 className="text-[clamp(36px,5vw,64px)] font-bold max-sm:pr-24">Hi {student.name}, let’s code!</h1>
            <KeepGoing />
          </div>
          <Panda className="animate-bob w-24 max-sm:absolute max-sm:top-5 max-sm:right-0 sm:w-44 md:mr-10 md:w-60" />
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="relative z-10 -mt-14 grid gap-7 md:grid-cols-2">
          {LABS.filter((lab) => lab.open).map((lab) => (
            <OpenLabCard key={lab.id} lab={lab} />
          ))}
        </div>
        <h2 className="mt-14 text-3xl font-bold text-strong">Labs to unlock</h2>
        <p className="mt-1 mb-5 text-mute">Your coach opens a new lab when you join it.</p>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {LABS.filter((lab) => !lab.open).map((lab) => (
            <LockedLabCard key={lab.id} lab={lab} onPress={() => setLocked(lab)} />
          ))}
        </div>
      </section>

      {locked && (
        <Dialog labelledBy="locked-title" onClose={() => setLocked(null)}>
          <div className="px-7 py-8 text-center">
            <Panda face="calm" className="animate-bob mx-auto w-40" />
            <h2 id="locked-title" className="mt-3 text-4xl font-bold text-strong">{locked.name} is locked</h2>
            <p className="my-4 text-lg">
              It has {locked.missionCounts.length} levels and {labLessons(locked.id)} lessons waiting for you. Ask your coach to open it.
            </p>
            <button type="button" data-autofocus className={primaryButton} onClick={() => setLocked(null)}>
              Okay
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
