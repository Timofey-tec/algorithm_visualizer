import type { PathResult, PathStep } from './types';

const DIRS: [number, number][] = [[0,1],[0,-1],[1,0],[-1,0]];

export function bfs(
  grid: string[][],
  start: [number, number],
  end: [number, number]
): PathResult {
  const rows = grid.length;
  const cols = grid[0].length;
  const steps: PathStep[] = [];
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = new Map<string, string>();
  const queue: [number, number][] = [start];
  visited[start[0]][start[1]] = true;

  const key = (r: number, c: number) => `${r},${c}`;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;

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
      if (visited[nr][nc] || grid[nr][nc] === 'wall') continue;
      visited[nr][nc] = true;
      prev.set(key(nr, nc), key(r, c));
      queue.push([nr, nc]);
      steps.push({ type: 'visit', cell: [nr, nc] });
    }
  }

  steps.push({ type: 'done', found: false });
  return { steps, found: false };
}
