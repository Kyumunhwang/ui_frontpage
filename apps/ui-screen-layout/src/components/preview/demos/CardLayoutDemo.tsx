import { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { LandscapeThumb } from './LandscapeThumb';

interface ProductItem {
  id: string;
  badge: string;
  title: string;
  price: string;
  tag: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: 'tshirt',
    badge: 'BEST',
    title: 'QA마켓 티셔츠',
    price: '18,000원',
    tag: '무료배송 · 당일출고',
  },
  {
    id: 'hoodie',
    badge: 'NEW',
    title: 'QA마켓 후드집업',
    price: '42,000원',
    tag: '오늘 출발 가능',
  },
];

export function CardLayoutDemo() {
  const [likedIds, setLikedIds] = useState<string[]>(['tshirt']);
  const [selectedId, setSelectedId] = useState<string>('tshirt');
  const [cartCount, setCartCount] = useState<number>(0);

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold text-[#8B95A1]">연관 정보 묶음 상자</p>
          <h4 className="text-sm font-bold text-[#191F28]">QA마켓 추천 상품</h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F3FF] px-2.5 py-1 text-[11px] font-bold text-[#3182F6]">
          <ShoppingBag className="h-3 w-3" />
          담김 {cartCount}
        </span>
      </div>

      <div className="space-y-3">
        {PRODUCTS.map((product) => {
          const isLiked = likedIds.includes(product.id);
          const isSelected = selectedId === product.id;

          return (
            <article
              key={product.id}
              onClick={() => setSelectedId(product.id)}
              className={`cursor-pointer overflow-hidden rounded-2xl border bg-white p-3 transition-all ${
                isSelected
                  ? 'border-[#3182F6] shadow-[0_6px_20px_rgba(49,130,246,0.12)]'
                  : 'border-[#E5E8EB] shadow-xs hover:border-[#B8D4FF]'
              }`}
            >
              <div className="relative">
                <LandscapeThumb className="h-28 w-full" />
                <span className="absolute left-2.5 top-2.5 rounded-md bg-[#191F28]/80 px-2 py-0.5 text-[10px] font-bold text-white">
                  {product.badge}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(product.id);
                  }}
                  aria-label={`${product.title} 찜하기`}
                  className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      isLiked ? 'fill-[#F04452] text-[#F04452]' : 'text-[#8B95A1]'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-3 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#191F28]">{product.title}</p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#3182F6]">{product.price}</p>
                  <p className="mt-1 text-[11px] text-[#8B95A1]">{product.tag}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCartCount((c) => c + 1);
                  }}
                  className="shrink-0 rounded-xl bg-[#E8F3FF] px-3 py-1.5 text-xs font-bold text-[#3182F6] transition hover:bg-[#3182F6] hover:text-white"
                >
                  담기
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
