import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';

interface SurveyOption {
  id: string;
  label: string;
  votes: number;
}

const CSAT_INITIAL: SurveyOption[] = [
  { id: 'very', label: '매우 만족', votes: 39 },
  { id: 'good', label: '만족', votes: 17 },
  { id: 'normal', label: '보통', votes: 6 },
  { id: 'bad', label: '아쉬움', votes: 3 },
];

export const SurveyDemo: React.FC = () => {
  const [mode, setMode] = useState<'csat' | 'nps'>('csat');
  const [csatOptions, setCsatOptions] = useState<SurveyOption[]>(CSAT_INITIAL);
  const [csatVotedId, setCsatVotedId] = useState<string | null>(null);
  const [npsScore, setNpsScore] = useState<number | null>(null);
  const [npsFeedback, setNpsFeedback] = useState('');
  const [npsSubmitted, setNpsSubmitted] = useState(false);

  const totalVotes = csatOptions.reduce((sum, item) => sum + item.votes, 0);
  const satisfiedVotes = csatOptions
    .filter((o) => o.id === 'very' || o.id === 'good')
    .reduce((sum, o) => sum + o.votes, 0);
  const csatPct = Math.round((satisfiedVotes / totalVotes) * 100);

  const handleVote = (id: string) => {
    if (csatVotedId) return;
    setCsatVotedId(id);
    setCsatOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt))
    );
  };

  return (
    <div className="space-y-3">
      {/* Mode Switcher */}
      <div className="flex rounded-2xl bg-white border border-[#E5E8EB] p-1">
        <button
          type="button"
          onClick={() => setMode('csat')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'csat' ? 'bg-[#3182F6] text-white' : 'text-[#4E5968]'
          }`}
        >
          CSAT 배송 만족도
        </button>
        <button
          type="button"
          onClick={() => setMode('nps')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'nps' ? 'bg-[#3182F6] text-white' : 'text-[#4E5968]'
          }`}
        >
          NPS 추천 의향 (0–10)
        </button>
      </div>

      {mode === 'csat' ? (
        <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
              <ClipboardCheck className="w-3.5 h-3.5" />
              배송 완료 직후 설문
            </span>
            <span className="text-[11px] font-semibold text-[#8B95A1] tabular-nums">
              {totalVotes}명 참여
            </span>
          </div>

          <div className="text-base font-bold text-[#191F28]">
            배송은 만족스러웠나요?
          </div>

          <div className="space-y-2">
            {csatOptions.map((opt) => {
              const pct = Math.round((opt.votes / totalVotes) * 100);
              const isPicked = csatVotedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleVote(opt.id)}
                  className={`w-full text-left rounded-2xl p-3 border transition-all ${
                    isPicked
                      ? 'border-[#3182F6] bg-[#F4F9FF]'
                      : 'border-[#E5E8EB] bg-white hover:border-[#3182F6]/60'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                    <span className="text-[#191F28]">{opt.label}</span>
                    <span
                      className={`tabular-nums ${
                        isPicked ? 'text-[#3182F6] font-bold' : 'text-[#4E5968]'
                      }`}
                    >
                      {csatVotedId ? `${pct}% (${opt.votes}표)` : '선택하기'}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F2F4F6] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isPicked || opt.id === 'very'
                          ? 'bg-[#3182F6]'
                          : 'bg-[#B0B8C1]'
                      }`}
                      style={{ width: csatVotedId ? `${pct}%` : '0%' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {csatVotedId && (
            <div className="rounded-2xl bg-[#E8F3FF] px-3.5 py-2.5 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-[#1B64DA]">
                <CheckCircle2 className="w-4 h-4" />
                응답 반영 완료! 긍정 비율(CSAT)
              </span>
              <span className="font-bold text-[#3182F6] tabular-nums">{csatPct}%</span>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-4">
          <div className="text-sm font-bold text-[#191F28] leading-snug">
            이 서비스를 주변 지인에게 얼마나 추천하고 싶으신가요?
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 11 }, (_, score) => {
              const active = npsScore === score;
              return (
                <button
                  key={score}
                  type="button"
                  onClick={() => {
                    setNpsScore(score);
                    setNpsSubmitted(false);
                  }}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    active
                      ? 'bg-[#3182F6] text-white border-[#3182F6]'
                      : 'bg-[#F9FAFB] text-[#4E5968] border-[#E5E8EB] hover:border-[#3182F6]'
                  }`}
                >
                  {score}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between text-[11px] text-[#8B95A1]">
            <span>0 전혀 추천 안 함</span>
            <span>10 적극 추천</span>
          </div>

          {npsScore !== null && !npsSubmitted && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-[#3182F6]">
                {npsScore >= 9
                  ? '추천 그룹(Promoter): 어떤 점이 가장 만족스러웠나요?'
                  : npsScore >= 7
                    ? '중립 그룹(Passive): 10점이 되려면 무엇이 필요할까요?'
                    : '비추천 그룹(Detractor): 가장 불편했던 점을 알려주세요.'}
              </div>
              <textarea
                rows={2}
                value={npsFeedback}
                onChange={(e) => setNpsFeedback(e.target.value)}
                placeholder="선택 사항: 짧은 의견을 남겨주세요"
                className="w-full p-2.5 rounded-xl bg-[#F2F4F6] text-xs text-[#191F28] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
              />
              <button
                type="button"
                onClick={() => setNpsSubmitted(true)}
                className="w-full py-2.5 rounded-xl bg-[#3182F6] text-white text-xs font-bold hover:bg-[#1B64DA]"
              >
                NPS 제출하기
              </button>
            </div>
          )}

          {npsSubmitted && (
            <div className="rounded-2xl bg-[#E8F3FF] p-3 text-xs font-semibold text-[#1B64DA] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {npsScore}점 응답이 저장되었습니다.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
