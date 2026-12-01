import React from 'react';
import { DemoProps } from './types';

const SETTINGS = [
  { title: '알림 설정', value: '푸시 켜짐' },
  { title: '보안 및 인증', value: '생체 인증' },
  { title: '연결된 계좌', value: '토스뱅크 외 2건' },
];

export const HairlineDividerDemo: React.FC<DemoProps> = ({ mode, compact = false }) => {
  const isAfter = mode === 'after';

  if (compact) {
    return (
      <div className="w-full max-w-[168px] rounded-2xl bg-white p-3.5 shadow-sm border border-black/[0.04]">
        <div className="space-y-2">
          <div className="h-2 w-20 rounded-full bg-[#191F28]" />
          <div
            className={`w-full transition-all duration-500 ${
              isAfter ? 'h-[1px] bg-[#E5E8EB]' : 'h-[2.5px] bg-[#333D4B]'
            }`}
          />
          <div className="h-2 w-24 rounded-full bg-[#8B95A1]" />
          <div
            className={`w-full transition-all duration-500 ${
              isAfter ? 'h-[1px] bg-[#E5E8EB]' : 'h-[2.5px] bg-[#333D4B]'
            }`}
          />
          <div className="h-2 w-16 rounded-full bg-[#B0B8C1]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[360px] rounded-[24px] bg-white px-6 py-2 shadow-[0_6px_24px_rgba(25,31,40,0.06)] border border-black/[0.04]">
      <ul>
        {SETTINGS.map((item, idx) => (
          <li
            key={item.title}
            className={`flex items-center justify-between py-4 transition-all duration-500 ${
              idx < SETTINGS.length - 1
                ? isAfter
                  ? 'border-b border-[#F2F4F6]'
                  : 'border-b-2 border-[#4E5968]'
                : ''
            }`}
          >
            <span className="text-[15px] font-medium text-[#191F28]">{item.title}</span>
            <span className="text-[13px] text-[#8B95A1]">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
