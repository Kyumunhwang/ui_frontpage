# 숫자 그림 라이브러리 (Data Visualization & Number Graphics)

> **"어떤 숫자를 어떤 그림으로 보여줄까?"**  
> 외부 차트 라이브러리 없이 **순수 React + SVG + Tailwind CSS**로 구현된 9가지 한국형 프로덕트 데이터 시각화 패턴 & 원클릭 코드 스니펫 라이브러리입니다.

## 포함된 9가지 숫자 그림 패턴

| 번호 | 패턴 | 목적 | 설명 |
| :--- | :--- | :--- | :--- |
| 01 | **막대 그래프** (Bar chart) | 비교 | 항목 간 크기 비교 및 1개 핵심 항목 강조 |
| 02 | **선 그래프** (Line chart) | 추이 | 시간 흐름에 따른 변화·변곡점 시각화 |
| 03 | **도넛 차트** (Donut chart) | 비율 | 전체 대비 핵심 카테고리의 점유율 강조 |
| 04 | **스파크라인** (Sparkline) | 추이 | 리스트·테이블 행 내부의 초소형 추세선 |
| 05 | **게이지** (Gauge) | 달성도 | 0~100 범위 점수 및 등급 계기판 |
| 06 | **진행 링** (Progress ring) | 달성도 | 목표 건수 대비 현재 완료율(`N건 중 M건`) |
| 07 | **히트맵** (Heatmap) | 빈도 | 요일×시간대 활동 밀도 및 집중 구간 파악 |
| 08 | **KPI 카드** (KPI card) | 비교 | 핵심 숫자와 직전 대비 증감 배지 강조 |
| 09 | **누적 막대** (Stacked bar) | 비율 | 전체 합계와 내부 구성 비중 동시 비교 |

## 로컬 실행

```bash
npm install
npm run dev:number-graphics
```

- 기본 개발 서버 주소: `http://localhost:3018`
- 프로덕션 빌드 테스트: `npm run build` (`dist/` 폴더 생성)

## Render Static Site 배포 가이드

저장소에 포함된 [`render.yaml`](./render.yaml) Blueprint를 그대로 사용하거나, Render 대시보드에서 **New → Static Site** 생성 시 아래 값을 입력하면 됩니다.

- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Rewrite Rule**: `/*` → `/index.html` (Rewrite)
