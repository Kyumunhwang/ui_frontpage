export type PatternId =
  | 'toast'
  | 'snackbar'
  | 'banner'
  | 'modal'
  | 'bottom-sheet'
  | 'inline-error'
  | 'tooltip'
  | 'coach-mark'
  | 'badge';

export type InterruptionLevel = 1 | 2 | 3 | 4 | 5;

export interface FeedbackPattern {
  id: PatternId;
  number: string;
  titleKo: string;
  titleEn: string;
  interruptionLevel: InterruptionLevel;
  interruptionLabel: string;
  interruptionDescription: string;
  categoryTag: string;
  shortSummary: string;
  whenToUse: string[];
  avoidWhen: string[];
  uxGuidelines: {
    label: string;
    value: string;
  }[];
  accessibilityNote: string;
  alternativePattern: {
    id: PatternId;
    reason: string;
  };
  reactCode: string;
  htmlCode: string;
}

export const INTERRUPTION_LEVEL_META: Record<
  InterruptionLevel,
  {
    label: string;
    badgeBg: string;
    badgeText: string;
    barColor: string;
    summary: string;
  }
> = {
  1: {
    label: '1단계 · 암시적',
    badgeBg: 'bg-[#F2F4F6]',
    badgeText: 'text-[#4E5968]',
    barColor: 'bg-[#8B95A1]',
    summary: '작업 흐름을 전혀 방해하지 않고 정보 존재나 보조 설명만 전달합니다.',
  },
  2: {
    label: '2단계 · 일시적',
    badgeBg: 'bg-[#E8F3FF]',
    badgeText: 'text-[#1B64DA]',
    barColor: 'bg-[#3182F6]',
    summary: '잠깐 시선만 끌고 2~4초 후 자동으로 사라져 현재 맥락을 유지합니다.',
  },
  3: {
    label: '3단계 · 지속적',
    badgeBg: 'bg-[#FFF5E5]',
    badgeText: 'text-[#C26D00]',
    barColor: 'bg-[#FF9500]',
    summary: '사용자가 인지하거나 수정할 때까지 화면 내에 머무르지만 탐색은 허용합니다.',
  },
  4: {
    label: '4단계 · 부분 차단',
    badgeBg: 'bg-[#F3EEFF]',
    badgeText: 'text-[#6B38D4]',
    barColor: 'bg-[#7C4DFF]',
    summary: '배경을 어둡게 가려 특정 선택이나 기능 학습에 시선을 집중시킵니다.',
  },
  5: {
    label: '5단계 · 완전 차단',
    badgeBg: 'bg-[#FFEBEE]',
    badgeText: 'text-[#D92D3A]',
    barColor: 'bg-[#F04452]',
    summary: '명시적 응답 없이는 다음 단계로 넘어갈 수 없도록 흐름을 완전히 멈춥니다.',
  },
};

export const FEEDBACK_PATTERNS: FeedbackPattern[] = [
  {
    id: 'toast',
    number: '01',
    titleKo: '토스트',
    titleEn: 'Toast',
    interruptionLevel: 2,
    interruptionLabel: '낮음 · 일시적 결과 확인',
    interruptionDescription:
      '사용자 입력을 막지 않고 하단 중앙에 짧게 떠올랐다가 자동으로 사라지는 확인 피드백입니다.',
    categoryTag: '비차단 완료 알림',
    shortSummary: '저장·복사·찜하기 등 단순 작업의 성공 여부를 가볍게 알립니다.',
    whenToUse: [
      '사용자가 요청한 단순 액션(저장, 링크 복사, 설정 변경)이 정상 처리되었을 때',
      '별도의 후속 버튼이나 되돌리기 액션 없이 결과만 확인시켜 주면 충분할 때',
      '현재 보고 있는 화면 맥락과 스크롤 위치를 그대로 유지해야 할 때',
    ],
    avoidWhen: [
      '삭제처럼 되돌리기(Undo) 기회가 필요할 때는 스낵바를 사용하세요.',
      '치명적 오류나 사용자가 반드시 읽어야 할 법적/제출 확인은 모달이 적합합니다.',
      '긴 문장이나 두 줄 이상의 상세 사유를 담아야 할 때는 배너/인라인 메시지를 쓰세요.',
    ],
    uxGuidelines: [
      { label: '노출 시간', value: '2.5 ~ 3.5초 자동 소멸' },
      { label: '권장 길이', value: '한 줄, 15~20자 이내 ("포폴을 저장했어요")' },
      { label: '위치', value: '모바일 하단 중앙 / 하단 CTA 위 여백 확보' },
    ],
    accessibilityNote:
      'role="status" 및 aria-live="polite"를 부여해 스크린 리더가 현재 읽던 흐름을 끊지 않고 자연스럽게 안내하도록 구성합니다.',
    alternativePattern: {
      id: 'snackbar',
      reason: '취소/되돌리기 액션 버튼이 필요하다면 스낵바로 전환하세요.',
    },
    reactCode: `import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

export function ToastExample() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 2800);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div className="relative flex min-h-[260px] flex-col items-center justify-center rounded-2xl bg-[#F9FAFB] p-6">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full max-w-[240px] rounded-xl bg-[#3182F6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1B64DA] active:scale-[0.98]"
      >
        저장하기
      </button>

      {open && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#191F28] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3182F6]">
            <Check className="h-3 w-3 text-white" strokeWidth={3} />
          </span>
          <span>포폴을 저장했어요</span>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .btn-primary { background: #3182F6; color: #fff; border: 0; border-radius: 12px; padding: 12px 28px; font-size: 15px; font-weight: 600; cursor: pointer; }
    .btn-primary:hover { background: #1B64DA; }
    .toast {
      position: fixed; bottom: 28px; left: 50%; transform: translate(-50%, 12px);
      background: #191F28; color: #fff; padding: 10px 18px; border-radius: 9999px;
      font-size: 14px; font-weight: 500; opacity: 0; pointer-events: none;
      transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 10px 24px rgba(25, 31, 40, 0.22);
    }
    .toast.show { opacity: 1; transform: translate(-50%, 0); }
  </style>
</head>
<body>
  <button id="saveBtn" class="btn-primary">저장하기</button>
  <div id="toast" class="toast" role="status" aria-live="polite">포폴을 저장했어요</div>

  <script>
    const saveBtn = document.getElementById('saveBtn');
    const toast = document.getElementById('toast');
    let timer;

    saveBtn.addEventListener('click', () => {
      clearTimeout(timer);
      toast.classList.add('show');
      timer = setTimeout(() => toast.classList.remove('show'), 2800);
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'snackbar',
    number: '02',
    titleKo: '스낵바',
    titleEn: 'Snackbar',
    interruptionLevel: 2,
    interruptionLabel: '낮음 · 복구 액션 포함 알림',
    interruptionDescription:
      '작업 실행 결과를 알리면서 동시에 최대 1개의 핵심 복구/이동 액션을 제공하는 하단 바입니다.',
    categoryTag: '액션형 일시 알림',
    shortSummary: '항목 삭제·보관 처리 직후 "되돌리기" 같은 즉각적인 안전장치를 제공합니다.',
    whenToUse: [
      '지원서 삭제, 메일 보관처럼 실수로 누를 수 있지만 바로 복구 가능한 액션 직후',
      '모달로 매번 "정말 삭제할까요?"를 묻는 마찰을 줄이고 빠른 UX를 설계할 때',
      '작업 완료 후 관련 상세 화면으로 이동("보기")하는 1개의 선택적 버튼을 제공할 때',
    ],
    avoidWhen: [
      '결제·계정 탈퇴·최종 제출처럼 되돌릴 수 없는 액션은 사전에 모달로 확인하세요.',
      '버튼이 필요 없는 단순 완료 알림이라면 더 가벼운 토스트를 쓰세요.',
      '스낵바 안에 액션 버튼을 2개 이상 넣지 마세요.',
    ],
    uxGuidelines: [
      { label: '노출 시간', value: '4 ~ 5초 (사용자가 버튼을 누를 여유 제공)' },
      { label: '액션 개수', value: '단 1개 ("되돌리기", "다시 시도")' },
      { label: '형태', value: '좌측 상태 텍스트 + 우측 강조 색상 액션 버튼' },
    ],
    accessibilityNote:
      '액션 버튼을 키보드로 포커스할 수 있어야 하며, 사용자가 포커스하거나 마우스를 올리면 자동 소멸 타이머를 일시 정지하는 것이 안전합니다.',
    alternativePattern: {
      id: 'modal',
      reason: '삭제 후 복구가 기술적으로 불가능하다면 사전에 모달로 차단하세요.',
    },
    reactCode: `import { useEffect, useState } from 'react';

export function SnackbarExample() {
  const [deleted, setDeleted] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);

  useEffect(() => {
    if (!showSnackbar) return;
    const timer = window.setTimeout(() => setShowSnackbar(false), 4500);
    return () => window.clearTimeout(timer);
  }, [showSnackbar]);

  const handleDelete = () => {
    setDeleted(true);
    setShowSnackbar(true);
  };

  const handleUndo = () => {
    setDeleted(false);
    setShowSnackbar(false);
  };

  return (
    <div className="relative flex min-h-[260px] flex-col justify-between rounded-2xl bg-[#F9FAFB] p-5">
      <div className="flex items-center justify-between rounded-xl border border-[#E5E8EB] bg-white px-4 py-3">
        <span className={deleted ? 'text-sm text-[#8B95A1] line-through' : 'text-sm font-medium text-[#191F28]'}>
          A사 지원서
        </span>
        {!deleted && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-xs font-semibold text-[#F04452] hover:underline"
          >
            삭제
          </button>
        )}
      </div>

      {showSnackbar && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between rounded-xl bg-[#191F28] px-4 py-3 text-sm text-white shadow-lg"
        >
          <span>지원서를 삭제했어요</span>
          <button
            type="button"
            onClick={handleUndo}
            className="font-semibold text-[#4E9AF8] hover:text-[#7BB4FA]"
          >
            되돌리기
          </button>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .card { width: 320px; background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
    .row { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; border: 1px solid #E5E8EB; border-radius: 12px; }
    .snackbar {
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
      width: 320px; background: #191F28; color: #fff; border-radius: 12px;
      padding: 12px 16px; display: none; justify-content: space-between; align-items: center; font-size: 14px;
    }
    .snackbar.open { display: flex; }
    .undo-btn { background: none; border: 0; color: #4E9AF8; font-weight: 600; cursor: pointer; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="row">
      <span id="itemTitle">A사 지원서</span>
      <button id="deleteBtn">삭제</button>
    </div>
  </div>
  <div id="snackbar" class="snackbar" role="status" aria-live="polite">
    <span>지원서를 삭제했어요</span>
    <button id="undoBtn" class="undo-btn">되돌리기</button>
  </div>
  <script>
    const itemTitle = document.getElementById('itemTitle');
    const snackbar = document.getElementById('snackbar');
    let timer;

    document.getElementById('deleteBtn').addEventListener('click', () => {
      itemTitle.style.textDecoration = 'line-through';
      itemTitle.style.color = '#8B95A1';
      snackbar.classList.add('open');
      clearTimeout(timer);
      timer = setTimeout(() => snackbar.classList.remove('open'), 4500);
    });

    document.getElementById('undoBtn').addEventListener('click', () => {
      itemTitle.style.textDecoration = 'none';
      itemTitle.style.color = '#191F28';
      snackbar.classList.remove('open');
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'banner',
    number: '03',
    titleKo: '배너',
    titleEn: 'Banner',
    interruptionLevel: 3,
    interruptionLabel: '보통 · 화면 내 지속 상태 공지',
    interruptionDescription:
      '레이아웃 상단에 자리 잡아 화면 흐름은 막지 않으면서 사용자가 닫거나 해결할 때까지 유지되는 알림입니다.',
    categoryTag: '지속적 상태 안내',
    shortSummary: '서류 마감 임박, 점검 안내, 오프라인 상태처럼 계속 인지해야 하는 정보를 알립니다.',
    whenToUse: [
      '마감 D-3 알림, 계좌 연동 만료 등 즉각 중단할 필요는 없지만 놓치면 안 되는 공지',
      '현재 페이지 전체 또는 특정 섹션의 상태(읽기 전용, 네트워크 지연 등)를 설명할 때',
      '사용자가 원하는 시점에 읽고 [닫기] 또는 [자세히 보기]를 선택하게 하고 싶을 때',
    ],
    avoidWhen: [
      '저장 완료 같은 1회성 결과 확인은 자동으로 사라지는 토스트를 쓰세요.',
      '단일 입력 필드의 유효성 검증 오류는 해당 필드 아래 인라인 오류로 안내하세요.',
      '한 화면에 배너를 2개 이상 겹쳐 배치하지 마세요.',
    ],
    uxGuidelines: [
      { label: '배치 위치', value: '화면/카드 최상단 (레이아웃 점프 최소화)' },
      { label: '소멸 방식', value: '자동 소멸 금지 · 사용자 닫기(X) 또는 조건 해소 시 제거' },
      { label: '시각 톤', value: '정보(#E8F3FF), 경고(#FFF5E5), 위험(#FFEBEE) 구분' },
    ],
    accessibilityNote:
      '긴급 장애/경고 배너는 role="alert", 일반 마감 안내 배너는 role="region"과 명확한 aria-label을 부여합니다.',
    alternativePattern: {
      id: 'toast',
      reason: '일시적 완료 결과라면 공간 점유 없는 토스트가 적합합니다.',
    },
    reactCode: `import { useState } from 'react';
import { Info, X } from 'lucide-react';

export function BannerExample() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="rounded-xl border border-[#E5E8EB] bg-white px-4 py-2 text-sm font-medium text-[#4E5968]"
      >
        배너 다시 보기
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label="서류 마감 공지"
      className="flex items-center justify-between gap-3 rounded-xl bg-[#E8F3FF] px-4 py-3 text-sm text-[#191F28]"
    >
      <div className="flex items-center gap-2.5">
        <Info className="h-4 w-4 shrink-0 text-[#3182F6]" />
        <span className="font-semibold">서류 마감이 3일 남았어요</span>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="배너 닫기"
        className="rounded-lg p-1 text-[#4E5968] transition hover:bg-white/60"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; padding: 32px; }
    .banner {
      max-width: 480px; margin: 0 auto; background: #E8F3FF; border-radius: 14px;
      padding: 12px 16px; display: flex; align-items: center; justify-content: space-between;
      color: #191F28; font-size: 14px; font-weight: 600;
    }
    .banner-left { display: flex; align-items: center; gap: 8px; }
    .dot { width: 18px; height: 18px; border-radius: 50%; background: #3182F6; color: #fff; display: grid; place-items: center; font-size: 11px; font-weight: 700; }
    .close-btn { border: 0; background: transparent; color: #4E5968; font-size: 16px; cursor: pointer; }
  </style>
</head>
<body>
  <div id="banner" class="banner" role="region" aria-label="마감 안내 배너">
    <div class="banner-left">
      <span class="dot">!</span>
      <span>서류 마감이 3일 남았어요</span>
    </div>
    <button id="closeBanner" class="close-btn" aria-label="닫기">✕</button>
  </div>
  <script>
    document.getElementById('closeBanner').addEventListener('click', () => {
      document.getElementById('banner').style.display = 'none';
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'modal',
    number: '04',
    titleKo: '모달',
    titleEn: 'Modal dialog',
    interruptionLevel: 5,
    interruptionLabel: '매우 높음 · 흐름 완전 차단',
    interruptionDescription:
      '화면 전체를 어둡게 덮어 배경 조작을 막고, 사용자의 명시적 선택(취소/제출)을 요구하는 가장 강한 패턴입니다.',
    categoryTag: '치명적 의사결정 확인',
    shortSummary: '최종 제출·결제·영구 삭제처럼 돌이킬 수 없는 결정 앞에서 실수를 방지합니다.',
    whenToUse: [
      '지원서 최종 제출처럼 제출 후 수정이 불가능한 비가역적 액션 직전',
      '금전 결제, 권한 위임, 계정 영구 삭제 등 높은 리스크가 따르는 의사결정',
      '사용자가 반드시 문구를 읽고 동의 여부를 선택해야 다음으로 진행할 수 있을 때',
    ],
    avoidWhen: [
      '단순 저장 완료나 안내 문구처럼 흐름을 끊을 필요가 없을 때는 토스트/배너를 쓰세요.',
      '빈번한 반복 작업마다 모달을 띄우면 사용자가 내용을 읽지 않고 습관적으로 확인을 누릅니다.',
      '모바일에서 옵션 3~5개를 고르는 용도라면 모달보다 바텀시트가 엄지 접근성에 유리합니다.',
    ],
    uxGuidelines: [
      { label: '제목 작성', value: '명확한 질문형 ("지원서를 제출할까요?")' },
      { label: '본문 작성', value: '결정의 결과를 1문장으로 설명 ("제출하면 고칠 수 없어요")' },
      { label: '버튼 배치', value: '좌측 [취소](중립) · 우측 [제출](프라이머리/위험)' },
    ],
    accessibilityNote:
      'role="dialog"와 aria-modal="true"를 선언하고, 열릴 때 모달 내부로 포커스 트랩을 걸며 ESC 키와 닫기 후 트리거 버튼 복귀를 보장해야 합니다.',
    alternativePattern: {
      id: 'bottom-sheet',
      reason: '단순 옵션 선택이나 한 손 조작이 중심이라면 바텀시트를 고려하세요.',
    },
    reactCode: `import { useState } from 'react';

export function ModalDialogExample() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="p-6">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#3182F6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1B64DA]"
      >
        지원서 최종 제출
      </button>

      {submitted && <p className="mt-3 text-sm font-medium text-[#00B386]">제출이 완료되었어요.</p>}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="w-full max-w-[320px] rounded-[20px] bg-white p-6 text-center shadow-2xl"
          >
            <h3 id="modal-title" className="text-[17px] font-bold text-[#191F28]">
              지원서를 제출할까요?
            </h3>
            <p className="mt-1.5 text-sm text-[#4E5968]">제출하면 고칠 수 없어요</p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#F2F4F6] py-3 text-sm font-semibold text-[#4E5968] hover:bg-[#E5E8EB]"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(true);
                  setOpen(false);
                }}
                className="rounded-xl bg-[#3182F6] py-3 text-sm font-semibold text-white hover:bg-[#1B64DA]"
              >
                제출
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .backdrop.open { display: flex; }
    .dialog {
      width: 100%; max-width: 310px; background: #fff; border-radius: 20px;
      padding: 24px 20px 20px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.18);
    }
    .actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 22px; }
    .btn { border: 0; border-radius: 12px; padding: 12px; font-size: 14px; font-weight: 600; cursor: pointer; }
    .btn-cancel { background: #F2F4F6; color: #4E5968; }
    .btn-confirm { background: #3182F6; color: #fff; }
  </style>
</head>
<body>
  <button id="openModal" class="btn btn-confirm">지원서 제출하기</button>

  <div id="backdrop" class="backdrop" role="dialog" aria-modal="true" aria-labelledby="dlgTitle">
    <div class="dialog">
      <h3 id="dlgTitle" style="margin:0;font-size:17px;color:#191F28;">지원서를 제출할까요?</h3>
      <p style="margin:8px 0 0;font-size:14px;color:#4E5968;">제출하면 고칠 수 없어요</p>
      <div class="actions">
        <button id="cancelBtn" class="btn btn-cancel">취소</button>
        <button id="submitBtn" class="btn btn-confirm">제출</button>
      </div>
    </div>
  </div>

  <script>
    const backdrop = document.getElementById('backdrop');
    document.getElementById('openModal').onclick = () => backdrop.classList.add('open');
    document.getElementById('cancelBtn').onclick = () => backdrop.classList.remove('open');
    document.getElementById('submitBtn').onclick = () => {
      backdrop.classList.remove('open');
      alert('지원서를 제출했어요.');
    };
  </script>
</body>
</html>`,
  },
  {
    id: 'bottom-sheet',
    number: '05',
    titleKo: '바텀시트',
    titleEn: 'Bottom sheet',
    interruptionLevel: 4,
    interruptionLabel: '높음 · 맥락형 하단 시트',
    interruptionDescription:
      '화면 아래에서 부드럽게 올라와 한 손 조작 범위 내에서 추가 액션 목록이나 필터를 제공하는 패널입니다.',
    categoryTag: '모바일 최적화 선택 시트',
    shortSummary: '공유하기·이름 바꾸기·삭제하기 등 맥락에 맞는 선택지를 엄지 영역에 배치합니다.',
    whenToUse: [
      '리스트 항목의 더보기(⋯) 버튼을 눌렀을 때 관련 액션 2~6개를 보여줄 때',
      '모바일 환경에서 날짜·정렬·카테고리 선택을 쾌적하게 제공하고 싶을 때',
      '배경 화면의 맥락을 일부 남기면서 추가 입력/선택으로 자연스럽게 유도할 때',
    ],
    avoidWhen: [
      '비가역적인 최종 경고(제출/삭제 최종 확인)는 중앙 모달이 집중도가 높습니다.',
      '선택지가 10개 이상이거나 복잡한 폼 작성은 전체 페이지(Full-screen) 전환이 낫습니다.',
      '데스크톱 마우스 환경에서는 버튼 바로 옆 Popover/Dropdown이 동선이 짧습니다.',
    ],
    uxGuidelines: [
      { label: '상단 핸들', value: '드래그/닫기 가능함을 암시하는 36×4px 핸들 바' },
      { label: '위험 액션', value: '최하단 배치 + 레드(#F04452) 텍스트로 오조작 예방' },
      { label: '닫기 제스처', value: '배경(Scrim) 탭 또는 아래로 스와이프 닫기 지원' },
    ],
    accessibilityNote:
      '열렸을 때 첫 번째 액션 항목으로 포커스를 이동시키고, 배경 탭 및 ESC 키로 즉시 닫을 수 있도록 구현합니다.',
    alternativePattern: {
      id: 'modal',
      reason: '위험한 작업의 최종 Yes/No 확인은 중앙 모달이 더 명확합니다.',
    },
    reactCode: `import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';

export function BottomSheetExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-[280px] rounded-2xl bg-[#F9FAFB] p-5">
      <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
        <span className="text-sm font-semibold text-[#191F28]">2026 프로덕트 디자이너 포폴.pdf</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="메뉴 열기"
          className="rounded-lg p-1.5 text-[#4E5968] hover:bg-[#F2F4F6]"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-[24px] bg-white px-5 pb-6 pt-3 shadow-2xl"
          >
            <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-[#D1D6DB]" />
            <div className="flex flex-col text-left">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-left text-[15px] font-medium text-[#191F28] hover:bg-[#F2F4F6]"
              >
                공유하기
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-left text-[15px] font-medium text-[#191F28] hover:bg-[#F2F4F6]"
              >
                이름 바꾸기
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-left text-[15px] font-medium text-[#F04452] hover:bg-[#FFEBEE]"
              >
                삭제하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; margin: 0; padding: 24px; }
    .scrim { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: none; align-items: flex-end; justify-content: center; }
    .scrim.open { display: flex; }
    .sheet { width: 100%; max-width: 420px; background: #fff; border-radius: 24px 24px 0 0; padding: 12px 20px 24px; }
    .handle { width: 36px; height: 4px; border-radius: 999px; background: #D1D6DB; margin: 0 auto 14px; }
    .item { display: block; width: 100%; text-align: left; border: 0; background: transparent; padding: 13px 8px; font-size: 15px; font-weight: 500; border-radius: 10px; cursor: pointer; }
    .item:hover { background: #F2F4F6; }
    .danger { color: #F04452; }
  </style>
</head>
<body>
  <button id="openSheet">옵션 시트 열기</button>
  <div id="scrim" class="scrim">
    <div class="sheet" onclick="event.stopPropagation()">
      <div class="handle"></div>
      <button class="item" onclick="closeSheet()">공유하기</button>
      <button class="item" onclick="closeSheet()">이름 바꾸기</button>
      <button class="item danger" onclick="closeSheet()">삭제하기</button>
    </div>
  </div>
  <script>
    const scrim = document.getElementById('scrim');
    const closeSheet = () => scrim.classList.remove('open');
    document.getElementById('openSheet').onclick = () => scrim.classList.add('open');
    scrim.onclick = closeSheet;
  </script>
</body>
</html>`,
  },
  {
    id: 'inline-error',
    number: '06',
    titleKo: '인라인 오류',
    titleEn: 'Inline error',
    interruptionLevel: 3,
    interruptionLabel: '보통 · 문제 지점 즉시 표기',
    interruptionDescription:
      '잘못 입력된 폼 필드 바로 아래에 원인과 해결 방법을 즉각적으로 표시해 수정 동선을 최소화합니다.',
    categoryTag: '폼 유효성 피드백',
    shortSummary: '이메일·비밀번호·전화번호 오류를 해당 입력창 바로 아래에서 바로 고치게 돕습니다.',
    whenToUse: [
      '이메일 형식 불일치, 필수값 누락, 비밀번호 길이 부족 등 입력 필드 단위 오류',
      '사용자가 포커스를 이동(onBlur)하거나 제출을 눌렀을 때 어느 칸이 잘못됐는지 지목할 때',
      '실시간으로 조건 충족 여부를 확인시켜 입력 스트레스를 줄이고 싶을 때',
    ],
    avoidWhen: [
      '입력하는 첫 글자부터 바로 빨간 에러를 띄우지 마세요 (타이핑 완료/Blur 시점이 적절).',
      '서버 장애·네트워크 끊김처럼 특정 필드에 귀속되지 않는 에러는 배너/토스트로 알리세요.',
      '에러 메시지 공간이 갑자기 생겨 아래 UI가 크게 출렁이지 않도록 최소 높이를 확보하세요.',
    ],
    uxGuidelines: [
      { label: '시각 신호', value: '테두리 #F04452 + 필드 하단 구체적 안내 문구' },
      { label: '문구 톤', value: '비난 금지 · 해결 방법 제시 ("이메일 형식을 확인해 주세요")' },
      { label: '검증 시점', value: '첫 입력 중 지연(onBlur), 오류 수정 중에는 즉시 검증' },
    ],
    accessibilityNote:
      'input에 aria-invalid="true"와 aria-describedby="email-error"를 연결해 보조기기가 입력 오류 사유를 바로 읽도록 합니다.',
    alternativePattern: {
      id: 'banner',
      reason: '개별 필드가 아니라 서버/인증 전체 오류라면 상단 배너가 알맞습니다.',
    },
    reactCode: `import { useState } from 'react';

export function InlineErrorExample() {
  const [email, setEmail] = useState('woody@mail');
  const [touched, setTouched] = useState(true);

  const isValidEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  const showError = touched && !isValidEmail;

  return (
    <div className="max-w-sm rounded-2xl bg-white p-5">
      <label htmlFor="email-input" className="block text-xs font-semibold text-[#4E5968]">
        이메일
      </label>
      <input
        id="email-input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={showError}
        aria-describedby={showError ? 'email-error' : undefined}
        className={\`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none transition \${
          showError
            ? 'border-[#F04452] bg-[#FFF9FA] text-[#191F28] focus:ring-2 focus:ring-[#F04452]/20'
            : 'border-[#E5E8EB] focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/20'
        }\`}
      />
      <p id="email-error" className="mt-1.5 min-h-[18px] text-xs font-medium text-[#F04452]">
        {showError ? '이메일 형식을 확인해 주세요' : ''}
      </p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; padding: 32px; }
    .field { max-width: 320px; background: #fff; padding: 20px; border-radius: 16px; }
    label { display: block; font-size: 12px; font-weight: 600; color: #4E5968; margin-bottom: 6px; }
    input { width: 100%; box-sizing: border-box; padding: 10px 12px; border-radius: 10px; border: 1.5px solid #E5E8EB; font-size: 14px; outline: none; }
    input.error { border-color: #F04452; background: #FFF9FA; }
    .err-msg { margin-top: 6px; font-size: 12px; color: #F04452; min-height: 16px; }
  </style>
</head>
<body>
  <div class="field">
    <label for="email">이메일</label>
    <input id="email" type="email" value="woody@mail" class="error" aria-invalid="true" aria-describedby="emailErr" />
    <div id="emailErr" class="err-msg">이메일 형식을 확인해 주세요</div>
  </div>
  <script>
    const input = document.getElementById('email');
    const err = document.getElementById('emailErr');
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

    input.addEventListener('input', () => {
      const ok = regex.test(input.value);
      input.classList.toggle('error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      err.textContent = ok ? '' : '이메일 형식을 확인해 주세요';
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'tooltip',
    number: '07',
    titleKo: '툴팁',
    titleEn: 'Tooltip',
    interruptionLevel: 1,
    interruptionLabel: '매우 낮음 · 요청 시 보조 설명',
    interruptionDescription:
      '평소에는 숨겨져 있다가 사용자가 정보(i) 아이콘을 클릭하거나 호버할 때만 짧게 설명을 띄웁니다.',
    categoryTag: '온디맨드 마이크로 가이드',
    shortSummary: '지표 산정 기준, 축약 용어, 아이콘의 정확한 의미를 공간 낭비 없이 설명합니다.',
    whenToUse: [
      '"서류 합격률 24%" 옆 (i) 아이콘처럼 산정 기준을 궁금한 사람만 확인하게 할 때',
      '좁은 공간에서 아이콘 버튼의 레이블이나 단축키를 보조적으로 알려줄 때',
      '기본 화면을 깔끔하게 유지하면서 전문 용어의 오해를 줄이고 싶을 때',
    ],
    avoidWhen: [
      '사용자가 반드시 읽어야 하는 필수 경고나 입력 규칙은 툴팁에 숨기지 마세요.',
      '툴팁 안에 클릭 가능한 링크나 버튼을 넣어야 한다면 Popover/바텀시트를 쓰세요.',
      '모바일에는 호버가 없으므로 반드시 탭(클릭) 토글을 함께 지원해야 합니다.',
    ],
    uxGuidelines: [
      { label: '노출 트리거', value: '데스크톱 Hover/Focus · 모바일 Tap 토글' },
      { label: '텍스트 길이', value: '짧은 1문장 ("최근 3개월 지원 기준이에요")' },
      { label: '말풍선 꼬리', value: '기준 아이콘 중앙을 정확히 가리키는 화살표' },
    ],
    accessibilityNote:
      '트리거 버튼에 aria-describedby로 role="tooltip" 요소를 연결하고, ESC 키로 닫을 수 있게 합니다.',
    alternativePattern: {
      id: 'coach-mark',
      reason: '사용자가 누르기 전에 능동적으로 첫 사용법을 짚어줘야 한다면 코치마크를 쓰세요.',
    },
    reactCode: `import { useState } from 'react';
import { Info } from 'lucide-react';

export function TooltipExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="inline-flex flex-col items-start rounded-2xl bg-white p-6">
      <div className="relative flex items-center gap-1.5">
        <span className="text-sm font-medium text-[#4E5968]">서류 합격률</span>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          aria-describedby="rate-tooltip"
          className="text-[#3182F6]"
        >
          <Info className="h-4 w-4" />
        </button>

        {open && (
          <div
            id="rate-tooltip"
            role="tooltip"
            className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#191F28] px-3 py-1.5 text-xs font-medium text-white shadow-lg"
          >
            최근 3개월 지원 기준이에요
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#191F28]" />
          </div>
        )}
      </div>
      <strong className="mt-1 text-2xl font-bold text-[#191F28]">24%</strong>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; padding: 48px; }
    .metric { display: inline-block; background: #fff; padding: 20px; border-radius: 16px; }
    .label-row { position: relative; display: flex; align-items: center; gap: 6px; font-size: 13px; color: #4E5968; }
    .info-btn { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid #3182F6; color: #3182F6; background: #fff; font-size: 11px; cursor: pointer; padding: 0; }
    .tooltip {
      position: absolute; bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%);
      background: #191F28; color: #fff; font-size: 12px; padding: 7px 11px; border-radius: 8px;
      white-space: nowrap; display: none;
    }
    .tooltip.open { display: block; }
    .tooltip::after {
      content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
      border: 5px solid transparent; border-top-color: #191F28;
    }
  </style>
</head>
<body>
  <div class="metric">
    <div class="label-row">
      <span>서류 합격률</span>
      <button id="infoBtn" class="info-btn" aria-describedby="tip">i</button>
      <div id="tip" class="tooltip open" role="tooltip">최근 3개월 지원 기준이에요</div>
    </div>
    <div style="font-size:24px;font-weight:700;margin-top:6px;">24%</div>
  </div>
  <script>
    const tip = document.getElementById('tip');
    document.getElementById('infoBtn').addEventListener('click', () => tip.classList.toggle('open'));
  </script>
</body>
</html>`,
  },
  {
    id: 'coach-mark',
    number: '08',
    titleKo: '코치마크',
    titleEn: 'Coach mark',
    interruptionLevel: 4,
    interruptionLabel: '높음 · 스포트라이트 기능 안내',
    interruptionDescription:
      '배경을 어둡게 가리고 핵심 버튼 하나만 밝게 비춰(Spotlight) 신규 기능의 위치를 직관적으로 각인시킵니다.',
    categoryTag: '온보딩 스포트라이트',
    shortSummary: '첫 방문 사용자나 새 기능 출시 시 가장 중요한 행동 버튼 위치를 안내합니다.',
    whenToUse: [
      '신규 사용자가 처음 진입했을 때 핵심 CTA(예: "+" 포폴 업로드 버튼)를 못 찾을 때',
      '대규모 개편으로 주요 기능 위치가 변경되어 1회성 안내가 필요할 때',
      '최대 1~3스텝 이내의 짧은 온보딩 투어를 제공할 때',
    ],
    avoidWhen: [
      '이미 모든 버튼을 직관적으로 이해할 수 있는 화면에는 과도한 코치마크를 붙이지 마세요.',
      '사용자가 한 번 "알겠어요"를 누른 코치마크를 매 방문마다 다시 띄우지 마세요.',
      '스텝이 4단계를 넘어가면 사용자가 중도 이탈합니다.',
    ],
    uxGuidelines: [
      { label: '노출 횟수', value: '최초 1회 노출 (dismiss 상태 영구 저장)' },
      { label: '안내 문구', value: '행동 중심 짧은 한 줄 ("여기서 포폴을 올려요")' },
      { label: '종료 버튼', value: '명확한 단일 확인 ("알겠어요" 또는 "건너뛰기")' },
    ],
    accessibilityNote:
      '코치마크가 활성화된 동안 포커스를 안내 텍스트와 "알겠어요" 버튼으로 이동시키고 ESC로 즉시 해제할 수 있어야 합니다.',
    alternativePattern: {
      id: 'tooltip',
      reason: '사용자의 첫 화면을 가리지 않고 궁금할 때만 설명하려면 툴팁이 좋습니다.',
    },
    reactCode: `import { useState } from 'react';
import { Plus } from 'lucide-react';

export function CoachMarkExample() {
  const [showGuide, setShowGuide] = useState(true);

  return (
    <div className="relative h-[260px] overflow-hidden rounded-2xl bg-[#F9FAFB] p-5">
      <div className="space-y-2">
        <div className="h-3 w-32 rounded-full bg-[#191F28]" />
        <div className="h-2.5 w-48 rounded-full bg-[#E5E8EB]" />
      </div>

      {showGuide && (
        <div className="absolute inset-0 z-20 flex flex-col justify-end bg-[#191F28]/65 p-5">
          <div className="mb-4 max-w-[190px] text-white">
            <p className="text-sm font-semibold">여기서 포폴을 올려요</p>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-2.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#191F28]"
            >
              알겠어요
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label="포폴 올리기"
        className="absolute bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#3182F6] text-white ring-4 ring-white shadow-lg"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .screen { position: relative; width: 320px; height: 240px; background: #fff; border-radius: 20px; overflow: hidden; padding: 20px; box-sizing: border-box; }
    .dim { position: absolute; inset: 0; background: rgba(25, 31, 40, 0.65); padding: 22px; display: flex; flex-direction: column; justify-content: center; color: #fff; }
    .ok-btn { width: fit-content; margin-top: 10px; border: 0; border-radius: 999px; background: #fff; color: #191F28; padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer; }
    .fab { position: absolute; right: 20px; bottom: 20px; z-index: 5; width: 48px; height: 48px; border-radius: 50%; border: 3px solid #fff; background: #3182F6; color: #fff; font-size: 24px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="screen">
    <div>포트폴리오 목록</div>
    <div id="coach" class="dim">
      <div style="font-size:15px;font-weight:600;">여기서 포폴을 올려요</div>
      <button id="dismissBtn" class="ok-btn">알겠어요</button>
    </div>
    <button class="fab" aria-label="포폴 올리기">+</button>
  </div>
  <script>
    document.getElementById('dismissBtn').onclick = () => {
      document.getElementById('coach').style.display = 'none';
    };
  </script>
</body>
</html>`,
  },
  {
    id: 'badge',
    number: '09',
    titleKo: '뱃지',
    titleEn: 'Badge',
    interruptionLevel: 1,
    interruptionLabel: '매우 낮음 · 수동적 상태 암시',
    interruptionDescription:
      '소리나 팝업으로 방해하지 않고 아이콘 위 작은 숫자나 점(Dot)으로 새 소식 존재만 조용히 알립니다.',
    categoryTag: '비침투적 업데이트 신호',
    shortSummary: '새 피드백 도착, 읽지 않은 메시지 건수 등 확인이 급하지 않은 갱신 정보를 표기합니다.',
    whenToUse: [
      '알림벨·채팅 아이콘 위에 읽지 않은 피드백 건수(예: 2)나 새 활동 여부를 알릴 때',
      '사용자가 지금 당장 하던 일을 멈출 필요 없이, 원할 때 열어보게 유도하고 싶을 때',
      '탭바나 헤더 네비게이션에서 새로운 콘텐츠 유입을 가볍게 표현할 때',
    ],
    avoidWhen: [
      '즉각 대응이 필요한 오류나 마감 임박 경고는 배너 또는 모달로 승격해야 합니다.',
      '숫자가 지나치게 커지면(예: 248) 99+로 축약해 아이콘이 가려지지 않게 하세요.',
      '사용자가 확인했는데도 뱃지가 사라지지 않으면 신뢰도가 크게 떨어집니다.',
    ],
    uxGuidelines: [
      { label: '유형 구분', value: '정확한 건수는 숫자(2, 99+), 단순 유무는 점(Dot)' },
      { label: '색상 대비', value: '시선 인지용 레드(#F04452) + 흰 테두리 분리' },
      { label: '초기화', value: '해당 탭/패널 진입 또는 읽음 처리 즉시 카운트 감소' },
    ],
    accessibilityNote:
      '뱃지 숫자만 읽으면 맥락이 부족하므로 버튼 aria-label에 "알림, 읽지 않은 새 피드백 2개"처럼 전체 의미를 담아 제공합니다.',
    alternativePattern: {
      id: 'banner',
      reason: '사용자가 절대 놓쳐서는 안 되는 기한/경고라면 상단 배너로 강조하세요.',
    },
    reactCode: `import { useState } from 'react';
import { Bell, MessageSquare } from 'lucide-react';

export function BadgeExample() {
  const [unreadCount, setUnreadCount] = useState(2);
  const [hasNewChat, setHasNewChat] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-white p-6">
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setUnreadCount(0)}
          aria-label={\`알림, 새 피드백 \${unreadCount}개\`}
          className="relative rounded-xl p-2 text-[#191F28] hover:bg-[#F2F4F6]"
        >
          <Bell className="h-6 w-6" />
          {unreadCount > 0 && (
            <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F04452] px-1 text-[10px] font-bold text-white ring-2 ring-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setHasNewChat(false)}
          aria-label={hasNewChat ? '메시지, 새 글 있음' : '메시지'}
          className="relative rounded-xl p-2 text-[#191F28] hover:bg-[#F2F4F6]"
        >
          <MessageSquare className="h-6 w-6" />
          {hasNewChat && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#F04452] ring-2 ring-white" />
          )}
        </button>
      </div>

      <p className="text-sm font-medium text-[#191F28]">
        {unreadCount > 0 ? \`새 피드백이 \${unreadCount}개 왔어요\` : '모든 피드백을 확인했어요'}
      </p>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, -apple-system, sans-serif; background: #F2F4F6; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    .box { background: #fff; padding: 24px 32px; border-radius: 16px; text-align: center; }
    .icons { display: flex; justify-content: center; gap: 24px; margin-bottom: 12px; }
    .icon-btn { position: relative; background: none; border: 0; font-size: 22px; cursor: pointer; padding: 6px; }
    .count-badge {
      position: absolute; top: 0; right: 0; background: #F04452; color: #fff;
      font-size: 10px; font-weight: 700; min-width: 16px; height: 16px; line-height: 16px;
      border-radius: 999px; border: 2px solid #fff; padding: 0 4px; box-sizing: border-box;
    }
    .dot-badge {
      position: absolute; top: 4px; right: 4px; width: 8px; height: 8px;
      border-radius: 50%; background: #F04452; border: 2px solid #fff;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="icons">
      <button id="bellBtn" class="icon-btn" aria-label="알림, 새 피드백 2개">
        🔔<span id="badgeCount" class="count-badge">2</span>
      </button>
      <button id="chatBtn" class="icon-btn" aria-label="새 메시지 있음">
        💬<span id="badgeDot" class="dot-badge"></span>
      </button>
    </div>
    <div id="caption" style="font-size:13px;font-weight:600;color:#191F28;">새 피드백이 2개 왔어요</div>
  </div>
  <script>
    document.getElementById('bellBtn').onclick = () => {
      document.getElementById('badgeCount').style.display = 'none';
      document.getElementById('caption').textContent = '모든 피드백을 확인했어요';
    };
    document.getElementById('chatBtn').onclick = () => {
      document.getElementById('badgeDot').style.display = 'none';
    };
  </script>
</body>
</html>`,
  },
];

export const PATTERN_MAP: Record<PatternId, FeedbackPattern> = FEEDBACK_PATTERNS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<PatternId, FeedbackPattern>
);
