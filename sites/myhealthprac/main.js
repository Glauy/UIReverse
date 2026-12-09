const ASSAYS = [
  { val: '28.4', unit: 'cmol/kg', name: { en: 'Cation Exchange (CEC)', zh: '阳离子交换量' }, desc: { en: 'Indicates clay-humus nutrient holding resilience.', zh: '衡量粘土腐殖质持肥锁水能力。' }, cubes: 4 },
  { val: '4.2', unit: '%', name: { en: 'Active Carbon Pool', zh: '活性有机碳' }, desc: { en: 'Feeds subterranean fungal hyphae networks.', zh: '滋养地下菌根共生网络的核心碳源。' }, cubes: 5 },
  { val: '190', unit: 'mg/kg', name: { en: 'Exchangeable Potassium', zh: '速效钾含量' }, desc: { en: 'Governs veraison sugar translocation and drought valve.', zh: '调控果实转色期糖分转运与气孔耐旱。' }, cubes: 3 },
  { val: '6.4', unit: 'pH', name: { en: 'Subsoil Acidity', zh: '底土酸碱度' }, desc: { en: 'Determines passive iron and phosphorus uptake.', zh: '决定铁磷元素在根系边界的有效溶解度。' }, cubes: 4 },
  { val: '410', unit: 'µg/g', name: { en: 'Mycorrhizal Biomass', zh: '丛枝菌根生物量' }, desc: { en: 'Reflects living symbiotic exchange across roots.', zh: '直接体现葡萄根须与真菌养分互换活性。' }, cubes: 5 },
];

const HORIZON_STEPS = [
  {
    badge: { en: 'WITHIN 48 HOURS', zh: '48 小时内' },
    title: { en: 'Full Core Assay', zh: '完成全土层实验室化验' },
    sub: { en: '52 trace minerals, pH horizons & bulk compaction mapped', zh: '精准测绘 52 项微量矿物与紧实度断面' },
    bullets: {
      en: [
        'Auger core logged cleanly via barcode in your parcel row.',
        'Infrared spectroscopy reads clay-silt ratios alongside calcium balance.',
        'Early micronutrient drift flagged before canopy shoot elongation.',
      ],
      zh: [
        '田间钻芯采样后扫码绑定对应行距地块档案。',
        '红外光谱仪同步输出钙镁比、微量硼锌与粘砂砾占比。',
        '在新梢抽枝前提前预警潜在隐性缺素倾向。',
      ],
    },
    rot: 0,
  },
  {
    badge: { en: 'WITHIN 30 DAYS', zh: '30 天周期内' },
    title: { en: 'Targeted Amendment', zh: '微生物菌肥与覆草处方落地' },
    sub: { en: 'Cover-crop mixes & gypsum tonnage calibrated to parcel geometry', zh: '依据地块等高线与保水力精确配置豆科绿肥' },
    bullets: {
      en: [
        'Compacted tractor rows broken by deep daikon and rye seeding lists.',
        'Irrigation schedule adjusted automatically by sub-surface EC telemetry.',
        'Excess nitrogen avoided to protect concentrated skin tannin density.',
      ],
      zh: [
        '针对农机压实带精准下发深根萝卜与黑麦草破土播种方案。',
        '滴灌时长依据根际电导率实测曲线动态微调。',
        '精准拦截过量氮肥输入，守住酿酒单宁浓缩度。',
      ],
    },
    rot: 120,
  },
  {
    badge: { en: 'FULL VINTAGE', zh: '完整酿造年份' },
    title: { en: 'Carbon Lift Proof', zh: '跨年份有机碳汇与抗旱演化' },
    sub: { en: 'Track organic matter gains & harvest ripeness across successive years', zh: '逐年累计记录有机质攀升与雨水下渗增幅' },
    bullets: {
      en: [
        'Auditable year-over-year soil carbon baseline for organic certification.',
        'Root depth progression correlated directly with harvest Brix kinetics.',
        'Lower fungicide dependency as natural soil immunity stabilizes.',
      ],
      zh: [
        '生成可直接用于有机认证审查的历年固碳增量档案。',
        '根系下扎深度与采收糖酸曲线同步复盘比对。',
        '随着根际有益菌群落重建，逐年削减外源化学药剂投入。',
      ],
    },
    rot: 240,
  },
];

const MODES = [
  {
    key: 'probes',
    label: { en: 'Root Probes', zh: '根系探针' },
    kicker: { en: 'MODE 01 · ROOT PROBES', zh: '模式 01 · 原位传感器' },
    title: { en: 'Continuous Moisture & Salinity', zh: '原位水盐电导率持续监测' },
    desc: {
      en: 'Ceramic-tipped rods seated at 35cm and 90cm sample deep root drawdowns without false wet readings after brief summer mist.',
      zh: '埋设于 35cm 与 90cm 深度层的陶瓷头传感探棒，避免短暂小雨造成的表土湿润误判。',
    },
    statA: '35–90cm Depth',
    statB: '15-Min Pulse',
  },
  {
    key: 'lab',
    label: { en: 'Soil Lab', zh: '土壤光谱' },
    kicker: { en: 'MODE 02 · SOIL LAB', zh: '模式 02 · 实验室化验' },
    title: { en: '52-Point Ion & Fungal Ratios', zh: '52 项矿物离子与菌丝比分析' },
    desc: {
      en: 'Combines wet chemistry Mehlich-3 digests with fungal-to-bacterial DNA biomass counts to uncover living structure.',
      zh: '将标准化学浸提法与真菌/细菌生物量比例测定整合进单一简化指数报告。',
    },
    statA: '52 Markers',
    statB: '48h Turnaround',
  },
  {
    key: 'amend',
    label: { en: 'Remineralize', zh: '配方调理' },
    kicker: { en: 'MODE 03 · REMINERALIZE', zh: '模式 03 · 精准补矿' },
    title: { en: 'Clean Kilogram-per-Hectare Dosing', zh: '按公顷精确拆解的矿物改良单' },
    desc: {
      en: 'Converts laboratory PPM deviations directly into bag counts of basalt rock dust, kelp meal, or gypsum for cellar hands.',
      zh: '把枯燥的 PPM 化验偏差直接翻译成玄武岩矿粉与石膏的每行抛撒公斤数。',
    },
    statA: 'Zero Guesswork',
    statB: 'Pre-Budbreak',
  },
  {
    key: 'frost',
    label: { en: 'Frost Watch', zh: '霜冻预警' },
    kicker: { en: 'MODE 04 · FROST WATCH', zh: '模式 04 · 冷害气象哨兵' },
    title: { en: 'Slope Inversion Thermal Mapping', zh: '山坡逆温层夜间低温预报' },
    desc: {
      en: 'Microclimate loggers placed along lower cold-air drainage basins alert crew hours before critical -1.5°C dew-point drops.',
      zh: '沿低洼冷空气蓄积带布设微小气象记录仪，提前三小时发送临界霜冻阈值提醒。',
    },
    statA: '±0.2°C Accuracy',
    statB: 'SMS Escalation',
  },
  {
    key: 'ledger',
    label: { en: 'Estate Log', zh: '地块全档' },
    kicker: { en: 'MODE 05 · ESTATE LOG', zh: '模式 05 · 多年代账本' },
    title: { en: 'Shared Agronomist & Grower Memory', zh: '农艺师与庄园共治历史档案馆' },
    desc: {
      en: 'Every cover crop seeding, plow pass, and foliar kelp application remains indexed beneath each parcel forever.',
      zh: '每一轮生草播种、松土及叶面补锌动作永久与葡萄藤地块档案关联检索。',
    },
    statA: 'Multi-Vintage',
    statB: 'CSV / PDF Sync',
  },
];

const FAQS = [
  {
    q: { en: 'How deep should soil cores be sampled for mature vines?', zh: '老藤葡萄园采集土芯一般建议钻取多深？' },
    a: {
      en: 'Standard estates sample two horizons per block: topsoil (0–30cm) for microbial cover crops and subsoil (30–60cm) where feeder roots anchor.',
      zh: '常规产区建议分表土层（0–30cm 监测覆草活性）与底土层（30–60cm 监测深层根系矿质吸收）双层取样。',
    },
  },
  {
    q: { en: 'Can consulting agronomists onboard multiple client vineyards?', zh: '独立农艺顾问是否可以同时管理数十座委托酒庄？' },
    a: {
      en: 'Yes. The Agronomist Workspace indexes up to 250 separate estate accounts under one multi-block dashboard with shared lab exports.',
      zh: '可以。顾问端工作区支持单账户集中托管高达 250 座独立庄园地块，并支持一键生成标准化白标建议书。',
    },
  },
  {
    q: { en: 'What is included in the quarterly pre-budbreak core kit?', zh: '季度检测邮寄礼盒内含哪些采集工具？' },
    a: {
      en: 'Each padded sample crate ships with 4 sterile soil sleeves, prepaid courier pouches, barcode soil labels, and moisture liner wraps.',
      zh: '每套采集箱内包含 4 支无菌密封土样管、预付费冷链回寄袋、抗湿防水地块二维码贴纸及防污手套。',
    },
  },
];

const I18N = {
  en: {
    'nav.hub': '← Index',
    'nav.assays': 'Soil Assays',
    'nav.horizon': 'Timeline',
    'nav.modes': 'Care Modes',
    'nav.personas': 'For Growers',
    'nav.faq': 'FAQ',
    'nav.waitlist': 'Join Waitlist',
    'hero.kicker': 'PREDICTIVE SOIL BIOLOGY · FOR ESTATE GROWERS & AGRONOMISTS',
    'hero.title': 'See Beneath the Vine. Read Every Root Layer.',
    'hero.sub':
      'Most growers react after chlorosis or mildew has already damaged yields. Terrametrics pairs deep soil core assays with live root-zone telemetry to guide amendments weeks before budbreak.',
    'hero.cta': 'Request Estate Kit',
    'hero.report': 'Dissection Report ↗',
    'assay.kicker': 'LIVE SUBSOIL MARKERS · 48-HOUR SPECTROSCOPY PANEL',
    'assay.title': 'What our mineral & fungal panels quantify across every block',
    'horizon.kicker': 'CONTINUOUS VINTAGE HORIZON',
    'horizon.title': 'Clarity calibrated across seasons',
    'horizon.t0': 'Within 48h',
    'horizon.t1': 'Within 30 Days',
    'horizon.t2': 'Full Vintage',
    'modes.kicker': 'FIVE OPERATIONAL LENSES',
    'modes.title': 'Your vineyard telemetry tailored to each moment',
    'modes.metricLabel': 'KEY TARGET',
    'modes.cadenceLabel': 'CADENCE',
    'dual.leftKicker': 'FOR ESTATE GROWERS',
    'dual.leftTitle': 'Single-Block Stewardship',
    'dual.leftDesc': 'Plain-English compost tea ratios, cover-crop timing, and drought-stress alerts without agronomist jargon.',
    'dual.l1': '· Seasonal soil carbon & microbial balance index',
    'dual.l2': '· Automatic deficit-irrigation pause windows',
    'dual.l3': '· Parcel-by-parcel mineral deficiency prevention',
    'dual.rightKicker': 'FOR CONSULTING AGRONOMISTS',
    'dual.rightTitle': 'Multi-Estate Lab Synthesis',
    'dual.rightDesc': 'Compare 200+ regional blocks side by side, batch-sign soil prescriptions, and export ISO lab tables.',
    'dual.r1': '· Raw ICP-MS trace-metal CSV & lab signature export',
    'dual.r2': '· Pattern flags across limestone, clay, and schist slopes',
    'dual.r3': '· Shareable client PDF prescription dossiers',
    'faq.kicker': 'QUICK ANSWERS',
    'faq.title': 'Frequently asked by vineyards',
    'waitlist.title': 'Soil holds the archive — we help you read it.',
    'waitlist.sub': 'Reserve Q1 pre-budbreak core assay kits for your estate or consultancy practice.',
    'waitlist.submit': 'Join Waitlist',
    'footer.hub': 'Archive Hub',
    'footer.report': 'UI Analysis Report ↗',
  },
  zh: {
    'nav.hub': '← 返回索引',
    'nav.assays': '核心指标',
    'nav.horizon': '时间轴',
    'nav.modes': '五维模式',
    'nav.personas': '双角色端',
    'nav.faq': '常见问题',
    'nav.waitlist': '申请候补',
    'hero.kicker': '预测性土壤微生物科学 · 面向庄园种植者与农艺顾问',
    'hero.title': '穿透藤蔓之下，读懂每一寸根系土层。',
    'hero.sub':
      '多数果园在叶片黄化或霉病蔓延后才仓促补救。Terrametrics 融合深层土芯化验与原位水盐探针数据，在春芽萌发数周前给出精准干预路径。',
    'hero.cta': '申领春季土芯盒',
    'hero.report': '查看中文分析报告 ↗',
    'assay.kicker': '48 小时实验室全谱面板 · 量化地下微生态',
    'assay.title': '每个葡萄园小区均可追踪的根际核心指针',
    'horizon.kicker': '跨季节生长时间轴',
    'horizon.title': '随着酿造年份校准的认知确定性',
    'horizon.t0': '48 小时出谱',
    'horizon.t1': '30 天调理',
    'horizon.t2': '完整年份',
    'modes.kicker': '五维田间操作面板',
    'modes.title': '随农事节点灵活切换的数据视图',
    'modes.metricLabel': '聚焦指标',
    'modes.cadenceLabel': '采样频率',
    'dual.leftKicker': '面向庄园经营者',
    'dual.leftTitle': '清晰直观的单一地块管家',
    'dual.leftDesc': '用平实语言拆解堆肥菌液配比、免耕覆草窗期与缺水临界值，告别晦涩化验单。',
    'dual.l1': '· 季度土壤固碳量与菌丝网络活力总评分',
    'dual.l2': '· 依据实测张力自动触发滴灌暂停窗口',
    'dual.l3': '· 精准到具体行号的硼锌缺素防治卡',
    'dual.rightKicker': '面向专业顾问与研究所',
    'dual.rightTitle': '跨产区多地块实验室协同',
    'dual.rightDesc': '横向对比两百余座坡地砾石与粘土地块数据，批量签发农艺改良单并导出原始 CSV。',
    'dual.r1': '· 开放原始质谱仪微量金属 CSV 接口同步',
    'dual.r2': '· 自动标记灰岩、粘土与片岩坡面结构演变规律',
    'dual.r3': '· 一键导出带批注的庄园主简报归档件',
    'faq.kicker': '快速问答',
    'faq.title': '种植庄园主常见疑问',
    'waitlist.title': '土壤写下了风土的密码，我们帮您逐行译出。',
    'waitlist.sub': '预订第一季度萌芽前实验室采集盒及顾问席位配额。',
    'waitlist.submit': '加入候补名单',
    'footer.hub': '返回展示总览',
    'footer.report': '中文逆向报告 ↗',
  },
};

let lang = 'en';
let currentMode = 0;

function renderAssayMarquee() {
  const track = document.getElementById('assay-marquee-track');
  const doubled = [...ASSAYS, ...ASSAYS];
  track.innerHTML = doubled
    .map((a) => {
      const pips = Array.from({ length: 5 }, (_, i) => `<span class="cube-pip ${i < a.cubes ? 'is-lit' : ''}"></span>`).join('');
      return `
        <article class="mr-4 flex w-72 shrink-0 flex-col justify-between rounded-2xl border border-[var(--mhp-border)] bg-[var(--mhp-paper)] p-6">
          <div>
            <div class="flex items-baseline justify-between gap-2">
              <div class="flex items-baseline gap-1.5">
                <span class="font-mono-tm text-3xl font-medium">${a.val}</span>
                <span class="font-mono-tm text-xs text-[var(--mhp-muted)]">${a.unit}</span>
              </div>
              <div class="flex gap-1" aria-label="Intensity ${a.cubes} of 5">${pips}</div>
            </div>
            <h3 class="mt-4 text-base font-medium">${a.name[lang]}</h3>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-[var(--mhp-muted)]">${a.desc[lang]}</p>
        </article>
      `;
    })
    .join('');
}

function updateHorizon(idx) {
  const step = HORIZON_STEPS[idx];
  document.getElementById('dial-sweep').style.transform = `rotate(${step.rot}deg)`;
  document.getElementById('dial-badge').textContent = step.badge[lang];
  document.getElementById('dial-headline').textContent = step.title[lang];
  document.getElementById('dial-sub').textContent = step.sub[lang];

  document.getElementById('horizon-bullets').innerHTML = step.bullets[lang]
    .map(
      (b, i) => `
      <div class="rounded-xl border border-white/15 bg-white/[0.04] p-5">
        <span class="font-mono-tm text-xs text-[var(--mhp-beige)]">0${i + 1}</span>
        <p class="mt-1.5 text-sm leading-relaxed text-white/90">${b}</p>
      </div>
    `
    )
    .join('');

  document.querySelectorAll('.horizon-tab').forEach((tab, tIdx) => {
    const active = tIdx === idx;
    tab.classList.toggle('bg-white', active);
    tab.classList.toggle('text-black', active);
    tab.classList.toggle('text-white', !active);
  });
}

function renderModes() {
  const bar = document.getElementById('modes-tab-bar');
  bar.innerHTML = MODES.map(
    (m, i) => `
      <button
        type="button"
        data-mode="${i}"
        class="rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
          i === currentMode
            ? 'border-black bg-black text-white'
            : 'border-[var(--mhp-border)] bg-white text-[var(--mhp-black)] hover:border-black'
        }"
      >
        ${m.label[lang]}
      </button>
    `
  ).join('');

  bar.querySelectorAll('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      currentMode = Number(b.getAttribute('data-mode'));
      renderModes();
    });
  });

  const m = MODES[currentMode];
  document.getElementById('mode-kicker').textContent = m.kicker[lang];
  document.getElementById('mode-title').textContent = m.title[lang];
  document.getElementById('mode-desc').textContent = m.desc[lang];
  document.getElementById('mode-stat-a').textContent = m.statA;
  document.getElementById('mode-stat-b').textContent = m.statB;
}

function renderFaqs() {
  const list = document.getElementById('faq-list');
  list.innerHTML = FAQS.map(
    (f, i) => `
      <div class="faq-item py-5" data-open="${i === 0 ? 'true' : 'false'}">
        <button type="button" class="faq-trigger flex w-full items-center justify-between gap-4 text-left text-base font-medium">
          <span>${f.q[lang]}</span>
          <span class="font-mono-tm text-lg text-[var(--mhp-muted)]">${i === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-body">
          <div class="faq-inner pt-3 text-sm leading-relaxed text-[var(--mhp-muted)]">
            ${f.a[lang]}
          </div>
        </div>
      </div>
    `
  ).join('');

  list.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      const isOpen = parent.getAttribute('data-open') === 'true';
      parent.setAttribute('data-open', isOpen ? 'false' : 'true');
      btn.querySelector('span:last-child').textContent = isOpen ? '+' : '−';
    });
  });
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderAssayMarquee();
  updateHorizon(0);
  renderModes();
  renderFaqs();
}

function init() {
  renderAssayMarquee();
  updateHorizon(0);
  renderModes();
  renderFaqs();

  document.querySelectorAll('.horizon-tab').forEach((btn) => {
    btn.addEventListener('click', () => updateHorizon(Number(btn.getAttribute('data-step'))));
  });

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  document.getElementById('waitlist-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('waitlist-status').textContent =
      lang === 'zh'
        ? '✓ 已加入第一季度实验室样品盒优先候补名单。'
        : '✓ Priority Waitlist confirmed for Q1 soil core kit dispatch.';
  });
}

init();
