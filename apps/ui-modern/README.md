# 모던 UI 9원칙 · Before & After 인터랙티브 쇼케이스

웹/앱 UI를 세련된 한국형 모던 프로덕트 디자인으로 업그레이드할 때 바로 비교하고 코드를 복사해 실무에 적용할 수 있는 **9가지 모던 UI 디자인 원칙 인터랙티브 쇼케이스 & 스니펫 라이브러리**입니다.

## 포함된 9가지 UI 원칙

| 번호 | 원칙 (한국어) | 영문명 | 핵심 포인트 |
| :--- | :--- | :--- | :--- |
| `01` | **넉넉한 여백** | White space | 카드 패딩(24px+)과 요소 간 간격 확보로 정보 밀도 완화 |
| `02` | **둥근 모서리** | Rounded corners | 동심원 비율의 곡률(`24px` 카드 / `14px` 버튼) 적용 |
| `03` | **큰 제목** | Big type | 과감한 크기·굵기 대비와 `-0.025em` 자간으로 0.5초 내 핵심 전달 |
| `04` | **포인트 색 하나** | One accent color | 무채색 기반 위에 단일 브랜드 컬러(`#3182F6`) 집중 배치 |
| `05` | **옅은 그림자** | Soft shadow | 투박한 검은 테두리 대신 투명도 4~7%의 부드러운 확산 그림자 |
| `06` | **얇은 구분선** | Hairline divider | 2px 어두운 선 대신 `1px #F2F4F6` 헤어라인으로 행 정돈 |
| `07` | **카드로 묶기** | Card layout | `#F2F4F6` 캔버스 위 `#FFFFFF` 카드로 정보 그룹화 |
| `08` | **회색 단계** | Neutral grays | `#191F28` → `#4E5968` → `#8B95A1` 명도 단계로 위계 형성 |
| `09` | **다크 모드** | Dark mode | 슬레이트 계층(`#101014` / `#1B1C22`)과 반투명 보더 적용 |

## 기술 스택

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Icons**: `lucide-react`

## 로컬 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행 (http://localhost:3012)
npm run dev:modern-showcase

# 3. 프로덕션 빌드 검증
npm run build
```

## GitHub 업로드 방법

```bash
git init
git add .
git commit -m "feat: implement 9 modern UI principles Before & After showcase"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

## Render Static Site 호스팅 가이드

저장소에 포함된 [`render.yaml`](./render.yaml) Blueprint를 사용하거나 Render 대시보드에서 아래 설정으로 Static Site를 생성하면 즉시 배포됩니다.

- **Environment / Runtime**: `Static Site`
- **Build Command**: `npm ci && npm run build`
- **Publish Directory**: `dist`
- **Rewrite Rule**: `/*` → `/index.html` (`render.yaml`에 자동 포함)
