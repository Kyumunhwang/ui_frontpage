import { useEffect, useState } from 'react';
import type { DemoComponentProps } from './SpinnerDemo';

interface ChatMessage {
  id: number;
  sender: 'me' | 'peer';
  text: string;
}

const TTL_MS = 3000;

export function TypingIndicatorDemo({ networkSpeed, forceError, onLog }: DemoComponentProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: 'me', text: '결제 취소가 아직 반영되지 않았어요.' },
    { id: 2, sender: 'peer', text: '네, 주문번호 확인 후 바로 안내드릴게요!' },
  ]);
  const [peerOnline, setPeerOnline] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [ttlLeft, setTtlLeft] = useState(0);

  useEffect(() => {
    if (!peerOnline) {
      if (isTyping) {
        setIsTyping(false);
        setTtlLeft(0);
        onLog('상대방 퇴장 감지 → 입력 중(...) 표시 즉시 제거됨', 'success');
      }
      return;
    }

    if (!isTyping) return;

    setTtlLeft(TTL_MS);
    const interval = window.setInterval(() => {
      setTtlLeft((prev) => Math.max(0, prev - 100));
    }, 100);

    const ttlTimer = window.setTimeout(() => {
      setIsTyping(false);
      setTtlLeft(0);
      onLog('typing_stop 이벤트 유실 → 3초 TTL 만료로 자동 소멸됨', 'warn');
    }, TTL_MS);

    const replyDelay = networkSpeed === 'fast' ? 1400 : 3500;
    const replyTimer = window.setTimeout(() => {
      if (forceError) {
        onLog('네트워크 단절로 응답 미수신 (TTL 대기 후 소멸 테스트)', 'error');
        return;
      }
      setIsTyping(false);
      setTtlLeft(0);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: 'peer', text: '방금 정상적으로 취소 처리 완료되었습니다!' },
      ]);
      onLog('상대방 메시지 도착 → 입력 중 인디케이터 즉시 교체', 'success');
    }, replyDelay);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(ttlTimer);
      window.clearTimeout(replyTimer);
    };
  }, [isTyping, peerOnline, networkSpeed, forceError, onLog]);

  const startPeerTyping = () => {
    if (!peerOnline) {
      setPeerOnline(true);
    }
    setIsTyping(true);
    onLog('상대방 typing_start 수신 (3초 TTL 타이머 시작)', 'info');
  };

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-[#E5E8EB] bg-white px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${peerOnline ? 'bg-[#03B26C]' : 'bg-[#B0B8C1]'}`}
            />
            <span className="text-xs font-bold text-[#191F28]">
              김토스 상담원 ({peerOnline ? '접속 중' : '채팅방 나감'})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPeerOnline((v) => !v)}
            className="rounded-lg bg-[#F2F4F6] px-2.5 py-1 text-[11px] font-bold text-[#4E5968] hover:bg-[#E5E8EB]"
          >
            {peerOnline ? '상대방 나가기' : '다시 입장'}
          </button>
        </div>

        <div className="h-[195px] space-y-2.5 overflow-y-auto rounded-2xl border border-[#E5E8EB] bg-white p-3.5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  msg.sender === 'me'
                    ? 'bg-[#3182F6] text-white'
                    : 'bg-[#F2F4F6] text-[#191F28]'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && peerOnline && (
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F2F4F6] px-3.5 py-2.5">
                <span className="animate-typing-dot h-2 w-2 rounded-full bg-[#8B95A1]" />
                <span
                  className="animate-typing-dot h-2 w-2 rounded-full bg-[#8B95A1]"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="animate-typing-dot h-2 w-2 rounded-full bg-[#8B95A1]"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
              <span className="text-[10px] font-semibold text-[#8B95A1] tabular-nums">
                TTL {(ttlLeft / 1000).toFixed(1)}s
              </span>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={startPeerTyping}
        className="mt-3 w-full rounded-xl bg-[#3182F6] py-3 text-xs font-bold text-white hover:bg-[#1B64DA]"
      >
        상대방 입력 중 시작 → 나가기/TTL 테스트
      </button>
    </div>
  );
}
