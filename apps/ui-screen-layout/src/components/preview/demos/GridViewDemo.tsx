import { useState } from 'react';
import { Check } from 'lucide-react';
import { LandscapeThumb } from './LandscapeThumb';

const GRID_ITEMS = [
  { id: 1, name: 'QA 티셔츠', price: '18,000원' },
  { id: 2, name: '에코백', price: '14,000원' },
  { id: 3, name: '볼캡 모자', price: '22,000원' },
  { id: 4, name: '머그컵', price: '15,500원' },
  { id: 5, name: '스티커 팩', price: '5,500원' },
  { id: 6, name: '데스크 매트', price: '24,000원' },
];

export function GridViewDemo() {
  const [cols, setCols] = useState<2 | 3>(3);
  const [selectedIds, setSelectedIds] = useState<number[]>([1]);

  const toggleItem = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#191F28]">
          선택됨 <span className="text-[#3182F6]">{selectedIds.length}개</span>
        </span>
        <div className="inline-flex rounded-xl bg-[#E5E8EB]/60 p-0.5">
          {([2, 3] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCols(n)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                cols === n ? 'bg-white text-[#3182F6] shadow-xs' : 'text-[#4E5968]'
              }`}
            >
              {n}열 그리드
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-2.5 ${cols === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {GRID_ITEMS.map((item) => {
          const checked = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`group relative overflow-hidden rounded-xl border bg-white p-1.5 text-left transition ${
                checked
                  ? 'border-[#3182F6] ring-2 ring-[#3182F6]/20'
                  : 'border-[#E5E8EB] hover:border-[#B8D4FF]'
              }`}
            >
              <div className="relative">
                <LandscapeThumb
                  variant={checked ? 'blue' : 'muted'}
                  className={cols === 2 ? 'h-20 w-full' : 'h-16 w-full'}
                />
                {checked && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#3182F6] text-white">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                )}
              </div>
              <p className="mt-1.5 truncate text-[11px] font-bold text-[#191F28]">{item.name}</p>
              <p className="text-[10px] font-semibold text-[#3182F6]">{item.price}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
