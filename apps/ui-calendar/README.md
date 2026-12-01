# UI Calendar — 9가지 날짜·시간 선택 UI/UX 패턴 쇼케이스

외부 달력 라이브러리 없이 **React + TypeScript + Tailwind CSS**만으로 구현한 9가지 날짜·시간 선택(Date/Time Picker) 인터랙티브 쇼케이스 및 코드 스니펫 라이브러리입니다.

## 포함된 9가지 패턴

| 번호 | 패턴명 | 영문명 | 주요 활용 시나리오 |
| :--- | :--- | :--- | :--- |
| 01 | 인라인 달력 | Inline calendar | 병원·미용실 예약 등 상시 노출 달력 |
| 02 | 팝오버 달력 | Popover | 데스크톱 폼 입력 필드, 출장·정산일 |
| 03 | 바텀시트 | Bottom sheet | 모바일 한 손 조작 방문·수거 예약 |
| 04 | 월 그리드 | Month picker | 월별 청구 명세서, 카드 유효기간 |
| 05 | 휠 피커 | Wheel picker | 스크롤 드럼롤 생년월일·기념일 선택 |
| 06 | 직접 입력 | Date Input | 숫자 8자리 오토포맷(`YYYY / MM / DD`) |
| 07 | 시간 슬롯 | Time slots | 예약 가능 시간대 3×3 그리드 |
| 08 | 범위 달력 | Date range | 숙박·항공 체크인/체크아웃 기간 |
| 09 | 빠른 선택 | Preset buttons | 오늘·최근 7일·이번 달 원탭 필터 |

## 로컬 개발 서버 실행

```bash
npm install
npm run dev:calendar-showcase
```

브라우저에서 `http://localhost:3010`으로 접속해 모든 패턴을 테스트하고 코드를 복사할 수 있습니다.

## 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 정적 파일로 생성됩니다.

## GitHub 업로드 방법

```bash
git init
git add .
git commit -m "feat: 9가지 날짜·시간 선택 UI 패턴 쇼케이스 초기 구현"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

## Render Static Site 배포 가이드

이 저장소에는 [render.yaml](render.yaml) Blueprint 설정이 포함되어 있어 Render에서 바로 정적 사이트로 배포할 수 있습니다.

1. **Blueprint 배포 (권장)**: Render 대시보드 → **New +** → **Blueprint** 선택 → GitHub 저장소 연결 → 자동 감지된 `ui-calendar-showcase` 적용
2. **수동 Static Site 배포**:
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `dist`
   - **Rewrite Rule**: `/*` → `/index.html`
