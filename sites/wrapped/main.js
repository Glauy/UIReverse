/* YUEJI 阅迹护照 · Multi-Spread Booklet Flip, Interactive Stamps & Custom Issuer */
(() => {
  const MONTHS = [
    { id: 0, zh: '1月', en: 'JAN', days: 0, noteZh: '尚未开启集章 · 蓄势待发', noteEn: 'Not started yet' },
    { id: 1, zh: '2月', en: 'FEB', days: 0, noteZh: '春节归乡停笔整顿', noteEn: 'Offline break' },
    { id: 2, zh: '3月', en: 'MAR', days: 2, noteZh: '初访杭州晓风书屋与南山路咖啡', noteEn: 'First stamps in Hangzhou bookstores' },
    { id: 3, zh: '4月', en: 'APR', days: 0, noteZh: '春雨休整月', noteEn: 'Off month' },
    { id: 4, zh: '5月', en: 'MAY', days: 0, noteZh: '工作出差暂停线下盖章', noteEn: 'Off month' },
    { id: 5, zh: '6月', en: 'JUN', days: 0, noteZh: '仲夏梅雨停歇', noteEn: 'Off month' },
    { id: 6, zh: '7月', en: 'JUL', days: 3, noteZh: '上海电影博物馆夏日胶片展映', noteEn: 'Shanghai film archive screening' },
    { id: 7, zh: '8月', en: 'AUG', days: 0, noteZh: '伏天室内休整', noteEn: 'Off month' },
    { id: 8, zh: '9月', en: 'SEP', days: 0, noteZh: '秋意将至', noteEn: 'Off month' },
    { id: 9, zh: '10月', en: 'OCT', days: 18, noteZh: '连续打卡 18 天 · 苏州与京都旧书市集', noteEn: '18 days across Suzhou book markets' },
    { id: 10, zh: '11月', en: 'NOV', days: 15, noteZh: '15 天秋夜长读与独立黑胶试听会', noteEn: '15 days late-autumn reading sessions' },
    { id: 11, zh: '12月', en: 'DEC', days: 10, noteZh: '岁末峰值 · 天目里冬至艺术书展（红笔圈选峰值月）', noteEn: 'Peak finale at Hangzhou winter art book fair', peak: true },
  ];

  // Build geometric dot-matrix emblem on Cover (12x10 diagonal double-blade book symbol)
  const emblemPattern = [
    '001111111100',
    '011111111110',
    '111111111111',
    '111111111000',
    '111111000000',
    '000000111111',
    '000111111111',
    '111111111111',
    '011111111110',
    '001111111100',
  ];

  const emblemContainer = document.getElementById('yj-dot-emblem');
  if (emblemContainer) {
    emblemPattern.forEach((row) => {
      for (const ch of row) {
        const dot = document.createElement('span');
        dot.className = `yj-dot-cell${ch === '1' ? ' is-on' : ''}`;
        emblemContainer.appendChild(dot);
      }
    });
  }

  let currentSpread = 0; // 0 = Cover, 1 = Year Stamped, 2 = Spaces & Postcard, 3 = Issue Mine
  let currentLang = 'zh';
  let passportOwner = '林野 · LINYE';
  let passportCity = 'SHANGHAI';
  let passportDays = 48;
  let passportSpaces = 21;
  let peakMonthIdx = 11;

  const spreads = document.querySelectorAll('.yj-spread');
  const dotBtns = document.querySelectorAll('.yj-dot-btn');
  const prevBtn = document.getElementById('yj-prev');
  const nextBtn = document.getElementById('yj-next');
  const backBtn = document.getElementById('yj-back-cover');
  const coverBtn = document.getElementById('yj-cover-card');
  const langBtn = document.getElementById('yj-lang-btn');
  const viewYoursBtn = document.getElementById('yj-view-yours');
  const pillLabel = document.getElementById('yj-pill-label');

  function goToSpread(idx) {
    currentSpread = Math.max(0, Math.min(spreads.length - 1, idx));
    spreads.forEach((el, i) => el.classList.toggle('is-active', i === currentSpread));
    dotBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === currentSpread));
    prevBtn?.classList.toggle('is-disabled', currentSpread === 0);
    nextBtn?.classList.toggle('is-disabled', currentSpread === spreads.length - 1);
    viewYoursBtn?.classList.toggle('is-active', currentSpread === 3);
  }

  prevBtn?.addEventListener('click', () => goToSpread(currentSpread - 1));
  nextBtn?.addEventListener('click', () => goToSpread(currentSpread + 1));
  backBtn?.addEventListener('click', () => goToSpread(0));
  coverBtn?.addEventListener('click', () => goToSpread(1));
  dotBtns.forEach((btn, i) => btn.addEventListener('click', () => goToSpread(i)));
  viewYoursBtn?.addEventListener('click', () => goToSpread(currentSpread === 3 ? 1 : 3));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSpread(currentSpread + 1);
    if (e.key === 'ArrowLeft') goToSpread(currentSpread - 1);
  });

  // Render Circular Ink Stamp Matrix
  const stampsGrid = document.getElementById('yj-stamps-grid');
  const stampNote = document.getElementById('yj-stamp-note');

  function renderStamps() {
    if (!stampsGrid) return;
    stampsGrid.innerHTML = '';

    MONTHS.forEach((m, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isPeak = idx === peakMonthIdx;
      const daysCount = isPeak ? Math.max(m.days, 12) : m.days;
      btn.className = 'yj-stamp';
      if (isPeak) btn.classList.add('is-peak');
      else if (daysCount > 0) btn.classList.add('is-stamped');

      const label = currentLang === 'zh' ? m.zh : m.en;
      const sub =
        daysCount > 0
          ? currentLang === 'zh'
            ? `${daysCount} 天`
            : `${daysCount} DAYS`
          : currentLang === 'zh'
            ? '未启'
            : 'OFF';

      btn.innerHTML = `<strong>${label}</strong><span>${sub}</span>`;

      if (isPeak) {
        const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        ring.setAttribute('viewBox', '0 0 86 86');
        ring.setAttribute('class', 'yj-peak-loop');
        ring.innerHTML =
          '<path d="M12,42 C10,16 32,7 55,10 C75,13 80,35 76,55 C72,74 44,82 22,74 C7,68 4,46 13,26" fill="none" stroke="#f46b5b" stroke-width="2.6" stroke-linecap="round"/>';
        btn.appendChild(ring);
      }

      btn.addEventListener('click', () => {
        if (stampNote) {
          stampNote.textContent =
            currentLang === 'zh'
              ? `${m.zh}印记：${isPeak ? '年度红笔峰值月 · ' : ''}${m.noteZh}`
              : `${m.en} Stamp: ${isPeak ? 'Peak Month · ' : ''}${m.noteEn}`;
        }
      });

      stampsGrid.appendChild(btn);
    });
  }

  function updateMrzAndMetrics() {
    const daysEl = document.getElementById('yj-days-val');
    const spacesEl = document.getElementById('yj-spaces-val');
    const mrzLine1 = document.getElementById('yj-mrz-1');
    const mrzLine2 = document.getElementById('yj-mrz-2');
    const summaryEl = document.getElementById('yj-year-summary');

    if (daysEl) daysEl.textContent = String(passportDays);
    if (spacesEl) spacesEl.textContent = String(passportSpaces);

    const cleanName = passportOwner.replace(/[^\w]/g, '').toUpperCase().slice(0, 10) || 'READER';
    const cleanCity = passportCity.replace(/[^\w]/g, '').toUpperCase().slice(0, 10) || 'SHANGHAI';
    const peakEn = MONTHS[peakMonthIdx]?.en || 'DEC';
    const peakZh = MONTHS[peakMonthIdx]?.zh || '十二月';

    if (mrzLine1) mrzLine1.textContent = `P<YUEJI<<${cleanName}<<${cleanCity}<<<<<<<<<<<<`.slice(0, 40);
    if (mrzLine2) mrzLine2.textContent = `YJ2026<<${passportDays}D<<${passportSpaces}SP<<PEAK<${peakEn}<<<<<<<<26`.slice(0, 40);

    if (summaryEl) {
      summaryEl.textContent =
        currentLang === 'zh'
          ? `你从三月启程记录，全年共有 ${passportDays} 天沉浸在深度阅读与 ${passportSpaces} 处独立空间里。${peakZh}是你集章最频繁的峰值月。`
          : `You began in March and collected stamps across ${passportDays} reading days and ${passportSpaces} spaces. ${peakEn} was your peak month.`;
    }
  }

  // Custom Passport Issuer Form (Spread 3)
  const issueForm = document.getElementById('yj-issue-form');
  issueForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('yj-in-name');
    const cityInput = document.getElementById('yj-in-city');
    const daysInput = document.getElementById('yj-in-days');
    const spacesInput = document.getElementById('yj-in-spaces');
    const peakInput = document.getElementById('yj-in-peak');

    if (nameInput && 'value' in nameInput && nameInput.value.trim()) {
      passportOwner = nameInput.value.trim();
    }
    if (cityInput && 'value' in cityInput && cityInput.value.trim()) {
      passportCity = cityInput.value.trim();
    }
    if (daysInput && 'value' in daysInput) {
      passportDays = Math.max(1, Math.min(365, Number(daysInput.value || 48)));
    }
    if (spacesInput && 'value' in spacesInput) {
      passportSpaces = Math.max(1, Math.min(180, Number(spacesInput.value || 21)));
    }
    if (peakInput && 'value' in peakInput) {
      peakMonthIdx = Number(peakInput.value || 11);
    }

    if (pillLabel) {
      pillLabel.textContent =
        currentLang === 'zh'
          ? `正在查看「${passportOwner}」的 2026 阅迹护照`
          : `Viewing ${passportOwner}'s 2026 YUEJI Passport`;
    }

    updateMrzAndMetrics();
    renderStamps();
    goToSpread(1);
  });

  // Bilingual Toggle
  function applyLang() {
    document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
      const val = el.getAttribute(currentLang === 'zh' ? 'data-zh' : 'data-en');
      if (val) el.textContent = val;
    });
    if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
    if (pillLabel) {
      pillLabel.textContent =
        currentLang === 'zh'
          ? `正在查看「${passportOwner}」的 2026 阅迹护照`
          : `Viewing ${passportOwner}'s 2026 YUEJI Passport`;
    }
    updateMrzAndMetrics();
    renderStamps();
  }

  langBtn?.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    applyLang();
  });

  updateMrzAndMetrics();
  renderStamps();
  goToSpread(0);
})();
