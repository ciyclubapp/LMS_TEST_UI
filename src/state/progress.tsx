import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { labLessons, lessonCount, levelLessons, missionCount } from '../data/curriculum';
import { getLab, LABS } from '../data/labs';
import type { LabId, Progress, Student } from '../data/types';

/** "auto" reads the mood from progress. The other two are for reviewing the design. */
export type PandaMood = 'auto' | 'good' | 'push';

const STARS_PER_LESSON = 5;

export function readProgress(progress: Progress) {
  const lessonsDone = (lab: LabId, level: number, mission: number) => progress[lab]?.[level]?.[mission] ?? 0;
  const missionDone = (lab: LabId, level: number, mission: number) =>
    lessonsDone(lab, level, mission) >= lessonCount(lab, level, mission);

  const levelDone = (lab: LabId, level: number) => {
    let total = 0;
    for (let m = 1; m <= missionCount(lab, level); m++) total += lessonsDone(lab, level, m);
    return total;
  };
  const labDone = (lab: LabId) =>
    (getLab(lab)?.missionCounts ?? []).reduce((total, _, i) => total + levelDone(lab, i + 1), 0);

  /** The first mission that is not finished. One past the last mission when the level is complete. */
  const currentMission = (lab: LabId, level: number) => {
    const count = missionCount(lab, level);
    for (let m = 1; m <= count; m++) if (!missionDone(lab, level, m)) return m;
    return count + 1;
  };
  /** The highest level that is open. */
  const currentLevel = (lab: LabId) => {
    const levels = getLab(lab)?.missionCounts.length ?? 0;
    for (let v = 1; v <= levels; v++) if (levelDone(lab, v) < levelLessons(lab, v)) return v;
    return levels;
  };
  /** Where "Keep going" leads. */
  const nextLesson = (lab: LabId) => {
    const level = currentLevel(lab);
    const mission = Math.min(currentMission(lab, level), missionCount(lab, level));
    const count = lessonCount(lab, level, mission);
    const lesson = Math.min(lessonsDone(lab, level, mission) + 1, count);
    return { level, mission, lesson, count };
  };

  const stars = STARS_PER_LESSON * LABS.filter((lab) => lab.open).reduce((n, lab) => n + labDone(lab.id), 0);

  return { lessonsDone, missionDone, levelDone, labDone, currentMission, currentLevel, nextLesson, stars, labLessons };
}

interface PortalState extends ReturnType<typeof readProgress> {
  student: Student;
  mood: PandaMood;
  finishLesson: (lab: LabId, level: number, mission: number, lesson: number) => void;
  onSignOut?: () => void;
}

const PortalContext = createContext<PortalState | null>(null);

export function usePortal() {
  const state = useContext(PortalContext);
  if (!state) throw new Error('usePortal must be used inside StudentPortal');
  return state;
}

export interface LessonDone {
  lab: LabId;
  level: number;
  mission: number;
  lesson: number;
}

interface ProviderProps {
  student: Student;
  initialProgress: Progress;
  mood: PandaMood;
  onLessonDone?: (done: LessonDone, progress: Progress) => void;
  onSignOut?: () => void;
  children: ReactNode;
}

export function PortalProvider({ student, initialProgress, mood, onLessonDone, onSignOut, children }: ProviderProps) {
  const [progress, setProgress] = useState(initialProgress);

  const finishLesson = useCallback(
    (lab: LabId, level: number, mission: number, lesson: number) => {
      if (lesson <= (progress[lab]?.[level]?.[mission] ?? 0)) return;
      const next: Progress = {
        ...progress,
        [lab]: { ...progress[lab], [level]: { ...progress[lab]?.[level], [mission]: lesson } },
      };
      setProgress(next);
      onLessonDone?.({ lab, level, mission, lesson }, next);
    },
    [progress, onLessonDone],
  );

  const value = useMemo(
    () => ({ ...readProgress(progress), student, mood, finishLesson, onSignOut }),
    [progress, student, mood, finishLesson, onSignOut],
  );
  return <PortalContext value={value}>{children}</PortalContext>;
}
