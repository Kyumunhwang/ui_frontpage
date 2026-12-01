import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface DemoProps {
  compact?: boolean;
}

const MENU_ITEMS = ['홈', '카테고리 전체', '주문·배송 조회', '고객센터'];

export function HamburgerMenuDemo({ compact = false }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('홈');

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#191F28]/15 bg-white shadow-xs ${
        compact ? 'h-[195px]' : 'h-[250px]'
      }`}
    >
      {/* Top Bar with circular 3-line Hamburger icon matching navigation.png */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-3.5 py-2.5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="hamburger-demo-menu"
          aria-label={open ? '전체 메뉴 닫기' : '전체 메뉴 열기'}
          onClick={() => setOpen((prev) => !prev)}
          className={`flex h-9 w-9 flex-col items-center justify-center gap-[4px] rounded-full border transition-all ${
            open
              ? 'border-[#3182F6] bg-[#EEF5FF]'
              : 'border-[#191F28] bg-white hover:border-[#3182F6]'
          }`}
        >
          <span
            className={`h-[2px] w-4 rounded-full bg-[#191F28] transition-transform duration-200 ${
              open ? 'translate-y-[6px] rotate-45 bg-[#3182F6]' : ''
            }`}
          />
          <span
            className={`h-[2px] w-4 rounded-full bg-[#191F28] transition-opacity duration-150 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-[2px] w-4 rounded-full bg-[#191F28] transition-transform duration-200 ${
              open ? '-translate-y-[6px] -rotate-45 bg-[#3182F6]' : ''
            }`}
          />
        </button>

        <span className="rounded-full bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4E5968]">
          {open ? '메뉴 열림 (aria-expanded=true)' : `현재: ${selectedMenu}`}
        </span>
      </div>

      {/* Content / Expanded Dropdown Menu */}
      <div className="relative flex-1 p-3.5">
        <div className="space-y-2">
          <div className="h-3 w-2/3 rounded-full bg-[#F2F4F6]" />
          <div className="h-3 w-full rounded-full bg-[#F2F4F6]" />
          <div className="h-3 w-4/5 rounded-full bg-[#F2F4F6]" />
          <p className="pt-2 text-[11.5px] text-[#8B95A1]">
            좌측 상단 줄 세 개 아이콘(≡)을 눌러 숨겨진 메뉴를 열어보세요.
          </p>
        </div>

        {open && (
          <ul
            id="hamburger-demo-menu"
            className="absolute inset-x-3 top-2 z-20 space-y-1 rounded-xl border border-[#E5E8EB] bg-white p-2 shadow-lg"
          >
            {MENU_ITEMS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMenu(item);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    selectedMenu === item
                      ? 'bg-[#EEF5FF] text-[#3182F6]'
                      : 'text-[#191F28] hover:bg-[#F9FAFB]'
                  }`}
                >
                  <span>{item}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-[#B0B8C1]" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
