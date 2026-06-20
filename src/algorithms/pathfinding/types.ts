export type PathStep =
  | { type: 'visit'; cell: [number, number] }
  | { type: 'path'; cell: [number, number] }
  | { type: 'done'; found: boolean };

export type CellType = 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'path';

export interface PathResult {
  steps: PathStep[];
  found: boolean;
}
