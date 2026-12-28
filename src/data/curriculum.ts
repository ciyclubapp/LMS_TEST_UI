import { getLab } from './labs';
import { WRITTEN_LESSONS } from './lessons';
import { MISSIONS } from './missions';
import type { LabId, Lesson, LessonKind, Mission, OpenLabId } from './types';

export const LESSON_KINDS: Record<LessonKind, string> = {
  meet: 'Discover',
  try: 'Practise',
  fix: 'Fix the bug',
  quiz: 'Quick quiz',
  make: 'Challenge',
};

const key = (lab: LabId, level: number, mission: number) => `${lab}-${level}-${mission}`;

/** Lessons in one mission. Missions that are not written yet get a steady sample count of 3 to 5. */
export const lessonCount = (lab: LabId, level: number, mission: number) =>
  WRITTEN_LESSONS[key(lab, level, mission)]?.length ?? 3 + ((level * 3 + mission * 7 + lab.length) % 3);

export const missionCount = (lab: LabId, level: number) => getLab(lab)?.missionCounts[level - 1] ?? 0;

export function levelLessons(lab: LabId, level: number) {
  let total = 0;
  for (let m = 1; m <= missionCount(lab, level); m++) total += lessonCount(lab, level, m);
  return total;
}

export const labLessons = (lab: LabId) =>
  (getLab(lab)?.missionCounts ?? []).reduce((total, _, i) => total + levelLessons(lab, i + 1), 0);

export const getMission = (lab: OpenLabId, level: number, mission: number): Mission => MISSIONS[lab][level - 1][mission - 1];

/** A written lesson if there is one, else a sample built from the mission's starter code. */
export function getLesson(lab: OpenLabId, level: number, mission: number, lesson: number): Lesson {
  const written = WRITTEN_LESSONS[key(lab, level, mission)];
  if (written) return written[lesson - 1];

  const { name, goal, starterCode } = getMission(lab, level, mission);
  const count = lessonCount(lab, level, mission);
  const kind = lesson === 1 ? 'meet' : lesson === count ? 'make' : 'try';
  const title = {
    meet: 'See it work',
    try: ['Change one thing', 'Change two things', 'Try it faster'][lesson - 2] ?? 'Practise',
    make: 'Make it yours',
  }[kind];
  const run = lab === 'scratch' ? 'press the flag' : 'run it';
  const text = {
    meet: `${goal} Run the example first.`,
    try: `Change something in the example, then ${run} again. What is different?`,
    make: 'Use the idea from this mission to make something new.',
  }[kind];

  if (lab === 'scratch') {
    return {
      type: 'blocks', kind, title, text: kind === 'meet' ? goal : text, start: 'steps',
      hint: 'Drag a block from the left and snap it under another block.',
      steps: [
        { label: 'Use 3 blocks or more', done: (r) => r.count >= 3 },
        { label: 'Press the green flag', done: (r) => r.ran },
      ],
    };
  }

  const code = `${starterCode ?? `print("${name}")`}\n`;
  return {
    type: 'python', kind, title, text, code,
    hint: 'Change a number, a word or a colour. Small changes are easy to undo.',
    steps: kind === 'meet'
      ? [{ label: 'Run the code', done: (r) => !r.error }]
      : [
          { label: 'Change the code', done: (r) => r.source.trim() !== code.trim() },
          { label: 'Run it with no errors', done: (r) => !r.error },
        ],
  };
}
