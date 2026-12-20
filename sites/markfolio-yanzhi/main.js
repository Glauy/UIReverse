(() => {
  'use strict';

  const I18N = {
    zh: {
      top_status: 'YANZHI.WORKS · Q2 开放 1 席合作排期',
      top_cta: '预约档期沟通',
      hero_kicker: 'CHENGDU & SHANGHAI · DESIGN SYSTEMS ARCHITECT',
      hero_l1: '把复杂数字业务，',
      hero_l2: '做成研发团队可直接复用的产品系统。',
      role_a: '设计系统架构',
      role_b: 'React / TS 工程直连',
      hero_sub: '我是陈言执。过去七年专注 B 端工作台与 AI 原生软件界面架构——不只画 Figma 高保真稿，而是与你的前端主程直接对表 Token、状态机与无障碍组件库。',
      hero_btn_work: '查阅落地系统案例 ↓',
      hero_btn_scope: '了解固定期数合作报价',
      work_kicker: 'SELECTED SHIPPED SYSTEMS',
      work_title: '可上线的真实系统交付样本',
      work_lead: '点击任意层叠窗口查看完整架构拆解、Design Token 颗粒度与研发交接清单。',
      case_inspect: '查看拆解 ↗',
      c1_name: 'CASE 01 · 云枢 AI 智能分析桌面工作台',
      c2_name: 'CASE 02 · 跨端硬件伴随与移动遥测设计规范',
      c3_name: 'CASE 03 · 高密度航电调度与数字孪生态势看板',
      cap_kicker: 'SYSTEM ARCHITECTURE MOSAIC',
      cap_title: '非对称四大核心交付板块',
      cap_lead: '打破“只交几张静态图”的断层：每一项产出直接映射到代码仓库变量。',
      m1_t: '语义化多维 Design Token 体系',
      m1_d: '把表面层级、边框强度、交互态对比度与中英文混排节奏抽离成 JSON W3C 标准令牌，彻底告别前端硬编码色号。',
      m2_t: '48+ 高复用无障碍组件仓',
      m2_d: '交付带键盘焦点环、边界空状态与严格 Props 类型的 React + Tailwind 组件库，直接提 PR 并入主仓。',
      m3_t: '暗光与多分辨率标定',
      m3_d: '逐层校核 ≥ 4.8:1 正文对比度，兼顾桌面高密度与移动端可读。',
      m4_t: '有节制的交互状态机',
      m4_d: '涵盖加载骨架、微反馈阈值与 prefers-reduced-motion 降级路径。',
      ab_kicker: 'FOUNDER & SYSTEMS ARCHITECT',
      ab_title: '陈言执 · 兼写 TypeScript 的系统设计师',
      ab_bio: '曾主导千万级日活 B 端开发者控制台与新能源座舱人机规范重构。我相信“好设计”必须经得起代码合并时的边界挤压——不靠虚空大卡片堆字数，而是靠真实清晰的层次让用户少点三次鼠标。',
      car1_r: '独立设计系统与产品工程顾问',
      car2_r: '智能座舱与多端设计架构负责人',
      car2_o: '某新能源主机厂数字中心',
      car3_r: '资深产品设计师 & 前端工程师',
      car3_o: '云原生可观测性平台',
      cmp_title: '为什么需要系统化的研发直连模式？',
      cmp_l_t: 'YANZHI · 系统直连交付',
      cmp_l1: '先审计真实业务流，剔除多余包装盒与伪装饰卡',
      cmp_l2: 'Figma Variables 与代码 Tailwind/CSS Token 单向锁定',
      cmp_l3: '交付涵盖空白页、超长折行、错误回退完整状态集',
      cmp_l4: '每周两轮双端 Chromium 实测回归，直接提 PR',
      cmp_r_t: '传统设计外包 / 模板套壳',
      cmp_r1: '盲目铺设三列等高卡片 + 无意义大留白占位图',
      cmp_r2: '只给静止 PSD/Figma 图，前端实现时间距字号全走样',
      cmp_r3: '只做理想单句英文排版，换上真实中文后到处断行重叠',
      cmp_r4: '缺乏代码交接文档，上线后第二迭代即失控返工',
      proc_title: '三步拆解，四周见效',
      proc_lead: '跳过漫长无尽头的工作坊废话，第一周即在测试分支看到真实排版与 Token 重构结果。',
      proc_tab1: '01 · 界面诊断与层级梳理（第 1 周）',
      proc_tab2: '02 · 语义 Token 与核心界面建模（第 2–3 周）',
      proc_tab3: '03 · 组件库验收与研发交接（第 4 周）',
      deck1_t: '全链路截面诊断与去模板重构',
      deck1_d: '拉取当前线上或原型全流程截屏，定位信息过载、卡片重复堆砌与移动端碰撞区，出具逐像素修改清单与新版结构线框。',
      deck2_t: '设计令牌对齐与核心高频工作台重构',
      deck2_d: '建立双主题对比度规范与中英文阅读宽度尺度，并用真实业务数据（而非假字）重做主控制台、表单及列表筛选流。',
      deck3_t: '生产组件库直出与团队复训交接',
      deck3_d: '输出 Storybook 交互文档、完整边界状态组件代码与后续设计巡检列表，确保研发团队可独立持续扩展。',
      qt_kicker: 'ENGINEERING & PRODUCT VOICES',
      pr_title: '两种直接透明的合作周期',
      p1_t: '专项产品界面与体系重构冲刺',
      p1_d: '适合准备重塑主力工作台、移动端伴随应用或商业化官网的成长期团队，一次交付完整可用系统。',
      p2_t: '嵌入式设计系统主理（按月顾问）',
      p2_d: '每周固定时段参与研发站会、审阅新增组件 PR、维护多业务线设计一致性，随时暂停或续期。',
      p_cta: '预约档期锁定',
      faq_title: '合作前常问的三件事',
      f1_q: '必须整站重做吗，还是只调整已有系统的界面层级？',
      f1_a: '无需推倒重来。通常先针对用户高频主路径进行排版层级与组件收口审计，保留你们顺手的业务逻辑，再用统一 Token 逐步覆盖老旧模块。',
      f2_q: '支持哪些前端技术栈直连交付？',
      f2_a: '主力交付 React + TypeScript + Tailwind CSS（兼容 Radix/shadcn 基底），也可依据你们现有 Vue 3 + Vite 项目输出 CSS 变量与无状态视图组件。',
      f3_q: '中文业务长表格与复杂表单如何避免页面“无呼吸感”？',
      f3_a: '秘诀在于限制不必要的嵌套边框与重复徽章，用清晰的字号对比、行内分组分割线与克制的字段宽度（36–48ch）建立视线通道，而非靠空洞留白撑高度。',
      end_t: '想把产品体验往商业水准再推一步？',
      end_d: '带上你目前正在头疼的页面截图或仓库，来聊 30 分钟工程化梳理。',
      end_cta: '发送诊断链接与档期咨询 →',
      dk_work: '精选案例',
      dk_cap: '能力板块',
      dk_about: '履历',
      dk_cta: '预约',
      im_title: '预约 30 分钟设计系统诊断',
      im_track: '合作模式',
      im_team: '姓名与产品名称',
      im_url: '需诊断页面方向或核心卡点',
      im_submit: '提交预约清单'
    },
    en: {
      top_status: 'YANZHI.WORKS · 1 Q2 ENGAGEMENT SLOT OPEN',
      top_cta: 'Book Discovery Call',
      hero_kicker: 'CHENGDU & SHANGHAI · DESIGN SYSTEMS ARCHITECT',
      hero_l1: 'Turn complex software workflows',
      hero_l2: 'into reusable systems developers love to ship.',
      role_a: 'Design Systems Architect',
      role_b: 'React / TS Implementation',
      hero_sub: 'I’m Yanzhi Chen. Over seven years architecting high-density B2B consoles and AI desktop tools—bridging Figma semantic variables directly to production React PRs.',
      hero_btn_work: 'Inspect Shipped Systems ↓',
      hero_btn_scope: 'See Fixed-Sprint Pricing',
      work_kicker: 'SELECTED SHIPPED SYSTEMS',
      work_title: 'Production System Windows',
      work_lead: 'Click any stacked case window to inspect token granularity, PR deliverables, and engineering handoff notes.',
      case_inspect: 'Inspect Stack ↗',
      c1_name: 'CASE 01 · CloudPulse AI Analytics Workbench',
      c2_name: 'CASE 02 · Cross-Platform Hardware Companion UI',
      c3_name: 'CASE 03 · High-Density Avionics Telemetry Console',
      cap_kicker: 'SYSTEM ARCHITECTURE MOSAIC',
      cap_title: 'Four Asymmetric Architecture Pillars',
      cap_lead: 'Every design layer maps deterministically into production stylesheets and TypeScript props.',
      m1_t: 'Semantic W3C Design Tokens',
      m1_d: 'Decouple elevation surfaces, hairline ink contrast, and bilingual scale tokens into JSON specs—eliminating hardcoded hex drift.',
      m2_t: '48+ Accessible React Components',
      m2_d: 'Shipped with keyboard focus rings, strict empty/error states, and typed React + Tailwind primitives via direct repo PRs.',
      m3_t: 'Dark Contrast Calibration',
      m3_d: 'Audited to ≥ 4.8:1 legibility across ultra-wide monitors and 390px viewports.',
      m4_t: 'Disciplined Interaction FSM',
      m4_d: 'Covers loading skeletons, deterministic transitions, and reduced-motion fallbacks.',
      ab_kicker: 'FOUNDER & SYSTEMS ARCHITECT',
      ab_title: 'Yanzhi Chen · Designer Who Commits TypeScript',
      ab_bio: 'Former cockpit & cloud observability design lead. Good UI earns clarity through hierarchy and workflow reduction—not inflated padding or repetitive decorative cards.',
      car1_r: 'Independent Design Systems & Frontend Lead',
      car2_r: 'Lead Cockpit HMI & Design System Architect',
      car2_o: 'EV Digital Intelligence Center',
      car3_r: 'Senior Product Designer & UI Engineer',
      car3_o: 'Cloud Observability Platform',
      cmp_title: 'Why Engineering-Coupled Design Wins',
      cmp_l_t: 'YANZHI · Code-Ready Systems',
      cmp_l1: 'Audit real user tasks first—strip redundant borders & cards',
      cmp_l2: 'Single source of truth locking Figma tokens to Tailwind vars',
      cmp_l3: 'Ship real empty, overflow, and mobile responsive states',
      cmp_l4: 'Dual-viewport Chromium verification before merge',
      cmp_r_t: 'Generic Agency / AI Card Skin',
      cmp_r1: 'Uniform 3-column card bloat padded with synthetic empty space',
      cmp_r2: 'Static mockups breaking completely during frontend handoff',
      cmp_r3: 'Untested CJK wrapping colliding across narrow viewports',
      cmp_r4: 'Zero documentation—UI entropy returns by Sprint 2',
      proc_title: 'Three Steps. Shipped in Four Weeks.',
      proc_lead: 'Skip bloated strategy slide decks. Review real tokenized screens on a staging branch by Week 1.',
      proc_tab1: '01 · Full-Flow Critique & Restructuring (Week 1)',
      proc_tab2: '02 · Token Engine & Core Views (Weeks 2–3)',
      proc_tab3: '03 · Component Handoff & Team Sync (Week 4)',
      deck1_t: 'Full-Flow Critique & Anti-Template Wireframes',
      deck1_d: 'Inspect live flows end-to-end to strip wrapper fatigue, resolve mobile crowding, and lock structural hierarchy.',
      deck2_t: 'Semantic Tokens & Real-Data Screen Modeling',
      deck2_d: 'Establish contrast-safe surfaces and CJK reading measures directly inside high-frequency forms, tables, and canvas tools.',
      deck3_t: 'Production PRs & Maintainable Docs',
      deck3_d: 'Deliver Storybook previews, accessible primitives, and review checklists so your engineers scale cleanly.',
      qt_kicker: 'ENGINEERING & PRODUCT VOICES',
      pr_title: 'Two Transparent Ways to Work Together',
      p1_t: '4-Week Product & System Overhaul Sprint',
      p1_d: 'Built for growing teams refactoring a flagship workbench, companion mobile app, or commercial showcase end-to-end.',
      p2_t: 'Embedded Systems Advisor (Monthly)',
      p2_d: 'Weekly PR reviews, component library stewardship, and token governance across squads. Pause anytime.',
      p_cta: 'Reserve Engagement Slot',
      faq_title: 'Three Common Pre-Kickoff Questions',
      f1_q: 'Do we have to rebuild from scratch or refactor in place?',
      f1_a: 'In-place refactoring works cleanly. We audit primary buyer/user tasks first, unify tokens safely, and upgrade legacy modules progressively.',
      f2_q: 'Which frontend stacks are supported out of the box?',
      f2_a: 'React + TypeScript + Tailwind CSS natively, as well as Vue 3 + Vite CSS-variable component deliveries.',
      f3_q: 'How do dense CJK tables avoid feeling suffocated?',
      f3_a: 'Remove nested card boxes and loud badges; guide scanning via crisp typographic contrast, restrained line measure, and hairline grouping dividers.',
      end_t: 'Ready to raise your product UX bar?',
      end_d: 'Share a messy flow screenshot or repo URL for a focused 30-minute teardown.',
      end_cta: 'Request System Audit →',
      dk_work: 'Cases',
      dk_cap: 'Pillars',
      dk_about: 'Bio',
      dk_cta: 'Book',
      im_title: 'Book a 30-Min System Teardown',
      im_track: 'Engagement Track',
      im_team: 'Your Name & Product',
      im_url: 'Bottleneck screen or flow to review',
      im_submit: 'Submit Discovery Request'
    }
  };

  const CASES = {
    cloudview: {
      title: 'CASE 01 · 云枢 AI 智能分析桌面工作台',
      img: '/src/assets/images/yanzhi_cockpit_ui_1797427339813.jpg',
      desc: '为多模态工业视觉检测平台重新搭建 3 层表面对比度与 W3C Design Token 系统，将原本嵌套 4 层阴影卡片的繁琐表格收口为发丝线分隔工作流，前端核心页面体积减少 34%。',
      metrics: '交付清单：72 项语义 Token · 46 个 React 19 组件 · 双端 WCAG AA 通过'
    },
    mobilesys: {
      title: 'CASE 02 · 跨端硬件伴随与移动遥测设计规范',
      img: '/src/assets/images/yanzhi_mobile_system_1797427359723.jpg',
      desc: '统一智能手机、桌面端及 390px 现场手持巡检端控件尺寸与触控热区标准，解决深色背景下数字仪表与滑块对比度不足的老问题。',
      metrics: '交付清单：跨端响应式栅格 · 手势反馈状态机 · iOS/Web 同源 Token'
    },
    avionics: {
      title: 'CASE 03 · 高密度航电调度与数字孪生态势看板',
      img: '/src/assets/images/jiwei_evtol_console_1797079123078.jpg',
      desc: '面向暗光控制台环境定制零眩光态势界面，建立告警等级色彩互斥规则与 120ms 状态切换阈值，保障值班员长时监控零误判。',
      metrics: '交付清单：暗光零反射色阶 · 告警分级组件规范 · Figma Variables 直连'
    }
  };

  const QUOTES = [
    {
      text: '“言执帮我们删掉了看板里 40% 的多余装饰框线，仅通过重组字体字阶和对比关系，客户演示转化周期缩短了整整两周。”',
      author: '周谨 · 云枢智能联合创始人 & CTO',
      org: 'AI 工业视觉工作台 · 2025 交付项目'
    },
    {
      text: '“最惊喜的是他交出来的不是一堆静态设计图，而是能直接跑过我们 CI Lint 和可访问性检查的 React + Tailwind 组件 PR。”',
      author: '林澈 · 智行伴随客户端研发总监',
      org: '跨端硬件控制 App · 2025 年度合作'
    },
    {
      text: '“过去前端和设计扯皮两个月的暗黑模式色号差异，在导入言执搭好的 W3C Token 仓库后两天内彻底归零。”',
      author: '沈岚 · 某工业孪生平台产品 VP',
      org: '高密度监控中控 · 季度系统顾问'
    }
  ];

  let lang = 'zh';
  const langBtn = document.getElementById('langToggle');
  const setLang = (next) => {
    lang = next;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && dict[k]) el.textContent = dict[k];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
  };
  langBtn?.addEventListener('click', () => setLang(lang === 'zh' ? 'en' : 'zh'));

  // Process Interactive Deck Sync
  const stepTabs = document.querySelectorAll('.step-tab-btn');
  const deckCards = document.querySelectorAll('.deck-card');
  const activateStep = (idx) => {
    stepTabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    deckCards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
  };
  stepTabs.forEach((btn) => {
    btn.addEventListener('click', () => activateStep(Number(btn.getAttribute('data-step'))));
  });
  deckCards.forEach((card) => {
    card.addEventListener('click', () => activateStep(Number(card.getAttribute('data-step'))));
  });

  // Segmented Quote Switcher
  const qText = document.getElementById('quoteText');
  const qAuthor = document.getElementById('quoteAuthor');
  const qOrg = document.getElementById('quoteOrg');
  const segBtns = document.querySelectorAll('.seg-btn');
  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-q'));
      const item = QUOTES[idx];
      if (!item) return;
      segBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      if (qText) qText.textContent = item.text;
      if (qAuthor) qAuthor.textContent = item.author;
      if (qOrg) qOrg.textContent = item.org;
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item?.classList.toggle('is-open');
    });
  });

  // Case Modal
  const caseModal = document.getElementById('caseModal');
  document.querySelectorAll('.case-window').forEach((win) => {
    win.addEventListener('click', () => {
      const data = CASES[win.getAttribute('data-case')];
      if (!data || !caseModal) return;
      document.getElementById('cmTitle').textContent = data.title;
      document.getElementById('cmImg').src = data.img;
      document.getElementById('cmDesc').textContent = data.desc;
      document.getElementById('cmMetrics').textContent = data.metrics;
      caseModal.classList.add('is-open');
    });
  });
  document.getElementById('closeCaseModal')?.addEventListener('click', () => caseModal?.classList.remove('is-open'));
  caseModal?.addEventListener('click', (e) => { if (e.target === caseModal) caseModal.classList.remove('is-open'); });

  // Booking Modal
  const inqModal = document.getElementById('inqModal');
  const imSelect = document.getElementById('imSelect');
  const imMsg = document.getElementById('imMsg');
  const openInq = (preset) => {
    if (preset && imSelect) imSelect.value = preset;
    imMsg?.classList.remove('is-visible');
    inqModal?.classList.add('is-open');
  };
  document.getElementById('topContactBtn')?.addEventListener('click', () => openInq());
  document.getElementById('heroCompareBtn')?.addEventListener('click', () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('closingInqBtn')?.addEventListener('click', () => openInq());
  document.getElementById('dockInqBtn')?.addEventListener('click', () => openInq());
  document.querySelectorAll('[data-open-inq]').forEach((b) => {
    b.addEventListener('click', () => openInq(b.getAttribute('data-open-inq')));
  });
  document.getElementById('closeInqModal')?.addEventListener('click', () => inqModal?.classList.remove('is-open'));
  inqModal?.addEventListener('click', (e) => { if (e.target === inqModal) inqModal.classList.remove('is-open'); });

  document.getElementById('inqForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const team = document.getElementById('imName')?.value?.trim() || '团队';
    const track = imSelect?.value || '';
    if (imMsg) {
      imMsg.textContent = `已收到 ${team} 的诊断申请（${track}）。我将在 24 小时内发送日历链接并先行审阅你们指定的页面线索。`;
      imMsg.classList.add('is-visible');
    }
  });
})();
