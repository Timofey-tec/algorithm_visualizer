import type { PathResult, PathStep } from './types';

const DIRS: [number, number][] = [[0,1],[0,-1],[1,0],[-1,0]];

export function dijkstra(
  grid: string[][],
  start: [number, number],
  end: [number, number]
): PathResult {
  const rows = grid.length;
  const cols = grid[0].length;
  const steps: PathStep[] = [];
  const dist: number[][] = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const prev = new Map<string, string>();
  dist[start[0]][start[1]] = 0;

  const key = (r: number, c: number) => `${r},${c}`;
  const pq: [number, number, number][] = [[0, start[0], start[1]]];

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, r, c] = pq.shift()!;

    if (d > dist[r][c]) continue;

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
      const nd = d + 1;
      if (nd < dist[nr][nc]) {
        dist[nr][nc] = nd;
        prev.set(key(nr, nc), key(r, c));
        pq.push([nd, nr, nc]);
        steps.push({ type: 'visit', cell: [nr, nc] });
      }
    }
  }

  steps.push({ type: 'done', found: false });
  return { steps, found: false };
}
