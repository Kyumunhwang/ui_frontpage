# 알림 · 피드백 용어 12가지 (FEEDBACK & ALERTS)

모바일 앱·웹 서비스에서 자주 쓰이는 **12가지 알림 및 피드백 UI 패턴**을 스마트폰 프레임 안에서 직접 조작해 보고, 순수 React + Tailwind CSS 및 순수 HTML/CSS/JS 코드를 바로 복사해 사용할 수 있는 인터랙티브 쇼케이스입니다.

## 포함된 12가지 패턴

1. **토스트 (Toast)** — 잠깐 뜨는 알림
2. **스낵바 (Snackbar)** — 버튼 달린 알림
3. **모달 (Modal)** — 뒤 화면을 막는 창
4. **다이얼로그 (Dialog · Alert)** — 확인 · 취소 분기
5. **바텀시트 (Bottom Sheet)** — 아래에서 올라오는 판
6. **툴팁 (Tooltip)** — 짧은 설명 말풍선
7. **뱃지 (Badge)** — 개수 표시
8. **알림 점 (Dot Indicator)** — 새 소식 표시
9. **배너 (Banner)** — 위쪽 안내 띠
10. **인라인 오류 (Inline Error)** — 칸 아래 오류 문구
11. **프로그레스 바 (Progress Bar)** — 진행 정도
12. **스켈레톤 (Skeleton)** — 로딩 중 뼈대

## 로컬 실행

```bash
npm install
npm run dev:feedback-alerts
```

기본 개발 서버 주소: `http://localhost:3022`

## 프로덕션 빌드

```bash
npm run build
```

## Render 정적 사이트 배포

루트의 `render.yaml` 설정을 통해 Render Static Site로 바로 배포할 수 있습니다.

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Rewrite Rule:** `/*` → `/index.html`
