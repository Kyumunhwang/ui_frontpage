import { useState } from 'react';
import { Menu } from 'lucide-react';
import { AUTH_PATTERNS, type AuthPatternId } from './data/auth12Patterns';
import { Sidebar } from './components/layout/Sidebar';
import { DeviceFrame } from './components/preview/DeviceFrame';
import { CodeViewer } from './components/code/CodeViewer';
import { AllPatternsGrid } from './components/grid/AllPatternsGrid';

export function App() {
  const [selectedId, setSelectedId] = useState<AuthPatternId>('password');
  const [viewMode, setViewMode] = useState<'detail' | 'grid'>('detail');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePattern =
    AUTH_PATTERNS.find((p) => p.id === selectedId) ?? AUTH_PATTERNS[0];

  return (
    <div className="flex min-h-screen bg-[#F2F4F6] text-[#191F28]">
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        onSelectPattern={(id) => {
          setSelectedId(id);
          setViewMode('detail');
        }}
        onChangeViewMode={setViewMode}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E5E8EB] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E8EB] px-3 py-1.5 text-xs font-semibold text-[#191F28]"
          >
            <Menu className="h-4 w-4" />
            인증 방식 12가지
          </button>
          <span className="text-xs font-bold text-[#3182F6]">
            {viewMode === 'grid' ? '전체 12종 보기' : `${activePattern.number}. ${activePattern.title}`}
          </span>
        </header>

        <main className="flex-1 overflow-y-auto">
          {viewMode === 'grid' ? (
            <AllPatternsGrid
              onSelectPattern={(id) => {
                setSelectedId(id);
                setViewMode('detail');
              }}
            />
          ) : (
            <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 p-4 sm:p-6 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <DeviceFrame pattern={activePattern} />
              </div>
              <div className="xl:col-span-5 xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)]">
                <CodeViewer pattern={activePattern} />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
