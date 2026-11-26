import React from 'react';
import { SHOWCASE_CATEGORIES, ShowcaseCategory } from '../data/showcaseCatalog';

interface CategoryFilterProps {
  selectedCategory: '전체' | ShowcaseCategory;
  onSelectCategory: (category: '전체' | ShowcaseCategory) => void;
  counts: Record<'전체' | ShowcaseCategory, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="쇼케이스 카테고리 필터">
      {SHOWCASE_CATEGORIES.map((cat) => {
        const isActive = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(cat.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              isActive
                ? 'bg-[#3182F6] text-white shadow-sm shadow-[#3182F6]/25'
                : 'border border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#D1D6DB] hover:bg-[#F9FAFB] dark:border-[#2C323D] dark:bg-[#181B21] dark:text-[#D1D5DB] dark:hover:bg-[#20242C]'
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-[#F2F4F6] text-[#8B95A1] dark:bg-[#262B35] dark:text-[#9CA3AF]'
              }`}
            >
              {counts[cat.id] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
};
