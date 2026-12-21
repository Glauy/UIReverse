/* ==========================================================================
   VOLTFRAME 伏框 — Interactive Blueprint Runtime
   ========================================================================== */
(function () {
  const STRINGS = {
    zh: {
      nav_top: '架构总览',
      nav_manifesto: '电力自由宣言',
      nav_principles: '四项工程铁律',
      nav_stack: '四层硬件堆叠',
      nav_spectrum: '主权谱系尺',
      nav_hardware: '硬件阵列规格',
      nav_reserve: '申请开发者套件',
      hero_axis_l: '48V · 开放总线',
      hero_axis_r: '电芯 · 全权自主',
      hero_tick: 'OPEN BUS · REV 4.2 · 伏框能源架构',
      hero_h1: '真正可拆解的户外电力。<br /><span class="em-lock">告别专有电芯锁死</span>',
      hero_sub: '专为野外科考站、改装露营车与离网木屋打造的 48V 开放总线架构。电芯衰减、逆变升级或太阳能拓容——单手松开快拆卡榫，三分钟完成独立替换。',
      hero_cta: '预约工程样机名额 →',
      hero_foot: 'CANBUS-OPEN · 48.0V 标称母排 · 热插拔 LFP',
      s2_label: '§ 02 · 宣言',
      s2_h2: '电力自由，从<span class="crimson">拆开封闭黑盒</span>开始',
      m1_tag: 'I · 事实',
      m1_title: '离网户外电力从未如此便携，但维护权正被整机协议剥夺。',
      m1_desc: '市面上 90% 的一体化电源采用灌封死焊模组。一旦 10% 电芯失衡，整台高价逆变器与外壳随之报废。',
      m2_tag: 'II · 症结',
      m2_title: '专有握手芯片、不可替换模组与高昂的官方溢价扩容包。',
      m2_desc: '固件加密锁死第三方太阳能板与 BMS 通讯，用户既无法自行加挂备电，也读不到单体压差原始报文。',
      m3_tag: 'III · 解法',
      m3_title: '一套标准的 48V 开放总线，让每层硬件各司其职、自由互换。',
      m3_desc: '基于公开 CAN-FD 协议的盲插导轨：固态 LFP 电池砖、双极逆变模块与 MPPT 控制器遵循同一机械尺寸与电气规范。',
      s3_label: '§ 03 · 铁律',
      s3_h2: '支撑整套系统的<span class="bronze">四项硬件铁律</span>',
      s3_sub: '每一行固件与每一颗螺丝孔位，都在回应同一套物理主权原则。',
      p1_title: '开放协议优先',
      p1_desc: 'CAN-FD 报文完全开源。无需云端授权即可直读每节电芯电压、温度与内阻状态。',
      p2_title: '零工具盲插堆叠',
      p2_desc: '上下双浮动母排自对准锁止，从 1.2kWh 扩充至 9.6kWh 无需外接粗笨排线。',
      p3_title: '离线本地主权',
      p3_desc: '无账户、无强制联网验证。即使在完全无信号的无人区高原，所有规则本地自治运行。',
      p4_title: '跨代可修复构造',
      p4_desc: '全机采用标准内六角紧固件，无结构胶灌封。单块逆变主板或风扇损坏可 5 分钟内单换。',
      s4_label: '§ 04 · 硬件栈',
      s4_h2: '专为可拆解打造的<span class="crimson">四层叠箱栈</span>',
      s5_label: '§ 05 · 谱系尺',
      s5_h2: '我们在电力架构光谱上的<span class="crimson">精准落点</span>',
      spec_axis_l: '← 硬件主权 · 100% 开放架构',
      spec_axis_r: '黑盒封装便利性 · 100% 厂商锁定 →',
      b0_t: '裸电芯散拼',
      b0_d: '需自行焊点片、调保护板，极易打火',
      b1_t: 'VOLTFRAME 开放叠栈',
      b1_d: '协议与尺寸公开，开箱即堆叠且全件可换',
      b2_t: '传统品牌移动电源',
      b2_d: '接口完善但电芯焊死，衰减后整机弃用',
      b3_t: '云端订阅闭环储能',
      b3_d: '离线失能、强绑定账户与高溢价官方备件',
      s6_label: '§ 06 · 硬件矩阵',
      s6_h2: '为极端工况打造的<span class="crimson">模块化能源矩阵</span>',
      tc_bars_lbl: '电芯均流矩阵 · 8S-LFP',
      fb1_t: '8ms UPS 零感切换',
      fb1_d: '保障野外工作站与精密摄影灯架不断电运行',
      fb2_t: '开放 RS485 + CAN-FD',
      fb2_d: '直接接入 Home Assistant 与串口脚本控制',
      fb3_t: '碳化硅功率级可单拆',
      fb3_d: '卸下 4 颗螺丝即可完整抽换逆变核心板',
      flow_lbl: 'DEPLOY TOPOLOGY · 现场部署链路',
      fl1_t: '盲插叠加',
      fl2_t: '总线握手',
      fl3_t: '多源并发',
      fl4_t: '按砖扩容',
      kpi_cap: '十年生命周期综合持仓降本<br />对比封闭一体化储能整机',
      idx_head: 'INDEX · 02 → 04 拓展硬件模组',
      m02_desc: '1.28kWh 压铸铝壳固态电芯砖，自带低耗温控膜与盲插导轨。',
      m03_desc: '双路 150V 耐压 MPPT 顶盖，阴雨弱光环境下仍保持 98% 跟踪精度。',
      m04_desc: '离线本地 LoRa / 串口桥接器，支持开源脚本触发负载自动卸载。',
      view_spec: '查看工程图纸',
      s7_label: '§ 07 · 主权移交',
      s7_h2: '每一度电、每一颗电芯，全权由你自由拆换',
      s7_sub: '首批工程测试栈（VF-CORE + E-BRICK × 2）面向野外研究团队与房车改装工坊开放预订。',
      s7_cta: '申请首批硬件样机 →',
      foot_tag: '模块化固态离网储能与 48V 开放总线硬件实验室。图纸、总线报文与维保手册公开查阅。',
      foot_c1: '架构索引',
      foot_c2: '工程联络',
      foot_cad: '下载 STEP 尺寸包 & 预约',
      foot_loc: '深圳 / 苏黎世野外能源实验室',
      f_org: '团队 / 个人名称',
      f_email: '工程联络邮箱',
      f_kit: '意向配置堆叠',
      f_submit: '提交工程排期登记 →',
    },
    en: {
      nav_top: 'Overview',
      nav_manifesto: 'Power Manifesto',
      nav_principles: 'Four Iron Laws',
      nav_stack: '4-Tier Stack',
      nav_spectrum: 'Ownership Ruler',
      nav_hardware: 'Hardware Matrix',
      nav_reserve: 'Reserve Dev Kit',
      hero_axis_l: '48V · OPEN BUS',
      hero_axis_r: 'CELL · YOURS',
      hero_tick: 'OPEN BUS · REV 4.2 · VOLTFRAME',
      hero_h1: 'Modular Field Power.<br /><span class="em-lock">Zero Proprietary Lock-In</span>',
      hero_sub: 'A 48V open-bus off-grid power architecture engineered for expedition camps, camper builds, and remote cabins. Unclip one latch to swap any cell brick or inverter in 3 minutes.',
      hero_cta: 'Reserve Engineering Batch →',
      hero_foot: 'CANBUS-OPEN · 48.0V NOMINAL · HOT-SWAP LFP',
      s2_label: '§ 02 · MANIFESTO',
      s2_h2: 'Energy sovereignty begins by <span class="crimson">breaking the black box</span>',
      m1_tag: 'I · THE FACT',
      m1_title: 'Off-grid power became portable, yet ownership stayed locked inside sealed enclosures.',
      m1_desc: '90% of consumer power stations pot their cells in structural glue. When 10% of capacity degrades, the entire inverter and chassis become e-waste.',
      m2_tag: 'II · THE PROBLEM',
      m2_title: 'Encrypted handshake chips, non-serviceable packs, and captive expansion markups.',
      m2_desc: 'Proprietary firmware throttles third-party solar arrays and strips raw single-cell voltage telemetry from the field engineer.',
      m3_tag: 'III · THE SOLUTION',
      m3_title: 'One standardized 48V open bus where every physical layer swaps independently.',
      m3_desc: 'Blind-mate mechanical rails over open CAN-FD: solid-state LFP bricks, bidirectional GaN inverters, and dual-MPPT caps share one open interface.',
      s3_label: '§ 03 · PRINCIPLES',
      s3_h2: 'Four physical laws holding <span class="bronze">the architecture together</span>',
      s3_sub: 'Every trace on the PCB and every M6 bolt answers to the same repairability commitment.',
      p1_title: 'Open Protocol First',
      p1_desc: 'Full CAN-FD DBC tables published. Read per-cell voltage, ESR, and thermistor telemetry locally without cloud logins.',
      p2_title: 'Tool-Free Stack Rails',
      p2_desc: 'Dual floating silver-plated busbars align and lock automatically from 1.28kWh single packs up to 9.6kWh field towers.',
      p3_title: 'Air-Gapped Autonomy',
      p3_desc: 'Zero accounts, zero cloud kill-switches. Dispatch scheduling runs autonomously across remote alpine plateaus.',
      p4_title: 'Cross-Generation Repair',
      p4_desc: 'Hex fasteners end-to-end with zero epoxy potting. Swap a fan assembly or SiC inverter blade in five minutes.',
      s4_label: '§ 04 · INFRASTRUCTURE',
      s4_h2: 'Four physical layers built for <span class="crimson">field modularity</span>',
      s5_label: '§ 05 · SPECTRUM',
      s5_h2: 'Where VOLTFRAME lands on <span class="crimson">the hardware freedom scale</span>',
      spec_axis_l: '← HARDWARE SOVEREIGNTY · 100% OPEN',
      spec_axis_r: 'SEALED CONVENIENCE · 100% CAPTIVE →',
      b0_t: 'Raw Prismatic DIY',
      b0_d: 'Hand busbar welding and high arc hazard',
      b1_t: 'VOLTFRAME Open Stack',
      b1_d: 'Open CAN-FD bus + snap-in repairable tiers',
      b2_t: 'Consumer Power Boxes',
      b2_d: 'Turnkey ports, non-serviceable welded packs',
      b3_t: 'Cloud-Locked Energy',
      b3_d: 'Mandatory login & walled accessory pricing',
      s6_label: '§ 06 · HARDWARE',
      s6_h2: 'Modular power hardware for <span class="crimson">harsh deployments</span>',
      tc_bars_lbl: 'CELL BALANCE MATRIX · 8S-LFP',
      fb1_t: '8ms Zero-Drop UPS Transfer',
      fb1_d: 'Keeps field servers and cinema lighting arrays continuously energized',
      fb2_t: 'Native RS485 + CAN-FD',
      fb2_d: 'Direct Home Assistant & Linux serial script telemetry',
      fb3_t: 'Slide-Out SiC Power Stage',
      fb3_d: 'Four captive bolts expose the full bidirectional inverter tray',
      flow_lbl: 'DEPLOY TOPOLOGY · 4-STEP LINK',
      fl1_t: 'Snap Stack',
      fl2_t: 'Bus Sync',
      fl3_t: 'Hybrid Input',
      fl4_t: 'Brick Scale',
      kpi_cap: '10-YEAR LIFECYCLE SAVINGS<br />VS SEALED PORTABLE BOXES',
      idx_head: 'INDEX · 02 → 04 EXPANSION UNITS',
      m02_desc: '1.28kWh die-cast solid-state LFP brick with cold-weather self-heating.',
      m03_desc: 'Dual 150V MPPT rooftop cap delivering 98% tracking under overcast skies.',
      m04_desc: 'Offline LoRa + RS485 telemetry gateway for custom load shedding scripts.',
      view_spec: 'VIEW SPEC',
      s7_label: '§ 07 · OWNERSHIP',
      s7_h2: 'Every watt-hour and every cell tier belongs strictly to you',
      s7_sub: 'Pilot Batch 01 (VF-CORE + 2× E-BRICK) is open for expedition outfits and custom camper fabricators.',
      s7_cta: 'Reserve Engineering Batch →',
      foot_tag: 'Modular solid-state field storage & 48V open-bus lab. Full STEP models and CAN-FD DBC specs open to builders.',
      foot_c1: 'NAVIGATION',
      foot_c2: 'CONNECT',
      foot_cad: 'STEP CAD Pack & Reservation',
      foot_loc: 'Shenzhen / Zurich Field Lab',
      f_org: 'Team / Workshop Name',
      f_email: 'Engineering Email',
      f_kit: 'Preferred Hardware Stack',
      f_submit: 'Submit Pilot Reservation →',
    },
  };

  const TIER_DATA = {
    '01': {
      badge: '• 01 · ACTIVE · CELL MODULE',
      titleZh: '半固态 LFP 叠片电池砖',
      titleEn: 'Solid-State LFP Cell Brick',
      descZh: '单片 48V / 1280Wh 标准化能源模块，内置阻燃凝胶电解质与热失控独立泄压阀，支持零下 25°C 自预热与带电热插拔并联。',
      descEn: '1280Wh 48V standardized solid-state brick featuring flame-retardant gel electrolyte, passive vent ports, and -25°C self-heating.',
      rows: [
        ['CAPACITY', '1,280 Wh / UNIT'],
        ['CYCLE LIFE', '4,500+ @ 80%'],
        ['PROTECTION', 'IP65 DIE-CAST AL'],
        ['INTERCONNECT', 'OPEN CAN-FD BLIND'],
      ],
    },
    '02': {
      badge: '• 02 · ACTIVE · BI-DIRECTIONAL INVERTER',
      titleZh: '2400W 氮化镓双向微逆核心',
      titleEn: '2400W Bidirectional GaN Inverter',
      descZh: '支持纯正弦波 220V/110V 交流输出与市电反向快充，8ms UPS 无缝切换并配有模块化可抽出功率基板。',
      descEn: 'Pure-sine bidirectional AC stage with 8ms zero-drop UPS transfer and slide-out SiC/GaN service tray.',
      rows: [
        ['PEAK OUTPUT', '2,400 W CONTINUOUS'],
        ['SWITCHOVER', '8 ms ZERO-DROP'],
        ['CONVERSION', '97.4 % PEAK EFF'],
        ['CHASSIS', 'FANLESS PASSIVE FIN'],
      ],
    },
    '03': {
      badge: '• 03 · ACTIVE · DUAL MPPT CAP',
      titleZh: '双路 150V 耐压太阳能顶盖',
      titleEn: 'Dual 150V Rooftop MPPT Cap',
      descZh: '直接咬合在主控或电池栈顶层，支持任意第三方形太阳能折叠板接入，阴天散射光环境下维持 98% 最大功率跟踪。',
      descEn: 'Direct-snap top cap accepting any third-party rigid or folding PV array up to 150V open-circuit.',
      rows: [
        ['PV INPUT', 'DUAL 12–150V DC'],
        ['SOLAR POWER', '1,200 W COMBINED'],
        ['TRACK EFF', '98.6 % REALTIME'],
        ['TERMINALS', 'MC4 + ANDERSON'],
      ],
    },
    '04': {
      badge: '• 04 · ACTIVE · CAN-FD CONSOLE',
      titleZh: '开放总线与离线规则遥测台',
      titleEn: 'Open CAN-FD Telemetry Console',
      descZh: '内置 RISC-V 本地控制器与电子墨水实时母排屏，无需云端服务器即可编排低电量负载卸载脚本。',
      descEn: 'Embedded RISC-V local automation brain with e-paper bus HUD and programmable RS485/LoRa triggers.',
      rows: [
        ['PROTOCOL', 'CAN-FD + MODBUS'],
        ['LOCAL BRAIN', 'RISC-V OFF-GRID'],
        ['DISPLAY', 'LOW-GLARE E-INK'],
        ['TELEMETRY', 'CSV / JSON SERIAL'],
      ],
    },
  };

  const SPECTRUM_ZONES = [
    {
      title: 'DETAIL A · DIY BARE',
      bullets: [
        '• BUS PROTOCOL: MANUAL COPPER BAR',
        '• REPAIRABILITY: FULL CUSTOM BUILD',
        '• RISK: NO PRE-CHARGE / ARC HAZARD',
      ],
    },
    {
      title: 'DETAIL A · VOLTFRAME',
      bullets: [
        '• BUS PROTOCOL: OPEN CAN-FD 48V',
        '• REPAIRABILITY: ZERO-GLUE MODULAR',
        '• INTERCHANGE: TOOL-FREE LATCH',
      ],
    },
    {
      title: 'DETAIL A · BOXED UNIT',
      bullets: [
        '• BUS PROTOCOL: PROPRIETARY ENCRYPTED',
        '• REPAIRABILITY: WELDED SINGLE CHASSIS',
        '• INTERCHANGE: OFFICIAL PACK ONLY',
      ],
    },
    {
      title: 'DETAIL A · CLOUD LOCK',
      bullets: [
        '• BUS PROTOCOL: WALLED API / APP',
        '• REPAIRABILITY: SEALED EPOXY POTTING',
        '• INTERCHANGE: SUBSCRIPTION TIED',
      ],
    },
  ];

  const MOD_SPECS = {
    ebrick: {
      eyebrow: 'MODULE 02 · E-BRICK 1280',
      titleZh: 'E-BRICK 1280 电池砖工程规格',
      titleEn: 'E-BRICK 1280 Spec Dossier',
      rows: [
        ['Chemistry', 'Semi-Solid LFP (8S / 48V)'],
        ['Energy', '1,280 Wh (25.6Ah @ 50V)'],
        ['Weight / Dim', '11.4 kg · 380 × 240 × 118 mm'],
        ['Heating', '-25°C Self-Warming Foil'],
        ['Enclosure', 'ADC12 Die-Cast Aluminum IP65'],
        ['Retail Est.', '¥ 2,680 / Unit (Pre-order)'],
      ],
    },
    msolar: {
      eyebrow: 'MODULE 03 · M-SOLAR 1200',
      titleZh: 'M-SOLAR 1200 双路追踪规格',
      titleEn: 'M-SOLAR 1200 Spec Dossier',
      rows: [
        ['MPPT Channels', '2 × Independent 600W Trackers'],
        ['Voc Range', '15V – 150V DC Wide Swing'],
        ['Peak Efficiency', '98.6% European Weighted'],
        ['Cooling', 'Passive Forged Fin Base'],
        ['Connector', 'Staubli MC4-Evo2 Sealed'],
        ['Status', 'Pilot Tooling Complete (Q3)'],
      ],
    },
    gnode: {
      eyebrow: 'MODULE 04 · G-NODE GATEWAY',
      titleZh: 'G-NODE 离线遥测网关规格',
      titleEn: 'G-NODE Telemetry Dossier',
      rows: [
        ['Interfaces', 'Dual Isolated CAN-FD, RS485, USB-C'],
        ['Radio', 'Sub-GHz LoRa 868/915MHz (4km LOS)'],
        ['Standby Draw', '0.8 W Ultra-Low Quiescent'],
        ['Scripting', 'Local MicroPython Rule Engine'],
        ['CAD / Schema', 'MIT Licensed KiCad + STEP'],
        ['Status', 'Open Source Beta Firmware'],
      ],
    },
  };

  let lang = 'zh';
  const dialToggle = document.getElementById('dialToggle');
  const reactorVeil = document.getElementById('reactorVeil');
  const reactorNav = document.getElementById('reactorNav');
  const reactorRotator = document.getElementById('reactorRotator');
  const reactorItems = Array.from(document.querySelectorAll('.reactor-item'));

  function setMenuOpen(open) {
    dialToggle.classList.toggle('open', open);
    dialToggle.setAttribute('aria-expanded', String(open));
    reactorVeil.classList.toggle('open', open);
    reactorNav.classList.toggle('open', open);
  }

  dialToggle.addEventListener('click', () => {
    const isOpen = dialToggle.classList.contains('open');
    setMenuOpen(!isOpen);
  });
  reactorVeil.addEventListener('click', () => setMenuOpen(false));

  function activateNavSection(secId) {
    reactorItems.forEach((btn) => {
      const match = btn.dataset.sec === secId;
      btn.classList.toggle('active', match);
      if (match && reactorRotator) {
        reactorRotator.style.transform = `rotate(${btn.dataset.angle || 0}deg)`;
      }
    });
  }

  reactorItems.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      if (reactorRotator) {
        reactorRotator.style.transform = `rotate(${btn.dataset.angle || 0}deg)`;
      }
    });
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.sec;
      activateNavSection(targetId);
      setMenuOpen(false);
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Track visible section cleanly
  const sectionIds = ['top', 'manifesto', 'principles', 'stack', 'spectrum', 'hardware', 'reserve'];
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activateNavSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  // S4: Interactive 4-Layer Isometric Pyramid
  const isoTiers = Array.from(document.querySelectorAll('.iso-tier'));
  const layerTabs = Array.from(document.querySelectorAll('.layer-tab'));
  const stackBarStatus = document.getElementById('stackBarStatus');
  const sbcBadge = document.getElementById('sbcBadge');
  const sbcBgNum = document.getElementById('sbcBgNum');
  const sbcTitle = document.getElementById('sbcTitle');
  const sbcDesc = document.getElementById('sbcDesc');
  const sbcRows = document.getElementById('sbcRows');
  let activeTier = '01';

  function selectTier(tierId) {
    const info = TIER_DATA[tierId];
    if (!info) return;
    activeTier = tierId;
    isoTiers.forEach((el) => el.classList.toggle('active', el.dataset.tier === tierId));
    layerTabs.forEach((el) => el.classList.toggle('active', el.dataset.tier === tierId));
    stackBarStatus.textContent = `ACTIVE LAYER // ${tierId} · ${info.titleEn.toUpperCase().split(' ')[0]}`;
    sbcBadge.textContent = info.badge;
    sbcBgNum.textContent = tierId;
    sbcTitle.textContent = lang === 'zh' ? info.titleZh : info.titleEn;
    sbcDesc.textContent = lang === 'zh' ? info.descZh : info.descEn;
    sbcRows.innerHTML = info.rows
      .map(([k, v]) => `<div class="sbc-cell"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
  }

  isoTiers.forEach((el) => {
    el.addEventListener('click', () => selectTier(el.dataset.tier));
    el.addEventListener('mouseenter', () => selectTier(el.dataset.tier));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTier(el.dataset.tier);
      }
    });
  });
  layerTabs.forEach((btn) => {
    btn.addEventListener('click', () => selectTier(btn.dataset.tier));
  });

  // S5: Scrubbable 0.0 -> 1.0 Ownership Spectrum Ruler
  const slider = document.getElementById('spectrumSlider');
  const bands = Array.from(document.querySelectorAll('.spec-band'));
  const detailACard = document.getElementById('detailACard');
  const daPinLine = document.getElementById('daPinLine');
  const daTitle = document.getElementById('daTitle');
  const daRatio = document.getElementById('daRatio');
  const daList = document.getElementById('daList');

  function updateSpectrum(val) {
    const pos = Math.max(0.06, Math.min(0.94, parseFloat(val)));
    const idx = pos < 0.25 ? 0 : pos < 0.5 ? 1 : pos < 0.75 ? 2 : 3;
    const clampedPct = Math.max(18, Math.min(82, pos * 100));
    detailACard.style.left = `${clampedPct}%`;
    daPinLine.style.left = `${pos * 100}%`;
    daRatio.textContent = `POS ${pos.toFixed(2)}`;
    const zone = SPECTRUM_ZONES[idx];
    daTitle.textContent = zone.title;
    daList.innerHTML = zone.bullets.map((b) => `<li>${b}</li>`).join('');
    bands.forEach((b, i) => b.classList.toggle('active', i === idx));
  }

  slider.addEventListener('input', (e) => updateSpectrum(e.target.value));
  bands.forEach((band) => {
    band.addEventListener('click', () => {
      const target = band.dataset.pos;
      slider.value = target;
      updateSpectrum(target);
    });
  });

  // S6: Flagship Telemetry Pulse & Spec Drawer Modal
  const vfModal = document.getElementById('vfModal');
  const modalClose = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalSpecBody = document.getElementById('modalSpecBody');
  const reserveForm = document.getElementById('reserveForm');
  const formMsg = document.getElementById('formMsg');

  function openModal(mode, specKey) {
    formMsg.className = 'ms-msg';
    formMsg.textContent = '';
    if (mode === 'spec' && specKey && MOD_SPECS[specKey]) {
      const sp = MOD_SPECS[specKey];
      modalEyebrow.textContent = sp.eyebrow;
      modalTitle.textContent = lang === 'zh' ? sp.titleZh : sp.titleEn;
      modalSpecBody.style.display = 'block';
      modalSpecBody.innerHTML = `
        <div class="sbc-rows" style="margin-top:0;padding-top:12px;">
          ${sp.rows.map(([k, v]) => `<div class="sbc-cell"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
      `;
    } else {
      modalEyebrow.textContent = 'VOLTFRAME · PILOT ALLOCATION';
      modalTitle.textContent = lang === 'zh' ? '工程样机配额申请' : 'Engineering Pilot Reservation';
      modalSpecBody.style.display = 'none';
    }
    vfModal.classList.add('open');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('reserve');
    });
  });

  document.querySelectorAll('[data-open-spec]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('.mod-row');
      document.querySelectorAll('.mod-row').forEach((r) => r.classList.remove('selected'));
      if (row) row.classList.add('selected');
      openModal('spec', btn.dataset.openSpec);
    });
  });

  document.querySelectorAll('.mod-row').forEach((row) => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.mod-row').forEach((r) => r.classList.remove('selected'));
      row.classList.add('selected');
    });
  });

  modalClose.addEventListener('click', () => vfModal.classList.remove('open'));
  vfModal.addEventListener('click', (e) => {
    if (e.target === vfModal) vfModal.classList.remove('open');
  });

  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const org = document.getElementById('fOrg').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    if (!org || !email.includes('@')) {
      formMsg.className = 'ms-msg err';
      formMsg.textContent = lang === 'zh' ? '请完整填写团队名称与有效工程邮箱。' : 'Please provide a valid team name and email.';
      return;
    }
    formMsg.className = 'ms-msg ok';
    formMsg.textContent =
      lang === 'zh'
        ? `已生成排期登记号 VF-${Math.floor(1000 + Math.random() * 8999)}（${org}）。STEP 尺寸包链接将发送至 ${email}。`
        : `Allocation logged #VF-${Math.floor(1000 + Math.random() * 8999)} for ${org}. STEP CAD package queued for ${email}.`;
    reserveForm.reset();
  });

  // Bilingual ZH / EN Switcher
  const langToggle = document.getElementById('langToggle');
  function applyLanguage(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = STRINGS[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });
    selectTier(activeTier);
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(lang === 'zh' ? 'en' : 'zh');
  });

  // Keyboard Escape handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      vfModal.classList.remove('open');
    }
  });

  // Initialize cleanly
  selectTier('01');
  updateSpectrum(0.34);
})();
