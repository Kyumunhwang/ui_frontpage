# 성능 테스트 용어 12가지 (Performance Test & APM Showcase)

웹/앱 및 관리자 대시보드 개발 시 시스템 성능 지표, 부하 테스트 시나리오, 병목 아키텍처 다이어그램을 외부 차트 라이브러리 없이 즉시 복사·적용할 수 있는 **성능 테스트 용어 12가지 인터랙티브 쇼케이스 & 코드 스니펫 라이브러리**입니다.

## 주요 특징
- **순수 React + SVG + Tailwind CSS**: 외부 차트 라이브러리(`recharts`, `chart.js` 등) 없이 12가지 게이지·추세 그래프·파이프라인·리소스 바를 직접 구현했습니다.
- **12가지 실무 시뮬레이터**:
  - **성능 숫자**: `01 응답 시간`, `02 TPS`, `03 동시 접속자`, `04 처리량`
  - **테스트 유형**: `05 부하 테스트`, `06 스트레스 테스트`, `07 스파이크 테스트`, `08 내구성 테스트`
  - **결과 해석**: `09 병목`, `10 임계점`, `11 에러율`, `12 리소스 사용률`
- **3단 분할 대시보드 + 전체 12종 그리드 뷰**: 좌측 고정 네비게이션, 중앙 APM 라이브 시뮬레이터 및 성능 QA 가이드, 우측 원클릭 복사 코드 패널(`React + Tailwind` / `순수 HTML + CSS + JS`) 제공.
- **Render Static Site & `ui_frontpage` 호환**: 루트 `render.yaml` 및 Vite 상대 `--base` 빌드 호환.

## 실행 및 빌드

```bash
npm install
npm run dev:perf-test-12   # http://localhost:3029
npm run build              # dist/ 정적 산출물 생성
```

## `ui_frontpage` 통합 안내
`https://github.com/Kyumunhwang/ui_frontpage.git` 포털에 추가하는 절차와 카탈로그 스니펫은 [FRONTPAGE_INTEGRATION.md](./FRONTPAGE_INTEGRATION.md)를 참고하세요.
