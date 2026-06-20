import Button from '../shared/Button';
import Slider from '../shared/Slider';
import type { AnimationStatus } from '../../hooks/useAnimationQueue';

type PFAlgorithm = 'bfs' | 'dijkstra' | 'astar';
type PlaceMode = 'wall' | 'start' | 'end';

const ALGO_INFO: Record<PFAlgorithm, { name: string; complexity: string; description: string }> = {
  bfs: { name: 'BFS', complexity: 'O(V + E)', description: 'Breadth-First Search explores all neighbors at each level. Guarantees shortest path on unweighted grids.' },
  dijkstra: { name: 'Dijkstra', complexity: 'O((V + E) log V)', description: "Dijkstra's algorithm finds shortest path using a priority queue. Optimal for weighted graphs." },
  astar: { name: 'A* (A-Star)', complexity: 'O(E)', description: 'A* uses a heuristic (Manhattan distance) to guide search. Faster than Dijkstra when path exists.' },
};

interface ControlsProps {
  algorithm: PFAlgorithm;
  onAlgorithmChange: (a: PFAlgorithm) => void;
  placeMode: PlaceMode;
  onPlaceModeChange: (m: PlaceMode) => void;
  speed: number;
  onSpeedChange: (s: number) => void;
  status: AnimationStatus;
  found: boolean | null;
  onFind: () => void;
  onClearPath: () => void;
  onClearAll: () => void;
}

export default function Controls({
  algorithm, onAlgorithmChange, placeMode, onPlaceModeChange,
  speed, onSpeedChange, status, found,
  onFind, onClearPath, onClearAll,
}: ControlsProps) {
  const info = ALGO_INFO[algorithm];

  return (
    <div className="p-4 bg-gray-800 border-b border-gray-700 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as PFAlgorithm)}
          className="bg-gray-700 border border-gray-600 text-gray-100 rounded px-2 py-1.5 text-sm"
        >
          {(Object.keys(ALGO_INFO) as PFAlgorithm[]).map((a) => (
            <option key={a} value={a}>{ALGO_INFO[a].name}</option>
          ))}
        </select>

        <div className="flex gap-1">
          {(['start', 'end', 'wall'] as PlaceMode[]).map((m) => (
            <button
              key={m}
              onClick={() => onPlaceModeChange(m)}
              className={`px-2 py-1 text-xs rounded capitalize ${placeMode === m ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 border border-gray-600'}`}
            >
              {m}
            </button>
          ))}
        </div>

        <Slider label="Speed" min={1} max={100} value={speed} onChange={onSpeedChange} />

        <Button variant="primary" onClick={onFind} disabled={status === 'running'}>
          Find Path
        </Button>
        <Button onClick={onClearPath} disabled={status === 'running'}>Clear Path</Button>
        <Button variant="danger" onClick={onClearAll} disabled={status === 'running'}>Clear All</Button>

        {found !== null && (
          <span className={`text-sm font-semibold ${found ? 'text-green-400' : 'text-red-400'}`}>
            {found ? 'Path found!' : 'No path!'}
          </span>
        )}
      </div>

      <div className="text-xs text-gray-400 bg-gray-900 rounded p-2">
        <span className="font-semibold text-gray-200">{info.name}</span>
        {' · '}
        <span className="text-blue-400">{info.complexity}</span>
        {' — '}
        {info.description}
      </div>

      <div className="text-xs text-gray-500 flex gap-4">
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-sm inline-block" />Start</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-sm inline-block" />End</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-400 rounded-sm inline-block" />Wall</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-800 rounded-sm inline-block" />Visited</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-400 rounded-sm inline-block" />Path</span>
      </div>
    </div>
  );
}
