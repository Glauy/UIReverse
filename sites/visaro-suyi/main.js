/* ==========================================================================
   沈素一 SUYI FOLIO — Zero-Dependency Interactive Runtime
   Sticky Radial Scrub · Works Filter + Modal · Commission Form · 3D Globe
   ========================================================================== */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let lang = 'zh';

  // ---------- Mobile Menu ----------
  const menuBtn = $('#menuBtn');
  const mobileDrawer = $('#mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileDrawer).forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- S2: Sticky Scroll-Driven Radial Bloom ----------
  const diagCorridor = $('#diagnosis');
  const diagIntro = $('#diagIntro');
  const diagRing = $('#diagRing');
  const diagNodes = $$('.diag-node');

  function updateDiagScrub() {
    if (!diagCorridor || !diagIntro || !diagRing) return;
    if (window.innerWidth <= 860) {
      diagIntro.style.opacity = '1';
      diagRing.style.opacity = '1';
      diagNodes.forEach((n) => { n.style.opacity = '1'; n.style.transform = 'none'; });
      return;
    }
    const rect = diagCorridor.getBoundingClientRect();
    const total = Math.max(1, diagCorridor.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / total));

    // Phase A (0 -> 0.28): intro crisp and visible, fades cleanly by 0.36
    const introAlpha = p < 0.2 ? 1 : Math.max(0, 1 - (p - 0.2) / 0.16);
    diagIntro.style.opacity = String(introAlpha.toFixed(3));
    diagIntro.style.transform = `translateY(${(p * -24).toFixed(1)}px)`;

    // Phase B (0.14 -> 0.34): ring scales in at center
    const ringProgress = Math.min(1, Math.max(0, (p - 0.14) / 0.2));
    diagRing.style.opacity = String(ringProgress.toFixed(3));
    diagRing.style.transform = `scale(${(0.84 + 0.16 * ringProgress).toFixed(3)})`;

    // Phase C (0.20 -> 0.54): all 5 breakdown pills bloom briskly and cleanly
    diagNodes.forEach((node, idx) => {
      const start = 0.2 + idx * 0.035;
      const local = Math.min(1, Math.max(0, (p - start) / 0.14));
      node.style.opacity = String(local.toFixed(3));
      const scale = 0.92 + 0.08 * local;
      const yShift = (1 - local) * 18;
      node.style.transform = `translateY(${yShift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    });
  }
  window.addEventListener('scroll', updateDiagScrub, { passive: true });
  window.addEventListener('resize', updateDiagScrub);
  updateDiagScrub();

  // ---------- S4: Works Filter + Modal Dossier ----------
  const worksData = [
    {
      year: 'NO.038 · 2026',
      titleZh: '《山雾与瓦》十年建筑测绘专集', titleEn: 'Mist & Tile: 10-Year Architecture Monograph',
      bodyZh: '为建筑摄影师顾言历时十个月整理的个人出版专著。为了防止大跨页线图在装订脊处断折，采用手工裸脊锁线与 110g 未涂布竹尾纸张，全书只保留黑灰与一点陶土朱印色，衬托自然夯土质感。',
      bodyEn: 'Ten months of editorial direction for architectural photographer Gu Yan. Open-spine Smyth-sewn binding allows double-page elevations to open flat across 110gsm Japanese uncoated stock.',
      paperZh: '110g 竹尾蒙肯纸 · 手工裸脊锁线', paperEn: '110gsm Uncoated Munken · Smyth-Sewn Open Spine',
      printZh: '杭州首印 2,000 册（已售罄再版）', printEn: '2,000 copies printed in Hangzhou',
      cat: 'book',
    },
    {
      year: 'NO.036 · 2025',
      titleZh: '白瓷现场 · 窑址双年展视觉与导视', titleEn: 'Porcelain Field: Biennial Identity & Wayfinding',
      bodyZh: '以景德镇老瓷厂车间粗粝的混凝土柱网为画布，克制地加入 46 枚酸洗拉丝黄铜铭牌与三折手工布纹导览手册，让导视系统融进窑厂的日常工作温度。',
      bodyEn: 'Crafted 46 acid-etched brass specimen plaques and pocket trifold guides calibrated seamlessly into the concrete columns of an active Jingdezhen kiln warehouse.',
      paperZh: '酸洗黄铜蚀刻 + 140g 特种绵纸折页', paperEn: 'Acid-Etched Brass + 140gsm Cotton Guidebook',
      printZh: '景德镇双年展 90 天常设布展', printEn: 'Jingdezhen Biennial · 90-day exhibition',
      cat: 'space',
    },
    {
      year: 'NO.034 · 2025',
      titleZh: '清墨宋体字标与双月试验刊', titleEn: 'Qingmo Display Serif & Riso Journal',
      bodyZh: '基于清代木刻宋体笔画修整的现代标题字库，搭配两台双滚筒孔版印刷机以珊瑚橙与靛蓝专色印制 8 期试验刊，探索数字字型在粗纤维纸面上的晕染张力。',
      bodyEn: 'Modernized woodblock Song serif typefaces paired with twin-drum soy-ink Risograph printing across 8 limited issues.',
      paperZh: '135g 再生麦秸纸 · 双色豆油孔版', paperEn: '135gsm Wheat-Straw Paper · 2-Color Soy Riso',
      printZh: '东京 / 杭州联合限号 600 册', printEn: '600 numbered copies · Tokyo & Hangzhou',
      cat: 'type',
    },
    {
      year: 'NO.031 · 2024',
      titleZh: '《器木录》传统木作工具图鉴', titleEn: 'Wood & Joinery: Traditional Craft Compendium',
      bodyZh: '深入江南老木工坊实拍 112 件手工刨刀与榫卯构件，正反书口保留毛边与原尺寸线描剖面，全本亚麻布面方脊精装并附独立纸盒收藏。',
      bodyEn: '1:1 macro study of 112 hand-forged joinery tools documented with measured cross-sections and linen-wrapped hardboards.',
      paperZh: '原色亚麻布封皮 · 滑面高白棉纸', paperEn: 'Raw Linen Casebound + Heavy Cotton Leaves',
      printZh: '苏州三次加印总计 4,500 册', printEn: '3 reprints totaling 4,500 copies · Suzhou',
      cat: 'book',
    },
    {
      year: 'NO.028 · 2024',
      titleZh: '静默声音图书馆数字与实体档案', titleEn: 'Silent Sound Library Digital & Card Archive',
      bodyZh: '为苏黎世声音艺术驻留项目设计实体检索卡柜的同时构建配套数字档案，让听众在浏览器上依然保持抽取卡片与对照音轨编号的触感秩序。',
      bodyEn: 'Bridged physical archive index cards from a Zurich sound residency into an editorial digital reading and audio-reference index.',
      paperZh: '320g 灰色博物馆无酸卡纸', paperEn: '320gsm Acid-Free Archival Museum Stock',
      printZh: '苏黎世展厅永久馆藏档案', printEn: 'Permanent archive in Zurich',
      cat: 'space',
    },
    {
      year: 'NO.024 · 2023',
      titleZh: '风物集系列黑胶双封套与字帖', titleEn: 'Field Tones Vinyl Gatefold & Specimen',
      bodyZh: '针对环境音乐厂牌的三联黑胶策划，用模切透窗露出内袋专色线描地图，随盘嵌入 16 页中文行距疏朗的创作札记别册。',
      bodyEn: 'Die-cut heavyweight board gatefold sleeves revealing riso-printed liner maps plus a 16-page bilingual poetic booklet.',
      paperZh: '350g 灰卡专色叠印 + 骑马钉别册', paperEn: '350gsm Uncoated Greyboard + 16pp Booklet',
      printZh: '柏林与东京同步发行 1,500 套', printEn: '1,500 editions · Berlin & Tokyo',
      cat: 'type',
    },
  ];

  const filterTabs = $$('.f-tab');
  const workCards = $$('.w-card');
  function applyFilter(cat) {
    filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.filter === cat));
    workCards.forEach((card) => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !show);
    });
  }
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter || 'all'));
  });
  $$('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => applyFilter(link.dataset.filterJump || 'all'));
  });

  // Modal Dossier
  const workModal = $('#workModal');
  const wmYear = $('#wmYear');
  const wmTitle = $('#wmTitle');
  const wmBody = $('#wmBody');
  const wmPaper = $('#wmPaper');
  const wmPrint = $('#wmPrint');

  function openWorkModal(idx) {
    const item = worksData[idx] || worksData[0];
    if (wmYear) wmYear.textContent = item.year;
    if (wmTitle) wmTitle.textContent = lang === 'zh' ? item.titleZh : item.titleEn;
    if (wmBody) wmBody.textContent = lang === 'zh' ? item.bodyZh : item.bodyEn;
    if (wmPaper) wmPaper.textContent = lang === 'zh' ? item.paperZh : item.paperEn;
    if (wmPrint) wmPrint.textContent = lang === 'zh' ? item.printZh : item.printEn;
    workModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeWorkModal() {
    workModal?.classList.remove('open');
    document.body.style.overflow = '';
  }
  workCards.forEach((card) => {
    card.addEventListener('click', () => openWorkModal(Number(card.dataset.idx || 0)));
  });
  $('#wmClose')?.addEventListener('click', closeWorkModal);
  $('#wmDismiss')?.addEventListener('click', closeWorkModal);
  $('#wmConsult')?.addEventListener('click', closeWorkModal);
  workModal?.addEventListener('click', (e) => {
    if (e.target === workModal) closeWorkModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && workModal?.classList.contains('open')) closeWorkModal();
  });

  // ---------- Pricing Preselect to Commission Form ----------
  $$('.select-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = $('#cfScope');
      if (sel && btn.dataset.tier) sel.value = btn.dataset.tier;
    });
  });

  // ---------- Commission Intake Validation ----------
  const cfForm = $('#commissionForm');
  const cfStatus = $('#cfStatus');
  cfForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = ($('#cfName')?.value || '').trim();
    const email = ($('#cfEmail')?.value || '').trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (cfStatus) {
        cfStatus.className = 'f-status err';
        cfStatus.textContent = lang === 'zh'
          ? '请填写你的称呼与有效电子邮箱，以便 12 小时内由本人亲回档期安排。'
          : 'Please enter your name and a valid email address so Suyi can reply within 12 hours.';
      }
      return;
    }
    if (cfStatus) {
      cfStatus.className = 'f-status ok';
      cfStatus.textContent = lang === 'zh'
        ? `已收到 ${name} 的项目沟通申请，回执编号 #SY-2026。12 小时内将发至 ${email}（演示交互流程）。`
        : `Inquiry received from ${name} (#SY-2026). Reply will arrive at ${email} within 12h (demo).`;
    }
  });

  // ---------- S7: FAQ Accordion ----------
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const q = $('.faq-q', item);
    q?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        $('.faq-q', other)?.setAttribute('aria-expanded', 'false');
        const p = $('.faq-plus', other);
        if (p) p.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        const p = $('.faq-plus', item);
        if (p) p.textContent = '−';
      }
    });
  });

  // ---------- S7: Interactive Draggable 3D Dot-Matrix Globe Canvas ----------
  const globeCanvas = $('#globeCanvas');
  const cityStatus = $('#globeCityStatus');
  if (globeCanvas && globeCanvas.getContext) {
    const ctx = globeCanvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = 320;
    globeCanvas.width = size * dpr;
    globeCanvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Build Fibonacci lattice points on unit sphere
    const dots = [];
    const N = 320;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      dots.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // Highlighted collaboration printing & exhibition cities
    const cities = [
      { labelZh: '杭州 · 工作室总部与精装厂', labelEn: 'Hangzhou · Studio & Bindery', lat: 30.2, lon: 120.1 },
      { labelZh: '东京 · 独立艺术书展与孔版车间', labelEn: 'Tokyo · Art Book Fair & Riso', lat: 35.6, lon: 139.7 },
      { labelZh: '京都 · 竹尾纸样档案合作社', labelEn: 'Kyoto · Takeo Paper Archive', lat: 35.0, lon: 135.7 },
      { labelZh: '苏黎世 · 声音与建筑巡展常设点', labelEn: 'Zurich · Architecture Exhibition', lat: 47.3, lon: 8.5 },
      { labelZh: '柏林 · 独立黑胶封套合作发行', labelEn: 'Berlin · Vinyl Gatefold Press', lat: 52.5, lon: 13.4 },
    ].map((c) => {
      const phi = (90 - c.lat) * (Math.PI / 180);
      const theta = (c.lon + 180) * (Math.PI / 180);
      return {
        ...c,
        x: -Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      };
    });

    let rotY = -0.45;
    let rotX = 0.28;
    let velY = 0.004;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    globeCanvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      globeCanvas.setPointerCapture(e.pointerId);
    });
    globeCanvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.007;
      velX = dy * 0.007;
      rotY += velY;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
    });
    const endDrag = () => { dragging = false; };
    globeCanvas.addEventListener('pointerup', endDrag);
    globeCanvas.addEventListener('pointercancel', endDrag);

    function project(pt) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = pt.x * cy - pt.z * sy;
      const z1 = pt.x * sy + pt.z * cy;
      const y2 = pt.y * cx - z1 * sx;
      const z2 = pt.y * sx + z1 * cx;
      return { sx: size / 2 + x1 * 124, sy: size / 2 - y2 * 124, z: z2 };
    }

    function drawGlobe() {
      ctx.clearRect(0, 0, size, size);
      if (!dragging) {
        rotY += reduced ? 0 : velY;
        velY = velY * 0.94 + (reduced ? 0 : 0.0038 * 0.06);
        rotX *= 0.985;
      }

      // Soft sphere shadow & rim
      const grad = ctx.createRadialGradient(size * 0.42, size * 0.36, 18, size / 2, size / 2, 130);
      grad.addColorStop(0, 'rgba(250, 247, 242, 0.14)');
      grad.addColorStop(1, 'rgba(250, 247, 242, 0.02)');
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 126, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 247, 242, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Surface lattice dots
      for (const d of dots) {
        const p = project(d);
        if (p.z < -0.15) continue;
        const alpha = 0.14 + 0.48 * Math.max(0, (p.z + 0.15) / 1.15);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.z > 0.3 ? 1.5 : 1.05, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 247, 242, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // City pins & closest front-facing label
      let frontCity = null;
      let maxZ = -9;
      for (const c of cities) {
        const p = project(c);
        if (p.z > maxZ) { maxZ = p.z; frontCity = c; }
        if (p.z < 0) continue;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 9, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(238, 104, 47, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#EE682F';
        ctx.fill();
      }
      if (frontCity && cityStatus && !dragging) {
        cityStatus.textContent = lang === 'zh'
          ? `拖动地球仪切换据点 · 当前朝向：${frontCity.labelZh}`
          : `Drag globe to explore · Facing: ${frontCity.labelEn}`;
      }
      requestAnimationFrame(drawGlobe);
    }
    requestAnimationFrame(drawGlobe);
  }

  // ---------- Bilingual Dictionary (ZH Default / EN) ----------
  const i18n = {
    zh: {
      brandName: '沈素一 · SUYI', navHome: '总览', navMedium: '创作方向', navArchive: '作品索引', navScope: '合作与授权', navConsult: '档期预约', navCta: '预约档期',
      heroBadge: '杭州 / 东京 · 独立创作第 9 年 · 2026 Q2 可约',
      heroH1: '为经得起翻阅的<br /><span class="em-accent">出版物与空间</span>做设计',
      heroSub: '沈素一，独立视觉总监与书籍装帧设计师。从纸张克重、字型节奏到印厂驻厂校色，本人亲自执笔每一套实体书刊、展览画册与器物形象。',
      heroBtn1: '预约 30 分钟选题沟通', heroBtn2: '浏览精选档案', trustLbl: '作品曾入选或长期馆藏于：',
      dtSub: '过去 9 年按期付印率 · 亲自跟印校色', dtBadge: '✓ 本人直连创作', dtFeedTitle: '近期完稿与印厂签收 · 今日更新',
      f1Name: '顾言 ·《山雾与瓦》建筑摄影集', f1Meta: '杭州 · 裸脊锁线 · 首印 2,000 册',
      f2Name: '林疏 · 瓷窑年度展陈导视系统', f2Meta: '景德镇 · 黄铜蚀刻导牌 46 件',
      f3Name: '陆泊 · 独立黑胶厂牌第 14 辑封套', f3Meta: '东京 · 双色专印孔版封套',
      f4Name: '许宁 · 器物年鉴定制中文衬线字库', f4Meta: '苏州 · 含 680 枚特写标题汉字',
      fDone: '已付印签收', fProof: '校色完毕',
      diagTag: '9 年印前监制观察', diagTitle: '缺少整体美术统筹的独立出版物，往往在首次打样前就失去了阅读节奏',
      ringCap: '印前损耗本可提前规避',
      dn1: '纸张吸墨率与版心未匹配', dn2: '跨页图注与留白呼吸感失衡', dn3: '中英混排字阶与标点挤压', dn4: '实景摄影影调与正文色温互打', dn5: '打样档期延误错过书展窗口',
      diagBarTxt: '在纸样与蓝纸阶段把关细节，比印刷翻车后重印更省成本。', diagBarCta: '预约版式诊断',
      medTag: '创作范畴', medH2: '四类长期深耕的<span class="accent-txt">作品形态</span>', medSub: '不接流水线外包，每年只承接不超过 8 个完整的独立项目。',
      m1H: '独立书籍与年鉴装帧', m1P: '针对建筑师、摄影师与学术机构，完成书型尺度、装订工艺、裸脊锁线与正文网格全流程设定。',
      m2H: '展览空间视觉与导视', m2P: '美术馆与独立器物展的墙面铭牌、动线标识、光影图文与配套导览手册协同设计。',
      m3H: '定制中文标题字标与孔版', m3P: '兼顾古典衬线骨力与当代留白气韵的标题字标雕刻，配合限号孔版海报及封套印刷。',
      m4H: '摄影指导与数字档案站', m4P: '统一实景底片色调标准，将实体画册的阅读呼吸感自然延展到桌面与移动网页档案库。',
      brLeft: '零散草稿', brLeftSub: '手稿、原片与想法的起点', brMid: '沈素一全程直连', brRight: '实体成书', brRightSub: '经得起触碰与收藏的作品',
      bm1L: '已出版及展出作品', bm2L: '独立从业时间', bm3L: '印前零返工准时率',
      ts1: '30 分钟初谈无推销，直接判断书型与预算是否匹配', ts2: '本人从方案构思一路执笔至印厂机台校色，不转包',
      ts3: '明确拆分纸样费、版式设计与跟印周期，透明无增项', ts4: '签署完稿即移交可编辑排版源档与高清印前分色文件',
      tsCta: '预约 30 分钟沟通', tsNote: '工作日 12 小时内由本人亲回邮件',
      pr1H: '宁慢不乱的排期控制', pr1P: '同一季度只同时推进两部重磅出版物，保证每页字距、图片裁切与棉纸纹理都被认真推敲。',
      pr2H: '懂纸张与印厂物理极限', pr2P: '长期驻点杭州、东京合作精装厂与孔版车间，从设计师视角提前化解专色套准、起脊开裂与透墨难题。',
      pr3H: '作者本位，零客服传话', pr3P: '你直接与做设计的人对话。所有批注、蓝纸修正与版式微调当晚即时反馈，不经过中间环节衰减。',
      stTag: '作者与策展人来信', stH2: '每一页留白，都在替作品说话', stCta: '谈谈你的新项目',
      q1T: '“沈素一把我十年在川西拍摄的几千张建筑测绘底片梳理得极克制。书页摊平在桌面时，能真正感受到纸张与光线之间的安静呼吸。”', q1R: '建筑摄影师 ·《山雾与瓦》作者',
      q2T: '“景德镇双年展期间时间极紧，他不仅两天拿出全套黄铜展牌规范，还亲自盯完丝印打样。现场观众拍导视册的比例出奇的高。”', q2R: '独立策展人 · 白瓷现场展',
      q3T: '“合作三张限量唱片封套以来，每次东京小厂孔版印刷的油墨叠色都超出预期。他很清楚哪些留白不能填满，哪些折线必须锐利。”', q3R: '环境声厂牌创办人',
      arTag: '精选档案 · 2018 – 2026', arH2: '按媒介筛选代表作品', ftAll: '全部档案 (6)', ftBook: '书刊装帧', ftSpace: '空间展陈', ftType: '字体与印刷',
      w1T: '《山雾与瓦》十年建筑测绘专集', w1D: '240 页裸脊锁线精装，采用 110g 日本竹尾蒙肯纸配局部烫哑金银箔，收录 64 栋江南夯土建筑平立面线图。', w1S: '杭州 · 首印 2,000 册',
      w2T: '白瓷现场 · 窑址双年展视觉与导视', w2D: '结合厂房原始混凝土柱网建立发丝线标牌与 46 枚酸洗黄铜展签系统，配套手工三折观展图录。', w2S: '景德镇 · 展览 90 天',
      w3T: '清墨宋体字标与双月试验刊', w3D: '为独立文化空间定制 680 字标题衬线字库并运用双色孔版 Risograph 印制第 01–08 期试验刊。', w3S: '东京 / 杭州 · 限号版',
      w4T: '《器木录》传统木作工具图鉴', w4D: '全本麻布裱糊方脊精装，采用 1:1 原物微距摄影与手绘榫卯分解图，获该年度独立图书设计提名。', w4S: '苏州 · 再版 3 次',
      w5T: '静默声音图书馆数字与实体档案', w5D: '统一苏黎世巡展卡片目录与线上黑胶数字目录站，让实体索引卡的查阅习惯顺滑迁移到屏幕。', w5S: '苏黎世 · 馆藏常设',
      w6T: '风物集系列黑胶双封套与字帖', w6D: '350g 非涂布灰卡配专色油墨叠印、模切视窗及随盘附赠的 16 页中文曲目诗行别册。', w6S: '柏林 / 东京 · 1,500 套',
      viewDossier: '查看档案细节 →',
      coTag: '直接联系本人', coH2: '每件好作品，都始于一场<br /><span class="accent-txt">坦诚的 30 分钟对话</span>',
      cpHead: '亲自把关的个人执笔档期，当前可约 2026 年第二季度。', cpHrs: '周一至周五 10:00 – 18:30（如在印厂监工将在晚间回电）', cpReply: '工作邮件 12 小时内由沈素一亲回',
      cpLoc: '杭州西溪北工作室 / 东京驻留期同步远程', cpLocSub: '支持寄送往期纸样与实体出版样书参考',
      cfTitle: '提交项目简要或预约通话', cfName: '你的称呼 *', cfEmail: '联系邮箱 *', cfScope: '期望合作形态', cfMonth: '计划付印或启动月份',
      opt1: '单本出版物或画册诊断 (¥6,800)', opt2: '全本装帧与跟印美术指导 (¥18,500)', opt3: '年度品牌与字体视觉顾问 (¥42,000)', opt4: '往期作品版画/字库商用授权',
      cfNotes: '简要说明项目内容与页数/展陈规模', cfSubmit: '发送档期预约申请',
      prTag: '透明计费 · 无隐形增项', prH2: '清晰诚恳的<span class="accent-txt">创作收费标准</span>',
      t1Title: '单本诊断与字标', t1Sub: '适合已有初稿骨架的独立作者，快速校准版心、纸样与主标题字标。',
      t1L1: '全书网格与字体配对方案一份', t1L2: '6 款实体特种纸寄送对比', t1L3: '定制主标题文字设计及印前建议', t1L4: '周期：10 个工作日内完成',
      t2Title: '全案书籍与展陈指导', t2Sub: '从照片编排、全书排版至印厂上机校色由本人全程执笔，交付可印成书。',
      t2L1: '全书叙事编辑节奏与摄影校色统筹', t2L2: '全部版面设计与锁线/装订结构打样', t2L3: '2 轮数码打样与印厂驻机盯色服务', t2L4: '同步整理发布一页式数字档案展页',
      t3Title: '年度品牌与刊物顾问', t3Sub: '适合美术馆、文化机构或器物品牌的全年出版物、展览及形象延续。',
      t3L1: '包含全年 3 场次重点画册或刊物编排', t3L2: '独家品牌中文标题字体迭代与维护', t3L3: '每次布展前期的现场物料与灯光审核', t3L4: '优先保留 Q1–Q4 核心印刷档期',
      perProj: '/ 项', perYr: '/ 年', tierCta: '选择此合作方案',
      faqH2: '开启合作前，你可能会想问',
      fq1: '只有零散摄影底片和笔记，还没定好文字结构，可以现在约吗？', fa1: '非常适合在这个阶段切入。越早聊，我越能帮你从阅读动线和书型尺度反向筛选照片，避免花几周写了长文却发觉和开本比例不兼容。',
      fq2: '印刷打样与印厂对接的费用包含在设计费里吗？', fa2: '印厂的实际开机印刷与纸张大货费用由客户直付印厂（我可推荐长期配合、对独立画册友好的杭州与东京印厂）；方案内的跟印盯色、电子蓝纸校正及专色调整已包含在全案费用内。',
      fq3: '如果项目在海外（如日本、欧洲书展），如何沟通与寄送纸样？', fa3: '支持中/英双语跨时区沟通，常规项目通过国际快递寄送实体装订白样与特种纸小本，也可配合你在东京或欧洲展会现场完成布展调色。',
      fq4: '完稿后，我能拿到完整的排版文件与定制字标版权吗？', fa4: '是的。全额结清尾款即完整移交整理干净的 InDesign / Illustrator 源档、PDF/X-4 印前档及合同约定的字体与图像授权书。',
      gcH2: '跨越印厂与城市的<br /><span class="accent-txt">静默纸上对话</span>',
      gcSub: '拖动右侧星点地球查看往期印刷驻厂、展览布展与独立书店上架据点，或直接预约下一次面谈。',
      gcBtn: '预约 2026 年度档期', gm1: '零外包 · 本人执笔', gm2: '12h 内回复', gm3: '跨国顺丰寄样',
      footBio: '独立视觉总监、书籍装帧设计与印刷统筹个人档案站点。', fc1: '站点目录', fc2: '创作方向', arAllLink: '查看全部档案 →',
      footNote: '所有作品图文、装帧参数均用于个人作品展示 · 原型演示',
      msPaper: '纸张与装帧', msPrint: '印数与出版地', wmCloseBtn: '返回档案列表', wmConsultBtn: '以此项目类型发起咨询',
    },
    en: {
      brandName: 'SHEN SUYI · 沈素一', navHome: 'Home', navMedium: 'Practice', navArchive: 'Archive', navScope: 'Rates', navConsult: 'Book Call', navCta: 'Book Q2 Slot',
      heroBadge: 'Hangzhou & Tokyo · 9th Year Independent · Q2 2026 Open',
      heroH1: 'Design for books<br /><span class="em-accent">& quiet spaces</span> built to keep',
      heroSub: 'Shen Suyi is an independent visual director and book designer. Personally overseeing every monograph from paper swatching and typography to on-press color proofing.',
      heroBtn1: 'Book 30-min call', heroBtn2: 'Explore archive', trustLbl: 'Exhibited & archived at:',
      dtSub: '9-year on-time press delivery · hands-on color control', dtBadge: '✓ Solo Authored', dtFeedTitle: 'Recent press dispatches · Updated today',
      f1Name: 'Yan Gu · Mist & Tile Architecture Book', f1Meta: 'Hangzhou · Open spine · 2,000 copies',
      f2Name: 'Shu Lin · Porcelain Biennial Signage', f2Meta: 'Jingdezhen · 46 brass plaques',
      f3Name: 'Bo Lu · Ambient Label Vinyl Vol.14', f3Meta: 'Tokyo · 2-color Risograph sleeve',
      f4Name: 'Ning Xu · Display Song Serif Cut', f4Meta: 'Suzhou · 680 custom headlines',
      fDone: 'Press Signed', fProof: 'Proof Approved',
      diagTag: '9 Years on Press', diagTitle: 'Without cohesive art direction, independent monographs lose rhythm before first proof',
      ringCap: 'Press losses could be prevented',
      dn1: 'Paper ink absorption mismatch', dn2: 'Spread margin & gutter crowding', dn3: 'Bilingual serif pacing tension', dn4: 'Photo grade clashing with stock', dn5: 'Missed fair press deadlines',
      diagBarTxt: 'Fixing paper, grid, and tone at blue-line stage beats costly reprints.', diagBarCta: 'Book grid review',
      medTag: 'Practice', medH2: 'Four enduring <span class="accent-txt">creative forms</span>', medSub: 'Zero outsourcing. Limited to 8 full commissions per calendar year.',
      m1H: 'Books & Architecture Monographs', m1P: 'Complete format scaling, exposed Smyth-sewn bindings, editorial pacing, and paper pairing for authors.',
      m2H: 'Exhibition Identity & Wayfinding', m2P: 'Gallery signage, acid-etched hardware plaques, lighting typography, and companion exhibition guides.',
      m3H: 'Custom Serif Logotypes & Riso', m3P: 'Display headline cutting pairing Song-dynasty bone clarity with soy-ink Risograph sleeves.',
      m4H: 'Photo Direction & Digital Archives', m4P: 'Consistent analog color grading bridging tactile print monographs into calm web indexes.',
      brLeft: 'Raw Drafts', brLeftSub: 'Contact sheets & manuscripts', brMid: 'Direct with Shen Suyi', brRight: 'Bound Edition', brRightSub: 'Printed works built to keep',
      bm1L: 'Published Editions', bm2L: 'Solo Practice', bm3L: 'On-time Press Rate',
      ts1: 'Honest 30-min call—assess scope fit before committing', ts2: 'Personally crafted from sketch through press check',
      ts3: 'Paper stocks, design & press days broken out transparently', ts4: 'Full source InDesign & PDF/X-4 handoff on completion',
      tsCta: 'Book 30-min call', tsNote: 'Replied personally within 12 business hours',
      pr1H: 'Two major titles per quarter', pr1P: 'Intentional pacing ensures kerning, trim margins, and linen textures never rush through production.',
      pr2H: 'Deep pressroom fluency', pr2P: 'Partnering directly with Hangzhou & Tokyo binderies to prevent spine cracking and spot-ink drift early.',
      pr3H: 'Zero middlemen or reps', pr3P: 'Speak directly with the designer setting your grids—feedback turns around cleanly the same evening.',
      stTag: 'Author Notes', stH2: 'Quiet margins let the work speak', stCta: 'Discuss your book',
      q1T: '“Suyi distilled ten years of architectural negatives with extraordinary restraint. The spreads breathe calmly flat on the desk.”', q1R: 'Architectural Photographer · Mist & Tile',
      q2T: '“Under tight biennial deadlines, he delivered the entire brass plaque system and stayed through screen-press proofs.”', q2R: 'Curator · Porcelain Field',
      q3T: '“Three vinyl gatefolds in, his Tokyo Risograph ink layering always hits sharper and cleaner than expected.”', q3R: 'Ambient Label Founder',
      arTag: 'Selected Works · 2018 – 2026', arH2: 'Filter archive by medium', ftAll: 'All Works (6)', ftBook: 'Monographs', ftSpace: 'Exhibitions', ftType: 'Type & Print',
      w1T: 'Mist & Tile: 10-Year Architecture Monograph', w1D: '240pp open-spine Smyth-sewn edition on 110gsm Japanese uncoated paper with blind foil.', w1S: 'Hangzhou · 2,000 copies',
      w2T: 'Porcelain Field Biennial Signage', w2D: '46 acid-etched brushed brass room labels integrated across raw concrete kiln columns.', w2S: 'Jingdezhen · 90 days',
      w3T: 'Qingmo Display Serif & Riso Journal', w3D: '680-glyph display headline cut paired with twin-drum soy-ink Risograph issues 01–08.', w3S: 'Tokyo & Hangzhou · Ltd Ed',
      w4T: 'Wood & Joinery Craft Compendium', w4D: 'Linen-bound 1:1 tool photography volume featuring hand-drawn mortise cross-sections.', w4S: 'Suzhou · 3 Reprints',
      w5T: 'Silent Sound Library Card Archive', w5D: 'Bridging Zurich gallery index cards seamlessly into an editorial web reference archive.', w5S: 'Zurich · Permanent Collection',
      w6T: 'Field Tones Vinyl Gatefold Series', w6D: '350gsm die-cut greyboard covers enclosing 16pp stitched bilingual lyric booklets.', w6S: 'Berlin & Tokyo · 1,500 sets',
      viewDossier: 'Inspect dossier →',
      coTag: 'Direct Access', coH2: 'Every lasting edition starts with<br /><span class="accent-txt">an honest 30-minute talk</span>',
      cpHead: 'Solo-authored commissions open for Q2 2026 print schedules.', cpHrs: 'Mon–Fri 10:00–18:30 CST (pressroom days returned evenings)', cpReply: 'Replies personally within 12h',
      cpLoc: 'Hangzhou West Studio & Tokyo Residencies', cpLocSub: 'Physical paper swatch kits shipped on request',
      cfTitle: 'Send a brief or book an intro', cfName: 'Your name *', cfEmail: 'Email *', cfScope: 'Scope', cfMonth: 'Target press month',
      opt1: 'Single Monograph Review (¥6,800)', opt2: 'Full Book & Press Direction (¥18,500)', opt3: 'Annual Advisory Seat (¥42,000)', opt4: 'Edition / Typeface Licensing',
      cfNotes: 'Share brief details, page count, or fair dates', cfSubmit: 'Send commission inquiry',
      prTag: 'Transparent Scope', prH2: 'Clear, honest <span class="accent-txt">commission rates</span>',
      t1Title: 'Grid & Title Diagnostic', t1Sub: 'For authors with drafts ready seeking layout pacing, paper pairing & custom headline.',
      t1L1: 'Complete book grid & font pairing blueprint', t1L2: '6 specialty paper swatches shipped', t1L3: 'Display logotype & prepress checklist', t1L4: 'Delivered within 10 business days',
      t2Title: 'Full Book & Press Direction', t2Sub: 'Solo-authored from image sequencing through on-press color proofs to bound stock.',
      t2L1: 'Narrative pacing & plate color grading', t2L2: 'Full typesetting & binding dummy structural check', t2L3: '2 proof rounds + on-press color supervision', t2L4: 'Companion single-page web index included',
      t3Title: 'Annual Institutional Advisor', t3Sub: 'Ongoing monographs, exhibitions & typeface expansion for galleries or craft labels.',
      t3L1: 'Up to 3 major print catalogs or journals per year', t3L2: 'Custom display glyph expansion & upkeep', t3L3: 'Pre-opening exhibition signage & light review', t3L4: 'Priority Q1–Q4 bindery slot lock',
      perProj: '/ project', perYr: '/ year', tierCta: 'Select this scope',
      faqH2: 'Before we open a file',
      fq1: 'Can I reach out if I only have raw negatives and scattered notes?', fa1: 'Ideally yes. Early talks help shape photo selection directly around spread proportions before writing heavy text.',
      fq2: 'Are print house press-runs billed inside these design fees?', fa2: 'Bulk print and paper runs are billed directly by partner binderies in Hangzhou or Tokyo; prepress proofs and on-press supervision are included.',
      fq3: 'How do international shipping and swatch reviews work?', fa3: 'Bilingual remote calls paired with couriered paper dummies and binding samples worldwide.',
      fq4: 'Do I receive editable source layout files on completion?', fa4: 'Yes—packaged InDesign sources, print-ready PDF/X-4 files, and full commercial licensing transfer cleanly upon completion.',
      gcH2: 'Across binderies & <br /><span class="accent-txt">quiet reading rooms</span>',
      gcSub: 'Drag the dotted globe to explore partner presses and exhibitions, or lock your Q2 conversation.',
      gcBtn: 'Book 2026 consultation', gm1: 'Solo authored', gm2: '12h reply', gm3: 'Couriered swatches',
      footBio: 'Independent visual director, book designer & press supervisor.', fc1: 'Navigation', fc2: 'Mediums', arAllLink: 'Browse all works →',
      footNote: 'Independent monograph portfolio demonstration · All case specs for showcase',
      msPaper: 'Stock & Binding', msPrint: 'Print Run & City', wmCloseBtn: 'Back to archive', wmConsultBtn: 'Inquire similar scope',
    },
  };

  const langBtn = $('#langBtn');
  langBtn?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const d = i18n[lang];
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (d[k]) el.textContent = d[k];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (d[k]) el.innerHTML = d[k];
    });
  });
})();
