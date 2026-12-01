import React, { useState } from 'react';
import { GripVertical, Plus, Sparkles } from 'lucide-react';

interface CardItem {
  id: string;
  label: string;
  expectedGroup: string;
  group: string;
}

const INITIAL_CARDS: CardItem[] = [
  { id: 'c1', label: '티셔츠', expectedGroup: '의류', group: 'pool' },
  { id: 'c2', label: '머그컵', expectedGroup: '주방', group: 'pool' },
  { id: 'c3', label: '도마', expectedGroup: '주방', group: 'pool' },
  { id: 'c4', label: '니트', expectedGroup: '의류', group: 'pool' },
  { id: 'c5', label: '청바지', expectedGroup: '의류', group: 'pool' },
  { id: 'c6', label: '프라이팬', expectedGroup: '주방', group: 'pool' },
];

export const CardSortingDemo: React.FC = () => {
  const [cards, setCards] = useState<CardItem[]>(INITIAL_CARDS);
  const [groups, setGroups] = useState<string[]>(['의류', '주방']);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [dragCardId, setDragCardId] = useState<string | null>(null);
  const [newGroupName, setNewGroupName] = useState('');

  const moveCard = (cardId: string, targetGroup: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, group: targetGroup } : c))
    );
    setSelectedCardId(null);
    setDragCardId(null);
  };

  const addCustomGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newGroupName.trim();
    if (!trimmed || groups.includes(trimmed)) return;
    setGroups((prev) => [...prev, trimmed]);
    setNewGroupName('');
  };

  const placedCount = cards.filter((c) => c.group !== 'pool').length;
  const consensusCount = cards.filter((c) => c.group === c.expectedGroup).length;

  return (
    <div className="space-y-3">
      {/* Progress & Instruction */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 shadow-xs flex items-center justify-between gap-2 flex-wrap">
        <div className="text-xs text-[#4E5968]">
          카드를 드래그하거나 <strong className="text-[#191F28]">클릭 후 그룹</strong>을 눌러 분류하세요.
        </div>
        <span className="text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full tabular-nums">
          분류 완료 {placedCount}/{cards.length}
        </span>
      </div>

      {/* Unsorted Card Pool */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => dragCardId && moveCard(dragCardId, 'pool')}
        className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 space-y-2"
      >
        <div className="text-[11px] font-bold text-[#8B95A1]">미분류 카드</div>
        <div className="flex flex-wrap gap-2 min-h-[38px]">
          {cards
            .filter((c) => c.group === 'pool')
            .map((card) => {
              const isSelected = selectedCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  draggable
                  onDragStart={() => setDragCardId(card.id)}
                  onClick={() =>
                    setSelectedCardId((prev) => (prev === card.id ? null : card.id))
                  }
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6] ring-2 ring-[#3182F6]/20'
                      : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#191F28] hover:border-[#3182F6]'
                  }`}
                >
                  <GripVertical className="w-3 h-3 text-[#8B95A1]" />
                  {card.label}
                </button>
              );
            })}
          {placedCount === cards.length && (
            <span className="text-xs text-[#3182F6] font-medium py-1">
              모든 카드가 그룹에 배치되었습니다!
            </span>
          )}
        </div>
      </div>

      {/* Category Columns */}
      <div className="grid grid-cols-2 gap-3">
        {groups.map((group) => {
          const groupCards = cards.filter((c) => c.group === group);
          return (
            <div
              key={group}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => dragCardId && moveCard(dragCardId, group)}
              onClick={() => selectedCardId && moveCard(selectedCardId, group)}
              className={`min-h-[130px] rounded-2xl border-2 border-dashed p-3 transition-colors ${
                selectedCardId
                  ? 'border-[#3182F6] bg-[#F4F9FF] cursor-pointer'
                  : 'border-[#D1D6DB] bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#191F28]">{group}</span>
                <span className="text-[10px] font-semibold text-[#8B95A1]">
                  {groupCards.length}개
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {groupCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    draggable
                    onDragStart={() => setDragCardId(card.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      moveCard(card.id, 'pool');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#E8F3FF] text-[#3182F6] text-xs font-semibold hover:bg-[#D1E4FF]"
                  >
                    {card.label} ×
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Open Card Sorting: Add Custom Category */}
      <form onSubmit={addCustomGroup} className="flex gap-2">
        <input
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          placeholder="개방형 테스트: 새 카테고리 직접 추가 (예: 생활잡화)"
          className="flex-1 text-xs px-3 py-2 rounded-xl bg-white border border-[#E5E8EB] text-[#191F28] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#191F28] text-white text-xs font-semibold hover:bg-[#333D4B]"
        >
          <Plus className="w-3.5 h-3.5" />
          추가
        </button>
      </form>

      {/* Similarity / Consensus Summary */}
      {placedCount > 0 && (
        <div className="rounded-2xl bg-[#E8F3FF] border border-[#D1E4FF] p-3 text-xs flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-semibold text-[#1B64DA]">
            <Sparkles className="w-3.5 h-3.5" />
            기존 IA 모델과의 카테고리 일치율
          </span>
          <span className="font-bold text-[#3182F6] tabular-nums">
            {Math.round((consensusCount / placedCount) * 100)}% ({consensusCount}/{placedCount})
          </span>
        </div>
      )}
    </div>
  );
};
