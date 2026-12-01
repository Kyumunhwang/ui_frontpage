import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';

interface OrderRow {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  status: '배송중' | '결제완료' | '배송완료';
}

const LIST_ROWS: OrderRow[] = [
  { id: 1, title: 'QA마켓 티셔츠', subtitle: '화이트 · L · 1개', price: '18,000원', status: '배송중' },
  { id: 2, title: 'QA 체크리스트 노트', subtitle: '스프링 제본 · 2권', price: '12,000원', status: '결제완료' },
  { id: 3, title: '디버깅 머그컵', subtitle: '매트 블랙 · 350ml', price: '15,500원', status: '배송완료' },
  { id: 4, title: '단축키 데스크 매트', subtitle: '800×300mm · 1개', price: '24,000원', status: '배송완료' },
  { id: 5, title: 'QA 스티커 팩', subtitle: '리무버블 · 12종 세트', price: '5,500원', status: '배송완료' },
];

export function ListLayoutDemo() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number>(1);

  const filtered = LIST_ROWS.filter(
    (row) =>
      row.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      row.subtitle.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center gap-2 rounded-xl border border-[#E5E8EB] bg-white px-3 py-2">
        <Search className="h-3.5 w-3.5 text-[#8B95A1]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="주문 항목 검색 (예: 티셔츠)"
          className="w-full bg-transparent text-xs text-[#191F28] placeholder-[#8B95A1] focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D1D6DB] bg-white px-4 py-10 text-center">
          <p className="text-xs font-semibold text-[#4E5968]">일치하는 목록 항목이 없습니다</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-2 rounded-lg bg-[#E8F3FF] px-3 py-1 text-[11px] font-bold text-[#3182F6]"
          >
            검색 초기화
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-[#F2F4F6] overflow-hidden rounded-2xl border border-[#E5E8EB] bg-white">
          {filtered.map((item) => {
            const active = selectedId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full items-center gap-3 px-3.5 py-3 text-left transition ${
                    active ? 'bg-[#F4F8FF]' : 'hover:bg-[#F9FAFB]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? 'bg-[#3182F6] text-white'
                        : 'bg-[#F2F4F6] text-[#4E5968]'
                    }`}
                  >
                    {item.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-bold text-[#191F28]">{item.title}</p>
                      <span className="shrink-0 rounded bg-[#E8F3FF] px-1.5 py-0.5 text-[10px] font-bold text-[#3182F6]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[#8B95A1]">{item.subtitle}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <span className="text-xs font-bold text-[#191F28]">{item.price}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-[#B0B8C1]" />
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
