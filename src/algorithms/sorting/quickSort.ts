import type { SortResult, SortStep } from './types';

export function quickSort(arr: number[]): SortResult {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  function partition(lo: number, hi: number): number {
    const pivot = a[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      steps.push({ type: 'compare', indices: [j, hi] });
      comparisons++;
      if (a[j] <= pivot) {
        i++;
        steps.push({ type: 'swap', indices: [i, j] });
        [a[i], a[j]] = [a[j], a[i]];
        swaps++;
      }
    }
    steps.push({ type: 'swap', indices: [i + 1, hi] });
    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    swaps++;
    steps.push({ type: 'place', index: i + 1 });
    return i + 1;
  }

  function sort(lo: number, hi: number) {
    if (lo < hi) {
      const p = partition(lo, hi);
      sort(lo, p - 1);
      sort(p + 1, hi);
    } else if (lo === hi) {
      steps.push({ type: 'place', index: lo });
    }
  }

  sort(0, a.length - 1);
  steps.push({ type: 'done' });

  return { steps, comparisons, swaps };
}
