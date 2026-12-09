const PILLARS = [
  {
    key: 'borrow',
    label: { en: 'Borrow Tools', zh: '借用工具柜' },
    badge: { en: 'PILLAR 01 · TOOL LOCKERS', zh: '权益 01 · 社区工具柜' },
    heading: { en: 'Borrow $400 Tools for $0', zh: '零押金随时借走价值四百刀专业器械' },
    copy: {
      en: 'Need an orbital sander, tile cutter, or thermal leak camera for 4 hours? Tap your pass at any block kiosk instead of buying dust-collectors.',
      zh: '只需四小时打磨书桌、测热桥或剪彩砖？贴卡打开转角铁柜取用专业设备，再也不用买回来在衣柜吃灰。',
    },
    perks: {
      en: ['✓ 45 neighborhood NFC locker hubs open 24/7', '✓ Blades, bits & charger packs refreshed after every return', '✓ Zero security deposits on active memberships'],
      zh: ['✓ 45 处街区 NFC 工具柜 24 小时自助取还', '✓ 每次归还后工坊自动校扭力与更换全新磨片电池', '✓ 在籍会员全程免除器材现金押金'],
    },
  },
  {
    key: 'repair',
    label: { en: 'Fix & Rebates', zh: '维修高额返现' },
    badge: { en: 'PILLAR 02 · REPAIR CASHBACK', zh: '权益 02 · 本土修理铺返现' },
    heading: { en: '25% Instant Cashback at Local Shops', zh: '家门口修咖啡机/自行车享 25% 现金返还' },
    copy: {
      en: 'Snap a receipt at 180+ partnered bike mechanics, cobblers, espresso techs, and tailor lofts — cashback lands right in your club credit.',
      zh: '前往合作的百余家单车店、鞋匠铺、意式机修师或裁缝间消费拍照传单，25% 现金折扣秒返会员钱包。',
    },
    perks: {
      en: ['✓ 25% off parts + bench labor up to $150/quarter', '✓ Borrow replacement loaner bikes during tune-ups', '✓ Boost credit rewards every time something stays out of landfill'],
      zh: ['✓ 配件与手工工时均享 25% 高额现金补贴', '✓ 单车保养期间免费提供社区代步备用车', '✓ 每次成功修复均可累计额外绿色积分'],
    },
  },
  {
    key: 'cargo',
    label: { en: 'Cargo & Camp', zh: '货运车与露营' },
    badge: { en: 'PILLAR 03 · FIELD KITS', zh: '权益 03 · 货运与山野套装' },
    heading: { en: 'Electric Cargo Bikes & Trail Crates', zh: '电动载货单车与整箱轻量化露营装备' },
    copy: {
      en: 'Reserve waterproof ultralight tents, portable stove boxes, or a heavy electric cargo trike when moving apartment crates across town.',
      zh: '周末想轻装进山或搬两箱书画家具跨区？直接预约防水钛锅炉头露营箱或大扭矩电助力载货三轮。',
    },
    perks: {
      en: ['✓ Up to 4 weekend outdoor kit reservations each quarter', '✓ First 90 minutes free on Bullitt electric cargo trikes', '✓ Curated stainless maintenance kits tucked in every crate'],
      zh: ['✓ 每季度至多免租四次轻量化整箱露营套组', '✓ 电动货运三轮每次前 90 分钟完全免费', '✓ 每只行军箱内标配全套保养工具卷'],
    },
  },
];

const I18N = {
  en: {
    'nav.hub': '← Index',
    'nav.pillars': '3 Perks',
    'nav.calc': 'Savings Calculator',
    'nav.bench': 'Tool Bench',
    'nav.reviews': 'Members',
    'nav.cta': 'Get Member Pass',
    'hero.kicker': 'ANTI-BUYING HARDWARE CLUB · SAVE $1,400+/YR',
    'hero.title': 'Borrow pro gear. Fix what you own. Pocket the rebate.',
    'hero.sub':
      'One matte metal pass unlocks 45 neighborhood tool lockers, 25% instant cashback on local appliance repairs, and zero-deposit weekend camping & cargo bike gear.',
    'hero.cta': 'Claim Pass · $9/mo',
    'hero.calcBtn': 'Calculate Savings ↓',
    'hero.report': 'Dissection Report ↗',
    'hero.cardLabel': 'Tap to unlock locker #18B',
    'pillars.kicker': 'THREE WAYS THE PASS PAYS FOR ITSELF',
    'pillars.title': 'One locker key across three everyday pillars',
    'calc.kicker': 'LIVE SAVINGS ESTIMATOR',
    'calc.title': 'Stop buying drills for two shelf holes',
    'calc.q1': 'Power drills, sanders & saws borrowed per year',
    'calc.q2': 'Local bike / coffee machine repairs ($/yr)',
    'calc.q3': 'Weekend rooftop / camping pack trips per year',
    'calc.outLabel': 'ESTIMATED ANNUAL CASH KEPT',
    'calc.outDesc': 'Net savings after deducting $108 annual SparkSwap locker pass fees.',
    'calc.cta': 'Start Borrowing Today →',
    'rev.r1': '“Checked out a Milwaukee hammer drill at 8am, returned it at noon, zero storage closet clutter.”',
    'rev.r2': '“Got $65 instant cashback fixing my espresso boiler instead of binning a 4-year-old machine.”',
    'rev.r3': '“The hot pink pass already covered itself five times over before our second Hudson Valley weekend.”',
    'footer.hub': 'Archive Hub',
    'footer.report': 'UI Analysis Report ↗',
    'modal.title': 'Claim Obsidian Member Card',
    'modal.desc': 'Unlocks digital Apple Wallet NFC locker access immediately; laser-etched card ships in 3 days.',
    'modal.submit': 'Activate $9/mo Pass',
  },
  zh: {
    'nav.hub': '← 返回索引',
    'nav.pillars': '三大权益',
    'nav.calc': '省钱计算器',
    'nav.bench': '器材工作台',
    'nav.reviews': '邻里口碑',
    'nav.cta': '领取实体通卡',
    'hero.kicker': '反对一次性购置冗余硬件 · 每年实省千元以上',
    'hero.title': '共享专业好工具，修好旧物顺便拿回现金返现。',
    'hero.sub':
      '一枚极简黑钛实体会员卡，打通全城 45 组共享电动工具柜、线下咖啡机与单车维修 25% 即时返现，以及免押金周末露营货车档期。',
    'hero.cta': '立即开卡 · $9/月',
    'hero.calcBtn': '测算年均省钱额 ↓',
    'hero.report': '中文逆向报告 ↗',
    'hero.cardLabel': '碰一碰解锁第 18B 号共享柜门',
    'pillars.kicker': '一张卡片如何在三个日常维度回本',
    'pillars.title': '覆盖借物、维修与运载的社区通用钥匙',
    'calc.kicker': '实时年度净省金额估算器',
    'calc.title': '别再为家里钉两个挂钩就买一把电锤',
    'calc.q1': '每年大约借用高价电钻/砂光机/精密测量仪次数',
    'calc.q2': '每年光顾本地独立维修店总支出估算（美元）',
    'calc.q3': '每年出门使用露营车架或长途行军套装次数',
    'calc.outLabel': '扣减年费后净省现金流',
    'calc.outDesc': '已扣除全年 $108 会员月费成本。',
    'calc.cta': '立即加入共享公社 →',
    'rev.r1': '“早上八点借出牧田冲击钻，中午归还，狭小公寓再也不用藏笨重塑料箱了。”',
    'rev.r2': '“去修家用浓缩咖啡机锅炉当场拿到 65 刀返现，彻底省下换新机的冤枉钱。”',
    'rev.r3': '“还没到第二次进山露营，那张黑粉金属卡光是靠工具柜就已经回本五倍。”',
    'footer.hub': '返回展示总览',
    'footer.report': '中文逆向分析报告 ↗',
    'modal.title': '申领暗黑钛合金会员通卡',
    'modal.desc': '提交后立即可通过手机 NFC 打开全城工具柜，激光刻字实体黑粉卡片三日内发出。',
    'modal.submit': '激活 $9/月会员通行证',
  },
};

let lang = 'en';
let currentPillar = 0;

function initTiltCardAndSparky() {
  const card = document.getElementById('tilt-card');
  const glare = document.getElementById('tilt-glare');
  const pupils = document.querySelectorAll('.sparky-pupil');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 12;
    const ry = (px - 0.5) * 12;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    glare.style.setProperty('--gx', `${px * 100}%`);
    glare.style.setProperty('--gy', `${py * 100}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  window.addEventListener('pointermove', (e) => {
    const xOffset = ((e.clientX / window.innerWidth) - 0.5) * 3.2;
    const yOffset = ((e.clientY / window.innerHeight) - 0.5) * 3.2;
    pupils.forEach((p) => {
      p.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
  });
}

function renderPillars() {
  const tabs = document.getElementById('pillar-tabs');
  tabs.innerHTML = PILLARS.map(
    (p, i) => `
      <button
        type="button"
        data-pillar="${i}"
        class="rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
          i === currentPillar
            ? 'border-[var(--super-pink)] bg-[var(--super-pink)] text-white'
            : 'border-[var(--super-border)] text-[var(--super-muted)] hover:border-white hover:text-white'
        }"
      >
        ${p.label[lang]}
      </button>
    `
  ).join('');

  tabs.querySelectorAll('[data-pillar]').forEach((b) => {
    b.addEventListener('click', () => {
      currentPillar = Number(b.getAttribute('data-pillar'));
      renderPillars();
    });
  });

  const active = PILLARS[currentPillar];
  document.getElementById('pillar-badge').textContent = active.badge[lang];
  document.getElementById('pillar-heading').textContent = active.heading[lang];
  document.getElementById('pillar-copy').textContent = active.copy[lang];
  document.getElementById('pillar-perks').innerHTML = active.perks[lang]
    .map((line) => `<li class="text-white/90">${line}</li>`)
    .join('');
}

function updateCalculator() {
  const tools = Number(document.getElementById('range-tools').value);
  const repair = Number(document.getElementById('range-repair').value);
  const camp = Number(document.getElementById('range-camp').value);

  document.getElementById('val-tools').textContent = lang === 'zh' ? `${tools} 件` : `${tools} items`;
  document.getElementById('val-repair').textContent = `$${repair}`;
  document.getElementById('val-camp').textContent = lang === 'zh' ? `${camp} 次` : `${camp} trips`;

  const gross = tools * 145 + repair * 0.25 + camp * 205;
  const net = Math.max(0, Math.round(gross - 108));
  document.getElementById('calc-total-saved').textContent = `$${net.toLocaleString()}`;
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderPillars();
  updateCalculator();
}

function init() {
  initTiltCardAndSparky();
  renderPillars();
  updateCalculator();

  ['range-tools', 'range-repair', 'range-camp'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));

  const dialog = document.getElementById('join-dialog');
  const openModal = () => dialog.showModal();
  document.getElementById('open-join-btn').addEventListener('click', openModal);
  document.getElementById('hero-join-btn').addEventListener('click', openModal);
  document.getElementById('calc-join-btn').addEventListener('click', openModal);
  document.getElementById('close-join-btn').addEventListener('click', () => dialog.close());
  document.getElementById('join-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('join-status').textContent =
      lang === 'zh' ? '✓ 通卡数字钱包已下发，实体卡准备铸造中。' : '✓ NFC key queued — physical metal card dispatching soon.';
  });
}

init();
