import { lazy, Suspense, useEffect, useLayoutEffect, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { Navigate, Route, Routes, useLocation, useParams, type Location } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { lessonCount, missionCount } from './data/curriculum';
import { getLab, HOME_THEME } from './data/labs';
import type { Lab, OpenLabId, Progress, Student } from './data/types';
import { paths, ROOT } from './paths';
import { LabScreen } from './screens/LabScreen';
import { LabsScreen } from './screens/LabsScreen';
import { LevelScreen } from './screens/LevelScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { PortalProvider, usePortal, type LessonDone, type PandaMood } from './state/progress';

// The editors are large, so they load only when a student opens one.
const LessonScreen = lazy(() => import('./screens/LessonScreen'));
const StudioScreen = lazy(() => import('./screens/StudioScreen'));

export interface StudentPortalProps {
  student: Student;
  progress: Progress;
  onLessonDone?: (done: LessonDone, progress: Progress) => void;
  onSignOut?: () => void;
  /** For reviewing the design. Leave it out in the LMS. */
  mood?: PandaMood;
}

export function StudentPortal({ student, progress, onLessonDone, onSignOut, mood = 'auto' }: StudentPortalProps) {
  return (
    <PortalProvider student={student} initialProgress={progress} mood={mood} onLessonDone={onLessonDone} onSignOut={onSignOut}>
      <Frame />
    </PortalProvider>
  );
}

const labIn = (location: Location) => getLab(location.pathname.slice(ROOT.length).split('/')[2]);

/** Follows the address. When the lab changes, the new colours spread from the spot that was pressed. */
function useShownLocation() {
  const location = useLocation();
  const [shown, setShown] = useState(location);

  useEffect(() => {
    const remember = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--press-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--press-y', `${e.clientY}px`);
    };
    addEventListener('pointerdown', remember, true);
    return () => removeEventListener('pointerdown', remember, true);
  }, []);

  useLayoutEffect(() => {
    if (location === shown) return;
    const newLab = labIn(location)?.id !== labIn(shown)?.id;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (newLab && !calm && document.startViewTransition) {
      const change = document.startViewTransition(() => flushSync(() => setShown(location)));
      // A fast second press skips the animation. The new screen still shows.
      change.ready.catch(() => {});
    } else {
      setShown(location);
    }
  }, [location, shown]);

  return shown;
}

function Frame() {
  const location = useShownLocation();
  const lab = labIn(location);
  const theme = lab?.open ? lab.theme : HOME_THEME;
  const style = Object.fromEntries(Object.entries(theme).map(([name, colour]) => [`--${name}`, colour])) as CSSProperties;

  // A mission opens over its level, so only a new screen scrolls to the top.
  const [, , labId, level, , lesson] = location.pathname.slice(ROOT.length).split('/');
  const screen = [location.pathname.slice(ROOT.length).split('/')[1], labId, level, lesson && location.pathname].join();
  useEffect(() => {
    scrollTo(0, 0);
  }, [screen]);

  return (
    <div className="portal flex min-h-(--portal-height,100dvh) flex-col bg-page font-sans text-base font-bold text-ink" style={style}>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }} className="sr-only z-50 bg-white p-3 text-night focus:not-sr-only focus:absolute">
        Skip to the page
      </a>
      <Navbar onProgressPage={location.pathname === paths.progress} />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Suspense fallback={<p className="wrap py-10 text-mute">Getting things ready…</p>}>
          <Routes location={location}>
            <Route path={paths.labs} element={<LabsScreen />} />
            <Route path={paths.progress} element={<ProgressScreen />} />
            <Route path={`${ROOT}/labs/:lab`} element={<LabRoute />} />
            <Route path={`${ROOT}/labs/:lab/studio`} element={<LabRoute studio />} />
            <Route path={`${ROOT}/labs/:lab/:level/:mission?/:lesson?`} element={<LabRoute />} />
            <Route path="*" element={<Navigate to={paths.labs} replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

/** Checks the address, so a link to something locked goes to the nearest open screen. */
function LabRoute({ studio = false }: { studio?: boolean }) {
  const params = useParams();
  const portal = usePortal();
  const lab = getLab(params.lab);
  if (!lab?.open) return <Navigate to={paths.labs} replace />;
  const id = lab.id as OpenLabId;
  const openLab = lab as Lab & { id: OpenLabId };
  if (studio) return <StudioScreen key={id} lab={openLab} />;

  const [level, mission, lesson] = [params.level, params.mission, params.lesson].map(Number);
  if (!params.level) return <LabScreen key={id} lab={openLab} />;
  if (!(level >= 1 && level <= portal.currentLevel(id))) return <Navigate to={paths.lab(id)} replace />;
  if (params.mission && !(mission >= 1 && mission <= missionCount(id, level))) return <Navigate to={paths.level(id, level)} replace />;
  if (params.lesson) {
    const open =
      lesson >= 1 && lesson <= lessonCount(id, level, mission) &&
      mission <= portal.currentMission(id, level) && lesson <= portal.lessonsDone(id, level, mission) + 1;
    if (!open) return <Navigate to={paths.mission(id, level, mission)} replace />;
    return <LessonScreen key={`${id}-${level}-${mission}-${lesson}`} lab={openLab} level={level} mission={mission} lesson={lesson} />;
  }
  return <LevelScreen key={`${id}-${level}`} lab={openLab} level={level} openMission={params.mission ? mission : undefined} />;
}
