# 로그인 · 계정 확인 — 인증 방식 12가지 (Login & Authentication 12 Patterns)

실무에서 바로 복사해 적용할 수 있는 **12가지 로그인 · 계정 확인 · 보안 인증 패턴** 인터랙티브 쇼케이스 및 코드 스니펫 라이브러리입니다.

## 주요 기능
- **12가지 인터랙티브 인증 데모 (정상 흐름 + 실무 예외 케이스 시뮬레이션 포함)**
  1. `01` 아이디·비밀번호 (`Password`) — 5회 실패 잠금, 계정 열거 방지
  2. `02` 소셜 로그인 (`Social`) — 구글·카카오·애플 OAuth, 동의 취소, 이메일 미제공/중복 충돌
  3. `03` SSO (`SSO`) — IdP 단일 세션 전파, RBAC 권한 미할당, SLO 만료
  4. `04` 생체 인증 (`Biometric`) — 지문/Face ID WebAuthn 스캔, PIN 폴백, 지문 변경 감지
  5. `05` 간편 비밀번호 (`PIN`) — 6자리 숫자 키패드, 물리 키보드 입력, 쉬운 번호 차단
  6. `06` OTP (`OTP`) — 6자리 분리 입력, 30초 카운트다운 바, 재전송 1/3 한도 제어
  7. `07` 문자 인증 (`SMS`) — OS 원타임 코드 배너 자동완성, 수신 지연/유효시간 만료
  8. `08` 이메일 인증 (`Email`) — 매직 링크 열기, 만료/재사용/스팸함 안내
  9. `09` 본인 인증 (`Identity`) — 가입 정보 vs 인증 정보 명의 비교, 만 14세 미만, 중복 CI
  10. `10` 2단계 인증 (`2FA`) — 3단계 스테퍼, 신뢰 기기 30일 유지, 정책상 생략 차단, 백업 코드
  11. `11` 세션·토큰 (`Session`) — Access/Refresh Token TTL 게이지, Silent Refresh, 동시 접속 충돌
  12. `12` 비밀번호 찾기 (`Reset`) — 링크 메일 → 새 비밀번호 → 새로 로그인 3단계, 이전 비밀번호 재사용 방지
- **전체 12종 그리드 보기 & 3단 워크벤치**: 좌측 `01~12` 네비게이션, 중앙 모바일/웹 프리뷰 + UX 원칙/예외 가이드, 우측 `React + Tailwind` / `HTML + CSS + JS` 원클릭 코드 복사
- **Render Static Site & `ui_frontpage` 통합 빌드 호환**: `render.yaml` 포함 및 `--base=/apps/ui-login-authentication/` 서브 경로 빌드 지원

## 로컬 실행 및 빌드
```bash
npm install
npm run dev:auth-12   # http://localhost:3024
npm run build         # dist/ 정적 빌드
```

## `ui_frontpage` 연동 가이드
1. `ui_frontpage` 저장소의 `apps/ui-login-authentication/` 경로에 이 프로젝트(단, `node_modules`, `dist` 제외)를 복사하거나 서브모듈로 추가합니다.
2. `src/data/showcaseCatalog.ts`의 `SHOWCASE_CATALOG` 배열에 [`frontpage-entry.json`](./frontpage-entry.json)의 항목을 추가합니다.
3. `npm run build`를 실행하면 `scripts/build-all.mjs`가 자동으로 `--base=/apps/ui-login-authentication/` 옵션으로 빌드해 `dist/apps/ui-login-authentication/`에 배치합니다.
