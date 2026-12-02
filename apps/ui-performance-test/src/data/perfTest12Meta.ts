export type PerfCategory = '성능 숫자' | '테스트 유형' | '결과 해석';

export type PerfPatternId =
  | 'response-time'
  | 'tps'
  | 'concurrent-users'
  | 'throughput'
  | 'load-test'
  | 'stress-test'
  | 'spike-test'
  | 'soak-test'
  | 'bottleneck'
  | 'breaking-point'
  | 'error-rate'
  | 'resource-utilization';

export interface PerfPatternMeta {
  id: PerfPatternId;
  number: string;
  titleKo: string;
  titleEn: string;
  oneLiner: string;
  category: PerfCategory;
  surfaceBadge: string;
  headlineMetric: string;
  sloTarget: string;
  accentTone: 'blue' | 'red' | 'slate';
  description: string;
  qaCheckpoints: string[];
  pitfalls: string[];
  apmTip: string;
}

export interface PerfPattern extends PerfPatternMeta {
  reactCode: string;
  htmlCode: string;
}

export const PERF_PATTERN_META: PerfPatternMeta[] = [
  {
    id: 'response-time',
    number: '01',
    titleKo: '응답 시간',
    titleEn: 'Response Time',
    oneLiner: '요청 → 결과',
    category: '성능 숫자',
    surfaceBadge: '핵심 KPI',
    headlineMetric: '0.6초',
    sloTarget: '평균 ≤ 0.8초 · P95 ≤ 1.5초',
    accentTone: 'blue',
    description:
      '클라이언트가 API 또는 페이지 요청을 보낸 시점부터 서버가 처리를 완료해 첫/최종 응답을 돌려받기까지 걸리는 총 시간입니다. 사용자가 체감하는 "빠름과 느림"을 결정짓는 가장 직관적인 지표입니다.',
    qaCheckpoints: [
      '평균(Mean)만 보지 말고 P95·P99 백분위수(Tail Latency)를 함께 확인하세요.',
      '네트워크 왕복 시간(TTFB)과 서버 내부 처리 시간, DB 쿼리 시간을 분리해 기록하세요.',
      '부하가 증가할 때 응답 시간이 선형이 아닌 지수적으로 튀는 구간을 추적하세요.',
    ],
    pitfalls: [
      '소수의 극단적인 지연(예: 10초 타임아웃)이 평균값에 가려져 실제 사용자 불만을 놓칠 수 있습니다.',
      '에러 응답(예: 500 에러가 10ms 만에 반환)이 평균 응답 시간을 인위적으로 낮춰 보이게 합니다.',
    ],
    apmTip: 'APM에서는 http_req_duration의 P95와 Apdex 점수를 함께 대시보드 최상단에 배치합니다.',
  },
  {
    id: 'tps',
    number: '02',
    titleKo: 'TPS',
    titleEn: 'Transactions Per Second',
    oneLiner: '초당 처리 요청 수',
    category: '성능 숫자',
    surfaceBadge: '처리 속도',
    headlineMetric: '1,200',
    sloTarget: '목표 ≥ 1,200 TPS (피크 여유율 30%)',
    accentTone: 'blue',
    description:
      '시스템이 1초 동안 완료할 수 있는 트랜잭션(요청/업무 단위)의 수입니다. 결제, 주문, 조회처럼 비즈니스 단위 처리 용량을 산정하고 서버 증설(Scale-out) 기준을 잡을 때 핵심으로 쓰입니다.',
    qaCheckpoints: [
      '단순 헬스체크가 아니라 로그인→조회→결제 등 실제 비즈니스 시나리오 비율로 TPS를 산출하세요.',
      '응답 시간이 정상 범위(SLO 이내)일 때 유지되는 "유효 TPS"만 성능 목표로 인정하세요.',
      '리틀의 법칙(동시성 = TPS × 평균 응답시간)으로 목표 TPS에 필요한 워커/스레드 수를 계산하세요.',
    ],
    pitfalls: [
      '에러가 섞인 상태의 총 요청 수(RPS)를 성공 TPS로 착각하면 실제 용량을 과대평가하게 됩니다.',
      '캐시 히트율 100% 환경에서 측정한 TPS는 운영 DB 부하를 반영하지 못합니다.',
    ],
    apmTip: '목표 DAU와 피크 시간대 집중률(보통 일 트래픽의 15~20%/시간)을 바탕으로 목표 TPS를 역산합니다.',
  },
  {
    id: 'concurrent-users',
    number: '03',
    titleKo: '동시 접속자',
    titleEn: 'Concurrent Users',
    oneLiner: '몰려서 동접',
    category: '성능 숫자',
    surfaceBadge: '접속 규모',
    headlineMetric: '5,000명',
    sloTarget: '동접 5,000명 안정 유지 (세션 지연 0)',
    accentTone: 'blue',
    description:
      '특정 시점에 서버 세션을 유지하거나 활발히 요청을 주고받는 활성 사용자(Active Virtual Users) 수입니다. 이벤트 오픈, 선착순 프로모션, 출퇴근 시간대처럼 트래픽이 겹치는 규모를 정의합니다.',
    qaCheckpoints: [
      '단순 사이트 체류자(Active Session)와 실제 동시에 API를 호출하는 동시 요청자(Concurrent Request)를 구분하세요.',
      '사용자 행동 간 Think Time(페이지 읽기 대기 시간 1~5초)을 현실적으로 반영해 시뮬레이션하세요.',
      'WebSocket·SSE·DB 커넥션 풀 상한이 목표 동시 접속자를 수용할 수 있는지 점검하세요.',
    ],
    pitfalls: [
      'Think Time 없이 5,000명이 0ms 간격으로 요청을 쏘면 실제 50,000명 이상의 비현실적 부하가 발생합니다.',
      '웹 서버 동접은 버텨도 Redis 세션 스토어나 DB 커넥션 풀이 먼저 포화될 수 있습니다.',
    ],
    apmTip: '부하 테스트 도구(k6/JMeter)의 VU(Virtual Users) 수와 실제 활성 TCP 연결 수를 비교해 검증합니다.',
  },
  {
    id: 'throughput',
    number: '04',
    titleKo: '처리량',
    titleEn: 'Throughput',
    oneLiner: '시간당 처리한 양',
    category: '성능 숫자',
    surfaceBadge: '누적량',
    headlineMetric: '72k',
    sloTarget: '분당 72,000건 (시간당 4.32M건)',
    accentTone: 'blue',
    description:
      '분당·시간당 등 지정된 시간 창 동안 시스템이 완수한 총 요청 건수 또는 전송 데이터량(KB/s, MB/s)입니다. 배치 처리, 메시지 큐 소비 속도, 대용량 파일/API 게이트웨이 대역폭을 평가할 때 사용합니다.',
    qaCheckpoints: [
      '요청 건수(req/min)뿐 아니라 네트워크 대역폭(MB/s)까지 함께 확인해 회선 포화를 방지하세요.',
      'TPS가 순간 처리량이라면 Throughput은 일정 기간의 누적·지속 처리 능력을 보여줍니다.',
      '응답 Payload 크기가 큰 목록 API는 JSON 압축(gzip/brotli) 전후 처리량을 비교하세요.',
    ],
    pitfalls: [
      '요청 수만 늘고 페이로드 크기를 무시하면 네트워크 NIC 대역폭 병목(Egress 포화)을 놓칩니다.',
      '비동기 큐 적재 성공만 보고 실제 워커 소비 처리량을 합산하지 않으면 대기열이 폭증합니다.',
    ],
    apmTip: '분당 처리량(RPM)과 네트워크 송수신 바이트(Bytes/s)를 한 카드에 병렬로 표시하면 진단이 빠릅니다.',
  },
  {
    id: 'load-test',
    number: '05',
    titleKo: '부하 테스트',
    titleEn: 'Load Test',
    oneLiner: '예상 사용자로',
    category: '테스트 유형',
    surfaceBadge: '목표 검증',
    headlineMetric: '한계선 검증',
    sloTarget: '예상 트래픽 100% 구간 SLO 충족',
    accentTone: 'blue',
    description:
      '평상시 또는 예측 가능한 피크 수준의 사용자 수와 요청 패턴을 가해, 서비스가 정해진 응답 시간(SLA/SLO)과 안정성을 만족하는지 확인하는 가장 기본적인 성능 검증 테스트입니다.',
    qaCheckpoints: [
      'Ramp-up(점진적 증가) → Steady State(일정 유지) → Ramp-down(감소) 단계를 명확히 설계하세요.',
      '목표 사용자 수(예: 평상시 1x, 피크 예상 1.5x) 구간에서 응답 시간이 완만하게 유지되는지 확인하세요.',
      '배포 파이프라인(CI/CD)에 핵심 API 부하 테스트를 포함해 성능 회귀를 조기 차단하세요.',
    ],
    pitfalls: [
      'Ramp-up 없이 시작하자마자 최대 부하를 주면 오토스케일링·JIT 워밍업 전 콜드 스타트로 오판합니다.',
      '테스트 DB 데이터가 운영 대비 너무 적으면 풀 스캔 문제가 숨겨집니다.',
    ],
    apmTip: '그래프의 빨간 수직 기준선(예상 한계 사용자 수) 좌측 구간에서 곡선이 완만한지 확인하는 것이 핵심입니다.',
  },
  {
    id: 'stress-test',
    number: '06',
    titleKo: '스트레스 테스트',
    titleEn: 'Stress Test',
    oneLiner: '한계를 넘겨서',
    category: '테스트 유형',
    surfaceBadge: '한계 돌파',
    headlineMetric: '예상의 3배',
    sloTarget: '장애 이후 Graceful Degradation & 자동 복구',
    accentTone: 'blue',
    description:
      '예상 트래픽의 2배~3배 이상으로 한계를 넘어선 극한 부하를 주입하여 시스템이 언제, 어떤 방식으로 무너지는지, 그리고 부하가 빠진 뒤 스스로 정상 복구(Self-healing)되는지 검증합니다.',
    qaCheckpoints: [
      '시스템이 무너질 때 무작정 크래시되지 않고 429 Too Many Requests·서킷 브레이커로 우아하게 거절하는지 확인하세요.',
      '스레드 풀, DB 커넥션, 파일 디스크립터 중 가장 먼저 고갈되는 리소스를 기록하세요.',
      '부하를 다시 1배수로 내렸을 때 에러율이 0%대로 회복되는 시간(MTTR)을 측정하세요.',
    ],
    pitfalls: [
      '실서비스가 아닌 스테이징에서 테스트할 때 하위 연동 외부 API(PG사 등)에 실제 과부하를 주지 않도록 모킹이 필요합니다.',
      '무너진 뒤 재시작 없이 복구되지 않는 메모리 데드락이나 커넥션 누수를 반드시 확인해야 합니다.',
    ],
    apmTip: '정상 한계를 넘겼을 때 "무너지는 지점"을 사전에 파악해 두어야 장애 대응 플레이북을 작성할 수 있습니다.',
  },
  {
    id: 'spike-test',
    number: '07',
    titleKo: '스파이크 테스트',
    titleEn: 'Spike Test',
    oneLiner: '갑자기 몰릴 때',
    category: '테스트 유형',
    surfaceBadge: '돌발 폭주',
    headlineMetric: '순간 폭주',
    sloTarget: '급증 후 60초 내 오토스케일·안정화',
    accentTone: 'red',
    description:
      '선착순 이벤트, 타임 세일, 푸시 알림 발송 직후처럼 평소 대비 수 배~수십 배의 트래픽이 몇 초 만에 수직 상승했다가 빠질 때 시스템의 생존력과 완충 능력을 검증합니다.',
    qaCheckpoints: [
      '오토스케일링(HPA/ASG)이 새 인스턴스를 띄우기 전 수십 초의 공백을 큐·캐시·대기열이 버틸 수 있는지 확인하세요.',
      'Cold Start로 인해 첫 요청들이 연쇄 타임아웃(Cascading Failure)을 일으키지 않는지 검증하세요.',
      '트래픽이 가라앉은 뒤 대기열과 에러 카운터가 깔끔하게 0으로 복귀하는지 확인하세요.',
    ],
    pitfalls: [
      '점진적 Ramp-up 부하 테스트만 통과하고 실제 오픈 10초 만에 장애가 나는 대표적 원인이 스파이크 미검증입니다.',
      '재시도(Retry) 로직에 지수 백오프(Exponential Backoff)가 없으면 스파이크가 2차 폭주로 증폭됩니다.',
    ],
    apmTip: '단시간 5x~10x 수직 상승 프로파일을 최소 2회 연속 주입해 1차·2차 스케일아웃 탄력성을 확인합니다.',
  },
  {
    id: 'soak-test',
    number: '08',
    titleKo: '내구성 테스트',
    titleEn: 'Soak Test',
    oneLiner: '오래 돌려도',
    category: '테스트 유형',
    surfaceBadge: '장기 안정',
    headlineMetric: '24시간',
    sloTarget: '24시간 연속 운전 메모리 증가율 < 5%',
    accentTone: 'blue',
    description:
      '중간 수준 이상의 일정한 부하를 수 시간에서 24시간 이상 장시간 지속적으로 유지하여, 단기 테스트에서는 드러나지 않는 메모리 누수(Memory Leak), DB 커넥션 누수, 디스크 로그 고갈 등을 탐지합니다.',
    qaCheckpoints: [
      '시간이 지날수록 JVM/Node 힙 메모리 하한선이 계단식으로 우상향하는지(누수 징후) 감시하세요.',
      '가비지 컬렉션(Full GC) 빈도와 Stop-the-World 정지 시간이 후반부로 갈수록 길어지는지 확인하세요.',
      '임시 파일, 커넥션 풀 반환 누락, 로그 로테이션 실패로 디스크가 100% 차는 문제를 점검하세요.',
    ],
    pitfalls: [
      '10분짜리 부하 테스트에서는 응답 시간이 완벽했지만, 운영 18시간 뒤 OOM(Out Of Memory)으로 죽는 경우가 흔합니다.',
      '평균 지표만 보면 완만해 보이므로 시작 1시간과 24시간 시점의 메모리·응답시간을 직접 대조해야 합니다.',
    ],
    apmTip: '기준선(파란 수평선) 대비 우상향하는 붉은 기울기(메모리 증가 추세선)가 포착되면 즉시 힙 덤프를 분석합니다.',
  },
  {
    id: 'bottleneck',
    number: '09',
    titleKo: '병목',
    titleEn: 'Bottleneck',
    oneLiner: '느리게 만드는 곳',
    category: '결과 해석',
    surfaceBadge: '구간 진단',
    headlineMetric: 'DB 3초',
    sloTarget: '단일 구간 점유율 < 50% · 전체 < 500ms',
    accentTone: 'red',
    description:
      '전체 요청 파이프라인(웹 → API → 외부 연동 → DB) 중 처리 속도가 가장 느려 전체 시스템의 발목을 잡는 특정 구간이나 컴포넌트입니다. 병목을 해소하지 않고 앞단 서버만 늘리면 오히려 뒷단 장애가 커집니다.',
    qaCheckpoints: [
      '분산 추적(Distributed Tracing)으로 웹·API·캐시·DB·외부 API 각 구간의 소요 시간 비중을 분해하세요.',
      '인덱스 누락, N+1 쿼리, 직렬 외부 HTTP 호출, 단일 락 경합이 주요 병목 원인입니다.',
      '가장 느린 1개 구간(예: DB 쿼리 3초)을 최적화하면 웹 서버 증설 없이 전체 응답이 수십 배 빨라집니다.',
    ],
    pitfalls: [
      'DB 쿼리가 병목인데 웹 서버(WAS) 인스턴스만 늘리면 DB 커넥션 경합만 심화되어 더 느려집니다.',
      '병목 하나를 제거하면 다음으로 느린 구간이 새로운 병목으로 부상하므로 반복 측정이 필요합니다.',
    ],
    apmTip: '워터폴 트레이스에서 전체 지연의 70% 이상을 차지하는 단일 Span을 우선 타겟으로 최적화합니다.',
  },
  {
    id: 'breaking-point',
    number: '10',
    titleKo: '임계점',
    titleEn: 'Breaking Point',
    oneLiner: '급격히 떨어지는 곳',
    category: '결과 해석',
    surfaceBadge: '한계 지점',
    headlineMetric: '임계점',
    sloTarget: '임계점의 70% 이하에서 오토스케일 트리거',
    accentTone: 'red',
    description:
      '사용자 수나 요청량이 서서히 증가하다가, 응답 시간이 수직으로 치솟고 처리량이 꺾이며 에러가 폭증하기 시작하는 정확한 변곡점(Knee Point / Saturation Point)입니다.',
    qaCheckpoints: [
      'Step-load(계단식 부하 증가) 테스트로 어느 동접/TPS 지점에서 기울기가 꺾이는지 정밀하게 포착하세요.',
      '운영 오토스케일링과 알람 임계치는 반드시 측정된 임계점의 60~70% 선에 여유 있게 설정하세요.',
      '임계점 직전에 CPU·메모리·DB Active Thread 중 어떤 자원이 먼저 포화되었는지 매핑하세요.',
    ],
    pitfalls: [
      '임계점을 모른 채 마케팅 트래픽을 받으면 임계점 초과 순간 대기열이 누적되어 순식간에 서비스 불능에 빠집니다.',
      '테스트 환경의 스펙이 운영의 1/4일 때 단순 4배 곱셈으로 임계점을 추정하면 공유 자원(DB) 때문에 오차가 큽니다.',
    ],
    apmTip: '성능 곡선에서 완만한 직선이 빨간 점(임계점) 이후 가파른 경사로 꺾이는 좌표를 용량 한계선으로 기록합니다.',
  },
  {
    id: 'error-rate',
    number: '11',
    titleKo: '에러율',
    titleEn: 'Error Rate',
    oneLiner: '실패 비율',
    category: '결과 해석',
    surfaceBadge: '신뢰성',
    headlineMetric: '0.2%',
    sloTarget: 'HTTP 5xx + Timeout < 0.1% ~ 1.0%',
    accentTone: 'red',
    description:
      '전체 처리 요청 가운데 HTTP 5xx 서버 오류, 네트워크 타임아웃, 연결 거부 등으로 실패한 요청이 차지하는 백분율입니다. 응답이 아무리 빨라도 에러율이 기준을 넘으면 테스트는 실패(Fail)로 판정합니다.',
    qaCheckpoints: [
      '단순 4xx 비즈니스 검증 오류와 5xx 시스템 장애·타임아웃을 분리해 순수 시스템 에러율을 집계하세요.',
      '에러율과 응답 시간을 함께 봐야 "빠르게 실패(Fail-fast)"하는 착시를 방지할 수 있습니다.',
      'SLO 기반 에러 버짓(예: 99.9% 가용성 = 0.1% 허용 오차)과 연계해 릴리즈 게이트 기준으로 삼으세요.',
    ],
    pitfalls: [
      '테스트 스크립트가 HTTP 200 외에 502/504 HTML 에러 페이지를 "응답 성공"으로 잘못 집계하지 않도록 응답 바디 Assertion을 넣으세요.',
      '0.2%의 낮은 에러율이라도 초당 5,000건 환경에서는 초당 10명의 사용자가 매초 실패를 겪는 셈입니다.',
    ],
    apmTip: '반원형 게이지에서 0.1%~1.0% 경계선을 초과하는 즉시 붉은색 경보 상태와 원인 코드(502/503/Timeout)를 노출합니다.',
  },
  {
    id: 'resource-utilization',
    number: '12',
    titleKo: '리소스 사용률',
    titleEn: 'Resource Utilization',
    oneLiner: 'CPU · 메모리',
    category: '결과 해석',
    surfaceBadge: '인프라',
    headlineMetric: '65% · 88%',
    sloTarget: 'CPU < 70% · 메모리 < 80%',
    accentTone: 'slate',
    description:
      '부하가 가해지는 동안 서버·컨테이너·데이터베이스의 CPU, 메모리(RAM), 디스크 I/O, 네트워크 대역폭 점유율입니다. 성능 수치가 양호하더라도 리소스가 90%에 육박하면 확장 여유가 거의 없는 위험 신호입니다.',
    qaCheckpoints: [
      'CPU 사용률 70% 이상에서는 컨텍스트 스위칭 비용이 늘어 응답 시간 편차가 급격히 커집니다.',
      '메모리 85% 이상 지속 시 OOM Killer 작동 또는 잦은 Swap/GC로 급격한 성능 저하가 발생합니다.',
      '애플리케이션 서버뿐 아니라 DB, Redis, 로드밸런서의 CPU/메모리를 동시에 모니터링하세요.',
    ],
    pitfalls: [
      'CPU는 30%로 여유로운데 I/O Wait이나 락 대기로 응답이 느린 경우를 CPU 부족으로 오해할 수 있습니다.',
      '컨테이너 환경(Kubernetes)에서는 호스트 노드 기준이 아니라 Pod의 CPU Throttle·Memory Limit 대비 사용률을 봐야 합니다.',
    ],
    apmTip: 'CPU(블루 바)와 메모리(다크 슬레이트 바)를 함께 표시하고 80~85% 임계 초과 시 경고 컬러(#F04452)로 전환합니다.',
  },
];
