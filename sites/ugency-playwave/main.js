(function () {
  let lang = 'zh';
  let billing = 'monthly';

  // Sticky Top-Center Black Notch Menu
  const notchBtn = document.getElementById('notchToggle');
  const notchPop = document.getElementById('notchPopover');
  notchBtn?.addEventListener('click', () => notchPop?.classList.toggle('is-open'));
  notchPop?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => notchPop.classList.remove('is-open'));
  });

  // Scroll-Driven Sticky Headline Blur Depth on S5 (Four Steps)
  const stickyStepsHead = document.getElementById('stickyStepsHead');
  const stepsColsWrap = document.querySelector('.pw-tabbed-cols');
  if (stickyStepsHead && stepsColsWrap && 'IntersectionObserver' in window) {
    const updateBlur = () => {
      const rect = stepsColsWrap.getBoundingClientRect();
      stickyStepsHead.classList.toggle('is-blurred', rect.top < 170 && rect.bottom > 220);
    };
    window.addEventListener('scroll', updateBlur, { passive: true });
  }

  // Interactive S/1-S/4 Top-Tabbed Process Columns -> Readout Tray
  const STEP_DETAILS = [
    {
      label: 'S/1 · PLAYTEST & HOOK DISSECTION (Day 1–2)',
      zh: '点击查看各阶段：实玩编辑先跑通两轮主流程，精准标出前 3 秒留存拐点并交付 6 套爆款分镜剧本。',
      en: 'Editors complete two deep build runs to pinpoint high-emotion boss clears & hook frames across 6 tested scripts.'
    },
    {
      label: 'S/2 · HIGH-CONVERSION CREATOR RING (Day 3–4)',
      zh: '淘汰仅看虚胖粉丝数的派单模式，从 1,250+ 垂类库里按历史 Steam UTM 点击率匹配 92% 契合度试玩主。',
      en: 'Dispatches keys purely by verified wishlist-per-view ratios from our 1,250+ genre-native creator index.'
    },
    {
      label: 'S/3 · SYNCED LAUNCH & OK-TO-LIVE DROP (Day 5–7)',
      zh: '竖屏 9:16 实况切片与多语字幕同期就绪，“Ok to Live”一键并发推入新品节首页与社区推荐流。',
      en: 'Captures, native dubs, and vertical cuts lock in synchrony—launching cleanly across Next Fest and Shorts by Day 7.'
    },
    {
      label: 'S/4 · ROAS TRACKING & VIRAL SCALING (Ongoing)',
      zh: '分主播追踪商店页跳转归因与单愿望单成本，即时砍掉平庸片源并对黑马模型加大排期放量。',
      en: 'Live Steamworks UTM telemetry tracks wishlist yield per video—reallocating spend behind verified runaway hooks.'
    }
  ];

  const tabCols = Array.from(document.querySelectorAll('.pw-tab-col'));
  const drawerLabel = document.getElementById('drawerStageLabel');
  const drawerDetail = document.getElementById('drawerStageDetail');

  function selectStepCol(idx) {
    tabCols.forEach((c) => c.classList.remove('is-selected'));
    if (tabCols[idx]) tabCols[idx].classList.add('is-selected');
    const info = STEP_DETAILS[idx] || STEP_DETAILS[0];
    if (drawerLabel) drawerLabel.textContent = info.label;
    if (drawerDetail) drawerDetail.textContent = lang === 'en' ? info.en : info.zh;
  }

  tabCols.forEach((col) => {
    col.addEventListener('click', () => selectStepCol(Number(col.getAttribute('data-step-tab') || 0)));
  });

  // S7: Monthly / Quarterly Billing Toggle
  const billBtns = Array.from(document.querySelectorAll('.pw-bill-btn'));
  const priceFigs = Array.from(document.querySelectorAll('.pw-price-fig'));

  function renderPrices() {
    priceFigs.forEach((fig) => {
      const m = fig.getAttribute('data-m');
      const q = fig.getAttribute('data-q');
      const unit = lang === 'en' ? '/mo' : '/月';
      fig.innerHTML = `${billing === 'monthly' ? m : q}<small style="font-size:14px;font-weight:500">${unit}</small>`;
    });
  }

  billBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      billBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      billing = btn.getAttribute('data-bill') || 'monthly';
      renderPrices();
    });
  });

  // Booking Modal & Newsletter
  const bookModal = document.getElementById('bookModal');
  const bookTier = document.getElementById('bookTier');

  document.querySelectorAll('.open-book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.getAttribute('data-plan');
      if (p && bookTier) bookTier.value = `${p} (${billing === 'quarterly' ? '季度 -20%' : '月度'})`;
      bookModal?.classList.add('is-open');
      bookModal?.setAttribute('aria-hidden', 'false');
    });
  });

  document.getElementById('closeBook')?.addEventListener('click', () => {
    bookModal?.classList.remove('is-open');
    bookModal?.setAttribute('aria-hidden', 'true');
  });

  bookModal?.addEventListener('click', (e) => {
    if (e.target === bookModal) {
      bookModal.classList.remove('is-open');
      bookModal.setAttribute('aria-hidden', 'true');
    }
  });

  document.getElementById('bookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('bookMsg');
    if (msg) {
      msg.textContent = lang === 'en'
        ? 'Confirmed ✓ Our launch producer will email 3 hook ideas today.'
        : '预约成功 ✓ 发行主理人今天内会回传 3 条免费首帧剪辑抓手。';
    }
    e.target.reset();
  });

  document.getElementById('newsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('newsMsg');
    if (msg) {
      msg.textContent = lang === 'en'
        ? 'Subscribed ✓ — Next Steam Hook Breakdown lands Friday.'
        : '订阅成功 ✓ —— 每周五发送 Steam 爆款切片拆解内参。';
    }
    e.target.reset();
  });

  // Bilingual ZH / EN Toggle
  const DICT = {
    zh: {
      menuNotch: '菜单导览', navMission: '使命洞察', navGrow: '增长能力叠卡', navCompare: '对比矩阵', navProcess: 'S/1–S/4 流', navImpact: '转化实绩', navPricing: '切片报价',
      bookBtn: '预约试玩诊断', heroBadge: '独立游戏发行 · Steam 新品节切片 · 主播实况矩阵',
      h1A: '让玩家刷到', h1B: '停', h1C: '不下来的', h1Pill: '首帧实机',
      heroSub: '拒绝生硬买量贴片。PLAYWAVE 联合 1,250+ 垂直单机主播与高玩剪辑师，用 3 秒抓眼玩法钩子把短视频观众转化成 Steam 愿望单真实转化。',
      heroCta: '启动游戏愿望单增长', fan1Cap: 'B站 / Twitch 主播直录', fan2Cap: '新品节 48h 试玩抢先切', fan3Sub: '签约合作高转化游戏与数码实况主', fan4Cap: '0.8 秒爽感打击帧剪辑',
      famBadge: '说中了吗？', missionTag: '核心使命', missionHead: '我们让真实玩家的尖叫，变成你最硬核的增长资产。',
      missionDesc: '以真实转化数据为锚，拆包 Demo 锁定前 3 秒上瘾瞬间、精准指派匹配垂类硬核主播，用高完播率原生实机推动 Steam 愿望单可持续攀升。',
      missionBtn: '查看增长引擎架构', growHeading: 'HOW WE GROW YOU · 核心增长能力矩阵',
      f1Title: 'UGC 原生实机切片制片', f1Desc: '从拆解试玩包到剪出“让路人 0.5 秒暂停”的首帧战斗钩子，每条片段以商店跳入率为唯一标准制作，而非内部自嗨。',
      f2Title: '垂类硬核试玩传播战役', f2Desc: '拒绝无脑撒币买大网红——按肉鸽、类魂、基地建造与叙事解谜细分品类数据库，精准投递高重合度忠实单机玩家群。',
      f3Title: '高转化信息流首帧竞价素材', f3Desc: '同步裁切 9:16 竖屏信息流、Steam 商店动图与多语种本地化配音变体，用单条切片带动数倍愿望单成本下降。',
      f4Title: '首发周全平台帐号矩阵陪跑', f4Desc: '从 B 站官方蓝号日常碎片到 TikTok/Shorts 热梗翻拍与评论区玩梗互动，帮开发团队稳稳接住新品节泼天流量。',
      cmpBadge: 'WHY PLAYWAVE', cmpTitle: '不是所有宣发代理都打得通核心玩家圈', oldHead: '传统纯买量外包团队',
      howWorksTag: '如何落地执行', stepsLine1: '从发来 DEMO 到愿望单', stepsPill: '直接转化',
      s1ColT: '拆解玩法与定调', s1ColD: '提交构筑包，我们深玩拆解出最具直播张力的时刻，无需反复开会。',
      s2ColT: '高胜率匹配主播', s2ColD: '剔除泡沫播放量，只调度经数据验证真正能带高 Steam 转化的人选。',
      s3ColT: '拍剪审同步上架', s3ColD: '成片配音直出，第 7 天准时推送全平台首页池与新品节频道。',
      s4ColT: '追踪并加投爆款', s4ColD: '精确比对每支切片愿望单归因成本，保留黑马模型快速放量。', bookStepBtn: '预约免费诊断',
      leftOver1: '真实增长。', leftOver2: '真实玩家。', leftOver3: '真实转化。',
      impBadge: '可量化发行成绩单', impDesc: '已完成测试、过审并上线转化的高能独立游戏实机短视频',
      priceTitle: '灵活透明的游戏宣发席位方案', billMon: '单月测试冲刺', billQtr: '季度跨新品节',
      tier0T: '独立首发 Starter', tier1T: '增长矩阵 Growth', tier2T: '全球发行 Global', popTab: '最受欢迎 · 新品节主力',
      readyTitle: '准备好在下一届新品节引爆愿望单了吗？', readySub: '发来您的 Steam 商店页预览或试玩包地址，领取 15 分钟一对一首帧剪辑与主播选品诊断。',
      readyBtn: '立即预约发行诊断', footBio: '专注将独立游戏真实可玩性与高燃实机切片推向全球玩家首页。上海 · 东京 · 洛杉矶联合宣发网络。',
      footMarigoldBtn: '立即预约 15 分钟诊断通话'
    },
    en: {
      menuNotch: 'Menu', navMission: 'Our Mission', navGrow: 'Capabilities', navCompare: 'Compare', navProcess: 'S/1–S/4 Steps', navImpact: 'Impact', navPricing: 'Pricing',
      bookBtn: 'Book Audit Call', heroBadge: 'Indie Game Launch · Steam Next Fest Clips · Creator Matrix',
      h1A: 'GAMEPLAY THAT', h1B: 'ST', h1C: 'PS THE ', h1Pill: 'SCROLL.',
      heroSub: 'Skip stiff mobile-ad templates. PLAYWAVE pairs 1,250+ genre-native streamers and editors to turn raw gameplay hooks into measurable Steam wishlists.',
      heroCta: 'Scale Wishlists Now', fan1Cap: 'Bilibili & Twitch Live Cuts', fan2Cap: 'Next Fest 48h Demo Capture', fan3Sub: 'Verified indie & hardware creators converting daily', fan4Cap: 'Frame-Accurate Combat Cuts',
      famBadge: 'Sound familiar?', missionTag: 'Our Mission', missionHead: 'WE MAKE REAL PLAYERS YOUR STRONGEST MARKETING ASSET.',
      missionDesc: 'UGC grounded in store-page attribution. We find verified gameplay creators, test 3-second hooks, and ship content that turns views into Steam wishlists.',
      missionBtn: 'See how we grow you', growHeading: 'HOW WE GROW YOU',
      f1Title: 'UGC Gameplay Video Production', f1Desc: 'From build capture to native 3-second scroll stoppers designed to drive real Steam clicks rather than empty production reels.',
      f2Title: 'Genre Creator Seeding Campaigns', f2Desc: 'Stop overpaying generic lifestyle channels—dispatch keys by proven genre conversion yield across roguelikes, tactics, and builders.',
      f3Title: 'Short-Form Ad & Storefront Reels', f3Desc: 'Synchronized 9:16 vertical variants, Steam broadcast GIFs, and native EN/JP/ZH voiceovers tested rapidly for ROAS.',
      f4Title: 'Launch-Week Channel Scaling', f4Desc: 'Turn organic Next Fest spikes into sustained community loops across Bilibili, TikTok, and YouTube Shorts.',
      cmpBadge: 'WHY PLAYWAVE', cmpTitle: 'Not All Creator Agencies Know Real Gameplay', oldHead: 'Legacy Ad-Buyer Agencies',
      howWorksTag: 'How it works', stepsLine1: 'FOUR STEPS FROM BRIEF TO', stepsPill: 'CONVERTS.',
      s1ColT: 'Discovery & Strategy', s1ColD: 'Submit your build; our editors map winning gameplay hooks without endless meetings.',
      s2ColT: 'Creator Matching', s2ColD: 'Matches vetted streamers purely on verified Steam conversion metrics over follower counts.',
      s3ColT: 'Production & Drop', s3ColD: 'Edited cuts reach full platform approval and go live globally within seven days.',
      s4ColT: 'Track & Scale', s4ColD: 'We compare wishlist yield per video and scale winning gameplay hooks live.', bookStepBtn: 'Book a free call',
      leftOver1: 'REAL GROWTH.', leftOver2: 'REAL BRANDS.', leftOver3: 'REAL RESULTS.',
      impBadge: 'By the numbers', impDesc: 'Playtested, reviewed, and live-converting gameplay clips delivered worldwide',
      priceTitle: 'Transparent Launch Seat Plans', billMon: 'Monthly Sprint', billQtr: 'Next Fest Quarterly',
      tier0T: 'Indie Starter', tier1T: 'Next Fest Growth', tier2T: 'Global Scale', popTab: 'Most Popular · Launch Pick',
      readyTitle: 'Ready to Spike Wishlists Before Next Fest?', readySub: 'Share your Steam preview or demo link for a 15-minute hook & creator roster diagnostic.',
      readyBtn: 'Reserve 15-Min Call', footBio: 'Turning playable indie builds into high-converting gameplay hooks across Shanghai, Tokyo & LA.',
      footMarigoldBtn: 'Book a 15-Min Call Now'
    }
  };

  document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中文';
    const d = DICT[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && d[k]) el.textContent = d[k];
    });
    const curStep = Number(document.querySelector('.pw-tab-col.is-selected')?.getAttribute('data-step-tab') || 0);
    selectStepCol(curStep);
    renderPrices();
  });
})();
