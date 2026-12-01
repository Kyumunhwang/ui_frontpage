import { useState } from 'react';
import {
  DATA_FORMAT_PATTERNS,
  type DataFormatId,
} from './data/dataFormatPatterns';
import { Sidebar } from './components/layout/Sidebar';
import { ValidatorStage } from './components/preview/ValidatorStage';
import { GridOverview } from './components/preview/GridOverview';
import { CodeViewer } from './components/code/CodeViewer';

export default function App() {
  const [activeId, setActiveId] = useState<DataFormatId>('datetime');
  const [viewMode, setViewMode] = useState<'detail' | 'grid'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const activePattern =
    DATA_FORMAT_PATTERNS.find((item) => item.id === activeId) ??
    DATA_FORMAT_PATTERNS[0];

  const handleSelectPattern = (id: DataFormatId) => {
    setActiveId(id);
    setViewMode('detail');
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row bg-[#F2F4F6] text-[#191F28] overflow-x-hidden lg:overflow-hidden">
      {/* Left Navigation Sidebar */}
      <Sidebar
        patterns={DATA_FORMAT_PATTERNS}
        activeId={activeId}
        viewMode={viewMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectPattern={handleSelectPattern}
        onToggleViewMode={setViewMode}
      />

      {/* Center + Right Split */}
      {viewMode === 'grid' ? (
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <GridOverview
            patterns={DATA_FORMAT_PATTERNS}
            onSelectPattern={handleSelectPattern}
          />
        </main>
      ) : (
        <main className="flex-1 flex flex-col xl:flex-row min-w-0 overflow-y-auto xl:overflow-hidden">
          <ValidatorStage
            pattern={activePattern}
            onOpenGrid={() => setViewMode('grid')}
          />
          <CodeViewer pattern={activePattern} />
        </main>
      )}
    </div>
  );
}
