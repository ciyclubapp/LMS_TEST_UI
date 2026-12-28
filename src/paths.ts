import type { LabId } from './data/types';

/** Every link in the portal is built here. Change ROOT to mount the portal under another path in the LMS. */
export const ROOT = '';

export const paths = {
  labs: `${ROOT}/labs`,
  progress: `${ROOT}/progress`,
  lab: (lab: LabId) => `${ROOT}/labs/${lab}`,
  studio: (lab: LabId) => `${ROOT}/labs/${lab}/studio`,
  level: (lab: LabId, level: number) => `${ROOT}/labs/${lab}/${level}`,
  mission: (lab: LabId, level: number, mission: number) => `${ROOT}/labs/${lab}/${level}/${mission}`,
  lesson: (lab: LabId, level: number, mission: number, lesson: number) => `${ROOT}/labs/${lab}/${level}/${mission}/${lesson}`,
};
