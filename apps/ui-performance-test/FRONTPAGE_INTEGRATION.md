# `ui_frontpage` 통합 준비 가이드

이 프로젝트는 [`Kyumunhwang/ui_frontpage`](https://github.com/Kyumunhwang/ui_frontpage.git)의 `apps/` 서브 앱 구조 및 `scripts/build-all.mjs` 빌드 파이프라인과 100% 호환되도록 구성되어 있습니다.

## 1. `ui_frontpage`에 서브 앱으로 배치

`ui_frontpage/apps/ui-performance-test/` 경로에 이 프로젝트 소스(또는 git subtree/복사본, `node_modules` 및 `dist` 제외)를 배치하면 `npm run build` 실행 시 자동으로 `/apps/ui-performance-test/` 경로로 빌드됩니다.

> 확인된 호환 사항:
> - `vite.config.ts`에 고정 `base`가 없어 `npx vite build --base=/apps/ui-performance-test/ --outDir ...`가 정상 동작합니다.
> - `package.json`에 `vite`, `typescript`, `@vitejs/plugin-react`, `tailwindcss` 및 `"build": "tsc && vite build"`가 포함되어 있습니다.

## 2. `src/data/showcaseCatalog.ts` 추가 스니펫

`ui_frontpage/src/data/showcaseCatalog.ts`의 `SHOWCASE_CATALOG` 배열에 아래 항목을 추가하세요.

```ts
  {
    id: 'ui-performance-test',
    title: '성능 테스트 용어 12가지',
    subtitle: 'Performance Test & APM',
    description:
      '응답 시간, TPS, 동시 접속자, 처리량, 부하/스트레스/스파이크/내구성 테스트, 병목, 임계점, 에러율, 리소스 사용률까지 12가지 APM·부하 테스트 지표를 외부 차트 라이브러리 없이 인터랙티브하게 시뮬레이션합니다.',
    category: '데이터/커머스/리서치',
    liveUrl: '/apps/ui-performance-test/',
    githubUrl: 'https://github.com/Kyumunhwang/ui_performance_test',
    patterns: [
      '응답 시간 (Response Time)',
      'TPS',
      '동시 접속자',
      '처리량 (Throughput)',
      '부하 테스트 (Load Test)',
      '스트레스 테스트 (Stress Test)',
      '스파이크 테스트 (Spike Test)',
      '내구성 테스트 (Soak Test)',
      '병목 (Bottleneck)',
      '임계점 (Breaking Point)',
      '에러율 (Error Rate)',
      '리소스 사용률',
    ],
    keywords: [
      'performance test',
      'apm',
      'load test',
      'stress test',
      'spike test',
      'soak test',
      'tps',
      'throughput',
      'response time',
      'bottleneck',
      'breaking point',
      'error rate',
      '성능 테스트',
      '부하 테스트',
    ],
    previewTheme: 'chart',
    accentColor: '#3182F6',
    vibePrompt:
      'React + TypeScript + Tailwind CSS로 Toss 스타일(#3182F6 블루, #F04452 경고 레드, #F2F4F6 배경)의 성능 테스트 용어 12가지 인터랙티브 APM 쇼케이스 & 순수 SVG 코드 스니펫 라이브러리를 구현해줘.',
  },
```

> 참고: `githubUrl`은 실제 GitHub 저장소 생성 후 URL이 다르면 해당 저장소 주소로 수정해 주세요.
