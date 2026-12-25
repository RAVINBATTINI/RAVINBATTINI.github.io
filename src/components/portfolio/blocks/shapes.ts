import type { SectionId } from "@/content/portfolio";

/**
 * Where the blocks sit once they have come together.
 * Plain maths only: nothing here knows about the 3D renderer.
 */
export type Point = readonly [number, number, number];
export type Layout = {
  points: Point[];
  /** Edge length of one block, in the same units as the points. */
  size: number;
  width: number;
  height: number;
};

/** How many blocks each scene uses; phones get fewer. */
export const BLOCK_COUNTS = {
  hero: { wide: 152, narrow: 76 },
  row: 48,
  footer: { wide: 60, narrow: 32 },
} as const;

function toLayout(raw: Point[], size: number): Layout {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of raw) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  return {
    points: raw.map(([x, y, z]) => [x - cx, y - cy, z] as const),
    size,
    width: maxX - minX + size,
    height: maxY - minY + size,
  };
}

const GLYPHS = [
  ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
] as const;

/** The initials "RB", drawn on a pixel grid. */
export function monogram(count: number): Layout {
  const sub = count >= 150 ? 2 : 1;
  const unit = 2 / 7;
  const cells: Array<readonly [number, number]> = [];
  GLYPHS.forEach((rows, letter) => {
    rows.forEach((row, r) => {
      Array.from(row).forEach((mark, c) => {
        if (mark !== "#") return;
        for (let sy = 0; sy < sub; sy++) {
          for (let sx = 0; sx < sub; sx++) {
            cells.push([
              (letter * 6.4 + c + (sx + 0.5) / sub) * unit,
              (6 - r + (sy + 0.5) / sub) * unit,
            ]);
          }
        }
      });
    });
  });
  const step = unit / sub;
  const points: Point[] = [];
  for (let layer = 0; points.length < count; layer++) {
    for (const [x, y] of cells) {
      if (points.length >= count) break;
      points.push([x, y, -layer * step * 1.6]);
    }
  }
  return toLayout(points, step * 0.84);
}

/** One straight line: where the blocks come to rest in the footer. */
export function line(count: number): Layout {
  const gap = 2 / Math.max(count - 1, 1);
  const points: Point[] = [];
  for (let i = 0; i < count; i++) points.push([-1 + i * gap, 0, 0]);
  return toLayout(points, gap * 0.62);
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function sphere(count: number, radius: number): Point[] {
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const angle = i * GOLDEN;
    points.push([Math.cos(angle) * r * radius, y * radius, Math.sin(angle) * r * radius]);
  }
  return points;
}

function ring(count: number, radius: number, place: (x: number, y: number) => Point): Point[] {
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    points.push(place(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }
  return points;
}

const builders: Record<SectionId, (count: number) => { points: Point[]; size: number }> = {
  // A sphere: one mind.
  about: (count) => ({ points: sphere(count, 1), size: 0.2 }),
  // A staircase: step by step.
  education: (count) => {
    const steps = 8;
    const per = Math.max(Math.floor(count / steps), 1);
    const points: Point[] = [];
    for (let i = 0; i < count; i++) {
      const s = Math.min(Math.floor(i / per), steps - 1);
      const j = i % per;
      points.push([(s - 3.5) * 0.27, (s - 3.5) * 0.27, (j - (per - 1) / 2) * 0.27]);
    }
    return { points, size: 0.23 };
  },
  // A solid cube: something built.
  projects: (count) => {
    const points: Point[] = [];
    for (let i = 0; i < count; i++) {
      const x = i % 4;
      const y = Math.floor(i / 4) % 4;
      const z = Math.floor(i / 16);
      points.push([(x - 1.5) * 0.44, (y - 1.5) * 0.44, (z - 1) * 0.44]);
    }
    return { points, size: 0.36 };
  },
  // Stepped rings: a base to build on.
  skills: (count) => {
    const levels = [6, 5, 3, 2];
    const points: Point[] = [];
    levels.forEach((side, level) => {
      for (let a = 0; a < side; a++) {
        for (let b = 0; b < side; b++) {
          const edge = a === 0 || b === 0 || a === side - 1 || b === side - 1;
          if (!edge || points.length >= count) continue;
          points.push([
            (a - (side - 1) / 2) * 0.34,
            (level - 1.5) * 0.34,
            (b - (side - 1) / 2) * 0.34,
          ]);
        }
      }
    });
    while (points.length < count) points.push([0, 1.5 * 0.34, 0]);
    return { points, size: 0.28 };
  },
  // A double spiral: still unfolding.
  exploring: (count) => {
    const half = Math.max(count / 2, 1);
    const points: Point[] = [];
    for (let i = 0; i < count; i++) {
      const t = Math.floor(i / 2) / half;
      const angle = t * Math.PI * 3.5 + (i % 2) * Math.PI;
      points.push([Math.cos(angle) * 0.62, (t - 0.5) * 2, Math.sin(angle) * 0.62]);
    }
    return { points, size: 0.17 };
  },
  // A core with something circling it: a wider world.
  beyond: (count) => {
    const core = Math.round(count / 3);
    const tilt = 0.45;
    return {
      points: [
        ...sphere(core, 0.42),
        ...ring(count - core, 1, (x, z) => [x, z * Math.sin(tilt), z * Math.cos(tilt)]),
      ],
      size: 0.15,
    };
  },
  // An arc rising over a horizon.
  vision: (count) => {
    const outer = Math.round(count * 0.42);
    const inner = Math.round(count * 0.25);
    const ground = count - outer - inner;
    const points: Point[] = [];
    for (let i = 0; i < outer; i++) {
      const angle = (Math.PI * (i + 0.5)) / outer;
      points.push([Math.cos(angle), Math.sin(angle) - 0.5, 0.1]);
    }
    for (let i = 0; i < inner; i++) {
      const angle = (Math.PI * (i + 0.5)) / inner;
      points.push([Math.cos(angle) * 0.66, Math.sin(angle) * 0.66 - 0.5, -0.1]);
    }
    for (let i = 0; i < ground; i++) {
      points.push([-1.25 + (2.5 * i) / Math.max(ground - 1, 1), -0.66, 0]);
    }
    return { points, size: 0.14 };
  },
  // A diamond: a fixed point to steer by.
  drive: (count) => {
    const corners: Point[] = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1.25, 0],
      [0, -1.25, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    const edges: Array<readonly [Point, Point]> = [];
    corners.forEach((a, i) => {
      corners.forEach((b, j) => {
        if (j > i && Math.floor(i / 2) !== Math.floor(j / 2)) edges.push([a, b]);
      });
    });
    const per = Math.max(Math.ceil(count / edges.length), 1);
    const points: Point[] = [];
    for (let i = 0; i < count; i++) {
      const edge = edges[Math.floor(i / per) % edges.length];
      if (!edge) continue;
      const t = ((i % per) + 0.5) / per;
      const [a, b] = edge;
      points.push([
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
      ]);
    }
    return { points, size: 0.16 };
  },
  // Two linked rings: a connection.
  connect: (count) => {
    const half = Math.floor(count / 2);
    return {
      points: [
        ...ring(half, 0.72, (x, y) => [x - 0.42, y, 0]),
        ...ring(count - half, 0.72, (x, z) => [x + 0.42, 0, z]),
      ],
      size: 0.15,
    };
  },
};

const cache = new Map<string, Layout>();

/** The small shape that belongs to one section. */
export function sectionShape(id: SectionId, count: number = BLOCK_COUNTS.row): Layout {
  const key = `${id}:${count}`;
  let shape = cache.get(key);
  if (!shape) {
    const built = builders[id](count);
    shape = toLayout(built.points, built.size);
    cache.set(key, shape);
  }
  return shape;
}
