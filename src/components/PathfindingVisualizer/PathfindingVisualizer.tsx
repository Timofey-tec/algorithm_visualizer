import { useCallback, useState } from 'react';
import { bfs } from '../../algorithms/pathfinding/bfs';
import { dijkstra } from '../../algorithms/pathfinding/dijkstra';
import { aStar } from '../../algorithms/pathfinding/aStar';
import type { CellType, PathStep } from '../../algorithms/pathfinding/types';
import { useAnimationQueue } from '../../hooks/useAnimationQueue';
import Controls from './Controls';
import Grid from './Grid';

type PFAlgorithm = 'bfs' | 'dijkstra' | 'astar';
type PlaceMode = 'wall' | 'start' | 'end';

const ROWS = 18;
const COLS = 35;

const ALGOS = { bfs, dijkstra, astar: aStar };

function makeEmptyGrid(): CellType[][] {
  return Array.from({ length: ROWS }, () => Array(COLS).fill('empty') as CellType[]);
}

const DEFAULT_START: [number, number] = [8, 5];
const DEFAULT_END: [number, number] = [8, 29];

function initGrid(): CellType[][] {
  const g = makeEmptyGrid();
  g[DEFAULT_START[0]][DEFAULT_START[1]] = 'start';
  g[DEFAULT_END[0]][DEFAULT_END[1]] = 'end';
  return g;
}

export default function PathfindingVisualizer() {
  const [algorithm, setAlgorithm] = useState<PFAlgorithm>('bfs');
  const [placeMode, setPlaceMode] = useState<PlaceMode>('wall');
  const [speed, setSpeed] = useState(60);
  const [grid, setGrid] = useState<CellType[][]>(initGrid);
  const [start, setStart] = useState<[number, number]>(DEFAULT_START);
  const [end, setEnd] = useState<[number, number]>(DEFAULT_END);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [steps, setSteps] = useState<PathStep[]>([]);
  const [found, setFound] = useState<boolean | null>(null);

  const handleStep = useCallback((step: PathStep) => {
    if (step.type === 'visit') {
      const [r, c] = step.cell;
      setGrid((prev) => {
        const next = prev.map((row) => [...row]);
        if (next[r][c] !== 'start' && next[r][c] !== 'end') {
          next[r][c] = 'visited';
        }
        return next;
      });
    } else if (step.type === 'path') {
      const [r, c] = step.cell;
      setGrid((prev) => {
        const next = prev.map((row) => [...row]);
        if (next[r][c] !== 'start' && next[r][c] !== 'end') {
          next[r][c] = 'path';
        }
        return next;
      });
    }
  }, []);

  const handleDone = useCallback(() => {}, []);

  const { status, start: startAnim, reset } = useAnimationQueue(steps, handleStep, handleDone);

  const clearPathCells = useCallback((g: CellType[][]): CellType[][] => {
    return g.map((row) =>
      row.map((cell) => (cell === 'visited' || cell === 'path' ? 'empty' : cell))
    );
  }, []);

  const handleCellMouseDown = useCallback((r: number, c: number) => {
    if (status === 'running') return;
    setIsMouseDown(true);
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      if (placeMode === 'start') {
        next[start[0]][start[1]] = 'empty';
        next[r][c] = 'start';
        setStart([r, c]);
      } else if (placeMode === 'end') {
        next[end[0]][end[1]] = 'empty';
        next[r][c] = 'end';
        setEnd([r, c]);
      } else {
        if (next[r][c] !== 'start' && next[r][c] !== 'end') {
          next[r][c] = next[r][c] === 'wall' ? 'empty' : 'wall';
        }
      }
      return next;
    });
  }, [placeMode, start, end, status]);

  const handleCellMouseEnter = useCallback((r: number, c: number) => {
    if (!isMouseDown || status === 'running' || placeMode !== 'wall') return;
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      if (next[r][c] !== 'start' && next[r][c] !== 'end') {
        next[r][c] = 'wall';
      }
      return next;
    });
  }, [isMouseDown, placeMode, status]);

  const handleFind = useCallback(() => {
    reset();
    const cleanGrid = clearPathCells(grid);
    setGrid(cleanGrid);
    setFound(null);

    const stringGrid = cleanGrid.map((row) => row.map((c) => c === 'wall' ? 'wall' : 'empty'));
    const result = ALGOS[algorithm](stringGrid, start, end);
    setSteps(result.steps);
    setFound(result.found);
    const delay = Math.max(1, 105 - speed);
    startAnim(delay);
  }, [algorithm, grid, start, end, speed, reset, clearPathCells, startAnim]);

  const handleClearPath = useCallback(() => {
    reset();
    setGrid((prev) => clearPathCells(prev));
    setFound(null);
  }, [reset, clearPathCells]);

  const handleClearAll = useCallback(() => {
    reset();
    setGrid(initGrid());
    setStart(DEFAULT_START);
    setEnd(DEFAULT_END);
    setFound(null);
  }, [reset]);

  return (
    <div className="flex flex-col h-full">
      <Controls
        algorithm={algorithm}
        onAlgorithmChange={setAlgorithm}
        placeMode={placeMode}
        onPlaceModeChange={setPlaceMode}
        speed={speed}
        onSpeedChange={setSpeed}
        status={status}
        found={found}
        onFind={handleFind}
        onClearPath={handleClearPath}
        onClearAll={handleClearAll}
      />
      <div
        className="flex-1 flex items-center justify-center bg-gray-900 p-4"
        onMouseUp={() => setIsMouseDown(false)}
      >
        <Grid
          grid={grid}
          onCellMouseDown={handleCellMouseDown}
          onCellMouseEnter={handleCellMouseEnter}
          onMouseUp={() => setIsMouseDown(false)}
        />
      </div>
    </div>
  );
}
