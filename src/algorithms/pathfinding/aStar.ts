import type { PathResult, PathStep } from './types';

const DIRS: [number, number][] = [[0,1],[0,-1],[1,0],[-1,0]];

function heuristic(a: [number, number], b: [number, number]): number {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}

export function aStar(
  grid: string[][],
  start: [number, number],
  end: [number, number]
): PathResult {
  const rows = grid.length;
  const cols = grid[0].length;
  const steps: PathStep[] = [];
  const g: number[][] = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const prev = new Map<string, string>();
  g[start[0]][start[1]] = 0;

  const key = (r: number, c: number) => `${r},${c}`;
  const f = (r: number, c: number) => g[r][c] + heuristic([r, c], end);
  const open: [number, number][] = [start];
  const closed = new Set<string>();

  while (open.length > 0) {
    open.sort((a, b) => f(a[0], a[1]) - f(b[0], b[1]));
    const [r, c] = open.shift()!;
    const k = key(r, c);

    if (closed.has(k)) continue;
    closed.add(k);

    if (r === end[0] && c === end[1]) {
      const path: [number, number][] = [];
      let cur = key(end[0], end[1]);
      while (cur) {
        const [pr, pc] = cur.split(',').map(Number);
        path.unshift([pr, pc]);
        cur = prev.get(cur) ?? '';
      }
      for (const cell of path) {
        steps.push({ type: 'path', cell });
      }
      steps.push({ type: 'done', found: true });
      return { steps, found: true };
    }

    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (grid[nr][nc] === 'wall') continue;
      const nk = key(nr, nc);
      if (closed.has(nk)) continue;
      const ng = g[r][c] + 1;
      if (ng < g[nr][nc]) {
        g[nr][nc] = ng;
        prev.set(nk, k);
        open.push([nr, nc]);
        steps.push({ type: 'visit', cell: [nr, nc] });
      }
    }
  }

  steps.push({ type: 'done', found: false });
  return { steps, found: false };
}
