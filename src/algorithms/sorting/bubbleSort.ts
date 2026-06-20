import type { SortResult, SortStep } from './types';

export function bubbleSort(arr: number[]): SortResult {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1] });
      comparisons++;
      if (a[j] > a[j + 1]) {
        steps.push({ type: 'swap', indices: [j, j + 1] });
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
      }
    }
    steps.push({ type: 'place', index: a.length - i - 1 });
  }
  steps.push({ type: 'place', index: 0 });
  steps.push({ type: 'done' });

  return { steps, comparisons, swaps };
}
