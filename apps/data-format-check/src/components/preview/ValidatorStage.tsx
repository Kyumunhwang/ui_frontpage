import { useState } from 'react';
import {
  Check,
  Copy,
  Database,
  ListChecks,
  SlidersHorizontal,
  ArrowLeft,
} from 'lucide-react';
import type { DataFormatId, DataFormatPattern } from '../../data/dataFormatPatterns';
import { DatetimeCheckDemo } from './demos/DatetimeCheckDemo';
import { DateCheckDemo } from './demos/DateCheckDemo';
import { TimeZoneCheckDemo } from './demos/TimeZoneCheckDemo';
import { PhoneCheckDemo } from './demos/PhoneCheckDemo';
import { EmailCheckDemo } from './demos/EmailCheckDemo';
import { CurrencyCheckDemo } from './demos/CurrencyCheckDemo';
import { UnitCheckDemo } from './demos/UnitCheckDemo';
import { PostalCodeCheckDemo } from './demos/PostalCodeCheckDemo';
import { IdFormatCheckDemo } from './demos/IdFormatCheckDemo';
import { BooleanCheckDemo } from './demos/BooleanCheckDemo';
import { MaskingCheckDemo } from './demos/MaskingCheckDemo';
import { LengthTrimCheckDemo } from './demos/LengthTrimCheckDemo';

interface ValidatorStageProps {
  pattern: DataFormatPattern;
  onOpenGrid: () => void;
}

function renderDemoById(id: DataFormatId) {
  switch (id) {
    case 'datetime':
      return <DatetimeCheckDemo />;
    case 'date':
      return <DateCheckDemo />;
    case 'timezone':
      return <TimeZoneCheckDemo />;
    case 'phone':
      return <PhoneCheckDemo />;
    case 'email':
      return <EmailCheckDemo />;
    case 'currency':
      return <CurrencyCheckDemo />;
    case 'unit':
      return <UnitCheckDemo />;
    case 'postal-code':
      return <PostalCodeCheckDemo />;
    case 'id-format':
      return <IdFormatCheckDemo />;
    case 'boolean':
      return <BooleanCheckDemo />;
    case 'masking':
      return <MaskingCheckDemo />;
    case 'length-trim':
      return <LengthTrimCheckDemo />;
  }
}

export function ValidatorStage({ pattern, onOpenGrid }: ValidatorStageProps) {
  const [copiedRegex, setCopiedRegex] = useState(false);

  const handleCopyRegex = async () => {
    try {
      await navigator.clipboard.writeText(pattern.columnSpec.regexDisplay);
      setCopiedRegex(true);
      setTimeout(() => setCopiedRegex(false), 1600);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
      {/* Top Pattern Header Card */}
      <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-[#3182F6] px-2 py-0.5 font-mono text-xs font-bold text-white">
                #{pattern.number}
              </span>
              <span className="rounded-lg bg-[#E8F3FF] px-2.5 py-0.5 text-xs font-semibold text-[#3182F6]">
                {pattern.category}
              </span>
              <span className="rounded-lg bg-[#F2F4F6] px-2.5 py-0.5 font-mono text-xs font-medium text-[#4E5968]">
                {pattern.ruleSummary}
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2.5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#191F28]">
                {pattern.titleKo}
              </h2>
              <span className="text-sm font-semibold text-[#3182F6]">
                {pattern.titleEn}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#4E5968] leading-relaxed">
              {pattern.shortDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGrid}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] px-3 py-2 text-xs font-semibold text-[#4E5968] transition hover:bg-[#F2F4F6] hover:text-[#191F28]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            12종 한눈에 보기
          </button>
        </div>
      </div>

      {/* DB Column Spec & Normal/Error Comparison */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* DB Column Definition */}
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
              <Database className="h-4 w-4 text-[#3182F6]" />
              DB 컬럼 정의서 규격
            </div>
            <span className="rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-semibold text-[#4E5968]">
              {pattern.columnSpec.nullable}
            </span>
          </div>

          <dl className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5">
              <dt className="font-medium text-[#8B95A1]">컬럼명</dt>
              <dd className="font-mono font-semibold text-[#191F28]">
                {pattern.columnSpec.columnName}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5">
              <dt className="font-medium text-[#8B95A1]">권장 타입</dt>
              <dd className="font-mono font-semibold text-[#191F28]">
                {pattern.columnSpec.dbType}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3.5 py-2.5">
              <dt className="font-medium text-[#8B95A1]">저장 규칙</dt>
              <dd className="font-semibold text-[#3182F6] text-right">
                {pattern.columnSpec.formatRule}
              </dd>
            </div>
            <div className="rounded-xl bg-[#F9FAFB] px-3.5 py-2.5">
              <div className="flex items-center justify-between mb-1">
                <dt className="font-medium text-[#8B95A1]">검증 정규식</dt>
                <button
                  type="button"
                  onClick={handleCopyRegex}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-[#3182F6] hover:bg-[#E8F3FF] transition"
                >
                  {copiedRegex ? (
                    <>
                      <Check className="h-3 w-3" /> 복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> 복사
                    </>
                  )}
                </button>
              </div>
              <dd className="font-mono text-[11px] text-[#333D4B] break-all">
                {pattern.columnSpec.regexDisplay}
              </dd>
            </div>
          </dl>
        </div>

        {/* Reference Normal vs Error Highlight Card (Inspired by data_format_check.png) */}
        <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#191F28]">정상 데이터 vs 오류 데이터 대비</h3>
              <span className="text-[11px] font-medium text-[#8B95A1]">
                빨간 하이라이트 = 오류 행
              </span>
            </div>

            <div className="rounded-xl border border-[#E5E8EB] bg-[#F5F6F8] p-3 space-y-2">
              {pattern.samples.map((sample, index) => {
                const isInvalid = sample.status === 'invalid';
                return (
                  <div
                    key={`${sample.value}-${index}`}
                    className={`rounded-lg px-3 py-2 transition ${
                      isInvalid
                        ? 'bg-[#FFF0F1] text-[#F04452] border border-[#F04452]/20'
                        : 'bg-white/80 text-[#191F28] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-xs sm:text-sm font-semibold">
                        {sample.value}
                      </code>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                          isInvalid
                            ? 'bg-[#F04452]/10 text-[#F04452]'
                            : 'bg-[#E8FAF3] text-[#087452]'
                        }`}
                      >
                        {isInvalid ? '오류' : '정상'}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        isInvalid ? 'text-[#F04452]/90' : 'text-[#6B7684]'
                      }`}
                    >
                      {sample.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 text-center text-xs font-medium text-[#8B95A1]">
            기준 포맷: <span className="font-mono text-[#4E5968]">{pattern.ruleSummary}</span>
          </div>
        </div>
      </div>

      {/* Live Interactive Validator & Auto-fix Playground */}
      <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-[#191F28]">
            <SlidersHorizontal className="h-4 w-4 text-[#3182F6]" />
            실시간 입력 검증 &amp; 자동 보정 테스트
          </div>
          <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#3182F6]">
            라이브 검증
          </span>
        </div>
        {renderDemoById(pattern.id)}
      </div>

      {/* QA & Backend/Frontend Integration Checklist */}
      <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#191F28]">
          <ListChecks className="h-4 w-4 text-[#3182F6]" />
          QA &amp; 백엔드·프론트엔드 연동 체크포인트
        </div>
        <ul className="space-y-2">
          {pattern.qaChecklist.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 text-xs text-[#333D4B]"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E8F3FF] font-mono text-[10px] font-bold text-[#3182F6]">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
