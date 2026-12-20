(() => {
  'use strict';

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
  document.querySelectorAll('[data-toast-msg]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      showToast(el.getAttribute('data-toast-msg'));
    });
  });

  /* ---------- Morphing Sticky Header ---------- */
  const header = document.getElementById('ktHeader');
  const syncHeader = () => header?.classList.toggle('scrolled', window.scrollY > 120);
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* Mobile menu */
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

  /* ---------- Bilingual Toggle ---------- */
  const I18N = {
    zh: {
      nav_features: '核心画板', nav_details: '工艺细节', nav_platforms: '多端接入', nav_faq: '常见问题',
      cta_start: '开始建板', h1_pre: '为', h1_mid: '打造', h1_post: '协同打样画板',
      hero_sub: '把结构图纸、表面工艺变量、打样实拍与工厂批注收敛在同一块白板上，告别反复导图与邮件错版。',
      watch_b: '观看', watch_s: '3 分钟产线协同实录', follow_txt: '正在标注倒角公差 · 跟随中',
      eco_prefix: '原生兼容',
      c1_h: 'CMF 材质系统', c1_h2: '，全链路同步。表面色值、喷砂颗粒与倒角参数全部变量化。',
      c1_p: '切换一套工艺方案，整张结构包装与说明书样板即刻跟随刷新，确保工厂与视觉团队零误差对齐。',
      c2_h: '多角色同版协作', c2_h2: '。你把控审美方向，成员与供应商同步推演。',
      c2_p: '无需来回打包传输，点击右侧分类标签筛选实拍样件，彩色实时游标精准标出每位成员正在校审的器物细节。',
      c3_h: '语音走查批注', c3_h2: '。像打视频电话一样边指边讲工艺意见。',
      c3_p: '每句话自动绑定当时的画面坐标与视角。点击右侧播放按钮，感受带字幕同步回放的轻量评审流。',
      c4_h: '打样链路流图', c4_h2: '。从草图到封样，12 道工序一眼看清进度。',
      c4_p: '在点阵画板上直接点击任意工序卡片，下方即刻展开责任方与验收标准，消除跨工厂协作盲区。',
      c5_h: '跨软件无损接入', c5_h2: '。同一块板，直连所有主流 CAD 与设计工具。',
      c5_p: '无需繁琐转换或丢失图层命名。点击右侧拨盘切换工具格式，实时查看对应数据保留项。',
      orb_pre: '直连', det_eye: '工艺细节', det_h1: '细节早已就位。',
      det_h2: '从实时材质光影渲染到内嵌网页核对与多格式文档预览，无需反复切回其他软件。',
      dc1_t: '实时玻璃与微颗粒材质着色器', dc1_p: '移动鼠标即可实时牵引光斑与表面颗粒，直接在画板内模拟阳极氧化与磨砂玻璃质感。',
      dc2_t: '画板内嵌实时网页与打样报告', dc2_p: '直接打开线上供应商目录或质检页面，将任一区块拖拽拆解为可批注图层。',
      dc3_t: '三维模型、图纸与 BOM 统一收件箱', dc3_p: '粘贴链接即可在白板上直接预览模型、刀模与物料清单，保持上下文永不断裂。',
      plat_h: '兼容你现有的全部环境。Mac、Windows、Chrome 与 Figma。',
      plat_p: '保持原生客户端高速渲染，一键抓取网页参考并双向同步 Figma 图层与刀模结构。',
      cl_pre: '给你的', cl_post: '一块真正趁手的打样画板。',
      cl_p: '免费开始创建首个项目，三秒连接工程图纸与外部协作者。',
      faq_head: '关于 PLOTLINE 绘排的常见问题'
    },
    en: {
      nav_features: 'Canvas', nav_details: 'Details', nav_platforms: 'Platforms', nav_faq: 'FAQ',
      cta_start: 'Start board', h1_pre: 'The board for ', h1_mid: ' & teams', h1_post: 'shipping real hardware',
      hero_sub: 'CAD specs, CMF variables, studio proofs, and factory annotations live on one collaborative drafting canvas.',
      watch_b: 'Watch', watch_s: '3-min factory walkthrough', follow_txt: 'checking chamfer tolerance · Following',
      eco_prefix: 'Works with',
      c1_h: 'CMF systems', c1_h2: ', in full. Finishes, textures, and corner radii bound as variables.',
      c1_p: 'Switch a finish mode and every packaging proof and callout card updates instantly across the board.',
      c2_h: 'Collaboration', c2_h2: ' in one file. You steer the craft while suppliers review live.',
      c2_p: 'Filter physical specimen plates while live teammate cursors highlight exact surfaces under inspection.',
      c3_h: 'Walkthroughs', c3_h2: '. Brief a supplier the way you talk through a factory call.',
      c3_p: 'Every spoken note pins directly to what you point at, with synced subtitles and frame context.',
      c4_h: 'Production flow', c4_h2: '. Twelve tooling checkpoints mapped straight on your grid.',
      c4_p: 'Select any stage card to inspect ownership, sign-off criteria, and tolerance notes inline.',
      c5_h: 'Any CAD stack', c5_h2: '. Round-trip geometry without losing layer names.',
      c5_p: 'Spin the drafting dial to connect native Rhino, Blender, KeyShot, SolidWorks, or Figma files.',
      orb_pre: 'Connect', det_eye: 'Details', det_h1: 'The details, already there.',
      det_h2: 'Live surface shaders, embedded supplier pages, and universal CAD previews right inside your board.',
      dc1_t: 'Live anodized grain & glass shader', dc1_p: 'Sweep your cursor to inspect real-time light falloff and subtle film grain directly on any fill.',
      dc2_t: 'Live browser frames on canvas', dc2_p: 'Open supplier spec sheets or QC dashboards right beside physical proof photos.',
      dc3_t: 'STEP, GLB, PDF & BOM inbox', dc3_p: 'Drop links to preview geometry, dielines, and bills of materials inline.',
      plat_h: 'Works with what you have. Mac, Windows, Chrome, and Figma.',
      plat_p: 'Native Metal acceleration, one-click web capture, and lossless Figma round-trips.',
      cl_pre: 'Give your ', cl_post: 'a real prototyping board.',
      cl_p: 'Free to start. Bring CAD files and factory reviewers onto one live sheet.',
      faq_head: 'Questions about PLOTLINE'
    }
  };
  let lang = 'zh';
  document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[lang][k]) el.textContent = I18N[lang][k];
    });
  });

  /* ---------- S1: Cycling Inline Collaborator Caret ---------- */
  const CARETS = [
    { word: 'CMF 工程', chip: '林工', color: '#10b981' },
    { word: '结构打样', chip: '陈策', color: '#ea580c' },
    { word: '印刷校色', chip: '苏打样', color: '#0284c7' },
    { word: '策展陈列', chip: '王校色', color: '#7c3aed' }
  ];
  let cIdx = 0;
  const caretSlot = document.getElementById('caretSlot');
  const caretWord = document.getElementById('caretWord');
  const caretChip = document.getElementById('caretChip');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduced) {
    setInterval(() => {
      cIdx = (cIdx + 1) % CARETS.length;
      const next = CARETS[cIdx];
      caretWord?.classList.add('swap');
      setTimeout(() => {
        if (caretWord) caretWord.textContent = next.word;
        if (caretChip) {
          caretChip.textContent = next.chip;
          caretChip.style.background = next.color;
        }
        if (caretSlot) {
          caretSlot.style.borderColor = next.color;
          caretSlot.style.background = `${next.color}1a`;
        }
        caretWord?.classList.remove('swap');
      }, 140);
    }, 2800);
  }

  /* ---------- S1: App Window Project Tabs ---------- */
  const TABS = [
    {
      title: 'K-6 · 阳极氧化黑打样', task: '对照 180 目喷砂样板复核顶部倒角反光与旋钮阻尼圈公差。',
      log: '✓ 已同步 STEP V2.4 · 标尺 1:1', state: '实时校对表面色差 ΔE 0.6…', code: 'REV · B4',
      label: 'K-6 — 顶部视图', img: '/src/assets/images/keygrid_console_hero_1797614020012.jpg',
      abTitle: '阳极氧化哑黑 · CNC 6063', abSpec: '180# 喷砂 · 0.3mm 倒角', who: '林工'
    },
    {
      title: 'M-2 · 黄铜测绘罗盘', task: '核查表盘蚀刻深度 0.15mm 与天然拉丝氧化均匀度。',
      log: '✓ 已挂载 DXF 表盘刀模', state: '正在核验指针夜光涂层…', code: 'REV · C1',
      label: 'M-2 — 工艺俯拍', img: '/src/assets/images/mudline_compass_brass_1797614023082.jpg',
      abTitle: '车削实心黄铜 · H62', abSpec: '自然拉丝 · 防雾蓝宝石', who: '陈策'
    },
    {
      title: 'C-01 · 素胚棱纹陶瓶', task: '比对 1260℃ 还原烧后的收缩率（11.2%）与釉面哑光颗粒。',
      log: '✓ 釉料配方已锁定 #W04', state: '正在标记瓶口壁厚公差…', code: 'REV · A9',
      label: 'C-01 — 棚拍检视', img: '/src/assets/images/chenmo_ceramic_forms_1797174492141.jpg',
      abTitle: '高白泥粗砂陶 · 手工修坯', abSpec: '收缩率 11.2% · 哑白釉', who: '苏打样'
    }
  ];

  document.querySelectorAll('#winTabs .win-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#winTabs .win-tab').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const d = TABS[Number(btn.getAttribute('data-tab'))];
      if (!d) return;
      document.getElementById('sbTitle').textContent = d.title;
      document.getElementById('sbTask').textContent = d.task;
      document.getElementById('sbLog').textContent = d.log;
      document.getElementById('sbState').textContent = d.state;
      document.getElementById('sbCode').textContent = d.code;
      document.getElementById('abLabel').textContent = d.label;
      document.getElementById('abImg').src = d.img;
      document.getElementById('abTitle').textContent = d.abTitle;
      document.getElementById('abSpec').textContent = d.abSpec;
      document.getElementById('followName').textContent = d.who;
    });
  });

  document.getElementById('watchChip')?.addEventListener('click', () => {
    showToast(lang === 'zh' ? '演示模式：产线协同回放视频已就绪' : 'Demo: Walkthrough video ready');
  });

  /* ---------- S3 Ch1: Live CMF Token Switcher ---------- */
  const MODES = {
    plum: { bg: '#3B0A2A', accent: '#F9C4EE', hl: '#F4E35A', b2: 'Pantone 7645C 批复' },
    slate: { bg: '#111827', accent: '#93C5FD', hl: '#C6F135', b2: 'RAL 9005 哑黑批复' },
    moss: { bg: '#143326', accent: '#A7F3D0', hl: '#FDE68A', b2: 'Pantone 5535C 批复' }
  };
  const sheet = document.getElementById('specSheet');
  document.querySelectorAll('#swatchBtns .tp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#swatchBtns .tp-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const m = MODES[btn.getAttribute('data-mode')];
      if (!m || !sheet) return;
      sheet.style.setProperty('--spec-bg', m.bg);
      sheet.style.setProperty('--spec-accent', m.accent);
      sheet.style.setProperty('--spec-hl', m.hl);
      document.getElementById('tkPrimary').textContent = m.bg;
      document.getElementById('tkAccent').textContent = m.accent;
      document.getElementById('tkHl').textContent = m.hl;
      document.getElementById('specBadge2').textContent = m.b2;
    });
  });
  document.querySelectorAll('#radiusBtns .tp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#radiusBtns .tp-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const r = btn.getAttribute('data-r');
      sheet?.style.setProperty('--spec-radius', r);
      document.getElementById('tkRad').textContent = r;
    });
  });

  /* ---------- S3 Ch2: Collab Filter Chips ---------- */
  document.querySelectorAll('#collabFilters .cf-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#collabFilters .cf-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-cat');
      document.querySelectorAll('#objGrid .obj-card').forEach((card) => {
        card.classList.toggle('hidden', cat !== 'all' && card.getAttribute('data-cat') !== cat);
      });
    });
  });

  /* ---------- S3 Ch3: Interactive Voice Walkthrough ---------- */
  const QUOTES = [
    { t: '0:02 / 0:18', q: '“这组暖橙渐变外盒在冷光下很醒目，标题字数收敛到四个字更干净。”' },
    { t: '0:08 / 0:18', q: '“右侧透光板边缘建议再加 0.2mm 倒角，丝印银字对比度会更稳。”' },
    { t: '0:15 / 0:18', q: '“两版特种纸克重已同步 BOM 表，下午发给东莞打样厂开模。”' }
  ];
  let wPlaying = false, wTimer = null, wStep = 0;
  const walkPlay = document.getElementById('walkPlay');
  walkPlay?.addEventListener('click', () => {
    wPlaying = !wPlaying;
    walkPlay.textContent = wPlaying ? '❚❚' : '▶';
    if (wPlaying) {
      wTimer = setInterval(() => {
        wStep = (wStep + 1) % QUOTES.length;
        document.getElementById('walkQuote').textContent = QUOTES[wStep].q;
        document.getElementById('walkTime').textContent = QUOTES[wStep].t;
      }, 2600);
    } else {
      clearInterval(wTimer);
    }
  });

  /* ---------- S3 Ch4: 12-Node Flow Matrix ---------- */
  const STAGES = [
    ['01', '结构草图', 100, '确认外壳分模线位置与按键行程预留空间', '结构组 · 林工'],
    ['02', '曲面建模', 100, '完成 A 级连续曲面并导出 STEP V2', '工业组 · 陈策'],
    ['03', 'SLA 手板', 100, '验证握持手感与旋钮同心度', '手板厂 · 深圳'],
    ['04', 'CMF 初选', 100, '锁定哑黑阳极与粗砂釉面方向', '材质组 · 苏打样'],
    ['05', '开模评估', 100, '核查拔模角 ≥ 1.5° 与缩水风险', '模具厂 · 东莞'],
    ['06', '刀模展开', 100, '导出内衬纸浆模塑 DXF 刀线', '包装组 · 周研'],
    ['07', '丝印校色', 100, 'Pantone 专色与 ΔE 实测签核', '印刷厂 · 佛山'],
    ['08', 'T1 试模', 100, '首轮注塑件尺寸全检报告归档', '品控组 · 王校色'],
    ['09', '跌落测试', 100, '六面八角 1.2m 跌落通过', '测试室 · B区'],
    ['10', '包装封样', 78, '等待外箱抗压贴纸定稿确认', '包装组 · 周研'],
    ['11', '小批试产', 46, '首批 200 台装配良率追踪中', '产线 · 2号'],
    ['12', '大货放行', 15, '签署最终金样与出货检规', '项目负责人']
  ];
  const flowGrid = document.getElementById('flowGrid');
  STAGES.forEach((s, idx) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'flow-node' + (idx === 0 ? ' active' : '');
    el.innerHTML = `<span class="num">${s[0]}</span><strong>${s[1]}</strong><div class="flow-bar"><i style="width:${s[2]}%;background:${s[2] === 100 ? '#10b981' : '#f59e0b'};"></i></div>`;
    el.addEventListener('click', () => {
      document.querySelectorAll('.flow-node').forEach((n) => n.classList.remove('active'));
      el.classList.add('active');
      document.getElementById('fdTitle').textContent = `${s[0]} · ${s[1]}`;
      document.getElementById('fdDesc').textContent = s[3];
      document.getElementById('fdOwner').textContent = `负责：${s[4]}`;
    });
    flowGrid?.appendChild(el);
  });

  /* ---------- S3 Ch5: Orbit Wheel ---------- */
  document.querySelectorAll('#orbitList .orbit-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('#orbitList .orbit-opt').forEach((x) => x.classList.remove('active'));
      opt.classList.add('active');
      const badge = document.getElementById('orbitBadge');
      if (badge) badge.textContent = opt.getAttribute('data-code');
    });
  });

  /* ---------- S4: Details Track Scroll & Live Emerald Grain Shader ---------- */
  const track = document.getElementById('detailsTrack');
  document.getElementById('detPrev')?.addEventListener('click', () => track?.scrollBy({ left: -380, behavior: 'smooth' }));
  document.getElementById('detNext')?.addEventListener('click', () => track?.scrollBy({ left: 380, behavior: 'smooth' }));

  const canvas = document.getElementById('emeraldShader');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const grain = document.createElement('canvas');
    grain.width = 128; grain.height = 128;
    const gctx = grain.getContext('2d');
    const imgData = gctx.createImageData(128, 128);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = Math.random() * 255;
      imgData.data[i] = v; imgData.data[i + 1] = v; imgData.data[i + 2] = v; imgData.data[i + 3] = 18;
    }
    gctx.putImageData(imgData, 0, 0);
    const pattern = ctx.createPattern(grain, 'repeat');

    let mx = 0.62, my = 0.28, tx = 0.62, ty = 0.28, t = 0;
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
    });

    const drawShader = () => {
      t += 0.012;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = '#062018';
      ctx.fillRect(0, 0, w, h);

      const gx = (mx + Math.sin(t) * 0.04) * w;
      const gy = (my + Math.cos(t * 0.8) * 0.04) * h;
      const grad = ctx.createRadialGradient(gx, gy, 18, gx, gy, w * 0.72);
      grad.addColorStop(0, 'rgba(182, 238, 206, 0.56)');
      grad.addColorStop(0.35, 'rgba(38, 118, 86, 0.36)');
      grad.addColorStop(1, 'rgba(4, 22, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const grad2 = ctx.createRadialGradient(w * 0.25, h * 0.78, 10, w * 0.25, h * 0.78, w * 0.55);
      grad2.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
      grad2.addColorStop(1, 'rgba(4, 22, 16, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, w, h);

      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, w, h);
      }
      if (!reduced) requestAnimationFrame(drawShader);
    };
    drawShader();
  }

  /* ---------- S6: Cycling Selection Token ---------- */
  const SELS = [
    { tag: 'CMF', glyph: '◆', color: '#ea580c' },
    { tag: 'CAD', glyph: '⬡', color: '#2563eb' },
    { tag: 'BOM', glyph: '≡', color: '#10b981' }
  ];
  let sIdx = 0;
  if (!reduced) {
    setInterval(() => {
      sIdx = (sIdx + 1) % SELS.length;
      const s = SELS[sIdx];
      const tag = document.getElementById('selTag');
      const g = document.getElementById('selGlyph');
      if (tag) tag.textContent = s.tag;
      if (g) { g.textContent = s.glyph; g.style.color = s.color; }
    }, 2400);
  }

  /* ---------- S7: FAQ & Live Theme Switcher ---------- */
  const faqToggle = document.getElementById('faqToggle');
  const faqPanel = document.getElementById('faqPanel');
  faqToggle?.addEventListener('click', () => {
    const open = faqPanel.classList.toggle('open');
    faqToggle.setAttribute('aria-expanded', String(open));
    document.getElementById('faqIcon').textContent = open ? '－' : '＋';
  });

  document.querySelectorAll('#themeSwitcher .theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#themeSwitcher .theme-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-t');
      if (mode === 'system') {
        const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      } else {
        document.documentElement.setAttribute('data-theme', mode);
      }
    });
  });
})();
