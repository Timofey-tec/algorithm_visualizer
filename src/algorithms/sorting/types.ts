export type SortStep =
  | { type: 'compare'; indices: [number, number] }
  | { type: 'swap'; indices: [number, number] }
  | { type: 'place'; index: number }
  | { type: 'done' };

export interface SortResult {
  steps: SortStep[];
  comparisons: number;
  swaps: number;
}
