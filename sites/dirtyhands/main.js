const CASES = [
  {
    id: 'brera',
    name: 'Osteria Brera',
    city: 'Milan',
    type: { en: 'Restaurant · 42m² Wall', zh: '餐饮空间 · 42㎡ 主立面' },
    caption: {
      en: 'A single sweeping hand-carved slaked-lime ocean wave mural spanning behind open oak tables in central Milan.',
      zh: '横跨米兰中心开放式原木餐桌后侧的一整面手刮生石灰浮雕波浪墙，纯靠自然天窗光影勾勒明暗节奏。',
    },
    specs: 'SLAKED DOLOMITE LIME + CARRARA FLOUR · 18 DAYS ON SITE',
    slides: [
      '/src/assets/images/calce_dining_fresco_1796785750894.jpg',
      '/src/assets/images/calce_trowel_hands_1796785750525.jpg',
      '/src/assets/images/calce_pigment_slabs_1796785751857.jpg',
    ],
  },
  {
    id: 'giardini',
    name: 'Casa Giardini',
    city: 'Girona',
    type: { en: 'Courtyard Residence · Triptych', zh: '私宅庭院 · 三联石膏板' },
    caption: {
      en: 'Three modular lime-and-horsehair acoustic panels anchored into limewashed stone corridors.',
      zh: '三块掺入麻丝与碎云母的生石灰吸音壁面板块，嵌入加泰罗尼亚石质回廊墙心。',
    },
    specs: 'LIME PUTTY + MINERAL GRAPHITE + BEESWAX SOAP',
    slides: [
      '/src/assets/images/calce_trowel_hands_1796785750525.jpg',
      '/src/assets/images/calce_pigment_slabs_1796785751857.jpg',
      '/src/assets/images/calce_dining_fresco_1796785750894.jpg',
    ],
  },
];

const I18N = {
  en: {
    'nav.hub': '← Index',
    'nav.about': 'About',
    'nav.cases': 'Cases',
    'nav.samples': 'Samples',
    'nav.sound': 'Sound',
    'nav.wipe': 'Wipe Plaster',
    'nav.order': 'Order',
    'hero.kicker': 'Interior lime plaster & scagliola studio · Milan / Girona',
    'hero.brushHint': 'Move pointer or touch anywhere to trowel live mineral relief across the sheet',
    'hero.lead':
      'Architectural fresco provocations and deep hand-troweled mineral reliefs carved into wet marble-dust plaster. Built on site or cast in portable panels for dining rooms, spas, and quiet public halls.',
    'hero.cta': 'Inspect Built Walls ↓',
    'hero.report': 'Dissection Report ↗',
    'founders.cRole': 'Co-founder · Mineral Chemistry',
    'founders.cBio':
      'Architect and surface chemist slaking Dolomite quicklime in cedar pits for 36 months. Sees a wall not as flat drywall backing, but as the slowest living limestone formation inside a room.',
    'founders.mRole': 'Co-founder · Relief Carving',
    'founders.mBio':
      'Trained alongside Catalan sgraffito restorers before moving into large architectural commissions. Works with custom bronze rakes while mortar remains damp across uninterrupted dawn shifts.',
    'awards.heading': 'Awards & Architectural Citations',
    'cases.title': 'OUR PROJECTS',
    'cases.hint': 'Select any architectural wall commission to inspect relief close-ups',
    'samples.title': 'SPECIMEN BOX',
    'samples.desc':
      'Architects may request a wooden studio tray containing eight 15×22cm wet-cured lime, travertine grit, and beeswax soapstone tiles before finalizing site tonal balance.',
    'samples.cta': 'Request Architect Box · €95',
    'footer.note': 'MILAN · GIRONA · RECREATION STUDY OF DIRTYHANDS.SPACE',
    'footer.hub': 'Archive Hub',
    'footer.report': 'UI Analysis Report ↗',
    'overlay.hint': 'Scroll horizontally across slides · Click Close × to return to sheet',
    'modal.title': 'COMMISSION INQUIRY',
    'modal.desc': 'Share square footage or request our 8-slab mineral plaster architectural sample box.',
    'modal.submit': 'Send Studio Request',
  },
  zh: {
    'nav.hub': '← 返回总览',
    'nav.about': '工作室简介',
    'nav.cases': '空间案例',
    'nav.samples': '石膏样板',
    'nav.sound': '空间声景',
    'nav.wipe': '刮平灰泥',
    'nav.order': '预约委托',
    'hero.kicker': '建筑生石灰壁面浮雕与仿石灰泥工坊 · 米兰 / 赫罗纳',
    'hero.brushHint': '在页面任意处滑动鼠标或手指，即可实时挥动抹刀刻画矿物质浮雕纹理',
    'hero.lead':
      '将湿润大理石粉生石灰灰泥作为雕塑画布，为静谧餐厅、画廊与私宅现场批刮与雕刻不可复制的浅浮雕建筑立面。',
    'hero.cta': '查看已建成空间墙面 ↓',
    'hero.report': '查看中文逆向分析报告 ↗',
    'founders.cRole': '联合创始人 · 矿物灰泥化学',
    'founders.cBio':
      '建筑师出身，在雪松木池中陈化白云石熟石灰长达 36 个月。在她眼中墙面不是平淡隔断，而是室内缓慢生长的石灰岩断面。',
    'founders.mRole': '联合创始人 · 大尺度浮雕批刮',
    'founders.mBio':
      '曾师从加泰罗尼亚传统灰泥刮画修复师。擅长趁砂浆未干的拂晓连续窗口期，用定制青铜齿耙一次成型雕刻大跨度浪纹。',
    'awards.heading': '建筑奖项与设计荣誉名录',
    'cases.title': '已落地项目案例',
    'cases.hint': '点击任意空间委托项目，展开多角度浮雕细节横向图册',
    'samples.title': '建筑师材质样盒',
    'samples.desc':
      '建筑师可申领包含 8 块 15×22cm 熟化石灰、洞石砂颗粒及蜂蜡皂石打磨样本的木盒，于现场自然光下校准肌理色调。',
    'samples.cta': '申领全套 8 色灰泥样本盒 · €95',
    'footer.note': '米兰 / 赫罗纳 · 参考 DIRTYHANDS.SPACE 灰泥触感工程重构',
    'footer.hub': '展示总览首页',
    'footer.report': '中文分析报告 ↗',
    'overlay.hint': '左右滑动切换高精照片 · 点击右上角 Close × 返回手稿',
    'modal.title': '项目与样本箱预约',
    'modal.desc': '输入邮箱预约墙面面积测算，或申领建筑师专属 8 色矿物质样板礼盒。',
    'modal.submit': '提交工坊联系单',
  },
};

let lang = 'en';

// Signature 1: Procedural Relief Heightfield Plaster Canvas (inspired by dirtyhands clay.js)
function initPlasterCanvas() {
  const cv = document.getElementById('calce-canvas');
  const ctx = cv.getContext('2d');
  const scale = 2; // compact internal heightfield buffer for silky 60fps shading
  let w = 0;
  let h = 0;
  let grid = new Float32Array(0);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = Math.max(80, Math.floor(window.innerWidth / scale));
    h = Math.max(80, Math.floor(window.innerHeight / scale));
    cv.width = w;
    cv.height = h;
    grid = new Float32Array(w * h);
  }
  resize();
  window.addEventListener('resize', resize);

  function stampTrowel(px, py, radius = 14, strength = 0.55) {
    if (reduce) return;
    const cx = px / scale;
    const cy = py / scale;
    const r = radius / scale;
    const x0 = Math.max(1, Math.floor(cx - r));
    const x1 = Math.min(w - 2, Math.ceil(cx + r));
    const y0 = Math.max(1, Math.floor(cy - r));
    const y1 = Math.min(h - 2, Math.ceil(cy + r));

    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / r;
        const dy = (y - cy) / r;
        const dist = dx * dx + dy * dy;
        if (dist < 1) {
          const ridge = (1 - dist) * strength * (0.75 + 0.25 * Math.sin((x + y) * 0.7));
          const idx = y * w + x;
          grid[idx] = Math.min(2.2, grid[idx] + ridge);
        }
      }
    }
  }

  let lastPos = null;
  window.addEventListener('pointermove', (e) => {
    if (!lastPos) lastPos = { x: e.clientX, y: e.clientY };
    const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
    const steps = Math.max(1, Math.min(8, Math.ceil(dist / 10)));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      stampTrowel(
        lastPos.x + (e.clientX - lastPos.x) * t,
        lastPos.y + (e.clientY - lastPos.y) * t,
        18,
        0.38
      );
    }
    lastPos = { x: e.clientX, y: e.clientY };
  });

  function renderField() {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    let hasInk = false;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const val = grid[i];
        if (val > 0.02) {
          hasInk = true;
          // Compute directional normal shading matching clay.js relief specular equation
          const gx = grid[i + 1] - grid[i - 1];
          const gy = grid[i + w] - grid[i - w];
          const light = Math.max(0.25, Math.min(1.6, 1 - 1.2 * (gx * -0.6 + gy * -0.8)));
          const alpha = Math.min(220, val * 145);
          const shade = Math.min(255, Math.floor(88 * light));
          const o = i * 4;
          d[o] = shade;
          d[o + 1] = shade - 2;
          d[o + 2] = shade - 4;
          d[o + 3] = alpha;
          // subtle dry evaporation decay
          grid[i] = val * 0.992;
        }
      }
    }
    if (hasInk) {
      ctx.putImageData(img, 0, 0);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
    if (!reduce) requestAnimationFrame(renderField);
  }
  renderField();

  document.getElementById('wipe-plaster-btn').addEventListener('click', () => {
    grid.fill(0);
    ctx.clearRect(0, 0, w, h);
  });
}

// Signature 2: Multi-Chord Warm Ambient Convolver Audio Engine (from sound.js)
let audioCtx = null;
let masterGain = null;
let soundActive = false;
let chordTimer = null;

function playAmbientChord(ctx, dest, step) {
  const chords = [
    [53, 64, 69, 72],
    [57, 64, 67, 74],
    [48, 64, 67, 71],
    [50, 65, 69, 72],
  ];
  const notes = chords[step % chords.length];
  const now = ctx.currentTime + 0.05;

  notes.forEach((midi, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx === 0 ? 'sine' : 'triangle';
    osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032 / (1 + idx * 0.2), now + 1.8);
    g.gain.linearRampToValueAtTime(0.0001, now + 5.8);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 6.0);
  });
}

function toggleStudioSound() {
  const btn = document.getElementById('sound-toggle');
  soundActive = !soundActive;
  btn.setAttribute('aria-pressed', String(soundActive));

  if (soundActive) {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1200;
      masterGain.gain.value = 0.001;
      masterGain.connect(lp);
      lp.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain.gain.setTargetAtTime(0.9, audioCtx.currentTime, 0.3);
    let step = 0;
    playAmbientChord(audioCtx, masterGain, step++);
    chordTimer = setInterval(() => {
      if (soundActive) playAmbientChord(audioCtx, masterGain, step++);
    }, 4500);
  } else {
    clearInterval(chordTimer);
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
    }
  }
}

function renderCases() {
  const grid = document.getElementById('cases-grid');
  grid.innerHTML = CASES.map(
    (c) => `
      <article class="group cursor-pointer border-t border-[var(--rule)] pt-5" data-case="${c.id}">
        <div class="mb-3 flex items-baseline justify-between">
          <h3 class="font-cinema text-4xl md:text-5xl transition-opacity group-hover:opacity-65">${c.name}</h3>
          <span class="text-xs text-[var(--muted)]">${c.type[lang]}</span>
        </div>
        <div class="overflow-hidden border border-[var(--rule)] bg-[var(--gray)]">
          <img src="${c.slides[0]}" alt="${c.name}" referrerpolicy="no-referrer" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <p class="ruled-block mt-4 text-[16px]">${c.caption[lang]}</p>
        <p class="font-mono-dh mt-3 text-[11px] uppercase tracking-[0.06em] underline">
          ${lang === 'zh' ? '展开工程档案 →' : 'More & Relief Slides →'}
        </p>
      </article>
    `
  ).join('');

  grid.querySelectorAll('[data-case]').forEach((card) => {
    card.addEventListener('click', () => openCaseOverlay(card.getAttribute('data-case')));
  });
}

function openCaseOverlay(caseId) {
  const item = CASES.find((c) => c.id === caseId) || CASES[0];
  document.getElementById('overlay-meta').textContent = `${item.name.toUpperCase()} · ${item.city.toUpperCase()}`;
  document.getElementById('overlay-title').textContent = item.name;
  document.getElementById('overlay-caption').textContent = item.caption[lang];
  document.getElementById('overlay-specs').textContent = item.specs;
  document.getElementById('overlay-slider').innerHTML = item.slides
    .map(
      (src) => `
      <div class="w-[82%] shrink-0 snap-start border border-[var(--rule)]">
        <img src="${src}" alt="${item.name}" referrerpolicy="no-referrer" class="aspect-[4/3] w-full object-cover" />
      </div>
    `
    )
    .join('');
  document.getElementById('case-overlay').classList.add('is-open');
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderCases();
}

function init() {
  initPlasterCanvas();
  renderCases();

  // Scroll-drawn Awards hairline animation
  const awList = document.getElementById('award-list');
  const awObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          awList.classList.add('is-drawn');
          awObs.unobserve(awList);
        }
      });
    },
    { threshold: 0.25 }
  );
  awObs.observe(awList);

  document.getElementById('sound-toggle').addEventListener('click', toggleStudioSound);
  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  document.getElementById('close-overlay-btn').addEventListener('click', () =>
    document.getElementById('case-overlay').classList.remove('is-open')
  );

  const dialog = document.getElementById('order-dialog');
  document.getElementById('open-commission-btn').addEventListener('click', () => dialog.showModal());
  document.getElementById('request-box-btn').addEventListener('click', () => dialog.showModal());
  document.getElementById('close-dialog-btn').addEventListener('click', () => dialog.close());
  document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('order-status').textContent =
      lang === 'zh' ? '✓ 已登记建筑师样本寄送与壁面排期沟通。' : '✓ Architect request logged for Milan & Girona desk.';
  });
}

init();
