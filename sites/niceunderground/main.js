const WORKS = [
  {
    id: 'booleanCanopy',
    year: '2025',
    code: 'SB-01',
    location: 'STOCKHOLM',
    ruleBadge: 'BOOLEAN_CANOPY_V4',
    mode: 'matrix',
    freq: 110,
    ruleText: {
      en: 'RULE: IF wind_gust > 4.2m/s THEN prune(node_child)',
      zh: '规则：当实时风速 > 4.2m/s 时自动裁剪子枝干逻辑门',
    },
    desc: {
      en: 'A 14-meter volumetric laser projection translating live Baltic anemometer streams into binary branching verdicts.',
      zh: '一套高 14 米的体积激光投影系统，将波罗的海实时风速仪数据流转译为每秒数十次的布尔二叉树裁剪。',
    },
    image: '/src/assets/images/syntax_lidar_canopy_1796784102587.jpg',
    medium: { en: 'LiDAR + Custom GLSL', zh: '激光点云 + 实时着色器' },
  },
  {
    id: 'the_local_aura',
    year: '2023',
    code: 'SB-02',
    location: 'KYOTO',
    ruleBadge: 'MOSS_ATTRACTOR_09',
    mode: 'orbit',
    freq: 146.83,
    ruleText: {
      en: 'RULE: CONDUCTANCE = microvolts(bryophyte) * crowd_proximity',
      zh: '规则：光场引力 = 苔藓微伏电势 × 观众靠近热区密度',
    },
    desc: {
      en: 'Differential needle electrodes embedded in Kyoto cedar moss modulate 1,200 harmonic particle trajectories.',
      zh: '植入京都古杉苔藓床的微电极阵列实时采集生物电位，扰动 1,200 枚声光粒子的轨道簇拥形态。',
    },
    image: '/src/assets/images/syntax_sensor_matrix_1796784102612.jpg',
    medium: { en: 'Bio-Potential + Sound', zh: '植物生物电 + 生成音景' },
  },
  {
    id: 'dataLadder',
    year: '2021',
    code: 'SB-03',
    location: 'BERLIN',
    ruleBadge: 'HARMONIC_LADDER',
    mode: 'ladder',
    freq: 196.0,
    ruleText: {
      en: 'RULE: PITCH = quantize(barometer_delta, Phrygian)',
      zh: '规则：音阶量化 = 取实时气压微差映射至弗里吉亚调式',
    },
    desc: {
      en: 'Twelve brass pressure columns convert architectural HVAC shifts inside Kraftwerk Berlin into polyphonic drone ladders.',
      zh: '十二根垂直黄铜测压管采集旧发电厂内部的微弱气压气流，合成为低频多声部泛音阶梯。',
    },
    image: '/src/assets/images/syntax_lidar_canopy_1796784102587.jpg',
    medium: { en: 'Pneumatic Synth', zh: '气压机械发声阵列' },
  },
  {
    id: 'monteSays',
    year: '2018',
    code: 'SB-04',
    location: 'NAPLES',
    ruleBadge: 'SEISMIC_SWARM',
    mode: 'constellation',
    freq: 130.81,
    ruleText: {
      en: 'RULE: LINK(i, j) IF dist < 110px && seismic_drift == TRUE',
      zh: '规则：若粒子间距 < 110px 且地质传感器发生偏移则建立连接',
    },
    desc: {
      en: 'Connected seismic nodes tracing Campi Flegrei micro-tremors onto suspended monochrome phosphor filaments.',
      zh: '将坎皮佛莱格雷火山区的微震监测点网络投射至暗室单色磷光丝网，构成随地面微振息息相连的拓扑星图。',
    },
    image: '/src/assets/images/syntax_sensor_matrix_1796784102612.jpg',
    medium: { en: 'Telemetry Network', zh: '实时地震遥测网' },
  },
];

const I18N = {
  en: {
    'nav.hub': '← INDEX',
    'nav.stage': '01 ENGINE',
    'nav.works': '02 INDEX',
    'nav.plates': '03 PLATES',
    'nav.cycle': 'MUTATE RULE ↻',
    'hero.role': 'Parametric Ecology & Media Artist',
    'hero.intro':
      'Rather than pre-rendered spectacles, each piece below is compiled as a deterministic system responding to wind vectors, moss electrical resistance, or visitor movement. Move cursor across the void to perturb the active field.',
    'works.kicker': 'CHRONOLOGICAL INDEX · 2018—2025',
    'works.title': 'EXECUTED INSTALLATIONS',
    'works.hint': 'CLICK ANY ROW TO COMPILE RULE IN VIEWPORT & OPEN DOSSIER',
    'plates.kicker': 'DOCUMENTATION · HARDWARE & BIO-ARRAY',
    'plates.title': 'SUBSTRATE OBSERVATIONS',
    'plates.p1': 'PLATE 01 · LASER POINT-CLOUD CANOPY',
    'plates.p2': 'PLATE 02 · GALVANIC BRYOPHYTE SOIL ARRAY',
    'footer.note': 'SYNTAX BOTANICA · RECREATION STUDY OF NICEUNDERGROUND.XYZ',
    'footer.hub': 'ARCHIVE HUB',
    'footer.report': 'ANALYSIS REPORT ↗',
    'sound.off': 'SOUND OFF',
    'sound.on': 'SOUND ON',
  },
  zh: {
    'nav.hub': '← 返回索引',
    'nav.stage': '01 算法视窗',
    'nav.works': '02 档案目录',
    'nav.plates': '03 硬件图版',
    'nav.cycle': '切换演算法 ↻',
    'hero.role': '参数化生态与新媒体艺术家 · Nora Lindqvist',
    'hero.intro':
      '拒绝预先渲染的静态奇观。以下每件装置均作为确定性规则系统运行，实时响应风向矢量、苔藓电阻率或展厅人流扰动。移动光标即可打乱当前虚空算法场。',
    'works.kicker': '编年体作品索引 · 2018—2025',
    'works.title': '可运行规则装置清单',
    'works.hint': '点击任意行，立即在首页背景编译该作品粒子规则并查看档案',
    'plates.kicker': '田野实拍图版 · 光学传感器与生物电阵列',
    'plates.title': '媒介基底显微纪实',
    'plates.p1': '图版 01 · 激光点云植物冠层投影',
    'plates.p2': '图版 02 · 原生苔藓微电流土壤矩阵',
    'footer.note': 'SYNTAX BOTANICA · 参考 NICEUNDERGROUND.XYZ 艺术索引重构',
    'footer.hub': '返回展示枢纽',
    'footer.report': '中文逆向报告 ↗',
    'sound.off': '声景静音',
    'sound.on': '声景运行中',
  },
};

let lang = 'en';
let activeIndex = 0;

// Custom Difference Cursor Logic
function initCursor() {
  const fine = window.matchMedia('(pointer: fine)').matches;
  if (!fine) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;

  window.addEventListener('pointermove', (e) => {
    document.documentElement.classList.add('cursor-active');
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
    const isInteractive = Boolean(e.target.closest('a, button, .work-row'));
    document.documentElement.classList.toggle('cursor-hover', isInteractive);
  });

  function trackRing() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(trackRing);
  }
  trackRing();
}

// Scramble Text Decode Effect (Signature Stagger__line reveal)
function scrambleHeadlineLines() {
  const glyphs = '░▒▓#/+=*01';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.scramble-line').forEach((el, lineIdx) => {
    const target = el.getAttribute(lang === 'zh' ? 'data-text-zh' : 'data-text-en');
    if (reduce) {
      el.textContent = target;
      return;
    }
    let step = 0;
    const total = 18 + lineIdx * 5;
    const timer = setInterval(() => {
      step += 1;
      const revealed = Math.floor((step / total) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (i < revealed || target[i] === ' ') {
          out += target[i];
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      el.textContent = out;
      if (step >= total) {
        el.textContent = target;
        clearInterval(timer);
      }
    }, 24);
  });
}

// Web Audio Generative Botanical Synth (matching Nice Underground AudioContext + Oscillators)
let audioCtx = null;
let oscA = null;
let oscB = null;
let masterGain = null;
let soundOn = false;

function toggleSound() {
  const btn = document.getElementById('sound-toggle');
  const label = document.getElementById('sound-status-text');
  soundOn = !soundOn;

  if (soundOn) {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      oscA = audioCtx.createOscillator();
      oscB = audioCtx.createOscillator();
      masterGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      oscA.type = 'sine';
      oscB.type = 'triangle';
      const baseFreq = WORKS[activeIndex].freq;
      oscA.frequency.value = baseFreq;
      oscB.frequency.value = baseFreq * 1.498;
      masterGain.gain.value = 0.001;

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      oscA.start();
      oscB.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain.gain.setTargetAtTime(0.055, audioCtx.currentTime, 0.35);
    btn.setAttribute('aria-pressed', 'true');
    label.textContent = I18N[lang]['sound.on'];
  } else {
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.2);
    }
    btn.setAttribute('aria-pressed', 'false');
    label.textContent = I18N[lang]['sound.off'];
  }
}

function updateSynthPitch(freq) {
  if (audioCtx && oscA && oscB && soundOn) {
    oscA.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.4);
    oscB.frequency.setTargetAtTime(freq * 1.498, audioCtx.currentTime, 0.4);
  }
}

// Live Algorithmic Canvas Engine (Responds to Pointer & Selected Rule Mode)
function initRuleCanvas() {
  const canvas = document.getElementById('rule-field-canvas');
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  const pointer = { x: -999, y: -999 };
  const pts = Array.from({ length: 68 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0012,
    vy: (Math.random() - 0.5) * 0.0012,
    phase: i * 0.31,
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = Math.max(320, rect.width);
    h = canvas.height = Math.max(320, rect.height);
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  });

  let tick = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw() {
    tick += 0.016;
    ctx.clearRect(0, 0, w, h);
    const mode = WORKS[activeIndex].mode;

    if (mode === 'matrix') {
      const cols = 18;
      const rows = 9;
      const cw = w / cols;
      const ch = h / rows;
      ctx.strokeStyle = 'rgba(213, 209, 199, 0.12)';
      ctx.fillStyle = 'rgba(255, 250, 235, 0.25)';
      ctx.font = '10px "IBM Plex Mono", monospace';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cw;
          const cy = (r + 0.5) * ch;
          const dist = Math.hypot(cx - pointer.x, cy - pointer.y);
          const bit = dist < 160 || Math.sin(tick * 1.4 + c * 0.5 + r * 0.8) > 0.35 ? '1' : '0';
          if (bit === '1') {
            ctx.fillRect(cx - 1.5, cy - 1.5, 3, 3);
          } else {
            ctx.strokeRect(cx - 4, cy - 4, 8, 8);
          }
        }
      }
    } else if (mode === 'ladder') {
      const bars = 28;
      const bw = w / bars;
      for (let i = 0; i < bars; i++) {
        const bx = i * bw + bw * 0.25;
        const prox = Math.max(0, 1 - Math.abs(bx - pointer.x) / 220);
        const bh = (0.18 + 0.45 * Math.abs(Math.sin(tick * 1.8 + i * 0.28)) + prox * 0.32) * h;
        ctx.fillStyle = `rgba(213, 209, 199, ${0.08 + prox * 0.22})`;
        ctx.fillRect(bx, h - bh, Math.max(2, bw * 0.35), bh);
      }
    } else {
      // constellation or orbit
      pts.forEach((p, idx) => {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }
        const px = p.x * w + (mode === 'orbit' ? Math.cos(tick + p.phase) * 24 : 0);
        const py = p.y * h + (mode === 'orbit' ? Math.sin(tick + p.phase) * 24 : 0);
        const dp = Math.hypot(px - pointer.x, py - pointer.y);
        if (dp < 190) {
          ctx.strokeStyle = 'rgba(255, 250, 235, 0.24)';
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(213, 209, 199, 0.42)';
        ctx.beginPath();
        ctx.arc(px, py, idx % 5 === 0 ? 2.2 : 1.2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < pts.length; j++) {
          const qx = pts[j].x * w;
          const qy = pts[j].y * h;
          const d = Math.hypot(px - qx, py - qy);
          if (d < 125) {
            ctx.strokeStyle = `rgba(213, 209, 199, ${0.14 * (1 - d / 125)})`;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }
      });
    }

    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
}

function selectWork(idx) {
  activeIndex = idx;
  const w = WORKS[idx];
  document.getElementById('active-rule-badge').textContent = w.ruleBadge;
  document.getElementById('dossier-code').textContent = `${w.code} · ${w.year}`;
  document.getElementById('dossier-location').textContent = w.location;
  document.getElementById('dossier-img').src = w.image;
  document.getElementById('dossier-title').textContent = w.id;
  document.getElementById('dossier-rule').textContent = w.ruleText[lang];
  document.getElementById('dossier-desc').textContent = w.desc[lang];
  updateSynthPitch(w.freq);

  document.querySelectorAll('.work-row').forEach((row, rIdx) => {
    row.classList.toggle('is-active', rIdx === idx);
  });
}

function renderWorksIndex() {
  const table = document.getElementById('works-table');
  table.innerHTML = WORKS.map(
    (w, idx) => `
      <button
        type="button"
        data-idx="${idx}"
        class="work-row ${idx === activeIndex ? 'is-active' : ''} flex w-full items-center justify-between gap-4 border-b border-[var(--color-grid)] px-3 py-5 text-left"
      >
        <div class="flex items-baseline gap-4">
          <span class="font-mono-nice text-[var(--color-stone-dim)]">${w.year}</span>
          <span class="font-display-nice text-lg md:text-2xl">${w.id}</span>
        </div>
        <div class="flex items-center gap-5 font-mono-nice text-[var(--color-stone-dim)]">
          <span class="hidden sm:inline">${w.medium[lang]}</span>
          <span class="text-[var(--color-ivory)]">${w.code} ↗</span>
        </div>
      </button>
    `
  ).join('');

  table.querySelectorAll('.work-row').forEach((row) => {
    row.addEventListener('click', () => {
      selectWork(Number(row.getAttribute('data-idx')));
      scrambleHeadlineLines();
    });
  });
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.getElementById('sound-status-text').textContent =
    I18N[lang][soundOn ? 'sound.on' : 'sound.off'];
  renderWorksIndex();
  selectWork(activeIndex);
  scrambleHeadlineLines();
}

function init() {
  initCursor();
  initRuleCanvas();
  renderWorksIndex();
  selectWork(0);
  scrambleHeadlineLines();

  document.getElementById('sound-toggle').addEventListener('click', toggleSound);
  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  document.getElementById('rule-cycle-btn').addEventListener('click', () => {
    const next = (activeIndex + 1) % WORKS.length;
    selectWork(next);
    scrambleHeadlineLines();
  });
}

init();
