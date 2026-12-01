import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const DRAWER_MENUS = ['홈', '주문 내역', '쿠폰', '설정'];

export function SideDrawerDemo({ compact = false }: DemoProps) {
  const [open, setOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('주문 내역');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      {/* Underlying Page Header */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="사이드 드로어 열기"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#191F28] hover:bg-[#F2F4F6]"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
        <span className="text-[12.5px] font-bold text-[#191F28]">{activeMenu}</span>
        <span className="text-[11px] font-medium text-[#3182F6]">열기</span>
      </div>

      <div className="flex-1 space-y-2 p-3.5">
        <p className="text-[12.5px] font-bold text-[#191F28]">현재 화면: {activeMenu}</p>
        <p className="text-[11.5px] text-[#8B95A1]">
          좌측 상단 메뉴 버튼을 누르면 옆에서 드로어 패널이 슬라이드되어 나옵니다.
        </p>
      </div>

      {/* Dimmed Backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden={!open}
        className={`absolute inset-0 z-20 flex items-center justify-end bg-[#4E5968]/55 pr-5 transition-opacity duration-200 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-1 text-white/90">
          <ArrowRight className="h-5 w-5 text-[#3182F6]" />
          <span className="text-[10px] font-semibold">배경 탭 닫기</span>
        </div>
      </div>

      {/* Sliding Left Side Drawer matching navigation.png */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="사이드 내비게이션 메뉴"
        aria-hidden={!open}
        className={`absolute inset-y-0 left-0 z-30 flex w-[176px] flex-col justify-between bg-white p-3.5 shadow-xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="mb-2.5 flex items-center justify-between border-b border-[#F2F4F6] pb-2">
            <span className="text-[12px] font-bold text-[#8B95A1]">전체 메뉴</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="사이드 드로어 닫기"
              className="rounded-md p-1 text-[#8B95A1] hover:bg-[#F2F4F6] hover:text-[#191F28]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="space-y-1">
            {DRAWER_MENUS.map((menu) => {
              const isActive = activeMenu === menu;
              return (
                <li key={menu}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu(menu);
                      setOpen(false);
                    }}
                    className={`w-full rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#EEF5FF] text-[#3182F6]'
                        : 'text-[#191F28] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    {menu}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="text-[10px] text-[#8B95A1]">Esc 키로도 닫힙니다</p>
      </aside>
    </div>
  );
}
