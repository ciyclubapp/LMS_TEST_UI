import type { Lab, LabTheme } from './types';

/** Colours for screens that belong to no lab: home and my progress. */
export const HOME_THEME: LabTheme = {
  lab: '#0b7fb5', deep: '#07405f', soft: '#dff4ff', accent: '#ffc93c', on: '#ffffff', step: '#0b7fb5',
};

export const LABS: Lab[] = [
  {
    id: 'python',
    name: 'Python Lab',
    line: 'Write real code and make a turtle draw for you.',
    open: true,
    theme: { lab: '#1f6feb', deep: '#0d347f', soft: '#e2edff', accent: '#ffd43b', on: '#ffffff', step: '#1f6feb' },
    levels: [
      { name: 'First Words', goal: 'Talk to the computer and make it talk back.' },
      { name: 'Turtle Trails', goal: 'Draw shapes, stars and patterns with loops.' },
      { name: 'Smart Choices', goal: 'Teach your code to decide what to do.' },
      { name: 'Function Factory', goal: 'Build your own commands and lists.' },
      { name: 'Game Maker', goal: 'Put it all together in games you can share.' },
    ],
    missionCounts: [12, 14, 16, 18, 20],
  },
  {
    id: 'scratch',
    name: 'Scratch Lab',
    line: 'Snap blocks together to make stories and games.',
    open: true,
    theme: { lab: '#ff9a2e', deep: '#7a3300', soft: '#fff0de', accent: '#22b8c7', on: '#331500', step: '#b85200' },
    levels: [
      { name: 'Panda Moves', goal: 'Make the panda walk, spin and dance.' },
      { name: 'Story Time', goal: 'Tell a story with scenes and voices.' },
      { name: 'Catch and Score', goal: 'Make games that count points.' },
      { name: 'Big Adventure', goal: 'Build a game with many worlds.' },
    ],
    missionCounts: [12, 13, 15, 16],
  },
  {
    id: 'web',
    name: 'Web Lab',
    line: 'Build your own pages for the internet.',
    open: false,
    theme: { lab: '#d92b72', deep: '#76103f', soft: '#ffe6f0', accent: '#ffc24b', on: '#ffffff', step: '#d92b72' },
    levels: [],
    missionCounts: [12, 13, 15, 17],
  },
  {
    id: 'robot',
    name: 'Robotics Lab',
    line: 'Give a robot eyes, arms and a job to do.',
    open: false,
    theme: { lab: '#0b8078', deep: '#054642', soft: '#dcf6f3', accent: '#ffb02e', on: '#ffffff', step: '#0b8078' },
    levels: [],
    missionCounts: [12, 14, 15, 16, 18, 20],
  },
  {
    id: 'game',
    name: 'Game Lab',
    line: 'Design heroes, levels and big boss fights.',
    open: false,
    theme: { lab: '#d9342a', deep: '#74120d', soft: '#ffe8e5', accent: '#ffe14d', on: '#ffffff', step: '#d9342a' },
    levels: [],
    missionCounts: [13, 15, 17, 18, 20],
  },
  {
    id: 'ai',
    name: 'AI Lab',
    line: 'Train a computer to see, sort and guess.',
    open: false,
    theme: { lab: '#7446e8', deep: '#371a86', soft: '#efe8ff', accent: '#5ff0c8', on: '#ffffff', step: '#7446e8' },
    levels: [],
    missionCounts: [12, 14, 16],
  },
  {
    id: 'circuit',
    name: 'Circuit Lab',
    line: 'Light bulbs, buzzers and clever switches.',
    open: false,
    theme: { lab: '#317d18', deep: '#1b480c', soft: '#e8f7e0', accent: '#ffe04a', on: '#ffffff', step: '#317d18' },
    levels: [],
    missionCounts: [12, 12, 14, 16],
  },
  {
    id: 'maker',
    name: '3D Maker Lab',
    line: 'Shape an idea on screen, then print it.',
    open: false,
    theme: { lab: '#f7c325', deep: '#5a4000', soft: '#fff6d6', accent: '#e2466f', on: '#2e2100', step: '#8a6200' },
    levels: [],
    missionCounts: [12, 15, 18],
  },
];

export const getLab = (id: string | undefined) => LABS.find((lab) => lab.id === id);
