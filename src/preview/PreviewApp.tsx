import { useState } from 'react';
import { HashRouter, MemoryRouter } from 'react-router-dom';
import { primaryButton } from '../components/buttons';
import { Dialog } from '../components/Dialog';
import { SAMPLE_STUDENT, sampleProgress } from '../data/student';
import type { Progress } from '../data/types';
import { StudentPortal } from '../StudentPortal';

const PROGRESS = 'ciy-portal:progress';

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

/** Runs the portal with sample data. The LMS uses StudentPortal instead and never loads this file. */
export function PreviewApp() {
  const [progress] = useState(load);
  const [signedOut, setSignedOut] = useState(false);
  return (
    <Router>
      <StudentPortal student={SAMPLE_STUDENT} progress={progress} onLessonDone={(_, next) => save(next)} onSignOut={() => setSignedOut(true)} />
      {signedOut && (
        <div className="portal">
          <Dialog labelledBy="signed-out" onClose={() => setSignedOut(false)}>
            <div className="grid justify-items-start gap-4 p-7 font-sans font-bold">
              <h2 id="signed-out" className="text-3xl font-bold">Sign out</h2>
              <p>In the LMS, this button goes back to the sign-in page.</p>
              <button type="button" data-autofocus onClick={() => setSignedOut(false)} className={primaryButton}>Okay</button>
            </div>
          </Dialog>
        </div>
      )}
    </Router>
  );
}
