# UI/UX 알림 & 피드백 패턴 가이드 (방해 강도 기준 9종)

사용자를 얼마나 멈춰 세워야 하는가(**방해 강도 1~5단계**)에 따라 올바른 UI/UX 알림·피드백 컴포넌트를 선택하고, 라이브 데모 테스트 후 **React + Tailwind** 또는 **순수 HTML + CSS + JS** 코드를 즉시 복사할 수 있는 인터랙티브 쇼케이스입니다.

## 포함된 9가지 패턴
- **01 토스트 (Toast)** · 강도 2단계 — 단순 완료 알림 (자동 소멸)
- **02 스낵바 (Snackbar)** · 강도 2단계 — 되돌리기 액션 포함 하단 바
- **03 배너 (Banner)** · 강도 3단계 — 화면 상단 지속 공지
- **04 모달 (Modal dialog)** · 강도 5단계 — 비가역적 결정 완전 차단 확인
- **05 바텀시트 (Bottom sheet)** · 강도 4단계 — 모바일 엄지 영역 맥락형 액션 시트
- **06 인라인 오류 (Inline error)** · 강도 3단계 — 입력 필드 하단 실시간 유효성 안내
- **07 툴팁 (Tooltip)** · 강도 1단계 — 정보 아이콘 호버/탭 보조 설명
- **08 코치마크 (Coach mark)** · 강도 4단계 — 신규 기능 스포트라이트 온보딩
- **09 뱃지 (Badge)** · 강도 1단계 — 숫자/점 기반 수동적 알림 신호

## 로컬 실행

```bash
npm install
npm run dev:feedback-v2
```

- 로컬 개발 서버: `http://localhost:3017`

## 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 정적 파일로 생성됩니다.

## Render Static Site 배포 가이드

이 저장소에는 [render.yaml](./render.yaml) Blueprint 설정이 포함되어 있습니다.

1. GitHub 저장소에 코드를 푸시합니다.
2. Render 대시보드에서 **New + → Static Site** (또는 **Blueprint**)를 선택해 저장소를 연결합니다.
3. 수동 설정 시 아래 값을 입력합니다.
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `dist`
   - **Rewrite Rule**: `/*` → `/index.html` (`Rewrite`)
