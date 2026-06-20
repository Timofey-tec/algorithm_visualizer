import { useCallback, useEffect, useState } from 'react';
import { bubbleSort } from '../../algorithms/sorting/bubbleSort';
import { selectionSort } from '../../algorithms/sorting/selectionSort';
import { quickSort } from '../../algorithms/sorting/quickSort';
import { mergeSort } from '../../algorithms/sorting/mergeSort';
import type { SortStep } from '../../algorithms/sorting/types';
import { useAnimationQueue } from '../../hooks/useAnimationQueue';
import Bar from './Bar';
import Controls from './Controls';

type Algorithm = 'bubble' | 'selection' | 'quick' | 'merge';

const ALGOS: Record<Algorithm, (arr: number[]) => { steps: SortStep[]; comparisons: number; swaps: number }> = {
  bubble: bubbleSort,
  selection: selectionSort,
  quick: quickSort,
  merge: mergeSort,
};

function generateArray(n: number): number[] {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 95) + 5);
}

export default function SortingVisualizer() {
  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [arraySize, setArraySize] = useState(40);
  const [speed, setSpeed] = useState(80);
  const [array, setArray] = useState<number[]>(() => generateArray(40));
  const [barStates, setBarStates] = useState<('normal' | 'comparing' | 'placed')[]>(() => Array(40).fill('normal'));
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [liveComparisons, setLiveComparisons] = useState(0);
  const [liveSwaps, setLiveSwaps] = useState(0);

  const handleStep = useCallback((step: SortStep) => {
    if (step.type === 'compare') {
      const [i, j] = step.indices;
      setBarStates((prev) => prev.map((s, idx) =>
        idx === i || idx === j ? 'comparing' : s === 'comparing' ? 'normal' : s
      ));
      setLiveComparisons((c) => c + 1);
    } else if (step.type === 'swap') {
      const [i, j] = step.indices;
      setArray((prev) => {
        const next = [...prev];
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      });
      setLiveSwaps((s) => s + 1);
    } else if (step.type === 'place') {
      setBarStates((prev) => prev.map((s, idx) =>
        idx === step.index ? 'placed' : s === 'comparing' ? 'normal' : s
      ));
    }
  }, []);

  const handleDone = useCallback(() => {
    setBarStates((prev) => prev.map(() => 'placed'));
  }, []);

  const { status, start, pause, resume, reset } = useAnimationQueue(steps, handleStep, handleDone);

  const generate = useCallback(() => {
    reset();
    const arr = generateArray(arraySize);
    setArray(arr);
    setBarStates(Array(arraySize).fill('normal'));
    setLiveComparisons(0);
    setLiveSwaps(0);
    const result = ALGOS[algorithm](arr);
    setSteps(result.steps);
    setComparisons(result.comparisons);
    setSwaps(result.swaps);
  }, [algorithm, arraySize, reset]);

  useEffect(() => { generate(); }, [algorithm, arraySize]);

  const delayFromSpeed = (s: number) => Math.max(1, 210 - s);

  const maxVal = Math.max(...array);

  return (
    <div className="flex flex-col h-full">
      <Controls
        algorithm={algorithm}
        onAlgorithmChange={(a) => { setAlgorithm(a); }}
        arraySize={arraySize}
        onArraySizeChange={setArraySize}
        speed={speed}
        onSpeedChange={setSpeed}
        status={status}
        comparisons={status === 'idle' ? comparisons : liveComparisons}
        swaps={status === 'idle' ? swaps : liveSwaps}
        onGenerate={generate}
        onStart={() => { setLiveComparisons(0); setLiveSwaps(0); start(delayFromSpeed(speed)); }}
        onPause={pause}
        onResume={() => resume(delayFromSpeed(speed))}
        onReset={generate}
      />
      <div className="flex-1 flex items-end gap-[2px] px-4 pb-4 pt-2 bg-gray-900">
        {array.map((val, i) => (
          <Bar key={i} value={val} maxValue={maxVal} state={barStates[i] ?? 'normal'} />
        ))}
      </div>
    </div>
  );
}
