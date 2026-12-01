import React, { useState } from 'react';
import { CalendarDays, Smile, Meh, Frown, Check } from 'lucide-react';

interface DiaryEntry {
  mood: 'good' | 'neutral' | 'bad';
  context: string;
  note: string;
}

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
const CONTEXT_TAGS = ['출근길', '집·휴식', '오프라인 매장', '업무 중'];

const MOOD_SCORE: Record<DiaryEntry['mood'], number> = {
  good: 3,
  neutral: 2,
  bad: 1,
};

export const DiaryStudyDemo: React.FC = () => {
  const [entries, setEntries] = useState<Record<number, DiaryEntry>>({
    0: {
      mood: 'good',
      context: '출근길',
      note: '첫 온보딩 화면이 단순해서 1분 만에 설정을 마쳤어요.',
    },
    1: {
      mood: 'neutral',
      context: '집·휴식',
      note: '알림은 편한데 상세 내역 필터를 찾는 데 조금 헤맸어요.',
    },
  });
  const [selectedDay, setSelectedDay] = useState<number>(2);
  const [mood, setMood] = useState<DiaryEntry['mood']>('good');
  const [context, setContext] = useState<string>('출근길');
  const [note, setNote] = useState<string>('');

  const recordedCount = Object.keys(entries).length;

  const saveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setEntries((prev) => ({
      ...prev,
      [selectedDay]: { mood, context, note: note.trim() },
    }));
    setNote('');
  };

  const chartPoints = Object.entries(entries)
    .map(([dayIdx, entry]) => ({
      dayIdx: Number(dayIdx),
      score: MOOD_SCORE[entry.mood],
    }))
    .sort((a, b) => a.dayIdx - b.dayIdx);

  return (
    <div className="space-y-3">
      {/* Weekly Calendar Strip matching research.png */}
      <div className="rounded-3xl bg-white border border-[#E5E8EB] p-4 shadow-card space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#191F28]">
            <CalendarDays className="w-4 h-4 text-[#3182F6]" />
            7일 사용 경험 다이어리
          </div>
          <span className="text-[11px] font-bold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-1 rounded-full">
            {recordedCount}일째 기록 중
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {DAYS.map((day, idx) => {
            const hasEntry = Boolean(entries[idx]);
            const isSelected = selectedDay === idx;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(idx)}
                className={`py-2 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  isSelected
                    ? 'border-[#3182F6] bg-[#E8F3FF] ring-2 ring-[#3182F6]/20'
                    : hasEntry
                      ? 'border-[#D1E4FF] bg-[#F5F9FF]'
                      : 'border-[#E5E8EB] bg-[#F9FAFB]'
                }`}
              >
                <span
                  className={`text-[11px] font-bold ${
                    isSelected || hasEntry ? 'text-[#3182F6]' : 'text-[#8B95A1]'
                  }`}
                >
                  {day}
                </span>
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                    hasEntry
                      ? 'bg-[#3182F6] text-white'
                      : 'bg-[#E5E8EB] text-transparent'
                  }`}
                >
                  <Check className="w-2.5 h-2.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Day Entry or Logger Form */}
        {entries[selectedDay] ? (
          <div className="rounded-2xl bg-[#F9FAFB] border border-[#E5E8EB] p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#3182F6]">
                {DAYS[selectedDay]}요일 기록 · #{entries[selectedDay].context}
              </span>
              <span className="text-[#4E5968] font-semibold">
                {entries[selectedDay].mood === 'good'
                  ? '😊 좋음'
                  : entries[selectedDay].mood === 'neutral'
                    ? '😐 보통'
                    : '😣 불편함'}
              </span>
            </div>
            <p className="text-xs text-[#191F28] leading-relaxed">
              {entries[selectedDay].note}
            </p>
          </div>
        ) : (
          <form onSubmit={saveEntry} className="space-y-2.5 pt-1">
            <div className="text-xs font-bold text-[#191F28]">
              {DAYS[selectedDay]}요일 사용 기록 남기기
            </div>

            {/* Mood Selector */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'good' as const, label: '좋음', Icon: Smile },
                { key: 'neutral' as const, label: '보통', Icon: Meh },
                { key: 'bad' as const, label: '불편함', Icon: Frown },
              ].map(({ key, label, Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMood(key)}
                  className={`py-2 rounded-xl border flex items-center justify-center gap-1 text-xs font-semibold transition-all ${
                    mood === key
                      ? 'border-[#3182F6] bg-[#E8F3FF] text-[#3182F6]'
                      : 'border-[#E5E8EB] bg-white text-[#4E5968]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {/* Context Tags */}
            <div className="flex flex-wrap gap-1.5">
              {CONTEXT_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setContext(tag)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                    context === tag
                      ? 'border-[#3182F6] bg-[#3182F6] text-white'
                      : 'border-[#E5E8EB] bg-[#F9FAFB] text-[#4E5968]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`${DAYS[selectedDay]}요일에 겪은 인상적인 순간이나 불편을 적어주세요`}
              className="w-full p-2.5 rounded-xl bg-[#F2F4F6] text-xs text-[#191F28] placeholder-[#8B95A1] focus:outline-none focus:ring-2 focus:ring-[#3182F6]"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#3182F6] text-white text-xs font-bold hover:bg-[#1B64DA]"
            >
              {DAYS[selectedDay]}요일 기록 저장하기
            </button>
          </form>
        )}
      </div>

      {/* Longitudinal Sentiment Chart */}
      <div className="rounded-2xl bg-white border border-[#E5E8EB] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#191F28]">일자별 만족도 변화 추이</span>
          <span className="text-[11px] text-[#8B95A1]">7일 종단 추적</span>
        </div>
        <svg viewBox="0 0 280 56" className="w-full h-14 overflow-visible">
          <line x1="16" y1="12" x2="264" y2="12" stroke="#F2F4F6" strokeWidth="1" />
          <line x1="16" y1="28" x2="264" y2="28" stroke="#F2F4F6" strokeWidth="1" />
          <line x1="16" y1="44" x2="264" y2="44" stroke="#F2F4F6" strokeWidth="1" />
          {chartPoints.length > 1 && (
            <polyline
              fill="none"
              stroke="#3182F6"
              strokeWidth="2"
              points={chartPoints
                .map((p) => {
                  const x = 16 + p.dayIdx * 41;
                  const y = p.score === 3 ? 12 : p.score === 2 ? 28 : 44;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
          )}
          {chartPoints.map((p) => {
            const x = 16 + p.dayIdx * 41;
            const y = p.score === 3 ? 12 : p.score === 2 ? 28 : 44;
            return (
              <circle
                key={p.dayIdx}
                cx={x}
                cy={y}
                r="4"
                fill="#3182F6"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};
