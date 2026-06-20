import Cell from './Cell';
import type { CellType } from '../../algorithms/pathfinding/types';

interface GridProps {
  grid: CellType[][];
  onCellMouseDown: (row: number, col: number) => void;
  onCellMouseEnter: (row: number, col: number) => void;
  onMouseUp: () => void;
}

export default function Grid({ grid, onCellMouseDown, onCellMouseEnter, onMouseUp }: GridProps) {
  return (
    <div
      className="flex flex-col gap-px select-none"
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {grid.map((row, r) => (
        <div key={r} className="flex gap-px">
          {row.map((cellType, c) => (
            <Cell
              key={c}
              type={cellType}
              onMouseDown={() => onCellMouseDown(r, c)}
              onMouseEnter={() => onCellMouseEnter(r, c)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
