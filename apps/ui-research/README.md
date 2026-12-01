# UX 리서치 방법론 인터랙티브 쇼케이스 & 코드 라이브러리

9가지 핵심 UX 리서치 방법론(`01 사용자 인터뷰` ~ `09 퍼널 분석`)을 실제 동작하는 인터랙티브 데모로 체험하고, 외부 라이브러리 의존성 없는 **React + Tailwind CSS** 및 **순수 HTML + CSS + JS** 코드를 즉시 복사해 적용할 수 있는 라이브러리입니다.

## 주요 기능
- **전체 한눈에 보기 (3×3 그리드)**: 9개 리서치 방법론 요약 카드 및 커스텀 UI 일러스트
- **3단 분할 워크스페이스**: 좌측 네비게이션 | 중앙 라이브 프리뷰(모바일/웹 프레임 전환 & UX 가이드) | 우측 복사용 코드 뷰어
- **9종 순수 React/SVG/HTML5 인터랙티브 데모**:
  1. `01` 사용자 인터뷰 (`UserInterviewDemo`)
  2. `02` 사용성 테스트 (`UsabilityTestDemo`)
  3. `03` A/B 테스트 (`AbTestDemo`)
  4. `04` 카드 소팅 (`CardSortingDemo`)
  5. `05` 트리 테스트 (`TreeTestDemo`)
  6. `06` 설문 (`SurveyDemo`)
  7. `07` 다이어리 스터디 (`DiaryStudyDemo`)
  8. `08` 히트맵 (`HeatmapDemo`)
  9. `09` 퍼널 분석 (`FunnelAnalysisDemo`)

## 로컬 실행 방법
```bash
npm install
npm run dev:research-showcase
```
실행 후 `http://localhost:3015`에서 확인할 수 있습니다.

## 프로덕션 빌드
```bash
npm run build
```
빌드 결과물은 `dist/` 폴더에 정적 파일로 생성됩니다.

## Render Static Site 배포 가이드
1. 이 저장소를 GitHub에 푸시합니다.
2. Render 대시보드에서 **New + → Static Site** (또는 **Blueprint**로 `render.yaml` 자동 인식)를 선택합니다.
3. 수동 설정 시 아래 값을 입력합니다.
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `dist`
4. SPA 라우팅 폴백(`public/_redirects` 및 `render.yaml`)이 이미 포함되어 있어 별도 서버 설정 없이 즉시 호스팅됩니다.
