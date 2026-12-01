# FTUE 9가지 첫 화면 & 온보딩 흐름 인터랙티브 쇼케이스

웹/앱 서비스의 첫 진입 경험(First-Time User Experience, FTUE)을 구성하는 9가지 핵심 UI/UX 패턴을 직접 체험하고, **React + Tailwind** 및 **HTML + CSS + JS** 코드를 즉시 복사해 실무에 적용할 수 있는 라이브러리입니다.

## 포함된 9가지 패턴
1. **01 스플래시 (Splash screen)** — 앱 실행 순간 브랜드 심볼 및 백그라운드 초기화
2. **02 온보딩 (Onboarding)** — 핵심 가치 3단계 슬라이더 및 페이지네이션
3. **03 권한 요청 (Permission request)** — 가치 중심 사전 안내(Pre-permission) 모달
4. **04 코치마크 (Coach mark)** — 딤드 오버레이 + 스포트라이트 기능 투어
5. **05 간편 로그인 (Social login)** — 원탭 소셜 로그인 및 이메일 분기
6. **06 약관 동의 (Terms agreement)** — 전체 동의 양방향 연동 및 필수/선택 검증
7. **07 프로필 설정 (Profile setup)** — 아바타 테마 선택 및 실시간 닉네임 검증
8. **08 스켈레톤 (Skeleton)** — CSS 쉬머 로딩 UI 및 콘텐츠 전환
9. **09 웰컴 화면 (Welcome screen)** — 콘페티 축하 연출 및 메인 CTA 전환

## 로컬 실행
```bash
npm install
npm run dev:onboarding-showcase
```
브라우저에서 `http://localhost:3016` 으로 접속합니다.

## 프로덕션 빌드
```bash
npm run build
```
빌드 결과물은 `dist/` 디렉터리에 생성됩니다.

## Render Static Site 배포 가이드
이 저장소에는 [`render.yaml`](./render.yaml) Blueprint 설정이 포함되어 있습니다.

- **Blueprint 자동 배포**: Render 대시보드 → **New +** → **Blueprint** → GitHub 저장소 연결
- **수동 Static Site 설정**:
  - **Build Command**: `npm ci && npm run build`
  - **Publish Directory**: `dist`
  - **Rewrite Rule**: `/*` → `/index.html` (Rewrite)
