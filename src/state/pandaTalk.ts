import { missionCount } from '../data/curriculum';
import type { OpenLabId } from '../data/types';
import type { PandaFace, PandaPose } from '../components/Panda';
import type { usePortal } from './progress';

export interface PandaTalk {
  face: PandaFace;
  pose: PandaPose;
  title: string;
  text?: string;
  /** A push is shown in the accent colour so it stands out. */
  push?: boolean;
}

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** What Pixel says on the lab and level screens. Pixel cheers good progress and encourages a slow start. */
export function talkAbout(portal: ReturnType<typeof usePortal>, lab: OpenLabId, level: number, screen: 'lab' | 'level'): PandaTalk {
  const { name } = portal.student;
  const mission = portal.currentMission(lab, level);
  const left = missionCount(lab, level) - mission + 1;
  if (left <= 0) return { face: 'happy', pose: 'cheer', title: `You finished it, ${name}!`, text: 'Every mission is done.' };

  const slowStart = level === portal.currentLevel(lab) && level === 1 && portal.levelDone(lab, level) < 12;
  const needsPush = portal.mood === 'push' || (portal.mood === 'auto' && slowStart);
  if (needsPush) {
    return {
      face: 'push', pose: 'fist', push: true,
      title: `Hey, ${name}, you can do it!`,
      text: screen === 'level' ? `Try mission ${mission} today.` : 'One small lesson is a great start.',
    };
  }
  return {
    face: 'happy', pose: 'stand',
    title: screen === 'level' ? `Great climbing, ${name}!` : `Looking good, ${name}!`,
    text: `Only ${plural(left, 'mission')} to the top.`,
  };
}
