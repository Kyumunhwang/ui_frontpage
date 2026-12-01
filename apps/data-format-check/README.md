# 컬럼별로 확인하는 데이터 형식 12가지 (Data Format Check)

웹·앱 프론트엔드, 백엔드 API, DB 컬럼 정의서 연동 시 발생하는 데이터 형식 불일치를 방지하기 위한 **인터랙티브 데이터 검증 쇼케이스 & 순수 TypeScript/JS 유틸리티 라이브러리**입니다.

## 주요 기능

- **전체 12종 그리드 보기 (`4×3`)**: 날짜·시간, 날짜, 시간대, 전화번호, 이메일, 금액, 단위 표기, 우편번호, ID·코드, 상태값, 마스킹, 글자 수·공백의 정상 데이터와 오류 데이터(`#FFF0F1` / `#F04452`)를 한눈에 비교합니다.
- **3단 대시보드 레이아웃**: 좌측 `01~12` 네비게이션 + 중앙 DB 컬럼 정의서/실시간 검증·자동 보정(Auto-fix) 데모 + 우측 TypeScript / Vanilla JS 원클릭 복사 코드 패널.
- **무의존성 순수 유틸리티**: 모든 검증기와 포맷터가 외부 라이브러리 없이 순수 `RegExp`, `Date`, `Intl.NumberFormat`으로 작성되어 React 및 Node.js 어디든 즉시 붙여넣어 사용할 수 있습니다.

## 로컬 실행 및 빌드

```bash
npm install
npm run dev:data-format   # http://localhost:3025
npm run build             # TypeScript 체크 + dist/ 정적 빌드
```

## Render Static Site 배포

루트의 `render.yaml`이 포함되어 있어 Render Static Site로 연결하면 `npm install && npm run build` 후 `dist` 디렉토리가 자동 배포됩니다.

## `ui_frontpage` 연동

`https://github.com/Kyumunhwang/ui_frontpage.git` 포털 등록용 카탈로그 스니펫과 체크리스트는 [`FRONTPAGE_INTEGRATION.md`](./FRONTPAGE_INTEGRATION.md)를 참고하세요.
