export interface ValidationResult {
  valid: boolean;
  message: string;
  normalized?: string;
  details?: string;
}

/**
 * 01. Datetime Validator: YYYY-MM-DD HH:mm:ss
 */
export function validateDatetime(value: string): ValidationResult {
  const trimmed = value;
  const match = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(trimmed);
  if (!match) {
    return {
      valid: false,
      message: 'YYYY-MM-DD HH:mm:ss 형식이 아닙니다. (연도 4자리, 0 패딩, 초 단위 필수)',
    };
  }

  const [, yStr, mStr, dStr, hhStr, mmStr, ssStr] = match;
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const hh = Number(hhStr);
  const mm = Number(mmStr);
  const ss = Number(ssStr);

  const date = new Date(Date.UTC(y, m - 1, d));
  const isValidDate =
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d;

  if (!isValidDate || hh > 23 || mm > 59 || ss > 59) {
    return {
      valid: false,
      message: '존재하지 않는 날짜 또는 시간 범위입니다. (시 00~23, 분/초 00~59)',
    };
  }

  return {
    valid: true,
    message: '표준 DATETIME(YYYY-MM-DD HH:mm:ss) 규격을 충족합니다.',
    normalized: trimmed,
  };
}

export function fixDatetime(value: string): string {
  const s = value.trim().replace('T', ' ').replace(/[./]/g, '-');
  const match = /^(\d{2,4})-(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(s);
  if (!match) return value.trim();

  let y = Number(match[1]);
  if (match[1].length === 2) {
    y += 2000;
  }
  const m = Math.min(Math.max(Number(match[2]), 1), 12);
  const maxDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const d = Math.min(Math.max(Number(match[3]), 1), maxDay);
  const hh = Math.min(Number(match[4]), 23);
  const mm = Math.min(Number(match[5]), 59);
  const ss = Math.min(Number(match[6] ?? '0'), 59);

  const pad = (n: number) => String(n).padStart(2, '0');
  return `${y}-${pad(m)}-${pad(d)} ${pad(hh)}:${pad(mm)}:${pad(ss)}`;
}

/**
 * 02. Date Validator: YYYY-MM-DD (with Gregorian calendar & leap-year check)
 */
export function validateDate(value: string): ValidationResult {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return {
      valid: false,
      message: 'YYYY-MM-DD 형식(하이픈 구분, 8자리 숫자)이 아닙니다.',
    };
  }

  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);

  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return {
      valid: false,
      message: `${match[1]}년 ${m}월 ${d}일은 달력에 존재하지 않는 날짜입니다.`,
    };
  }

  return {
    valid: true,
    message: '달력 유효성을 통과한 표준 DATE(YYYY-MM-DD)입니다.',
    normalized: value,
  };
}

export function fixDate(value: string): string {
  const cleaned = value.trim().replace(/[./]/g, '-');
  let y = 0;
  let m = 0;
  let d = 0;

  const compact = /^(\d{4})(\d{2})(\d{2})$/.exec(cleaned);
  const separated = /^(\d{2,4})-(\d{1,2})-(\d{1,2})$/.exec(cleaned);

  if (compact) {
    y = Number(compact[1]);
    m = Number(compact[2]);
    d = Number(compact[3]);
  } else if (separated) {
    y = separated[1].length === 2 ? 2000 + Number(separated[1]) : Number(separated[1]);
    m = Number(separated[2]);
    d = Number(separated[3]);
  } else {
    return value.trim();
  }

  m = Math.min(Math.max(m, 1), 12);
  const maxDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  d = Math.min(Math.max(d, 1), maxDay);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/**
 * 03. Time Zone Validator: Explicit UTC (Z) or Offset (+HH:MM / -HH:MM)
 */
export function validateTimeZone(value: string): ValidationResult {
  const trimmed = value.trim();
  // Accepts HH:mmZ, HH:mm+09:00, HH:mm:ss+09:00, YYYY-MM-DDTHH:mm:ss+09:00, or labeled "09:00+09:00 (KST)"
  const strippedLabel = trimmed.replace(/\s*\((KST|UTC)\)\s*$/i, '');
  const tzRegex =
    /^(?:\d{4}-\d{2}-\d{2}T)?([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;

  const match = tzRegex.exec(strippedLabel);
  if (!match) {
    return {
      valid: false,
      message: '시간대 오프셋(Z 또는 +09:00 등)이 누락되었거나 형식이 잘못되었습니다.',
    };
  }

  const hh = Number(match[1]);
  const mm = Number(match[2]);
  const offsetStr = match[4];

  let offsetMinutes = 0;
  if (offsetStr !== 'Z') {
    const sign = offsetStr[0] === '-' ? -1 : 1;
    const [oh, om] = offsetStr.slice(1).split(':').map(Number);
    if (oh > 14 || (oh === 14 && om > 0)) {
      return {
        valid: false,
        message: '유효하지 않은 UTC 오프셋 범위입니다. (-12:00 ~ +14:00)',
      };
    }
    offsetMinutes = sign * (oh * 60 + om);
  }

  const totalUtcMin = ((hh * 60 + mm - offsetMinutes) % 1440 + 1440) % 1440;
  const totalKstMin = ((totalUtcMin + 9 * 60) % 1440 + 1440) % 1440;
  const fmt = (mins: number) =>
    `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

  return {
    valid: true,
    message: `명시적 시간대 오프셋 확인 완료 (UTC ${fmt(totalUtcMin)}Z = KST ${fmt(totalKstMin)}+09:00)`,
    normalized: strippedLabel,
    details: `UTC ${fmt(totalUtcMin)}Z ↔ KST ${fmt(totalKstMin)}+09:00`,
  };
}

export function fixTimeZone(value: string, target: 'KST' | 'UTC' = 'KST'): string {
  const trimmed = value.trim().replace(/\s*\((KST|UTC)\)\s*$/i, '');
  const bare = /^(?:\d{4}-\d{2}-\d{2}[T ])?(\d{1,2}):(\d{2})(?::(\d{2}))?(Z|[+-]\d{2}:\d{2})?$/.exec(
    trimmed
  );
  if (!bare) return '09:00+09:00';

  const hh = Math.min(Number(bare[1]), 23);
  const mm = Math.min(Number(bare[2]), 59);
  const currentOffset = bare[4];

  let utcMinutes = hh * 60 + mm;
  if (currentOffset && currentOffset !== 'Z') {
    const sign = currentOffset[0] === '-' ? -1 : 1;
    const [oh, om] = currentOffset.slice(1).split(':').map(Number);
    utcMinutes = hh * 60 + mm - sign * (oh * 60 + om);
  } else if (!currentOffset) {
    // Assume naive local Korean input is KST (+09:00) if converting to UTC, or keep HH:mm as KST
    utcMinutes = target === 'UTC' ? hh * 60 + mm - 540 : hh * 60 + mm - 540;
  }

  const norm = (m: number) => ((m % 1440) + 1440) % 1440;
  const fmt = (m: number) =>
    `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

  if (target === 'UTC') {
    return `${fmt(norm(utcMinutes))}Z`;
  }
  return `${fmt(norm(utcMinutes + 540))}+09:00`;
}

/**
 * 04. Phone Validator: 010-1234-5678 (optionally allowing raw 11 digits)
 */
export function validatePhone(value: string, allowRawDigits = false): ValidationResult {
  const hyphenRegex = /^01[016789]-\d{3,4}-\d{4}$/;
  const rawRegex = /^01[016789]\d{7,8}$/;

  if (hyphenRegex.test(value)) {
    return {
      valid: true,
      message: '표준 하이픈 포맷(010-1234-5678) 전화번호입니다.',
      normalized: value,
    };
  }

  if (allowRawDigits && rawRegex.test(value)) {
    return {
      valid: true,
      message: '숫자 전용 저장 규격(10~11자리)을 충족합니다.',
      normalized: fixPhone(value),
    };
  }

  return {
    valid: false,
    message: allowRawDigits
      ? '유효한 휴대폰 번호(010-1234-5678 또는 11자리 숫자)가 아닙니다.'
      : '표준 하이픈 포맷(010-XXXX-XXXX)과 일치하지 않습니다.',
  };
}

export function fixPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return value.trim();
}

/**
 * 05. Email Validator: local@domain.tld
 */
export function validateEmail(value: string): ValidationResult {
  if (/\s/.test(value)) {
    return {
      valid: false,
      message: '이메일 주소에 공백이 포함되어 있습니다.',
    };
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value) || value.includes('..')) {
    return {
      valid: false,
      message: '유효한 도메인(.com 등 최상위 도메인 포함)이 아닙니다.',
    };
  }
  return {
    valid: true,
    message: '아이디@도메인 형식 검증을 통과했습니다.',
    normalized: value.toLowerCase(),
  };
}

export function fixEmail(value: string): string {
  const noSpace = value.replace(/\s+/g, '').toLowerCase();
  if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+$/.test(noSpace)) {
    return `${noSpace}.com`;
  }
  return noSpace;
}

/**
 * 06. Currency Validator: 천 단위 콤마 + 통화 표기 (e.g., 12,000 KRW / 12,000원)
 */
export function validateCurrency(value: string): ValidationResult {
  const trimmed = value.trim();
  const krwRegex = /^(\d{1,3}(?:,\d{3})*|\d{1,3})(?:\sKRW|원)$/;
  if (!krwRegex.test(trimmed)) {
    if (/^\d+\.\d+$/.test(trimmed)) {
      return {
        valid: false,
        message: 'KRW 금액에 불필요한 소수점(.0)과 콤마/통화 단위가 누락되었습니다.',
      };
    }
    return {
      valid: false,
      message: '천 단위 콤마와 통화 표기(KRW 또는 원)가 필요합니다. (예: 12,000 KRW)',
    };
  }
  return {
    valid: true,
    message: 'KRW 천 단위 콤마 및 통화 표기 규격을 준수합니다.',
    normalized: trimmed,
  };
}

export function fixCurrency(value: string, suffix: 'KRW' | '원' = 'KRW'): string {
  const numericStr = value.replace(/[^0-9.]/g, '');
  const parsed = Number(numericStr);
  if (!Number.isFinite(parsed) || numericStr === '') return '0 KRW';
  const rounded = Math.round(parsed);
  const formatted = new Intl.NumberFormat('ko-KR').format(rounded);
  return suffix === '원' ? `${formatted}원` : `${formatted} KRW`;
}

/**
 * 07. Unit Validator: 숫자 + 명시적 단위 (%, 명, 건, kg 등)
 */
export function validateUnit(value: string, allowedUnits = ['%', '명', '건', '원', 'kg', 'cm']): ValidationResult {
  const trimmed = value.trim();
  const escaped = allowedUnits.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const unitRegex = new RegExp(`^-?\\d{1,3}(?:,\\d{3})*(?:\\.\\d+)?(?:${escaped})$`);
  const plainNumberRegex = /^-?\d+(?:\.\d+)?$/;

  if (plainNumberRegex.test(trimmed)) {
    return {
      valid: false,
      message: `단위(${allowedUnits.slice(0, 3).join(', ')} 등)가 누락되어 의미 해석이 불명확합니다.`,
    };
  }
  if (!unitRegex.test(trimmed)) {
    return {
      valid: false,
      message: `허용된 단위 표기(${allowedUnits.join(', ')}) 형식이 아닙니다.`,
    };
  }
  return {
    valid: true,
    message: '수치와 단위가 함께 명시된 올바른 표기입니다.',
    normalized: trimmed,
  };
}

export function fixUnit(value: string, unit = '%'): string {
  const numMatch = /-?\d+(?:,\d{3})*(?:\.\d+)?/.exec(value.trim());
  if (!numMatch) return `0${unit}`;
  return `${numMatch[0]}${unit}`;
}

/**
 * 08. Postal Code Validator: 5-digit string preserving leading zeros (01234)
 */
export function validatePostalCode(value: string): ValidationResult {
  if (/^\d{1,4}$/.test(value)) {
    return {
      valid: false,
      message: '선행 0이 유실된 5자리 미만 숫자입니다. DB 컬럼을 VARCHAR(5)/CHAR(5)로 저장해야 합니다.',
    };
  }
  if (!/^\d{5}$/.test(value)) {
    return {
      valid: false,
      message: '대한민국 5자리 새 우편번호(숫자 5자리) 규격이 아닙니다.',
    };
  }
  return {
    valid: true,
    message: '선행 0이 보존된 5자리 문자열 우편번호입니다.',
    normalized: value,
  };
}

export function fixPostalCode(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 5);
  if (!digits) return '00000';
  return digits.padStart(5, '0');
}

/**
 * 09. ID Format Validator: PREFIX-YYYYMMDD-NNNN
 */
export function validateIdFormat(value: string, expectedPrefix = 'ORD'): ValidationResult {
  const regex = new RegExp(`^${expectedPrefix}-(\\d{4})(\\d{2})(\\d{2})-(\\d{4})$`);
  const match = regex.exec(value);
  if (!match) {
    return {
      valid: false,
      message: `${expectedPrefix}-YYYYMMDD-0000 형식(접두어 + 8자리 날짜 + 4자리 0패딩 시퀀스)이 아닙니다.`,
    };
  }

  const datePart = `${match[1]}-${match[2]}-${match[3]}`;
  if (!validateDate(datePart).valid) {
    return {
      valid: false,
      message: `ID 내부의 날짜 구간(${match[1]}${match[2]}${match[3]})이 유효한 달력 날짜가 아닙니다.`,
    };
  }

  return {
    valid: true,
    message: '접두어·발급일자·고정 자릿수가 모두 일치하는 표준 식별자입니다.',
    normalized: value,
  };
}

export function fixIdFormat(value: string, prefix = 'ORD', fallbackDate = '20261126'): string {
  const upper = value.trim().toUpperCase();
  const fullMatch = /^([A-Z]{2,5})[-_]?(\d{8})[-_]?(\d{1,6})$/.exec(upper);
  if (fullMatch) {
    const seq = fullMatch[3].slice(-4).padStart(4, '0');
    return `${prefix}-${fullMatch[2]}-${seq}`;
  }
  const shortMatch = /(\d+)$/.exec(upper);
  const seq = (shortMatch ? shortMatch[1] : '1').slice(-4).padStart(4, '0');
  return `${prefix}-${fallbackDate}-${seq}`;
}

/**
 * 10. Boolean Validator: Enforce single canonical representation (Y/N or true/false)
 */
export type BooleanStyle = 'Y/N' | 'true/false';

export function validateBooleanColumn(values: string[], style: BooleanStyle): ValidationResult {
  const allowed = style === 'Y/N' ? new Set(['Y', 'N']) : new Set(['true', 'false']);
  const invalidItems = values.filter((v) => !allowed.has(v));

  if (invalidItems.length > 0) {
    return {
      valid: false,
      message: `${style} 규격과 다른 혼용 값(${invalidItems.join(', ')})이 감지되었습니다.`,
    };
  }

  return {
    valid: true,
    message: `모든 행이 ${style} 단일 상태 규격으로 통일되어 있습니다.`,
    normalized: values.join(' / '),
  };
}

export function fixBooleanValue(value: string, style: BooleanStyle): string {
  const v = value.trim().toLowerCase();
  const truthy = new Set(['y', 'yes', 'true', '1', 'on', '사용', '활성']);
  const falsy = new Set(['n', 'no', 'false', '0', 'off', '미사용', '비활성']);

  if (truthy.has(v)) return style === 'Y/N' ? 'Y' : 'true';
  if (falsy.has(v)) return style === 'Y/N' ? 'N' : 'false';
  return style === 'Y/N' ? 'N' : 'false';
}

/**
 * 11. Masking Validator & Masker: Phone, Email, Name PII masking
 */
export function validateMasking(value: string, type: 'phone' | 'email' | 'name'): ValidationResult {
  const trimmed = value.trim();
  if (type === 'phone') {
    if (/^01[016789]-\*{3,4}-\d{4}$/.test(trimmed)) {
      return { valid: true, message: '휴대폰 가운데 자리가 안전하게 마스킹되었습니다.', normalized: trimmed };
    }
    return {
      valid: false,
      message: '휴대폰 번호 가운데 4자리가 마스킹(010-****-5678)되지 않았습니다.',
    };
  }

  if (type === 'email') {
    if (/^[^@\s*]{1,3}\*+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
      return { valid: true, message: '이메일 아이디 일부가 안전하게 마스킹되었습니다.', normalized: trimmed };
    }
    return {
      valid: false,
      message: '이메일 로컬 파트가 마스킹(tes***@qa.com)되지 않았습니다.',
    };
  }

  if (/^[가-힣a-zA-Z]\*+[가-힣a-zA-Z]?$/.test(trimmed)) {
    return { valid: true, message: '성명 마스킹 규격을 충족합니다.', normalized: trimmed };
  }
  return {
    valid: false,
    message: '성명 가운데 글자 마스킹(예: 홍*동)이 적용되지 않았습니다.',
  };
}

export function applyMasking(value: string, type: 'phone' | 'email' | 'name'): string {
  const trimmed = value.trim();
  if (type === 'phone') {
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length === 11) {
      return `${digits.slice(0, 3)}-****-${digits.slice(7)}`;
    }
    if (digits.length === 10) {
      return `${digits.slice(0, 3)}-***-${digits.slice(6)}`;
    }
    return trimmed.replace(/-\d{3,4}-/, '-****-');
  }

  if (type === 'email') {
    const [local, domain] = trimmed.split('@');
    if (!local || !domain) return trimmed;
    const visible = local.slice(0, Math.min(3, Math.max(1, local.length - 1)));
    const maskedCount = Math.max(3, local.length - visible.length);
    return `${visible}${'*'.repeat(maskedCount)}@${domain}`;
  }

  if (trimmed.length <= 1) return '*';
  if (trimmed.length === 2) return `${trimmed[0]}*`;
  return `${trimmed[0]}${'*'.repeat(trimmed.length - 2)}${trimmed[trimmed.length - 1]}`;
}

/**
 * 12. Length & Trim Validator: No leading/trailing whitespace & length bounds
 */
export function validateLengthTrim(
  value: string,
  minLength = 2,
  maxLength = 20
): ValidationResult {
  const hasLeadingOrTrailing = value !== value.trim();
  const hasConsecutiveSpaces = /\s{2,}/.test(value.trim());

  if (hasLeadingOrTrailing) {
    return {
      valid: false,
      message: `앞뒤 불필요한 공백이 포함되어 있습니다. (원본 길이 ${value.length}자 → Trim 후 ${value.trim().length}자)`,
    };
  }
  if (hasConsecutiveSpaces) {
    return {
      valid: false,
      message: '문자열 내부에 연속 공백이 포함되어 있습니다.',
    };
  }

  const len = [...value].length;
  if (len < minLength || len > maxLength) {
    return {
      valid: false,
      message: `허용 글자 수(${minLength}~${maxLength}자)를 벗어났습니다. (현재 ${len}자)`,
    };
  }

  return {
    valid: true,
    message: `앞뒤 공백 없음 · 글자 수(${len}자 / 최대 ${maxLength}자) 규격을 충족합니다.`,
    normalized: value,
  };
}

export function fixLengthTrim(value: string, maxLength = 20): string {
  const collapsed = value.trim().replace(/\s+/g, ' ');
  return [...collapsed].slice(0, maxLength).join('');
}
