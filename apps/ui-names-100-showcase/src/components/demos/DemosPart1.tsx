import React, { useState } from 'react';

export const DemoPart1: React.FC<{ num: number; interactive?: boolean }> = ({
  num,
  interactive = true,
}) => {
  const [clicked, setClicked] = useState(false);
  const [liked, setLiked] = useState(true);
  const [seg, setSeg] = useState(0);
  const [chip, setChip] = useState(0);
  const [toggle, setToggle] = useState(true);
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState(0);
  const [city, setCity] = useState('강릉');
  const [sliderVal, setSliderVal] = useState(55);
  const [qty, setQty] = useState(1);
  const [stars, setStars] = useState(4);
  const [day, setDay] = useState(10);
  const [textVal, setTextVal] = useState('안녕하세요');
  const [floatVal, setFloatVal] = useState('');
  const [otp, setOtp] = useState(['4', '8', '', '']);
  const [tags, setTags] = useState(['디자인', '개발']);
  const [agreeAll, setAgreeAll] = useState(true);
  const [step, setStep] = useState(2);

  switch (num) {
    case 1:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setClicked((v) => !v);
          }}
          className="rounded-full bg-[#F59E0B] px-5 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:bg-[#D97706] active:scale-95"
        >
          {clicked ? '진행 중!' : '시작하기'}
        </button>
      );
    case 2:
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setClicked((v) => !v);
          }}
          className="rounded-full border border-[#191F28] px-4 py-1.5 text-xs font-bold text-[#191F28] transition-colors hover:bg-[#191F28] hover:text-white dark:border-[#9CA3AF] dark:text-[#E5E7EB] dark:hover:bg-white dark:hover:text-[#191F28]"
        >
          {clicked ? '접기' : '더 보기'}
        </button>
      );
    case 3:
      return (
        <button
          type="button"
          aria-label="좋아요"
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-lg transition-transform active:scale-125 ${
            liked
              ? 'bg-[#F59E0B]/20 text-[#191F28] dark:text-[#FBBF24]'
              : 'bg-[#F2F4F6] text-[#9CA3AF] dark:bg-[#232732]'
          }`}
        >
          {liked ? '♥' : '♡'}
        </button>
      );
    case 4:
      return (
        <div className="relative h-16 w-24 rounded-xl border border-[#E5E8EB] bg-[#F9FAFB] p-2 dark:border-[#2C323D] dark:bg-[#20242C]">
          <div className="h-1.5 w-12 rounded bg-[#D1D6DB] dark:bg-[#374151]" />
          <div className="mt-1.5 h-1.5 w-16 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setClicked((v) => !v);
            }}
            className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-black text-white shadow transition-transform hover:scale-110"
          >
            {clicked ? '✓' : '+'}
          </button>
        </div>
      );
    case 5:
      return (
        <div className="flex items-center gap-2">
          <div className="relative h-14 w-12 rounded-lg border border-[#E5E8EB] bg-[#F9FAFB] dark:border-[#2C323D] dark:bg-[#20242C]">
            <span className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 rounded-full bg-[#F59E0B]" />
          </div>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="relative h-14 w-12 overflow-hidden rounded-lg border border-[#E5E8EB] bg-[#F9FAFB] dark:border-[#2C323D] dark:bg-[#20242C]">
            <span className="absolute inset-x-0 bottom-0 h-4 bg-[#F59E0B]" />
          </div>
        </div>
      );
    case 6:
      return (
        <div
          className="inline-flex rounded-full bg-[#F2F4F6] p-1 dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          {['일', '주', '월'].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setSeg(i)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                seg === i
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'text-[#6B7684] dark:text-[#9CA3AF]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      );
    case 7:
      return (
        <div className="flex flex-wrap justify-center gap-1" onClick={(e) => e.stopPropagation()}>
          {['전체', '디자인', '개발'].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setChip(i)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                chip === i
                  ? 'bg-[#191F28] text-white dark:bg-[#3182F6]'
                  : 'border border-[#D1D6DB] bg-white text-[#4E5968] dark:border-[#374151] dark:bg-[#232732] dark:text-[#D1D5DB]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      );
    case 8:
      return (
        <div className="flex items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            aria-label="토글"
            onClick={() => setToggle((v) => !v)}
            className={`h-5 w-9 rounded-full p-0.5 transition-colors ${
              toggle ? 'bg-[#F59E0B]' : 'bg-[#D1D6DB] dark:bg-[#374151]'
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                toggle ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <button
            type="button"
            aria-label="체크박스"
            onClick={() => setCheck((v) => !v)}
            className={`flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold transition ${
              check
                ? 'bg-[#F59E0B] text-white'
                : 'border border-[#D1D6DB] bg-white dark:border-[#374151] dark:bg-[#232732]'
            }`}
          >
            {check ? '✓' : ''}
          </button>
        </div>
      );
    case 9:
      return (
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-col gap-1">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setRadio(idx)}
                className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  radio === idx ? 'border-[#F59E0B]' : 'border-[#D1D6DB]'
                }`}
              >
                {radio === idx && <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="flex flex-col gap-1">
            {[true, true].map((_, idx) => (
              <span
                key={idx}
                className="flex h-4 w-4 items-center justify-center rounded bg-[#F59E0B] text-[10px] font-bold text-white"
              >
                ✓
              </span>
            ))}
          </div>
        </div>
      );
    case 10:
      return (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-lg border border-[#191F28] bg-white px-2 py-1 text-[11px] font-bold text-[#191F28] dark:border-[#4B5563] dark:bg-[#232732] dark:text-white"
          >
            <option value="부산">부산</option>
            <option value="강릉">강릉</option>
            <option value="제주">제주</option>
          </select>
          <span className="text-[10px] font-bold text-[#8B95A1]">vs</span>
          <div className="rounded-lg bg-[#F2F4F6] px-2 py-1 text-[10px] leading-tight dark:bg-[#232732]">
            <div className="text-[#9CA3AF]">제주</div>
            <div className="font-bold text-[#F59E0B]">{city}</div>
          </div>
        </div>
      );
    case 11:
      return (
        <div className="w-32 px-2" onClick={(e) => e.stopPropagation()}>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderVal}
            onChange={(e) => setSliderVal(Number(e.target.value))}
            className="w-full accent-[#F59E0B]"
          />
        </div>
      );
    case 12:
      return (
        <div className="relative h-2 w-28 rounded-full bg-[#E5E8EB] dark:bg-[#374151]">
          <div className="absolute left-[22%] right-[24%] h-full rounded-full bg-[#F59E0B]" />
          <span className="absolute left-[22%] top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F59E0B] bg-white shadow" />
          <span className="absolute right-[24%] top-1/2 h-4 w-4 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F59E0B] bg-white shadow" />
        </div>
      );
    case 13:
      return (
        <div
          className="inline-flex items-center gap-3 rounded-full border border-[#D1D6DB] bg-white px-3 py-1 text-xs font-bold dark:border-[#374151] dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span className="tabular-nums">{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)}>
            +
          </button>
        </div>
      );
    case 14:
      return (
        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStars(s)}
              className={`text-lg transition-transform hover:scale-110 ${
                s <= stars ? 'text-[#F59E0B]' : 'text-[#D1D6DB] dark:text-[#374151]'
              }`}
            >
              ★
            </button>
          ))}
        </div>
      );
    case 15:
      return (
        <div
          className="w-24 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white shadow-sm dark:border-[#374151] dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-3 bg-[#F59E0B]" />
          <div className="grid grid-cols-5 gap-1 p-1.5">
            {Array.from({ length: 15 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setDay(i + 1)}
                className={`h-2.5 rounded-full ${
                  day === i + 1
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#E5E8EB] hover:bg-[#D1D6DB] dark:bg-[#374151]'
                }`}
              />
            ))}
          </div>
        </div>
      );
    case 16:
      return (
        <div className="w-32" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            value={textVal}
            onChange={(e) => setTextVal(e.target.value)}
            className="w-full rounded-lg border-2 border-[#191F28] bg-white px-2.5 py-1 text-[11px] font-semibold outline-none focus:border-[#3182F6] dark:border-[#4B5563] dark:bg-[#232732]"
          />
        </div>
      );
    case 17:
      return (
        <div className="relative w-32" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            placeholder=" "
            value={floatVal}
            onChange={(e) => setFloatVal(e.target.value)}
            className="peer w-full rounded-lg border border-[#F59E0B] bg-white px-2.5 pb-1 pt-3 text-[11px] outline-none dark:bg-[#232732]"
          />
          <span className="pointer-events-none absolute -top-2 left-2 bg-white px-1 text-[9px] font-bold text-[#F59E0B] dark:bg-[#1E222B]">
            이메일
          </span>
        </div>
      );
    case 18:
      return (
        <input
          type="text"
          readOnly={!interactive}
          placeholder="이름을 입력하세요"
          onClick={(e) => e.stopPropagation()}
          className="w-32 rounded-lg border border-[#D1D6DB] bg-[#F9FAFB] px-2.5 py-1.5 text-[10px] text-[#6B7684] placeholder:text-[#9CA3AF] dark:border-[#374151] dark:bg-[#232732]"
        />
      );
    case 19:
      return (
        <div className="w-28 rounded-lg border border-[#D1D6DB] bg-white p-2 dark:border-[#374151] dark:bg-[#232732]">
          <div className="h-1.5 w-20 rounded bg-[#D1D6DB] dark:bg-[#4B5563]" />
          <div className="mt-1 h-1.5 w-16 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="mt-1 h-1.5 w-22 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          <div className="mt-1 text-right text-[8px] text-[#9CA3AF]">///</div>
        </div>
      );
    case 20:
      return (
        <div
          className="flex w-32 items-center gap-1.5 rounded-full bg-[#E5E8EB]/80 px-3 py-1.5 text-[11px] dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          <span>🔍</span>
          <input
            type="text"
            placeholder="검색"
            className="w-full bg-transparent text-[11px] outline-none"
          />
        </div>
      );
    case 21:
      return (
        <div className="w-28 space-y-1 text-left">
          <div className="rounded border border-[#191F28] bg-white px-2 py-0.5 text-[10px] font-bold dark:border-[#4B5563] dark:bg-[#232732]">
            서울 |
          </div>
          <div className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-semibold text-[#92400E]">
            서울특별시 강남구
          </div>
        </div>
      );
    case 22:
      return (
        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
          {otp.map((digit, i) => (
            <input
              key={i}
              maxLength={1}
              value={digit}
              onChange={(e) => {
                const next = [...otp];
                next[i] = e.target.value;
                setOtp(next);
              }}
              className={`h-8 w-6 rounded-md border text-center text-xs font-bold outline-none ${
                i === 2
                  ? 'border-[#F59E0B] bg-white dark:bg-[#232732]'
                  : 'border-[#191F28] bg-white dark:border-[#4B5563] dark:bg-[#232732]'
              }`}
            />
          ))}
        </div>
      );
    case 23:
      return (
        <div className="flex h-14 w-28 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#D1D6DB] bg-[#F9FAFB] text-sm text-[#6B7684] dark:border-[#4B5563] dark:bg-[#232732]">
          <span>↑</span>
          <span className="text-[9px] font-semibold">Drop file</span>
        </div>
      );
    case 24:
      return (
        <div className="w-32 text-left">
          <div className="rounded-lg border border-[#D1D6DB] bg-white px-2 py-1 dark:border-[#4B5563] dark:bg-[#232732]">
            <div className="h-1.5 w-10 rounded bg-[#191F28] dark:bg-white" />
          </div>
          <p className="mt-1 text-[9px] text-[#6B7684]">8자 이상 입력하세요</p>
        </div>
      );
    case 25:
      return (
        <div className="w-34 text-left">
          <div className="rounded-lg border-2 border-[#191F28] bg-white px-2 py-1 dark:border-[#F04452] dark:bg-[#232732]">
            <div className="h-1.5 w-14 rounded bg-[#191F28] dark:bg-white" />
          </div>
          <p className="mt-1 text-[9px] font-semibold text-[#F04452]">! 이메일 형식이 아니에요</p>
        </div>
      );
    case 26:
      return (
        <div className="w-28">
          <div className="h-10 rounded-lg border border-[#D1D6DB] bg-white p-1.5 dark:border-[#4B5563] dark:bg-[#232732]">
            <div className="h-1.5 w-16 rounded bg-[#E5E8EB] dark:bg-[#374151]" />
          </div>
          <div className="mt-0.5 text-right text-[9px] font-semibold tabular-nums text-[#8B95A1]">
            24 / 100
          </div>
        </div>
      );
    case 27:
      return (
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D1D6DB] bg-white px-2 py-1.5 dark:border-[#4B5563] dark:bg-[#232732]"
          onClick={(e) => e.stopPropagation()}
        >
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() =>
                setTags((prev) =>
                  prev.length > 1 ? prev.filter((item) => item !== t) : ['디자인', '개발']
                )
              }
              className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold text-[#92400E]"
            >
              {t} ×
            </button>
          ))}
        </div>
      );
    case 28:
      return (
        <div
          className="w-28 space-y-1 text-left text-[9px]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setAgreeAll((v) => !v)}
            className="flex items-center gap-1.5 font-bold"
          >
            <span
              className={`flex h-3.5 w-3.5 items-center justify-center rounded text-[9px] text-white ${
                agreeAll ? 'bg-[#F59E0B]' : 'bg-[#D1D6DB]'
              }`}
            >
              ✓
            </span>
            전체 동의
          </button>
          <div className="flex items-center gap-1.5 text-[#8B95A1]">
            <span className="h-3 w-3 rounded border border-[#D1D6DB]" /> 선택 약관
          </div>
        </div>
      );
    case 29:
      return (
        <div className="w-28 space-y-1.5">
          <div className="flex items-center gap-1.5 rounded-full bg-[#191F28] px-2.5 py-1 text-[9px] font-bold text-white">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" /> 카카오 시작
          </div>
          <div className="rounded-full border border-[#D1D6DB] bg-white py-1 text-center text-[9px] font-semibold dark:border-[#4B5563] dark:bg-[#232732]">
            이메일로 시작
          </div>
        </div>
      );
    case 30:
      return (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <button
                type="button"
                onClick={() => setStep(s)}
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                  s <= step
                    ? 'bg-[#F59E0B] text-white'
                    : 'bg-[#E5E8EB] text-[#8B95A1] dark:bg-[#374151]'
                }`}
              >
                {s}
              </button>
              {s < 3 && <span className="h-0.5 w-3 bg-[#E5E8EB] dark:bg-[#374151]" />}
            </React.Fragment>
          ))}
        </div>
      );
    default:
      return null;
  }
};
