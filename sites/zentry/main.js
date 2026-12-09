const i18n = {
  en: {
    'nav.hub': '← Hub',
    'nav.realm': 'Trench Portal',
    'nav.vessel': 'Titanium Sphere',
    'nav.bento': 'Fleet Matrix',
    'nav.dispatch': 'Expeditions',
    'nav.sonar': 'SONAR',
    'nav.cta': 'Fleet Mesh',
    'hero.title': 'REDEFINE HADAL EXPLORATION',
    'hero.subtitle':
      'Command autonomous black-hull submersibles across uncharted hydrothermal vents, optical trench maps, and real-time titanium pressure relays.',
    'hero.cta': 'Inspect Autonomous Mesh',
    'hero.m1': 'ACTIVE ROV HULLS',
    'hero.m2': 'SAPPHIRE OPTICS',
    'hero.m3': 'ACOUSTIC LINK',
    'hero.m4': 'MISSION ENDURANCE',
    'portal.title': 'SWITCH TRENCH PORTAL',
    'vessel.kicker': 'WELCOME TO BATHYS ARCHIVE',
    'vessel.title': "DISCOVER EARTH'S DEEPEST UNCHARTED LAB",
    'vessel.subtitle':
      'Grade-5 machined titanium bathyspheres turn crushing abyssal pressure into stabilized optical observation rooms. Hover or click the clipped viewport below to expand full chassis bounds.',
    'vessel.clipBtn': 'Toggle Full Viewport Mask',
    'bento.kicker': 'DEEP FLEET ARCHITECTURE',
    'bento.title': 'FIVE AUTONOMOUS MODULES BUILT FOR 11,000 METERS',
    'bento.m1Title': 'COHERENT SYNTHETIC APERTURE MAPPING',
    'bento.m1Desc':
      'Swarms of three unmanned gliders stitch millimeter-scale basalt trench terrain in pitch-black silt using acoustic phase interference.',
    'bento.m2Title': 'ISOBARIC CORE SAMPLE VAULTS',
    'bento.m2Desc':
      'Seal extremophile vent microbes at true 1,086-bar seafloor pressure from abyssal retrieval all the way to shipboard incubators.',
    'bento.m3Title': 'FREE-SWIMMING OPTICAL COMMS',
    'bento.m3Desc':
      'Blue-green 450nm laser modems beam raw telemetry cleanly to autonomous sea-surface repeater buoys.',
    'bento.m4Title': 'SUB-ICE EUROPA MODULE',
    'cta.kicker': 'JOIN THE TRENCH EXPEDITION',
    'cta.title': 'BUILD THE NEXT ERA OF DEEP OCEAN SCIENCE',
    'cta.subtitle': 'Oceanographic institutes and subsea energy engineers can reserve shared ROV payload bays on Q3 Pacific crossings.',
    'cta.btn': 'Request Payload Manifest',
    'cta.confirmed': 'Payload docket logged for Cruise Leg #09 · Challenger Deep',
  },
  zh: {
    'nav.hub': '← 返回合集',
    'nav.realm': '海沟传送门',
    'nav.vessel': '钛合金球舱',
    'nav.bento': '潜器矩阵',
    'nav.dispatch': '科考航次',
    'nav.sonar': '声呐',
    'nav.cta': '查看蜂群网',
    'hero.title': '重构万米深渊自主科考系统',
    'hero.subtitle':
      '统筹黑色碳钛无人潜器群穿梭未知海底热液烟囱，融合合成孔径光学制图与万米级耐压实况传输。',
    'hero.cta': '探访深潜蜂群矩阵',
    'hero.m1': '在役潜器编队',
    'hero.m2': '蓝宝石耐压光学',
    'hero.m3': '水声通信延迟',
    'hero.m4': '单航次续航',
    'portal.title': '切换深渊观测通道',
    'vessel.kicker': '欢迎进入 BATHYS 深潜档案库',
    'vessel.title': '潜入地球最深处的无人科学实验室',
    'vessel.subtitle':
      '五级精密车削钛合金球舱将 1,086 倍大气压转为恒定高清观测暗室。悬停或点击下方斜切视窗，展开完整球壳细节。',
    'vessel.clipBtn': '展开 / 收起几何视窗裁切',
    'bento.kicker': '深潜编队底层架构',
    'bento.title': '专为 11,000 米高压海沟打造的自主系统矩阵',
    'bento.m1Title': '多机相干合成孔径海底测绘',
    'bento.m1Desc':
      '三架无人水下滑翔机编队依靠声学相位干涉，在浑浊热液烟羽中织出毫米级玄武岩海沟三维地形图。',
    'bento.m2Title': '原位保压嗜极微生物样本舱',
    'bento.m2Desc':
      '从万米海底取样直至母船甲板培养全程锁定 1,086 bar 恒压环境，避免减压震荡损毁深渊生命样本。',
    'bento.m3Title': '无缆蓝绿激光自由光通信',
    'bento.m3Desc':
      '450nm 窄脉冲蓝绿激光穿透海水水柱，向水面无人中继浮标直传原始地质高清回波。',
    'bento.m4Title': '木卫二冰下探索原型舱',
    'cta.kicker': '加入深渊联合航次',
    'cta.title': '携手开启下一代超深水科学工程时代',
    'cta.subtitle': '科研机构与深海工程团队现可预约第三季度西太平洋共享载荷舱位。',
    'cta.btn': '登记载荷舱位清单',
    'cta.confirmed': '已登记航次 #09 · 挑战者深渊共享载荷预审席位',
  },
};

const portals = [
  {
    en: { coords: '11°22′N 142°35′E · HADAL REALM 01', headline: 'REDEFINE HADAL EXPLORATION', depth: 'DEPTH 10,928 m · 1,086 BAR' },
    zh: { coords: '11°22′N 142°35′E · 通道 01 · 热液断崖', headline: '重构万米深渊自主科考', depth: '实时深度 10,928 米 · 1,086 BAR' },
  },
  {
    en: { coords: 'TI-6AL-4V CHASSIS · REALM 02', headline: 'TITANIUM CORE INTEGRITY', depth: 'HULL MARGIN 1,350 BAR · NOMINAL' },
    zh: { coords: '五级钛合金耐压核心 · 通道 02', headline: '万米零形变钛合金球舱', depth: '耐压冗余 1,350 BAR · 稳定' },
  },
  {
    en: { coords: 'PHASED HYDROPHONE · REALM 03', headline: 'SILENT SONAR TOPOLOGY', depth: 'BANDWIDTH 48 MBPS · 450NM BLUE' },
    zh: { coords: '相干水听器阵列 · 通道 03', headline: '静默无缆水声光通信网', depth: '激光传输 48 MBPS · 450NM' },
  },
  {
    en: { coords: 'TRENCH RELAY MESH · REALM 04', headline: 'SWARM AUTONOMOUS GLIDE', depth: '3 ROV NODES SYNCED · +114 HRS' },
    zh: { coords: '海沟自主中继网 · 通道 04', headline: '多潜器自愈协同滑翔编队', depth: '3 台节点同步 · 续航 114 小时' },
  },
];

let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentPortal = 0;
let audioPlaying = false;
let audioCtx = null;

function triggerSonarPing() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.8);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  } catch {
    // safely ignored when Web Audio is disabled
  }
}

function updatePortalView() {
  const data = portals[currentPortal][currentLang];
  document.getElementById('realmCoords').textContent = data.coords;
  document.getElementById('realmHeadline').textContent = data.headline;
  document.getElementById('realmDepthReadout').textContent = data.depth;
  document.getElementById('portalIndexLabel').textContent = `0${currentPortal + 1} / 04`;

  const img = document.getElementById('heroBackdropImg');
  if (img) {
    const scales = ['scale(1)', 'scale(1.06)', 'scale(1.1)', 'scale(1.03)'];
    img.style.transform = scales[currentPortal];
  }
}

function applyTranslations() {
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  updatePortalView();
}

// Corner Portal Buttons
document.querySelectorAll('.zen-portal-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPortal = Number(btn.getAttribute('data-portal'));
    document.querySelectorAll('.zen-portal-btn').forEach((b) => {
      b.className = 'zen-portal-btn rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-left font-mono-zen text-[11px] text-white/80 hover:border-white/40';
    });
    btn.className = 'zen-portal-btn rounded-lg border border-[var(--zen-lime)] bg-white/10 px-2.5 py-2 text-left font-mono-zen text-[11px] font-bold text-[var(--zen-lime)]';
    updatePortalView();
    if (audioPlaying) triggerSonarPing();
  });
});

// Polygon Clip-Path Viewport Expand Toggle
const polygonViewport = document.getElementById('polygonViewport');
document.getElementById('toggleClipBtn').addEventListener('click', () => {
  polygonViewport.classList.toggle('is-expanded');
});

// BentoTilt 3D Pointer Spotlight + Perspective
const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.bento-tilt').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    if (prefersReduced()) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spot-x', `${x}px`);
    card.style.setProperty('--spot-y', `${y}px`);
    const tiltX = ((y - rect.height / 2) / rect.height) * -6;
    const tiltY = ((x - rect.width / 2) / rect.width) * 6;
    card.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  });
});

// Header Sonar Audio Equalizer Toggle
const audioBtn = document.getElementById('audioToggleBtn');
audioBtn.addEventListener('click', () => {
  audioPlaying = !audioPlaying;
  audioBtn.classList.toggle('audio-active', audioPlaying);
  if (audioPlaying) triggerSonarPing();
});

// Expedition Reserve Confirm
document.getElementById('reserveBayBtn').addEventListener('click', () => {
  document.getElementById('reserveConfirm').classList.remove('hidden');
});

// Language Toggle
document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyTranslations();
});

applyTranslations();
