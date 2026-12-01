import type { RefObject } from 'react';

export type TriggerType = '진입' | '스크롤' | '호버' | '루프';

export type EffectSlug =
  | 'fade-in'
  | 'slide-up'
  | 'stagger'
  | 'parallax'
  | 'scroll-reveal'
  | 'sticky'
  | 'hover-lift'
  | 'magnetic-button'
  | 'marquee'
  | 'count-up'
  | 'typewriter'
  | 'mask-reveal';

export interface DemoProps {
  replayKey: number;
  speed: number;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
}

export interface UxGuide {
  whenToUse: string;
  bestPractice: string;
  performanceTip: string;
}

export interface HomepageEffect {
  id: string;
  slug: EffectSlug;
  title: string;
  englishTitle: string;
  keyword: string;
  triggerType: TriggerType;
  summary: string;
  recommendedTiming: string;
  accentBg: string;
  accentText: string;
  uxGuide: UxGuide;
  reactCode: string;
  htmlCode: string;
}

export const TRIGGER_BADGE_STYLES: Record<
  TriggerType,
  { bg: string; text: string; dot: string }
> = {
  진입: {
    bg: 'bg-[#E8F3FF]',
    text: 'text-[#1B64DA]',
    dot: 'bg-[#3182F6]',
  },
  스크롤: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
  },
  호버: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500',
  },
  루프: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    dot: 'bg-violet-500',
  },
};

export const HOMEPAGE_EFFECTS: HomepageEffect[] = [
  {
    id: '01',
    slug: 'fade-in',
    title: '페이드 인',
    englishTitle: 'Fade In',
    keyword: '은은함',
    triggerType: '진입',
    summary:
      '화면이 로드되거나 요소가 뷰포트에 들어올 때 투명도와 미세 스케일을 부드럽게 전환해 정돈된 첫인상을 제공합니다.',
    recommendedTiming: '600ms · cubic-bezier(0.22, 1, 0.36, 1)',
    accentBg: 'bg-blue-50',
    accentText: 'text-[#3182F6]',
    uxGuide: {
      whenToUse:
        '히어로 섹션 헤드라인, 브랜드 슬로건, 초기 랜딩 CTA 버튼처럼 시선을 방해하지 않고 자연스럽게 정보를 열어야 할 때 사용합니다.',
      bestPractice:
        '순수 opacity만 바꾸기보다 scale(0.98) -> scale(1) 또는 4~8px 수준의 미세 이동을 더하면 훨씬 완성도 높은 느낌이 납니다.',
      performanceTip:
        'opacity와 transform은 GPU 합성 레이어에서 처리되어 리플로우 없이 60fps를 유지합니다. prefers-reduced-motion 미디어 쿼리 대응을 권장합니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

export function FadeInHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="mx-auto max-w-xl rounded-3xl bg-white p-10 shadow-sm border border-slate-100">
      <div
        className={\`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] \${
          visible ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[0.98] blur-[2px]'
        }\`}
      >
        <span className="inline-block rounded-full bg-[#E8F3FF] px-3 py-1 text-xs font-semibold text-[#3182F6]">
          새로운 시작
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#191F28]">
          Hello.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4E5968]">
          불필요한 장식 없이 본질에 집중한 인터랙션으로 브랜드의 첫인상을 설계하세요.
        </p>
        <button
          type="button"
          className="mt-6 rounded-full bg-[#3182F6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B64DA]"
        >
          시작하기
        </button>
      </div>
    </section>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .fade-hero {
      max-width: 520px;
      margin: 40px auto;
      padding: 40px;
      border-radius: 24px;
      background: #ffffff;
      border: 1px solid #e5e8eb;
      font-family: 'Pretendard', sans-serif;
      opacity: 0;
      transform: scale(0.98);
      filter: blur(2px);
      transition: opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
                  transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
                  filter 700ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .fade-hero.is-visible {
      opacity: 1;
      transform: scale(1);
      filter: blur(0);
    }
    .fade-btn {
      margin-top: 20px;
      padding: 12px 24px;
      border: 0;
      border-radius: 999px;
      background: #3182f6;
      color: #fff;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <section class="fade-hero" id="hero">
    <h1 style="font-size: 36px; margin: 0; color: #191f28;">Hello.</h1>
    <p style="color: #4e5968; line-height: 1.6;">
      은은하게 열리는 화면 전환으로 정돈된 첫인상을 전달합니다.
    </p>
    <button class="fade-btn">시작하기</button>
  </section>
  <script>
    requestAnimationFrame(() => {
      document.getElementById('hero').classList.add('is-visible');
    });
  </script>
</body>
</html>`,
  },
  {
    id: '02',
    slug: 'slide-up',
    title: '슬라이드 업',
    englishTitle: 'Slide Up',
    keyword: '첫인상',
    triggerType: '진입',
    summary:
      '콘텐츠가 아래에서 위로 부드럽게 떠오르며 시선의 흐름을 위쪽으로 자연스럽게 끌어올리는 대표 랜딩 모션입니다.',
    recommendedTiming: '650ms · cubic-bezier(0.16, 1, 0.3, 1)',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    uxGuide: {
      whenToUse:
        '신규 컬렉션 소개, 핵심 기능 카드 3종 배치, 히어로 영역의 타이틀과 서브 카드가 동시에 주목받아야 할 때 적합합니다.',
      bestPractice:
        '이동 거리는 20px~32px 내외로 제한하고 감속 비율이 큰 ease-out 곡선을 사용해야 무겁지 않고 탄력 있는 첫인상을 줍니다.',
      performanceTip:
        'top/margin-top 대신 transform: translate3d(0, 28px, 0)을 사용해야 레이아웃 재계산(Reflow)을 피할 수 있습니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

const COLLECTIONS = [
  { title: '미니멀 에디션', tag: 'NEW', color: 'bg-amber-300' },
  { title: '클라우드 워크스페이스', tag: 'PRO', color: 'bg-sky-200' },
  { title: '라이트 키트', tag: 'HOT', color: 'bg-rose-200' },
];

export function SlideUpSection() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="mx-auto max-w-2xl rounded-3xl bg-white p-8 border border-slate-100">
      <div
        className={\`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] \${
          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
        }\`}
      >
        <p className="text-xs font-semibold text-[#3182F6]">2026 COLLECTION</p>
        <h2 className="mt-1 text-2xl font-bold text-[#191F28]">New Collection</h2>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {COLLECTIONS.map((item, idx) => (
          <div
            key={item.title}
            style={{ transitionDelay: \`\${120 + idx * 90}ms\` }}
            className={\`rounded-2xl p-5 border border-slate-900/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] \${item.color} \${
              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }\`}
          >
            <span className="text-[11px] font-bold text-[#191F28]/70">{item.tag}</span>
            <p className="mt-6 text-sm font-bold text-[#191F28]">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Pretendard', sans-serif; background: #f2f4f6; padding: 32px; }
    .slide-wrap { max-width: 640px; margin: 0 auto; background: #fff; padding: 32px; border-radius: 24px; }
    .slide-item {
      opacity: 0;
      transform: translate3d(0, 28px, 0);
      transition: opacity 650ms cubic-bezier(0.16, 1, 0.3, 1),
                  transform 650ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .slide-item.show { opacity: 1; transform: translate3d(0, 0, 0); }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 20px; }
    .card { padding: 20px; border-radius: 16px; font-weight: 700; color: #191f28; }
  </style>
</head>
<body>
  <section class="slide-wrap">
    <h2 class="slide-item" style="margin:0;">New Collection</h2>
    <div class="grid">
      <div class="card slide-item" style="background:#fcd34d; transition-delay: 100ms;">에디션 01</div>
      <div class="card slide-item" style="background:#bfdbfe; transition-delay: 190ms;">에디션 02</div>
      <div class="card slide-item" style="background:#fecdd3; transition-delay: 280ms;">에디션 03</div>
    </div>
  </section>
  <script>
    requestAnimationFrame(() => {
      document.querySelectorAll('.slide-item').forEach((el) => el.classList.add('show'));
    });
  </script>
</body>
</html>`,
  },
  {
    id: '03',
    slug: 'stagger',
    title: '스태거',
    englishTitle: 'Stagger',
    keyword: '리듬감',
    triggerType: '진입',
    summary:
      '여러 개의 카드나 리스트 아이템이 일정한 시간차(Stagger)를 두고 순차적으로 등장해 경쾌한 리듬감을 만듭니다.',
    recommendedTiming: '480ms · item delay +75ms',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-600',
    uxGuide: {
      whenToUse:
        '기능 그리드(Bento UI), 포트폴리오 썸네일, 요금제 비교 카드, 대시보드 위젯 등 4개 이상의 반복 요소를 보여줄 때 사용합니다.',
      bestPractice:
        '항목당 지연 시간은 50ms~90ms가 적당합니다. 6개 이상의 카드라면 전체 완료 시간이 1.2초를 넘기지 않도록 간격을 조절하세요.',
      performanceTip:
        '각 카드의 인라인 style={{ transitionDelay: `${index * 75}ms` }} 패턴을 활용하면 추가 라이브러리 없이 깔끔하게 순차 모션을 구현할 수 있습니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

const ITEMS = [
  { label: '디자인 시스템', bg: 'bg-amber-300' },
  { label: '실시간 협업', bg: 'bg-sky-200' },
  { label: '자동 배포', bg: 'bg-rose-200' },
  { label: '성능 분석', bg: 'bg-emerald-200' },
  { label: '보안 감사', bg: 'bg-violet-200' },
  { label: '다국어 지원', bg: 'bg-orange-100' },
];

export function StaggerGrid() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-3.5 max-w-xl mx-auto">
      {ITEMS.map((item, index) => (
        <div
          key={item.label}
          style={{ transitionDelay: \`\${index * 75}ms\` }}
          className={\`rounded-2xl p-5 border border-slate-900/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] \${item.bg} \${
            ready ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
          }\`}
        >
          <span className="block h-2 w-6 rounded-full bg-[#191F28]" />
          <p className="mt-5 text-sm font-bold text-[#191F28]">{item.label}</p>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .stagger-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      max-width: 560px;
      margin: 40px auto;
      font-family: 'Pretendard', sans-serif;
    }
    .stagger-card {
      padding: 20px;
      border-radius: 16px;
      opacity: 0;
      transform: translate3d(0, 20px, 0) scale(0.95);
      transition: opacity 500ms cubic-bezier(0.22, 1, 0.36, 1),
                  transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .stagger-card.active {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
  </style>
</head>
<body>
  <div class="stagger-grid" id="grid">
    <div class="stagger-card" style="background:#fcd34d">카드 01</div>
    <div class="stagger-card" style="background:#bfdbfe">카드 02</div>
    <div class="stagger-card" style="background:#fecdd3">카드 03</div>
    <div class="stagger-card" style="background:#a7f3d0">카드 04</div>
    <div class="stagger-card" style="background:#ddd6fe">카드 05</div>
    <div class="stagger-card" style="background:#fef3c7">카드 06</div>
  </div>
  <script>
    const cards = document.querySelectorAll('.stagger-card');
    requestAnimationFrame(() => {
      cards.forEach((card, index) => {
        card.style.transitionDelay = index * 75 + 'ms';
        card.classList.add('active');
      });
    });
  </script>
</body>
</html>`,
  },
  {
    id: '04',
    slug: 'parallax',
    title: '패럴랙스',
    englishTitle: 'Parallax',
    keyword: '깊이감',
    triggerType: '스크롤',
    summary:
      '스크롤 위치에 따라 배경, 중간 레이어, 전경 카드가 서로 다른 속도로 움직여 입체적인 공간감과 깊이감을 형성합니다.',
    recommendedTiming: '스크롤 연동 · passive listener + translate3d',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-600',
    uxGuide: {
      whenToUse:
        '브랜드 스토리텔링, 제품 비주얼 쇼케이스, Explore 배너 등 사용자가 스크롤하며 공간감을 경험해야 하는 섹션에 활용합니다.',
      bestPractice:
        '레이어 간 속도 차이를 과도하게 주면 어지러움을 유발할 수 있으므로 배경(0.15~0.25x), 전경(0.45~0.65x) 범위로 절제하세요.',
      performanceTip:
        'scroll 이벤트 리스너에 { passive: true }를 지정하고 requestAnimationFrame으로 값을 보간해 프레임 드랍을 방지합니다.',
    },
    reactCode: `import { useEffect, useRef, useState } from 'react';

export function ParallaxShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(el.scrollTop);
      });
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="h-[380px] overflow-y-auto rounded-3xl border border-slate-200 bg-sky-100">
      <div className="relative h-[680px] overflow-hidden p-6">
        <div
          style={{ transform: \`translate3d(0, \${scrollY * 0.2}px, 0)\` }}
          className="absolute right-10 top-10 h-16 w-16 rounded-full bg-amber-300 shadow-sm"
        />
        <div
          style={{ transform: \`translate3d(0, \${scrollY * 0.35}px, 0)\` }}
          className="mt-4 text-3xl font-extrabold text-[#191F28]"
        >
          Explore Depth
        </div>
        <div
          style={{ transform: \`translate3d(0, \${-scrollY * 0.12}px, 0)\` }}
          className="relative z-10 mt-14 rounded-2xl bg-white p-5 shadow-md"
        >
          전경 카드 01 (빠른 레이어)
        </div>
        <div
          style={{ transform: \`translate3d(0, \${-scrollY * 0.22}px, 0)\` }}
          className="relative z-10 mt-4 rounded-2xl bg-amber-300 p-5 font-bold shadow-md"
        >
          전경 카드 02 (더 가까운 레이어)
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; font-family: 'Pretendard', sans-serif; }
    .parallax-stage { height: 220vh; position: relative; background: linear-gradient(#dbeafe, #eff6ff); overflow: hidden; padding: 48px 24px; }
    .sun { position: fixed; right: 60px; top: 60px; width: 72px; height: 72px; border-radius: 50%; background: #fbbf24; }
    .layer-card { max-width: 480px; margin: 80px auto 0; padding: 24px; border-radius: 18px; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,0.08); will-change: transform; }
  </style>
</head>
<body>
  <div class="parallax-stage">
    <div class="sun" id="sun"></div>
    <h1 style="text-align:center;">Explore</h1>
    <div class="layer-card" id="cardA">전경 카드 A</div>
    <div class="layer-card" id="cardB" style="background:#fcd34d;">전경 카드 B</div>
  </div>
  <script>
    const sun = document.getElementById('sun');
    const cardA = document.getElementById('cardA');
    const cardB = document.getElementById('cardB');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      requestAnimationFrame(() => {
        sun.style.transform = \`translate3d(0, \${y * 0.18}px, 0)\`;
        cardA.style.transform = \`translate3d(0, \${-y * 0.1}px, 0)\`;
        cardB.style.transform = \`translate3d(0, \${-y * 0.2}px, 0)\`;
      });
    }, { passive: true });
  </script>
</body>
</html>`,
  },
  {
    id: '05',
    slug: 'scroll-reveal',
    title: '스크롤 리빌',
    englishTitle: 'Scroll Reveal',
    keyword: '몰입',
    triggerType: '스크롤',
    summary:
      '사용자가 스크롤하여 특정 섹션이 화면에 들어오는 순간 IntersectionObserver가 감지해 콘텐츠를 선명하게 드러냅니다.',
    recommendedTiming: 'IntersectionObserver threshold: 0.25',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    uxGuide: {
      whenToUse:
        '긴 랜딩 페이지의 기능 소개 섹션, 고객 사례, 단계별 서비스 설명 등 스크롤에 맞춰 이야기를 풀어나갈 때 필수입니다.',
      bestPractice:
        'threshold를 0.2~0.3으로 설정하고 한 번 노출된 섹션은 unobserve()로 관찰을 해제하여 다시 스크롤할 때 깜빡이지 않게 합니다.',
      performanceTip:
        'scroll 이벤트에서 getBoundingClientRect()를 반복 호출하는 대신 브라우저 네이티브 IntersectionObserver를 쓰면 메인 스레드 부하가 거의 없습니다.',
    },
    reactCode: `import { useEffect, useRef, useState } from 'react';

function RevealSection({
  title,
  desc,
  bg,
}: {
  title: string;
  desc: string;
  bg: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.unobserve(target);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={\`rounded-2xl p-7 border border-slate-900/10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] \${bg} \${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }\`}
    >
      <h3 className="text-lg font-bold text-[#191F28]">{title}</h3>
      <p className="mt-2 text-sm text-[#4E5968]">{desc}</p>
    </section>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Pretendard', sans-serif; padding: 24px; background: #f2f4f6; }
    .reveal-box {
      max-width: 560px; margin: 120px auto; padding: 32px; border-radius: 20px;
      background: #fff; opacity: 0; transform: translate3d(0, 32px, 0);
      transition: opacity 700ms ease, transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .reveal-box.is-in { opacity: 1; transform: translate3d(0, 0, 0); }
  </style>
</head>
<body>
  <div style="height: 45vh; display:grid; place-items:center;">아래로 스크롤해 보세요 ↓</div>
  <section class="reveal-box" style="background:#fcd34d;">Section 1 — 핵심 가치</section>
  <section class="reveal-box" style="background:#dbeafe;">Section 2 — 사용자 경험</section>
  <script>
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('.reveal-box').forEach((el) => io.observe(el));
  </script>
</body>
</html>`,
  },
  {
    id: '06',
    slug: 'sticky',
    title: '스티키',
    englishTitle: 'Sticky',
    keyword: '집중',
    triggerType: '스크롤',
    summary:
      '좌측 핵심 요약 패널은 화면에 고정(Sticky)된 상태로 유지되고, 우측 상세 리스트가 스크롤되며 시선을 한 곳에 집중시킵니다.',
    recommendedTiming: 'CSS position: sticky · top: 24px',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-600',
    uxGuide: {
      whenToUse:
        '상품 상세 스펙, 단계별 온보딩 가이드, 좌측 비주얼 고정 + 우측 기능 설명 같은 2단 스플릿 스토리텔링 레이아웃에 최적입니다.',
      bestPractice:
        'position: sticky가 동작하려면 조상 요소에 overflow: hidden이 없어야 합니다. 스크롤 컨테이너가 필요할 땐 overflow-x: clip을 사용하세요.',
      performanceTip:
        'JS로 scrollTop을 계산해 fixed 토글하는 방식보다 네이티브 CSS position: sticky가 훨씬 부드럽고 떨림이 없습니다.',
    },
    reactCode: `const STEPS = [
  { step: '01', title: '직관적인 탐색', body: '고정된 내비게이션으로 현재 맥락을 잃지 않습니다.' },
  { step: '02', title: '핵심 정보 집중', body: '좌측 요약 카드가 스크롤 중에도 시야에 머뭅니다.' },
  { step: '03', title: '자연스러운 전환', body: '섹션이 끝나면 부모 컨테이너와 함께 자연스럽게 빠져나갑니다.' },
];

export function StickySplitSection() {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white border border-slate-200 overflow-x-clip">
      <header className="sticky top-0 z-10 bg-[#191F28] px-6 py-3 text-xs font-bold tracking-wider text-white">
        MENU · 메뉴
      </header>
      <div className="grid grid-cols-12 gap-6 p-6">
        <aside className="col-span-5">
          <div className="sticky top-14 rounded-2xl bg-[#FF4D4D] p-6 text-white shadow-md">
            <span className="text-xs font-semibold opacity-80">PINNED</span>
            <h3 className="mt-2 text-2xl font-extrabold">STICKY</h3>
            <p className="mt-2 text-xs leading-relaxed opacity-90">
              우측 콘텐츠를 스크롤하는 동안 핵심 요약 영역을 화면에 고정합니다.
            </p>
          </div>
        </aside>
        <div className="col-span-7 space-y-4">
          {STEPS.map((item) => (
            <article key={item.step} className="rounded-2xl bg-[#F2F4F6] p-6">
              <span className="text-xs font-bold text-[#3182F6]">STEP {item.step}</span>
              <h4 className="mt-1 font-bold text-[#191F28]">{item.title}</h4>
              <p className="mt-2 text-sm text-[#4E5968]">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; font-family: 'Pretendard', sans-serif; background: #f2f4f6; }
    .topbar { position: sticky; top: 0; background: #191f28; color: #fff; padding: 14px 24px; font-weight: 700; z-index: 10; }
    .split { display: grid; grid-template-columns: 240px 1fr; gap: 24px; max-width: 760px; margin: 32px auto; padding: 0 20px; }
    .sticky-box { position: sticky; top: 72px; background: #ff4d4d; color: #fff; padding: 28px; border-radius: 20px; font-weight: 800; }
    .row { background: #fff; padding: 28px; border-radius: 16px; margin-bottom: 16px; min-height: 160px; }
  </style>
</head>
<body>
  <header class="topbar">MENU · 메뉴</header>
  <main class="split">
    <aside><div class="sticky-box">STICKY</div></aside>
    <section>
      <div class="row">섹션 1 설명</div>
      <div class="row">섹션 2 설명</div>
      <div class="row">섹션 3 설명</div>
      <div class="row">섹션 4 설명</div>
    </section>
  </main>
</body>
</html>`,
  },
  {
    id: '07',
    slug: 'hover-lift',
    title: '호버 리프트',
    englishTitle: 'Hover Lift',
    keyword: '클릭 유도',
    triggerType: '호버',
    summary:
      '마우스 포인터를 올리면 카드가 살짝 떠오르며 깊이감 있는 그림자가 펼쳐져 클릭 가능한 요소임을 직관적으로 알려줍니다.',
    recommendedTiming: '260ms · cubic-bezier(0.22, 1, 0.36, 1)',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    uxGuide: {
      whenToUse:
        '요금제 카드, 블로그 아티클 목록, 대시보드 선택지 등 사용자가 클릭해 상세 페이지로 이동해야 하는 카드 UI에 활용합니다.',
      bestPractice:
        '단순히 scale만 키우기보다 -translate-y-2와 부드러운 그림자(box-shadow) 확장을 결합하면 종이가 책상에서 살짝 들리는 듯한 입체감이 납니다.',
      performanceTip:
        '모바일 터치 환경에서는 hover가 고착될 수 있으므로 active:scale-[0.99] 피드백을 함께 넣어주세요.',
    },
    reactCode: `const CARDS = [
  { title: '스타터 플랜', desc: '초기 팀을 위한 핵심 기능', bg: 'bg-sky-100' },
  { title: '그로스 플랜', desc: '성장하는 조직의 표준 선택', bg: 'bg-amber-300' },
  { title: '엔터프라이즈', desc: '전담 보안 및 커스텀 연동', bg: 'bg-rose-100' },
];

export function HoverLiftCards() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
      {CARDS.map((card) => (
        <button
          key={card.title}
          type="button"
          className={\`group text-left rounded-2xl p-5 border border-slate-900/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:shadow-[0_18px_36px_-12px_rgba(25,31,40,0.2)] active:scale-[0.99] \${card.bg}\`}
        >
          <div className="h-16 rounded-xl bg-white/80 p-3 transition-transform duration-300 group-hover:scale-[1.02]">
            <span className="text-xs font-bold text-[#3182F6]">선택 가능 →</span>
          </div>
          <h3 className="mt-4 text-sm font-bold text-[#191F28]">{card.title}</h3>
          <p className="mt-1 text-xs text-[#4E5968]">{card.desc}</p>
        </button>
      ))}
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .lift-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; max-width: 620px; margin: 48px auto; font-family: 'Pretendard', sans-serif; }
    .lift-card {
      padding: 20px; border-radius: 18px; border: 1px solid rgba(0,0,0,0.08); cursor: pointer;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms ease;
    }
    .lift-card:hover {
      transform: translate3d(0, -10px, 0);
      box-shadow: 0 20px 35px -12px rgba(25, 31, 40, 0.22);
    }
  </style>
</head>
<body>
  <div class="lift-grid">
    <div class="lift-card" style="background:#dbeafe;">스타터</div>
    <div class="lift-card" style="background:#fcd34d;">그로스</div>
    <div class="lift-card" style="background:#ffe4e6;">엔터프라이즈</div>
  </div>
</body>
</html>`,
  },
  {
    id: '08',
    slug: 'magnetic-button',
    title: '마그네틱 버튼',
    englishTitle: 'Magnetic',
    keyword: '손맛',
    triggerType: '호버',
    summary:
      '마우스 커서가 버튼 주변에 다가가면 자석에 끌리듯 버튼과 내부 텍스트가 미세하게 따라와 쫀득한 클릭 손맛을 선사합니다.',
    recommendedTiming: '커서 추적 · strength 0.32 + spring return',
    accentBg: 'bg-blue-50',
    accentText: 'text-[#3182F6]',
    uxGuide: {
      whenToUse:
        '구매하기, 무료 체험 시작, 문의하기 등 페이지에서 전환율(Conversion)이 가장 중요한 핵심 CTA 버튼에 포인트로 적용합니다.',
      bestPractice:
        '한 화면에 마그네틱 버튼이 너무 많으면 산만해집니다. 가장 중요한 1~2개의 CTA에만 적용하고 최대 이동 반경을 14px 이하로 제한하세요.',
      performanceTip:
        'onMouseLeave 시 CSS transition을 잠깐 활성화해 원위치로 탄성 복귀시키고, 이동 중에는 requestAnimationFrame으로 좌표를 갱신합니다.',
    },
    reactCode: `import { useRef, useState } from 'react';

export function MagneticButton({ label = '구매하기' }: { label?: string }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.32, y: relY * 0.32 });
  };

  const handleMouseLeave = () => {
    setHovering(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: \`translate3d(\${offset.x}px, \${offset.y}px, 0)\`,
        transition: hovering
          ? 'transform 90ms ease-out'
          : 'transform 420ms cubic-bezier(0.22, 1.4, 0.36, 1)',
      }}
      className="rounded-full bg-[#3182F6] px-8 py-4 text-base font-bold text-white shadow-[0_12px_24px_-8px_rgba(49,130,246,0.55)] hover:bg-[#1B64DA]"
    >
      <span
        style={{
          transform: \`translate3d(\${offset.x * 0.35}px, \${offset.y * 0.35}px, 0)\`,
        }}
        className="inline-block transition-transform duration-100"
      >
        {label}
      </span>
    </button>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { display: grid; place-items: center; height: 100vh; margin: 0; font-family: 'Pretendard', sans-serif; }
    .mag-btn {
      padding: 16px 36px; border: 0; border-radius: 999px;
      background: #3182f6; color: #fff; font-size: 16px; font-weight: 700;
      cursor: pointer; box-shadow: 0 12px 24px -8px rgba(49,130,246,0.55);
      transition: transform 420ms cubic-bezier(0.22, 1.4, 0.36, 1);
    }
  </style>
</head>
<body>
  <button class="mag-btn" id="magBtn">구매하기</button>
  <script>
    const btn = document.getElementById('magBtn');
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.32;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.32;
      btn.style.transition = 'transform 80ms ease-out';
      btn.style.transform = \`translate3d(\${x}px, \${y}px, 0)\`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 420ms cubic-bezier(0.22, 1.4, 0.36, 1)';
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  </script>
</body>
</html>`,
  },
  {
    id: '09',
    slug: 'marquee',
    title: '마퀴',
    englishTitle: 'Marquee',
    keyword: '신뢰',
    triggerType: '루프',
    summary:
      '파트너사 로고나 고객 후기 배지가 끊김 없이 무한히 흐르며 서비스의 규모감과 사회적 신뢰(Social Proof)를 전달합니다.',
    recommendedTiming: 'linear infinite · 듀얼 트랙 역방향',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    uxGuide: {
      whenToUse:
        '도입 고객사 로고 배너("함께하는 브랜드"), 실시간 사용자 후기 스트림, 지원 플랫폼 아이콘 나열 영역에 활용합니다.',
      bestPractice:
        '동일한 트랙을 2번 복제해 -50% 지점에서 0%로 루프되도록 맞추고, 양쪽 끝에 gradient mask를 씌우면 경계가 자연스럽게 사라집니다.',
      performanceTip:
        'JavaScript setInterval 대신 순수 CSS @keyframes transform: translate3d(-50%, 0, 0)를 사용하면 별도 JS 연산 없이 60fps가 보장됩니다.',
    },
    reactCode: `const BRANDS_TOP = ['NOVA', 'ORBIT', 'PIXEL', 'ZEN', 'VERTEX', 'KINETIC'];
const BRANDS_BOTTOM = ['SOL', 'BOLT', 'MINT', 'CUBE', 'PULSE', 'MONO'];

export function BrandMarquee() {
  return (
    <section className="overflow-hidden rounded-3xl bg-white py-8 border border-slate-200">
      <style>{\`
        @keyframes marqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      \`}</style>
      <p className="mb-5 text-center text-sm font-bold text-[#191F28]">
        함께하는 브랜드
      </p>

      <div className="space-y-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max gap-3 animate-[marqueeLeft_18s_linear_infinite] hover:[animation-play-state:paused]">
          {[...BRANDS_TOP, ...BRANDS_TOP].map((brand, i) => (
            <span
              key={\`top-\${i}\`}
              className="rounded-xl bg-[#191F28] px-5 py-2.5 text-xs font-bold tracking-widest text-white"
            >
              {brand}
            </span>
          ))}
        </div>

        <div className="flex w-max gap-3 animate-[marqueeRight_20s_linear_infinite] hover:[animation-play-state:paused]">
          {[...BRANDS_BOTTOM, ...BRANDS_BOTTOM].map((brand, i) => (
            <span
              key={\`bot-\${i}\`}
              className="rounded-xl bg-[#3182F6] px-5 py-2.5 text-xs font-bold tracking-widest text-white"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    @keyframes marquee-left {
      0% { transform: translate3d(0, 0, 0); }
      100% { transform: translate3d(-50%, 0, 0); }
    }
    .marquee-wrap { overflow: hidden; max-width: 640px; margin: 40px auto; padding: 24px 0; mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent); }
    .marquee-track { display: flex; gap: 12px; width: max-content; animation: marquee-left 16s linear infinite; }
    .marquee-wrap:hover .marquee-track { animation-play-state: paused; }
    .chip { padding: 10px 20px; border-radius: 10px; background: #191f28; color: #fff; font-weight: 700; font-family: sans-serif; }
  </style>
</head>
<body>
  <div class="marquee-wrap">
    <div class="marquee-track">
      <span class="chip">ORBIT</span><span class="chip">PIXEL</span><span class="chip">ZEN</span><span class="chip">BOLT</span>
      <span class="chip">ORBIT</span><span class="chip">PIXEL</span><span class="chip">ZEN</span><span class="chip">BOLT</span>
    </div>
  </div>
</body>
</html>`,
  },
  {
    id: '10',
    slug: 'count-up',
    title: '카운트업',
    englishTitle: 'Count Up',
    keyword: '숫자 강조',
    triggerType: '진입',
    summary:
      '누적 고객 수, 만족도 퍼센트 등 핵심 성과 지표가 0에서 목표치까지 가속-감속 곡선을 타며 빠르게 올라가 신뢰감을 각인합니다.',
    recommendedTiming: '1400ms · easeOutQuart + tabular-nums',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-600',
    uxGuide: {
      whenToUse:
        '누적 가입자 수, 거래액, 고객 만족도, 평균 절감 시간 등 정량적인 숫자로 설득해야 하는 KPI 섹션에 사용합니다.',
      bestPractice:
        '숫자가 바뀔 때마다 레이아웃 폭이 흔들리지 않도록 반드시 font-variant-numeric: tabular-nums(Tailwind: tabular-nums)를 적용하세요.',
      performanceTip:
        'setInterval 대신 requestAnimationFrame의 timestamp를 기준으로 경과 비율을 계산하면 주사율(60Hz/120Hz)에 맞춰 부드럽게 증가합니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return value;
}

export function KpiCountUp() {
  const users = useCountUp(12480, 1500);
  const satisfaction = useCountUp(98, 1200);

  return (
    <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
      <div className="rounded-2xl bg-sky-100 p-6 border border-slate-900/10">
        <p className="text-xs font-semibold text-[#4E5968]">누적 고객</p>
        <p className="mt-2 text-3xl font-extrabold text-[#191F28] tabular-nums">
          {users.toLocaleString('ko-KR')}
          <span className="ml-1 text-base font-bold">명</span>
        </p>
      </div>
      <div className="rounded-2xl bg-amber-300 p-6 border border-slate-900/10">
        <p className="text-xs font-semibold text-[#4E5968]">만족도</p>
        <p className="mt-2 text-3xl font-extrabold text-[#191F28] tabular-nums">
          {satisfaction}
          <span className="ml-0.5 text-lg font-bold">%</span>
        </p>
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .kpi { font-family: 'Pretendard', sans-serif; font-size: 40px; font-weight: 800; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <div class="kpi" id="counter">0명</div>
  <script>
    const el = document.getElementById('counter');
    const target = 12480;
    const duration = 1500;
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased).toLocaleString('ko-KR') + '명';
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  </script>
</body>
</html>`,
  },
  {
    id: '11',
    slug: 'typewriter',
    title: '타이핑',
    englishTitle: 'Typing',
    keyword: '궁금증',
    triggerType: '루프',
    summary:
      '문장이 한 글자씩 입력되고 커서가 깜빡이는 효과로 대화형 인터페이스나 AI 서비스 특유의 생동감과 호기심을 자극합니다.',
    recommendedTiming: '입력 70ms/글자 · 삭제 38ms/글자',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    uxGuide: {
      whenToUse:
        'AI 제품 히어로 카피, 검색창 플레이스홀더 예시 순환, 사용자에게 질문을 던져 호기심을 유발하는 헤드라인에 효과적입니다.',
      bestPractice:
        '문장이 길어져 줄바꿈이 일어날 때 아래 레이아웃이 출렁이지 않도록 텍스트 컨테이너에 최소 높이(min-h)를 지정하세요.',
      performanceTip:
        'setTimeout 체인을 clean-up 함수로 정확히 해제하여 컴포넌트 언마운트나 빠른 리플레이 시 메모리 누수가 없도록 관리합니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

const PHRASES = [
  'AI가 만든 홈페이지 맞아요?',
  '코드 복사로 1분 만에 적용하세요.',
  '가볍지만 시선을 끄는 웹 모션.',
];

export function TypewriterHeadline() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    const delay = deleting ? 38 : charIdx === current.length ? 1500 : 72;

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <div className="min-h-[88px] rounded-2xl bg-white p-8 border border-slate-200">
      <h2 className="text-2xl font-extrabold text-[#191F28] tracking-tight">
        {PHRASES[phraseIdx].slice(0, charIdx)}
        <span className="ml-1 inline-block h-7 w-[3px] align-middle bg-[#3182F6] animate-pulse" />
      </h2>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .type-title { font-family: 'Pretendard', sans-serif; font-size: 28px; font-weight: 800; color: #191f28; }
    .caret { display: inline-block; width: 3px; height: 28px; background: #3182f6; vertical-align: middle; margin-left: 4px; }
  </style>
</head>
<body>
  <h2 class="type-title"><span id="typed"></span><span class="caret"></span></h2>
  <script>
    const texts = ['AI가 만든 홈페이지 맞아요?', '복사해서 바로 쓰는 모션 키트'];
    let i = 0, c = 0, del = false;
    function loop() {
      const word = texts[i];
      document.getElementById('typed').textContent = word.slice(0, c);
      let wait = del ? 40 : 75;
      if (!del && c < word.length) c++;
      else if (!del && c === word.length) { del = true; wait = 1400; }
      else if (del && c > 0) c--;
      else { del = false; i = (i + 1) % texts.length; }
      setTimeout(loop, wait);
    }
    loop();
  </script>
</body>
</html>`,
  },
  {
    id: '12',
    slug: 'mask-reveal',
    title: '마스크 리빌',
    englishTitle: 'Mask Reveal',
    keyword: '고급감',
    triggerType: '진입',
    summary:
      '보이지 않는 마스크 경계선(overflow: hidden) 아래에서 타이포그래피와 비주얼이 절도 있게 솟아오르며 에디토리얼한 고급감을 연출합니다.',
    recommendedTiming: '750ms · cubic-bezier(0.16, 1, 0.3, 1)',
    accentBg: 'bg-slate-100',
    accentText: 'text-[#191F28]',
    uxGuide: {
      whenToUse:
        '에이전시 포트폴리오, 럭셔리/패션 브랜드 랜딩, 에디토리얼 매거진 형식의 대형 헤드라인에 가장 많이 쓰이는 고급 모션입니다.',
      bestPractice:
        '각 줄을 별도의 overflow-hidden 래퍼로 감싸고 줄마다 80~110ms의 시차를 주면 타이포그래피가 한 줄씩 정교하게 컷인(Cut-in)됩니다.',
      performanceTip:
        'height나 clip을 애니메이션하는 것보다 래퍼에 overflow: hidden을 고정하고 내부 텍스트만 translateY(110%) -> 0%로 이동하는 편이 훨씬 가볍습니다.',
    },
    reactCode: `import { useEffect, useState } from 'react';

const LINES = ['Make Every', 'Pixel Count.', '디테일이 브랜드를 결정합니다'];

export function MaskRevealTypography() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="rounded-3xl bg-white p-10 border border-slate-200">
      <div className="space-y-1.5">
        {LINES.map((line, idx) => (
          <div key={line} className="overflow-hidden">
            <p
              style={{ transitionDelay: \`\${idx * 100}ms\` }}
              className={\`text-3xl font-extrabold tracking-tight text-[#191F28] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] \${
                open ? 'translate-y-0' : 'translate-y-[115%]'
              }\`}
            >
              {line}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .mask-line { overflow: hidden; margin-bottom: 6px; }
    .mask-text {
      margin: 0; font-family: 'Pretendard', sans-serif; font-size: 34px; font-weight: 800;
      transform: translateY(115%);
      transition: transform 750ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .mask-text.in { transform: translateY(0); }
  </style>
</head>
<body>
  <div class="mask-line"><p class="mask-text">Make Every</p></div>
  <div class="mask-line"><p class="mask-text" style="transition-delay:100ms;">Pixel Count.</p></div>
  <script>
    requestAnimationFrame(() => {
      document.querySelectorAll('.mask-text').forEach((el) => el.classList.add('in'));
    });
  </script>
</body>
</html>`,
  },
];
