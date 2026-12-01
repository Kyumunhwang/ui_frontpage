export type PatternId =
  | 'toast'
  | 'snackbar'
  | 'modal'
  | 'dialog'
  | 'bottom-sheet'
  | 'tooltip'
  | 'badge'
  | 'dot-indicator'
  | 'banner'
  | 'inline-error'
  | 'progress-bar'
  | 'skeleton';

export type PatternCategory =
  | '일시적 알림'
  | '흐름 차단'
  | '맥락 · 인라인'
  | '상태 표시'
  | '로딩 · 진행';

export interface FeedbackAlertPattern {
  id: PatternId;
  number: string;
  titleKo: string;
  titleEn: string;
  tagline: string;
  surfaceBadge: string;
  category: PatternCategory;
  blocking: '비차단 (Non-blocking)' | '화면 차단 (Blocking)' | '인라인 (Inline)';
  duration: string;
  description: string;
  whenToUse: string[];
  whenNotToUse: string[];
  a11yTip: string;
  reactCode: string;
  htmlCode: string;
}

export const FEEDBACK_ALERT_PATTERNS: FeedbackAlertPattern[] = [
  {
    id: 'toast',
    number: '01',
    titleKo: '토스트',
    titleEn: 'Toast',
    tagline: '잠깐 뜨는 알림',
    surfaceBadge: '하단 오버레이',
    category: '일시적 알림',
    blocking: '비차단 (Non-blocking)',
    duration: '2~3초 후 자동 소멸',
    description:
      '사용자 작업 결과를 방해 없이 가볍게 알려주고 2~3초 뒤 자동으로 사라지는 일시적 알림입니다.',
    whenToUse: [
      '“저장했어요”, “링크를 복사했어요”처럼 단순 완료 피드백을 줄 때',
      '사용자가 현재 흐름을 멈추지 않고 계속 탐색해야 할 때',
    ],
    whenNotToUse: [
      '“실행 취소” 같은 버튼 액션이 필요하다면 스낵바(Snackbar)를 사용하세요',
      '반드시 확인해야 하는 오류나 약관 동의에는 모달/다이얼로그가 적합합니다',
    ],
    a11yTip: 'role="status"와 aria-live="polite"를 지정해 스크린 리더가 작업 흐름을 끊지 않고 읽도록 합니다.',
    reactCode: `import { useState, useEffect } from 'react';

export function ToastExample() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setOpen(false), 2400);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div className="relative flex min-h-[280px] flex-col items-center justify-center bg-[#F2F4F6] p-6">
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#3182F6] px-5 py-3 text-sm font-semibold text-white transition active:scale-95"
      >
        설정 저장하기
      </button>

      {open && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1E2532] px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-all"
        >
          저장했어요
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button id="save-btn" class="toast-trigger">설정 저장하기</button>
<div id="toast" class="toast" role="status" aria-live="polite">저장했어요</div>

<style>
  .toast-trigger {
    background: #3182F6; color: #fff; border: 0; border-radius: 12px;
    padding: 12px 20px; font-size: 14px; font-weight: 600; cursor: pointer;
  }
  .toast {
    position: fixed; bottom: 32px; left: 50%;
    transform: translate(-50%, 16px); opacity: 0; pointer-events: none;
    background: #1E2532; color: #fff; padding: 10px 20px;
    border-radius: 9999px; font-size: 14px; font-weight: 500;
    box-shadow: 0 10px 25px rgba(0,0,0,0.18);
    transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22,1,0.36,1);
  }
  .toast.show { opacity: 1; transform: translate(-50%, 0); }
</style>

<script>
  let timer;
  const toast = document.getElementById('toast');
  document.getElementById('save-btn').addEventListener('click', () => {
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2400);
  });
</script>`,
  },
  {
    id: 'snackbar',
    number: '02',
    titleKo: '스낵바',
    titleEn: 'Snackbar',
    tagline: '버튼 달린 알림',
    surfaceBadge: '하단 바 · 액션',
    category: '일시적 알림',
    blocking: '비차단 (Non-blocking)',
    duration: '4~5초 유지 (액션 시간 확보)',
    description:
      '상태 메시지와 함께 “실행 취소”, “재시도” 등 1개의 보조 액션 버튼을 제공하는 하단 알림 바입니다.',
    whenToUse: [
      '메시지 삭제·보관 후 사용자가 즉시 “실행 취소”할 수 있어야 할 때',
      '네트워크 실패 시 가벼운 “재시도” 버튼을 하단에 노출할 때',
    ],
    whenNotToUse: [
      '단순 결과 안내만 있고 버튼이 없다면 토스트(Toast)가 더 깔끔합니다',
      '2개 이상의 선택 버튼이 필요하면 다이얼로그나 바텀시트를 사용하세요',
    ],
    a11yTip: '버튼을 누를 충분한 시간을 주기 위해 최소 4초 이상 유지하며 포커스 시 타이머를 일시 정지하는 것이 좋습니다.',
    reactCode: `import { useState, useEffect } from 'react';

export function SnackbarExample() {
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    if (!deleted) return;
    const timer = setTimeout(() => setDeleted(false), 4500);
    return () => clearTimeout(timer);
  }, [deleted]);

  return (
    <div className="relative flex min-h-[280px] flex-col items-center justify-center bg-[#F2F4F6] p-6">
      <button
        onClick={() => setDeleted(true)}
        className="rounded-xl bg-[#F04452] px-5 py-3 text-sm font-semibold text-white transition active:scale-95"
      >
        항목 삭제하기
      </button>

      {deleted && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 items-center justify-between rounded-2xl bg-[#1E2532] px-4 py-3 text-sm text-white shadow-xl"
        >
          <span className="font-medium">삭제됨</span>
          <button
            onClick={() => setDeleted(false)}
            className="font-bold text-[#60A5FA] transition hover:text-[#93C5FD]"
          >
            실행 취소
          </button>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button id="delete-btn" class="danger-btn">항목 삭제하기</button>
<div id="snackbar" class="snackbar" role="status" aria-live="polite">
  <span>삭제됨</span>
  <button id="undo-btn" type="button">실행 취소</button>
</div>

<style>
  .danger-btn {
    background: #F04452; color: #fff; border: 0; border-radius: 12px;
    padding: 12px 20px; font-size: 14px; font-weight: 600; cursor: pointer;
  }
  .snackbar {
    position: fixed; bottom: 24px; left: 50%; width: min(360px, calc(100% - 32px));
    transform: translate(-50%, 20px); opacity: 0; pointer-events: none;
    display: flex; align-items: center; justify-content: space-between;
    background: #1E2532; color: #fff; padding: 12px 16px; border-radius: 14px;
    font-size: 14px; transition: all 0.25s cubic-bezier(0.22,1,0.36,1);
  }
  .snackbar.show { opacity: 1; pointer-events: auto; transform: translate(-50%, 0); }
  #undo-btn {
    background: none; border: 0; color: #60A5FA; font-weight: 700; cursor: pointer;
  }
</style>

<script>
  let timer;
  const bar = document.getElementById('snackbar');
  document.getElementById('delete-btn').addEventListener('click', () => {
    bar.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => bar.classList.remove('show'), 4500);
  });
  document.getElementById('undo-btn').addEventListener('click', () => {
    bar.classList.remove('show');
    clearTimeout(timer);
  });
</script>`,
  },
  {
    id: 'modal',
    number: '03',
    titleKo: '모달',
    titleEn: 'Modal',
    tagline: '뒤 화면을 막는 창',
    surfaceBadge: '중앙 오버레이',
    category: '흐름 차단',
    blocking: '화면 차단 (Blocking)',
    duration: '명시적 액션까지 유지',
    description:
      '배경 화면을 어둡게(Dimmed) 가려 조작을 차단하고, 약관 동의·상세 확인 등 단일 과업에 집중하게 만드는 창입니다.',
    whenToUse: [
      '약관 동의, 본인 인증, 공지 확인처럼 반드시 완료해야 다음으로 넘어갈 수 있을 때',
      '배경 컨텍스트를 유지한 채 집중된 입력이나 확인을 받아야 할 때',
    ],
    whenNotToUse: [
      '단순한 예/아니오 확인 분기라면 더 간결한 다이얼로그(Dialog)를 쓰세요',
      '빈번히 참조해야 하는 정보나 긴 멀티스텝 플로우는 별도 페이지 이동이 낫습니다',
    ],
    a11yTip: 'role="dialog", aria-modal="true"를 부여하고 ESC 키 닫기와 포커스 트랩(Focus Trap)을 구현해야 합니다.',
    reactCode: `import { useState } from 'react';

export function ModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative min-h-[320px] bg-[#F2F4F6] p-6">
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#3182F6] px-5 py-3 text-sm font-semibold text-white"
      >
        약관 모달 열기
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191F28]/50 p-5 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-xs rounded-3xl bg-white p-6 shadow-2xl">
            <h3 id="modal-title" className="text-center text-lg font-bold text-[#191F28]">
              약관 동의
            </h3>
            <p className="mt-3 text-center text-sm leading-relaxed text-[#4E5968]">
              서비스 이용약관 및 개인정보 처리방침에 동의하시면 바로 시작할 수 있어요.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="mt-6 w-full rounded-2xl bg-[#3182F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#1B64DA]"
            >
              동의
            </button>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button id="open-modal" class="primary-btn">약관 모달 열기</button>
<div id="modal-backdrop" class="backdrop" role="dialog" aria-modal="true">
  <div class="modal-card">
    <h3>약관 동의</h3>
    <p>서비스 이용약관 및 개인정보 처리방침에 동의하시면 바로 시작할 수 있어요.</p>
    <button id="agree-btn" class="agree-btn">동의</button>
  </div>
</div>

<style>
  .primary-btn, .agree-btn {
    background: #3182F6; color: #fff; border: 0; border-radius: 14px;
    padding: 13px 20px; font-size: 14px; font-weight: 700; cursor: pointer;
  }
  .agree-btn { width: 100%; margin-top: 20px; }
  .backdrop {
    position: fixed; inset: 0; background: rgba(25,31,40,0.5);
    display: none; align-items: center; justify-content: center; padding: 20px;
  }
  .backdrop.open { display: flex; }
  .modal-card {
    width: 100%; max-width: 320px; background: #fff; border-radius: 24px;
    padding: 24px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.18);
  }
  .modal-card h3 { margin: 0; font-size: 18px; color: #191F28; }
  .modal-card p { margin: 12px 0 0; font-size: 14px; color: #4E5968; line-height: 1.5; }
</style>

<script>
  const modal = document.getElementById('modal-backdrop');
  document.getElementById('open-modal').onclick = () => modal.classList.add('open');
  document.getElementById('agree-btn').onclick = () => modal.classList.remove('open');
</script>`,
  },
  {
    id: 'dialog',
    number: '04',
    titleKo: '다이얼로그',
    titleEn: 'Dialog · Alert',
    tagline: '확인 · 취소 분기',
    surfaceBadge: '중앙 알럿',
    category: '흐름 차단',
    blocking: '화면 차단 (Blocking)',
    duration: '선택 후 즉시 닫힘',
    description:
      '파괴적 액션이나 중요한 결정 앞에서 “취소 / 삭제”처럼 명확한 분기 선택을 요구하는 확인창입니다.',
    whenToUse: [
      '계정 탈퇴, 게시글 삭제, 결제 확정 등 되돌릴 수 없는 작업을 재확인할 때',
      '두 가지 명확한 선택지(확인 vs 취소) 중 하나를 결정해야 할 때',
    ],
    whenNotToUse: [
      '선택지가 3개 이상이거나 리스트를 골라야 한다면 바텀시트(Bottom Sheet)를 쓰세요',
      '단순 안내 문구만 잠깐 띄우려면 토스트로 충분합니다',
    ],
    a11yTip: '파괴적 액션은 role="alertdialog"를 사용하고, 실수 방지를 위해 기본 포커스를 안전한 “취소” 버튼에 둡니다.',
    reactCode: `import { useState } from 'react';

export function DialogExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative min-h-[320px] bg-[#F2F4F6] p-6">
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#F04452] px-5 py-3 text-sm font-semibold text-white"
      >
        삭제 확인창 열기
      </button>

      {open && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
          aria-describedby="dialog-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191F28]/45 p-5"
        >
          <div className="w-full max-w-[300px] overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="px-6 py-6 text-center">
              <h3 id="dialog-title" className="text-base font-bold text-[#191F28]">
                삭제할까요?
              </h3>
              <p id="dialog-desc" className="mt-1.5 text-sm text-[#8B95A1]">
                되돌릴 수 없어요
              </p>
            </div>
            <div className="grid grid-cols-2 border-t border-[#E5E8EB]">
              <button
                onClick={() => setOpen(false)}
                className="py-3.5 text-sm font-semibold text-[#4E5968] transition hover:bg-[#F9FAFB]"
              >
                취소
              </button>
              <button
                onClick={() => setOpen(false)}
                className="border-l border-[#E5E8EB] py-3.5 text-sm font-bold text-[#F04452] transition hover:bg-[#FFF5F6]"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button id="open-dialog" class="danger-btn">삭제 확인창 열기</button>
<div id="dialog" class="backdrop" role="alertdialog" aria-modal="true">
  <div class="dialog-box">
    <div class="dialog-body">
      <h3>삭제할까요?</h3>
      <p>되돌릴 수 없어요</p>
    </div>
    <div class="dialog-actions">
      <button id="cancel-btn" type="button">취소</button>
      <button id="confirm-btn" type="button" class="destructive">삭제</button>
    </div>
  </div>
</div>

<style>
  .danger-btn {
    background: #F04452; color: #fff; border: 0; border-radius: 12px;
    padding: 12px 18px; font-weight: 600; cursor: pointer;
  }
  .backdrop {
    position: fixed; inset: 0; background: rgba(25,31,40,0.45);
    display: none; align-items: center; justify-content: center; padding: 20px;
  }
  .backdrop.open { display: flex; }
  .dialog-box {
    width: 100%; max-width: 300px; background: #fff; border-radius: 22px; overflow: hidden;
  }
  .dialog-body { padding: 24px; text-align: center; }
  .dialog-body h3 { margin: 0; font-size: 16px; color: #191F28; }
  .dialog-body p { margin: 6px 0 0; font-size: 13px; color: #8B95A1; }
  .dialog-actions { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid #E5E8EB; }
  .dialog-actions button {
    background: #fff; border: 0; padding: 14px; font-size: 14px; font-weight: 600; cursor: pointer;
  }
  .dialog-actions .destructive { border-left: 1px solid #E5E8EB; color: #F04452; font-weight: 700; }
</style>

<script>
  const dialog = document.getElementById('dialog');
  document.getElementById('open-dialog').onclick = () => dialog.classList.add('open');
  document.getElementById('cancel-btn').onclick = () => dialog.classList.remove('open');
  document.getElementById('confirm-btn').onclick = () => dialog.classList.remove('open');
</script>`,
  },
  {
    id: 'bottom-sheet',
    number: '05',
    titleKo: '바텀시트',
    titleEn: 'Bottom Sheet',
    tagline: '아래에서 올라오는 판',
    surfaceBadge: '하단 시트',
    category: '흐름 차단',
    blocking: '화면 차단 (Blocking)',
    duration: '선택·스와이프 시 닫힘',
    description:
      '모바일 한 손 조작 영역(Thumb Zone)에 맞춰 화면 아래에서 부드럽게 올라오는 액션·옵션 패널입니다.',
    whenToUse: [
      '“공유하기 / 신고하기 / 정렬 기준 선택” 등 2개 이상의 맥락 액션을 제공할 때',
      '모바일에서 중앙 모달보다 손가락 도달이 편한 옵션 선택창이 필요할 때',
    ],
    whenNotToUse: [
      '긴 입력 폼이나 다단계 결제처럼 복잡한 작업은 전체 페이지 전환이 더 안정적입니다',
      '단순히 1~2줄 경고만 띄울 때는 중앙 다이얼로그가 시선 집중에 유리합니다',
    ],
    a11yTip: '상단 드래그 핸들과 함께 배경 클릭·ESC 키 닫기 버튼을 제공해 제스처가 어려운 사용자도 닫을 수 있게 합니다.',
    reactCode: `import { useState } from 'react';

export function BottomSheetExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="relative min-h-[320px] bg-[#F2F4F6] p-6">
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-[#3182F6] px-5 py-3 text-sm font-semibold text-white"
      >
        더보기 시트 열기
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#191F28]/45"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-t-3xl bg-white px-5 pb-7 pt-3 shadow-2xl"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#D1D6DB]" />
            <div className="space-y-1">
              <button
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-3 py-3.5 text-left text-[15px] font-semibold text-[#191F28] transition hover:bg-[#F2F4F6]"
              >
                공유하기
              </button>
              <button
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-3 py-3.5 text-left text-[15px] font-semibold text-[#F04452] transition hover:bg-[#FFF5F6]"
              >
                신고하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}`,
    htmlCode: `<button id="open-sheet" class="primary-btn">더보기 시트 열기</button>
<div id="sheet-backdrop" class="sheet-backdrop">
  <div class="sheet" role="dialog" aria-modal="true">
    <div class="handle"></div>
    <button class="sheet-item">공유하기</button>
    <button class="sheet-item danger">신고하기</button>
  </div>
</div>

<style>
  .primary-btn {
    background: #3182F6; color: #fff; border: 0; border-radius: 12px;
    padding: 12px 18px; font-weight: 600; cursor: pointer;
  }
  .sheet-backdrop {
    position: fixed; inset: 0; background: rgba(25,31,40,0.45);
    display: none; align-items: flex-end; justify-content: center;
  }
  .sheet-backdrop.open { display: flex; }
  .sheet {
    width: 100%; max-width: 440px; background: #fff;
    border-radius: 24px 24px 0 0; padding: 12px 20px 28px;
  }
  .handle { width: 40px; height: 4px; border-radius: 99px; background: #D1D6DB; margin: 0 auto 14px; }
  .sheet-item {
    width: 100%; text-align: left; background: none; border: 0;
    padding: 14px 10px; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer;
  }
  .sheet-item:hover { background: #F2F4F6; }
  .sheet-item.danger { color: #F04452; }
</style>

<script>
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  document.getElementById('open-sheet').onclick = () => sheetBackdrop.classList.add('open');
  sheetBackdrop.onclick = (e) => {
    if (e.target === sheetBackdrop || e.target.classList.contains('sheet-item')) {
      sheetBackdrop.classList.remove('open');
    }
  };
</script>`,
  },
  {
    id: 'tooltip',
    number: '06',
    titleKo: '툴팁',
    titleEn: 'Tooltip',
    tagline: '짧은 설명 말풍선',
    surfaceBadge: '앵커 말풍선',
    category: '맥락 · 인라인',
    blocking: '비차단 (Non-blocking)',
    duration: '탭·호버 시 토글',
    description:
      '아이콘이나 용어 옆의 물음표(?) 트리거를 눌렀을 때 짧은 보충 설명을 띄우는 말풍선 UI입니다.',
    whenToUse: [
      '“배송비는 주문 금액 기준 3만 원 이상 무료”처럼 1~2줄의 부가 조건을 설명할 때',
      '신규 기능의 위치나 사용법을 짧게 짚어줄 때',
    ],
    whenNotToUse: [
      '모바일에서는 호버(hover)가 없으므로 반드시 탭(Tap)으로 열고 닫히게 설계하세요',
      '반드시 읽어야 하는 핵심 오류나 긴 본문은 툴팁에 숨기지 말고 본문에 직접 노출하세요',
    ],
    a11yTip: '트리거 버튼에 aria-describedby로 툴팁 ID를 연결하고 role="tooltip"을 명시합니다.',
    reactCode: `import { useState } from 'react';

export function TooltipExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-[260px] items-center justify-center bg-[#F2F4F6] p-6">
      <div className="relative inline-flex flex-col items-center">
        {open && (
          <div
            id="shipping-tooltip"
            role="tooltip"
            className="relative mb-3 rounded-xl bg-[#1E2532] px-4 py-2.5 text-center text-xs font-medium leading-relaxed text-white shadow-lg"
          >
            배송비는 주문 금액 기준
            <br />
            3만 원 이상 무료
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1E2532]" />
          </div>
        )}
        <button
          type="button"
          aria-describedby="shipping-tooltip"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D1D6DB] bg-white text-sm font-bold text-[#4E5968] shadow-sm transition hover:border-[#3182F6] hover:text-[#3182F6]"
        >
          ?
        </button>
      </div>
    </div>
  );
}`,
    htmlCode: `<div class="tooltip-wrap">
  <div id="tip" class="tooltip show" role="tooltip">
    배송비는 주문 금액 기준<br />3만 원 이상 무료
  </div>
  <button id="tip-btn" type="button" aria-describedby="tip" class="help-btn">?</button>
</div>

<style>
  .tooltip-wrap { display: inline-flex; flex-direction: column; align-items: center; padding: 40px; }
  .tooltip {
    position: relative; background: #1E2532; color: #fff; font-size: 12px;
    line-height: 1.5; text-align: center; padding: 10px 14px; border-radius: 12px;
    margin-bottom: 12px; opacity: 0; transform: translateY(4px); pointer-events: none;
    transition: all 0.2s ease;
  }
  .tooltip.show { opacity: 1; transform: translateY(0); }
  .tooltip::after {
    content: ""; position: absolute; bottom: -5px; left: 50%; width: 10px; height: 10px;
    background: #1E2532; transform: translateX(-50%) rotate(45deg);
  }
  .help-btn {
    width: 32px; height: 32px; border-radius: 9999px; border: 1px solid #D1D6DB;
    background: #fff; color: #4E5968; font-weight: 700; cursor: pointer;
  }
</style>

<script>
  const tip = document.getElementById('tip');
  document.getElementById('tip-btn').onclick = () => tip.classList.toggle('show');
</script>`,
  },
  {
    id: 'badge',
    number: '07',
    titleKo: '뱃지',
    titleEn: 'Badge',
    tagline: '개수 표시',
    surfaceBadge: '아이콘 우상단',
    category: '상태 표시',
    blocking: '인라인 (Inline)',
    duration: '상태 해소 시까지 유지',
    description:
      '읽지 않은 알림이나 장바구니 수량 등 구체적인 개수를 아이콘 모서리에 표시하는 카운트 인디케이터입니다.',
    whenToUse: [
      '읽지 않은 메시지 3건, 장바구니 2개처럼 정확한 수치 파악이 중요할 때',
      '99개 초과 시 “99+”로 축약(Cap)해 큰 숫자에서도 레이아웃이 깨지지 않게 할 때',
    ],
    whenNotToUse: [
      '단순히 새 소식 여부만 알리면 될 때는 숫자 없는 알림 점(Dot Indicator)이 시각 피로가 적습니다',
      '0개일 때는 빈 뱃지를 띄우지 말고 완전히 숨기세요',
    ],
    a11yTip: '아이콘 버튼의 aria-label에 “알림, 읽지 않은 항목 3개”처럼 숫자를 함께 읽어주도록 구성합니다.',
    reactCode: `import { Bell } from 'lucide-react';

interface CountBadgeProps {
  count: number;
}

export function CountBadge({ count }: CountBadgeProps) {
  const display = count > 99 ? '99+' : String(count);

  return (
    <button
      aria-label={\`알림, 읽지 않음 \${count}개\`}
      className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#E5E8EB]"
    >
      <Bell className="h-6 w-6 text-[#191F28]" fill="currentColor" />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3182F6] px-1.5 text-[11px] font-bold leading-none text-white ring-2 ring-white">
          {display}
        </span>
      )}
    </button>
  );
}`,
    htmlCode: `<button class="icon-btn" aria-label="알림, 읽지 않음 120개">
  🔔
  <span class="badge">99+</span>
</button>

<style>
  .icon-btn {
    position: relative; width: 48px; height: 48px; border-radius: 14px;
    border: 1px solid #E5E8EB; background: #fff; font-size: 20px; cursor: pointer;
  }
  .badge {
    position: absolute; top: -4px; right: -4px;
    min-width: 20px; height: 20px; padding: 0 6px;
    border-radius: 9999px; background: #3182F6; color: #fff;
    font-size: 11px; font-weight: 700; display: inline-flex;
    align-items: center; justify-content: center;
    box-shadow: 0 0 0 2px #fff;
  }
</style>`,
  },
  {
    id: 'dot-indicator',
    number: '08',
    titleKo: '알림 점',
    titleEn: 'Dot Indicator',
    tagline: '새 소식 표시',
    surfaceBadge: '아이콘 우상단',
    category: '상태 표시',
    blocking: '인라인 (Inline)',
    duration: '확인 시 즉시 소멸',
    description:
      '개수를 세어 보여줄 필요 없이 “새로운 업데이트나 소식이 있음”만 간결하게 알리는 작은 점입니다.',
    whenToUse: [
      '공지사항 탭, 신규 이벤트 메뉴, 프로필 업데이트 등 확인 여부를 유도할 때',
      '수백 건의 숫자가 쌓여 사용자에게 심리적 부담(알림 피로)을 주지 않아야 할 때',
    ],
    whenNotToUse: [
      '채팅·결재 대기 건수처럼 정확한 수량 확인이 업무에 필요하다면 숫자 뱃지(Badge)를 사용하세요',
    ],
    a11yTip: '시각적인 점 외에 sr-only 텍스트로 “새 소식 있음” 상태를 스크린 리더에 전달하세요.',
    reactCode: `import { useState } from 'react';
import { Bell } from 'lucide-react';

export function DotIndicatorExample() {
  const [hasNew, setHasNew] = useState(true);

  return (
    <button
      onClick={() => setHasNew(false)}
      aria-label={hasNew ? '알림, 새 소식 있음' : '알림'}
      className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#E5E8EB] transition active:scale-95"
    >
      <Bell className="h-6 w-6 text-[#191F28]" fill="currentColor" />
      {hasNew && (
        <>
          <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-[#3182F6] ring-2 ring-white" />
          <span className="sr-only">새 소식 있음</span>
        </>
      )}
    </button>
  );
}`,
    htmlCode: `<button id="bell-btn" class="icon-btn" aria-label="알림, 새 소식 있음">
  🔔
  <span id="dot" class="dot"></span>
</button>

<style>
  .icon-btn {
    position: relative; width: 48px; height: 48px; border-radius: 14px;
    border: 1px solid #E5E8EB; background: #fff; font-size: 20px; cursor: pointer;
  }
  .dot {
    position: absolute; top: 9px; right: 9px; width: 10px; height: 10px;
    border-radius: 9999px; background: #3182F6; box-shadow: 0 0 0 2px #fff;
  }
  .dot.hidden { display: none; }
</style>

<script>
  document.getElementById('bell-btn').onclick = () => {
    document.getElementById('dot').classList.add('hidden');
  };
</script>`,
  },
  {
    id: 'banner',
    number: '09',
    titleKo: '배너',
    titleEn: 'Banner',
    tagline: '위쪽 안내 띠',
    surfaceBadge: '상단 고정 띠',
    category: '일시적 알림',
    blocking: '비차단 (Non-blocking)',
    duration: '닫기·해결 전까지 유지',
    description:
      '화면 최상단에 띠 형태로 배치되어 서비스 점검, 오프라인 상태, 중요 정책 변경을 꾸준히 알리는 영역입니다.',
    whenToUse: [
      '“점검 안내 : 03:00~05:00”처럼 사용자가 앱을 쓰는 동안 계속 인지해야 하는 공지',
      '결제 수단 만료 임박이나 오프라인 모드 전환 같은 전역 상태 안내',
    ],
    whenNotToUse: [
      '한 화면에 배너를 2개 이상 겹쳐 놓으면 콘텐츠 영역이 급격히 좁아집니다',
      '방금 누른 버튼의 즉각적 결과는 토스트(Toast)로 처리하세요',
    ],
    a11yTip: '긴급 시스템 공지는 role="region" 및 aria-label="서비스 공지"로 랜드마크를 구분해 줍니다.',
    reactCode: `import { useState } from 'react';
import { Megaphone, X } from 'lucide-react';

export function BannerExample() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="서비스 점검 안내"
      className="flex items-center justify-between gap-3 bg-[#E8F3FF] px-4 py-2.5 text-xs font-semibold text-[#1B64DA]"
    >
      <div className="flex items-center gap-2">
        <Megaphone className="h-4 w-4 shrink-0" />
        <span>점검 안내 : 03:00~05:00</span>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="배너 닫기"
        className="rounded-md p-0.5 text-[#3182F6] transition hover:bg-[#3182F6]/10"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}`,
    htmlCode: `<div id="notice-banner" class="banner" role="region" aria-label="서비스 점검 안내">
  <span>📢 점검 안내 : 03:00~05:00</span>
  <button id="close-banner" aria-label="배너 닫기">✕</button>
</div>

<style>
  .banner {
    display: flex; align-items: center; justify-content: space-between;
    background: #E8F3FF; color: #1B64DA; padding: 10px 16px;
    font-size: 13px; font-weight: 600;
  }
  .banner button {
    background: none; border: 0; color: #3182F6; font-size: 14px; cursor: pointer;
  }
</style>

<script>
  document.getElementById('close-banner').onclick = () => {
    document.getElementById('notice-banner').style.display = 'none';
  };
</script>`,
  },
  {
    id: 'inline-error',
    number: '10',
    titleKo: '인라인 오류',
    titleEn: 'Inline Error',
    tagline: '칸 아래 오류 문구',
    surfaceBadge: '입력 칸 하단',
    category: '맥락 · 인라인',
    blocking: '인라인 (Inline)',
    duration: '조건 충족 시 즉시 해소',
    description:
      '입력 필드 테두리 색상 변화와 함께 칸 바로 아래에 구체적인 수정 방법을 안내하는 검증 피드백입니다.',
    whenToUse: [
      '비밀번호 8자 미만, 이메일 형식 불일치 등 어떤 칸을 어떻게 고쳐야 하는지 바로 알려줄 때',
      '폼 제출 전후로 입력 오류 위치를 정확히 짚어주어야 할 때',
    ],
    whenNotToUse: [
      '입력 중 한 글자 칠 때마다 에러를 띄우기보다 포커스 아웃(onBlur) 또는 수정 시점 검증이 자연스럽습니다',
      '서버 장애처럼 특정 칸과 무관한 전역 에러는 배너나 다이얼로그로 알리세요',
    ],
    a11yTip: '입력 필드에 aria-invalid="true"와 aria-describedby로 오류 문구를 연결해 원인까지 함께 읽히게 합니다.',
    reactCode: `import { useState } from 'react';

export function InlineErrorExample() {
  const [password, setPassword] = useState('1234');
  const isInvalid = password.length > 0 && password.length < 8;

  return (
    <div className="w-full max-w-xs space-y-1.5">
      <label htmlFor="pw-input" className="block text-xs font-semibold text-[#4E5968]">
        비밀번호
      </label>
      <input
        id="pw-input"
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        aria-invalid={isInvalid}
        aria-describedby={isInvalid ? 'pw-error' : undefined}
        className={\`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition \${
          isInvalid
            ? 'border-[#F04452] bg-[#FFF8F8] text-[#191F28] focus:ring-2 focus:ring-[#F04452]/20'
            : 'border-[#E5E8EB] bg-white focus:border-[#3182F6] focus:ring-2 focus:ring-[#3182F6]/20'
        }\`}
      />
      {isInvalid && (
        <p id="pw-error" className="text-xs font-medium text-[#F04452]">
          8자 이상 입력해 주세요
        </p>
      )}
    </div>
  );
}`,
    htmlCode: `<div class="field">
  <label for="pw">비밀번호</label>
  <input id="pw" type="text" value="1234" aria-invalid="true" aria-describedby="pw-err" />
  <p id="pw-err" class="error-msg">8자 이상 입력해 주세요</p>
</div>

<style>
  .field { max-width: 280px; font-family: sans-serif; }
  .field label { display: block; font-size: 12px; font-weight: 600; color: #4E5968; margin-bottom: 6px; }
  .field input {
    width: 100%; box-sizing: border-box; padding: 10px 14px; border-radius: 12px;
    border: 1.5px solid #F04452; font-size: 14px; outline: none;
  }
  .field input.valid { border-color: #3182F6; }
  .error-msg { margin: 6px 0 0; font-size: 12px; color: #F04452; font-weight: 500; }
</style>

<script>
  const input = document.getElementById('pw');
  const err = document.getElementById('pw-err');
  input.addEventListener('input', () => {
    const ok = input.value.length >= 8;
    input.classList.toggle('valid', ok);
    input.setAttribute('aria-invalid', String(!ok));
    err.style.display = ok ? 'none' : 'block';
  });
</script>`,
  },
  {
    id: 'progress-bar',
    number: '11',
    titleKo: '프로그레스 바',
    titleEn: 'Progress Bar',
    tagline: '진행 정도',
    surfaceBadge: '진행률 트랙',
    category: '로딩 · 진행',
    blocking: '인라인 (Inline)',
    duration: '100% 완료 시 전환',
    description:
      '파일 업로드, 데이터 동기화, 온보딩 단계 등 전체 작업 중 현재 얼마나 진행되었는지 비율과 수치로 보여줍니다.',
    whenToUse: [
      '“업로드 중 65% · 3개 중 2개”처럼 예측 가능한 진행률(Determinate)을 전달할 때',
      '2~3초 이상 걸리는 작업에서 사용자의 이탈을 줄이고 대기 시간을 예측하게 할 때',
    ],
    whenNotToUse: [
      '진행률을 계산할 수 없는 일반 API 목록 로딩에는 스켈레톤(Skeleton)을 사용하세요',
    ],
    a11yTip: 'role="progressbar"와 aria-valuenow, aria-valuemin="0", aria-valuemax="100"을 함께 제공합니다.',
    reactCode: `export function ProgressBarExample({ percent = 65 }: { percent?: number }) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#E5E8EB]">
      <div className="mb-2.5 flex items-center justify-between text-sm">
        <span className="font-semibold text-[#191F28]">업로드 중</span>
        <span className="font-bold text-[#3182F6]">{clamped}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E8EB]"
      >
        <div
          className="h-full rounded-full bg-[#3182F6] transition-all duration-300 ease-out"
          style={{ width: \`\${clamped}%\` }}
        />
      </div>
      <p className="mt-2.5 text-center text-xs font-medium text-[#8B95A1]">3개 중 2개</p>
    </div>
  );
}`,
    htmlCode: `<div class="progress-card">
  <div class="progress-head">
    <span>업로드 중</span>
    <strong id="pct-text">65%</strong>
  </div>
  <div class="track" role="progressbar" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">
    <div id="fill" class="fill" style="width: 65%"></div>
  </div>
  <p class="sub">3개 중 2개</p>
</div>

<style>
  .progress-card {
    max-width: 300px; background: #fff; padding: 18px; border-radius: 16px;
    border: 1px solid #E5E8EB;
  }
  .progress-head { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 10px; }
  .progress-head strong { color: #3182F6; }
  .track { height: 10px; background: #E5E8EB; border-radius: 9999px; overflow: hidden; }
  .fill { height: 100%; background: #3182F6; border-radius: 9999px; transition: width 0.3s ease; }
  .sub { margin: 10px 0 0; text-align: center; font-size: 12px; color: #8B95A1; }
</style>`,
  },
  {
    id: 'skeleton',
    number: '12',
    titleKo: '스켈레톤',
    titleEn: 'Skeleton',
    tagline: '로딩 중 뼈대',
    surfaceBadge: '콘텐츠 뼈대',
    category: '로딩 · 진행',
    blocking: '인라인 (Inline)',
    duration: '데이터 도착 시 교체',
    description:
      '데이터가 로드되기 전에 실제 카드·리스트의 윤곽선 뼈대를 먼저 그려 체감 대기 시간을 줄여주는 로딩 패턴입니다.',
    whenToUse: [
      '피드, 상품 리스트, 프로필 등 최종 화면의 레이아웃 구조가 예측 가능할 때',
      '화면 깜빡임(CLS, Layout Shift) 없이 자연스럽게 실제 데이터로 전환하고 싶을 때',
    ],
    whenNotToUse: [
      '0.3초 미만으로 끝나는 초고속 응답에 스켈레톤을 띄우면 오히려 화면이 번쩍여 보입니다',
      '파일 업로드처럼 정확한 퍼센트를 알 수 있다면 프로그레스 바가 더 적합합니다',
    ],
    a11yTip: '컨테이너에 aria-busy="true"를 설정하고 장식용 뼈대 블록에는 aria-hidden="true"를 부여합니다.',
    reactCode: `export function SkeletonExample() {
  return (
    <div aria-busy="true" aria-label="콘텐츠 불러오는 중" className="w-full max-w-xs space-y-4 rounded-2xl bg-white p-5">
      {[1, 2, 3].map((item) => (
        <div key={item} aria-hidden="true" className="flex items-center gap-3.5">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-[#ECEFF3]" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-4/5 animate-pulse rounded-md bg-[#ECEFF3]" />
            <div className="h-3 w-3/5 animate-pulse rounded-md bg-[#F2F4F6]" />
          </div>
        </div>
      ))}
    </div>
  );
}`,
    htmlCode: `<div class="skeleton-list" aria-busy="true" aria-label="콘텐츠 불러오는 중">
  <div class="skeleton-row" aria-hidden="true">
    <div class="thumb shimmer"></div>
    <div class="lines">
      <div class="line lg shimmer"></div>
      <div class="line sm shimmer"></div>
    </div>
  </div>
  <div class="skeleton-row" aria-hidden="true">
    <div class="thumb shimmer"></div>
    <div class="lines">
      <div class="line lg shimmer"></div>
      <div class="line sm shimmer"></div>
    </div>
  </div>
</div>

<style>
  .skeleton-list { max-width: 320px; display: grid; gap: 16px; background: #fff; padding: 18px; border-radius: 16px; }
  .skeleton-row { display: flex; align-items: center; gap: 12px; }
  .thumb { width: 46px; height: 46px; border-radius: 10px; flex-shrink: 0; }
  .lines { flex: 1; display: grid; gap: 8px; }
  .line { height: 12px; border-radius: 6px; }
  .line.lg { width: 85%; }
  .line.sm { width: 60%; }
  .shimmer {
    background: linear-gradient(90deg, #ECEFF3 25%, #F7F8FA 50%, #ECEFF3 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
</style>`,
  },
];
