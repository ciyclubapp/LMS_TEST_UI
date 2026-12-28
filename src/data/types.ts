export type OpenLabId = 'python' | 'scratch';
export type LabId = OpenLabId | 'web' | 'robot' | 'game' | 'ai' | 'circuit' | 'maker';

/** Every colour on a lab's screens comes from these six. */
export interface LabTheme {
  /** Main lab colour */
  lab: string;
  /** Dark shade, for text and shadows */
  deep: string;
  /** Pale page background */
  soft: string;
  /** Buttons, progress and the panda's scarf */
  accent: string;
  /** Text on the main lab colour */
  on: string;
  /** Staircase colour. White text must be readable on it. */
  step: string;
}

export interface Level {
  name: string;
  goal: string;
}

export interface Lab {
  id: LabId;
  name: string;
  line: string;
  theme: LabTheme;
  /** False: the card is shown with a lock. */
  open: boolean;
  levels: Level[];
  /** Missions in each level, 12 to 20. */
  missionCounts: number[];
}

export interface Mission {
  name: string;
  goal: string;
  starterCode?: string;
}

export type LessonKind = 'meet' | 'try' | 'fix' | 'quiz' | 'make';

/** One line the turtle drew: x1, y1, x2, y2, colour, width. */
export type TurtleLine = [number, number, number, number, string, number];

export interface PythonRun {
  source: string;
  output: string;
  lines: TurtleLine[];
  error: { type: string; line: number; message: string } | null;
}

export interface BlocksReport {
  /** The green flag was pressed. */
  ran: boolean;
  count: number;
  has: (type: string) => boolean;
  /** Most blocks found inside one block of this type. */
  inside: (type: string) => number;
  insideHas: (outer: string, inner: string) => boolean;
}

export interface Step<T> {
  label: string;
  done: (result: T) => boolean;
}

interface LessonBase {
  title: string;
  text: string;
}
export interface PythonLesson extends LessonBase {
  type: 'python';
  kind: Exclude<LessonKind, 'quiz'>;
  code: string;
  hint: string;
  steps: Step<PythonRun>[];
}
export interface BlocksLesson extends LessonBase {
  type: 'blocks';
  kind: Exclude<LessonKind, 'quiz'>;
  start: 'steps' | 'runaway' | 'flag' | 'show';
  hint: string;
  steps: Step<BlocksReport>[];
}
export interface QuizLesson extends LessonBase {
  type: 'quiz';
  kind: 'quiz';
  code: string;
  options: string[];
  answer: number;
  why: string;
}
export type Lesson = PythonLesson | BlocksLesson | QuizLesson;

export interface Student {
  name: string;
  ciyId: string;
  centre: string;
}

/** Lessons done, by lab, level number and mission number. */
export type Progress = Partial<Record<LabId, Record<number, Record<number, number>>>>;
