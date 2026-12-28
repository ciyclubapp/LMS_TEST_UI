import type { Lesson, PythonRun } from './types';

const star = (turn: number) => `import turtle

t = turtle.Turtle()
t.color("orange")
t.pensize(4)

for point in range(5):
    t.forward(180)
    t.right(${turn})
`;

const drewLines = (r: PythonRun, n: number) => r.lines.length === n;
const colourCount = (r: PythonRun) => new Set(r.lines.map((line) => line[4])).size;
/** The last line ends where the first one began. */
const isClosed = ({ lines }: PythonRun) => {
  if (!lines.length) return false;
  const first = lines[0];
  const last = lines[lines.length - 1];
  return Math.hypot(first[0] - last[2], first[1] - last[3]) < 3;
};

/** Lessons written in full, by lab-level-mission. Every other mission uses the samples in curriculum.ts. */
export const WRITTEN_LESSONS: Record<string, Lesson[]> = {
  'python-2-9': [
    {
      type: 'python', kind: 'meet', title: 'Meet the star', code: star(144),
      text: 'A star is only five lines. After each line the turtle makes one big turn. Run the code and watch.',
      hint: 'Press the Run button.',
      steps: [
        { label: 'Run the code', done: (r) => r.lines.length > 0 },
        { label: 'The turtle draws 5 lines', done: (r) => drewLines(r, 5) },
      ],
    },
    {
      type: 'python', kind: 'try', title: 'Paint it your way', code: star(144),
      text: 'This star is orange and thin. Make it look like yours.',
      hint: 'Change "orange" to "deeppink", and pensize(4) to pensize(12).',
      steps: [
        { label: 'Pick a new colour', done: (r) => r.lines.length > 0 && r.lines[0][4] !== 'orange' },
        { label: 'Make the line thicker than 4', done: (r) => r.lines.length > 0 && r.lines[0][5] > 4 },
      ],
    },
    {
      type: 'python', kind: 'fix', title: 'The broken star', code: star(140),
      text: 'Oh no, this star does not close! One number in the code is wrong. Can you find it and fix it?',
      hint: 'Look at t.right(140). A full star turns 720 degrees. Share 720 between 5 points.',
      steps: [
        { label: 'Draw 5 lines', done: (r) => drewLines(r, 5) },
        { label: 'The last line meets the first line', done: (r) => drewLines(r, 5) && isClosed(r) },
      ],
    },
    {
      type: 'quiz', kind: 'quiz', title: 'How many times?',
      text: 'Read the code. How many times will Python say "twinkle"?',
      code: 'for star in range(3):\n    print("twinkle")\nprint("goodnight")',
      options: ['2 times', '3 times', '4 times', 'It never stops'],
      answer: 1,
      why: 'range(3) counts 0, 1, 2. That is three turns of the loop.',
    },
    {
      type: 'python', kind: 'make', title: 'Super star',
      code: 'import turtle\n\nt = turtle.Turtle()\nt.speed(8)\nt.pensize(4)\n\n# Try 9 points with a turn of 160\n',
      text: 'Now make a star with more points. Use at least two colours.',
      hint: 'for point in range(9):\n    t.color("gold" if point % 2 else "deeppink")\n    t.forward(180)\n    t.right(160)',
      steps: [
        { label: 'Draw 8 lines or more', done: (r) => r.lines.length >= 8 },
        { label: 'Use 2 colours or more', done: (r) => colourCount(r) > 1 },
        { label: 'Finish where you started', done: (r) => r.lines.length >= 8 && isClosed(r) },
      ],
    },
  ],
  'scratch-1-3': [
    {
      type: 'blocks', kind: 'meet', title: 'First steps', start: 'steps',
      text: 'This panda knows two moves. Press the green flag to see them.',
      hint: 'The green flag is above the stage.',
      steps: [{ label: 'Press the green flag', done: (r) => r.ran }],
    },
    {
      type: 'blocks', kind: 'try', title: 'Dance on repeat', start: 'steps',
      text: 'Two moves are not a dance yet. Put them inside a repeat block so the panda keeps dancing.',
      hint: 'Open Control. Drop repeat under the green flag, then drag the two moves inside it.',
      steps: [
        { label: 'Use a repeat block', done: (r) => r.has('c_repeat') },
        { label: 'Put 2 moves inside it', done: (r) => r.inside('c_repeat') >= 2 },
        { label: 'Press the green flag', done: (r) => r.ran },
      ],
    },
    {
      type: 'blocks', kind: 'fix', title: 'Come back, panda!', start: 'runaway',
      text: 'The panda dances right off the stage. Add one block so it turns around at the edge.',
      hint: 'Open Motion and look for "if on edge, bounce". It goes inside forever.',
      steps: [
        { label: 'Add the bounce block', done: (r) => r.has('m_bounce') },
        { label: 'Put it inside forever', done: (r) => r.insideHas('c_forever', 'm_bounce') },
        { label: 'Press the green flag', done: (r) => r.ran },
      ],
    },
    {
      type: 'blocks', kind: 'make', title: 'Dance party', start: 'flag',
      text: 'Make a dance with colour and music. Your panda, your rules.',
      hint: 'Try repeat 10 with next colour, play note and turn inside.',
      steps: [
        { label: 'Use repeat or forever', done: (r) => r.has('c_repeat') || r.has('c_forever') },
        { label: 'Add colour or size', done: (r) => r.has('l_colour') || r.has('l_size') },
        { label: 'Play a note', done: (r) => r.has('s_note') },
        { label: 'Press the green flag', done: (r) => r.ran },
      ],
    },
  ],
};
