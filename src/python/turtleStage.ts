/** Something that stays on the paper after it is drawn. Coordinates are turtle steps from the middle. */
type Mark =
  | { type: 'line'; x1: number; y1: number; x2: number; y2: number; colour: string; width: number }
  | { type: 'fill'; points: [number, number][]; colour: string }
  | { type: 'dot'; x: number; y: number; size: number; colour: string }
  | { type: 'words'; x: number; y: number; text: string; colour: string };

interface Turtle {
  x: number;
  y: number;
  heading: number;
  visible: boolean;
}

const nextFrame = () => new Promise(requestAnimationFrame);
const newTurtle = (): Turtle => ({ x: 0, y: 0, heading: 0, visible: true });

/** Draws the turtle's moves on a canvas, at the speed the student picked. */
export class TurtleStage {
  private ctx: CanvasRenderingContext2D;
  /** Finished marks are kept here, so each frame redraws only the moving line and the turtles. */
  private layer = document.createElement('canvas');
  private layerCtx: CanvasRenderingContext2D;
  private marks: Mark[] = [];
  private turtles = new Map<string, Turtle>();
  private shapes = new Map<string, [number, number][]>();
  private background = '#fff';
  private speed = 5;
  private width = 0;
  private height = 0;
  private scale = 1;
  private watch: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.layerCtx = this.layer.getContext('2d')!;
    this.turtles.set('waiting', newTurtle());
    this.watch = new ResizeObserver(() => this.resize());
    this.watch.observe(canvas);
  }

  destroy() {
    this.watch.disconnect();
  }

  clear() {
    this.marks = [];
    this.turtles.clear();
    this.shapes.clear();
    this.background = '#fff';
    this.speed = 5;
    this.layerCtx.clearRect(0, 0, this.width, this.height);
    this.render();
  }

  async play(moves: string[][], signal: AbortSignal) {
    const lineCount = moves.filter((m) => m[0] === 'L').length;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let quickLines = 0;

    for (const move of moves) {
      if (signal.aborted) return;
      const [op, id, ...rest] = move;
      if (op === 'S') {
        this.speed = id === 'fastest' ? 0 : Number.isNaN(+id) ? 5 : +id;
        continue;
      }
      if (op === 'G') {
        this.background = id;
        this.render();
        continue;
      }
      if (op === 'X') {
        this.marks = [];
        this.layerCtx.clearRect(0, 0, this.width, this.height);
        this.render();
        continue;
      }
      let turtle = this.turtles.get(id);
      if (!turtle) this.turtles.set(id, (turtle = newTurtle()));

      switch (op) {
        case 'V':
          turtle.visible = rest[0] === '1';
          break;
        case 'H':
          turtle.heading = +rest[0];
          break;
        case 'B':
          this.shapes.set(id, [[+rest[0], +rest[1]]]);
          break;
        case 'F': {
          const points = this.shapes.get(id);
          if (points) this.add({ type: 'fill', points, colour: rest[0] });
          this.shapes.delete(id);
          break;
        }
        case 'D':
          this.add({ type: 'dot', x: +rest[0], y: +rest[1], size: +rest[2], colour: rest[3] });
          break;
        case 'W':
          this.add({ type: 'words', x: +rest[0], y: +rest[1], colour: rest[2], text: rest[3] });
          break;
        case 'L':
        case 'M': {
          const [x1, y1, x2, y2] = rest.slice(0, 4).map(Number);
          const line = { type: 'line' as const, x1, y1, x2, y2, colour: rest[4], width: +rest[5] };
          const length = Math.hypot(x2 - x1, y2 - y1);
          // Long drawings move faster, so nobody waits a minute for a spiral.
          const stride = calm || this.speed === 0 ? 0 : (3 + this.speed * 1.3) * (lineCount > 60 ? 4 : 1);
          for (let d = stride; stride && d < length; d += stride) {
            if (signal.aborted) return;
            turtle.x = x1 + ((x2 - x1) * d) / length;
            turtle.y = y1 + ((y2 - y1) * d) / length;
            this.render(op === 'L' ? { ...line, x2: turtle.x, y2: turtle.y } : undefined);
            await nextFrame();
          }
          turtle.x = x2;
          turtle.y = y2;
          this.shapes.get(id)?.push([x2, y2]);
          if (op === 'L') this.add(line);
          if (stride ? length <= stride : ++quickLines % 6 === 0) {
            this.render();
            await nextFrame();
          }
        }
      }
    }
    this.render();
  }

  private add(mark: Mark) {
    this.marks.push(mark);
    this.draw(this.layerCtx, mark);
  }

  private resize() {
    const { clientWidth, clientHeight } = this.canvas;
    if (!clientWidth || !clientHeight) return;
    const ratio = devicePixelRatio || 1;
    this.width = clientWidth;
    this.height = clientHeight;
    this.scale = Math.min(clientWidth / 420, clientHeight / 380);
    for (const canvas of [this.canvas, this.layer]) {
      canvas.width = clientWidth * ratio;
      canvas.height = clientHeight * ratio;
    }
    this.layerCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.marks.forEach((mark) => this.draw(this.layerCtx, mark));
    this.render();
  }

  private toX = (x: number) => this.width / 2 + x * this.scale;
  private toY = (y: number) => this.height / 2 - y * this.scale;

  private render(moving?: Mark) {
    const { ctx } = this;
    const ratio = devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#fff';
    ctx.fillStyle = this.background;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (this.background === '#fff') this.drawGrid();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.layer, 0, 0);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (moving) this.draw(ctx, moving);
    for (const turtle of this.turtles.values()) if (turtle.visible) this.drawTurtle(turtle);
  }

  /** Faint dots every 50 steps, to help students judge distance. */
  private drawGrid() {
    const { ctx } = this;
    const gap = 50 * this.scale;
    if (gap < 8) return;
    ctx.fillStyle = '#d5deec';
    for (let x = (this.width / 2) % gap; x < this.width; x += gap) {
      for (let y = (this.height / 2) % gap; y < this.height; y += gap) {
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, 7);
        ctx.fill();
      }
    }
  }

  private draw(ctx: CanvasRenderingContext2D, mark: Mark) {
    const { scale, toX, toY } = this;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    switch (mark.type) {
      case 'line':
        ctx.strokeStyle = mark.colour;
        ctx.lineWidth = mark.width * scale;
        ctx.moveTo(toX(mark.x1), toY(mark.y1));
        ctx.lineTo(toX(mark.x2), toY(mark.y2));
        ctx.stroke();
        break;
      case 'fill':
        ctx.fillStyle = mark.colour;
        mark.points.forEach(([x, y]) => ctx.lineTo(toX(x), toY(y)));
        ctx.fill();
        break;
      case 'dot':
        ctx.fillStyle = mark.colour;
        ctx.arc(toX(mark.x), toY(mark.y), (mark.size * scale) / 2, 0, 7);
        ctx.fill();
        break;
      case 'words':
        ctx.fillStyle = mark.colour;
        ctx.font = `700 ${16 * scale}px 'Nunito Variable', sans-serif`;
        ctx.fillText(mark.text, toX(mark.x), toY(mark.y));
    }
  }

  private drawTurtle({ x, y, heading }: Turtle) {
    const { ctx, scale } = this;
    const oval = (cx: number, cy: number, rx: number, ry: number, colour: string) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, 7);
      ctx.fill();
    };
    ctx.save();
    ctx.translate(this.toX(x), this.toY(y));
    ctx.rotate((-heading * Math.PI) / 180);
    ctx.scale(scale * 1.15, scale * 1.15);
    for (const [fx, fy] of [[8, 9], [8, -9], [-8, 9], [-8, -9]]) oval(fx, fy, 5, 4, '#57b947');
    oval(-14, 0, 5, 2.5, '#57b947');
    oval(16, 0, 6.5, 5.5, '#6fd05c');
    oval(0, 0, 13, 11, '#1f7a3f');
    oval(-1, 0, 8, 6.5, '#36a85c');
    oval(18, 2.8, 1.5, 1.5, '#112233');
    oval(18, -2.8, 1.5, 1.5, '#112233');
    ctx.restore();
  }
}
