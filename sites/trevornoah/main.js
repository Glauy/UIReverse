/* ==========================================================================
   KURA ACOUSTICS — Interactive Mechanics & Bilingual Engine
   Preserves:
   1. Dynamic SVG Curled Paper-Peel Cards (EXP-01)
   2. Hero Carousel with SVG Stroke Countdown Ring & Orbiting Stamps (EXP-02)
   3. Torn-Paper Scroll/Pointer Undulation Bands (EXP-03)
   4. Scroll-Driven Accent Morphing + Pointer Hover-Float Stickers (EXP-04)
   5. Scroll-Peeled Footer Emblem & Backlit Directory + Web Audio Texture (EXP-05)
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none)').matches;

const TAPES = [
  {
    id: 0,
    kickerEn: 'TAPE 07 · 78°13′N SVALBARD SHELF',
    kickerZh: '磁带 07 · 北纬 78°13′ 斯瓦尔巴冰架',
    heroTitleEn: 'Voices under ancient ice',
    heroTitleZh: '聆听千年冰川下的低频呼吸',
    titleEn: 'Glacier Cavern Hydrophone',
    titleZh: '冰川融洞水听实录',
    descEn: 'Recorded 14 meters beneath an active glacial melt channel using twin quartz hydrophones and parabolic wind dishes at dusk.',
    descZh: '于黄昏时分将双通道石英水听器下探至冰川融水通道 14 米深处，捕捉气泡破裂与冰脊摩擦声景。',
    image: '/src/assets/images/kura_glacier_hero_1796782424535.jpg',
    coords: "78°13'N 15°38'E",
    rigEn: 'Brass Parabolic Dish + Twin Quartz Hydrophones',
    rigZh: '黄铜抛物面集音器 + 双石英深水传感器',
    stock: 'SM911 · 15 ips',
    synthMode: 'glacier',
  },
  {
    id: 1,
    kickerEn: 'REEL 09 · KYOTO TIMBER STUDIO',
    kickerZh: '盘带 09 · 京都木构拟音棚',
    heroTitleEn: 'Rain bamboo & iron resonance',
    heroTitleZh: '雨竹管弦与悬吊铁板模拟雷声',
    titleEn: 'Rain Bamboo & Thunder Sheet',
    titleZh: '竹筒雨阵与铁板拟音台',
    descEn: 'Copper contact transducers clamped to cedar workbenches alongside suspended steel sheets and Nagra IV-S tape preamps.',
    descZh: '将纯铜接触式拾音器夹持在古柏长桌与悬吊冷轧铁板上，直录进 Nagra IV-S 模拟磁带。',
    image: '/src/assets/images/kura_monsoon_foley_1796782427184.jpg',
    coords: "35°00'N 135°46'E",
    rigEn: 'Copper Piezo Contact Mics + Nagra IV-S',
    rigZh: '紫铜压电接触麦 + Nagra IV-S 盘带机',
    stock: 'LPR35 · 7.5 ips',
    synthMode: 'rain',
  },
  {
    id: 2,
    kickerEn: 'REEL 11 · REYKJANES BASALT GORGE',
    kickerZh: '盘带 11 · 雷克雅内斯玄武岩峡谷',
    heroTitleEn: 'Basalt gorge aeolian strings',
    heroTitleZh: '火山玄武岩峡谷的风琴弦鸣',
    titleEn: 'Basalt Gorge Aeolian Rig',
    titleZh: '玄武岩峡谷风吹防风阵列',
    descEn: 'Three aluminum tripod arrays spanning a volcanic moss canyon under 48 km/h Atlantic gusts.',
    descZh: '在时速 48 公里的北大西洋阵风中，沿覆盖火山苔藓的裂谷架设三组铝合金防风笼阵列。',
    image: '/src/assets/images/kura_volcano_wind_1796782427711.jpg',
    coords: "63°54'N 22°26'W",
    rigEn: 'Tri-Blimp Schoeps CMC6 + Rycote Windjammers',
    rigZh: '三联防风笼阵列 + 高耐寒电容传声器',
    stock: 'SM468 · 15 ips',
    synthMode: 'wind',
  },
  {
    id: 3,
    kickerEn: 'LOG 14 · YAKUSHIMA CEDAR CANOPY',
    kickerZh: '日志 14 · 屋久岛古杉树冠',
    heroTitleEn: 'Dawn mist in ancient cedar',
    heroTitleZh: '拂晓冷杉林间的露滴立体声场',
    titleEn: 'Cedar Canopy Dawn Chorus',
    titleZh: '古杉林晨雾与林间步履',
    descEn: 'Pre-dawn mist dripping onto fern fronds captured in intimate ORTF stereo depth.',
    descZh: '凌晨 4:30 于浓雾老林内以 ORTF 近距立体声采集雾水坠叶、木屑微响与森林呼吸。',
    image: '/src/assets/images/kura_portrait_recordist_1796782427234.jpg',
    coords: "30°20'N 130°30'E",
    rigEn: 'ORTF Matched Pair + Field Logbook Notes',
    rigZh: 'ORTF 匹配立体声对 + 手绘声谱字段手账',
    stock: 'SM911 · 15 ips',
    synthMode: 'forest',
  },
];

const I18N = {
  en: {
    brand: 'Kura Acoustics',
    'nav.tapes': 'Field Tapes',
    'nav.studio': 'The Studio',
    'nav.dispatches': 'Dispatches',
    'nav.editions': 'Editions',
    'nav.cta': 'Book Session',
    'hero.meta1': 'Svalbard & Kyoto',
    'hero.meta2': '1/4-inch Analog Master',
    'hero.meta3': 'Founded 2018',
    'stamp.tapes': 'Field Tapes',
    'stamp.foley': 'Foley Vault',
    'stamp.vinyl': '180g Monographs',
    'stamp.listen': 'Listen Reel',
    'widget.kicker': 'Latest Reel',
    'widget.marquee': 'Kyoto Rain Bamboo Foley · Analog Tape Reel 09 · Now Streaming',
    'statement.pre': 'Listening for the',
    'statement.accent': 'unheard',
    'statement.post': 'pulse inside silence — always recording, endlessly curious.',
    'statement.hint': 'Hover or focus the highlighted word above to summon the calibrated field VU badge.',
    'tapes.title1': 'Tapes',
    'tapes.title2': 'on the reel',
    'tapes.deck': 'Select any curled field plate to peel open its acoustic notes and audition a synthesized field texture right in your browser.',
    'tape0.title': 'Glacier Cavern Hydrophone',
    'tape0.desc': 'Sub-glacial air bubbles cracking inside 400-year blue ice.',
    'tape1.title': 'Rain Bamboo & Thunder Sheet',
    'tape1.desc': 'Copper contact transducers clamped onto wet cedar planks.',
    'tape2.title': 'Basalt Gorge Aeolian Rig',
    'tape2.desc': 'Tri-blimp surround capture along moss-covered volcanic ridges.',
    'tape3.title': 'Cedar Canopy Dawn Chorus',
    'tape3.desc': 'Pre-dawn mist dripping onto fern fronds recorded in ORTF stereo.',
    'studio.caption': 'Lead Recordist · Field Log #418',
    'studio.title1': 'About',
    'studio.title2': 'The Archive',
    'studio.lead': 'Founded in Kyoto in 2018, Kura Acoustics pairs cinema-grade analog magnetic tape with rugged expedition hydrophones—building bespoke acoustic textures for feature films, museum installations, and attentive listeners.',
    'studio.sub': 'Every recording enters our archive unclipped and unquantized: wind shear against volcanic rock, cedar sap freezing at dusk, and tactile foley objects struck inside our timber sound room.',
    'studio.stat1': 'Field expeditions logged',
    'studio.stat2': 'Ultrasonic archive master',
    'studio.stat3': 'Original foley credits',
    'studio.cta': 'Open Listening Vault',
    'disp.title1': 'Latest',
    'disp.title2': 'Field Dispatches',
    'disp.sub': 'Recent location recordings, vinyl pressings, and touring sound exhibitions.',
    'disp0.title': 'Patagonia Sub-Ice Residency',
    'disp0.desc': 'Twelve days lowering paired quartz hydrophones into Perito Moreno crevasses for the winter acoustic installation in Zurich.',
    'disp1.title': 'Foley Vault Vol. IV: Rain & Iron',
    'disp1.desc': '180-gram archival vinyl pressing cut directly from our Nagra IV-S master reels without digital limiting.',
    'disp2.title': 'Reykjanes Geothermal Vent Survey',
    'disp2.desc': 'High-temperature ceramic contact mics capturing steam resonance beneath basalt crusts before dawn.',
    'disp3.title': 'Kyoto Listening Room Open Days',
    'disp3.desc': 'Quadraphonic tape playback sessions inside our cedar studio for visiting sound designers and filmmakers.',
    'quote.body': '“A glacier never repeats the same fracture twice. When you lower a microphone into dark meltwater, you are listening to three centuries of trapped winter exhale in a single second.”',
    'quote.source': 'Svalbard Field Log No. 07',
    'editions.kicker': 'Print Monograph & 180g Vinyl',
    'editions.title1': 'Books & Vinyl',
    'editions.title2': 'on the page',
    'editions.desc': 'Paired linen-bound field logs and heavy matte vinyl editions featuring spectral hand-drawings, microphone placement sketches, and unedited Side A/B field masters.',
    'editions.item1': 'Vol. I — Botanical Soundscapes & Meadow LP',
    'editions.item2': 'Vol. II — Basalt Wind & Sub-Glacial Plates',
    'editions.cta': 'Request Archival Box Set',
    'footer.about': 'Field recording expedition archive and analog cinema foley vault operating between Kyoto and Reykjavik.',
    'dir.tapes': 'Field Tapes',
    'dir.foley': 'Foley Vault',
    'dir.editions': 'Books & Vinyl',
    'dir.dispatches': 'Dispatches',
    'dir.commission': 'Commission',
    'footer.rights': 'Kyoto · Reykjavik',
    'drawer.audition': 'Synthesized Field Texture',
    'drawer.ready': 'Ready for playback',
    'drawer.playing': 'Synthesizing acoustic texture…',
    'spec.coords': 'Coordinates',
    'spec.rig': 'Microphone Rig',
    'spec.tape': 'Tape Stock',
    'modal.kicker': 'Bespoke Foley & Field Dispatch',
    'modal.title': 'Commission a Recording Session',
    'form.name': 'Your Name or Production Studio',
    'form.scope': 'Session Scope',
    'form.opt1': 'Feature Film Foley & Custom Stems',
    'form.opt2': 'Remote Field Expedition Capture',
    'form.opt3': 'Monograph + 180g Archival Box Set',
    'form.notes': 'Acoustic Brief or Timeline',
    'form.cancel': 'Cancel',
    'form.submit': 'Send Brief',
  },
  zh: {
    brand: '旷野拾音室 KURA',
    'nav.tapes': '野外实录',
    'nav.studio': '拾音工坊',
    'nav.dispatches': '远征简报',
    'nav.editions': '纸本与黑胶',
    'nav.cta': '预约采样',
    'hero.meta1': '斯瓦尔巴 · 京都',
    'hero.meta2': '1/4 英寸模拟母带',
    'hero.meta3': '创立于 2018',
    'stamp.tapes': '野外母带',
    'stamp.foley': '拟音档案库',
    'stamp.vinyl': '180g 黑胶专著',
    'stamp.listen': '即时试听',
    'widget.kicker': '最新入库',
    'widget.marquee': '京都竹筒雨声拟音 · 09 号模拟盘带 · 现已开放试听',
    'statement.pre': '聆听寂静深处那道尚未被听见的',
    'statement.accent': '微响',
    'statement.post': '脉搏——始终架着麦，始终保持好奇。',
    'statement.hint': '悬停或聚焦上方高亮词汇，触发跟手校准 VU 电平贴纸。',
    'tapes.title1': '实录',
    'tapes.title2': '在磁带上',
    'tapes.deck': '点击任意卷角胶片卡即可掀开完整坐标手账，并直接在浏览器中试听由 Web Audio 即时合成的声景质感。',
    'tape0.title': '冰川融洞水听实录',
    'tape0.desc': '深入四百年蓝冰裂隙下 14 米的融水气泡炸裂声。',
    'tape1.title': '竹筒雨阵与铁板拟音台',
    'tape1.desc': '紫铜压电传感器贴合在湿润柏木桌与悬吊冷轧铁板上。',
    'tape2.title': '玄武岩峡谷风吹阵列',
    'tape2.desc': '火山苔藓峡谷上方三联防风笼拾取的 48 km/h 强风共鸣。',
    'tape3.title': '古杉林晨雾与步履',
    'tape3.desc': '凌晨四点半杉林雾水坠落蕨叶的 ORTF 立体声呼吸。',
    'studio.caption': '主理拾音师 Renji Mori · 野外手账 #418',
    'studio.title1': '关于',
    'studio.title2': '旷野档案室',
    'studio.lead': '2018 年成立于京都，Kura Acoustics 将电影级模拟开盘磁带与极地耐寒水听器结合，为剧情长片、美术馆声景装置与深度听者录制不可复制的真实空气质感。',
    'studio.sub': '每一段素材入库前都拒绝削波与量化压缩：火山岩上的风切、黄昏时杉木脂凝结的微裂，以及木构棚内被轻轻敲响的旧物拟音。',
    'studio.stat1': '累计野外远征记录',
    'studio.stat2': '超声波归档母带采样率',
    'studio.stat3': '院线与纪录片拟音署名',
    'studio.cta': '打开有声档案柜',
    'disp.title1': '近期',
    'disp.title2': '我们在哪儿拾音',
    'disp.sub': '近期驻地极境采样动态、黑胶首版压制与四声道试听开放日。',
    'disp0.title': '巴塔哥尼亚冰架下潜驻留',
    'disp0.desc': '历时 12 天将成对石英水听器下放至莫雷诺冰川裂隙，为苏黎世冬季声景展采集原始母带。',
    'disp1.title': '拟音档案第四辑：雨与生铁',
    'disp1.desc': '180 克厚重档案黑胶唱片，直接由 Nagra IV-S 开盘母带直刻，零数字限制器介入。',
    'disp2.title': '雷克雅内斯地热喷口勘测',
    'disp2.desc': '以耐高温陶瓷接触麦在拂晓前记录玄武岩表壳下的蒸汽脉动。',
    'disp3.title': '京都古杉试听室开放日',
    'disp3.desc': '面向受邀导演与声音设计师开放四声道开盘带盲听会与器材拆解交流。',
    'quote.body': '“同一座冰川从不会两次发出相同的裂响。当你把水听器探入漆黑的冰下融水，那一秒你听见的是三百个冬天同时呼出的一口气。”',
    'quote.source': '斯瓦尔巴野外手账第 07 号',
    'editions.kicker': '亚麻装帧专著 · 180g 黑胶',
    'editions.title1': '声谱手账',
    'editions.title2': '跃然纸上',
    'editions.desc': '随声场母带同步出版的手绘频谱图谱精装专著与哑光 180g 黑胶套装，完整保留话筒布阵手稿与未剪辑 A/B 面原声。',
    'editions.item1': '第一卷 — 植物声景手绘与草甸黑胶 LP',
    'editions.item2': '第二卷 — 玄武岩风琴与冰下原声双黑胶',
    'editions.cta': '申请典藏礼盒套装',
    'footer.about': '往返于京都与雷克雅未克之间的独立野外拾音档案库与电影模拟拟音实验室。',
    'dir.tapes': '野外实录',
    'dir.foley': '拟音档案',
    'dir.editions': '纸本与黑胶',
    'dir.dispatches': '远征简报',
    'dir.commission': '预约合作',
    'footer.rights': '京都 · 雷克雅未克',
    'drawer.audition': '实时 Web Audio 声景预览',
    'drawer.ready': '等待播放声场纹理',
    'drawer.playing': '正在实时合成野外声音质感…',
    'spec.coords': '采集坐标',
    'spec.rig': '传声器系统',
    'spec.tape': '磁带型号',
    'modal.kicker': '定制电影拟音与远征采风',
    'modal.title': '发起拾音项目委托',
    'form.name': '您的姓名或制片机构',
    'form.scope': '委托服务范围',
    'form.opt1': '院线电影拟音与多轨分轨母带',
    'form.opt2': '定向极境 / 建筑声学外景采集',
    'form.opt3': '手账专著 + 180g 黑胶典藏版',
    'form.notes': '声场需求简述与档期节点',
    'form.cancel': '取消',
    'form.submit': '发送委托简报',
  },
};

let currentLang = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentSlide = 0;

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });
  const toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'zh' ? 'EN' : '中文';
  updateHeroSlideText(currentSlide);
  const audioBtn = document.getElementById('audio-toggle-btn');
  if (audioBtn) {
    audioBtn.textContent = audioRunning
      ? lang === 'zh'
        ? '停止试听'
        : 'Stop Texture'
      : lang === 'zh'
        ? '试听声景纹理'
        : 'Play Texture';
  }
}

/* ==========================================================================
   EXP-01: Dynamic SVG Curled Paper-Peel Cards
   ========================================================================== */
class PeelCard {
  constructor(el, idx) {
    this.el = el;
    this.id = `kura-peel-${idx}`;
    this.vbW = 600;
    this.vbH = el.dataset.aspect === '16/10' ? 375 : 450;
    this.br = 18;
    this.cr = 14;
    this.foldRest = Number(el.dataset.foldRest || 95);
    this.foldHover = Number(el.dataset.foldHover || 26);
    this.scrollPeel = el.hasAttribute('data-scroll-peel');
    this.current = this.foldRest;
    this.target = this.foldRest;
    this.raf = null;
    this.hovering = false;
    this.buildSVG(el.dataset.image || '');
    this.render(this.current);
    this.bind();
  }

  buildSVG(imgHref) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'peel-svg');
    svg.setAttribute('viewBox', `0 0 ${this.vbW} ${this.vbH}`);
    svg.innerHTML = `
      <defs>
        <clipPath id="${this.id}-clip"><path d="" /></clipPath>
        <linearGradient id="${this.id}-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f9fcf4" stop-opacity="0.96"/>
          <stop offset="55%" stop-color="#dde3f9" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#8b97be" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <path class="cp-base" d="" fill="#14192d" />
      <image href="${imgHref}" x="0" y="0" width="${this.vbW}" height="${this.vbH}"
             preserveAspectRatio="xMidYMid slice" clip-path="url(#${this.id}-clip)" />
      <path class="cp-shadow" d="" fill="rgba(7, 10, 22, 0.38)" />
      <path class="cp-curl" d="" fill="url(#${this.id}-grad)" stroke="rgba(249,252,244,0.35)" stroke-width="1" />
    `;
    this.el.appendChild(svg);
    this.clipPath = svg.querySelector(`#${this.id}-clip path`);
    this.basePath = svg.querySelector('.cp-base');
    this.shadowPath = svg.querySelector('.cp-shadow');
    this.curlPath = svg.querySelector('.cp-curl');
  }

  render(fold) {
    const W = this.vbW;
    const H = this.vbH;
    const r = this.br;
    const f = Math.max(12, Math.min(fold, Math.min(W, H) * 0.42));

    // Cut bottom-right corner diagonally with slight paper curve
    const xCut = W - f;
    const yCut = H - f;
    const baseD = [
      `M ${r},0`,
      `L ${W - r},0 Q ${W},0 ${W},${r}`,
      `L ${W},${yCut}`,
      `Q ${W - f * 0.25},${H - f * 0.45} ${xCut},${H}`,
      `L ${r},${H} Q 0,${H} 0,${H - r}`,
      `L 0,${r} Q 0,0 ${r},0 Z`,
    ].join(' ');

    this.basePath.setAttribute('d', baseD);
    this.clipPath.setAttribute('d', baseD);

    // Folded-up curl triangle with organic rounded apex
    const apexX = W - f * 0.92;
    const apexY = H - f * 0.92;
    const curlD = [
      `M ${xCut},${H}`,
      `Q ${xCut + f * 0.08},${apexY + f * 0.14} ${apexX},${apexY}`,
      `Q ${apexX + f * 0.14},${yCut + f * 0.08} ${W},${yCut}`,
      `Q ${W - f * 0.32},${H - f * 0.36} ${xCut},${H} Z`,
    ].join(' ');

    const shadowD = [
      `M ${xCut - 8},${H}`,
      `L ${apexX - 7},${apexY - 4}`,
      `L ${W},${yCut - 8}`,
      `L ${W},${yCut}`,
      `Q ${W - f * 0.25},${H - f * 0.45} ${xCut},${H} Z`,
    ].join(' ');

    this.curlPath.setAttribute('d', curlD);
    this.shadowPath.setAttribute('d', shadowD);
  }

  animateTo(target) {
    this.target = target;
    if (prefersReducedMotion) {
      this.current = target;
      this.render(this.current);
      return;
    }
    if (this.raf) return;
    const tick = () => {
      const diff = this.target - this.current;
      this.current += diff * 0.16;
      this.render(this.current);
      if (Math.abs(diff) > 0.35) {
        this.raf = requestAnimationFrame(tick);
      } else {
        this.current = this.target;
        this.render(this.current);
        this.raf = null;
      }
    };
    this.raf = requestAnimationFrame(tick);
  }

  bind() {
    const host = this.el.closest('.peel-card, .hero-widget') || this.el;
    host.addEventListener('mouseenter', () => {
      this.hovering = true;
      this.animateTo(this.foldHover);
    });
    host.addEventListener('mouseleave', () => {
      this.hovering = false;
      this.animateTo(this.foldRest);
    });
    host.addEventListener('focusin', () => {
      this.hovering = true;
      this.animateTo(this.foldHover);
    });
    host.addEventListener('focusout', () => {
      this.hovering = false;
      this.animateTo(this.foldRest);
    });
  }
}

/* ==========================================================================
   EXP-02: Hero Carousel + SVG Stroke-Dashoffset Countdown Ring
   ========================================================================== */
function updateHeroSlideText(index) {
  const tape = TAPES[index];
  if (!tape) return;
  const kicker = document.getElementById('hero-slide-kicker');
  const title = document.getElementById('hero-slide-title');
  const counter = document.getElementById('hero-counter');
  if (kicker) kicker.textContent = currentLang === 'zh' ? tape.kickerZh : tape.kickerEn;
  if (title) title.textContent = currentLang === 'zh' ? tape.heroTitleZh : tape.heroTitleEn;
  if (counter) counter.textContent = `0${index + 1} / 03`;
}

function initHeroCarousel() {
  const slides = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');
  const nextCircle = document.querySelector('[data-ring-circle="next"]');
  const prevCircle = document.querySelector('[data-ring-circle="prev"]');
  if (!slides.length || !nextCircle || !prevCircle) return;

  const R = 22;
  const C = 2 * Math.PI * R;
  [nextCircle, prevCircle].forEach((circle) => {
    circle.style.strokeDasharray = `${C}`;
    circle.style.strokeDashoffset = `${C}`;
  });

  const DURATION = 6000;
  let elapsed = 0;
  let lastTs = performance.now();
  let paused = false;

  function goTo(index) {
    currentSlide = (index + 3) % 3;
    slides.forEach((s, i) => {
      s.classList.toggle('is-selected', i === currentSlide);
    });
    updateHeroSlideText(currentSlide);
    elapsed = 0;
    nextCircle.style.strokeDashoffset = `${C}`;
  }

  prevBtn?.addEventListener('click', () => goTo(currentSlide - 1));
  nextBtn?.addEventListener('click', () => goTo(currentSlide + 1));

  const stage = document.getElementById('hero-carousel');
  stage?.addEventListener('mouseenter', () => {
    paused = true;
  });
  stage?.addEventListener('mouseleave', () => {
    paused = false;
    lastTs = performance.now();
  });

  if (!prefersReducedMotion) {
    const loop = (ts) => {
      const dt = ts - lastTs;
      lastTs = ts;
      if (!paused) {
        elapsed += dt;
        const progress = Math.min(1, elapsed / DURATION);
        nextCircle.style.strokeDashoffset = `${C * (1 - progress)}`;
        if (elapsed >= DURATION) {
          goTo(currentSlide + 1);
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

/* ==========================================================================
   EXP-03 & EXP-04: Scroll Accent Morphing, Split Reveals, Torn Paper & Seal Peel
   ========================================================================== */
function initScrollChoreography() {
  const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
  const accentZones = Array.from(document.querySelectorAll('[data-accent-zone]'));
  const sealWrap = document.getElementById('footer-peel-seal');
  const tearSvgs = Array.from(document.querySelectorAll('[data-paper-tear] svg'));

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add('is-inview'));
    if (sealWrap) sealWrap.style.setProperty('--peel-progress', '1');
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );
  reveals.forEach((el) => io.observe(el));

  let pointerShift = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      pointerShift = nx * 14;
    },
    { passive: true }
  );

  const onScroll = () => {
    const midY = window.innerHeight * 0.45;
    for (const zone of accentZones) {
      const rect = zone.getBoundingClientRect();
      if (rect.top <= midY && rect.bottom >= midY) {
        const accent = zone.getAttribute('data-accent-zone');
        if (accent && document.documentElement.dataset.accent !== accent) {
          document.documentElement.dataset.accent = accent;
        }
        break;
      }
    }

    if (sealWrap) {
      const rect = sealWrap.getBoundingClientRect();
      const p = Math.max(0.05, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.55)));
      sealWrap.style.setProperty('--peel-progress', p.toFixed(3));
    }

    tearSvgs.forEach((svg, idx) => {
      const rect = svg.getBoundingClientRect();
      const norm = (rect.top / window.innerHeight - 0.5) * 16;
      const dir = idx % 2 === 0 ? 1 : -1;
      svg.style.transform = `translate3d(${(norm * dir + pointerShift).toFixed(1)}px, 0, 0)`;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   EXP-04B: Pointer-Following Hover-Float Tactile Stickers
   ========================================================================== */
function initHoverFloat() {
  if (isTouchDevice || prefersReducedMotion) return;
  const badge = document.getElementById('hover-float-badge');
  const label = document.getElementById('hover-float-label');
  const targets = document.querySelectorAll('[data-hover-float]');
  if (!badge || !label || !targets.length) return;

  let curX = 0;
  let curY = 0;
  let targetX = 0;
  let targetY = 0;
  let prevX = 0;
  let tilt = 0;
  let active = false;
  let raf = null;

  const loop = () => {
    curX += (targetX - curX) * 0.22;
    curY += (targetY - curY) * 0.22;
    const vx = targetX - prevX;
    prevX = targetX;
    const desiredTilt = Math.max(-14, Math.min(14, vx * 0.55));
    tilt += (desiredTilt - tilt) * 0.2;
    badge.style.transform = `translate3d(${curX}px, ${curY - 58}px, 0) translateX(-50%) rotate(${tilt.toFixed(2)}deg)`;
    if (active) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  };

  targets.forEach((t) => {
    t.addEventListener('pointerenter', (e) => {
      const mode = t.getAttribute('data-hover-float');
      label.textContent = mode === 'wave' ? '78°13′N LOG' : '-18 dBFS LIVE';
      targetX = e.clientX;
      targetY = e.clientY;
      curX = targetX;
      curY = targetY;
      prevX = targetX;
      active = true;
      badge.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    t.addEventListener('pointermove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });
    t.addEventListener('pointerleave', () => {
      active = false;
      badge.classList.remove('is-visible');
    });
  });
}

/* ==========================================================================
   Web Audio Procedural Field Texture Synthesizer + Tape Drawer
   ========================================================================== */
let audioCtx = null;
let audioNodes = [];
let audioRunning = false;
let activeSynthMode = 'glacier';
let waveRaf = null;

function stopFieldAudio() {
  audioNodes.forEach((n) => {
    try {
      n.stop?.();
      n.disconnect?.();
    } catch {
      /* ignore already stopped node */
    }
  });
  audioNodes = [];
  audioRunning = false;
  if (waveRaf) {
    cancelAnimationFrame(waveRaf);
    waveRaf = null;
  }
  const btn = document.getElementById('audio-toggle-btn');
  const status = document.getElementById('audio-status-text');
  if (btn) btn.textContent = currentLang === 'zh' ? '试听声景纹理' : 'Play Texture';
  if (status) status.textContent = I18N[currentLang]['drawer.ready'];
}

function startFieldAudio(mode) {
  stopFieldAudio();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  // Filtered noise bed tailored per field environment
  const bufferSize = audioCtx.sampleRate * 2;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const out = noiseBuffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.04 * white) / 1.04;
    out[i] = last * 2.8;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const filter = audioCtx.createBiquadFilter();
  filter.type = mode === 'wind' ? 'bandpass' : 'lowpass';
  filter.frequency.value = mode === 'glacier' ? 210 : mode === 'rain' ? 1400 : mode === 'wind' ? 480 : 640;
  filter.Q.value = mode === 'wind' ? 3.2 : 1.1;

  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = mode === 'wind' ? 0.25 : 0.14;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = mode === 'wind' ? 220 : 90;
  lfo.connect(lfoGain).connect(filter.frequency);

  const master = audioCtx.createGain();
  master.gain.value = 0.24;

  noise.connect(filter).connect(master).connect(audioCtx.destination);
  noise.start();
  lfo.start();
  audioNodes = [noise, lfo, lfoGain, filter, master];
  audioRunning = true;

  const btn = document.getElementById('audio-toggle-btn');
  const status = document.getElementById('audio-status-text');
  if (btn) btn.textContent = currentLang === 'zh' ? '停止试听' : 'Stop Texture';
  if (status) status.textContent = I18N[currentLang]['drawer.playing'];
  drawWave();
}

function drawWave() {
  const canvas = document.getElementById('audio-wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let phase = 0;
  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#ff9bb4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const amp = audioRunning ? 16 : 3;
    for (let x = 0; x <= canvas.width; x += 6) {
      const y =
        canvas.height / 2 +
        Math.sin(x * 0.035 + phase) * amp * Math.cos(x * 0.012 - phase * 0.4) +
        (audioRunning ? (Math.random() - 0.5) * 4 : 0);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    phase += 0.09;
    if (audioRunning) waveRaf = requestAnimationFrame(render);
  };
  render();
}

function openTapeDrawer(index) {
  const tape = TAPES[Number(index)] || TAPES[0];
  activeSynthMode = tape.synthMode;
  stopFieldAudio();
  drawWave();

  const drawer = document.getElementById('tape-drawer');
  document.getElementById('drawer-kicker').textContent = currentLang === 'zh' ? tape.kickerZh : tape.kickerEn;
  document.getElementById('drawer-title').textContent = currentLang === 'zh' ? tape.titleZh : tape.titleEn;
  document.getElementById('drawer-desc').textContent = currentLang === 'zh' ? tape.descZh : tape.descEn;
  document.getElementById('drawer-img').src = tape.image;
  document.getElementById('drawer-coords').textContent = tape.coords;
  document.getElementById('drawer-rig').textContent = currentLang === 'zh' ? tape.rigZh : tape.rigEn;
  document.getElementById('drawer-stock').textContent = tape.stock;

  drawer.classList.remove('hidden');
  drawer.classList.add('flex');
}

function closeTapeDrawer() {
  stopFieldAudio();
  const drawer = document.getElementById('tape-drawer');
  drawer.classList.add('hidden');
  drawer.classList.remove('flex');
}

function openCommissionModal() {
  const modal = document.getElementById('commission-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCommissionModal() {
  const modal = document.getElementById('commission-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-peel-card]').forEach((el, idx) => new PeelCard(el, idx));

  initHeroCarousel();
  initScrollChoreography();
  initHoverFloat();
  applyLanguage(currentLang);
  drawWave();

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });
  document.getElementById('lang-toggle-footer')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });

  document.querySelectorAll('[data-open-tape]').forEach((trigger) => {
    trigger.addEventListener('click', () => openTapeDrawer(trigger.getAttribute('data-open-tape')));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTapeDrawer(trigger.getAttribute('data-open-tape'));
      }
    });
  });

  document.getElementById('drawer-close-btn')?.addEventListener('click', closeTapeDrawer);
  document.getElementById('tape-drawer')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeTapeDrawer();
  });
  document.getElementById('audio-toggle-btn')?.addEventListener('click', () => {
    if (audioRunning) stopFieldAudio();
    else startFieldAudio(activeSynthMode);
  });

  document.getElementById('open-commission-btn')?.addEventListener('click', openCommissionModal);
  document.getElementById('open-commission-btn-2')?.addEventListener('click', openCommissionModal);
  document.getElementById('footer-commission-link')?.addEventListener('click', openCommissionModal);
  document.getElementById('commission-close-btn')?.addEventListener('click', closeCommissionModal);
  document.getElementById('commission-cancel-btn')?.addEventListener('click', closeCommissionModal);
  document.getElementById('commission-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCommissionModal();
  });

  document.getElementById('commission-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('commission-feedback');
    const name = document.getElementById('comm-name')?.value?.trim() || 'Guest';
    feedback.textContent =
      currentLang === 'zh'
        ? `已登记 ${name} 的拾音简报，京都工作室将在 24 小时内回传档期与样本轨单。`
        : `Brief logged for ${name}. Our Kyoto vault engineers will reply within 24 hours with stem samples.`;
    feedback.classList.remove('hidden');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTapeDrawer();
      closeCommissionModal();
    }
  });
});
