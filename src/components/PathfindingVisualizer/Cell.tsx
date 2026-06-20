import type { CellType } from '../../algorithms/pathfinding/types';

interface CellProps {
  type: CellType;
  onMouseDown: () => void;
  onMouseEnter: () => void;
}

const cellColors: Record<CellType, string> = {
  empty: 'bg-gray-800 hover:bg-gray-700 border-gray-700',
  wall: 'bg-gray-400 border-gray-500',
  start: 'bg-green-500 border-green-400',
  end: 'bg-red-500 border-red-400',
  visited: 'bg-blue-800 border-blue-700',
  path: 'bg-yellow-400 border-yellow-300',
};

export default function Cell({ type, onMouseDown, onMouseEnter }: CellProps) {
  return (
    <div
      className={`border ${cellColors[type]} cursor-pointer transition-colors duration-75`}
      style={{ width: 24, height: 24 }}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
    />
  );
}
