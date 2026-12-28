import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { lessonCount, levelLessons, missionCount } from '../data/curriculum';
import { getLab } from '../data/labs';
import type { LabId, Progress, Student } from '../data/types';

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

  return { lessonsDone, missionDone, levelDone, labDone, currentMission, currentLevel, nextLesson };
}

interface PortalState extends ReturnType<typeof readProgress> {
  student: Student;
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
  onLessonDone?: (done: LessonDone, progress: Progress) => void;
  onSignOut?: () => void;
  children: ReactNode;
}

export function PortalProvider({ student, initialProgress, onLessonDone, onSignOut, children }: ProviderProps) {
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
    () => ({ ...readProgress(progress), student, finishLesson, onSignOut }),
    [progress, student, finishLesson, onSignOut],
  );
  return <PortalContext value={value}>{children}</PortalContext>;
}
