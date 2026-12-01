export const HTML_SNIPPETS: Record<string, string> = {
  'inline-calendar': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .cal-card { width: 320px; padding: 20px; border-radius: 16px; border: 1px solid #e5e8eb; background: #fff; font-family: Pretendard, sans-serif; }
    .cal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-weight: 700; color: #191f28; }
    .cal-nav { border: none; background: transparent; cursor: pointer; padding: 4px 10px; border-radius: 8px; font-size: 16px; color: #4e5968; }
    .cal-nav:hover { background: #f2f4f6; }
    .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
    .cal-week { font-size: 12px; color: #8b95a1; padding: 4px 0; }
    .cal-day { height: 36px; border: none; background: transparent; border-radius: 10px; cursor: pointer; font-size: 13px; color: #191f28; }
    .cal-day:hover { background: #f2f4f6; }
    .cal-day.active { background: #3182f6; color: #fff; font-weight: 600; }
    .cal-day.muted { color: #b0b8c1; }
  </style>
</head>
<body>
  <div class="cal-card">
    <div class="cal-head">
      <button class="cal-nav" id="prev">‹</button>
      <span id="title"></span>
      <button class="cal-nav" id="next">›</button>
    </div>
    <div class="cal-grid" id="weeks"></div>
    <div class="cal-grid" id="days"></div>
  </div>
  <script>
    let view = new Date(2026, 11, 1);
    let selected = new Date(2026, 11, 18);
    const weeksEl = document.getElementById('weeks');
    ['일','월','화','수','목','금','토'].forEach(w => {
      const el = document.createElement('div');
      el.className = 'cal-week';
      el.textContent = w;
      weeksEl.appendChild(el);
    });
    function render() {
      const y = view.getFullYear(), m = view.getMonth();
      document.getElementById('title').textContent = y + '년 ' + (m + 1) + '월';
      const daysEl = document.getElementById('days');
      daysEl.innerHTML = '';
      const first = new Date(y, m, 1).getDay();
      const total = new Date(y, m + 1, 0).getDate();
      const cells = first + total > 35 ? 42 : 35;
      for (let i = 0; i < cells; i++) {
        const d = new Date(y, m, i - first + 1);
        const btn = document.createElement('button');
        btn.className = 'cal-day' + (d.getMonth() !== m ? ' muted' : '') +
          (d.toDateString() === selected.toDateString() ? ' active' : '');
        btn.textContent = d.getDate();
        btn.onclick = () => { selected = d; render(); };
        daysEl.appendChild(btn);
      }
    }
    document.getElementById('prev').onclick = () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); };
    document.getElementById('next').onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); };
    render();
  </script>
</body>
</html>`,

  'popover-calendar': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .pop-wrap { position: relative; width: 300px; font-family: Pretendard, sans-serif; }
    .pop-trigger { width: 100%; padding: 12px 14px; border: 1px solid #e5e8eb; border-radius: 12px; background: #fff; text-align: left; font-size: 14px; cursor: pointer; display: flex; justify-content: space-between; }
    .pop-trigger.open { border-color: #3182f6; box-shadow: 0 0 0 4px rgba(49,130,246,0.12); }
    .pop-menu { position: absolute; top: calc(100% + 8px); left: 0; width: 100%; background: #fff; border: 1px solid #e5e8eb; border-radius: 16px; padding: 14px; box-shadow: 0 12px 28px rgba(0,0,0,0.08); display: none; }
    .pop-menu.show { display: block; }
    .pop-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
    .pop-btn { height: 32px; border: none; background: transparent; border-radius: 8px; cursor: pointer; font-size: 12px; }
    .pop-btn.active { background: #3182f6; color: #fff; font-weight: 600; }
  </style>
</head>
<body>
  <div class="pop-wrap" id="wrap">
    <button class="pop-trigger" id="trigger">
      <span id="label">2026-12-18</span>
      <span style="color:#8b95a1;font-size:12px;">선택</span>
    </button>
    <div class="pop-menu" id="menu">
      <div style="text-align:center;font-weight:700;font-size:14px;margin-bottom:10px;">2026년 12월</div>
      <div class="pop-grid" id="grid"></div>
    </div>
  </div>
  <script>
    const wrap = document.getElementById('wrap');
    const trigger = document.getElementById('trigger');
    const menu = document.getElementById('menu');
    const label = document.getElementById('label');
    const grid = document.getElementById('grid');
    let selected = 18;
    function render() {
      grid.innerHTML = '';
      for (let d = 1; d <= 31; d++) {
        const btn = document.createElement('button');
        btn.className = 'pop-btn' + (d === selected ? ' active' : '');
        btn.textContent = d;
        btn.onclick = () => {
          selected = d;
          label.textContent = '2026-12-' + String(d).padStart(2, '0');
          menu.classList.remove('show');
          trigger.classList.remove('open');
          render();
        };
        grid.appendChild(btn);
      }
    }
    trigger.onclick = () => {
      menu.classList.toggle('show');
      trigger.classList.toggle('open');
    };
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        menu.classList.remove('show');
        trigger.classList.remove('open');
      }
    });
    render();
  </script>
</body>
</html>`,

  'bottom-sheet': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Pretendard, sans-serif; }
    .open-btn { padding: 12px 18px; border-radius: 12px; border: 1px solid #e5e8eb; background: #fff; font-weight: 600; cursor: pointer; }
    .backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.45); display: none; align-items: flex-end; justify-content: center; }
    .backdrop.show { display: flex; }
    .sheet { width: 100%; max-width: 390px; background: #fff; border-radius: 24px 24px 0 0; padding: 12px 20px 24px; }
    .handle { width: 40px; height: 4px; border-radius: 99px; background: #d1d6db; margin: 0 auto 14px; }
    .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; margin: 14px 0; }
    .day { height: 36px; border: none; background: transparent; border-radius: 10px; cursor: pointer; }
    .day.active { background: #3182f6; color: #fff; font-weight: 600; }
    .cta { width: 100%; padding: 14px; border: none; border-radius: 14px; background: #3182f6; color: #fff; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <button class="open-btn" id="openBtn">방문일: 2026-12-24</button>
  <div class="backdrop" id="backdrop">
    <div class="sheet" onclick="event.stopPropagation()">
      <div class="handle"></div>
      <div style="font-weight:700;font-size:16px;">날짜 선택 (2026년 12월)</div>
      <div class="grid" id="grid"></div>
      <button class="cta" id="confirmBtn">선택 완료</button>
    </div>
  </div>
  <script>
    let selected = 24, draft = 24;
    const backdrop = document.getElementById('backdrop');
    const grid = document.getElementById('grid');
    function render() {
      grid.innerHTML = '';
      for (let d = 1; d <= 31; d++) {
        const b = document.createElement('button');
        b.className = 'day' + (d === draft ? ' active' : '');
        b.textContent = d;
        b.onclick = () => { draft = d; render(); };
        grid.appendChild(b);
      }
    }
    document.getElementById('openBtn').onclick = () => { draft = selected; render(); backdrop.classList.add('show'); };
    backdrop.onclick = () => backdrop.classList.remove('show');
    document.getElementById('confirmBtn').onclick = () => {
      selected = draft;
      document.getElementById('openBtn').textContent = '방문일: 2026-12-' + String(selected).padStart(2, '0');
      backdrop.classList.remove('show');
    };
  </script>
</body>
</html>`,

  'month-picker': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .card { width: 320px; padding: 20px; border-radius: 16px; border: 1px solid #e5e8eb; background: #fff; font-family: Pretendard, sans-serif; }
    .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .tile { height: 48px; border: none; border-radius: 12px; background: #f2f4f6; color: #333d4b; font-weight: 600; cursor: pointer; }
    .tile.active { background: #3182f6; color: #fff; }
  </style>
</head>
<body>
  <div class="card">
    <div class="head">
      <button onclick="changeYear(-1)">‹</button>
      <span id="yearText">2026년</span>
      <button onclick="changeYear(1)">›</button>
    </div>
    <div class="grid" id="months"></div>
  </div>
  <script>
    let year = 2026, selectedMonth = 10;
    const monthsEl = document.getElementById('months');
    function changeYear(delta) { year += delta; document.getElementById('yearText').textContent = year + '년'; }
    function render() {
      monthsEl.innerHTML = '';
      for (let m = 1; m <= 12; m++) {
        const btn = document.createElement('button');
        btn.className = 'tile' + (m === selectedMonth ? ' active' : '');
        btn.textContent = m + '월';
        btn.onclick = () => { selectedMonth = m; render(); };
        monthsEl.appendChild(btn);
      }
    }
    render();
  </script>
</body>
</html>`,

  'wheel-picker': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .wheel-box { position: relative; display: flex; width: 300px; height: 200px; border: 1px solid #e5e8eb; border-radius: 16px; background: #fff; overflow: hidden; font-family: Pretendard, sans-serif; }
    .band { position: absolute; left: 12px; right: 12px; top: 80px; height: 40px; border-top: 1px solid rgba(49,130,246,0.3); border-bottom: 1px solid rgba(49,130,246,0.3); background: rgba(232,243,255,0.6); border-radius: 10px; pointer-events: none; }
    .col { flex: 1; overflow-y: auto; scroll-snap-type: y mandatory; padding: 80px 0; scrollbar-width: none; z-index: 1; }
    .col::-webkit-scrollbar { display: none; }
    .item { height: 40px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 14px; color: #8b95a1; cursor: pointer; }
    .item.active { color: #191f28; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wheel-box">
    <div class="band"></div>
    <div class="col" id="years"></div>
    <div class="col" id="months"></div>
    <div class="col" id="days"></div>
  </div>
  <script>
    function buildCol(el, list, suffix, initial) {
      list.forEach((v, i) => {
        const div = document.createElement('div');
        div.className = 'item' + (v === initial ? ' active' : '');
        div.textContent = v + suffix;
        div.onclick = () => el.scrollTo({ top: i * 40, behavior: 'smooth' });
        el.appendChild(div);
      });
      el.scrollTop = list.indexOf(initial) * 40;
      el.onscroll = () => {
        const idx = Math.round(el.scrollTop / 40);
        [...el.children].forEach((c, ci) => c.classList.toggle('active', ci === idx));
      };
    }
    buildCol(document.getElementById('years'), Array.from({length: 30}, (_, i) => 1975 + i), '년', 1987);
    buildCol(document.getElementById('months'), Array.from({length: 12}, (_, i) => i + 1), '월', 8);
    buildCol(document.getElementById('days'), Array.from({length: 31}, (_, i) => i + 1), '일', 15);
  </script>
</body>
</html>`,

  'date-input': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .field { width: 300px; font-family: Pretendard, sans-serif; }
    .input { width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1.5px solid #3182f6; border-radius: 12px; font-size: 16px; font-weight: 600; outline: none; box-shadow: 0 0 0 4px rgba(49,130,246,0.1); }
    .hint { margin-top: 8px; font-size: 12px; color: #8b95a1; }
  </style>
</head>
<body>
  <div class="field">
    <input class="input" id="birth" type="text" inputmode="numeric" value="1984 / 05" placeholder="YYYY / MM / DD" />
    <div class="hint" id="hint">숫자 8자리만</div>
  </div>
  <script>
    const input = document.getElementById('birth');
    const hint = document.getElementById('hint');
    input.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\\D/g, '').slice(0, 8);
      let formatted = digits;
      if (digits.length > 6) formatted = digits.slice(0,4) + ' / ' + digits.slice(4,6) + ' / ' + digits.slice(6);
      else if (digits.length > 4) formatted = digits.slice(0,4) + ' / ' + digits.slice(4);
      e.target.value = formatted;
      hint.textContent = digits.length === 8 ? '입력이 완료되었습니다.' : '숫자 8자리만';
      hint.style.color = digits.length === 8 ? '#3182f6' : '#8b95a1';
    });
  </script>
</body>
</html>`,

  'time-slots': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .card { width: 320px; padding: 18px; border: 1px solid #e5e8eb; border-radius: 16px; background: #fff; font-family: Pretendard, sans-serif; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; }
    .slot { height: 46px; border: 1px solid #e5e8eb; border-radius: 12px; background: #fff; font-weight: 600; cursor: pointer; color: #333d4b; }
    .slot.active { background: #3182f6; border-color: #3182f6; color: #fff; }
    .slot:disabled { background: #f9fafb; border-color: #f2f4f6; color: #b0b8c1; cursor: not-allowed; text-decoration: line-through; }
  </style>
</head>
<body>
  <div class="card">
    <div style="font-weight:700;font-size:14px;">예약 시간 선택</div>
    <div class="grid" id="slots"></div>
  </div>
  <script>
    const data = [
      ['10:00', true], ['10:30', true], ['11:00', false],
      ['11:30', true], ['14:00', true], ['14:30', true],
      ['15:00', true], ['16:00', false], ['16:30', true]
    ];
    let selected = '14:00';
    const box = document.getElementById('slots');
    function render() {
      box.innerHTML = '';
      data.forEach(([time, ok]) => {
        const btn = document.createElement('button');
        btn.className = 'slot' + (selected === time ? ' active' : '');
        btn.textContent = time;
        btn.disabled = !ok;
        btn.onclick = () => { selected = time; render(); };
        box.appendChild(btn);
      });
    }
    render();
  </script>
</body>
</html>`,

  'date-range': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .card { width: 320px; padding: 18px; border: 1px solid #e5e8eb; border-radius: 16px; background: #fff; font-family: Pretendard, sans-serif; }
    .grid { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 4px; text-align: center; margin-top: 12px; }
    .day { height: 34px; border: none; background: transparent; cursor: pointer; font-size: 13px; }
    .day.edge { background: #3182f6; color: #fff; font-weight: 600; border-radius: 10px; }
    .day.mid { background: #e8f3ff; color: #1b64da; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;">
      <span>2026년 12월</span>
      <span id="summary" style="color:#3182f6;font-size:12px;">19일 ~ 24일</span>
    </div>
    <div class="grid" id="grid"></div>
  </div>
  <script>
    let start = 19, end = 24;
    const grid = document.getElementById('grid');
    const summary = document.getElementById('summary');
    function render() {
      grid.innerHTML = '';
      for (let d = 1; d <= 31; d++) {
        const btn = document.createElement('button');
        let cls = 'day';
        if (d === start || d === end) cls += ' edge';
        else if (start && end && d > start && d < end) cls += ' mid';
        btn.className = cls;
        btn.textContent = d;
        btn.onclick = () => {
          if (!start || (start && end)) { start = d; end = null; }
          else if (d < start) { end = start; start = d; }
          else { end = d; }
          summary.textContent = end ? start + '일 ~ ' + end + '일' : start + '일 ~ 종료일 선택';
          render();
        };
        grid.appendChild(btn);
      }
    }
    render();
  </script>
</body>
</html>`,

  'preset-buttons': `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <style>
    .card { width: 320px; padding: 18px; border: 1px solid #e5e8eb; border-radius: 16px; background: #fff; font-family: Pretendard, sans-serif; }
    .pills { display: flex; flex-wrap: wrap; gap: 8px; }
    .pill { border: none; border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 600; background: #f2f4f6; color: #4e5968; cursor: pointer; }
    .pill.active { background: #3182f6; color: #fff; }
    .result { margin-top: 16px; padding: 10px 12px; border: 1px solid #e5e8eb; border-radius: 10px; background: #f9fafb; font-size: 12px; color: #333d4b; }
  </style>
</head>
<body>
  <div class="card">
    <div class="pills" id="pills"></div>
    <div class="result" id="result">12-08 ~ 12-14</div>
  </div>
  <script>
    const presets = [
      ['오늘', '12-14 ~ 12-14'],
      ['최근 7일', '12-08 ~ 12-14'],
      ['이번 달', '12-01 ~ 12-14'],
      ['지난달', '11-01 ~ 11-30'],
      ['최근 3개월', '09-14 ~ 12-14']
    ];
    let active = '최근 7일';
    const pillsEl = document.getElementById('pills');
    const resultEl = document.getElementById('result');
    function render() {
      pillsEl.innerHTML = '';
      presets.forEach(([label, range]) => {
        const b = document.createElement('button');
        b.className = 'pill' + (label === active ? ' active' : '');
        b.textContent = label;
        b.onclick = () => { active = label; resultEl.textContent = range; render(); };
        pillsEl.appendChild(b);
      });
    }
    render();
  </script>
</body>
</html>`,
};
