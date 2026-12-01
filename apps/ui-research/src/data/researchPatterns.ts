export type ResearchPatternId =
  | 'user-interview'
  | 'usability-test'
  | 'ab-test'
  | 'card-sorting'
  | 'tree-test'
  | 'survey'
  | 'diary-study'
  | 'heatmap'
  | 'funnel-analysis';

export interface ResearchPattern {
  id: ResearchPatternId;
  number: string;
  title: string;
  englishTitle: string;
  category: '정성 리서치' | '정량 리서치' | '사용성 검증' | '실험 · 통계' | '정보 구조(IA)' | '행동 · 퍼널';
  tagline: string;
  whenToUse: string[];
  uxGuidelines: string[];
  keyMetrics: string[];
  recommendedFrame: 'mobile' | 'web';
  reactCode: string;
  htmlCode: string;
}

export const RESEARCH_PATTERNS: ResearchPattern[] = [
  {
    id: 'user-interview',
    number: '01',
    title: '사용자 인터뷰',
    englishTitle: 'User interview',
    category: '정성 리서치',
    tagline: '장바구니 이탈 등 핵심 순간에 맥락 기반 질문을 던져 진짜 이유를 수집합니다.',
    whenToUse: [
      '퍼널 이탈 원인을 숫자만으로 해석하기 어려울 때 (예: 장바구니 이탈)',
      '신규 기능 출시 전 사용자의 실제 멘탈 모델과 불편을 파악할 때',
      '정량 설문에 앞서 탐색적 가설과 질문 문항을 도출할 때',
    ],
    uxGuidelines: [
      '예/아니오로 끝나는 닫힌 질문 대신 "방금 어떤 점이 망설여지셨나요?"처럼 열린 질문을 사용하세요.',
      '결제 직전 등 이탈 의도가 감지되는 찰나(Exit Intent)에 1~2문항만 가볍게 노출해 피로도를 줄이세요.',
      '응답 완료 시 즉시 감사 피드백과 다음 행동(쿠폰/닫기)을 명확히 제시하세요.',
    ],
    keyMetrics: ['응답 완료율', '핵심 불편 키워드 빈도', '이탈 구간별 맥락 태그'],
    recommendedFrame: 'mobile',
    reactCode: `import React, { useState } from 'react';

interface Message {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_REPLIES = [
  '배송비가 생각보다 비싸요',
  '결제 수단이 불편해요',
  '다른 상품과 비교 중이에요',
];

export function InAppInterviewWidget() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'bot', text: '장바구니에 담고 왜 안 샀어요?' },
  ]);
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sendReply = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || submitted) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: trimmed },
      {
        id: Date.now() + 1,
        sender: 'bot',
        text: '소중한 의견 감사해요! 더 편한 결제 경험을 위해 바로 반영할게요.',
      },
    ]);
    setInput('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-sm mx-auto rounded-3xl bg-white border border-[#E5E8EB] shadow-lg p-5 font-sans">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
          15초 미니 인터뷰
        </span>
        <span className="text-xs text-[#8B95A1]">익명 수집</span>
      </div>

      <div className="space-y-2.5 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={\`flex \${msg.sender === 'user' ? 'justify-end' : 'justify-start'}\`}
          >
            <div
              className={\`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed \${
                msg.sender === 'user'
                  ? 'bg-[#3182F6] text-white rounded-br-sm'
                  : 'bg-[#F2F4F6] text-[#191F28] rounded-bl-sm font-medium'
              }\`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {!submitted && (
        <>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendReply(chip)}
                className="text-xs px-3 py-1.5 rounded-full border border-[#E5E8EB] text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendReply(input);
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="직접 이유를 알려주세요"
              className="flex-1 text-sm px-3.5 py-2 rounded-xl bg-[#F2F4F6] text-[#191F28] placeholder-[#8B95A1] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#3182F6] text-white text-sm font-semibold hover:bg-[#1B64DA] transition-colors"
            >
              전송
            </button>
          </form>
        </>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .interview-card { max-width: 360px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; box-shadow: 0 10px 30px rgba(0,27,55,0.08); font-family: -apple-system, sans-serif; }
    .badge { display: inline-block; font-size: 12px; font-weight: 600; color: #3182F6; background: #E8F3FF; padding: 4px 10px; border-radius: 999px; margin-bottom: 14px; }
    .messages { display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px; }
    .bubble { max-width: 82%; padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.45; }
    .bot { background: #F2F4F6; color: #191F28; align-self: flex-start; border-bottom-left-radius: 4px; font-weight: 500; }
    .user { background: #3182F6; color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .chip { font-size: 12px; padding: 6px 12px; border-radius: 999px; border: 1px solid #E5E8EB; background: #fff; color: #4E5968; cursor: pointer; }
    .chip:hover { border-color: #3182F6; color: #3182F6; }
    .form-row { display: flex; gap: 8px; }
    .input { flex: 1; padding: 10px 12px; border-radius: 12px; border: none; background: #F2F4F6; font-size: 14px; outline: none; }
    .btn { padding: 10px 16px; border-radius: 12px; border: none; background: #3182F6; color: #fff; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="interview-card">
    <span class="badge">15초 미니 인터뷰</span>
    <div id="messages" class="messages">
      <div class="bubble bot">장바구니에 담고 왜 안 샀어요?</div>
    </div>
    <div id="controls">
      <div class="chips">
        <button class="chip" onclick="sendReply('배송비가 비싸요')">배송비가 비싸요</button>
        <button class="chip" onclick="sendReply('결제가 복잡해요')">결제가 복잡해요</button>
      </div>
      <div class="form-row">
        <input id="replyInput" class="input" placeholder="직접 이유를 적어주세요" />
        <button class="btn" onclick="sendReply(document.getElementById('replyInput').value)">전송</button>
      </div>
    </div>
  </div>
  <script>
    function sendReply(text) {
      const value = text.trim();
      if (!value) return;
      const box = document.getElementById('messages');
      box.innerHTML += '<div class="bubble user">' + value + '</div>';
      box.innerHTML += '<div class="bubble bot">소중한 의견 감사해요! 개선에 바로 반영할게요.</div>';
      document.getElementById('controls').style.display = 'none';
    }
  </script>
</body>
</html>`,
  },
  {
    id: 'usability-test',
    number: '02',
    title: '사용성 테스트',
    englishTitle: 'Usability test',
    category: '사용성 검증',
    tagline: '사용자에게 실제 과업(Task)을 주고 완료 시간, 헤맨 지점(오클릭), 성공 여부를 측정합니다.',
    whenToUse: [
      '핵심 결제·가입 플로우에서 사용자가 어디서 멈추는지(Time-on-Task) 확인하고 싶을 때',
      'UI 개편 후 버튼 위치나 레이블이 직관적인지 배포 전 검증할 때',
      '프로토타입 단계에서 비정상 동선(미스클릭)을 조기에 발견하고 싶을 때',
    ],
    uxGuidelines: [
      '유도성 단어("파란 결제 버튼을 누르세요")를 빼고 "상품 주문을 완료해 보세요"처럼 목표만 제시하세요.',
      '과업 수행 중 타이머와 오클릭 횟수는 백그라운드에서 조용히 기록해 긴장감을 낮추세요.',
      '실패하거나 오래 머문 영역에는 사후 인터뷰 질문을 연결해 인지 부하 원인을 파악하세요.',
    ],
    keyMetrics: ['과업 완료율(Success Rate)', '평균 완료 시간(Time on Task)', '오클릭률(Misclick Rate)'],
    recommendedFrame: 'mobile',
    reactCode: `import React, { useEffect, useState } from 'react';

export function UsabilityTaskTracker() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [misclicks, setMisclicks] = useState(0);

  useEffect(() => {
    if (!started || completed) return;
    const timer = setInterval(() => setElapsedMs((t) => t + 100), 100);
    return () => clearInterval(timer);
  }, [started, completed]);

  const handleWrongArea = () => {
    if (started && !completed) setMisclicks((m) => m + 1);
  };

  const handleSuccess = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!started) setStarted(true);
    setCompleted(true);
  };

  return (
    <div
      onClick={handleWrongArea}
      className="max-w-sm mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4 select-none"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
          미션: 결제 완료하기
        </span>
        <span className="text-xs font-mono font-semibold text-[#4E5968]">
          {(elapsedMs / 1000).toFixed(1)}초 · 오클릭 {misclicks}회
        </span>
      </div>

      {!started ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setStarted(true);
          }}
          className="w-full py-3 rounded-2xl bg-[#3182F6] text-white font-semibold text-sm hover:bg-[#1B64DA]"
        >
          테스트 시작하기
        </button>
      ) : (
        <div className="space-y-3 rounded-2xl bg-[#F9FAFB] p-4 border border-[#E5E8EB]">
          <div className="p-3 rounded-xl bg-white border border-[#E5E8EB] text-xs text-[#4E5968]">
            쿠폰 할인 적용 영역 (오클릭 테스트)
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-sm font-bold text-[#191F28]">총 29,000원</span>
            <button
              type="button"
              onClick={handleSuccess}
              className="px-5 py-2.5 rounded-xl bg-[#3182F6] text-white text-sm font-semibold hover:bg-[#1B64DA]"
            >
              결제
            </button>
          </div>
        </div>
      )}

      {completed && (
        <div className="rounded-2xl bg-[#E8F3FF] p-3.5 text-xs text-[#1B64DA] font-medium">
          과업 완료! 소요 시간 {(elapsedMs / 1000).toFixed(1)}초, 오클릭 {misclicks}회가 기록되었습니다.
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
    .task-box { max-width: 360px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-size: 12px; }
    .badge { color: #3182F6; background: #E8F3FF; padding: 4px 10px; border-radius: 999px; font-weight: 600; }
    .stage { background: #F9FAFB; border: 1px solid #E5E8EB; border-radius: 16px; padding: 16px; }
    .decoy { background: #fff; border: 1px solid #E5E8EB; padding: 10px; border-radius: 10px; font-size: 12px; color: #4E5968; margin-bottom: 12px; }
    .pay-btn { background: #3182F6; color: #fff; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 600; cursor: pointer; }
    .result { margin-top: 12px; background: #E8F3FF; color: #1B64DA; padding: 10px; border-radius: 12px; font-size: 12px; display: none; }
  </style>
</head>
<body>
  <div id="area" class="task-box">
    <div class="top">
      <span class="badge">미션: 결제 완료하기</span>
      <span id="stat">0.0초 · 오클릭 0회</span>
    </div>
    <div class="stage">
      <div class="decoy">쿠폰 적용하기 (오답 영역)</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>총 29,000원</strong>
        <button id="payBtn" class="pay-btn">결제</button>
      </div>
    </div>
    <div id="result" class="result"></div>
  </div>
  <script>
    let ms = 0, misclicks = 0, done = false;
    const timer = setInterval(() => {
      if (done) return;
      ms += 100;
      document.getElementById('stat').textContent = (ms / 1000).toFixed(1) + '초 · 오클릭 ' + misclicks + '회';
    }, 100);
    document.getElementById('area').addEventListener('click', () => { if (!done) misclicks++; });
    document.getElementById('payBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      done = true;
      clearInterval(timer);
      const res = document.getElementById('result');
      res.style.display = 'block';
      res.textContent = '완료! ' + (ms / 1000).toFixed(1) + '초 / 오클릭 ' + misclicks + '회';
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'ab-test',
    number: '03',
    title: 'A/B 테스트',
    englishTitle: 'A/B test',
    category: '실험 · 통계',
    tagline: '사용자를 무작위로 A(대조군)와 B(실험군)에 배정해 CTA·카피·레이아웃의 전환율 차이를 검증합니다.',
    whenToUse: [
      '버튼 문구, 가격 표기, CTA 색상 등 두 가지 시안의 실제 전환 성과를 비교할 때',
      '팀 내 디자인 의사결정이 주관적 논쟁에 빠졌을 때 데이터로 결론짓고 싶을 때',
      '전면 배포 전 트래픽 일부에만 신규 UI를 노출해 리스크를 통제할 때',
    ],
    uxGuidelines: [
      '한 번의 실험에서는 핵심 변수 하나만 변경해 인과관계를 명확히 유지하세요.',
      '동일 사용자는 재방문 시에도 항상 같은 그룹(A 또는 B)을 보도록 localStorage/쿠키에 버킷을 고정하세요.',
      '표본 수가 충분한지(통계적 유의성) 확인한 뒤 승리 안을 채택하세요.',
    ],
    keyMetrics: ['그룹별 전환율(CVR)', '상대 상승폭(Uplift %)', '신뢰수준(p-value)'],
    recommendedFrame: 'web',
    reactCode: `import React, { useMemo, useState } from 'react';

type Variant = 'A' | 'B';

export function AbTestExperiment() {
  const [variant, setVariant] = useState<Variant>(() =>
    Math.random() < 0.5 ? 'A' : 'B'
  );
  const [stats, setStats] = useState({
    A: { views: 1200, clicks: 30 },
    B: { views: 1200, clicks: 34 },
  });

  const rateA = ((stats.A.clicks / stats.A.views) * 100).toFixed(2);
  const rateB = ((stats.B.clicks / stats.B.views) * 100).toFixed(2);

  const triggerConversion = () => {
    setStats((prev) => ({
      ...prev,
      [variant]: {
        views: prev[variant].views + 1,
        clicks: prev[variant].clicks + 1,
      },
    }));
  };

  const winner = useMemo(
    () => (Number(rateB) >= Number(rateA) ? 'B안 우세' : 'A안 우세'),
    [rateA, rateB]
  );

  return (
    <div className="max-w-md mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-6 shadow-lg space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
          배정 그룹: {variant}안 · {winner}
        </span>
        <button
          type="button"
          onClick={() => setVariant((v) => (v === 'A' ? 'B' : 'A'))}
          className="text-xs text-[#4E5968] underline"
        >
          버킷 전환
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 items-end h-32 px-4 pt-4 bg-[#F9FAFB] rounded-2xl">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-bold text-[#4E5968]">{rateA}%</span>
          <div
            className="w-14 rounded-t-xl bg-[#B0B8C1] transition-all duration-300"
            style={{ height: \`\${Math.min(80, Number(rateA) * 18)}px\` }}
          />
          <span className="text-xs font-semibold text-[#191F28] pb-2">A (기존)</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-bold text-[#3182F6]">{rateB}%</span>
          <div
            className="w-14 rounded-t-xl bg-[#3182F6] transition-all duration-300"
            style={{ height: \`\${Math.min(80, Number(rateB) * 18)}px\` }}
          />
          <span className="text-xs font-semibold text-[#3182F6] pb-2">B (실험)</span>
        </div>
      </div>

      <button
        type="button"
        onClick={triggerConversion}
        className={\`w-full py-3 rounded-2xl font-semibold text-sm transition-colors \${
          variant === 'B'
            ? 'bg-[#3182F6] text-white hover:bg-[#1B64DA]'
            : 'bg-[#191F28] text-white hover:bg-[#333D4B]'
        }\`}
      >
        {variant === 'A' ? '지금 구매하기' : '무료 배송으로 바로 시작하기'}
      </button>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .ab-card { max-width: 380px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .bars { display: flex; justify-content: space-around; align-items: flex-end; height: 110px; background: #F9FAFB; border-radius: 16px; padding: 16px; margin: 16px 0; }
    .bar-col { text-align: center; }
    .bar-a { width: 48px; background: #B0B8C1; border-radius: 10px 10px 0 0; transition: height .3s; margin: 6px auto 0; }
    .bar-b { width: 48px; background: #3182F6; border-radius: 10px 10px 0 0; transition: height .3s; margin: 6px auto 0; }
    .cta { width: 100%; padding: 12px; border-radius: 14px; border: none; color: #fff; font-weight: 600; cursor: pointer; background: #3182F6; }
  </style>
</head>
<body>
  <div class="ab-card">
    <div style="display:flex;justify-content:space-between;font-size:12px;">
      <strong id="bucketLabel" style="color:#3182F6;"></strong>
      <a href="#" onclick="toggleBucket(event)">그룹 전환</a>
    </div>
    <div class="bars">
      <div class="bar-col"><small id="rateA">2.5%</small><div id="barA" class="bar-a" style="height:45px"></div><div>A</div></div>
      <div class="bar-col"><small id="rateB" style="color:#3182F6;">2.8%</small><div id="barB" class="bar-b" style="height:52px"></div><div>B</div></div>
    </div>
    <button id="ctaBtn" class="cta" onclick="convert()"></button>
  </div>
  <script>
    let bucket = localStorage.getItem('ab_bucket') || (Math.random() < 0.5 ? 'A' : 'B');
    localStorage.setItem('ab_bucket', bucket);
    const data = { A: { v: 1000, c: 25 }, B: { v: 1000, c: 28 } };
    function render() {
      const rA = ((data.A.c / data.A.v) * 100).toFixed(1);
      const rB = ((data.B.c / data.B.v) * 100).toFixed(1);
      document.getElementById('rateA').textContent = rA + '%';
      document.getElementById('rateB').textContent = rB + '%';
      document.getElementById('barA').style.height = Math.min(72, rA * 15) + 'px';
      document.getElementById('barB').style.height = Math.min(72, rB * 15) + 'px';
      document.getElementById('bucketLabel').textContent = '배정 그룹: ' + bucket + '안';
      document.getElementById('ctaBtn').textContent = bucket === 'A' ? '지금 구매하기' : '무료 배송으로 시작하기';
    }
    function convert() { data[bucket].v++; data[bucket].c++; render(); }
    function toggleBucket(e) { e.preventDefault(); bucket = bucket === 'A' ? 'B' : 'A'; render(); }
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'card-sorting',
    number: '04',
    title: '카드 소팅',
    englishTitle: 'Card sorting',
    category: '정보 구조(IA)',
    tagline: '사용자가 콘텐츠 항목들을 직접 그룹화하게 하여 자연스러운 메뉴 카테고리를 설계합니다.',
    whenToUse: [
      '서비스 초기 메뉴 구조(IA)와 네비게이션 카테고리를 처음 설계할 때',
      '기존 메뉴가 복잡해 사용자가 원하는 기능을 못 찾을 때',
      '개방형(그룹 직접 생성) vs 폐쇄형(지정 그룹 분류) 멘탈 모델을 검증할 때',
    ],
    uxGuidelines: [
      '드래그 앤 드롭뿐만 아니라 키보드/모바일 탭 이동(클릭 후 그룹 지정)도 함께 제공해 접근성을 확보하세요.',
      '카드는 15~30개 내외로 제한하고, 이름에 정답 힌트가 될 카테고리 단어를 포함하지 마세요.',
      '분류 결과는 항목 간 동시 출현 빈도(유사도 행렬)로 분석하면 합의도가 명확해집니다.',
    ],
    keyMetrics: ['카테고리 일치율', '미분류 카드 비율', '항목 간 동시 그룹화 빈도'],
    recommendedFrame: 'web',
    reactCode: `import React, { useState } from 'react';

type GroupId = 'pool' | 'apparel' | 'kitchen';

interface CardItem {
  id: string;
  label: string;
  group: GroupId;
}

const INITIAL_CARDS: CardItem[] = [
  { id: '1', label: '티셔츠', group: 'pool' },
  { id: '2', label: '머그컵', group: 'pool' },
  { id: '3', label: '도마', group: 'pool' },
  { id: '4', label: '니트', group: 'pool' },
  { id: '5', label: '청바지', group: 'pool' },
  { id: '6', label: '프라이팬', group: 'pool' },
];

export function CardSortingBoard() {
  const [cards, setCards] = useState<CardItem[]>(INITIAL_CARDS);
  const [dragId, setDragId] = useState<string | null>(null);

  const moveCard = (cardId: string, targetGroup: GroupId) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, group: targetGroup } : c))
    );
  };

  const groups: { id: GroupId; title: string }[] = [
    { id: 'apparel', title: '의류' },
    { id: 'kitchen', title: '주방' },
  ];

  return (
    <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4">
      <div className="flex flex-wrap gap-2 p-3 rounded-2xl bg-[#F2F4F6] min-h-[56px]">
        {cards
          .filter((c) => c.group === 'pool')
          .map((card) => (
            <button
              key={card.id}
              draggable
              onDragStart={() => setDragId(card.id)}
              onClick={() => moveCard(card.id, 'apparel')}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#E5E8EB] text-xs font-semibold text-[#191F28] shadow-sm cursor-grab"
            >
              {card.label}
            </button>
          ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {groups.map((g) => (
          <div
            key={g.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => dragId && moveCard(dragId, g.id)}
            className="min-h-[140px] rounded-2xl border-2 border-dashed border-[#D1D6DB] p-3 bg-[#F9FAFB]"
          >
            <div className="text-xs font-bold text-[#4E5968] mb-2">{g.title}</div>
            <div className="flex flex-wrap gap-1.5">
              {cards
                .filter((c) => c.group === g.id)
                .map((card) => (
                  <button
                    key={card.id}
                    onClick={() => moveCard(card.id, 'pool')}
                    className="px-2.5 py-1 rounded-lg bg-[#E8F3FF] text-[#3182F6] text-xs font-semibold"
                  >
                    {card.label} ×
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .board { max-width: 460px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .pool { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: #F2F4F6; border-radius: 16px; min-height: 44px; margin-bottom: 14px; }
    .card { padding: 6px 12px; border-radius: 10px; background: #fff; border: 1px solid #E5E8EB; font-size: 13px; font-weight: 600; cursor: grab; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .zone { min-height: 120px; border: 2px dashed #D1D6DB; border-radius: 16px; padding: 12px; background: #F9FAFB; }
    .zone h4 { margin: 0 0 8px; font-size: 13px; color: #4E5968; }
  </style>
</head>
<body>
  <div class="board">
    <div id="pool" class="pool" ondragover="event.preventDefault()" ondrop="dropTo('pool')">
      <div id="c1" class="card" draggable="true" ondragstart="dragStart(event)">티셔츠</div>
      <div id="c2" class="card" draggable="true" ondragstart="dragStart(event)">머그컵</div>
      <div id="c3" class="card" draggable="true" ondragstart="dragStart(event)">도마</div>
      <div id="c4" class="card" draggable="true" ondragstart="dragStart(event)">청바지</div>
    </div>
    <div class="cols">
      <div id="apparel" class="zone" ondragover="event.preventDefault()" ondrop="dropTo('apparel')"><h4>의류</h4></div>
      <div id="kitchen" class="zone" ondragover="event.preventDefault()" ondrop="dropTo('kitchen')"><h4>주방</h4></div>
    </div>
  </div>
  <script>
    let draggedId = null;
    function dragStart(e) { draggedId = e.target.id; }
    function dropTo(zoneId) {
      if (!draggedId) return;
      document.getElementById(zoneId).appendChild(document.getElementById(draggedId));
      draggedId = null;
    }
  </script>
</body>
</html>`,
  },
  {
    id: 'tree-test',
    number: '05',
    title: '트리 테스트',
    englishTitle: 'Tree testing',
    category: '정보 구조(IA)',
    tagline: '시각적 디자인을 배제한 순수 텍스트 메뉴 계층만으로 사용자가 목표 항목을 찾는지 검증합니다.',
    whenToUse: [
      '카드 소팅으로 설계한 정보 구조(IA)가 실제로 탐색 가능한지 검증할 때',
      '디자인 시안 작업 전 메뉴 레이블의 모호함을 사전에 제거하고 싶을 때',
      '사용자가 첫 번째 클릭에서 올바른 상위 메뉴를 고르는지(Directness) 측정할 때',
    ],
    uxGuidelines: [
      '아이콘이나 색상 힌트를 제거한 텍스트 트리를 사용해 순수 레이블 명확성만 평가하세요.',
      '사용자가 뒤로 가기를 눌러 다른 경로를 탐색한 경우(간접 성공)와 직행 성공을 구분해 기록하세요.',
      '한 세션에 5~8개 내외의 과업을 배치해 학습 효과를 최소화하세요.',
    ],
    keyMetrics: ['직행 성공률(Direct Success)', '최초 클릭 정확도', '경로 이탈/되돌아가기 횟수'],
    recommendedFrame: 'mobile',
    reactCode: `import React, { useState } from 'react';

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

const MENU_TREE: TreeNode = {
  id: 'home',
  label: '홈',
  children: [
    {
      id: 'fashion',
      label: '패션',
      children: [
        { id: 'tops', label: '상의' },
        { id: 'shoes', label: '신발' },
      ],
    },
    {
      id: 'living',
      label: '리빙',
      children: [
        { id: 'kitchen', label: '주방' },
        { id: 'bedding', label: '침구' },
      ],
    },
  ],
};

export function TreeTestingWidget() {
  const [path, setPath] = useState<TreeNode[]>([MENU_TREE]);
  const [result, setResult] = useState<'idle' | 'success' | 'wrong'>('idle');
  const current = path[path.length - 1];
  const targetId = 'kitchen';

  const selectNode = (node: TreeNode) => {
    setPath((prev) => [...prev, node]);
    if (!node.children) {
      setResult(node.id === targetId ? 'success' : 'wrong');
    }
  };

  const reset = () => {
    setPath([MENU_TREE]);
    setResult('idle');
  };

  return (
    <div className="max-w-sm mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4">
      <div className="rounded-2xl bg-[#E8F3FF] p-3.5 text-xs text-[#1B64DA] font-semibold">
        과업: &ldquo;프라이팬&rdquo;을 구매할 카테고리를 찾아보세요
      </div>

      <div className="text-xs text-[#8B95A1] flex items-center gap-1 flex-wrap">
        {path.map((n, i) => (
          <span key={n.id}>
            {i > 0 && ' > '}
            <span className={i === path.length - 1 ? 'text-[#191F28] font-semibold' : ''}>
              {n.label}
            </span>
          </span>
        ))}
      </div>

      <div className="space-y-2">
        {current.children?.map((child) => (
          <button
            key={child.id}
            type="button"
            onClick={() => selectNode(child)}
            className="w-full text-left px-4 py-3 rounded-xl bg-[#F9FAFB] hover:bg-[#E8F3FF] border border-[#E5E8EB] text-sm font-medium text-[#191F28] transition-colors"
          >
            {child.label}
          </button>
        ))}
      </div>

      {result !== 'idle' && (
        <div className="flex items-center justify-between pt-2">
          <span
            className={\`text-xs font-bold \${
              result === 'success' ? 'text-[#3182F6]' : 'text-rose-500'
            }\`}
          >
            {result === 'success' ? '정확히 찾았습니다!' : '다른 카테고리입니다.'}
          </span>
          <button type="button" onClick={reset} className="text-xs text-[#4E5968] underline">
            다시 풀기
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
    .tree-card { max-width: 360px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .task { background: #E8F3FF; color: #1B64DA; padding: 12px; border-radius: 14px; font-size: 13px; font-weight: 600; margin-bottom: 12px; }
    .crumb { font-size: 12px; color: #8B95A1; margin-bottom: 12px; }
    .node-btn { display: block; width: 100%; text-align: left; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px; border: 1px solid #E5E8EB; background: #F9FAFB; font-size: 14px; cursor: pointer; }
    .node-btn:hover { background: #E8F3FF; border-color: #3182F6; }
  </style>
</head>
<body>
  <div class="tree-card">
    <div class="task">과업: "프라이팬" 카테고리 찾기</div>
    <div id="crumb" class="crumb">홈</div>
    <div id="list"></div>
  </div>
  <script>
    const tree = {
      label: '홈',
      children: [
        { label: '패션', children: [{ label: '상의' }, { label: '신발' }] },
        { label: '리빙', children: [{ label: '주방', target: true }, { label: '침구' }] }
      ]
    };
    let path = [tree];
    function render() {
      const cur = path[path.length - 1];
      document.getElementById('crumb').textContent = path.map(p => p.label).join(' > ');
      const list = document.getElementById('list');
      list.innerHTML = '';
      if (!cur.children) {
        list.innerHTML = '<p style="font-size:13px;font-weight:700;color:' + (cur.target ? '#3182F6' : '#E11D48') + '">' + (cur.target ? '정확한 경로입니다!' : '목표와 다른 경로입니다.') + '</p><button class="node-btn" onclick="resetTree()">처음으로</button>';
        return;
      }
      cur.children.forEach((c) => {
        const btn = document.createElement('button');
        btn.className = 'node-btn';
        btn.textContent = c.label;
        btn.onclick = () => { path.push(c); render(); };
        list.appendChild(btn);
      });
    }
    function resetTree() { path = [tree]; render(); }
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'survey',
    number: '06',
    title: '설문',
    englishTitle: 'Survey',
    category: '정량 리서치',
    tagline: '배송 완료·기능 사용 직후 인앱 마이크로 설문으로 만족도 분포와 정량 점수를 빠르게 수집합니다.',
    whenToUse: [
      'NPS, CSAT, 배송 만족도 등 대규모 정량 지표 추이를 지속적으로 모니터링할 때',
      '정성 인터뷰에서 발견한 가설이 전체 사용자에게도 일반화되는지 확인할 때',
      '특정 기능 사용 직후 1~2문항 마이크로 서베이로 맥락적 피드백을 모을 때',
    ],
    uxGuidelines: [
      '페이지 이탈을 막기 위해 별도 링크 이동 대신 화면 하단 바텀시트나 카드 형태로 인라인 노출하세요.',
      '선택 직후 실시간 집계 비율 또는 짧은 감사 메시지를 보여 참여 효능감을 높이세요.',
      '동일 사용자에게 30일 이내 중복 노출되지 않도록 빈도 제어(Frequency Capping)를 적용하세요.',
    ],
    keyMetrics: ['CSAT / NPS 점수', '응답 참여율', '선택지별 분포(%)'],
    recommendedFrame: 'mobile',
    reactCode: `import React, { useState } from 'react';

interface OptionStat {
  id: string;
  label: string;
  count: number;
}

export function MicroSurveyCard() {
  const [options, setOptions] = useState<OptionStat[]>([
    { id: 'very', label: '매우 만족', count: 39 },
    { id: 'good', label: '만족', count: 17 },
    { id: 'normal', label: '보통', count: 6 },
  ]);
  const [selected, setSelected] = useState<string | null>(null);

  const total = options.reduce((sum, item) => sum + item.count, 0);

  const handleVote = (id: string) => {
    if (selected) return;
    setSelected(id);
    setOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, count: opt.count + 1 } : opt))
    );
  };

  return (
    <div className="max-w-sm mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4">
      <div className="text-base font-bold text-[#191F28]">
        배송은 만족스러웠나요?
      </div>
      <div className="space-y-2.5">
        {options.map((opt) => {
          const pct = Math.round((opt.count / total) * 100);
          const isPicked = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleVote(opt.id)}
              className={\`w-full text-left rounded-2xl p-3 border transition-all \${
                isPicked
                  ? 'border-[#3182F6] bg-[#E8F3FF]/50'
                  : 'border-[#E5E8EB] hover:border-[#B0B8C1]'
              }\`}
            >
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#191F28]">{opt.label}</span>
                <span className={isPicked ? 'text-[#3182F6]' : 'text-[#4E5968]'}>
                  {selected ? \`\${pct}%\` : '선택'}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F2F4F6] overflow-hidden">
                <div
                  className={\`h-full rounded-full transition-all duration-500 \${
                    isPicked ? 'bg-[#3182F6]' : 'bg-[#B0B8C1]'
                  }\`}
                  style={{ width: selected ? \`\${pct}%\` : '0%' }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .survey { max-width: 360px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .opt { width: 100%; text-align: left; padding: 12px; border-radius: 14px; border: 1px solid #E5E8EB; background: #fff; margin-top: 8px; cursor: pointer; }
    .opt.active { border-color: #3182F6; background: #F4F9FF; }
    .track { height: 8px; background: #F2F4F6; border-radius: 999px; margin-top: 8px; overflow: hidden; }
    .fill { height: 100%; background: #3182F6; width: 0%; transition: width .4s ease; }
  </style>
</head>
<body>
  <div class="survey">
    <strong style="font-size:16px;">배송은 만족스러웠나요?</strong>
    <div id="options"></div>
  </div>
  <script>
    const stats = [
      { label: '매우 만족', count: 39 },
      { label: '만족', count: 17 },
      { label: '보통', count: 6 }
    ];
    let picked = -1;
    function render() {
      const total = stats.reduce((s, x) => s + x.count, 0);
      const wrap = document.getElementById('options');
      wrap.innerHTML = '';
      stats.forEach((item, idx) => {
        const pct = Math.round((item.count / total) * 100);
        const btn = document.createElement('button');
        btn.className = 'opt' + (picked === idx ? ' active' : '');
        btn.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;"><span>' + item.label + '</span><span>' + (picked > -1 ? pct + '%' : '선택') + '</span></div><div class="track"><div class="fill" style="width:' + (picked > -1 ? pct : 0) + '%"></div></div>';
        btn.onclick = () => { if (picked === -1) { picked = idx; item.count++; render(); } };
        wrap.appendChild(btn);
      });
    }
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'diary-study',
    number: '07',
    title: '다이어리 스터디',
    englishTitle: 'Diary study',
    category: '정성 리서치',
    tagline: '며칠~수주에 걸쳐 사용자의 일상 속 반복 행동, 감정 변화, 장기 사용 패턴을 기록합니다.',
    whenToUse: [
      '단기 테스트로 알 수 없는 습관 형성, 재방문 동기, 장기 이탈 징후를 추적할 때',
      '금융·헬스케어·생산성 앱처럼 여러 날에 걸쳐 맥락이 누적되는 서비스를 연구할 때',
      '온보딩 첫 주(Day 1 ~ Day 7) 사용자 경험의 변화 곡선을 보고 싶을 때',
    ],
    uxGuidelines: [
      '매일 작성 부담을 줄이도록 요일 트래커 + 기분 이모지 + 한 줄 메모 수준의 가벼운 폼을 제공하세요.',
      '연속 기록 일수("2일째 기록 중")와 리마인드 피드백으로 완주율을 높이세요.',
      '기록 시점과 환경(출근길, 취침 전 등) 태그를 함께 받으면 맥락 분석이 쉬워집니다.',
    ],
    keyMetrics: ['일별 기록 유지율(Retention)', '연속 작성 일수(Streak)', '일자별 감정/만족도 추이'],
    recommendedFrame: 'mobile',
    reactCode: `import React, { useState } from 'react';

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];

export function DiaryStudyTracker() {
  const [logs, setLogs] = useState<Record<number, string>>({
    0: '첫 온보딩이 깔끔해서 바로 계좌를 연결했어요.',
    1: '오늘 알림 덕분에 지출 내역을 바로 확인했어요.',
  });
  const [activeDay, setActiveDay] = useState(2);
  const [note, setNote] = useState('');

  const completedCount = Object.keys(logs).length;

  const saveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setLogs((prev) => ({ ...prev, [activeDay]: note.trim() }));
    setNote('');
  };

  return (
    <div className="max-w-sm mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#191F28]">7일 사용 다이어리</span>
        <span className="text-xs font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
          {completedCount}일째 기록 중
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map((day, idx) => {
          const hasLog = Boolean(logs[idx]);
          const isActive = activeDay === idx;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(idx)}
              className={\`py-2.5 rounded-xl flex flex-col items-center gap-1 border text-xs font-semibold transition-all \${
                isActive
                  ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                  : hasLog
                    ? 'border-[#D1E4FF] bg-[#F5F9FF] text-[#191F28]'
                    : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#8B95A1]'
              }\`}
            >
              <span>{day}</span>
              <span className="text-[10px]">{hasLog ? '✓' : '·'}</span>
            </button>
          );
        })}
      </div>

      {logs[activeDay] ? (
        <div className="p-3.5 rounded-2xl bg-[#F2F4F6] text-xs text-[#191F28] leading-relaxed">
          <strong className="block text-[#3182F6] mb-1">{DAYS[activeDay]}요일 기록</strong>
          {logs[activeDay]}
        </div>
      ) : (
        <form onSubmit={saveLog} className="space-y-2">
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={\`\${DAYS[activeDay]}요일 사용 경험을 간단히 남겨주세요\`}
            className="w-full p-3 rounded-2xl bg-[#F2F4F6] text-xs text-[#191F28] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#3182F6] text-white text-xs font-semibold hover:bg-[#1B64DA]"
          >
            오늘 기록 저장하기
          </button>
        </form>
      )}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .diary { max-width: 360px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin: 14px 0; }
    .day { padding: 8px 0; border-radius: 10px; border: 1px solid #E5E8EB; background: #F9FAFB; font-size: 12px; text-align: center; cursor: pointer; }
    .day.done { background: #E8F3FF; border-color: #3182F6; color: #3182F6; font-weight: 700; }
    .input { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 12px; border: none; background: #F2F4F6; font-size: 13px; }
    .save { width: 100%; margin-top: 8px; padding: 10px; border-radius: 12px; border: none; background: #3182F6; color: #fff; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="diary">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong>사용 다이어리</strong>
      <span id="streak" style="font-size:12px;color:#3182F6;font-weight:600;">2일째 기록 중</span>
    </div>
    <div id="days" class="days"></div>
    <input id="note" class="input" placeholder="오늘의 사용 메모를 적어주세요" />
    <button class="save" onclick="addLog()">기록 저장</button>
  </div>
  <script>
    const labels = ['월','화','수','목','금','토','일'];
    const done = new Set([0, 1]);
    let selected = 2;
    function render() {
      document.getElementById('streak').textContent = done.size + '일째 기록 중';
      const box = document.getElementById('days');
      box.innerHTML = '';
      labels.forEach((d, i) => {
        const el = document.createElement('div');
        el.className = 'day' + (done.has(i) ? ' done' : '');
        el.textContent = d + (done.has(i) ? ' ✓' : '');
        el.onclick = () => { selected = i; };
        box.appendChild(el);
      });
    }
    function addLog() {
      if (!document.getElementById('note').value.trim()) return;
      done.add(selected);
      document.getElementById('note').value = '';
      render();
    }
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'heatmap',
    number: '08',
    title: '히트맵',
    englishTitle: 'Heatmap',
    category: '행동 · 퍼널',
    tagline: '사용자의 클릭·탭 좌표를 수집해 시선과 인터랙션이 집중되는 핫스팟 및 분노 클릭을 시각화합니다.',
    whenToUse: [
      '중요한 CTA 버튼이 실제로 얼마나 주목받고 클릭되는지 한눈에 볼 때',
      '클릭 불가능한 배너나 텍스트를 사용자가 눌러대는(Dead Click) 구간을 찾을 때',
      '랜딩 페이지 스크롤 깊이별 관심 영역과 무관심 영역을 구분할 때',
    ],
    uxGuidelines: [
      '디바이스 해상도가 다르므로 절대 픽셀이 아닌 컨테이너 대비 퍼센트(%) 좌표로 정규화해 저장하세요.',
      '개인정보(입력창 텍스트 등)가 노출되지 않도록 좌표와 요소 셀렉터만 마스킹해 수집하세요.',
      '히트맵 레이어는 pointer-events: none 처리해 실제 UI 클릭을 방해하지 않도록 구현하세요.',
    ],
    keyMetrics: ['핫스팟 집중도(%)', '비활성 영역 오클릭(Dead Click)', '분노 클릭(Rage Click)'],
    recommendedFrame: 'web',
    reactCode: `import React, { useState } from 'react';

interface ClickPoint {
  x: number;
  y: number;
  intensity: number;
}

const SEED_POINTS: ClickPoint[] = [
  { x: 28, y: 24, intensity: 0.9 },
  { x: 52, y: 50, intensity: 0.8 },
  { x: 30, y: 84, intensity: 0.65 },
];

export function ClickHeatmapOverlay() {
  const [points, setPoints] = useState<ClickPoint[]>(SEED_POINTS);
  const [showOverlay, setShowOverlay] = useState(true);

  const recordClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setPoints((prev) => [...prev, { x, y, intensity: 0.85 }]);
  };

  return (
    <div className="max-w-md mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#191F28]">
          클릭 히트맵 ({points.length}건 수집)
        </span>
        <button
          type="button"
          onClick={() => setShowOverlay((v) => !v)}
          className="text-xs font-semibold text-[#3182F6]"
        >
          {showOverlay ? '히트맵 끄기' : '히트맵 켜기'}
        </button>
      </div>

      <div
        onClick={recordClick}
        className="relative rounded-2xl bg-[#F9FAFB] border border-[#E5E8EB] p-4 space-y-3 overflow-hidden cursor-crosshair select-none"
      >
        <div className="h-9 rounded-xl bg-white border border-[#E5E8EB] px-3 flex items-center text-xs text-[#4E5968]">
          상단 검색바 (클릭해 보세요)
        </div>
        <div className="h-20 rounded-xl bg-white border border-[#E5E8EB] p-3 text-xs font-semibold text-[#191F28]">
          주요 프로모션 배너 영역
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 rounded-xl bg-[#3182F6] text-white text-xs font-semibold">
            구매하기
          </div>
          <div className="px-4 py-2 rounded-xl bg-[#E5E8EB] text-[#4E5968] text-xs font-semibold">
            장바구니
          </div>
        </div>

        {showOverlay && (
          <div className="pointer-events-none absolute inset-0">
            {points.map((pt, idx) => (
              <div
                key={idx}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  left: \`\${pt.x}%\`,
                  top: \`\${pt.y}%\`,
                  width: '72px',
                  height: '72px',
                  background:
                    'radial-gradient(circle, rgba(239,68,68,0.65) 0%, rgba(251,146,60,0.38) 40%, rgba(250,204,21,0) 75%)',
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .wrap { max-width: 400px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; }
    .canvas { position: relative; padding: 16px; border-radius: 16px; background: #F9FAFB; border: 1px solid #E5E8EB; overflow: hidden; cursor: crosshair; }
    .box { background: #fff; border: 1px solid #E5E8EB; border-radius: 12px; padding: 12px; margin-bottom: 10px; font-size: 13px; }
    .heat-dot { position: absolute; width: 70px; height: 70px; transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(239,68,68,.65) 0%, rgba(251,146,60,.35) 45%, rgba(250,204,21,0) 75%); }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="margin-bottom:10px;font-size:13px;font-weight:700;">화면을 클릭해 히트맵을 기록하세요</div>
    <div id="surface" class="canvas">
      <div class="box">상단 헤더 / 검색 영역</div>
      <div class="box" style="height:56px;">메인 카드 콘텐츠</div>
      <button style="padding:8px 16px;border-radius:10px;border:none;background:#3182F6;color:#fff;font-weight:600;">결제하기</button>
    </div>
  </div>
  <script>
    document.getElementById('surface').addEventListener('click', function (e) {
      const r = this.getBoundingClientRect();
      const dot = document.createElement('div');
      dot.className = 'heat-dot';
      dot.style.left = ((e.clientX - r.left) / r.width) * 100 + '%';
      dot.style.top = ((e.clientY - r.top) / r.height) * 100 + '%';
      this.appendChild(dot);
    });
  </script>
</body>
</html>`,
  },
  {
    id: 'funnel-analysis',
    number: '09',
    title: '퍼널 분석',
    englishTitle: 'Funnel analysis',
    category: '행동 · 퍼널',
    tagline: '상품 보기부터 구매 완료까지 단계별 전환율과 이탈 구간(Drop-off)을 정량적으로 추적합니다.',
    whenToUse: [
      '전체 여정 중 어느 단계에서 가장 많은 사용자가 이탈하는지 우선순위를 정할 때',
      '장바구니 개선 등 특정 단계 최적화 후 전체 최종 전환율 변화를 측정할 때',
      '유입 채널·디바이스별 전환 병목 차이를 비교 분석할 때',
    ],
    uxGuidelines: [
      '각 단계 이벤트는 중복 집계되지 않도록 사용자 세션 단위의 고유 전환(Unique Users)으로 계산하세요.',
      '퍼널 막대와 함께 직전 단계 대비 이탈률(-%p)을 나란히 표시하면 병목 구간이 즉시 보입니다.',
      '가장 큰 이탈이 발견된 단계에는 사용자 인터뷰(01)나 히트맵(08)을 연결해 원인을 파고드세요.',
    ],
    keyMetrics: ['전체 전환율(End-to-End)', '단계별 이탈률(Drop-off)', '단계 간 평균 소요 시간'],
    recommendedFrame: 'web',
    reactCode: `import React, { useState } from 'react';

interface FunnelStep {
  label: string;
  count: number;
}

const INITIAL_FUNNEL: FunnelStep[] = [
  { label: '상품 보기', count: 1000 },
  { label: '장바구니', count: 380 },
  { label: '결제 시작', count: 160 },
  { label: '구매 완료', count: 120 },
];

export function FunnelAnalysisCard() {
  const [steps, setSteps] = useState<FunnelStep[]>(INITIAL_FUNNEL);
  const topCount = steps[0].count;

  const boostStep = (index: number) => {
    setSteps((prev) =>
      prev.map((step, i) =>
        i === index ? { ...step, count: Math.min(topCount, step.count + 20) } : step
      )
    );
  };

  return (
    <div className="max-w-md mx-auto rounded-3xl bg-white border border-[#E5E8EB] p-5 shadow-lg space-y-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-[#191F28]">구매 전환 퍼널</span>
        <span className="text-xs font-semibold text-[#3182F6]">
          최종 전환 {Math.round((steps[steps.length - 1].count / topCount) * 100)}%
        </span>
      </div>

      {steps.map((step, idx) => {
        const pct = Math.round((step.count / topCount) * 100);
        return (
          <div key={step.label} className="space-y-1">
            <button
              type="button"
              onClick={() => boostStep(idx)}
              className="mx-auto block rounded-xl py-2.5 text-xs font-bold text-white transition-all duration-300"
              style={{
                width: \`\${Math.max(42, pct)}%\`,
                backgroundColor: \`rgba(49, 130, 246, \${1 - idx * 0.16})\`,
              }}
            >
              {step.label} {pct}%
            </button>
          </div>
        );
      })}
    </div>
  );
}`,
    htmlCode: `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .funnel { max-width: 380px; margin: 24px auto; padding: 20px; border-radius: 24px; background: #fff; border: 1px solid #E5E8EB; font-family: -apple-system, sans-serif; text-align: center; }
    .step { margin: 8px auto; padding: 10px 14px; border-radius: 12px; color: #fff; font-size: 13px; font-weight: 700; transition: width .3s ease; }
  </style>
</head>
<body>
  <div class="funnel">
    <div style="text-align:left;font-weight:700;margin-bottom:14px;">구매 전환 퍼널</div>
    <div id="bars"></div>
  </div>
  <script>
    const steps = [
      { label: '상품 보기', count: 1000 },
      { label: '장바구니', count: 380 },
      { label: '결제 시작', count: 160 },
      { label: '구매 완료', count: 120 }
    ];
    const base = steps[0].count;
    document.getElementById('bars').innerHTML = steps.map((s, i) => {
      const pct = Math.round((s.count / base) * 100);
      return '<div class="step" style="width:' + Math.max(44, pct) + '%;background:rgba(49,130,246,' + (1 - i * 0.16) + ')">' + s.label + ' ' + pct + '%</div>';
    }).join('');
  </script>
</body>
</html>`,
  },
];
