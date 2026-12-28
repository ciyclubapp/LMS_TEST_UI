import type { Block, Workspace } from 'blockly';
import type { PandaFace } from '../components/Panda';
import type { BlocksReport } from '../data/types';
import { NOTES, type SceneName } from './blocks';

/** The stage is 480 wide and 360 high, with 0, 0 in the middle, as in Scratch. */
export interface Sprite {
  x: number;
  y: number;
  /** 90 faces right. */
  direction: number;
  size: number;
  scarf: number;
  face: PandaFace;
  scene: SceneName;
  visible: boolean;
  saying: string | null;
  /** Null until a score block runs. */
  score: number | null;
}

export const NEW_SPRITE: Sprite = {
  x: 0, y: 0, direction: 90, size: 100, scarf: 0, face: 'calm', scene: 'meadow', visible: true, saying: null, score: null,
};
export const SCARF_COLOURS = ['#ffcf33', '#22b8c7', '#e2466f', '#3ddc97', '#8c5cf5', '#ff7a45'];

const EDGE_X = 205;
const EDGE_Y = 145;
const clampSize = (size: number) => Math.max(20, Math.min(260, size));

class Stopped extends Error {}

/** Runs the student's blocks and moves the panda. */
export class BlockRunner {
  private sprite = { ...NEW_SPRITE };
  private runId = 0;
  private audio: AudioContext | null = null;

  constructor(
    private workspace: Workspace,
    private onDraw: (sprite: Sprite) => void,
  ) {}

  stop() {
    this.runId++;
    this.sprite.saying = null;
    this.draw();
  }

  reset() {
    this.stop();
    this.sprite = { ...NEW_SPRITE };
    this.draw();
  }

  destroy() {
    this.runId++;
    void this.audio?.close();
  }

  /** Resolves true when every stack finished by itself, false when it was stopped. */
  async pressFlag() {
    this.reset();
    const id = this.runId;
    await this.start('e_flag');
    return id === this.runId;
  }
  pressKey(key: string) {
    void this.start('e_key', (block) => block.getFieldValue('K') === key);
  }
  clickPanda() {
    void this.start('e_click');
  }

  private draw() {
    this.onDraw({ ...this.sprite });
  }

  private async start(type: string, matches: (block: Block) => boolean = () => true) {
    const id = this.runId;
    const stacks = this.workspace.getTopBlocks(true).filter((b) => b.type === type && matches(b));
    await Promise.all(
      stacks.map((b) =>
        this.runStack(b.getNextBlock(), id).catch((e) => {
          if (!(e instanceof Stopped)) throw e;
        }),
      ),
    );
  }

  private pause(ms: number, id: number) {
    return new Promise<void>((resolve, reject) => setTimeout(() => (id === this.runId ? resolve() : reject(new Stopped())), ms));
  }

  private value(block: Block, input: string): number | string | boolean {
    const inside = block.getInputTargetBlock(input);
    switch (inside?.type) {
      case 'math_number': return Number(inside.getFieldValue('NUM'));
      case 'text': return inside.getFieldValue('TEXT');
      case 'v_get': return this.sprite.score ?? 0;
      case 'o_edge': return Math.abs(this.sprite.x) >= EDGE_X || Math.abs(this.sprite.y) >= EDGE_Y;
      case 'o_random': {
        const a = Number(this.value(inside, 'A'));
        const b = Number(this.value(inside, 'B'));
        return Math.floor(Math.random() * (Math.abs(b - a) + 1)) + Math.min(a, b);
      }
      default: return 0;
    }
  }

  private playNote(frequency: number) {
    this.audio ??= new AudioContext();
    const { audio } = this;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = 'triangle';
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.2, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.4);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.4);
  }

  private async runStack(first: Block | null, id: number) {
    for (let block = first; block; block = block.getNextBlock()) {
      if (id !== this.runId) throw new Stopped();
      await this.runBlock(block, id);
      this.draw();
      await this.pause(block.type.startsWith('m_') ? 90 : 25, id);
    }
  }

  private async runBlock(block: Block, id: number) {
    const s = this.sprite;
    const num = (input: string) => Number(this.value(block, input)) || 0;
    const inside = () => block.getInputTargetBlock('DO');

    switch (block.type) {
      case 'm_move': {
        const angle = ((90 - s.direction) * Math.PI) / 180;
        s.x += Math.cos(angle) * num('N');
        s.y += Math.sin(angle) * num('N');
        break;
      }
      case 'm_right': s.direction += num('N'); break;
      case 'm_left': s.direction -= num('N'); break;
      case 'm_goto': s.x = num('X'); s.y = num('Y'); break;
      case 'm_x': s.x += num('N'); break;
      case 'm_y': s.y += num('N'); break;
      case 'm_glide': {
        const from = { x: s.x, y: s.y };
        const to = { x: num('X'), y: num('Y') };
        const frames = Math.max(1, Math.round(num('T') * 30));
        for (let i = 1; i <= frames; i++) {
          s.x = from.x + ((to.x - from.x) * i) / frames;
          s.y = from.y + ((to.y - from.y) * i) / frames;
          this.draw();
          await this.pause(33, id);
        }
        break;
      }
      case 'm_bounce':
        if (Math.abs(s.x) > EDGE_X) {
          s.direction = -s.direction;
          s.x = Math.sign(s.x) * EDGE_X;
        }
        if (Math.abs(s.y) > EDGE_Y) {
          s.direction = 180 - s.direction;
          s.y = Math.sign(s.y) * EDGE_Y;
        }
        break;

      case 'l_say':
        s.saying = String(this.value(block, 'S'));
        this.draw();
        await this.pause(num('T') * 1000, id);
        s.saying = null;
        break;
      case 'l_colour': s.scarf = (s.scarf + 1) % SCARF_COLOURS.length; break;
      case 'l_size': s.size = clampSize(s.size + num('N')); break;
      case 'l_reset': s.size = clampSize(num('N')); break;
      case 'l_mood': s.face = block.getFieldValue('M'); break;
      case 'l_back': s.scene = block.getFieldValue('B'); break;
      case 'l_show': s.visible = true; break;
      case 'l_hide': s.visible = false; break;

      case 's_note':
        this.playNote(NOTES[block.getFieldValue('P')]);
        await this.pause(200, id);
        break;

      case 'c_wait': await this.pause(num('T') * 1000, id); break;
      case 'c_repeat':
        for (let i = Math.min(500, num('N')); i > 0; i--) {
          await this.runStack(inside(), id);
          await this.pause(30, id);
        }
        break;
      case 'c_forever':
        for (;;) {
          await this.runStack(inside(), id);
          await this.pause(60, id);
        }
      case 'c_if':
        if (this.value(block, 'C')) await this.runStack(inside(), id);
        break;

      case 'v_score': s.score = (s.score ?? 0) + num('N'); break;
      case 'v_set': s.score = num('N'); break;
    }
  }
}

/** Describes the blocks that are joined to an event, so a lesson can check them. */
export function reportOn(workspace: Workspace, ran: boolean): BlocksReport {
  const used = workspace.getAllBlocks(false).filter((b) => !b.isShadow() && b.getRootBlock().type.startsWith('e_'));
  const contents = (type: string) =>
    used.filter((b) => b.type === type).map((b) => b.getInputTargetBlock('DO')?.getDescendants(false).filter((x) => !x.isShadow()) ?? []);
  return {
    ran,
    count: used.length,
    has: (type) => used.some((b) => b.type === type),
    inside: (type) => Math.max(0, ...contents(type).map((blocks) => blocks.length)),
    insideHas: (outer, inner) => contents(outer).some((blocks) => blocks.some((b) => b.type === inner)),
  };
}
