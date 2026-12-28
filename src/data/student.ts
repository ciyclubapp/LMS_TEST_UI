import type { Progress, Student } from './types';
import { lessonCount } from './curriculum';

// Sample content. The name, the CIY ID and the progress are made up.
export const SAMPLE_STUDENT: Student = { name: 'Naqib', ciyId: '6031024', centre: 'Kuala Lumpur centre' };

/** Python: level 1 done, level 2 up to mission 9. Scratch: just started. */
export function sampleProgress(): Progress {
  const python: Record<number, Record<number, number>> = { 1: {}, 2: {} };
  for (let m = 1; m <= 12; m++) python[1][m] = lessonCount('python', 1, m);
  for (let m = 1; m <= 8; m++) python[2][m] = lessonCount('python', 2, m);
  python[2][9] = 2;
  const scratch = { 1: { 1: lessonCount('scratch', 1, 1), 2: lessonCount('scratch', 1, 2), 3: 1 } };
  return { python, scratch };
}
