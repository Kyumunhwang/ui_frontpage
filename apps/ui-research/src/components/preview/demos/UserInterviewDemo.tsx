import React, { useState } from 'react';
import { Send, MessageSquareQuote, Tag, CheckCircle2, ShoppingBag } from 'lucide-react';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

interface CollectedInsight {
  id: number;
  tag: string;
  summary: string;
  timestamp: string;
}

const QUICK_REPLIES = [
  { label: '배송비가 생각보다 비싸요', tag: '배송비 부담', followUp: '얼마 이상부터 무료배송이면 바로 결제하실 것 같나요?' },
  { label: '결제 수단이 불편해요', tag: '결제 UX 마찰', followUp: '원하시는 간편결제(토스페이, 애플페이 등)가 없었나요?' },
  { label: '다른 상품과 비교 중이에요', tag: '가격·스펙 비교', followUp: '비교하실 때 가장 중요하게 보시는 기준은 무엇인가요?' },
];

export const UserInterviewDemo: React.FC = () => {
  const [sheetOpen, setSheetOpen] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: 'bot', text: '장바구니에 담고 왜 안 샀어요?' },
  ]);
  const [step, setStep] = useState<'initial' | 'followup' | 'done'>('initial');
  const [input, setInput] = useState('');
  const [insights, setInsights] = useState<CollectedInsight[]>([
    {
      id: 101,
      tag: '배송비 부담',
      summary: '3만 원 미만 주문 시 배송비 3,000원이 부담되어 이탈함',
      timestamp: '방금 전',
    },
  ]);

  const inferTag = (text: string): { tag: string; followUp: string } => {
    const matched = QUICK_REPLIES.find((q) => q.label === text);
    if (matched) return { tag: matched.tag, followUp: matched.followUp };
    if (text.includes('배송') || text.includes('배달')) {
      return { tag: '배송 조건', followUp: '희망하시는 배송 일정이나 무료배송 기준이 있으신가요?' };
    }
    if (text.includes('결제') || text.includes('카드')) {
      return { tag: '결제 UX 마찰', followUp: '결제 과정에서 어느 단계가 가장 번거로우셨나요?' };
    }
    return { tag: '기타 이탈 사유', followUp: '조금만 더 자세히 말씀해 주실 수 있나요? 개선에 큰 도움이 됩니다.' };
  };

  const handleSend = (rawText: string) => {
    const text = rawText.trim();
    if (!text || step === 'done') return;

    const userMsg: ChatMessage = { id: Date.now(), sender: 'user', text };

    if (step === 'initial') {
      const { tag, followUp } = inferTag(text);
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: Date.now() + 1, sender: 'bot', text: followUp },
      ]);
      setInsights((prev) => [
        { id: Date.now(), tag, summary: text, timestamp: '방금 기록됨' },
        ...prev,
      ]);
      setStep('followup');
    } else if (step === 'followup') {
      setMessages((prev) => [
        ...prev,
        userMsg,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: '솔직한 의견 정말 감사해요! 다음 방문 땐 더 매끄러운 결제 경험을 준비해 둘게요.',
        },
      ]);
      setInsights((prev) =>
        prev.map((item, idx) =>
          idx === 0 ? { ...item, summary: `${item.summary} → "${text}"` } : item
        )
      );
      setStep('done');
    }

    setInput('');
  };

  return (
    <div className="space-y-3">
      {/* Simulated Cart Context Card */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 shadow-xs">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#191F28]">
            <ShoppingBag className="w-4 h-4 text-[#3182F6]" />
            장바구니 (1개 상품 대기 중)
          </div>
          <button
            type="button"
            onClick={() => setSheetOpen((v) => !v)}
            className="text-[11px] font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full"
          >
            {sheetOpen ? '위젯 숨기기' : '이탈 인터뷰 트리거'}
          </button>
        </div>
        <div className="flex items-center justify-between text-xs text-[#4E5968] bg-[#F9FAFB] rounded-xl p-2.5">
          <span>베이직 코튼 오버핏 티셔츠</span>
          <span className="font-bold text-[#191F28]">24,900원</span>
        </div>
      </div>

      {/* In-App Micro Interview Widget */}
      {sheetOpen && (
        <div className="rounded-3xl bg-white border border-[#E5E8EB] shadow-card p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              인앱 맥락 인터뷰
            </span>
            <span className="text-[11px] text-[#8B95A1]">
              {step === 'done' ? '응답 완료' : '2단계 대화'}
            </span>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#3182F6] text-white rounded-br-sm'
                      : 'bg-[#F2F4F6] text-[#191F28] font-medium rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {step !== 'done' ? (
            <div className="space-y-2.5 pt-1">
              {step === 'initial' && (
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => handleSend(chip.label)}
                      className="text-[11px] font-medium px-2.5 py-1.5 rounded-full border border-[#E5E8EB] bg-white text-[#4E5968] hover:border-[#3182F6] hover:text-[#3182F6] hover:bg-[#F8FBFF] transition-colors"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    step === 'initial'
                      ? '직접 이유를 알려주세요'
                      : '추가 의견을 자유롭게 적어주세요'
                  }
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl bg-[#F2F4F6] text-[#191F28] placeholder-[#8B95A1] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2.5 rounded-xl bg-[#3182F6] text-white hover:bg-[#1B64DA] transition-colors flex items-center justify-center"
                  aria-label="응답 전송"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3182F6] bg-[#E8F3FF] px-3 py-2.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              정성 인사이트가 리서치 저장소에 태깅되었습니다.
            </div>
          )}
        </div>
      )}

      {/* Real-time Insight Log */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
          <Tag className="w-3.5 h-3.5 text-[#3182F6]" />
          실시간 인사이트 태깅 로그 ({insights.length}건)
        </div>
        <div className="space-y-1.5">
          {insights.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#F9FAFB] border border-[#F2F4F6] p-2.5 text-[11px]"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-[#3182F6]">#{item.tag}</span>
                <span className="text-[#8B95A1]">{item.timestamp}</span>
              </div>
              <p className="text-[#4E5968] leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
