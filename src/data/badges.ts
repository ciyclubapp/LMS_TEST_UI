import type { OpenLabId } from './types';

export interface Badge {
  name: string;
  how: string;
  lab: OpenLabId;
  level: number;
  mission: number;
}

export const BADGES: Badge[] = [
  { name: 'First program', how: 'Finish Python mission 1', lab: 'python', level: 1, mission: 1 },
  { name: 'Chat robot', how: 'Finish Python level 1', lab: 'python', level: 1, mission: 12 },
  { name: 'Loop hero', how: 'Finish Loop the loop', lab: 'python', level: 2, mission: 3 },
  { name: 'Star maker', how: 'Finish Star maker', lab: 'python', level: 2, mission: 9 },
  { name: 'Turtle artist', how: 'Finish Python level 2', lab: 'python', level: 2, mission: 14 },
  { name: 'Block starter', how: 'Finish Hello, panda', lab: 'scratch', level: 1, mission: 1 },
  { name: 'Party panda', how: 'Finish Dance party', lab: 'scratch', level: 1, mission: 3 },
  { name: 'Showtime', how: 'Finish Scratch level 1', lab: 'scratch', level: 1, mission: 12 },
];
