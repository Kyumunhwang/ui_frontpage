import { LayoutGrid, ShieldCheck, X } from 'lucide-react';
import { AUTH_PATTERNS, type AuthPatternId } from '../../data/auth12Patterns';

interface SidebarProps {
  selectedId: AuthPatternId;
  viewMode: 'detail' | 'grid';
  onSelectPattern: (id: AuthPatternId) => void;
  onChangeViewMode: (mode: 'detail' | 'grid') => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({
  selectedId,
  viewMode,
  onSelectPattern,
  onChangeViewMode,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: AuthPatternId) => {
    onSelectPattern(id);
    onChangeViewMode('detail');
    onCloseMobile?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#191F28]/40 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-[#E5E8EB] bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header matching reference image branding */}
        <div className="border-b border-[#E5E8EB] px-5 pt-5 pb-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4E5968]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#3182F6]" />
                <span>로그인 · 계정 확인</span>
              </div>
              <h1 className="mt-1 text-lg font-extrabold tracking-tight text-[#191F28]">
                인증 방식 12가지
              </h1>
              <p className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#3182F6]">
                LOGIN & AUTHENTICATION
              </p>
            </div>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-lg p-1.5 text-[#8B95A1] hover:bg-[#F2F4F6] lg:hidden"
                aria-label="메뉴 닫기"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onChangeViewMode(viewMode === 'grid' ? 'detail' : 'grid');
              onCloseMobile?.();
            }}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              viewMode === 'grid'
                ? 'border-[#3182F6] bg-[#3182F6] text-white shadow-sm'
                : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#191F28] hover:border-[#3182F6] hover:text-[#3182F6]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {viewMode === 'grid' ? '상세 워크벤치로 돌아가기' : '전체 12종 그리드 보기'}
          </button>
        </div>

        {/* 01~12 Menu List */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1" aria-label="인증 방식 12가지 목록">
          {AUTH_PATTERNS.map((item) => {
            const isActive = viewMode === 'detail' && selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                  isActive
                    ? 'bg-[#E8F3FF] text-[#3182F6]'
                    : 'text-[#191F28] hover:bg-[#F2F4F6]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold transition ${
                      isActive
                        ? 'bg-[#3182F6] text-white'
                        : 'bg-[#F2F4F6] text-[#4E5968] group-hover:bg-white'
                    }`}
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-semibold leading-tight">
                      {item.title}
                    </div>
                    <div
                      className={`truncate text-[11px] mt-0.5 ${
                        isActive ? 'text-[#3182F6]/80' : 'text-[#8B95A1]'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <span
                  className={`ml-2 shrink-0 text-[10px] font-semibold tracking-wide ${
                    isActive ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                  }`}
                >
                  {item.engLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#E5E8EB] px-5 py-3 text-[11px] text-[#8B95A1]">
          실무 인증 · 보안 UX 레퍼런스 v1.0
        </div>
      </aside>
    </>
  );
}
