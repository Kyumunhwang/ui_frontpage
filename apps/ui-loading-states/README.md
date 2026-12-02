# 로딩 표시 12가지, QA는 이걸 봐요 (Loading States & QA Checks)

느린 네트워크(Slow 3G), 요청 실패, 연타(중복 클릭), 타임아웃, 업로드 취소, 낙관적 업데이트 롤백 등 **실전 QA 엣지 케이스를 직접 시뮬레이션하고 프로덕션 코드를 즉시 복사**할 수 있는 12가지 로딩 UI 인터랙티브 라이브러리입니다.

## 주요 기능

- **12가지 로딩 UI & QA 시나리오 완비**
  1. **스피너 (Spinner)** — 실패해도 계속 도나? (`try/finally` + `AbortController`)
  2. **스켈레톤 (Skeleton)** — 실제 화면과 같은 모양? (CLS 0 매칭 & 불일치 비교)
  3. **진행 바 (Progress Bar)** — 100%에서 멈추진 않나? (후처리 단계 분리)
  4. **무한 진행 바 (Indeterminate Bar)** — 끝나면 사라지나? (활성 요청 카운터)
  5. **당겨서 새로고침 (Pull to Refresh)** — 새 데이터 반영되나? (실패 시 기존 목록 보존)
  6. **무한 스크롤 (Infinite Scroll)** — 마지막 페이지 처리 (`hasMore` 종료 & 에러 재시도)
  7. **버튼 로딩 (Button Loading)** — 연타해도 1번만 (`useRef` 동기식 Idempotency 락)
  8. **스플래시 (Splash Screen)** — 너무 오래 걸리진 않나? (`Promise.race` 최대 타임아웃 폴백)
  9. **업로드 진행률 (Upload Progress)** — 중간 실패·취소 처리 (개별 `AbortController` 중단/재시도)
  10. **입력 중 표시 (Typing Indicator)** — 상대가 나가면 사라지나? (이탈 감지 & 3초 TTL)
  11. **점진적 이미지 (Progressive Image)** — 끝까지 선명해지나? (LQIP → 고해상도 cross-fade & 폴백)
  12. **낙관적 업데이트 (Optimistic UI)** — 실패하면 되돌리나? (스냅샷 롤백)
- **실시간 QA 컨트롤 바**: `Fast` / `Slow 3G` 네트워크 속도 전환 및 `실패 주입 (Force Error)` 토글 + 실시간 상태 전이 로그
- **전체 12종 그리드 보기 ↔ 3단 대시보드 전환**: 한눈에 비교하는 12카드 그리드 뷰와 개별 시뮬레이터/코드 뷰어 지원
- **원클릭 코드 복사**: 외부 UI 라이브러리 의존성 0개의 순수 React + Tailwind / 순수 HTML + CSS + JS 스니펫 제공

## 로컬 실행

```bash
npm install
npm run dev:loading-qa-12
```

## 프로덕션 빌드 & Render 배포

```bash
npm run build
```

루트에 포함된 [`render.yaml`](./render.yaml)을 통해 Render Static Site(`dist`)로 즉시 배포할 수 있습니다.
