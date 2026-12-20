(() => {
  'use strict';

  const I18N = {
    zh: {
      nav_home: '概览',
      nav_work: '量产案卷',
      nav_services: '工艺账本',
      nav_roster: '合作名录',
      nav_cta: '评估打样',
      hero_reel: '播放试制实录 Bench Reel',
      hero_loc: '深圳南山 / 杭州西湖',
      hero_tol: 'ISO 2768-mK 公差基线',
      hero_kicker: 'INDUSTRIAL DESIGN · DFM · CMF LAB',
      hero_title: '从五轴手板第一刀切屑到万级产线合模交付的硬核伙伴。',
      hero_sub: '不为概念渲染图而设计。灼仪承接精品小家电、桌面声学设备与精密传感器的外观 ID、内部堆叠与结构工程落地。',
      hero_btn_work: '查阅量产案卷 ↓',
      hero_btn_dfm: '预约结构评估',
      man_1: '好的硬件设计不在渲染棚里发光，',
      man_2: '而在拔模斜度、筋位壁厚与零台阶装配隙缝间',
      man_3: '被真实触摸、反复扭动十年不松垮的日常之中。',
      cloud_kicker: 'SPECIMEN TO TOOLING',
      cloud_headline: '从图纸公差，到掌心实体。',
      work_heading: '量产硬件工程案卷',
      work_sub: '覆盖精密厨电、桌面 Hi-Fi、车载触控旋钮与低碳包装工程，点击任意图版展开公差、打样周期与 CMF 详档。',
      filter_all: '全部 5 例',
      filter_appliance: '精密器具',
      filter_audio: '声学与控制',
      filter_pkg: '包材与治具',
      case_kettle_t: '墨刻 M4 PID 温控手冲壶 — 壶嘴流线与握持配重重构',
      case_kettle_s: '304 激光微焊鹅颈 · 高阻尼铜轴旋钮 · 累计出货 42,000 台',
      case_dac_t: '声屿 R2R 桌面前级解码器',
      case_dac_s: '6063 一体铝挤 × 双滚花实心黄铜电位器',
      case_knob_t: '桌面双模磁阻阻尼编程旋钮',
      case_knob_s: '24 档无接触霍尔触发 · 锆珠喷砂深空灰',
      case_enc_t: '医疗级空气微颗粒传感外壳',
      case_enc_s: '无螺丝暗扣防拆结构 · IP54 硅胶压合密封',
      case_pkg_t: '甘蔗竹浆零塑防震缓冲盒系统',
      case_pkg_s: 'ISTA-3A 跌落通过 · 模具首期摊销降低 38%',
      case_open: '检视详档 ↗',
      mq_1: '结构公差与 DFM',
      mq_2: '手板验证与工装夹具',
      cap_bar_l: 'SERVICES / CAPABILITIES LEDGER',
      cap_bar_r: 'DESCRIPTIONS & RMB BENCHMARKS',
      cap1_t: '01 · 产品工业造型与人机握持',
      cap1_d1: '三轮比例油泥/光固化等比白模手板手感验证',
      cap1_d2: '完整 Class-A 曲面 STP 档案与工程比例三视图',
      cap1_d3: '物理按键力矩曲线与声学导音微孔美学排布',
      cap1_fee: '¥42,000 起 · 3–4 周',
      cap2_t: '02 · 堆叠结构与可制造性 DFM',
      cap2_d1: '主板散热风道、防水硅胶圈压缩量与卡扣应力仿真',
      cap2_d2: '注塑模流分型线优化与压铸 CNC 二次精修图纸',
      cap2_d3: '跟随 T1/T2 试模现场核查飞边、缩水与台阶错位',
      cap2_fee: '¥58,000 起 · 4–6 周',
      cap3_t: '03 · CMF 表面材质与限样封板',
      cap3_d1: '6061/6063 铝合金阳极本色氧化与耐汗渍涂层测试',
      cap3_d2: '双射包胶（TPE/PPSU）止滑微纹理模具咬花规格书',
      cap3_d3: '签署供方三方限度签样块（上下限色差 ΔE ≤ 0.6）',
      cap3_fee: '¥26,000 起 · 2–3 周',
      cap4_t: '04 · 低碳包装工程与治具交付',
      cap4_d1: '湿压甘蔗/竹纤维内衬结构设计与快递跌落合规测试',
      cap4_d2: '免胶水自锁瓦楞外箱刀模图与阻尼开盒体验调校',
      cap4_d3: '首百台小批量产线定位工装与气密测试治具出图',
      cap4_fee: '¥24,000 起 · 2–3 周',
      cap_select: '带入需求评估',
      roster_since: '始于',
      roster_kicker: 'SELECTED HARDWARE PARTNERS · CLICK TO INSPECT',
      roster_cert: 'NDA 保密协议签署 · 3D 文件全权移交委托方',
      close_l1: '聊聊你的',
      close_l2: '下一个硬件。',
      close_desc: '发送草图、PCB 边界 DXF 或初步构想，工程师将在 48 小时内给出工模预算与首版打样排期建议。',
      close_btn: '发起项目结构评估 →',
      ft_bio: '灼仪工业设计所专注硬科技早期产品的造型落地、精密公差结构与量产 CMF 控制，陪伴团队走完从 0 到 10,000 台最难的一公里。',
      ft_labs: 'WORKSHOPS & HOURS',
      ft_sz: '深圳南山高新南区 · 手板与 CMF 样板室',
      ft_hz: '杭州西湖云栖小镇 · 结构与 DFM 工程组',
      ft_contact: 'DIRECT LINE',
      ft_cases: '案卷档案 01–05',
      ft_rates: '工艺收费标准',
      m_tol: '核心公差与工艺',
      m_cycle: '开发到试模周期',
      m_batch: '当前出货量级',
      inq_title: '预约工业造型与 DFM 结构评估',
      inq_scope: '需求阶段',
      inq_name: '联系人与团队名称',
      inq_brief: '主板尺寸、目标材质或预计首发批次量',
      inq_submit: '生成初步评估工单'
    },
    en: {
      nav_home: 'Overview',
      nav_work: 'Dossiers',
      nav_services: 'Capabilities',
      nav_roster: 'Partners',
      nav_cta: 'Scope Project',
      hero_reel: 'Play 2026 Bench Reel',
      hero_loc: 'Shenzhen / Hangzhou',
      hero_tol: 'ISO 2768-mK Baseline',
      hero_kicker: 'INDUSTRIAL DESIGN · DFM · CMF LAB',
      hero_title: 'From first 5-axis CNC chip to 10k-unit production mold sign-off.',
      hero_sub: 'Zero hollow concept renders. ZHUOYI executes ergonomic ID, tight internal PCB stacking, DFM tooling review, and production CMF control for hardware founders.',
      hero_btn_work: 'Explore Production Dossiers ↓',
      hero_btn_dfm: 'Book DFM Audit',
      man_1: 'Honest hardware is never proven in a render booth—',
      man_2: 'it lives in draft angles, rib thickness, and zero-step seam tolerances',
      man_3: 'across ten years of daily tactile torque and physical wear.',
      cloud_kicker: 'SPECIMEN TO TOOLING',
      cloud_headline: 'From Tolerance Sheet to Palm.',
      work_heading: 'Production Hardware Dossiers',
      work_sub: 'Select any plate to inspect CAD tolerances, molding cycle times, CMF substrates, and mass-production shipment scale.',
      filter_all: 'All 5 Cases',
      filter_appliance: 'Appliances',
      filter_audio: 'Audio & Controls',
      filter_pkg: 'Packaging & Jigs',
      case_kettle_t: 'MOKE M4 PID Kettle — Spout Hydrodynamics & Balance',
      case_kettle_s: '304 laser-welded gooseneck · brass damper dial · 42,000+ units shipped',
      case_dac_t: 'Acoustic Bay R2R Desktop Preamp DAC',
      case_dac_s: 'Extruded 6063 chassis × knurled solid brass potentiometer',
      case_knob_t: 'Dual-Mode Magneto-Resistive Program Dial',
      case_knob_s: '24-detent contactless Hall encoder · zirconium bead-blasted grey',
      case_enc_t: 'Clinical Particle Sensor Machined Enclosure',
      case_enc_s: 'Hidden tamper-proof snap assembly · IP54 silicone compression seal',
      case_pkg_t: 'Plastic-Free Molded Bamboo Fiber Cushion Pack',
      case_pkg_s: 'ISTA-3A drop certified · 38% lower initial tooling amortization',
      case_open: 'Open Dossier ↗',
      mq_1: 'TOLERANCE & DFM',
      mq_2: 'PROTOTYPES & JIGS',
      cap_bar_l: 'SERVICES / CAPABILITIES LEDGER',
      cap_bar_r: 'DELIVERABLES & RMB BENCHMARKS',
      cap1_t: '01 · Industrial ID & Ergonomic Prototyping',
      cap1_d1: 'Three rounds of 1:1 foam/SLA ergonomic grip prototypes',
      cap1_d2: 'Production Class-A STEP surfaces & orthodontic engineering views',
      cap1_d3: 'Switch force-displacement curve tuning & acoustic port perforations',
      cap1_fee: 'From ¥42,000 · 3–4 Weeks',
      cap2_t: '02 · Internal Stacking & DFM Engineering',
      cap2_d1: 'PCB thermal airflow channels, gasket squeeze ratios & snap stress FEA',
      cap2_d2: 'Parting-line minimization & die-cast secondary CNC datum drawings',
      cap2_d3: 'On-site T1/T2 mold trial sign-off for flash, sink marks & step gaps',
      cap2_fee: 'From ¥58,000 · 4–6 Weeks',
      cap3_t: '03 · CMF Material Library & Golden Samples',
      cap3_d1: '6061/6063 anodizing baths & sweat/abrasion chemical resistance checks',
      cap3_d2: 'Two-shot TPE/PPSU anti-slip EDM texture callout books',
      cap3_d3: 'Three-party signed golden limit swatches (ΔE ≤ 0.6)',
      cap3_fee: 'From ¥26,000 · 2–3 Weeks',
      cap4_t: '04 · Molded Fiber Packaging & Line Jigs',
      cap4_d1: 'Wet-press bamboo pulp cradles tested to ISTA-3A transit drops',
      cap4_d2: 'Glue-free self-locking corrugated dielines & slow-release lid drag',
      cap4_d3: 'Pilot 100-unit line assembly fixtures & pneumatic seal leak test jigs',
      cap4_fee: 'From ¥24,000 · 2–3 Weeks',
      cap_select: 'Pre-fill Scope Inquiry',
      roster_since: 'SINCE',
      roster_kicker: 'SELECTED HARDWARE PARTNERS · CLICK TO INSPECT',
      roster_cert: 'NDA READY · 100% NATIVE 3D CAD HANDOFF TO CLIENT',
      close_l1: 'Build your next',
      close_l2: 'physical hardware.',
      close_desc: 'Send PCB keep-out DXFs or early sketches; our mechanical leads return a mold budget & CNC schedule within 48 hours.',
      close_btn: 'Request Engineering Audit →',
      ft_bio: 'ZHUOYI Industrial Design Lab bridges concept craft, precision tolerance stacking, and factory mold verification from prototype zero to 10,000th unit.',
      ft_labs: 'WORKSHOPS & HOURS',
      ft_sz: 'Shenzhen Nanshan · CNC & CMF Limit Library',
      ft_hz: 'Hangzhou Xihu · DFM & Stacking Engineering',
      ft_contact: 'DIRECT LINE',
      ft_cases: 'Dossiers 01–05',
      ft_rates: 'Pricing Ledger',
      m_tol: 'Tolerance & Process',
      m_cycle: 'Tooling Schedule',
      m_batch: 'Production Volume',
      inq_title: 'Book Industrial ID & DFM Audit',
      inq_scope: 'Engagement Track',
      inq_name: 'Contact & Hardware Team',
      inq_brief: 'Target material, PCB footprint & pilot volume',
      inq_submit: 'Generate DFM Assessment Ticket'
    }
  };

  const CASES = {
    kettle: {
      code: 'NO.01 · KETTLE-M4',
      titleZh: '墨刻 M4 PID 温控手冲壶 — 壶嘴流线与握持配重重构',
      titleEn: 'MOKE M4 PID Kettle — Spout Hydrodynamics & Grip Balance',
      img: '/src/assets/images/zhuoyi_kettle_cmf_1797427340967.jpg',
      specA: '±0.04mm · 304 激光微焊 + 阳极铜旋钮',
      specB: '14 周（含 T1/T2 开模与食品级涂层验证）',
      specC: '42,000+ 台稳定出货',
      descZh: '针对手冲壶满水注流发抖的普遍痛点，重新计算把手重心矩与双曲率隔热尼龙衬芯，配合底盘集成高对比度旋钮编码器与防滴漏壶口激光微倒角，实现连续稳流 18ml/s 垂直水柱。'
    },
    dac: {
      code: 'NO.02 · ACOUSTIC DAC-09',
      titleZh: '声屿 R2R 桌面前级解码器 — 零外露螺钉全铝散热腔体',
      titleEn: 'Acoustic Bay R2R Preamp DAC — Unibody Extruded Chassis',
      img: '/src/assets/images/zhuoyi_hifi_dac_1797427339892.jpg',
      specA: '±0.025mm · 6063 型材五轴 CNC + 黄铜飞轮',
      specB: '11 周（含屏蔽隔舱热阻实测）',
      specC: '8,500+ 台桌面级批次交付',
      descZh: '在紧凑 210mm 桌宽内为线性电源变压器与 R2R 电阻阵列建立独立铝隔舱，利用后部隐藏阶梯槽与整板底盖实现被动静音散热，音量旋钮内置双滚珠微阻尼轴承。'
    },
    knob: {
      code: 'NO.03 · TACTILE DIAL-S2',
      titleZh: '巡星桌面双模磁阻阻尼旋钮 — 模块化磁吸切换',
      titleEn: 'Orbit Key Dual-Mode Tactile Encoder — Magneto-Resistive Ring',
      img: '/src/assets/images/jiwei_rotary_knob_1797079144159.jpg',
      specA: '±0.02mm · 陶瓷锆珠喷砂 + 硬质阳极氧化',
      specB: '9 周（含 50 万次旋转寿命夹具测试）',
      specC: '19,000+ 件产线量产',
      descZh: '围绕调色与音频时间轴高频操作，开发支持机械棘轮与丝滑阻尼瞬时切换的双圈磁路结构，底部嵌入配重钢块与可水洗硅胶防滑垫。'
    },
    enclosure: {
      code: 'NO.04 · ENCLOSURE FRAME-X1',
      titleZh: '净序微颗粒物传感器外壳 — 暗扣防拆与迷宫气道',
      titleEn: 'Jingxu Clinical Particle Enclosure — Labyrinth Airflow & IP54 Seal',
      img: '/src/assets/images/zhuoyi_exploded_enclosure_1797427358046.jpg',
      specA: '±0.03mm · 镁铝合金压铸 + CNC 精修面',
      specB: '12 周（含高低温冲击与气密检漏）',
      specC: '12,400+ 套医疗级供货',
      descZh: '将激光散射模组进风迷宫道直接与镁合金压铸后壳一体成型，外表面取消所有可见螺丝，仅借底部双卡点工装即可无损拆解返修。'
    },
    packaging: {
      code: 'NO.05 · ECO MOLDED PACK-E7',
      titleZh: '零塑湿压甘蔗竹浆精密防震包装 — 阻尼卡位内托',
      titleEn: 'PACK-E7 Zero-Plastic Wet-Press Bamboo Pulp Cushion System',
      img: '/src/assets/images/zhuoyi_packaging_box_1797427360725.jpg',
      specA: '±0.4mm · 双面精压湿纸浆 + 炭染灰卡',
      specB: '5 周（含 1.2m 六面三角跌落认证）',
      specC: '年耗用量 85,000+ 套',
      descZh: '彻底替换 EPE 珍珠棉，依托空腔筋位缓冲斜坡在 1.8mm 厚湿压纸浆上吸收峰值跌落冲击，开箱即作为桌面临时配件盘复用。'
    },
    reel: {
      code: 'LAB REEL · SHENZHEN CNC BENCH',
      titleZh: '2026 灼仪试制台实录 — 从手板切屑到 CMM 三坐标检测',
      titleEn: '2026 ZHUOYI Bench Reel — CNC Milling to CMM Sign-Off',
      img: '/src/assets/images/zhuoyi_cnc_bench_1797427340671.jpg',
      specA: 'ISO 2768-mK · 五轴联动手板工坊',
      specB: '3–7 天 CNC 首版快打',
      specC: '年均完成 64 轮工程手板',
      descZh: '实录记录灼仪深圳手板车间的铝件精铣刀路、氧化槽温控漂染打样、以及工程团队使用数显千分尺与三坐标仪现场核查装配零台阶隙缝全过程。'
    }
  };

  const PARTNERS = {
    moke: '2023–2025 深度协同：完成 M4 PID 手冲壶双色注塑把手及精密底盘结构，一次试模良率达 96.4%，三年累计量产交付 42,000+ 台。',
    shengyu: '2024–2026 声学外壳总包：突破 R2R 桌面解码器无螺丝一体铝挤公差，声场屏蔽隔舱温升压低 6.8°C，首批 8,500 台售罄。',
    jingxu: '2022–2025 结构工程顾问：主导三代环境颗粒物传感腔体与硅胶迷宫气密圈，顺利通过三甲院感科粉尘连续监测合规。',
    xunxing: '2024 桌面控制硬件首发：设计磁阻双击切换旋钮与湿压竹浆零塑包装，众筹交付零运损率创下 99.8% 纪录。'
  };

  let currentLang = 'zh';

  // Live CST Clock
  const clockEl = document.getElementById('cstClock');
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Shanghai',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      clockEl.textContent = `${formatter.format(now)} CST`;
    } catch {
      clockEl.textContent = '14:30 CST';
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bilingual Toggle
  const langToggle = document.getElementById('langToggle');
  const applyLanguage = (lang) => {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
    if (langToggle) langToggle.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
  };
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  // Scroll Illuminated Manifesto + Crest Tilt
  const illumWords = document.querySelectorAll('.illum-word');
  const prismEl = document.getElementById('metallicPrism');
  const cloudTiles = document.querySelectorAll('.cloud-tile');

  const handleScrollEffects = () => {
    const vh = window.innerHeight || 800;
    illumWords.forEach((word, idx) => {
      const rect = word.getBoundingClientRect();
      const threshold = vh * (0.85 - idx * 0.08);
      if (rect.top < threshold) {
        word.classList.add('is-lit');
      }
    });
  };
  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  // Gentle pointer tilt on crest & idea cloud (reduced-motion respected)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (prismEl) {
        prismEl.style.transform = `rotateY(${nx * 16}deg) rotateX(${-ny * 14}deg)`;
      }
      cloudTiles.forEach((tile) => {
        const d = parseFloat(tile.getAttribute('data-depth') || '1');
        tile.style.transform = `translate3d(${nx * 10 * d}px, ${ny * 8 * d}px, 0)`;
      });
    }, { passive: true });
  }

  // Gallery Filter
  const filterTabs = document.querySelectorAll('.filter-tab');
  const plates = document.querySelectorAll('.case-plate');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      plates.forEach((p) => {
        const cat = p.getAttribute('data-cat');
        p.classList.toggle('is-hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  // Case Dossier Modal
  const caseModal = document.getElementById('caseModal');
  const openCaseModal = (caseKey) => {
    const data = CASES[caseKey];
    if (!data || !caseModal) return;
    document.getElementById('caseModalCode').textContent = data.code;
    document.getElementById('caseModalTitle').textContent = currentLang === 'zh' ? data.titleZh : data.titleEn;
    document.getElementById('caseModalImg').src = data.img;
    document.getElementById('caseModalSpecA').textContent = data.specA;
    document.getElementById('caseModalSpecB').textContent = data.specB;
    document.getElementById('caseModalSpecC').textContent = data.specC;
    document.getElementById('caseModalDesc').textContent = data.descZh;
    caseModal.classList.add('is-open');
  };

  plates.forEach((plate) => {
    plate.addEventListener('click', () => openCaseModal(plate.getAttribute('data-case')));
  });
  const reelBtn = document.getElementById('openReelBtn');
  if (reelBtn) reelBtn.addEventListener('click', () => openCaseModal('reel'));

  document.getElementById('closeCaseModal')?.addEventListener('click', () => caseModal.classList.remove('is-open'));
  caseModal?.addEventListener('click', (e) => {
    if (e.target === caseModal) caseModal.classList.remove('is-open');
  });

  // Capabilities Row Interactive Focus
  const capRows = document.querySelectorAll('.cap-row');
  capRows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      capRows.forEach((r) => {
        r.classList.toggle('is-focused', r === row);
        r.classList.toggle('is-dimmed', r !== row);
      });
    });
  });
  document.getElementById('capabilities')?.addEventListener('mouseleave', () => {
    capRows.forEach((r, idx) => {
      r.classList.toggle('is-focused', idx === 0);
      r.classList.remove('is-dimmed');
    });
  });

  // Partner Roster Clickable Stage
  const rosterBtns = document.querySelectorAll('.roster-item-btn');
  const rosterReadout = document.getElementById('rosterReadout');
  rosterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-partner');
      rosterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (rosterReadout && key && PARTNERS[key]) {
        rosterReadout.textContent = PARTNERS[key];
      }
    });
  });

  // DFM Inquiry Modal + Scope Pre-fill
  const inquiryModal = document.getElementById('inquiryModal');
  const scopeSelect = document.getElementById('inqScopeSelect');
  const feedbackEl = document.getElementById('formFeedback');

  const openInquiry = (presetScope) => {
    if (presetScope && scopeSelect) scopeSelect.value = presetScope;
    if (feedbackEl) feedbackEl.classList.remove('is-visible');
    inquiryModal?.classList.add('is-open');
  };

  document.getElementById('headerInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.getElementById('heroInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.getElementById('footerInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.querySelectorAll('[data-select-scope]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiry(btn.getAttribute('data-select-scope')));
  });

  document.getElementById('closeInquiryModal')?.addEventListener('click', () => inquiryModal?.classList.remove('is-open'));
  inquiryModal?.addEventListener('click', (e) => {
    if (e.target === inquiryModal) inquiryModal.classList.remove('is-open');
  });

  document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const team = document.getElementById('inqContactName')?.value?.trim() || '团队';
    const scope = scopeSelect?.value || '结构评估';
    if (feedbackEl) {
      feedbackEl.textContent = `已建立 ${team} 的评估编号 #ZY-${Math.floor(1000 + Math.random() * 9000)}（${scope}）。结构主理将在 48 小时内联系并寄送 NDA 签署回执。`;
      feedbackEl.classList.add('is-visible');
    }
  });
})();
