const i18n = {
  zh: {
    'nav.hub': '← 返回合集',
    'nav.brand': '印契 YINQI',
    'nav.pillars': '四类契约',
    'nav.calc': '规费透明算',
    'nav.process': '盖印流程',
    'nav.intake': '预审立案',
    'nav.cta': '提交存证预审',
    'hero.kicker': '数字版权存证 · 海牙公证 · 海外合规主体',
    'hero.title': '主体设立、公证与存证，一次办妥。',
    'hero.subtitle':
      '中国独立游戏团队、短剧发行方与出海品牌往往在一辈子只填一次的跨境合规文书上耗掉一整周。印契为您标准化处理中英双语公证、USCO 版权登记与离岸年报托管。',
    'hero.primaryCta': '查看四类核心办事清单',
    'hero.secondaryCta': '试算透明官方规费',
    'hero.t1': '● 持牌涉外公证协作网络',
    'hero.t2': '● 规费明细先行确认 · 零加价隐费',
    'stat.t1': '拒绝对接碎片化中介',
    'stat.d1': '一套材料同时流转国内公证处、海牙附加证明与海外注册代理，不再重复邮寄身份证件。',
    'stat.t2': '明确倒计时回执',
    'stat.d2': '每个节点均签发带时间戳的扫描档案，直接满足 Steam、Apple App Store 或 Stripe 审核要求。',
    'stat.t3': '年审节点自动预警',
    'stat.d3': '告别海外银行账户因漏报零税表或注册地址逾期导致的突然冻结封户。',
    'pil.kicker': '四大标准化跨境契约矩阵',
    'pil.title': '覆盖出海企业与数字创作者全周期的关键法务备案',
    'pil.p1': '数字作品与代码版权加急存证',
    'pil.p2': '涉外授权书与海牙附加证明（Apostille）',
    'pil.p3': '香港 / 新加坡 / 特拉华合规主体设立',
    'pil.p4': '离岸年审、法定秘书与税务零申报',
    'pil.inclLabel': '交付成果清单',
    'pil.reqLabel': '您只需准备',
    'calc.kicker': '官方规费与契约服务透明算',
    'calc.title': '每一分政府规费与翻译工本费提前明示',
    'calc.subtitle': '选择拟办理的司法管辖区与加急等级，立即核算实际总预算与预期签章工作日。',
    'calc.jHK': '中国香港',
    'calc.jSG': '新加坡 ACRA',
    'calc.jUS': '美国特拉华 / USCO',
    'calc.rushLabel': '勾选 48 小时双语加急绿色通道（+¥900）',
    'calc.cardHead': '预计费用构成清单',
    'calc.rowGov': '官方政府注册/存证规费',
    'calc.rowService': '印契文书起草与核验服务费',
    'calc.rowRush': '绿色加急通道费',
    'calc.rowTotal': '全包总计',
    'intake.title': '在线提交存证 / 备案预审意向',
    'intake.subtitle': '填写团队名称与微信/工作邮箱，顾问将在 2 小时内回传对应辖区核验清单。',
    'intake.btn': '生成专属契约清单',
  },
  en: {
    'nav.hub': '← Hub',
    'nav.brand': 'YINQI REGISTRY',
    'nav.pillars': 'Four Filings',
    'nav.calc': 'Fee Ledger',
    'nav.process': 'Chambers',
    'nav.intake': 'Docket Intake',
    'nav.cta': 'Start Filing Review',
    'hero.kicker': 'Cross-Border IP Registry · Apostille · Overseas Entities',
    'hero.title': 'Cross-border filings, sealed and notarized.',
    'hero.subtitle':
      'Chinese indie studios and global digital merchants lose a week to archaic paperwork they only file once. Yinqi standardizes bilingual notarization, USCO copyright filings, and offshore annual custody.',
    'hero.primaryCta': 'Inspect Four Filing Classes',
    'hero.secondaryCta': 'Estimate Government Fees',
    'hero.t1': '● Licensed Notarial Collaborators',
    'hero.t2': '● Itemized State Receipts · Zero Hidden Markup',
    'stat.t1': 'End Fragmented Brokers',
    'stat.d1': 'One unified identity dossier routes smoothly through domestic notaries and overseas registrars.',
    'stat.t2': 'Verified Filing Stamps',
    'stat.d2': 'Every step outputs scan-ready PDF dockets accepted directly by Steam, App Store, and Stripe.',
    'stat.t3': 'Standing Alerts',
    'stat.d3': 'Never face sudden offshore bank freezes due to missed annual secretary filings.',
    'pil.kicker': 'Four Standardized Registry Pillars',
    'pil.title': 'Clean archival compliance engineered for global Chinese studios',
    'pil.p1': 'Software & Artwork Copyright Expedited Filing',
    'pil.p2': 'Bilingual Powers of Attorney & Hague Apostille',
    'pil.p3': 'Hong Kong / Singapore / Delaware Entity Formation',
    'pil.p4': 'Annual Statutory Secretary & Tax Nil-Return',
    'pil.inclLabel': 'Delivered Dossier',
    'pil.reqLabel': 'Client Checklist',
    'calc.kicker': 'Transparent Official Fee Estimator',
    'calc.title': 'Every state filing fee and notary stamp itemized upfront',
    'calc.subtitle': 'Pick target jurisdiction and rush handling below to compute transparent total fees and turnaround.',
    'calc.jHK': 'Hong Kong CR',
    'calc.jSG': 'Singapore ACRA',
    'calc.jUS': 'Delaware / USCO',
    'calc.rushLabel': 'Add 48h Bilingual Rush Courier (+¥900)',
    'calc.cardHead': 'Estimated Filing Breakdown',
    'calc.rowGov': 'Official Government Filing Fee',
    'calc.rowService': 'Yinqi Legal Drafting & Review',
    'calc.rowRush': '48h Rush Corridor',
    'calc.rowTotal': 'All-Inclusive Total',
    'intake.title': 'Request Pre-Filing Dossier Review',
    'intake.subtitle': 'Leave your studio name and work email/WeChat to receive an itemized document checklist.',
    'intake.btn': 'Generate Filing Checklist',
  },
};

const pillarsData = {
  zh: {
    copyright: {
      code: '契约类目 · 01',
      title: '美国版权局 USCO 与国内版权双轨存证',
      eta: '周期：5–7 个工作日',
      desc: '针对出海游戏美术集、短剧成片、字体授权与开源协议梳理：在遭受平台恶意下架或盗版前取得带官方编号的登记证书与 Hash 公证报告。',
      deliv: ['✓ USCO 官方 eCO 受理回执原件', '✓ 源代码与核心资产哈希封存公证书', '✓ 平台维权 DMCA 标准律师函模版'],
      needs: ['• 作品样本压缩包或首尾 30 页源码', '• 主创团队权属确认签名页', '• 首次发表日期及平台截图'],
    },
    notary: {
      code: '契约类目 · 02',
      title: '涉外授权书与海牙附加证明书（Apostille）',
      eta: '周期：6–9 个工作日',
      desc: '中国已正式加入《海牙取消外国公文书认证要求公约》。我们代办涉外声明翻译公证及外办海牙贴纸认证，无需奔波使馆排队贴签。',
      deliv: ['✓ 中英双语司法公证书原件两份', '✓ 外事办签发海牙附加证明（Apostille）', '✓ 顺丰国际加密原件直寄海外收款行'],
      needs: ['• 股东身份证 / 护照高清正反扫描件', '• 公司营业执照副本扫描件', '• 线上 5 分钟视频核验确认'],
    },
    entity: {
      code: '契约类目 · 03',
      title: '中国香港 / 新加坡 / 特拉华清洁主体设立',
      eta: '周期：3–8 个工作日',
      desc: '帮国内开发者干净利落完成境外收款主体设立，自动配齐英文版商业登记证、公司章程、股权名册与 EIN 联邦税号，告别淘宝买壳账户风控。',
      deliv: ['✓ 全套电子商业登记证 NNC1 / ACRA 文件', '✓ 美国 IRS EIN 税号核准信（CP575）', '✓ 钢印、股票册与合规银行开户预审单'],
      needs: ['• 拟定英文与中文企业名称 2 组', '• 各创始人持证比例分配', '• 近三个月地址证明水电账单'],
    },
    annual: {
      code: '契约类目 · 04',
      title: '离岸年审、持牌秘书及税务零申报托管',
      eta: '周期：提前 30 天提醒',
      desc: '主运营在内地、海外仅用于接收结算分成的轻公司，常因忘做周年申报（NAR1）或审计延误被罚款甚至强制注销。交由印契日历托管零失误。',
      deliv: ['✓ 周年申报表 NAR1 政府回执归档', '✓ 重要控制人名册 SCR 法定备存更新', '✓ 年度无运营或审计报告进度追踪'],
      needs: ['• 上年度公司注册证书 CI 编号', '• 近一年公户流水对账导出包', '• 董事变更确认（若无则免填）'],
    },
  },
  en: {
    copyright: {
      code: 'FILE CLASS · 01',
      title: 'USCO & Dual-Track Digital Copyright Registration',
      eta: 'ETA: 5–7 Business Days',
      desc: 'Protect exported indie game art, short dramas, fonts, and SaaS codebases with official stamped copyright dockets before takedown disputes arise.',
      deliv: ['✓ Official USCO eCO registration receipt', '✓ Hash-sealed source code notarized dossier', '✓ Pre-drafted DMCA takedown notice kit'],
      needs: ['• Sample binary archive or 30-page code excerpt', '• Co-founder authorship assignment sheet', '• First publication URL & date'],
    },
    notary: {
      code: 'FILE CLASS · 02',
      title: 'Bilingual Notarization & Hague Apostille Convention',
      eta: 'ETA: 6–9 Business Days',
      desc: 'Streamlined bilingual legal translation, notarized powers of attorney, and Hague Apostille authentication without embassy queues.',
      deliv: ['✓ Bound EN/ZH bilingual notarial deeds', '✓ Foreign Affairs Hague Apostille seal', '✓ Courier tracking to overseas bank compliance'],
      needs: ['• Passport / ID high-res scans', '• Domestic business license copy', '• 5-minute video identity attestation'],
    },
    entity: {
      code: 'FILE CLASS · 03',
      title: 'Hong Kong, Singapore & Delaware Clean Formation',
      eta: 'ETA: 3–8 Business Days',
      desc: 'Form clean overseas merchant entities built specifically for Stripe, Steam, and App Store payouts—complete with EIN and share registers.',
      deliv: ['✓ Certificate of Incorporation & NNC1', '✓ US IRS EIN Assignment Notice', '✓ Corporate seal & KYC banking bundle'],
      needs: ['• Two preferred company names', '• Founder equity split percentages', '• Proof of residential address'],
    },
    annual: {
      code: 'FILE CLASS · 04',
      title: 'Statutory Secretary & Annual Compliance Custody',
      eta: 'Alerts: T-30 Days',
      desc: 'Automated calendar tracking for NAR1 filings, SCR ledger maintenance, and Delaware franchise taxes so payout accounts stay uninterrupted.',
      deliv: ['✓ Annual return official government receipt', '✓ Updated Significant Controllers Register', '✓ Tax nil-return & audit coordination'],
      needs: ['• Prior year incorporation reference', '• Annual payout bank ledger CSV', '• Director confirmation sign-off'],
    },
  },
};

const jurPricing = {
  hk: { gov: 1720, srv: 1480, days: 6 },
  sg: { gov: 1680, srv: 2120, days: 5 },
  us: { gov: 1100, srv: 1690, days: 8 },
};

let currentLang = 'zh';
let currentPillar = 'copyright';
let currentJur = 'hk';

function renderPillar() {
  const data = pillarsData[currentLang][currentPillar];
  document.getElementById('pilCode').textContent = data.code;
  document.getElementById('pilHeading').textContent = data.title;
  document.getElementById('pilEta').textContent = data.eta;
  document.getElementById('pilDesc').textContent = data.desc;
  document.getElementById('pilDeliverables').innerHTML = data.deliv.map((x) => `<li>${x}</li>`).join('');
  document.getElementById('pilNeeds').innerHTML = data.needs.map((x) => `<li>${x}</li>`).join('');

  document.querySelectorAll('.sh-pillar-btn').forEach((btn) => {
    const key = btn.getAttribute('data-pillar');
    const tag = btn.querySelector('span');
    if (key === currentPillar) {
      btn.className = 'sh-pillar-btn rounded-lg border-2 border-[var(--sh-crimson)] bg-[var(--sh-crimson-tint)] p-4 text-left';
      tag.className = 'font-mono-sh text-xs font-semibold text-[var(--sh-crimson)]';
    } else {
      btn.className = 'sh-pillar-btn rounded-lg border border-[var(--sh-border)] bg-[var(--sh-ivory)] p-4 text-left hover:border-black';
      tag.className = 'font-mono-sh text-xs font-semibold text-[var(--sh-slate)]';
    }
  });
}

function renderCalculator() {
  const base = jurPricing[currentJur];
  const rush = document.getElementById('rushCheckbox').checked;
  const rushFee = rush ? 900 : 0;
  const total = base.gov + base.srv + rushFee;
  const days = rush ? 2 : base.days;

  document.getElementById('calcGovFee').textContent = `¥${base.gov.toLocaleString()}`;
  document.getElementById('calcServiceFee').textContent = `¥${base.srv.toLocaleString()}`;
  document.getElementById('calcRushFee').textContent = `¥${rushFee.toLocaleString()}`;
  document.getElementById('calcTotal').textContent = `¥${total.toLocaleString()}`;
  document.getElementById('calcEtaBadge').textContent =
    currentLang === 'zh' ? `约 ${days} 个工作日` : `Est. ${days} Business Days`;
}

function applyTranslations() {
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById('intakeTeam').placeholder =
    currentLang === 'zh' ? '工作室 / 企业简称（如：松石互动网络）' : 'Studio or Entity Name';
  document.getElementById('intakeContact').placeholder =
    currentLang === 'zh' ? '工作邮箱或微信号' : 'Work Email or WeChat ID';
  renderPillar();
  renderCalculator();
}

document.querySelectorAll('.sh-pillar-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPillar = btn.getAttribute('data-pillar');
    renderPillar();
  });
});

document.querySelectorAll('.sh-jur-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentJur = btn.getAttribute('data-jur');
    document.querySelectorAll('.sh-jur-btn').forEach((b) => {
      b.className = 'sh-jur-btn rounded border border-[var(--sh-border)] bg-white py-2.5 text-xs font-semibold text-[var(--sh-slate)] hover:text-black';
    });
    btn.className = 'sh-jur-btn rounded border-2 border-[var(--sh-crimson)] bg-white py-2.5 text-xs font-bold text-[var(--sh-crimson)]';
    renderCalculator();
  });
});

document.getElementById('rushCheckbox').addEventListener('change', renderCalculator);

document.getElementById('intakeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const team = document.getElementById('intakeTeam').value.trim();
  const contact = document.getElementById('intakeContact').value.trim();
  const res = document.getElementById('intakeResult');
  res.classList.remove('hidden');
  if (!team || !contact) {
    res.textContent = currentLang === 'zh' ? '请完整填写团队名称与联系方式。' : 'Please fill both studio name and contact.';
    res.style.color = '#7b2c34';
    return;
  }
  res.textContent =
    currentLang === 'zh'
      ? `案卷号 YQ-2026-819 已生成：对应清单将发送至「${team} (${contact})」`
      : `Docket YQ-2026-819 logged: itemized guide queued for ${team} (${contact})`;
  res.style.color = '#114520';
});

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  applyTranslations();
});

renderPillar();
renderCalculator();
applyTranslations();
