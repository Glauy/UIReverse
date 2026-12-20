(function () {
  // Generate spiral steel wire coil
  const spiralCol = document.getElementById('spiralColumn');
  if (spiralCol) {
    for (let i = 0; i < 16; i++) {
      const ring = document.createElement('span');
      ring.className = 'spiral-wire';
      spiralCol.appendChild(ring);
    }
  }

  // Hero Rate Chit & Pricing Matrix synced selection
  let selectedTier = '全套溯源鉴真加火漆档案 · ¥1,280';
  const banner = document.getElementById('heroSelectedBanner');
  const planInput = document.getElementById('intakePlanInput');

  function updateSelectedTier(tierText) {
    selectedTier = tierText;
    if (banner) banner.textContent = '当前预选方案：' + tierText;
    if (planInput) planInput.value = tierText;
  }

  document.querySelectorAll('.chit-line').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chit-line').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const val = btn.getAttribute('data-tier');
      if (val) updateSelectedTier(val);
    });
  });

  // Burgundy binder tabs accordion
  const binderTabs = document.querySelectorAll('#binderStack .binder-tab');
  binderTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      binderTabs.forEach((t) => t.classList.remove('is-open'));
      tab.classList.add('is-open');
    });
  });

  // Spiral notebook carousel
  const QUOTES = [
    {
      img: '/src/assets/images/budao_coach_portrait_1797024075630.jpg',
      author: '沈敬之',
      meta: '独立计时表藏家 · 沪港私洽经手 19 枚孤品',
      body: '“朋友转来一枚 1978 年古董计时，表盘净洁到让我不敢下单。时匣用 40 倍偏振镜拍下了原厂夜光粉自然龟裂图谱，四天出齐火漆纸质册，交易全程毫无争议。”'
    },
    {
      img: '/src/assets/images/kura_portrait_recordist_1796782427234.jpg',
      author: '林微澜',
      meta: '银盐画廊主理人 · 复古旁轴收藏',
      body: '“以前收老 M3 最担心内部拼装或后镀镜片，现在无论买卖双方都会约定直接寄静安所核验。拿到火漆纸质册后才彻底踏实放款。”'
    },
    {
      img: '/src/assets/images/hengdu_partner_portrait_1797026817497.jpg',
      author: '周牧野',
      meta: '拍行钟表部外部状况顾问',
      body: '“最可贵的是他们完全不沾二手寄售买卖，只赚固定核验工本费。测出的六方位日差曲线与钢印编目已经成了私人交割的标准附卷。”'
    }
  ];

  let qIdx = 0;
  function renderQuote() {
    const d = QUOTES[qIdx];
    const p = document.getElementById('quotePhoto');
    const a = document.getElementById('quoteAuthor');
    const m = document.getElementById('quoteMeta');
    const b = document.getElementById('quoteBody');
    const c = document.getElementById('quoteCounter');
    if (p) p.src = d.img;
    if (a) a.textContent = d.author;
    if (m) m.textContent = d.meta;
    if (b) b.textContent = d.body;
    if (c) c.textContent = `档案回执 0${qIdx + 1} / 0${QUOTES.length}`;
  }

  document.getElementById('nextQuoteBtn')?.addEventListener('click', () => {
    qIdx = (qIdx + 1) % QUOTES.length;
    renderQuote();
  });

  document.getElementById('prevQuoteBtn')?.addEventListener('click', () => {
    qIdx = (qIdx - 1 + QUOTES.length) % QUOTES.length;
    renderQuote();
  });

  // Intake Modal handling
  const modal = document.getElementById('intakeModal');
  const form = document.getElementById('intakeForm');
  const result = document.getElementById('intakeResult');

  function openIntake(customPlan) {
    if (customPlan) updateSelectedTier(customPlan);
    if (result) result.textContent = '';
    modal?.classList.add('is-open');
    modal?.setAttribute('aria-hidden', 'false');
  }

  function closeIntake() {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('topBookBtn')?.addEventListener('click', () => openIntake());
  document.getElementById('heroBookBtn')?.addEventListener('click', () => openIntake());
  document.getElementById('closingBookBtn')?.addEventListener('click', () => openIntake());
  document.getElementById('closeIntakeBtn')?.addEventListener('click', closeIntake);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeIntake();
  });

  document.querySelectorAll('.tier-choose').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.getAttribute('data-plan');
      openIntake(p || selectedTier);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const num = 'SX-2026-' + String(Math.floor(1000 + Math.random() * 8999));
    if (result) {
      result.textContent = `✓ 已生成静安受理号 ${num}（${selectedTier}）。顺丰特安收件指引已备妥，请留意联络短信。`;
    }
  });

  // Bilingual switch
  const COPY = {
    zh: {
      nav_services: '鉴真项目',
      nav_process: '作业四步',
      nav_pricing: '公开费率',
      nav_faq: '常见问题',
      btn_start: '登记送检档号',
      hero_eyebrow: '上海静安所 · 独立钟表与光学仪器鉴真',
      hero_h1: '原件真伪。<br />可查的<span class="crimson-span">火漆封缄</span>',
      hero_lead: '我们专注二手复杂机械腕表与复古旁轴相机的开盖显微核验、原厂刻字比对与无损封缄归档，让每场藏品交割凭纸质档号说话。',
      btn_book: '预约登记送检档期 →',
      g_1: '4K 双机位开箱全录备查',
      g_2: '零寄售零抽成纯粹第三方',
      manifesto_h2: '我们不卖表，也不做居间撮合——<br />只替藏品写下一份可经复验的物证文书。',
      manifesto_p: '高价古董时计与旁轴相机的水深往往在于后换翻写盘、拼装机芯或非原厂玻璃。时匣绝不参与买卖佣金，每枚入库器物由两位十年以上维修背景的技师交叉盲测，留存 40 倍偏振显微照片供双方核对。',
      services_h2: '五类器物与显微归档服务',
      steps_h2: '四步严格物理归档',
      pricing_h2: '明码标价，绝不按表价抽成'
    },
    en: {
      nav_services: 'Services',
      nav_process: '4-Step Process',
      nav_pricing: 'Flat Fees',
      nav_faq: 'FAQ',
      btn_start: 'Start an Intake',
      hero_eyebrow: 'JING-AN ARCHIVE OFFICE · SHANGHAI',
      hero_h1: 'Heirlooms verified.<br />Filed &amp; <span class="crimson-span">Wax-Sealed</span>',
      hero_lead: 'Independent forensic inspection, 40x movement verification, and numbered wax-sealed archival dossiers for vintage wristwatches and rangefinder cameras.',
      btn_book: 'Book an inspection →',
      g_1: '4K unedited intake video',
      g_2: 'Zero consignment conflict',
      manifesto_h2: 'We neither broker sales nor charge commissions—<br />we write verifiable physical proof.',
      manifesto_p: 'Uncertain dials and swapped calibres cloud private collector trades. Shixia signs zero brokerage deals: two master technicians independently inspect every piece and seal a bound cotton-paper record.',
      services_h2: 'Five Forensic Filing Dossiers',
      steps_h2: 'Four physical archival steps',
      pricing_h2: 'Flat bench fees, never percentage cuts'
    }
  };

  let curLang = 'zh';
  document.getElementById('langBtn')?.addEventListener('click', () => {
    curLang = curLang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = curLang === 'zh' ? 'zh-CN' : 'en';
    const d = COPY[curLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && d[k]) el.innerHTML = d[k];
    });
  });
})();
