export type DataFormatId =
  | 'datetime'
  | 'date'
  | 'timezone'
  | 'phone'
  | 'email'
  | 'currency'
  | 'unit'
  | 'postal-code'
  | 'id-format'
  | 'boolean'
  | 'masking'
  | 'length-trim';

export type FormatCategory = '날짜 · 시간' | '연락처 · 계정' | '수치 · 단위' | '식별 · 상태 · 보안';

export interface FormatSampleRow {
  value: string;
  status: 'valid' | 'invalid';
  note: string;
}

export interface DataFormatPattern {
  id: DataFormatId;
  number: string;
  titleKo: string;
  titleEn: string;
  ruleSummary: string;
  category: FormatCategory;
  shortDescription: string;
  columnSpec: {
    columnName: string;
    dbType: string;
    nullable: 'NOT NULL' | 'NULL 허용';
    formatRule: string;
    regexDisplay: string;
  };
  samples: FormatSampleRow[];
  qaChecklist: string[];
  tsSnippet: string;
  jsSnippet: string;
}

export const DATA_FORMAT_PATTERNS: DataFormatPattern[] = [
  {
    id: 'datetime',
    number: '01',
    titleKo: '날짜 · 시간',
    titleEn: 'Datetime',
    ruleSummary: 'YYYY-MM-DD HH:mm:ss',
    category: '날짜 · 시간',
    shortDescription: '4자리 연도, 0 패딩, 24시간제 초 단위까지 일관되게 저장합니다.',
    columnSpec: {
      columnName: 'created_at',
      dbType: 'DATETIME(0) / VARCHAR(19)',
      nullable: 'NOT NULL',
      formatRule: 'YYYY-MM-DD HH:mm:ss',
      regexDisplay: '^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$',
    },
    samples: [
      { value: '2026-11-26 09:21:29', status: 'valid', note: '표준 4자리 연도 + 0 패딩 + 초 단위 포함' },
      { value: '26/11/26 9:21', status: 'invalid', note: '2자리 연도, 슬래시(/) 구분자, 시/초 누락' },
    ],
    qaChecklist: [
      '연도 2자리(26)와 슬래시(/) 입력 시 2026-11-26 형식으로 정규화되는지 확인',
      '09시처럼 한 자리 시(Hour)에 선행 0이 누락되지 않는지 검증',
      '24:00:00 또는 25:10:00 같은 범위 초과 시각 차단 여부 확인',
    ],
    tsSnippet: `export interface DatetimeResult {
  valid: boolean;
  message: string;
}

export function validateDatetime(value: string): DatetimeResult {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2}) (\\d{2}):(\\d{2}):(\\d{2})$/.exec(value);
  if (!match) {
    return { valid: false, message: 'YYYY-MM-DD HH:mm:ss 형식이 아닙니다.' };
  }

  const [, y, m, d, hh, mm, ss] = match.map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const validDate =
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d;

  if (!validDate || hh > 23 || mm > 59 || ss > 59) {
    return { valid: false, message: '존재하지 않는 날짜 또는 시간입니다.' };
  }

  return { valid: true, message: '표준 DATETIME 형식입니다.' };
}

export function formatDatetime(input: Date | string): string {
  const date = typeof input === 'string' ? new Date(input) : input;
  const pad = (n: number): string => String(n).padStart(2, '0');
  return \`\${date.getFullYear()}-\${pad(date.getMonth() + 1)}-\${pad(date.getDate())} \${pad(
    date.getHours()
  )}:\${pad(date.getMinutes())}:\${pad(date.getSeconds())}\`;
}`,
    jsSnippet: `export function validateDatetime(value) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2}) (\\d{2}):(\\d{2}):(\\d{2})$/.exec(value);
  if (!match) {
    return { valid: false, message: 'YYYY-MM-DD HH:mm:ss 형식이 아닙니다.' };
  }

  const [, y, m, d, hh, mm, ss] = match.map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const validDate =
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d;

  if (!validDate || hh > 23 || mm > 59 || ss > 59) {
    return { valid: false, message: '존재하지 않는 날짜 또는 시간입니다.' };
  }

  return { valid: true, message: '표준 DATETIME 형식입니다.' };
}

export function formatDatetime(input) {
  const date = typeof input === 'string' ? new Date(input) : input;
  const pad = (n) => String(n).padStart(2, '0');
  return \`\${date.getFullYear()}-\${pad(date.getMonth() + 1)}-\${pad(date.getDate())} \${pad(
    date.getHours()
  )}:\${pad(date.getMinutes())}:\${pad(date.getSeconds())}\`;
}`,
  },
  {
    id: 'date',
    number: '02',
    titleKo: '날짜',
    titleEn: 'Date',
    ruleSummary: 'YYYY-MM-DD',
    category: '날짜 · 시간',
    shortDescription: '정규식 형식뿐만 아니라 2월 30일·윤년 등 실제 달력 존재 여부를 검증합니다.',
    columnSpec: {
      columnName: 'birth_date',
      dbType: 'DATE / CHAR(10)',
      nullable: 'NOT NULL',
      formatRule: 'ISO 8601 (YYYY-MM-DD)',
      regexDisplay: '^\\d{4}-\\d{2}-\\d{2}$',
    },
    samples: [
      { value: '2026-02-28', status: 'valid', note: '2026년 2월 말일(평년) 정상 통과' },
      { value: '2026-02-30', status: 'invalid', note: '정규식은 통과하지만 달력에 존재하지 않는 날짜' },
    ],
    qaChecklist: [
      '정규표현식만 검사해 2026-02-30, 2026-04-31이 통과되는 버그 방지',
      '윤년(2024-02-29 통과)과 평년(2026-02-29 실패) 경계값 테스트',
      'Date 객체 타임존 롤오버 없이 입력 연/월/일과 UTC 분해값이 일치하는지 비교',
    ],
    tsSnippet: `export function validateCalendarDate(value: string): boolean {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}`,
    jsSnippet: `export function validateCalendarDate(value) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}`,
  },
  {
    id: 'timezone',
    number: '03',
    titleKo: '시간대',
    titleEn: 'Time Zone',
    ruleSummary: 'UTC · KST(+09:00)',
    category: '날짜 · 시간',
    shortDescription: 'UTC(Z)와 KST(+09:00) 오프셋을 명시해 서버·클라이언트 간 9시간 시차 버그를 막습니다.',
    columnSpec: {
      columnName: 'scheduled_at_tz',
      dbType: 'TIMESTAMPTZ / VARCHAR(25)',
      nullable: 'NOT NULL',
      formatRule: 'UTC(Z) 또는 +09:00 명시',
      regexDisplay: '(Z|[+-](?:[01]\\d|2[0-3]):[0-5]\\d)$',
    },
    samples: [
      { value: '09:00+09:00 (KST)', status: 'valid', note: '한국 표준시 +09:00 오프셋 명시' },
      { value: '00:00Z (UTC)', status: 'valid', note: '협정세계시 Z(UTC+0) 기준 동일 시각' },
      { value: '09:00:00', status: 'invalid', note: '시간대 오프셋 누락으로 UTC/KST 해석 모호' },
    ],
    qaChecklist: [
      'API 응답에 Z 또는 +09:00 오프셋이 누락된 Naive 문자열이 섞이지 않는지 점검',
      'UTC 00:00Z와 KST 09:00+09:00이 동일 시점으로 정규화되는지 확인',
      '자정 전후(00:00~08:59 KST) UTC 변환 시 전날 날짜로 이동하는 경계 검증',
    ],
    tsSnippet: `export function hasExplicitTimeZone(isoString: string): boolean {
  return /^(?:\\d{4}-\\d{2}-\\d{2}T)?\\d{2}:\\d{2}(?::\\d{2})?(?:Z|[+-](?:[01]\\d|2[0-3]):[0-5]\\d)$/.test(
    isoString.trim()
  );
}

export function toKstAndUtcPair(isoTimestamp: string): { utc: string; kst: string } {
  const ms = Date.parse(isoTimestamp);
  if (Number.isNaN(ms)) {
    throw new Error('유효한 ISO-8601 타임스탬프가 아닙니다.');
  }

  const utcDate = new Date(ms);
  const kstDate = new Date(ms + 9 * 60 * 60 * 1000);
  const pad = (n: number): string => String(n).padStart(2, '0');

  return {
    utc: \`\${pad(utcDate.getUTCHours())}:\${pad(utcDate.getUTCMinutes())}Z\`,
    kst: \`\${pad(kstDate.getUTCHours())}:\${pad(kstDate.getUTCMinutes())}+09:00\`,
  };
}`,
    jsSnippet: `export function hasExplicitTimeZone(isoString) {
  return /^(?:\\d{4}-\\d{2}-\\d{2}T)?\\d{2}:\\d{2}(?::\\d{2})?(?:Z|[+-](?:[01]\\d|2[0-3]):[0-5]\\d)$/.test(
    isoString.trim()
  );
}

export function toKstAndUtcPair(isoTimestamp) {
  const ms = Date.parse(isoTimestamp);
  if (Number.isNaN(ms)) {
    throw new Error('유효한 ISO-8601 타임스탬프가 아닙니다.');
  }

  const utcDate = new Date(ms);
  const kstDate = new Date(ms + 9 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, '0');

  return {
    utc: \`\${pad(utcDate.getUTCHours())}:\${pad(utcDate.getUTCMinutes())}Z\`,
    kst: \`\${pad(kstDate.getUTCHours())}:\${pad(kstDate.getUTCMinutes())}+09:00\`,
  };
}`,
  },
  {
    id: 'phone',
    number: '04',
    titleKo: '전화번호',
    titleEn: 'Phone',
    ruleSummary: '010-1234-5678',
    category: '연락처 · 계정',
    shortDescription: '하이픈 포함 표준 표기(3-4-4)와 숫자 전용 저장 규칙의 불일치를 검증합니다.',
    columnSpec: {
      columnName: 'mobile_no',
      dbType: 'VARCHAR(13)',
      nullable: 'NOT NULL',
      formatRule: '010-XXXX-XXXX (하이픈 통일)',
      regexDisplay: '^01[016789]-\\d{3,4}-\\d{4}$',
    },
    samples: [
      { value: '010-1234-5678', status: 'valid', note: '표준 하이픈 포맷 (3-4-4)' },
      { value: '01012345678', status: 'valid', note: '숫자 전용 저장 정책 선택 시 허용' },
      { value: '010-123-45678', status: 'invalid', note: '잘못된 자릿수 분할(3-3-5)' },
    ],
    qaChecklist: [
      'DB는 숫자 11자리, UI는 하이픈 포맷일 때 저장/조회 시 변환 규칙 일치 확인',
      '010-123-45678처럼 끝자리가 5자리인 잘못된 그룹핑 차단',
      '복사 붙여넣기 시 공백·괄호·국가번호(+82) 제거 정규화 지원',
    ],
    tsSnippet: `export function validatePhoneNumber(
  value: string,
  allowDigitsOnly = false
): boolean {
  if (/^01[016789]-\\d{3,4}-\\d{4}$/.test(value)) return true;
  if (allowDigitsOnly && /^01[016789]\\d{7,8}$/.test(value)) return true;
  return false;
}

export function formatPhoneNumber(raw: string): string {
  const digits = raw.replace(/\\D/g, '');
  if (digits.length === 11) {
    return \`\${digits.slice(0, 3)}-\${digits.slice(3, 7)}-\${digits.slice(7)}\`;
  }
  if (digits.length === 10) {
    return \`\${digits.slice(0, 3)}-\${digits.slice(3, 6)}-\${digits.slice(6)}\`;
  }
  return raw;
}`,
    jsSnippet: `export function validatePhoneNumber(value, allowDigitsOnly = false) {
  if (/^01[016789]-\\d{3,4}-\\d{4}$/.test(value)) return true;
  if (allowDigitsOnly && /^01[016789]\\d{7,8}$/.test(value)) return true;
  return false;
}

export function formatPhoneNumber(raw) {
  const digits = raw.replace(/\\D/g, '');
  if (digits.length === 11) {
    return \`\${digits.slice(0, 3)}-\${digits.slice(3, 7)}-\${digits.slice(7)}\`;
  }
  if (digits.length === 10) {
    return \`\${digits.slice(0, 3)}-\${digits.slice(3, 6)}-\${digits.slice(6)}\`;
  }
  return raw;
}`,
  },
  {
    id: 'email',
    number: '05',
    titleKo: '이메일',
    titleEn: 'Email',
    ruleSummary: '아이디@도메인',
    category: '연락처 · 계정',
    shortDescription: '로컬 파트, @ 구분자, 최상위 도메인(.com 등)과 공백 유입 여부를 점검합니다.',
    columnSpec: {
      columnName: 'user_email',
      dbType: 'VARCHAR(254)',
      nullable: 'NOT NULL',
      formatRule: '아이디@도메인.TLD (소문자 정규화)',
      regexDisplay: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    },
    samples: [
      { value: 'test01@qa.com', status: 'valid', note: '유효한 로컬 파트와 TLD 포함 도메인' },
      { value: 'test01@qa', status: 'invalid', note: '최상위 도메인(.com 등) 누락' },
    ],
    qaChecklist: [
      'TLD가 누락된 test01@qa 형태가 클라이언트/서버에서 모두 거부되는지 확인',
      '앞뒤 공백이나 중간 스페이스 입력 시 Trim 및 에러 피드백 처리',
      '대소문자 혼용 입력(Test01@QA.com) 시 중복 가입 방지를 위해 소문자 통일',
    ],
    tsSnippet: `export function validateEmail(email: string): boolean {
  if (/\\s/.test(email) || email.includes('..')) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/.test(email);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}`,
    jsSnippet: `export function validateEmail(email) {
  if (/\\s/.test(email) || email.includes('..')) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/.test(email);
}

export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}`,
  },
  {
    id: 'currency',
    number: '06',
    titleKo: '금액',
    titleEn: 'Currency',
    ruleSummary: '천 단위 콤마 · 원',
    category: '수치 · 단위',
    shortDescription: '원화(KRW) 표시 시 천 단위 콤마, 통화 표기, 불필요한 소수점(.0) 제거를 검증합니다.',
    columnSpec: {
      columnName: 'payment_amount',
      dbType: 'BIGINT (UI: 12,000 KRW)',
      nullable: 'NOT NULL',
      formatRule: '천 단위 콤마 + KRW/원 (소수점 금지)',
      regexDisplay: '^(\\d{1,3}(?:,\\d{3})*|\\d{1,3})(?:\\sKRW|원)$',
    },
    samples: [
      { value: '12,000 KRW', status: 'valid', note: '천 단위 콤마 + 통화 코드(KRW) 표기' },
      { value: '12000.0', status: 'invalid', note: '부동소수점(.0) 노출 및 콤마/통화 단위 누락' },
    ],
    qaChecklist: [
      'DB DECIMAL/FLOAT 응답(12000.0)이 UI에 그대로 노출되지 않는지 확인',
      '원화(KRW) 결제 금액은 소수점을 버리거나 정수(BIGINT)로 관리',
      '0원, 음수 환불 금액(-12,000 KRW) 및 콤마 그룹핑 오류 체크',
    ],
    tsSnippet: `export function validateKrwDisplay(value: string): boolean {
  return /^(\\d{1,3}(?:,\\d{3})*|\\d{1,3})(?:\\sKRW|원)$/.test(value.trim());
}

export function formatKrwCurrency(
  amount: number | string,
  unit: 'KRW' | '원' = 'KRW'
): string {
  const numeric = typeof amount === 'number'
    ? amount
    : Number(String(amount).replace(/[^0-9.-]/g, ''));

  if (!Number.isFinite(numeric)) return unit === '원' ? '0원' : '0 KRW';

  const formatted = new Intl.NumberFormat('ko-KR').format(Math.round(numeric));
  return unit === '원' ? \`\${formatted}원\` : \`\${formatted} KRW\`;
}`,
    jsSnippet: `export function validateKrwDisplay(value) {
  return /^(\\d{1,3}(?:,\\d{3})*|\\d{1,3})(?:\\sKRW|원)$/.test(value.trim());
}

export function formatKrwCurrency(amount, unit = 'KRW') {
  const numeric = typeof amount === 'number'
    ? amount
    : Number(String(amount).replace(/[^0-9.-]/g, ''));

  if (!Number.isFinite(numeric)) return unit === '원' ? '0원' : '0 KRW';

  const formatted = new Intl.NumberFormat('ko-KR').format(Math.round(numeric));
  return unit === '원' ? \`\${formatted}원\` : \`\${formatted} KRW\`;
}`,
  },
  {
    id: 'unit',
    number: '07',
    titleKo: '단위 표기',
    titleEn: 'Unit',
    ruleSummary: '% · 명 단위 누락',
    category: '수치 · 단위',
    shortDescription: '비율(%), 인원(명), 건수(건) 등 도메인 단위가 누락되어 숫자가 오해되지 않게 검증합니다.',
    columnSpec: {
      columnName: 'discount_rate / headcount',
      dbType: 'DECIMAL(5,2) / INT',
      nullable: 'NOT NULL',
      formatRule: '표시 시 %, 명 등 단위 결합 필수',
      regexDisplay: '^-?\\d{1,3}(?:,\\d{3})*(?:\\.\\d+)?(?:%|명|건|kg)$',
    },
    samples: [
      { value: '12.5%', status: 'valid', note: '백분율 기호(%) 명시' },
      { value: '12.5', status: 'invalid', note: '단위 누락 (12.5%인지 12.5원인지 불명확)' },
      { value: '3명', status: 'valid', note: '인원 단위(명) 명시' },
      { value: '3', status: 'invalid', note: '단위 누락' },
    ],
    qaChecklist: [
      '백엔드가 0.125(비율)를 주는지 12.5(퍼센트)를 주는지 계약(Spec) 일치 확인',
      '테이블 컬럼 헤더에 단위가 없다면 셀 값에 %, 명 단위를 반드시 결합',
      '숫자만 노출될 경우 소수점 자리수 및 반올림 정책 일관성 검증',
    ],
    tsSnippet: `export function validateUnitDisplay(
  value: string,
  allowedUnits: string[] = ['%', '명', '건', 'kg']
): boolean {
  const escaped = allowedUnits
    .map((u) => u.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'))
    .join('|');
  const pattern = new RegExp(\`^-?\\\\d{1,3}(?:,\\\\d{3})*(?:\\\\.\\\\d+)?(?:\${escaped})$\`);
  return pattern.test(value.trim());
}

export function attachUnit(value: number | string, unit: string): string {
  const cleaned = String(value).replace(/[^0-9.-]/g, '');
  if (!cleaned) return \`0\${unit}\`;
  return \`\${cleaned}\${unit}\`;
}`,
    jsSnippet: `export function validateUnitDisplay(value, allowedUnits = ['%', '명', '건', 'kg']) {
  const escaped = allowedUnits
    .map((u) => u.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'))
    .join('|');
  const pattern = new RegExp(\`^-?\\\\d{1,3}(?:,\\\\d{3})*(?:\\\\.\\\\d+)?(?:\${escaped})$\`);
  return pattern.test(value.trim());
}

export function attachUnit(value, unit) {
  const cleaned = String(value).replace(/[^0-9.-]/g, '');
  if (!cleaned) return \`0\${unit}\`;
  return \`\${cleaned}\${unit}\`;
}`,
  },
  {
    id: 'postal-code',
    number: '08',
    titleKo: '우편번호',
    titleEn: 'Postal Code',
    ruleSummary: '5자리 숫자',
    category: '식별 · 상태 · 보안',
    shortDescription: '0으로 시작하는 서울/경기 우편번호가 정수(INT) 캐스팅으로 앞자리가 잘리지 않게 보호합니다.',
    columnSpec: {
      columnName: 'zip_code',
      dbType: 'CHAR(5) / VARCHAR(5)',
      nullable: 'NOT NULL',
      formatRule: '선행 0 보존 5자리 문자열',
      regexDisplay: '^\\d{5}$',
    },
    samples: [
      { value: '01234', status: 'valid', note: '선행 0이 보존된 5자리 문자열' },
      { value: '1234', status: 'invalid', note: 'INT 형변환·엑셀 숫자 저장으로 선행 0 유실' },
    ],
    qaChecklist: [
      'DB 컬럼 타입이 INT가 아닌 CHAR(5) 또는 VARCHAR(5)로 정의되었는지 확인',
      'CSV/엑셀 다운로드 및 업로드 시 01234가 1234로 변환되지 않는지 테스트',
      '구 6자리 우편번호(123-456) 유입 차단 여부 확인',
    ],
    tsSnippet: `export function validatePostalCode(zipCode: string): boolean {
  return /^\\d{5}$/.test(zipCode);
}

export function normalizePostalCode(input: string | number): string {
  const digits = String(input).replace(/\\D/g, '').slice(0, 5);
  return digits.padStart(5, '0');
}`,
    jsSnippet: `export function validatePostalCode(zipCode) {
  return /^\\d{5}$/.test(zipCode);
}

export function normalizePostalCode(input) {
  const digits = String(input).replace(/\\D/g, '').slice(0, 5);
  return digits.padStart(5, '0');
}`,
  },
  {
    id: 'id-format',
    number: '09',
    titleKo: 'ID · 코드',
    titleEn: 'ID Format',
    ruleSummary: '접두어 + 자릿수',
    category: '식별 · 상태 · 보안',
    shortDescription: '업무 접두어(ORD/USR) + 발급일자 + 고정 자릿수 0 패딩 규칙으로 정렬·식별 오류를 막습니다.',
    columnSpec: {
      columnName: 'order_no',
      dbType: 'VARCHAR(20)',
      nullable: 'NOT NULL',
      formatRule: 'ORD-YYYYMMDD-0000 (접두어+날짜+4자리)',
      regexDisplay: '^ORD-\\d{8}-\\d{4}$',
    },
    samples: [
      { value: 'ORD-20261126-0001', status: 'valid', note: '접두어 + 8자리 날짜 + 4자리 0패딩 시퀀스' },
      { value: 'ORD-1', status: 'invalid', note: '발급일자 누락 및 자릿수 0 패딩 미적용' },
    ],
    qaChecklist: [
      '문자열 정렬 시 ORD-10이 ORD-2보다 앞에 오는 사고를 막기 위해 0001 패딩 적용',
      '접두어(ORD, PAY, USR 등) 대소문자 통일 및 하이픈 구분자 유지',
      'ID 내부 날짜 구간(YYYYMMDD)이 실제 유효한 날짜인지 2차 검증',
    ],
    tsSnippet: `export function validateOrderId(id: string, prefix = 'ORD'): boolean {
  const regex = new RegExp(\`^\${prefix}-(\\\\d{4})(\\\\d{2})(\\\\d{2})-(\\\\d{4})$\`);
  const match = regex.exec(id);
  if (!match) return false;

  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function buildOrderId(seq: number, dateStr = '20261126', prefix = 'ORD'): string {
  const paddedSeq = String(seq).padStart(4, '0');
  return \`\${prefix}-\${dateStr}-\${paddedSeq}\`;
}`,
    jsSnippet: `export function validateOrderId(id, prefix = 'ORD') {
  const regex = new RegExp(\`^\${prefix}-(\\\\d{4})(\\\\d{2})(\\\\d{2})-(\\\\d{4})$\`);
  const match = regex.exec(id);
  if (!match) return false;

  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function buildOrderId(seq, dateStr = '20261126', prefix = 'ORD') {
  const paddedSeq = String(seq).padStart(4, '0');
  return \`\${prefix}-\${dateStr}-\${paddedSeq}\`;
}`,
  },
  {
    id: 'boolean',
    number: '10',
    titleKo: '상태값',
    titleEn: 'Boolean',
    ruleSummary: 'Y/N · true/false 통일',
    category: '식별 · 상태 · 보안',
    shortDescription: '같은 컬럼 내 Y/N, true/false, 1/0이 혼재되어 조건문 분기가 깨지는 문제를 방지합니다.',
    columnSpec: {
      columnName: 'is_active / use_yn',
      dbType: 'CHAR(1) 또는 BOOLEAN',
      nullable: 'NOT NULL',
      formatRule: 'Y/N 또는 true/false 단일 규격 통일',
      regexDisplay: '^(Y|N)$ 또는 ^(true|false)$',
    },
    samples: [
      { value: 'Y / N', status: 'valid', note: '전체 행이 단일 규격(Y/N)으로 통일' },
      { value: 'Y / false / 1', status: 'invalid', note: '하나의 컬럼에 Y, false, 1이 혼용됨' },
    ],
    qaChecklist: [
      '레거시 DB(Y/N)와 신규 API(true/false) 매핑 레이어에서 변환 누락 여부 확인',
      'JavaScript에서 문자열 "false" 또는 "N"이 truthy로 평가되는 버그 주의',
      'NULL 값이 허용되는 경우 기본값(N 또는 false) 처리 정책 명시',
    ],
    tsSnippet: `export type BooleanStandard = 'Y/N' | 'true/false';

export function validateBooleanConsistency(
  values: unknown[],
  standard: BooleanStandard = 'Y/N'
): { valid: boolean; invalidValues: unknown[] } {
  const allowed = standard === 'Y/N' ? new Set(['Y', 'N']) : new Set(['true', 'false']);
  const invalidValues = values.filter((v) => !allowed.has(String(v)));
  return { valid: invalidValues.length === 0, invalidValues };
}

export function normalizeBoolean(
  input: unknown,
  standard: BooleanStandard = 'Y/N'
): 'Y' | 'N' | 'true' | 'false' {
  const truthy = new Set(['y', 'yes', 'true', '1', 'on']);
  const isTrue = input === true || truthy.has(String(input).trim().toLowerCase());
  if (standard === 'Y/N') return isTrue ? 'Y' : 'N';
  return isTrue ? 'true' : 'false';
}`,
    jsSnippet: `export function validateBooleanConsistency(values, standard = 'Y/N') {
  const allowed = standard === 'Y/N' ? new Set(['Y', 'N']) : new Set(['true', 'false']);
  const invalidValues = values.filter((v) => !allowed.has(String(v)));
  return { valid: invalidValues.length === 0, invalidValues };
}

export function normalizeBoolean(input, standard = 'Y/N') {
  const truthy = new Set(['y', 'yes', 'true', '1', 'on']);
  const isTrue = input === true || truthy.has(String(input).trim().toLowerCase());
  if (standard === 'Y/N') return isTrue ? 'Y' : 'N';
  return isTrue ? 'true' : 'false';
}`,
  },
  {
    id: 'masking',
    number: '11',
    titleKo: '마스킹',
    titleEn: 'Masking',
    ruleSummary: '가려야 할 자리',
    category: '식별 · 상태 · 보안',
    shortDescription: '전화번호·이메일 등 개인정보(PII)가 응답/로그에 평문 노출되지 않고 규정된 위치가 가려졌는지 검증합니다.',
    columnSpec: {
      columnName: 'masked_contact',
      dbType: 'API Response DTO',
      nullable: 'NOT NULL',
      formatRule: '휴대폰 가운데 4자리 / 이메일 ID 일부 마스킹',
      regexDisplay: '^01\\d-\\*{3,4}-\\d{4}$',
    },
    samples: [
      { value: '010-****-5678', status: 'valid', note: '국번 가운데 4자리 마스킹 처리 완료' },
      { value: 'tes***@qa.com', status: 'valid', note: '이메일 아이디 앞 3자리 외 마스킹 처리 완료' },
      { value: '010-1234-5678', status: 'invalid', note: '마스킹 누락으로 개인정보 평문 노출' },
    ],
    qaChecklist: [
      '관리자/일반 사용자 화면 응답 JSON에서 마스킹 전 원문이 내려가지 않는지 Network 탭 점검',
      '서버 에러 로그 및 콘솔 출력에 전화번호·이메일 평문 로깅 금지',
      '이메일 아이디 길이가 3자 이하일 때도 최소 1자 이상 마스킹 처리되는지 확인',
    ],
    tsSnippet: `export function maskPhoneNumber(phone: string): string {
  const digits = phone.replace(/\\D/g, '');
  if (digits.length === 11) {
    return \`\${digits.slice(0, 3)}-****-\${digits.slice(7)}\`;
  }
  if (digits.length === 10) {
    return \`\${digits.slice(0, 3)}-***-\${digits.slice(6)}\`;
  }
  return phone;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.trim().split('@');
  if (!local || !domain) return email;
  const visibleCount = Math.min(3, Math.max(1, local.length - 1));
  const visible = local.slice(0, visibleCount);
  const stars = '*'.repeat(Math.max(3, local.length - visibleCount));
  return \`\${visible}\${stars}@\${domain}\`;
}`,
    jsSnippet: `export function maskPhoneNumber(phone) {
  const digits = phone.replace(/\\D/g, '');
  if (digits.length === 11) {
    return \`\${digits.slice(0, 3)}-****-\${digits.slice(7)}\`;
  }
  if (digits.length === 10) {
    return \`\${digits.slice(0, 3)}-***-\${digits.slice(6)}\`;
  }
  return phone;
}

export function maskEmail(email) {
  const [local, domain] = email.trim().split('@');
  if (!local || !domain) return email;
  const visibleCount = Math.min(3, Math.max(1, local.length - 1));
  const visible = local.slice(0, visibleCount);
  const stars = '*'.repeat(Math.max(3, local.length - visibleCount));
  return \`\${visible}\${stars}@\${domain}\`;
}`,
  },
  {
    id: 'length-trim',
    number: '12',
    titleKo: '글자 수 · 공백',
    titleEn: 'Length & Trim',
    ruleSummary: '최대 길이 · 앞뒤 공백',
    category: '식별 · 상태 · 보안',
    shortDescription: '앞뒤 공백(Trim 미적용), 연속 공백, DB 컬럼 최대 길이 초과로 인한 Truncate 오류를 방지합니다.',
    columnSpec: {
      columnName: 'service_name',
      dbType: 'VARCHAR(20)',
      nullable: 'NOT NULL',
      formatRule: 'Trim 적용 · 최소 2자 ~ 최대 20자',
      regexDisplay: '^\\S(?:.*\\S)?$',
    },
    samples: [
      { value: "'QA Market' (9)", status: 'valid', note: '앞뒤 공백 제거 완료 · 정확한 9글자 저장' },
      { value: "' QA '", status: 'invalid', note: '앞뒤 공백 미제거로 검색 불일치 및 길이 왜곡 발생' },
    ],
    qaChecklist: [
      '공백만 입력("   ")했을 때 NOT NULL 및 필수값 검증을 통과해 버리는지 확인',
      '이모지(Surrogate Pair) 포함 시 JS .length와 DB UTF-8 문자/바이트 길이 차이 체크',
      '검색어·회원가입 닉네임 저장 전 앞뒤 Trim 및 연속 공백 1칸 축약 적용',
    ],
    tsSnippet: `export interface LengthTrimResult {
  valid: boolean;
  charLength: number;
  message: string;
}

export function validateLengthAndTrim(
  value: string,
  min = 2,
  max = 20
): LengthTrimResult {
  const charLength = [...value].length;
  if (value !== value.trim()) {
    return { valid: false, charLength, message: '앞뒤 공백이 제거되지 않았습니다.' };
  }
  if (/\\s{2,}/.test(value)) {
    return { valid: false, charLength, message: '연속 공백이 포함되어 있습니다.' };
  }
  if (charLength < min || charLength > max) {
    return { valid: false, charLength, message: \`\${min}~\${max}자 범위를 벗어났습니다.\` };
  }
  return { valid: true, charLength, message: '정상 길이 및 공백 규격입니다.' };
}

export function sanitizeText(value: string, max = 20): string {
  return [...value.trim().replace(/\\s+/g, ' ')].slice(0, max).join('');
}`,
    jsSnippet: `export function validateLengthAndTrim(value, min = 2, max = 20) {
  const charLength = [...value].length;
  if (value !== value.trim()) {
    return { valid: false, charLength, message: '앞뒤 공백이 제거되지 않았습니다.' };
  }
  if (/\\s{2,}/.test(value)) {
    return { valid: false, charLength, message: '연속 공백이 포함되어 있습니다.' };
  }
  if (charLength < min || charLength > max) {
    return { valid: false, charLength, message: \`\${min}~\${max}자 범위를 벗어났습니다.\` };
  }
  return { valid: true, charLength, message: '정상 길이 및 공백 규격입니다.' };
}

export function sanitizeText(value, max = 20) {
  return [...value.trim().replace(/\\s+/g, ' ')].slice(0, max).join('');
}`,
  },
];
