import type { SortResult, SortStep } from './types';

export function selectionSort(arr: number[]): SortResult {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < a.length; i++) {
    let minIdx = i;
    for (let j = i + 1; j < a.length; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j] });
      comparisons++;
      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      steps.push({ type: 'swap', indices: [i, minIdx] });
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      swaps++;
    }
    steps.push({ type: 'place', index: i });
  }
  steps.push({ type: 'done' });

  return { steps, comparisons, swaps };
}
