import type { SortResult, SortStep } from './types';

export function mergeSort(arr: number[]): SortResult {
  const a = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  function merge(lo: number, mid: number, hi: number) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;

    while (i < left.length && j < right.length) {
      steps.push({ type: 'compare', indices: [lo + i, mid + 1 + j] });
      comparisons++;
      if (left[i] <= right[j]) {
        a[k] = left[i++];
      } else {
        a[k] = right[j++];
        swaps++;
      }
      steps.push({ type: 'place', index: k });
      k++;
    }
    while (i < left.length) { a[k] = left[i++]; steps.push({ type: 'place', index: k }); k++; }
    while (j < right.length) { a[k] = right[j++]; steps.push({ type: 'place', index: k }); k++; }
  }

  function sort(lo: number, hi: number) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sort(lo, mid);
    sort(mid + 1, hi);
    merge(lo, mid, hi);
  }

  sort(0, a.length - 1);
  steps.push({ type: 'done' });

  return { steps, comparisons, swaps };
}
