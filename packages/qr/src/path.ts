/** One drawing step in absolute coordinates: what PDF and PostScript can draw directly. */
export type Segment =
  | { op: 'M'; x: number; y: number }
  | { op: 'L'; x: number; y: number }
  | { op: 'C'; x1: number; y1: number; x2: number; y2: number; x: number; y: number }
  | { op: 'Z' };

const TOKEN = /([a-df-z])|(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/gi;

/**
 * The arc from (x1, y1) to (x2, y2) of an SVG `A` command as cubic Bézier curves (SVG 1.1,
 * appendix F.6.5: endpoint to center parameterization), at most a quarter turn each.
 */
function arcToCubics(
  x1: number,
  y1: number,
  rxIn: number,
  ryIn: number,
  rotation: number,
  large: boolean,
  sweep: boolean,
  x2: number,
  y2: number,
): Segment[] {
  if (x1 === x2 && y1 === y2) return [];
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (!rx || !ry) return [{ op: 'L', x: x2, y: y2 }];
  const phi = (rotation * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (x1 - x2) / 2;
  const dy = (y1 - y2) / 2;
  const xp = cos * dx + sin * dy;
  const yp = -sin * dx + cos * dy;
  // Radii too small to reach the end point are scaled up, as the SVG spec says.
  const lambda = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
  if (lambda > 1) {
    rx *= Math.sqrt(lambda);
    ry *= Math.sqrt(lambda);
  }
  const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp;
  const den = rx * rx * yp * yp + ry * ry * xp * xp;
  const coef = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
  const cxp = (coef * rx * yp) / ry;
  const cyp = (-coef * ry * xp) / rx;
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2;
  const cy = sin * cxp + cos * cyp + (y1 + y2) / 2;

  const angle = (ux: number, uy: number, vx: number, vy: number) =>
    Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const theta1 = angle(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
  let delta = angle((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;

  const parts = Math.max(1, Math.ceil(Math.abs(delta) / (Math.PI / 2) - 1e-9));
  const step = delta / parts;
  const k = (4 / 3) * Math.tan(step / 4);
  const point = (t: number) => ({
    x: cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin,
    y: cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos,
  });
  const tangent = (t: number) => ({
    x: -rx * Math.sin(t) * cos - ry * Math.cos(t) * sin,
    y: -rx * Math.sin(t) * sin + ry * Math.cos(t) * cos,
  });

  const out: Segment[] = [];
  for (let i = 0; i < parts; i++) {
    const a = theta1 + i * step;
    const b = a + step;
    const p0 = point(a);
    const p1 = point(b);
    const d0 = tangent(a);
    const d1 = tangent(b);
    const end = i === parts - 1 ? { x: x2, y: y2 } : p1;
    out.push({
      op: 'C',
      x1: p0.x + k * d0.x,
      y1: p0.y + k * d0.y,
      x2: p1.x - k * d1.x,
      y2: p1.y - k * d1.y,
      x: end.x,
      y: end.y,
    });
  }
  return out;
}

/**
 * Parses SVG path data (M L H V C A Z, absolute or relative) into absolute moves, lines and
 * cubic curves. Arcs become curves, since PDF and PostScript have no elliptical arcs.
 */
export function parsePath(d: string): Segment[] {
  const tokens = [...d.matchAll(TOKEN)].map((m) => m[1] ?? Number(m[2]));
  const out: Segment[] = [];
  let i = 0;
  let command = '';
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  const num = () => {
    const value = tokens[i++];
    if (typeof value !== 'number') throw new SyntaxError(`Bad path data near token ${i}`);
    return value;
  };

  while (i < tokens.length) {
    const token = tokens[i];
    if (typeof token === 'string') {
      command = token;
      i++;
    } else if (!command || command === 'Z' || command === 'z') {
      throw new SyntaxError(`Bad path data near token ${i}`);
    }
    const relative = command === command.toLowerCase();
    switch (command.toUpperCase()) {
      case 'M': {
        const nx = num() + (relative ? x : 0);
        const ny = num() + (relative ? y : 0);
        x = startX = nx;
        y = startY = ny;
        out.push({ op: 'M', x, y });
        // Further pairs after a move are lines.
        command = relative ? 'l' : 'L';
        break;
      }
      case 'L':
        x = num() + (relative ? x : 0);
        y = num() + (relative ? y : 0);
        out.push({ op: 'L', x, y });
        break;
      case 'H':
        x = num() + (relative ? x : 0);
        out.push({ op: 'L', x, y });
        break;
      case 'V':
        y = num() + (relative ? y : 0);
        out.push({ op: 'L', x, y });
        break;
      case 'C': {
        const ox = relative ? x : 0;
        const oy = relative ? y : 0;
        const x1 = num() + ox;
        const y1 = num() + oy;
        const x2 = num() + ox;
        const y2 = num() + oy;
        x = num() + ox;
        y = num() + oy;
        out.push({ op: 'C', x1, y1, x2, y2, x, y });
        break;
      }
      case 'A': {
        const rx = num();
        const ry = num();
        const rotation = num();
        const large = num() !== 0;
        const sweep = num() !== 0;
        const nx = num() + (relative ? x : 0);
        const ny = num() + (relative ? y : 0);
        out.push(...arcToCubics(x, y, rx, ry, rotation, large, sweep, nx, ny));
        x = nx;
        y = ny;
        break;
      }
      case 'Z':
        out.push({ op: 'Z' });
        x = startX;
        y = startY;
        break;
      default:
        throw new SyntaxError(`Unsupported path command ${command}`);
    }
  }
  return out;
}
