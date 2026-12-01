import { useMemo, useState } from 'react';
import {
  HOMEPAGE_EFFECTS,
  type EffectSlug,
  type TriggerType,
} from './data/homepageEffects';
import { Sidebar } from './components/layout/Sidebar';
import { WebpageStage } from './components/preview/WebpageStage';
import { AllEffectsGrid } from './components/preview/AllEffectsGrid';
import { CodeViewer } from './components/code/CodeViewer';

export default function App() {
  const [selectedSlug, setSelectedSlug] = useState<EffectSlug>('fade-in');
  const [viewMode, setViewMode] = useState<'detail' | 'grid'>('detail');
  const [triggerFilter, setTriggerFilter] = useState<TriggerType | '전체'>('전체');

  const selectedEffect = useMemo(
    () =>
      HOMEPAGE_EFFECTS.find((item) => item.slug === selectedSlug) ??
      HOMEPAGE_EFFECTS[0],
    [selectedSlug],
  );

  const handleSelectEffect = (slug: EffectSlug) => {
    setSelectedSlug(slug);
    setViewMode('detail');
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F2F4F6] text-[#191F28] lg:flex-row">
      {/* Left Navigation Sidebar */}
      <Sidebar
        selectedSlug={selectedSlug}
        viewMode={viewMode}
        triggerFilter={triggerFilter}
        onSelectEffect={handleSelectEffect}
        onChangeViewMode={setViewMode}
        onChangeTriggerFilter={setTriggerFilter}
      />

      {/* Main Content: Either 12-Grid Overview OR Live Stage + Code Viewer */}
      {viewMode === 'grid' ? (
        <AllEffectsGrid
          selectedSlug={selectedSlug}
          triggerFilter={triggerFilter}
          onSelectEffect={handleSelectEffect}
        />
      ) : (
        <main className="flex min-h-0 flex-1 flex-col overflow-hidden xl:flex-row">
          <WebpageStage effect={selectedEffect} />
          <CodeViewer effect={selectedEffect} />
        </main>
      )}
    </div>
  );
}
