# 홈페이지 모션 12선 (Homepage Effects Showcase)

외부 애니메이션 라이브러리(GSAP, Framer Motion 등) 의존성 없이 **순수 React Hooks + CSS Keyframes/Transforms + IntersectionObserver + Tailwind CSS**만으로 구현한 12가지 홈페이지 인터랙션 & 모션 패턴 라이브 쇼케이스 및 코드 스니펫 라이브러리입니다.

## 주요 기능

- **12가지 실무 모션 패턴**: 페이드 인, 슬라이드 업, 스태거, 패럴랙스, 스크롤 리빌, 스티키, 호버 리프트, 마그네틱 버튼, 마퀴, 카운트업, 타이핑, 마스크 리빌
- **3단 분할 대시보드**: 좌측 네비게이션(트리거 필터 & 전체 12종 그리드 전환) / 중앙 미니 브라우저 라이브 스테이지(다시 재생, `0.5x`~`2x` 속도 조절, UX 가이드) / 우측 코드 뷰어
- **원클릭 코드 복사**: `React + Tailwind` 및 `순수 HTML + CSS + JS` 두 가지 포맷으로 즉시 복사 가능

## 12가지 인터랙션 패턴

| 번호 | 효과명 | 키워드 | 트리거 |
| :--- | :--- | :--- | :--- |
| `01` | 페이드 인 (Fade In) | 은은함 | 진입 |
| `02` | 슬라이드 업 (Slide Up) | 첫인상 | 진입 |
| `03` | 스태거 (Stagger) | 리듬감 | 진입 |
| `04` | 패럴랙스 (Parallax) | 깊이감 | 스크롤 |
| `05` | 스크롤 리빌 (Scroll Reveal) | 몰입 | 스크롤 |
| `06` | 스티키 (Sticky) | 집중 | 스크롤 |
| `07` | 호버 리프트 (Hover Lift) | 클릭 유도 | 호버 |
| `08` | 마그네틱 버튼 (Magnetic) | 손맛 | 호버 |
| `09` | 마퀴 (Marquee) | 신뢰 | 루프 |
| `10` | 카운트업 (Count Up) | 숫자 강조 | 진입 |
| `11` | 타이핑 (Typing) | 궁금증 | 루프 |
| `12` | 마스크 리빌 (Mask Reveal) | 고급감 | 진입 |

## 로컬 실행 방법

```bash
npm install
npm run dev:homepage-effects
```

실행 후 브라우저에서 `http://localhost:3021/`로 접속하세요.

## 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

## Render 정적 호스팅 (Static Site) 배포 방법

루트 디렉터리의 `render.yaml`이 Render Blueprint 및 Static Site 배포용으로 구성되어 있습니다.

1. 본 저장소를 GitHub에 Push합니다.
2. [Render 대시보드](https://dashboard.render.com/)에서 **New + → Blueprint** 또는 **New + → Static Site**를 선택하고 GitHub 저장소를 연결합니다.
3. Blueprint 사용 시 `render.yaml`이 자동 인식되며, 수동 Static Site 연결 시 아래 값을 사용합니다:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
