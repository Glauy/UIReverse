const i18n = {
  en: {
    'nav.hub': '← Hub',
    'nav.waterfall': 'Waterfall Lookup',
    'nav.bento': 'Rail Grid',
    'nav.network': 'Yard Network',
    'nav.roles': 'Freight Teams',
    'nav.cta': 'Test Waterfall',
    'hero.kicker': 'Intermodal Rail & Thermal Freight Orchestration',
    'hero.title': 'Build systems to route every freight corridor',
    'hero.subtitle':
      'Query 40+ European port manifests, rail siding schedules, and cold-storage telemetry in one sequential waterfall table—without fragmented freight spreadsheets.',
    'hero.primaryCta': 'Run Live Shipment Lookup',
    'hero.secondaryCta': 'Open Route Search (⌘K)',
    'hero.captionTag': 'ROTTERDAM · GRAZ CORRIDOR · LIVE TELEMETRY',
    'hero.captionText': '98.4% cold-chain slot verification before locomotive departure',
    'wf.kicker': '01 · Waterfall Carrier Lookup',
    'wf.title': 'Waterfall enrichment across 4 sequential rail & customs sources',
    'wf.subtitle':
      'If port manifest API lacks berth clearance, Loamworks automatically cascades through rail operator registries, cold-crate sensors, and bonded customs brokers until verified.',
    'wf.runBtn': 'Run Waterfall Lookup',
    'wf.metricTemp': 'CHAMBER TEMP',
    'wf.metricBerth': 'CLEARED BERTH',
    'bento.kicker': '02 · Asymmetric Routing Bento',
    'bento.title': 'Every yard play organized into vibrant modular tiles',
    'bento.c1Title': 'Instant locomotive swap detection across Alpine tunnels',
    'bento.c1Desc':
      'When Gotthard or Brenner freight passes slow beyond 25 minutes, Loamworks shifts cold-chain cargo onto parallel diesel-hybrid sidings before thermal buffers drain.',
    'bento.stat1': 'Median Reroute',
    'bento.stat2': 'Customs Match',
    'bento.stat3': 'Manual Emails',
    'bento.c2Title': 'Signed chamber seals every 90 seconds',
    'bento.c2Desc':
      'Sub-zero telemetry streams from independent wagon sensors verify uninterrupted glycol circulation across border handoffs.',
    'bento.c3Title': 'Zero idling at port cranes',
    'bento.c3Desc': 'Pre-assign crane bays via API 4 hours prior to vessel discharge.',
    'bento.c4Title': 'Automated EU border emissions & axle weight filing',
    'bento.c4Desc':
      'Compile Scope-3 rail savings certificates and CBAM border declarations directly from locomotive traction draw records.',
    'bento.c4Badge': 'Diesel Offset',
    'net.kicker': '03 · Connected Yards & Carriers',
    'net.title': 'Live schedules from 42 European rail hubs in one query',
    'net.subtitle':
      'No brittle EDI parsing or phone follow-ups. Hover over the counter-scrolling terminal towers to pause and inspect connected freight hubs.',
    'roles.title': 'Built for every hand along the steel corridor',
    'roles.t1': 'Rail Dispatchers',
    'roles.t2': 'Cold-Chain QA',
    'roles.t3': 'Customs Brokers',
    'cmd.title': 'LOAMWORKS QUICK COMMANDS',
    'cmd.item1': 'Run Multi-Source Waterfall Lookup',
    'cmd.item2': 'Inspect Alpine Re-Routing Bento',
    'cmd.item3': 'Browse 42 Connected Rail Hubs',
  },
  zh: {
    'nav.hub': '← 返回合集',
    'nav.waterfall': '瀑布流查询',
    'nav.bento': '编组便当格',
    'nav.network': '场站网络',
    'nav.roles': '团队角色',
    'nav.cta': '运行瀑布查询',
    'hero.kicker': '多式联运铁路与冷链温控智能调度中枢',
    'hero.title': '构建顺滑自动化的跨国货运走廊路由系统',
    'hero.subtitle':
      '在一张级联表格中依次查询 40+ 欧洲港务舱单、铁路股道时刻与冷柜实时探针数据——彻底告别碎片化的微信群与手工 Excel。',
    'hero.primaryCta': '立即演练多源瀑布查询',
    'hero.secondaryCta': '打开快捷路由命令 (⌘K)',
    'hero.captionTag': '鹿特丹 — 格拉茨走廊 · 实时轨旁遥测',
    'hero.captionText': '机车发车前完成 98.4% 冷链供电插槽自动校验',
    'wf.kicker': '01 · 级联瀑布流（Waterfall）多源核验引擎',
    'wf.title': '跨 4 级铁路承运商与海关接口顺次补齐货柜轨迹',
    'wf.subtitle':
      '若港务局接口缺少泊位放行记录，Loamworks 会自动向下顺延查询国家铁路局编组库、箱内无线温探针与保税清关行，直到锁定可靠时刻。',
    'wf.runBtn': '触发瀑布流顺次核验',
    'wf.metricTemp': '当前箱内温度',
    'wf.metricBerth': '核定接入股道',
    'bento.kicker': '02 · 不对称色块模块化便当工作台',
    'bento.title': '把复杂的编组场逻辑拆解成鲜明可触的模块化拼块',
    'bento.c1Title': '阿尔卑斯隧道慢行瞬时换挂机车侦测',
    'bento.c1Desc':
      '当圣哥达或布伦纳山口货运延误超过 25 分钟时，系统会在冷媒缓冲耗尽前自动锁定平行内燃备用股道，避免整车货损。',
    'bento.stat1': '平均重排耗时',
    'bento.stat2': '关务匹配准确',
    'bento.stat3': '人工邮件介入',
    'bento.c2Title': '每 90 秒签署一次冷柜封印快照',
    'bento.c2Desc':
      '独立车厢传感流确保跨境换装机车期间零断电风险，全程留痕可审计。',
    'bento.c3Title': '码头龙门吊零排队等待',
    'bento.c3Desc': '靠泊前 4 小时由 API 预分配桥吊落箱股道位置。',
    'bento.c4Title': '欧盟跨境轴重与碳排证明自动归档',
    'bento.c4Desc':
      '直接从牵引机车耗电遥测中编译 Scope-3 铁路减排凭证与 CBAM 申报单。',
    'bento.c4Badge': '相比公路柴油减碳',
    'net.kicker': '03 · 互联编组站与承运枢纽',
    'net.title': '一次查询直通 42 座欧洲主力铁路编组站时刻',
    'net.subtitle':
      '告别脆弱陈旧的 EDI 报文拆包。将光标悬停于双向对流场站塔柱，可暂停查阅接入节点详情。',
    'roles.title': '为钢铁走廊上的每一环实操人员而建',
    'roles.t1': '铁路调度主任',
    'roles.t2': '冷链品控主管',
    'roles.t3': '跨境清关代理',
    'cmd.title': 'LOAMWORKS 快捷操作面板',
    'cmd.item1': '执行多源承运商瀑布流核验',
    'cmd.item2': '查看阿尔卑斯走廊重构便当模块',
    'cmd.item3': '浏览 42 座双向滚动枢纽名单',
  },
};

const shipments = {
  tw884: {
    label: 'Container #TW-884 · Antwerp → Milan',
    temp: '-18.4 °C',
    berth: 'Track 07 · 14:20',
    sources: [
      { source: '01 · Antwerp Port Manifest', result: 'Gate cleared · waiting rail slot', found: true },
      { source: '02 · Infrabel Rail API', result: 'Missing refrigerated bogie power check', found: false },
      { source: '03 · CryoProbe Telemetry DB', result: 'Verified -18.4°C battery reserve 38h', found: true },
      { source: '04 · Chiasso Customs Bond', result: 'Pre-cleared T2 transit pass · Track 07', found: true },
    ],
  },
  kl209: {
    label: 'Cryo-Reefer #KL-209 · Rotterdam → Zurich',
    temp: '-21.0 °C',
    berth: 'Siding B4 · 09:45',
    sources: [
      { source: '01 · Maasvlakte Crane Feed', result: 'Unloaded onto flatcar #4910', found: true },
      { source: '02 · DB Cargo German Corridor', result: 'Confirms electrified catenary clearance', found: true },
      { source: '03 · CryoProbe Telemetry DB', result: 'Primary thermal lock verified (-21.0°C)', found: true },
      { source: '04 · Basel Customs Bond', result: 'Automated PHYTO stamp synced · Siding B4', found: true },
    ],
  },
  bd512: {
    label: 'Flatcar #BD-512 · Graz → Hamburg',
    temp: '+4.2 °C',
    berth: 'Bay 12 · 18:05',
    sources: [
      { source: '01 · Styrian Yard Dispatch', result: 'No axle weight record attached', found: false },
      { source: '02 · ÖBB Rail Cargo Sensor', result: 'Wagon load 58.2t confirmed via weighbridge', found: true },
      { source: '03 · CryoProbe Telemetry DB', result: 'Steady +4.2°C fresh citrus loop', found: true },
      { source: '04 · Hamburg Free Port Gate', result: 'Bay 12 slot locked for crane transfer', found: true },
    ],
  },
};

const rolesData = {
  en: {
    dispatch: {
      title: 'Orchestrate block trains without 12 browser tabs',
      desc: 'Merge locomotive GPS telemetry with marshaling yard availability inside one live waterfall grid. Reserve backup diesel traction automatically when electric substations undergo maintenance.',
    },
    coldchain: {
      title: 'Catch thermal drift 4 hours before station transfer',
      desc: 'Every reefer probes continuous internal temperature curves and generator fuel across Alpine tunnels, auto-alerting mobile yard crews when glycol variance exceeds 0.8°C.',
    },
    customs: {
      title: 'Pre-fill transit bonds before wheels leave the quay',
      desc: 'Cross-reference harmonized tariff codes and phytosanitary certificates straight from verified carrier waterfalls—eliminating border siding holds.',
    },
  },
  zh: {
    dispatch: {
      title: '无需同时打开十几个网页标签即可统筹整列编组',
      desc: '在一张实时瀑布流表格中合并机车卫星轨迹与调车场空闲股道。当电气化区间检修时自动预留内燃机车替补牵引。',
    },
    coldchain: {
      title: '在越境换挂前 4 小时提前预警温飘波动',
      desc: '车载独立探头在阿尔卑斯隧道内持续校验箱内温度曲线与燃油余量，偏差超过 0.8°C 立即推送给最近站台巡检员。',
    },
    customs: {
      title: '列车尚未驶离港口即完成过境关务预审',
      desc: '自动从多源承运商瀑布流提取协调关税编码与植检印章，彻底消除边境站台扣箱滞留罚金。',
    },
  },
};

let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentShip = 'tw884';
let currentRole = 'dispatch';
let waterfallTimer = null;

const waterfallStepsEl = document.getElementById('waterfallSteps');
const wfSelectedTitle = document.getElementById('wfSelectedTitle');
const wfStatusText = document.getElementById('wfStatusText');
const wfTemp = document.getElementById('wfTemp');
const wfBerth = document.getElementById('wfBerth');
const cmdModal = document.getElementById('cmdModal');

function renderWaterfall(revealedCount = 4) {
  const item = shipments[currentShip];
  wfSelectedTitle.textContent = item.label;
  wfTemp.textContent = item.temp;
  wfBerth.textContent = item.berth;
  waterfallStepsEl.innerHTML = '';

  item.sources.forEach((step, idx) => {
    const shown = idx < revealedCount;
    const row = document.createElement('div');
    row.className = `flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-xs transition-colors ${
      shown
        ? step.found
          ? 'waterfall-row-active border-[var(--clay-pine)]'
          : 'border-[#e5b8b9] bg-[#fdf2f2]'
        : 'border-[var(--clay-border-oat)] bg-[var(--clay-cream)] opacity-55'
    }`;

    row.innerHTML = `
      <span class="font-mono-clay font-bold text-[var(--clay-ink)]">${step.source}</span>
      <span class="font-medium ${step.found ? 'text-[var(--clay-pine)]' : 'text-[var(--clay-coral)]'}">
        ${shown ? step.result : currentLang === 'zh' ? '等待查询...' : 'Queued...'}
      </span>
    `;
    waterfallStepsEl.appendChild(row);
  });
}

function triggerWaterfallAnimation() {
  if (waterfallTimer) clearInterval(waterfallTimer);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    renderWaterfall(4);
    wfStatusText.textContent = currentLang === 'zh' ? '全部核验完成' : '4/4 Sources Verified';
    return;
  }

  let step = 0;
  wfStatusText.textContent = currentLang === 'zh' ? '瀑布流查询中...' : 'Querying waterfall...';
  renderWaterfall(0);
  waterfallTimer = setInterval(() => {
    step += 1;
    renderWaterfall(step);
    if (step >= 4) {
      clearInterval(waterfallTimer);
      wfStatusText.textContent = currentLang === 'zh' ? '全部核验完成' : '4/4 Sources Verified';
    }
  }, 320);
}

function renderRole() {
  const data = rolesData[currentLang][currentRole];
  document.getElementById('roleHeadline').textContent = data.title;
  document.getElementById('roleDesc').textContent = data.desc;
}

function applyTranslations() {
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  renderWaterfall(4);
  renderRole();
}

// Shipment tabs
document.querySelectorAll('.clay-ship-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentShip = btn.getAttribute('data-ship');
    document.querySelectorAll('.clay-ship-tab').forEach((b) => {
      b.classList.remove('bg-[var(--clay-ink)]', 'text-white');
      b.classList.add('bg-white', 'text-[var(--clay-ink)]');
    });
    btn.classList.remove('bg-white', 'text-[var(--clay-ink)]');
    btn.classList.add('bg-[var(--clay-ink)]', 'text-white');
    triggerWaterfallAnimation();
  });
});

document.getElementById('runWaterfallBtn').addEventListener('click', triggerWaterfallAnimation);

// Role switcher
document.querySelectorAll('.clay-role-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentRole = btn.getAttribute('data-role');
    document.querySelectorAll('.clay-role-tab').forEach((b) => {
      b.classList.remove('bg-[var(--clay-pine)]', 'text-white');
      b.classList.add('bg-white', 'text-[var(--clay-ink)]');
    });
    btn.classList.remove('bg-white', 'text-[var(--clay-ink)]');
    btn.classList.add('bg-[var(--clay-pine)]', 'text-white');
    renderRole();
  });
});

// Command modal open/close + ⌘K keyboard binding
function openCmd() {
  cmdModal.classList.remove('hidden');
  cmdModal.classList.add('flex');
}
function closeCmd() {
  cmdModal.classList.add('hidden');
  cmdModal.classList.remove('flex');
}

document.getElementById('cmdTrigger').addEventListener('click', openCmd);
document.getElementById('openCmdFromHero').addEventListener('click', openCmd);
document.getElementById('closeCmdBtn').addEventListener('click', closeCmd);
cmdModal.addEventListener('click', (e) => {
  if (e.target === cmdModal) closeCmd();
});
document.querySelectorAll('.cmd-jump').forEach((link) => {
  link.addEventListener('click', () => closeCmd());
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal.classList.contains('hidden')) openCmd();
    else closeCmd();
  } else if (e.key === 'Escape') {
    closeCmd();
  }
});

// Language toggle
document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyTranslations();
});

renderWaterfall(4);
renderRole();
applyTranslations();
