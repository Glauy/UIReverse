(() => {
  'use strict';

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      showToast(el.getAttribute('data-toast'));
    });
  });

  /* ---------- Morphing Sticky Header ---------- */
  const header = document.getElementById('ktHeader');
  const syncHeader = () => header?.classList.toggle('scrolled', window.scrollY > 100);
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Bilingual Toggle (ZH Default / EN) ---------- */
  const I18N = {
    zh: {
      nav_product: '产品', nav_resources: '资源', nav_docs: '文档', nav_blog: '博客', nav_pricing: '定价',
      login: '登录', cta_start: '开始设计',
      h1_pre: '为', h1_mid: '与', h1_post: '人类打造的协同画板',
      hero_sub: 'Kite 是面向 AI 智能体与设计团队的共享画板：Claude、ChatGPT 或 Cursor 与你同屏协作，在同一份文件里直接绘稿。',
      watch_b: '观看', watch_s: '发布演示视频',
      ap_input: '补充说明当前任务…', follow_txt: '正在绘制 Phone — Home · 跟随中',
      eco_prefix: '原生协作',
      c1_m: '完整设计系统', c1_h: '。变量、组件与规范库，由你的团队与 AI 智能体实时共享。',
      c1_p: '色彩、字号、圆角与间距全部绑定为变量模式。切换任意主题色或圆角档位，整张页面即时跟随更新。',
      ds_btn: '切换下一变量方案', detour_h: '每一次取消，都有挽回的路径。',
      c2_m: '多人协同', c2_h: '。同一份文件里，你掌舵审美，团队与智能体并肩推进。',
      c2_p: '无需等待交接，也不必重画别人已经完成的部分。点击下方标签实时筛选器物卡片，四个彩色游标同步标注正在修改的位置。',
      c3_m: '语音走查', c3_h: '。像给同事打电话一样，直接向 AI 智能体讲清需求。',
      c3_p: '一边浏览画板一边指向细节口述意见。你的每句话都会绑定当时所指的画面坐标，点击播放体验实时字幕回放。',
      c4_m: '一键可交互原型', c4_h: '。直接从你的静态画稿生成真实可点击应用。',
      c4_p: '框选画板上的全部页面，点击“Create prototype”，智能体立即在旁边构建出完整的页面跳转流。现在就能点开试玩。',
      c5_m: '任意 AI 模型', c5_h: '。全部汇聚在同一份文件里。',
      c5_p: '通过 Cursor、Codex 或 Claude Code 一键接入 Claude、ChatGPT、Gemini 与 Grok。无需复制密钥，直接复用你已订阅的套餐。',
      orb_pre: 'Design with',
      det_title: '细节早已就位。<span>从画板内嵌实时网页、光影着色器到全尺寸响应式断点，不必再切回其他软件。</span>',
      dc1_t: 'Shaders, in the file. Drawn live by Kite.',
      dc1_p: '实时光影背景、胶片微颗粒与棱纹玻璃滤镜，直接作为任意图层的可编辑填充。',
      dc2_t: 'Browse any website. Right on your board.',
      dc2_p: '在 Mac 客户端按下 B 即可把任意真实网页放在画板上，拖拽区块直接转化为图层。',
      dc3_t: 'YouTube, Loom, Figma, Notion. One Inbox.',
      dc3_p: '粘贴链接或拖入文件，视频、演示、设计稿与文档直接嵌在画布上播放与批注。',
      dc4_t: 'Desktop, tablet, and phone in sync.',
      dc4_p: '同一套响应式变量同步驱动多端画框，调整一次主稿即可实时验收全部尺寸断点。',
      plat_h: '兼容你现有的全部工具链。<br />Mac、Windows、Chrome 与 Figma。',
      plat_p: '原生客户端极速渲染，Chrome 插件一键把网页抓进画板化为可编辑图层，与 Figma 双向无损互通。',
      cl_pre: 'Give your', cl_post: 'a real design tool.',
      cl_p: '免费开始。一键接入你的 AI 智能体，在同一份文件里并肩绘制与交付。',
      faq_q: 'Questions about Kite'
    },
    en: {
      nav_product: 'Product', nav_resources: 'Resources', nav_docs: 'Docs', nav_blog: 'Blog', nav_pricing: 'Pricing',
      login: 'Log in', cta_start: 'Start designing',
      h1_pre: 'The canvas for', h1_mid: 'and', h1_post: 'human teams',
      hero_sub: 'Kite is a design tool your AI agents and your team share: Claude, ChatGPT or Cursor design beside you, on one board.',
      watch_b: 'Watch', watch_s: 'the launch video',
      ap_input: 'Add to what it’s doing…', follow_txt: 'is designing Phone — Home · Following',
      eco_prefix: 'Works with',
      c1_m: 'Design systems', c1_h: ', in full. Tokens, components and libraries, shared by your team and your agents.',
      c1_p: 'Colours, type, corners and spacing as variables, with modes. Switch a mode and the whole page follows.',
      ds_btn: 'Cycle token mode', detour_h: 'Every cancel has a way back.',
      c2_m: 'Collaboration', c2_h: ' with your team and your agents in one file. You keep the taste, they take the legwork.',
      c2_p: 'Nothing waits for a handoff, and nobody redraws what someone else already made. Filter live while four cursors review.',
      c3_m: 'Walkthroughs', c3_h: '. Brief your agent the way you brief a teammate.',
      c3_p: 'Talk through the file and point as you go. Your agent gets every sentence with what you were pointing at.',
      c4_m: 'Working prototypes', c4_h: ', in one click. Real apps, built straight from your screens.',
      c4_p: 'Select your screens on the board and click Create prototype. Your agent builds a working version right beside your designs.',
      c5_m: 'Use any AI model', c5_h: '. Together, in one file.',
      c5_p: 'Claude, ChatGPT, Gemini or Grok, through Cursor, Codex or Claude Code. Zero keys to copy.',
      orb_pre: 'Design with',
      det_title: 'The details, already there. <span>Everything else a design tool needs, from live web frames to shaders and breakpoints.</span>',
      dc1_t: 'Shaders, in the file. Drawn live by Kite.',
      dc1_p: 'Moving backdrops and filters with a grain and a glass of their own, as a fill on any layer.',
      dc2_t: 'Browse any website. Right on your board.',
      dc2_p: 'Press B in Kite for Mac and a live site opens on the board. Drag a part out as layers.',
      dc3_t: 'YouTube, Loom, Figma, Notion. One Inbox.',
      dc3_p: 'Paste a link or pick from Insert, and videos, prototypes and docs play right on your canvas.',
      dc4_t: 'Desktop, tablet, and phone in sync.',
      dc4_p: 'Responsive variables keep every breakpoint aligned whenever the master frame moves.',
      plat_h: 'Works with what you have.<br />Mac, Windows, Chrome and Figma.',
      plat_p: 'Keep Kite in its own app, copy any web page from Chrome as layers, and round-trip frames with Figma.',
      cl_pre: 'Give your', cl_post: 'a real design tool.',
      cl_p: 'Free to start. Your agent connects in a click and draws beside you, in the same file.',
      faq_q: 'Questions about Kite'
    }
  };
  let lang = 'zh';
  document.getElementById('langBtn')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[lang][k]) {
        if (k === 'det_title' || k === 'plat_h') el.innerHTML = I18N[lang][k];
        else el.textContent = I18N[lang][k];
      }
    });
  });

  /* ---------- S1: Cycling Blue Selection Highlight ---------- */
  const AGENTS = [
    { word: 'ChatGPT', badge: 'Cursor', color: '#3b76f6', bg: 'rgba(59,118,246,0.18)' },
    { word: 'Claude', badge: 'Claude Code', color: '#dc6b43', bg: 'rgba(220,107,67,0.16)' },
    { word: 'Cursor', badge: 'Codex', color: '#10a37f', bg: 'rgba(16,163,127,0.16)' },
    { word: 'Gemini', badge: 'Copilot', color: '#6366f1', bg: 'rgba(99,102,241,0.18)' }
  ];
  let aIdx = 0;
  const agentSel = document.getElementById('agentSel');
  const agentWord = document.getElementById('agentWord');
  const agentBadge = document.getElementById('agentBadge');
  const agentBadgeText = document.getElementById('agentBadgeText');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    setInterval(() => {
      aIdx = (aIdx + 1) % AGENTS.length;
      const next = AGENTS[aIdx];
      agentWord?.classList.add('swap');
      setTimeout(() => {
        if (agentWord) agentWord.textContent = next.word;
        if (agentBadgeText) agentBadgeText.textContent = next.badge;
        if (agentBadge) agentBadge.style.background = next.color;
        if (agentSel) {
          agentSel.style.borderColor = next.color;
          agentSel.style.background = next.bg;
        }
        agentWord?.classList.remove('swap');
      }, 140);
    }, 2900);
  }

  /* ---------- S1: App Window Project Tabs ---------- */
  const PROJECTS = [
    {
      name: 'Caramel', task: '‹ Design Caramel’s home',
      prompt: '设计一套 Caramel 影院应用首页，同步完成桌面与手机双端。',
      step: '✓ 已读取 Kite 规范 · 绘制图层', count: '4 ›', model: '● Opus 5.5 ▾',
      logo: 'CARAMEL', title: 'Cobalt Steps', meta: '2026 · 4K Dolby · Ep. 04',
      mainImg: '/src/assets/images/yingjie_cobalt_still_1797549827854.jpg',
      sub1: '/src/assets/images/sauna_lakeside_hero_1796782047626.jpg', lbl1: 'Still Water',
      sub2: '/src/assets/images/yingmu_hero_wide_1797257417400.jpg', lbl2: 'Quiet Room',
      who: 'Claude'
    },
    {
      name: 'First Class Jerk', task: '‹ Build bottle store hero',
      prompt: '构建精酿饮品着陆页，搭配深琥珀摄影与高对比购买按钮。',
      step: '✓ 同步品牌色板与字体变量', count: '6 ›', model: '● GPT-5.2 ▾',
      logo: 'FIRST CLASS', title: 'Small-Batch Amber', meta: 'Limited · Autumn Run 09',
      mainImg: '/src/assets/images/wenyu_amber_bottles_1797420894557.jpg',
      sub1: '/src/assets/images/zhuoyi_hifi_dac_1797427339892.jpg', lbl1: 'Studio Sound',
      sub2: '/src/assets/images/liangwu_glass_carafe_1797262117266.jpg', lbl2: 'Clear Pour',
      who: 'ChatGPT'
    },
    {
      name: 'Kite launch kit', task: '‹ Assemble launch assets',
      prompt: '生成发布日社媒套图与桌面卡片，统一 24px 网格与圆角规范。',
      step: '✓ 已导出 12 张响应式画框', count: '12 ›', model: '● Gemini 2.5 ▾',
      logo: 'KITE KIT', title: 'Craft, Together.', meta: 'Launch Pack · 1440 / 390',
      mainImg: '/src/assets/images/zhuoyi_kettle_cmf_1797427340967.jpg',
      sub1: '/src/assets/images/chenmo_stone_object_1797174490259.jpg', lbl1: 'Carrier UI',
      sub2: '/src/assets/images/mudline_compass_brass_1797614023082.jpg', lbl2: 'Field Spec',
      who: 'Cursor'
    }
  ];
  document.querySelectorAll('.kw-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.kw-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = PROJECTS[Number(btn.dataset.tab)] || PROJECTS[0];
      document.getElementById('apProject').textContent = p.name;
      document.getElementById('apTask').textContent = p.task;
      document.getElementById('apPrompt').textContent = p.prompt;
      document.getElementById('apStep').innerHTML = `<span>${p.step}</span><span>${p.count}</span>`;
      document.getElementById('apModel').textContent = p.model;
      document.getElementById('heroAppLogo').textContent = p.logo;
      document.getElementById('heroFilmTitle').textContent = p.title;
      document.getElementById('heroFilmMeta').textContent = p.meta;
      document.getElementById('heroMainImg').src = p.mainImg;
      document.getElementById('heroSubImg1').src = p.sub1;
      document.getElementById('heroSubLbl1').textContent = p.lbl1;
      document.getElementById('heroSubImg2').src = p.sub2;
      document.getElementById('heroSubLbl2').textContent = p.lbl2;
      document.getElementById('followWho').textContent = p.who;
    });
  });

  document.getElementById('watchBtn')?.addEventListener('click', () => {
    showToast('正在加载 Kite 发布演示实录（02:18）…');
  });

  /* ---------- S3: Chapter 1 Live Design Systems Switcher ---------- */
  const DS_MODES = {
    plum: { primary: '#3B0A2A', accent: '#F9C4EE', high: '#F4E35A' },
    navy: { primary: '#0F224A', accent: '#BFDBFE', high: '#6EE7B7' },
    forest: { primary: '#133126', accent: '#CCFBF1', high: '#FDE047' }
  };
  const dsColorSel = document.getElementById('dsColorSel');
  const dsShapeSel = document.getElementById('dsShapeSel');
  function applyDs() {
    const mode = DS_MODES[dsColorSel?.value || 'plum'];
    const shape = dsShapeSel?.value === 'sharp' ? { btn: '5px', card: '6px' } : { btn: '999px', card: '20px' };
    document.documentElement.style.setProperty('--ds-primary', mode.primary);
    document.documentElement.style.setProperty('--ds-accent', mode.accent);
    document.documentElement.style.setProperty('--ds-highlight', mode.high);
    document.documentElement.style.setProperty('--ds-btn-radius', shape.btn);
    document.documentElement.style.setProperty('--ds-card-radius', shape.card);
    document.getElementById('swPrimary').style.background = mode.primary;
    document.getElementById('hxPrimary').textContent = mode.primary;
    document.getElementById('swAccent').style.background = mode.accent;
    document.getElementById('hxAccent').textContent = mode.accent;
    document.getElementById('swHigh').style.background = mode.high;
    document.getElementById('hxHigh').textContent = mode.high;
    document.getElementById('hxBtn').textContent = shape.btn;
    document.getElementById('hxCard').textContent = shape.card;
  }
  dsColorSel?.addEventListener('change', applyDs);
  dsShapeSel?.addEventListener('change', applyDs);
  document.getElementById('dsCycleBtn')?.addEventListener('click', () => {
    const order = ['plum', 'navy', 'forest'];
    const next = order[(order.indexOf(dsColorSel.value) + 1) % order.length];
    dsColorSel.value = next;
    dsShapeSel.value = next === 'navy' ? 'sharp' : 'round';
    applyDs();
  });

  /* ---------- S4: Chapter 2 Sequel · Shop Filter ---------- */
  document.querySelectorAll('#shopFilters .sf-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#shopFilters .sf-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.f;
      document.querySelectorAll('#shopGrid .s-card').forEach((card) => {
        const match = f === 'all' || (card.dataset.tag || '').includes(f);
        card.classList.toggle('dim', !match);
      });
    });
  });

  /* ---------- S5: Chapter 3 Walkthrough Player ---------- */
  const QUOTES = [
    { t: '0:00 / 0:17', q: '“Love the morning one. Six words is a lot, keep four.”', x: '44%', y: '54%' },
    { t: '0:06 / 0:17', q: '“Tighten the vertical rhythm between energise and focus.”', x: '52%', y: '68%' },
    { t: '0:12 / 0:17', q: '“Send both orange and blue themes straight to engineering.”', x: '36%', y: '38%' }
  ];
  let wIdx = 0, wTimer = null;
  const walkPlay = document.getElementById('walkPlay');
  const walkQuote = document.getElementById('walkQuote');
  const walkTime = document.getElementById('walkTimer');
  const walkCursor = document.getElementById('walkCursor');
  walkPlay?.addEventListener('click', () => {
    if (wTimer) {
      clearInterval(wTimer); wTimer = null; walkPlay.textContent = '▶';
      return;
    }
    walkPlay.textContent = '❚❚';
    const step = () => {
      wIdx = (wIdx + 1) % QUOTES.length;
      const item = QUOTES[wIdx];
      if (walkTime) walkTime.textContent = item.t;
      if (walkQuote) walkQuote.textContent = item.q;
      if (walkCursor) { walkCursor.style.left = item.x; walkCursor.style.top = item.y; }
    };
    step();
    wTimer = setInterval(step, 2600);
  });

  /* ---------- S6: Chapter 4 19-Frame Prototype Marquee + Modal ---------- */
  const FRAMES = [
    { n: '01 Splash', green: true }, { n: '02 Welcome' }, { n: '03 Language' },
    { n: '04 Motivation' }, { n: '05 Daily goal' }, { n: '06 Account' },
    { n: '07 Home path' }, { n: '08 Pick one' }, { n: '09 Translate' }, { n: '10 Correct' },
    { n: '11 Wrong', err: true }, { n: '12 Match pairs' }, { n: '13 Listening' },
    { n: '14 Speaking' }, { n: '15 Lesson win' }, { n: '17 Leaderboard' },
    { n: '18 Quests' }, { n: '19 Shop' }, { n: '20 Profile' }
  ];
  const protoGrid = document.getElementById('protoGrid');
  if (protoGrid) {
    protoGrid.innerHTML = FRAMES.map((f, i) => `
      <div class="pf ${i === 0 ? 'selected' : ''}" data-pfi="${i}">
        <span class="pf-lbl">${f.n}</span>
        <div class="pf-scr ${f.green ? 'green' : ''}">
          <span class="pf-bar" style="${f.green ? 'background:rgba(255,255,255,0.45);' : ''}"></span>
          <span class="pf-dot" style="${f.err ? 'background:#ef4444;' : (i % 4 === 2 ? 'background:#3b82f6;' : '')}"></span>
          <div class="pf-lines">
            <i class="${f.green ? '' : (f.err ? 'r' : (i % 3 === 0 ? 'g' : 'b'))}"></i>
            <i style="width:76%;"></i>
          </div>
        </div>
      </div>
    `).join('');
    protoGrid.querySelectorAll('.pf').forEach((node) => {
      node.addEventListener('click', () => {
        protoGrid.querySelectorAll('.pf').forEach((n) => n.classList.remove('selected'));
        node.classList.add('selected');
        openProto(Number(node.dataset.pfi) % PROTO_STEPS.length);
      });
    });
  }

  const PROTO_STEPS = [
    { lbl: 'Frame 01 / 04 · Splash', badge: 'R', color: '#58cc02', title: 'Ribbit Language', desc: '由 Kite 直接从 19 个静态画框一键生成的启动页原型。' },
    { lbl: 'Frame 02 / 04 · Daily goal', badge: '15m', color: '#3b82f6', title: 'Set your daily rhythm', desc: '点击即可模拟真实用户的每日学习时长选择状态与进度跳转。' },
    { lbl: 'Frame 03 / 04 · Translate', badge: 'Aa', color: '#f59e0b', title: 'Pick the right match', desc: '自动保留组件圆角、按钮状态色与字重层次，直接交付工程参考。' },
    { lbl: 'Frame 04 / 04 · Complete', badge: '✓', color: '#10b981', title: 'Lesson complete!', desc: '全部跳转路径已实时串联，可直接分享链接给团队测试点击流。' }
  ];
  let pmIdx = 0;
  const protoModal = document.getElementById('protoModal');
  function syncProto() {
    const s = PROTO_STEPS[pmIdx];
    document.getElementById('pmStepLabel').textContent = s.lbl;
    const b = document.getElementById('pmBadge');
    b.textContent = s.badge; b.style.background = s.color;
    document.getElementById('pmTitle').textContent = s.title;
    document.getElementById('pmDesc').textContent = s.desc;
  }
  function openProto(startIdx = 0) {
    pmIdx = startIdx;
    syncProto();
    protoModal?.classList.add('open');
    protoModal?.setAttribute('aria-hidden', 'false');
  }
  document.getElementById('openProtoBtn')?.addEventListener('click', () => openProto(0));
  document.getElementById('closeProtoBtn')?.addEventListener('click', () => {
    protoModal?.classList.remove('open');
    protoModal?.setAttribute('aria-hidden', 'true');
  });
  protoModal?.addEventListener('click', (e) => {
    if (e.target === protoModal) {
      protoModal.classList.remove('open');
      protoModal.setAttribute('aria-hidden', 'true');
    }
  });
  document.getElementById('pmPrev')?.addEventListener('click', () => { pmIdx = (pmIdx + PROTO_STEPS.length - 1) % PROTO_STEPS.length; syncProto(); });
  document.getElementById('pmNext')?.addEventListener('click', () => { pmIdx = (pmIdx + 1) % PROTO_STEPS.length; syncProto(); });

  /* ---------- S7: Chapter 5 Rotating Any-AI Compass Wheel ---------- */
  const MODELS = [
    { name: 'Gemini', color: '#6366f1', tint: '#e9edfd', path: '<path d="M12 2c1 5.5 4.5 9 10 10-5.5 1-9 4.5-10 10-1-5.5-4.5-9-10-10 5.5-1 9-4.5 10-10z"/>' },
    { name: 'Codex', color: '#0f766e', tint: '#e4f4f1', path: '<circle cx="12" cy="12" r="8"/><path d="M9 10l2 2-2 2M13 14h3"/>' },
    { name: 'Claude Code', color: '#dc6b43', tint: '#f9ece6', path: '<rect x="4" y="6" width="16" height="12" rx="3"/><circle cx="9.5" cy="11.5" r="1.3"/><circle cx="14.5" cy="11.5" r="1.3"/>' },
    { name: 'Claude', color: '#dc6b43', tint: '#f8ebe5', path: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>' },
    { name: 'ChatGPT', color: '#10a37f', tint: '#e6f5f0', path: '<circle cx="12" cy="12" r="7"/><path d="M12 5v14M5 12h14"/>' },
    { name: 'Cursor', color: '#3b76f6', tint: '#e7f0ff', path: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>' },
    { name: 'Grok', color: '#334155', tint: '#eceff3', path: '<path d="M5 19L19 5M6 6h12v12"/>' }
  ];
  let mIdx = 3;
  const orbitList = document.getElementById('orbitList');
  const orbitStage = document.getElementById('orbitStage');
  const orbitBadge = document.getElementById('orbitBadge');
  const orbitIcon = document.getElementById('orbitIcon');
  function renderModels() {
    if (!orbitList) return;
    orbitList.innerHTML = MODELS.map((m, i) => {
      const dist = Math.abs(i - mIdx);
      const cls = i === mIdx ? 'active' : (dist === 1 ? 'near' : '');
      return `<button type="button" class="orbit-opt ${cls}" data-mi="${i}">${m.name}</button>`;
    }).join('');
    const cur = MODELS[mIdx];
    if (orbitStage) orbitStage.style.setProperty('--orb-tint', cur.tint);
    if (orbitBadge) {
      orbitBadge.style.setProperty('--orb-color', cur.color);
      orbitBadge.style.borderColor = cur.color + '88';
    }
    if (orbitIcon) orbitIcon.innerHTML = cur.path;
    orbitList.querySelectorAll('.orbit-opt').forEach((b) => {
      b.addEventListener('click', () => { mIdx = Number(b.dataset.mi); renderModels(); });
    });
  }
  renderModels();

  /* ---------- S8: Details Horizontal Carousel Controls ---------- */
  const detTrack = document.getElementById('detTrack');
  document.getElementById('detPrev')?.addEventListener('click', () => detTrack?.scrollBy({ left: -390, behavior: 'smooth' }));
  document.getElementById('detNext')?.addEventListener('click', () => detTrack?.scrollBy({ left: 390, behavior: 'smooth' }));

  /* ---------- S8: Live 2D Emerald Glass & Film-Grain Shader Canvas ---------- */
  const canvas = document.getElementById('shaderCanvas');
  const sCard = document.getElementById('shaderCard');
  if (canvas && sCard) {
    const ctx = canvas.getContext('2d');
    let px = 0.62, py = 0.34, tx = 0.62, ty = 0.34, tick = 0;
    const sizeCanvas = () => {
      const r = sCard.getBoundingClientRect();
      canvas.width = Math.max(220, Math.round(r.width * 0.48));
      canvas.height = Math.max(220, Math.round(r.height * 0.48));
    };
    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);
    sCard.addEventListener('pointermove', (e) => {
      const r = sCard.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width);
      ty = (e.clientY - r.top) / Math.max(1, r.height);
    });
    const renderShader = () => {
      tick += 0.011;
      px += (tx - px) * 0.07;
      py += (ty - py) * 0.07;
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = '#041f18';
      ctx.fillRect(0, 0, w, h);

      const g = ctx.createRadialGradient(
        w * (px + Math.sin(tick) * 0.05),
        h * (py + Math.cos(tick * 0.7) * 0.05),
        w * 0.04,
        w * 0.56, h * 0.42, w * 0.92
      );
      g.addColorStop(0, '#c8d6cd');
      g.addColorStop(0.24, '#246c54');
      g.addColorStop(0.56, '#0a3327');
      g.addColorStop(1, '#041c15');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Subtle fluted glass lines
      ctx.fillStyle = 'rgba(255,255,255,0.032)';
      for (let x = 0; x < w; x += 12) ctx.fillRect(x, 0, 1.5, h);

      // Film grain
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 20) {
        const n = (Math.random() - 0.5) * 24;
        d[i] = Math.min(255, Math.max(0, d[i] + n));
        d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
        d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
      }
      ctx.putImageData(img, 0, 0);
      if (!reduced) requestAnimationFrame(renderShader);
    };
    renderShader();
  }

  /* ---------- S10: Closing Frame Cycling AI Mark ---------- */
  const CL_TOKENS = [
    { name: 'Claude', color: '#dc6b43', path: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>' },
    { name: 'ChatGPT', color: '#10a37f', path: '<circle cx="12" cy="12" r="7"/><path d="M12 5v14M5 12h14"/>' },
    { name: 'Cursor', color: '#3b76f6', path: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>' },
    { name: 'Gemini', color: '#6366f1', path: '<path d="M12 2c1 5.5 4.5 9 10 10-5.5 1-9 4.5-10 10-1-5.5-4.5-9-10-10 5.5-1 9-4.5 10-10z"/>' }
  ];
  let clIdx = 0;
  const clChip = document.getElementById('clChip');
  const clIcon = document.getElementById('clIcon');
  if (!reduced) {
    setInterval(() => {
      clIdx = (clIdx + 1) % CL_TOKENS.length;
      const cur = CL_TOKENS[clIdx];
      if (clChip) clChip.textContent = cur.name;
      if (clIcon) {
        clIcon.setAttribute('stroke', cur.color);
        clIcon.innerHTML = cur.path;
      }
    }, 2600);
  }

  /* ---------- S11: FAQ Accordion & Working Theme Switcher ---------- */
  const faqBtn = document.getElementById('faqBtn');
  const faqPanel = document.getElementById('faqPanel');
  const faqPlus = document.getElementById('faqPlus');
  faqBtn?.addEventListener('click', () => {
    const open = faqPanel.classList.toggle('open');
    faqBtn.setAttribute('aria-expanded', String(open));
    if (faqPlus) faqPlus.textContent = open ? '−' : '+';
  });

  const themeBtns = document.querySelectorAll('.th-btn');
  function applyTheme(mode) {
    themeBtns.forEach((b) => b.classList.toggle('active', b.dataset.theme === mode));
    if (mode === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      document.documentElement.setAttribute('data-theme', mode);
    }
    try { localStorage.setItem('kite-canvas-theme', mode); } catch {}
  }
  themeBtns.forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.theme)));
  try {
    const saved = localStorage.getItem('kite-canvas-theme');
    if (saved) applyTheme(saved);
  } catch {}
})();
