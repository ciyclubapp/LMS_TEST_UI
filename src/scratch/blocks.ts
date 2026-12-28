import type * as BlocklyNS from 'blockly';

export const NOTES: Record<string, number> = { C: 262, D: 294, E: 330, F: 349, G: 392, A: 440, B: 494, 'high C': 523 };
export const SCENES = ['meadow', 'night', 'stage', 'space', 'beach'] as const;
export type SceneName = (typeof SCENES)[number];

type Json = Record<string, unknown>;
type Style = 'events' | 'motion' | 'looks' | 'sound' | 'control' | 'maths' | 'score';

const number = (name: string) => ({ type: 'input_value', name, check: 'Number' });
const choice = (name: string, options: (string | [string, string])[]) => ({
  type: 'field_dropdown', name, options: options.map((o) => (Array.isArray(o) ? o : [o, o])),
});
const mouth = [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }];

/** Starts a stack */
const hat = (type: string, message0: string, args0: Json[] = []) => ({ type, message0, args0, style: 'events', nextStatement: null });
/** Sits in a stack */
const stack = (type: string, message0: string, args0: Json[], style: Style) => ({
  type, message0, args0, style, previousStatement: null, nextStatement: null, inputsInline: true,
});
/** Fits in a slot */
const value = (type: string, message0: string, args0: Json[], output: string, style: Style) => ({
  type, message0, args0, output, style, inputsInline: true,
});

export const BLOCKS: Json[] = [
  hat('e_flag', 'when green flag pressed'),
  hat('e_key', 'when %1 key pressed', [
    choice('K', [['right arrow', 'ArrowRight'], ['left arrow', 'ArrowLeft'], ['up arrow', 'ArrowUp'], ['down arrow', 'ArrowDown'], ['space', ' ']]),
  ]),
  hat('e_click', 'when panda clicked'),

  stack('m_move', 'move %1 steps', [number('N')], 'motion'),
  stack('m_right', 'turn right %1 degrees', [number('N')], 'motion'),
  stack('m_left', 'turn left %1 degrees', [number('N')], 'motion'),
  stack('m_goto', 'go to x %1 y %2', [number('X'), number('Y')], 'motion'),
  stack('m_glide', 'glide %1 secs to x %2 y %3', [number('T'), number('X'), number('Y')], 'motion'),
  stack('m_x', 'change x by %1', [number('N')], 'motion'),
  stack('m_y', 'change y by %1', [number('N')], 'motion'),
  stack('m_bounce', 'if on edge, bounce', [], 'motion'),

  stack('l_say', 'say %1 for %2 secs', [{ type: 'input_value', name: 'S' }, number('T')], 'looks'),
  stack('l_colour', 'next scarf colour', [], 'looks'),
  stack('l_size', 'change size by %1', [number('N')], 'looks'),
  stack('l_reset', 'set size to %1', [number('N')], 'looks'),
  stack('l_mood', 'look %1', [choice('M', ['happy', 'calm', ['brave', 'push']])], 'looks'),
  stack('l_back', 'switch scene to %1', [choice('B', [...SCENES])], 'looks'),
  stack('l_show', 'show', [], 'looks'),
  stack('l_hide', 'hide', [], 'looks'),

  stack('s_note', 'play note %1', [choice('P', Object.keys(NOTES))], 'sound'),

  stack('c_wait', 'wait %1 secs', [number('T')], 'control'),
  stack('c_repeat', 'repeat %1 %2 %3', [number('N'), ...mouth], 'control'),
  { type: 'c_forever', message0: 'forever %1 %2', args0: mouth, style: 'control', previousStatement: null },
  stack('c_if', 'if %1 then %2 %3', [{ type: 'input_value', name: 'C', check: 'Boolean' }, ...mouth], 'control'),

  value('o_random', 'random number %1 to %2', [number('A'), number('B')], 'Number', 'maths'),
  value('o_edge', 'touching the edge?', [], 'Boolean', 'maths'),

  stack('v_score', 'change score by %1', [number('N')], 'score'),
  stack('v_set', 'set score to %1', [number('N')], 'score'),
  value('v_get', 'score', [], 'Number', 'score'),
];

const COLOURS: Record<Style, [main: string, slot: string, edge: string]> = {
  events: ['#b87a00', '#ffe9b0', '#8a5b00'],
  motion: ['#3b7bf0', '#bcd4ff', '#2360c9'],
  looks: ['#8f5ff5', '#ddceff', '#6b3ed1'],
  sound: ['#c944b3', '#f6c9ee', '#a3298f'],
  control: ['#c76f00', '#ffdfae', '#9c5600'],
  maths: ['#2f8f3a', '#c4ecc8', '#23702c'],
  score: ['#d9531e', '#ffd2c0', '#ad3f13'],
};

const n = (value: number) => ({ shadow: { type: 'math_number', fields: { NUM: value } } });
const words = (value: string) => ({ shadow: { type: 'text', fields: { TEXT: value } } });
const item = (type: string, inputs?: Json) => ({ kind: 'block', type, ...(inputs && { inputs }) });

const DRAWERS: [name: string, style: Style, blocks: Json[]][] = [
  ['Events', 'events', [item('e_flag'), item('e_key'), item('e_click')]],
  ['Motion', 'motion', [
    item('m_move', { N: n(40) }), item('m_right', { N: n(15) }), item('m_left', { N: n(15) }), item('m_goto', { X: n(0), Y: n(0) }),
    item('m_glide', { T: n(1), X: n(100), Y: n(0) }), item('m_x', { N: n(20) }), item('m_y', { N: n(20) }), item('m_bounce'),
  ]],
  ['Looks', 'looks', [
    item('l_say', { S: words('Hello!'), T: n(2) }), item('l_colour'), item('l_size', { N: n(10) }), item('l_reset', { N: n(100) }),
    item('l_mood'), item('l_back'), item('l_show'), item('l_hide'),
  ]],
  ['Sound', 'sound', [item('s_note')]],
  ['Control', 'control', [item('c_wait', { T: n(0.5) }), item('c_repeat', { N: n(10) }), item('c_forever'), item('c_if')]],
  ['Maths', 'maths', [item('o_random', { A: n(1), B: n(10) }), item('o_edge')]],
  ['Score', 'score', [item('v_score', { N: n(1) }), item('v_set', { N: n(0) }), item('v_get')]],
];

export const TOOLBOX = {
  kind: 'categoryToolbox',
  contents: DRAWERS.map(([name, style, contents]) => ({ kind: 'category', name, colour: COLOURS[style][0], contents })),
};

/** Joins blocks into one stack, in the shape Blockly loads. */
const chain = (blocks: Json[]) => blocks.reduceRight<Json | undefined>((next, block) => ({ ...block, ...(next && { next: { block: next } }) }), undefined)!;

/** The blocks a lesson opens with. */
export const STARTS = {
  steps: chain([{ type: 'e_flag' }, { type: 'm_move', inputs: { N: n(40) } }, { type: 'm_right', inputs: { N: n(36) } }]),
  runaway: chain([
    { type: 'e_flag' },
    { type: 'c_forever', inputs: { DO: { block: chain([{ type: 'm_move', inputs: { N: n(14) } }, { type: 'l_colour' }]) } } },
  ]),
  flag: chain([{ type: 'e_flag' }]),
  show: chain([
    { type: 'e_flag' },
    { type: 'l_say', inputs: { S: words('Watch me dance!'), T: n(1.5) } },
    {
      type: 'c_repeat',
      inputs: {
        N: n(12),
        DO: {
          block: chain([
            { type: 'm_move', inputs: { N: n(36) } },
            { type: 'm_right', inputs: { N: n(30) } },
            { type: 'l_colour' },
            { type: 's_note', fields: { P: 'E' } },
          ]),
        },
      },
    },
  ]),
};

export function blockTheme(Blockly: typeof BlocklyNS, dark: boolean) {
  const styles = Object.fromEntries(
    Object.entries(COLOURS).map(([name, [colourPrimary, colourSecondary, colourTertiary]]) => [
      name,
      { colourPrimary, colourSecondary, colourTertiary, hat: name === 'events' ? 'cap' : '' },
    ]),
  );
  const slot = { colourPrimary: '#fff', colourSecondary: '#fff', colourTertiary: '#8593a8', hat: '' };
  return Blockly.Theme.defineTheme(dark ? 'ciy-dark' : 'ciy-light', {
    name: dark ? 'ciy-dark' : 'ciy-light',
    base: Blockly.Themes.Zelos,
    blockStyles: { ...styles, math_blocks: slot, text_blocks: slot },
    fontStyle: { family: "'Nunito Variable', sans-serif", weight: '800', size: 12 },
    componentStyles: dark
      ? { workspaceBackgroundColour: '#1b1410', toolboxBackgroundColour: '#2a1e15', toolboxForegroundColour: '#fff', flyoutBackgroundColour: '#33261b', flyoutForegroundColour: '#fff', flyoutOpacity: 1, scrollbarColour: '#c9a888' }
      : { workspaceBackgroundColour: '#fffaf4', toolboxBackgroundColour: '#fff', toolboxForegroundColour: '#331500', flyoutBackgroundColour: '#ffeedb', flyoutForegroundColour: '#331500', flyoutOpacity: 1, scrollbarColour: '#c9a888' },
  });
}
