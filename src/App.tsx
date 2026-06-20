import { useState } from 'react';
import SortingVisualizer from './components/SortingVisualizer/SortingVisualizer';
import PathfindingVisualizer from './components/PathfindingVisualizer/PathfindingVisualizer';

type Tab = 'sorting' | 'pathfinding';

export default function App() {
  const [tab, setTab] = useState<Tab>('sorting');

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center gap-6">
        <h1 className="text-lg font-bold text-gray-100">Algorithm Visualizer</h1>
        <nav className="flex gap-1">
          {(['sorting', 'pathfinding'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded text-sm capitalize transition-colors ${
                tab === t
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
              }`}
            >
              {t === 'sorting' ? 'Sorting' : 'Pathfinding'}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 overflow-hidden">
        {tab === 'sorting' ? <SortingVisualizer /> : <PathfindingVisualizer />}
      </main>
    </div>
  );
}
