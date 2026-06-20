import Button from '../shared/Button';
import Slider from '../shared/Slider';
import type { AnimationStatus } from '../../hooks/useAnimationQueue';

type Algorithm = 'bubble' | 'selection' | 'quick' | 'merge';

const ALGO_INFO: Record<Algorithm, { name: string; complexity: string; description: string }> = {
  bubble: { name: 'Bubble Sort', complexity: 'O(n²)', description: 'Repeatedly steps through the list, compares adjacent elements and swaps if in wrong order. Simple but inefficient.' },
  selection: { name: 'Selection Sort', complexity: 'O(n²)', description: 'Finds the minimum element repeatedly and places it at the beginning. Minimizes swaps.' },
  quick: { name: 'Quick Sort', complexity: 'O(n log n) avg', description: 'Picks a pivot and partitions array around it. Very fast in practice, used in most standard libraries.' },
  merge: { name: 'Merge Sort', complexity: 'O(n log n)', description: 'Divides array in halves, sorts each recursively, then merges. Stable and predictable performance.' },
};

interface ControlsProps {
  algorithm: Algorithm;
  onAlgorithmChange: (a: Algorithm) => void;
  arraySize: number;
  onArraySizeChange: (n: number) => void;
  speed: number;
  onSpeedChange: (s: number) => void;
  status: AnimationStatus;
  comparisons: number;
  swaps: number;
  onGenerate: () => void;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
}

export default function Controls({
  algorithm, onAlgorithmChange, arraySize, onArraySizeChange,
  speed, onSpeedChange, status, comparisons, swaps,
  onGenerate, onStart, onPause, onResume, onReset,
}: ControlsProps) {
  const info = ALGO_INFO[algorithm];

  return (
    <div className="p-4 bg-gray-800 border-b border-gray-700 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as Algorithm)}
          className="bg-gray-700 border border-gray-600 text-gray-100 rounded px-2 py-1.5 text-sm"
        >
          {(Object.keys(ALGO_INFO) as Algorithm[]).map((a) => (
            <option key={a} value={a}>{ALGO_INFO[a].name}</option>
          ))}
        </select>

        <Slider label="Size" min={10} max={80} value={arraySize} onChange={onArraySizeChange} />
        <Slider label="Speed" min={1} max={200} value={speed} onChange={onSpeedChange} />

        <Button onClick={onGenerate} disabled={status === 'running'}>Randomize</Button>

        {status === 'idle' && <Button variant="primary" onClick={onStart}>Start</Button>}
        {status === 'running' && <Button onClick={onPause}>Pause</Button>}
        {status === 'paused' && <Button variant="primary" onClick={onResume}>Resume</Button>}
        {(status === 'paused' || status === 'done') && <Button variant="danger" onClick={onReset}>Reset</Button>}

        <div className="flex gap-4 text-sm text-gray-300 ml-auto">
          <span>Comparisons: <span className="text-yellow-400 font-mono">{comparisons}</span></span>
          <span>Swaps: <span className="text-green-400 font-mono">{swaps}</span></span>
        </div>
      </div>

      <div className="text-xs text-gray-400 bg-gray-900 rounded p-2">
        <span className="font-semibold text-gray-200">{info.name}</span>
        {' · '}
        <span className="text-blue-400">{info.complexity}</span>
        {' — '}
        {info.description}
      </div>
    </div>
  );
}
