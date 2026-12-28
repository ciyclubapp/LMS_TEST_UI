import { useState } from 'react';
import { HashRouter, Link, MemoryRouter } from 'react-router-dom';
import { Dialog } from '../components/Dialog';
import { SAMPLE_STUDENT, sampleProgress } from '../data/student';
import type { Progress } from '../data/types';
import { paths } from '../paths';
import type { PandaMood } from '../state/progress';
import { StudentPortal } from '../StudentPortal';

const STORE = 'ciy-portal:';
const PROGRESS = `${STORE}progress`;

function load(): Progress {
  try {
    const saved = localStorage.getItem(PROGRESS);
    if (saved) return JSON.parse(saved) as Progress;
  } catch {
    // Fall through to the sample.
  }
  return sampleProgress();
}
function save(progress: Progress) {
  try {
    localStorage.setItem(PROGRESS, JSON.stringify(progress));
  } catch {
    // The preview still works without storage.
  }
}

// A preview inside another page can't use the address bar: build it with VITE_ROUTER=memory.
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : HashRouter;

const SCREENS: [string, string][] = [
  ['Choose a lab', paths.labs],
  ['Python levels', paths.lab('python')],
  ['Python missions', paths.level('python', 2)],
  ['One mission', paths.mission('python', 2, 9)],
  ['Python lesson', paths.lesson('python', 2, 9, 3)],
  ['Code studio', paths.studio('python')],
  ['Scratch levels', paths.lab('scratch')],
  ['Scratch missions', paths.level('scratch', 1)],
  ['Scratch lesson', paths.lesson('scratch', 1, 3, 2)],
  ['Block studio', paths.studio('scratch')],
  ['My progress', paths.progress],
];
const MOODS: [string, PandaMood][] = [
  ['From progress', 'auto'],
  ['Doing well', 'good'],
  ['Needs a push', 'push'],
];

/** Runs the portal with sample data. The LMS uses StudentPortal instead and never loads this file. */
export function PreviewApp() {
  const [mood, setMood] = useState<PandaMood>('auto');
  const [progress, setProgress] = useState(load);
  const [round, setRound] = useState(0);
  const [open, setOpen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);

  const startOver = () => {
    try {
      Object.keys(localStorage).filter((key) => key.startsWith(STORE)).forEach((key) => localStorage.removeItem(key));
    } catch {
      // Nothing was stored.
    }
    setProgress(sampleProgress());
    setRound(round + 1);
    setOpen(false);
  };
  const button = 'flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-left leading-tight hover:bg-[#3b4d70]';

  return (
    <Router>
      <div className="[--portal-height:calc(100dvh-44px)]">
        <StudentPortal key={round} student={SAMPLE_STUDENT} progress={progress} mood={mood} onLessonDone={(_, next) => save(next)} onSignOut={() => setSignedOut(true)} />
      </div>

      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} className="relative z-40 bg-night font-sans text-sm font-bold text-white">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center px-4 [&::-webkit-details-marker]:hidden">Design preview with sample data. Show all screens</summary>
        <div className="absolute bottom-full left-1/2 grid w-[min(480px,100vw)] -translate-x-1/2 gap-2 rounded-t-2xl bg-night p-3">
          <p className="px-1 text-[#c4cede]">Students never see this box. All names and progress are samples.</p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {SCREENS.map(([name, to]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className={`${button} bg-[#2a374d]`}>{name}</Link>
            ))}
          </div>
          <p className="px-1 pt-1 text-[#c4cede]">Panda mood</p>
          <div className="grid grid-cols-3 gap-1.5">
            {MOODS.map(([name, value]) => (
              <button key={value} type="button" aria-pressed={mood === value} onClick={() => setMood(value)} className={`${button} ${mood === value ? 'bg-[#0b7fb5]' : 'bg-[#2a374d]'}`}>{name}</button>
            ))}
          </div>
          <button type="button" onClick={startOver} className={`${button} bg-[#2a374d]`}>Start over with the sample progress</button>
        </div>
      </details>

      {signedOut && (
        <div className="portal">
          <Dialog labelledBy="signed-out" onClose={() => setSignedOut(false)}>
            <div className="grid justify-items-start gap-4 p-7 font-sans font-bold">
              <h2 id="signed-out" className="text-3xl font-black">Sign out</h2>
              <p>In the LMS, this button goes back to the sign-in page.</p>
              <button type="button" data-autofocus onClick={() => setSignedOut(false)} className="min-h-12 cursor-pointer rounded-2xl bg-night px-6 text-white">Okay</button>
            </div>
          </Dialog>
        </div>
      )}
    </Router>
  );
}
