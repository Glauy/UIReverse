// PORTAPU · 泊铺 — Interactive Commerce Stack, Lock-In Ruler, Orbital Nav & Migration Estimator

(() => {
  const I18N = {
    zh: {
      brand: 'PORTAPU · 泊铺',
      dirLabel: 'CHAPTER INDEX · 全站章节',
      currentTag: '当前',
      orbitalCta: '免费测算省佣 →',
      nav1: '架构总览',
      nav1Sub: '零抽成商业中枢与首屏测算入口',
      nav2: '零锁宣言',
      nav2Sub: '为何品牌越卖越好利润却越薄',
      nav3: '四大铁律',
      nav3Sub: '写进技术协议的数据主权承诺',
      nav4: '四层底座',
      nav4Sub: '可逐层独立替换的立体商业架构',
      nav5: '省佣光谱',
      nav5Sub: '0.0—1.0 建站方案抽佣对比标尺',
      nav6: '模组账单',
      nav6Sub: '1+3 核心模块与 ¥790/月透明定价',
      heroTitleTop: '独立站你很熟。',
      heroTitleAccent: '只是这次不被抽佣套牢。',
      heroLead: '专为消费品牌、买手选品店与内容创作者打造的开源式全渠道商业 SaaS。零交易流水抽佣，商品库、会员资产与历史订单支持随时一键完整迁出。',
      heroCta: '免费测算迁移省佣 →',
      heroSecondary: '查看模块与定价',
      s2Heading: '为什么独立品牌越卖越好，<span class="accent">利润却越薄？</span>',
      m1Title: '卖出一件好产品很难，但大平台抽走 8% 流水只要一秒。',
      m1Note: '好品牌自己做内容、投社群、打磨供应链；然而每到结账瞬间，流水抽佣、强制加购插件税与提现周期就把现金流切成碎片。',
      m2Title: '老客复购要重新交广告费，想换系统还被锁死会员数据。',
      m2Note: '多数托管建站平台把订单格式与会员积分绑定在黑盒里。你花三年攒下的复购用户，一旦停用服务就被切断连接。',
      m3Title: '零流水抽佣。统一多端库存。数据随时完整打包带走。',
      m3Note: '泊铺只收透明的固定软件月费。收款直接进入品牌自有企业户，所有商品图、会员标签与历史流水永久支持标准 JSON/CSV 秒级导出。',
      s3Heading: '写进技术协议里的<span class="accent">四条架构承诺</span>',
      s3Sub: '拒绝先免费诱导、做大后锁死接口加价的商业套路。',
      p1Title: '随时一键完整迁出',
      p1Desc: '商品 SKU、会员手机号、积分余额与退换货记录一键导出通用开放格式，随时无痛迁往任何其他系统。',
      p2Title: '客户与资金全归品牌',
      p2Desc: '绑定品牌自有域名与微信/支付宝/银行直连商户号，平台绝不插手资金沉淀，也绝不将买家导流给竞品。',
      p3Title: '线上线下共用一套库存',
      p3Desc: '网页旗舰店、小程序快闪卡与线下买手店平板收银共享实时配额锁定，预售与现货并发下单零超卖。',
      p4Title: '固定月费绝不按 GMV 抽成',
      p4Desc: '不论月成交额是一万还是三百万，除支付通道官方基础费率外，泊铺额外再加收一分钱佣金都算违约。',
      s4Heading: '支持逐层独立替换的<span class="accent">四层商业底座</span>',
      s4Sub: '点击左侧立体层级或右侧标签，查看各模块接口规范与导出能力。',
      s5Heading: '大部分系统靠锁死商家赚钱。<span class="accent">泊铺不会。</span>',
      s5Sub: '拖动下方光谱标尺，实时对比四类电商建站方案的年化佣金损耗与迁移自由度。',
      kpiDesc: '年成交 300 万规模的独立消费品牌迁移至泊铺后，软件与平台佣金年化综合降幅 · 省下资金可直接回流供应链研发。',
      s6Heading: '四个核心模块。<span class="accent">一份透明月账单。</span>',
      s6Sub: '按团队真实经营阶段自由启用，标准版 ¥790/月 起即可享全部主引擎能力。',
      f1Title: '泊铺核心商城与收银中枢',
      f1Desc: '一套后台同时托管品牌官方网站、微信下单卡与企业直连结账台。不限 SKU 数、不限月流水上限。',
      st1: '表格一键导入',
      st2: '绑定直连商户',
      st3: '全端同库开售',
      st4: '全量导出随时走',
      m2Name: '快闪与门店平板 POS',
      m2Sub: '线下市集与展厅扫码收款、试衣间调货与小票打印，无缝同步线上会员折扣。',
      m3Name: '会员复购与售后工单',
      m3Sub: '按消费频次与客单自动打标分组，内置自助换码退货流程，降低客服重复咨询。',
      m4Name: '多仓路由与电子发票自动化',
      m4Sub: '按收货省份智能匹配最近云仓发货，并按订单完结状态自动触发对账报表与开票。',
      closingTitle: '我们不想做把商家套牢的系统。<br />我们要做你随时可以<span class="gold">体面搬走</span>的底层。',
      closingLead: '如果一个商业软件靠锁死数据才能留住客户，它配不上好的消费品牌。申请 30 天测试店，先导出一次看看再决定。',
      closingCta: '立即申请 30 天免佣测试店 →',
      footerDesc: '独立消费品牌与设计零售商的零抽成全渠道商业基础设施。标准格式随时可导出，月度账单清澈透明。',
    },
    en: {
      brand: 'PORTAPU',
      dirLabel: 'CHAPTER INDEX',
      currentTag: 'HERE',
      orbitalCta: 'Estimate Savings →',
      nav1: 'Overview',
      nav1Sub: 'Zero-commission commerce OS & estimator',
      nav2: 'Zero Lock-In',
      nav2Sub: 'Why margin shrinks as sales climb',
      nav3: 'Four Promises',
      nav3Sub: 'Contractual data portability guarantees',
      nav4: '4-Tier Stack',
      nav4Sub: 'Modular layers built to swap or export',
      nav5: 'Fee Ruler',
      nav5Sub: '0.0—1.0 platform lock-in comparison',
      nav6: 'Modules',
      nav6Sub: '1+3 suite & flat ¥790/mo SaaS billing',
      heroTitleTop: 'Commerce you know.',
      heroTitleAccent: 'Without the platform lock-in.',
      heroLead: 'An open-standard omnichannel commerce OS for independent consumer brands and boutique retailers. 0% GMV commission with instant one-click export of SKUs, CRM, and orders.',
      heroCta: 'Estimate Migration Savings →',
      heroSecondary: 'Modules & Pricing',
      s2Heading: 'Why do growing brands lose margin as <span class="accent">sales climb?</span>',
      m1Title: 'Crafting a standout product takes months; marketplaces take 8% in one click.',
      m1Note: 'Brands invest in product R&D and loyal storytelling—only to watch transaction cuts, plugin taxes, and payout holds eat cash flow.',
      m2Title: 'You pay ads again to reach repeat buyers while customer lists stay locked inside a black box.',
      m2Note: 'Closed storefronts trap loyalty tiers and order schemas. Leave the platform, and your hard-won customer graph breaks.',
      m3Title: 'Zero transaction tax. Unified stock. Portable store export anytime.',
      m3Note: 'PORTAPU charges one transparent monthly SaaS bill. Payouts land straight into your corporate bank account with instant JSON/CSV export.',
      s3Heading: 'Four non-negotiable <span class="accent">architecture promises</span>.',
      s3Sub: 'Built so your catalog and customer relationships stay 100% yours.',
      p1Title: 'Instant One-Click Export',
      p1Desc: 'Export SKUs, customer tiers, gift credits, and order history in open JSON/CSV formats anytime with zero ransom.',
      p2Title: 'Direct Corporate Payouts',
      p2Desc: 'Bind custom domains directly to official payment gateways. Zero ad-network cross-selling of your loyal buyers.',
      p3Title: 'Online & Pop-Up Sync',
      p3Desc: 'Web storefront, mini-program drops, and pop-up tablet POS draw cleanly from one real-time inventory pool.',
      p4Title: 'Flat Monthly Bill, 0% Cut',
      p4Desc: 'Whether monthly GMV is ¥50K or ¥5M, PORTAPU takes zero extra percentage commission on your revenue.',
      s4Heading: 'Four modular layers <span class="accent">built to move.</span>',
      s4Sub: 'Click any isometric tier or selector tab to inspect schemas and export standards.',
      s5Heading: 'Most commerce clouds lock you in. <span class="accent">We don’t.</span>',
      s5Sub: 'Scrub the ruler to compare annual commission leakage and data portability across four architectures.',
      kpiDesc: 'Average annual software & fee savings for an independent brand doing ¥3M/yr compared against commission-based platforms.',
      s6Heading: 'Four modules. <span class="accent">One flat bill.</span>',
      s6Sub: 'Activate only what your team needs. Core Storefront Engine starts at ¥790/mo with zero GMV surcharge.',
      f1Title: 'PORTAPU Core Storefront OS',
      f1Desc: 'Unified backend managing flagship web, social checkout, and corporate settlement with unlimited SKUs.',
      st1: '15-Min Sheet Import',
      st2: 'Direct Bank Hookup',
      st3: 'Unified Stock Launch',
      st4: 'Export Anytime',
      m2Name: 'Pop-Up & Flagship Tablet POS',
      m2Sub: 'Instant QR checkout, backroom stock checks, and unified VIP discounts across physical events.',
      m3Name: 'CRM Retention & Self-Serve Returns',
      m3Sub: 'Automated repeat buyer tags and frictionless self-service size swaps to cut support tickets.',
      m4Name: 'Multi-Warehouse & Auto-Invoicing',
      m4Sub: 'Smart regional stock routing paired with scheduled e-invoice generation and settlement ledgers.',
      closingTitle: 'We’re not building a platform to trap brands.<br />We’re building one you’re <span class="gold">free to leave.</span>',
      closingLead: 'Software should win by craft, not by holding your data hostage. Spin up a 30-day sandbox and test export on day one.',
      closingCta: 'Launch 30-Day Trial Store →',
      footerDesc: 'Zero-commission omnichannel commerce OS for independent brands. Open schemas, instant export, honest flat pricing.',
    },
  };

  let currentLang = 'zh';
  const langBtn = document.getElementById('langBtn');
  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
    const orbLangBtn = document.getElementById('orbitalLangBtn');
    if (orbLangBtn) orbLangBtn.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
    if (typeof syncHubReadout === 'function') syncHubReadout(activeIdx);
  }
  langBtn?.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));
  document.getElementById('orbitalLangBtn')?.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));

  // ── Precision Interactive Navigation Compass ──
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const CHAPTERS = [
    { id: 'hero', idx: '01', deg: 0, zh: '架构总览', en: 'Overview', mZh: '0.0% 流水抽佣', mEn: '0.0% GMV CUT' },
    { id: 'manifesto', idx: '02', deg: 60, zh: '零锁宣言', en: 'Zero Lock-In', mZh: 'T+1 直连公户', mEn: 'T+1 DIRECT PAY' },
    { id: 'promises', idx: '03', deg: 120, zh: '四大铁律', en: 'Four Promises', mZh: 'JSON / CSV 迁出', mEn: 'OPEN EXPORT' },
    { id: 'stack', idx: '04', deg: 180, zh: '四层底座', en: '4-Tier Stack', mZh: '4 层独立替换', mEn: '4 MODULAR LAYERS' },
    { id: 'spectrum', idx: '05', deg: 240, zh: '省佣光谱', en: 'Fee Ruler', mZh: '年省最高 88%', mEn: 'SAVE UP TO 88%' },
    { id: 'suite', idx: '06', deg: 300, zh: '模组账单', en: 'Modules', mZh: '¥790 / 月固定费', mEn: '¥790 / MO FLAT' },
  ];

  // Generate 72 crisp degree tick marks for both the nav compass and hero backdrop compass
  function buildTicks(groupEl, cx, cy, rOuter, count, majorEvery, minorLen, majorLen) {
    if (!groupEl) return;
    groupEl.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const isMajor = i % majorEvery === 0;
      const angle = (i * (360 / count) - 90) * (Math.PI / 180);
      const rIn = rOuter - (isMajor ? majorLen : minorLen);
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', (cx + Math.cos(angle) * rIn).toFixed(2));
      line.setAttribute('y1', (cy + Math.sin(angle) * rIn).toFixed(2));
      line.setAttribute('x2', (cx + Math.cos(angle) * rOuter).toFixed(2));
      line.setAttribute('y2', (cy + Math.sin(angle) * rOuter).toFixed(2));
      line.setAttribute('stroke', isMajor ? 'rgba(11,13,16,0.34)' : 'rgba(11,13,16,0.12)');
      line.setAttribute('stroke-width', isMajor ? '1.3' : '0.8');
      groupEl.appendChild(line);
    }
  }
  buildTicks(document.getElementById('orbitalTicks'), 240, 240, 196, 72, 6, 6, 12);
  buildTicks(document.getElementById('heroCompassTicks'), 350, 350, 264, 72, 6, 7, 14);

  const overlay = document.getElementById('orbitalOverlay');
  const openBtn = document.getElementById('orbitalOpen');
  const closeBtn = document.getElementById('orbitalClose');
  const brandLink = document.getElementById('orbitalBrandLink');
  const orbitalCalcBtn = document.getElementById('orbitalCalcBtn');
  const needleEl = document.getElementById('orbitalNeedle');
  const progressArc = document.getElementById('orbitalProgressArc');
  const nodesLayer = document.getElementById('orbitalNodes');
  const orbitalFoot = document.getElementById('orbitalFoot');
  const orbitalProgressText = document.getElementById('orbitalProgressText');
  const hubDeg = document.getElementById('hubDeg');
  const hubIdxNum = document.getElementById('hubIdxNum');
  const hubTitle = document.getElementById('hubTitle');
  const hubMetric = document.getElementById('hubMetric');
  const mobileBearingLabel = document.getElementById('mobileBearingLabel');
  const mobileBearingFill = document.getElementById('mobileBearingFill');
  const orbitalLinks = Array.from(document.querySelectorAll('.orbital-link'));

  const ARC_CIRC = 2 * Math.PI * 160; // 1005.31
  let activeIdx = 0;
  let currentScrollIdx = 0;
  let needleVisualDeg = 0;

  // Build 6 interactive radial chapter nodes positioned mathematically on r = 160
  const nodeEls = [];
  if (nodesLayer) {
    CHAPTERS.forEach((ch, i) => {
      const rad = (ch.deg - 90) * (Math.PI / 180);
      const nx = 240 + Math.cos(rad) * 160;
      const ny = 240 + Math.sin(rad) * 160;
      const lx = 240 + Math.cos(rad) * 135;
      const ly = 240 + Math.sin(rad) * 135;

      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'compass-node' + (i === 0 ? ' active is-current' : ''));
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${ch.idx} ${ch.zh}`);

      const hit = document.createElementNS(SVG_NS, 'circle');
      hit.setAttribute('class', 'node-hit');
      hit.setAttribute('cx', nx.toFixed(1));
      hit.setAttribute('cy', ny.toFixed(1));
      hit.setAttribute('r', '20');

      const ring = document.createElementNS(SVG_NS, 'circle');
      ring.setAttribute('class', 'node-ring');
      ring.setAttribute('cx', nx.toFixed(1));
      ring.setAttribute('cy', ny.toFixed(1));
      ring.setAttribute('r', '12');

      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('class', 'node-dot');
      dot.setAttribute('cx', nx.toFixed(1));
      dot.setAttribute('cy', ny.toFixed(1));
      dot.setAttribute('r', '5.5');

      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('class', 'node-label');
      label.setAttribute('x', lx.toFixed(1));
      label.setAttribute('y', (ly + 4).toFixed(1));
      label.setAttribute('text-anchor', 'middle');
      label.textContent = ch.idx;

      g.appendChild(hit);
      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(label);

      g.addEventListener('mouseenter', () => selectChapter(i));
      g.addEventListener('focus', () => selectChapter(i));
      g.addEventListener('click', () => navigateToChapter(i));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateToChapter(i);
        }
      });

      nodesLayer.appendChild(g);
      nodeEls.push(g);
    });
  }

  function syncHubReadout(idx) {
    const ch = CHAPTERS[idx] || CHAPTERS[0];
    const degStr = String(ch.deg).padStart(3, '0');
    const title = currentLang === 'zh' ? ch.zh : ch.en;
    const metric = currentLang === 'zh' ? ch.mZh : ch.mEn;
    if (hubDeg) hubDeg.textContent = `${degStr}° · S-${ch.idx}`;
    if (hubIdxNum) hubIdxNum.textContent = ch.idx;
    if (hubTitle) hubTitle.textContent = title;
    if (hubMetric) hubMetric.textContent = metric;
    if (orbitalProgressText) orbitalProgressText.textContent = `${ch.idx} / 06`;
    if (orbitalFoot) {
      orbitalFoot.textContent = `ACTIVE // ${ch.idx} · ${ch.en.toUpperCase()} (${degStr}°)`;
    }
    if (mobileBearingLabel) mobileBearingLabel.textContent = `${degStr}° · ${title}`;
    if (mobileBearingFill) {
      mobileBearingFill.style.width = `${((idx + 1) / CHAPTERS.length) * 100}%`;
    }
  }

  function selectChapter(idx) {
    const safeIdx = (idx + CHAPTERS.length) % CHAPTERS.length;
    const ch = CHAPTERS[safeIdx];
    activeIdx = safeIdx;

    // Shortest-path angular interpolation prevents whipping -300° backwards
    const currentMod = ((needleVisualDeg % 360) + 360) % 360;
    let delta = ch.deg - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    needleVisualDeg += delta;

    if (needleEl) {
      needleEl.style.transform = `rotate(${needleVisualDeg}deg)`;
    }
    if (progressArc) {
      const ratio = ch.deg === 0 ? 0 : ch.deg / 360;
      progressArc.style.strokeDashoffset = `${ARC_CIRC * (1 - ratio)}`;
      progressArc.style.opacity = ratio === 0 ? '0' : '1';
    }

    orbitalLinks.forEach((b, i) => b.classList.toggle('active', i === safeIdx));
    nodeEls.forEach((g, i) => g.classList.toggle('active', i === safeIdx));
    syncHubReadout(safeIdx);
  }

  function markCurrentChapter(idx) {
    currentScrollIdx = idx;
    orbitalLinks.forEach((b, i) => b.classList.toggle('is-current', i === idx));
    nodeEls.forEach((g, i) => g.classList.toggle('is-current', i === idx));
  }

  function navigateToChapter(idx) {
    const ch = CHAPTERS[idx];
    if (!ch) return;
    selectChapter(idx);
    markCurrentChapter(idx);
    setOverlay(false);
    document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function setOverlay(open) {
    if (!overlay) return;
    overlay.classList.toggle('open', open);
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      selectChapter(currentScrollIdx);
    }
  }

  openBtn?.addEventListener('click', () => setOverlay(true));
  closeBtn?.addEventListener('click', () => setOverlay(false));
  brandLink?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateToChapter(0);
  });
  orbitalCalcBtn?.addEventListener('click', () => {
    setOverlay(false);
    calcModal?.classList.add('open');
  });
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) setOverlay(false);
  });

  orbitalLinks.forEach((btn, i) => {
    btn.addEventListener('mouseenter', () => selectChapter(i));
    btn.addEventListener('focus', () => selectChapter(i));
    btn.addEventListener('click', () => navigateToChapter(i));
  });

  // Live Scroll-Spy so the compass always knows which section you are reading
  function updateScrollSpy() {
    const anchorY = window.scrollY + window.innerHeight * 0.35;
    let found = 0;
    CHAPTERS.forEach((ch, i) => {
      const el = document.getElementById(ch.id);
      if (el && el.offsetTop <= anchorY) found = i;
    });
    if (found !== currentScrollIdx) markCurrentChapter(found);
  }
  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();
  selectChapter(0);

  // ── S4 Isometric 4-Tier Interactive Commerce Stack ──
  const TIERS = {
    '01': {
      status: 'ACTIVE LAYER // 01 · CATALOG & STOCK',
      tag: 'LAYER 01 · CATALOG & REAL-TIME INVENTORY',
      title: '多仓商品目录与毫秒锁库',
      desc: '支持预售配额、礼盒组合 SKU 与门店自提多仓联动。大促并发锁库防超卖，随时导出完整主图与库存流水。',
      m1: '< 35ms 多端锁库',
      m2: 'JSON / CSV / Shopify',
      m3: '¥0 零数据赎回费',
      m4: 'REST + Webhook',
    },
    '02': {
      status: 'ACTIVE LAYER // 02 · CHECKOUT & DIRECT PAY',
      tag: 'LAYER 02 · DIRECT PAYMENT SETTLEMENT',
      title: '企业商户直连收银网关',
      desc: '接入官方微信、支付宝及银联卡组织通道，资金 T+1 直接入品牌对公银行户，彻底免除第三方平台二清截留。',
      m1: '0.0% 泊铺平台加收',
      m2: 'T+1 官方直清到账',
      m3: '多币种自动汇率对照',
      m4: '官方直连合规加密',
    },
    '03': {
      status: 'ACTIVE LAYER // 03 · CRM & RETENTION',
      tag: 'LAYER 03 · CUSTOMER GRAPH & LOYALTY',
      title: '会员档案与自主复购编排',
      desc: '按购次、偏好尺码及城市活动到店记录自动分组，老客专属新品优先购不依赖站外投流广告触达。',
      m1: '100% 原生手机号导出',
      m2: '免验证码一键换码售后',
      m3: '阶梯储值与礼卡互通',
      m4: '企业微信企微同步',
    },
    '04': {
      status: 'ACTIVE LAYER // 04 · STOREFRONT & POS',
      tag: 'LAYER 04 · HEADLESS WEB & POP-UP POS',
      title: '品牌独立官网与快闪收银端',
      desc: '自带设计师级响应栅格与无边框图库展示，线下快闪市集只需一台平板即可扫码开单、打印小票与同库扣减。',
      m1: '99.98% 节点高可用',
      m2: 'PC + 小程序 + 平板 POS',
      m3: '支持自定义前端模板',
      m4: '零强制水印标识',
    },
  };

  const isoGroups = Array.from(document.querySelectorAll('.iso-tier'));
  const tierTabs = Array.from(document.querySelectorAll('.tier-tab'));
  const stackStatus = document.getElementById('stackStatus');
  const bpNum = document.getElementById('bpNum');
  const bpTag = document.getElementById('bpTag');
  const bpTitle = document.getElementById('bpTitle');
  const bpDesc = document.getElementById('bpDesc');
  const bpM1 = document.getElementById('bpM1');
  const bpM2 = document.getElementById('bpM2');
  const bpM3 = document.getElementById('bpM3');
  const bpM4 = document.getElementById('bpM4');

  function selectTier(id) {
    const data = TIERS[id];
    if (!data) return;
    isoGroups.forEach((g) => g.classList.toggle('active', g.getAttribute('data-tier') === id));
    tierTabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-tier') === id));
    if (stackStatus) stackStatus.textContent = data.status;
    if (bpNum) bpNum.textContent = id;
    if (bpTag) bpTag.textContent = data.tag;
    if (bpTitle) bpTitle.textContent = data.title;
    if (bpDesc) bpDesc.textContent = data.desc;
    if (bpM1) bpM1.textContent = data.m1;
    if (bpM2) bpM2.textContent = data.m2;
    if (bpM3) bpM3.textContent = data.m3;
    if (bpM4) bpM4.textContent = data.m4;
  }

  isoGroups.forEach((g) => {
    const id = g.getAttribute('data-tier');
    g.addEventListener('mouseenter', () => selectTier(id));
    g.addEventListener('click', () => selectTier(id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTier(id);
      }
    });
  });
  tierTabs.forEach((t) => t.addEventListener('click', () => selectTier(t.getAttribute('data-tier'))));

  // ── S5 Scrubbable 0.0 -> 1.0 Lock-In & Fee Spectrum ──
  const slider = document.getElementById('spectrumSlider');
  const bands = Array.from(document.querySelectorAll('.spec-band'));
  const detailCard = document.getElementById('detailCard');
  const pinLine = document.getElementById('pinLine');
  const daTitle = document.getElementById('daTitle');
  const daPos = document.getElementById('daPos');
  const daList = document.getElementById('daList');

  const ZONES = [
    {
      max: 25,
      idx: 0,
      title: 'DETAIL A · 纯开源自建运维',
      lines: [
        '• 流水抽佣：0%（需配专职开发团队）',
        '• 上线周期：4–8 周部署调试',
        '• 风险隐患：大促峰值扩容与安全补丁自负',
      ],
    },
    {
      max: 50,
      idx: 1,
      title: 'DETAIL A · 泊铺 PORTAPU 标准',
      lines: [
        '• 流水抽佣：0%（月度固定 SaaS 订阅）',
        '• 收款到账：T+1 直连自有企业账户',
        '• 迁出能力：100% 一键导出商品+订单+会员',
      ],
    },
    {
      max: 75,
      idx: 2,
      title: 'DETAIL A · 抽佣型独立站软件',
      lines: [
        '• 流水抽佣：2%–5% + 插件生态按月叠费',
        '• 迁出阻力：会员积分与优惠券规则难平迁',
        '• 成本走向：成交越多工具成本成比例翻倍',
      ],
    },
    {
      max: 100,
      idx: 3,
      title: 'DETAIL A · 封闭流量黑盒平台',
      lines: [
        '• 综合扣点：8%–18% 佣金与站内投流税',
        '• 会员主权：脱敏加密手机号无法自主导出',
        '• 断续后果：停续年费即下线全店与老客记录',
      ],
    },
  ];

  function updateSpectrum(val) {
    const num = Math.max(5, Math.min(95, Number(val)));
    const clampedLeft = Math.max(18, Math.min(82, num));
    if (detailCard) detailCard.style.left = `${clampedLeft}%`;
    if (pinLine) pinLine.style.left = `${num}%`;
    if (daPos) daPos.textContent = `POS ${(num / 100).toFixed(2)}`;

    const zone = ZONES.find((z) => num <= z.max) || ZONES[3];
    bands.forEach((b, i) => b.classList.toggle('active', i === zone.idx));
    if (daTitle) daTitle.textContent = zone.title;
    if (daList) daList.innerHTML = zone.lines.map((l) => `<li>${l}</li>`).join('');
  }

  slider?.addEventListener('input', (e) => updateSpectrum(e.target.value));
  bands.forEach((b) => {
    b.addEventListener('click', () => {
      const pos = b.getAttribute('data-pos') || '34';
      if (slider) slider.value = pos;
      updateSpectrum(pos);
    });
  });

  // ── Subtle Live Throughput Bar Rhythm ──
  const bars = Array.from(document.querySelectorAll('#streamBars .s-bar'));
  if (bars.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(() => {
      bars.forEach((bar, idx) => {
        const base = [88, 72, 58, 44][idx] || 60;
        const delta = Math.round((Math.random() - 0.5) * 14);
        bar.style.width = `${Math.max(24, Math.min(98, base + delta))}%`;
      });
    }, 2200);
  }

  // ── S6 Spec Detail Modal ──
  const SPECS = {
    '02': {
      title: '02 · 快闪与门店平板 POS 模块',
      body: '专为线下市集、咖啡联名展厅与长期买手店打造的轻量收银端。支持 iPad / 安卓平板浏览器免安装直接登录使用，微信支付宝扫码收款直接进入品牌公户，调取官网一致的会员等级折扣与电子小票，无额外每台设备月租暴增。',
    },
    '03': {
      title: '03 · 会员复购与自助售后工单模块',
      body: '将购买历史、到店核销与退换原因沉淀为清晰的人性化标签。买家无需加客服微信等待半小时，可在订单页自助发起尺码换货、自动核对库存并发起顺丰预约上门，让客服人力减少 60% 以上。',
    },
    '04': {
      title: '04 · 多仓智能路由与对账电子发票',
      body: '当品牌在杭州、广州或成都同时设仓，系统自动依据收货地址与各仓库存充裕度分单打印面单；每月底一键导出符合财税格式的分渠道实收对账单，不再手算多平台扣点差异。',
    },
  };

  const specModal = document.getElementById('specModal');
  const specTitle = document.getElementById('specModalTitle');
  const specBody = document.getElementById('specModalBody');
  const specClose = document.getElementById('specModalClose');
  const specToCalc = document.getElementById('specToCalcBtn');

  document.querySelectorAll('.spec-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-spec');
      const info = SPECS[id];
      if (!info) return;
      if (specTitle) specTitle.textContent = info.title;
      if (specBody) specBody.textContent = info.body;
      specModal?.classList.add('open');
    });
  });
  specClose?.addEventListener('click', () => specModal?.classList.remove('open'));
  specModal?.addEventListener('click', (e) => {
    if (e.target === specModal) specModal.classList.remove('open');
  });

  // ── Migration Savings Calculator & Trial Store Modal ──
  const calcModal = document.getElementById('calcModal');
  const openCalcBtn = document.getElementById('openCalcBtn');
  const openCalcClosingBtn = document.getElementById('openCalcClosingBtn');
  const calcClose = document.getElementById('calcModalClose');
  const gmvRange = document.getElementById('gmvRange');
  const rateRange = document.getElementById('rateRange');
  const gmvLabel = document.getElementById('gmvLabel');
  const rateLabel = document.getElementById('rateLabel');
  const annualSave = document.getElementById('annualSave');

  function updateSavings() {
    const gmv = Number(gmvRange?.value || 300000);
    const rate = Number(rateRange?.value || 6.5);
    const yearlyFee = gmv * (rate / 100) * 12;
    const portapuFlatYear = 790 * 12; // ¥9,480/yr flat SaaS bill
    const saved = Math.max(0, Math.round(yearlyFee - portapuFlatYear));
    if (gmvLabel) gmvLabel.textContent = `¥${gmv.toLocaleString()} / 月`;
    if (rateLabel) rateLabel.textContent = `${rate.toFixed(1)}%`;
    if (annualSave) annualSave.textContent = `¥${saved.toLocaleString()}`;
  }

  gmvRange?.addEventListener('input', updateSavings);
  rateRange?.addEventListener('input', updateSavings);
  updateSavings();

  const openCalc = () => calcModal?.classList.add('open');
  openCalcBtn?.addEventListener('click', openCalc);
  openCalcClosingBtn?.addEventListener('click', openCalc);
  specToCalc?.addEventListener('click', () => {
    specModal?.classList.remove('open');
    openCalc();
  });
  calcClose?.addEventListener('click', () => calcModal?.classList.remove('open'));
  calcModal?.addEventListener('click', (e) => {
    if (e.target === calcModal) calcModal.classList.remove('open');
  });

  // ── Trial Store Form Validation ──
  const trialForm = document.getElementById('trialForm');
  const brandInput = document.getElementById('brandInput');
  const emailInput = document.getElementById('emailInput');
  const trialMsg = document.getElementById('trialFormMsg');

  trialForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const brand = brandInput?.value.trim();
    const contact = emailInput?.value.trim();
    if (!brand || !contact) {
      if (trialMsg) {
        trialMsg.textContent = '请填写品牌名称与有效联系邮箱/手机号后再生成测试店。';
        trialMsg.classList.add('form-err');
      }
      return;
    }
    if (trialMsg) {
      trialMsg.classList.remove('form-err');
      trialMsg.textContent = `已为「${brand}」创建 30 天免佣测试工作台！迁移清单与样本导出文件已发送至 ${contact}。`;
    }
  });

  // Keyboard navigation for compass drawer & modals
  window.addEventListener('keydown', (e) => {
    const isOrbitalOpen = overlay?.classList.contains('open');
    if (isOrbitalOpen) {
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        selectChapter(activeIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        selectChapter(activeIdx - 1);
      } else if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        navigateToChapter(activeIdx);
      }
    }
    if (e.key === 'Escape') {
      setOverlay(false);
      specModal?.classList.remove('open');
      calcModal?.classList.remove('open');
    }
  });
})();
