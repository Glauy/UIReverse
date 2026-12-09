const i18n = {
  en: {
    'nav.hub': '← Hub',
    'nav.tools': 'Roaster Tools',
    'nav.dispatches': 'Dispatches',
    'nav.archive': 'Crop Archive',
    'nav.experts': 'Head Cuppers',
    'nav.cta': 'Get Weekly Report',
    'hero.kicker': 'Green-Bean Agronomy & Roastery Intelligence',
    'hero.title': 'Stay ahead of every single coffee harvest.',
    'hero.subtitle':
      'Join 44,000+ head roasters, green buyers, and café operators reading our zero-fluff origin moisture logs, curve benchmarks, and container freight briefings every Tuesday.',
    'hero.ctaBtn': 'Subscribe Free',
    'hero.note': 'Free weekly dispatch · Direct Ethiopia, Colombia & Yunnan farm quotes',
    'tools.kicker': '01 · Tested Roastery Index',
    'tools.title': 'The best hardware & software to run your roastery',
    'tools.cAll': 'All Verified',
    'tools.cLog': 'Roast Loggers',
    'tools.cMoist': 'Moisture & Aw',
    'tools.cWater': 'Water Chemistry',
    'tools.empty': 'No matching roastery hardware found for that query.',
    'disp.kicker': '02 · Featured Field Report',
    'disp.title': 'Why 2026 Washed Guji lots demand 18% shorter Maillard windows',
    'disp.subtitle':
      'Unusually cool nocturnal dew in southern Oromia dense-packed endosperm cell walls. Cutting gas by 12% right at yellowing prevents scorched tip bitterness across cast-iron drums.',
    'arch.kicker': '03 · Past Crop Briefings',
    'arch.title': 'Read recent weekly origin & equipment breakdowns',
    'arch.i1Title': 'Puer Menglian high-altitude washed Catimor breaks 87.5 SCA ceiling',
    'arch.i2Title': 'Hermetic GrainPro vs vacuum foil over 90-day Suez rerouting',
    'arch.readBtn': 'Read Dispatch',
    'exp.title': 'Contributed by working Q-Graders & kiln technicians',
    'exp.q1':
      '“Replaced three erratic green-broker PDFs with Roast & Crumb’s moisture benchmarks—saved two full container lots from faded-crop stasis.”',
    'exp.q2': '“The Maillard drop curves for high-density Yunnan harvests cut our sample waste in half within two production weeks.”',
    'exp.q3': '“Independent cafes finally understand farmgate parchment drying math before negotiating FOB price floors.”',
  },
  zh: {
    'nav.hub': '← 返回合集',
    'nav.tools': '烘焙工具库',
    'nav.dispatches': '产季特稿',
    'nav.archive': '往期周报',
    'nav.experts': '杯测顾问',
    'nav.cta': '订阅每周农报',
    'hero.kicker': '精品生豆农艺与烘焙曲线周刊',
    'hero.title': '把握全球每一轮咖啡产季风味先机。',
    'hero.subtitle':
      '已有 44,000+ 主烘焙师、生豆买手与独立咖啡馆主理人每周二固定查收：零水分的产区含水率实测、热力学烘焙曲线及海运货柜报价。',
    'hero.ctaBtn': '免费订阅周报',
    'hero.note': '每周二准时送达 · 覆盖埃塞俄比亚、哥伦比亚及云南直采行情',
    'tools.kicker': '01 · 实测硬件与软件工具索引',
    'tools.title': '历经 300 家烘焙工坊实地检验的生产力装备库',
    'tools.cAll': '全部入选',
    'tools.cLog': '曲线记录仪',
    'tools.cMoist': '水活度 / 含水率',
    'tools.cWater': '萃取水质调节',
    'tools.empty': '未检索到匹配的烘焙工坊工具或关键词。',
    'disp.kicker': '02 · 本期深度产季观察',
    'disp.title': '为何 2026 水洗古吉（Guji）必须缩短 18% 梅纳反应窗',
    'disp.subtitle':
      '今冬奥罗米亚高地罕见的夜间寒露令生豆胚乳细胞壁更加紧实。在转黄点前调降 12% 火力可彻底规避铸铁滚筒尖端焦苦杂味。',
    'arch.kicker': '03 · 往期产区与仓储评测档案',
    'arch.title': '翻阅近期生豆产区与工坊器材对比实测',
    'arch.i1Title': '普洱孟连高海拔水洗卡蒂姆突破 87.5 分杯测上限复盘',
    'arch.i2Title': '绕行好望角 90 天航程：GrainPro 气密袋与真空铝箔箱失水率对照',
    'arch.readBtn': '展开速览',
    'exp.title': '由一线持证 Q-Grader 与炉窑工程师联袂供稿',
    'exp.q1': '“我们用 Roast & Crumb 的活度警戒线替换掉杂乱的生豆商报价表，当季多挽回了两整柜豆子的鲜活果酸。”',
    'exp.q2': '“这份高密度云南豆升温曲线让我们的试烘生豆损耗在两周内直接减半。”',
    'exp.q3': '“精品咖啡馆主在压价 FOB 底价前，终于看懂产地羊皮纸晾晒背后的真实时间成本了。”',
  },
};

const toolsCatalog = [
  {
    cat: 'loggers',
    title: 'Cropster Roast v5.2',
    meta: 'Thermocouple Telemetry · USB/Modbus',
    descEn: 'Sub-second bean probe Rate-of-Rise curves with batch-to-batch gas pressure overlay.',
    descZh: '毫秒级豆温升温率曲线（RoR），支持历次同款豆燃气表压叠图对比。',
    metric: '1.2 ms poll',
  },
  {
    cat: 'moisture',
    title: 'Sinar BeanPro 6070',
    meta: 'Moisture & Bulk Density · Whole Bean',
    descEn: 'Instant dielectric capacitance check across 8–14% green moisture without crushing samples.',
    descZh: '免粉碎整豆介电常数值测算，3 秒同时输出含水率与松装密度读数。',
    metric: '±0.15% err',
  },
  {
    cat: 'water',
    title: 'Lotus Drops Mg/KH Kit',
    meta: 'Brewing Mineral Titration · 450ppm Buffers',
    descEn: 'Balance carbonate hardness and magnesium extraction ionic traps for ultralight Nordic roasts.',
    descZh: '精密滴定镁离子与碳酸氢盐缓冲比，专为浅烘单品激发清澈花果香。',
    metric: 'GH 55 · KH 25',
  },
  {
    cat: 'moisture',
    title: 'AquaLab TDL Water Activity',
    meta: 'Chilled Mirror · Storage Shelf Forecast',
    descEn: 'Predict woody fade months in advance by pinning green parchment Aw under 0.56.',
    descZh: '提前四个月预警木质老化退化曲线，严格将鲜豆水活度锁在 0.56 Aw 内。',
    metric: '0.54 Aw ref',
  },
  {
    cat: 'loggers',
    title: 'Artisan Open Scope',
    meta: 'Open-Source PID · Raspberry / Mac',
    descEn: 'Zero-subscription PID exhaust fan & drum speed logger trusted by garage craft roasters.',
    descZh: '零年费开源排风与滚筒变频实时记录套件，兼容全系商用与小型打样机。',
    metric: 'GPLv3 Free',
  },
  {
    cat: 'water',
    title: 'BWT Bestmax RO Blend',
    meta: 'Bypass Ion Cartridge · Espresso Line',
    descEn: 'Prevent brass boiler scale buildup while retaining sweet buffer minerals across high-volume bars.',
    descZh: '高出杯量意式吧台防垢兼保留甜感矿物质的商用旁通软化滤芯组。',
    metric: '42 ppm TDS',
  },
];

const issuesData = {
  184: {
    enTitle: 'Issue #184 · Puer Menglian Washed Catimor Cupping Notes',
    zhTitle: '第 184 期 · 云南孟连高海拔水洗卡蒂姆实测手记',
    enBody:
      'Harvested at 1,680m on crimson clay benches: 36-hour underwater fermentation dropped pH cleanly to 4.1 before parabolic tray drying reduced green moisture to 10.6%. Roast drop at 199°C yielded sparkling white peach, oolong finish, and zero astringency.',
    zhBody:
      '采自 1,680 米红壤梯田，经 36 小时水下控温发酵至 pH 4.1 后转高架床慢干至 10.6% 含水率。199°C 下豆呈现出极明亮的白桃果汁感与高山乌龙尾韵，毫无涩尾。',
  },
  183: {
    enTitle: 'Issue #183 · 90-Day Sea Freight Moisture Loss Report',
    zhTitle: '第 183 期 · 绕行 90 天海运含水率流失对照试验',
    enBody:
      'Side-by-side warehouse inspection at Port of Rotterdam showed standard single-liner burlap lost 1.1% moisture along humid deck edges, whereas sealed multi-layer hermetic liners held original 0.54 Aw stability across the entire 12-week crossing.',
    zhBody:
      '鹿特丹港开柜抽样对照显示：传统单层麻袋在漫长海运边角箱失水达 1.1%，而多层阻隔气密内衬袋全程 12 周稳定将生豆锁定在初始 0.54 Aw 活性水平。',
  },
};

let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentCat = 'all';
let searchTerm = '';

const toolsGrid = document.getElementById('toolsGrid');
const toolsEmpty = document.getElementById('toolsEmpty');

function renderTools() {
  const q = searchTerm.trim().toLowerCase();
  const filtered = toolsCatalog.filter((t) => {
    const matchCat = currentCat === 'all' || t.cat === currentCat;
    const text = `${t.title} ${t.meta} ${t.descEn} ${t.descZh}`.toLowerCase();
    return matchCat && (!q || text.includes(q));
  });

  toolsGrid.innerHTML = '';
  if (filtered.length === 0) {
    toolsEmpty.classList.remove('hidden');
    return;
  }
  toolsEmpty.classList.add('hidden');

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'nr-card flex flex-col justify-between p-6';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono-nr text-[11px] font-semibold uppercase text-[var(--nr-secondary)]">${item.meta}</span>
          <span class="font-mono-nr text-xs font-bold text-[var(--nr-tertiary)]">${item.metric}</span>
        </div>
        <h3 class="mt-3 text-lg font-extrabold text-[var(--nr-ink)]">${item.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--nr-muted)]">${currentLang === 'zh' ? item.descZh : item.descEn}</p>
      </div>
    `;
    toolsGrid.appendChild(card);
  });
}

function applyTranslations() {
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById('toolSearch').placeholder =
    currentLang === 'zh' ? '筛选水分仪、曲线记录、水处理...' : 'Search meters, loggers, water...';
  renderTools();
}

// Category filter clicks
document.querySelectorAll('.nr-cat-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentCat = btn.getAttribute('data-cat');
    document.querySelectorAll('.nr-cat-btn').forEach((b) => {
      b.className =
        'nr-cat-btn rounded-lg border border-[var(--nr-border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--nr-muted)] hover:text-black whitespace-nowrap shrink-0';
    });
    btn.className =
      'nr-cat-btn rounded-lg bg-[var(--nr-primary)] px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0';
    renderTools();
  });
});

document.getElementById('toolSearch').addEventListener('input', (e) => {
  searchTerm = e.target.value;
  renderTools();
});

// Subscription form validation
const subForm = document.getElementById('subscribeBox');
const subFeedback = document.getElementById('subFeedback');
subForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('dispatchEmail').value.trim();
  if (!email || !email.includes('@')) {
    subFeedback.textContent =
      currentLang === 'zh' ? '请输入有效的电子邮箱地址。' : 'Please enter a valid work email address.';
    subFeedback.style.color = '#f57227';
    return;
  }
  subFeedback.textContent =
    currentLang === 'zh'
      ? `订阅确认：已将第 185 期产季农报发送至 ${email}`
      : `Confirmed: Issue #185 queued for ${email}`;
  subFeedback.style.color = '#353a1e';
});

// Dispatch Issue Reader
const issueReader = document.getElementById('issueReader');
document.querySelectorAll('.nr-read-issue').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-issue');
    const info = issuesData[id];
    if (!info) return;
    document.getElementById('readerTitle').textContent = currentLang === 'zh' ? info.zhTitle : info.enTitle;
    document.getElementById('readerBody').textContent = currentLang === 'zh' ? info.zhBody : info.enBody;
    issueReader.classList.remove('hidden');
  });
});

document.getElementById('closeReaderBtn').addEventListener('click', () => {
  issueReader.classList.add('hidden');
});

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyTranslations();
});

renderTools();
applyTranslations();
