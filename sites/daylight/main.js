/* ==========================================================================
   SOLARIUM CHRONO — Interactive Mechanics & Bilingual Engine
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const I18N = {
  en: {
    brand: 'Solarium',
    'nav.manifesto': 'Manifesto',
    'nav.optics': 'Paper Dial',
    'nav.circadian': 'Circadian',
    'nav.charter': 'Charter',
    'nav.cta': 'Reserve C-01',
    'hero.meta1': 'Model C-01',
    'hero.meta2': 'Zero Blue Light',
    'hero.meta3': '6-Month Solar Reserve',
    'hero.title': 'The clock, de-invented.',
    'hero.sub': 'Meet Solarium C-01. A quiet solar-reflective desk chronometer and solid brass acoustic chime built for deep studio work.',
    'hero.cta': 'Reserve Edition C-01',
    'hero.secondary': 'Explore Paper Dial',
    'mani.pre': 'We refuse to accept a future where knowing the hour means staring into',
    'mani.word': 'pinging',
    'mani.post': 'screens that steal our mornings.',
    'mani.hint': 'Hover or click the underlined word above to see the notification clutter Solarium leaves behind.',
    'mani.intro1': 'Introducing',
    'mani.intro2': '— a gentler instrument for attention.',
    'optics.kicker': 'Reflective Paper Faceplate',
    'optics.title': 'Sunlit crispness by day, zero-blue amber at dusk.',
    'optics.body': 'Our micro-textured ceramic dial reflects ambient window sunlight with zero emissive glare. After sunset, drag the dial illumination to pure 2100K campfire amber—protecting natural melatonin.',
    'slider.day': 'Morning Sunlit Paper',
    'slider.night': 'Campfire Amber',
    'pil1.t': 'Silent Sweep',
    'pil1.d': '60Hz continuous gear train with zero audible ticking.',
    'pil2.t': 'PWM-Free Light',
    'pil2.d': 'Analog constant-current LED eliminates eye fatigue.',
    'pil3.t': 'Brass Acoustic',
    'pil3.d': 'Optional gentle single-strike chime for studio sessions.',
    'night.kicker': 'Goodbye Blue Light',
    'night.title': 'Pure amber after dusk. In sync with sleep.',
    'night.body': 'Even night-mode smartphones emit sharp 450nm wavelengths that suppress melatonin. Solarium emits strictly 590nm–630nm campfire amber—letting your studio wind down naturally.',
    'spec.solarium': 'Solarium 2100K Amber',
    'spec.phone': 'Typical Night-Mode Screen',
    'quotes.title': 'What studios are saying',
    'q1.body': '“Replacing my studio phone timer with C-01 cut late-night screen checking in half during our autumn architecture book layout.”',
    'q2.body': '“In bright south-facing light the paper dial reads like ink on stone. At midnight the amber glow never jars your eyes.”',
    'q3.body': '“Zero apps, zero firmware updates—just brass, anodized aluminum, and an honest forty-five-minute chime.”',
    'charter.kicker': 'Public Craft Charter',
    'charter.title': 'Built to outlast attention cycles.',
    'charter.p1': 'Most modern hardware fails us not because engineers lack care, but because the business model rewards distraction, subscriptions, and planned obsolescence.',
    'charter.p2': 'Solarium is chartered as a long-horizon craft workshop: user-serviceable quartz solar cells, machined brass chime bridges, and zero wireless radios inside your quiet spaces.',
    'glance.title': 'C-01 at a glance',
    'g1.k': 'Dial',
    'g1.v': 'Reflective Ceramic Paper',
    'g2.k': 'Night Light',
    'g2.v': 'Zero-Blue 2100K Amber',
    'g3.k': 'Chime',
    'g3.v': 'Machined Solid Brass Rod',
    'g4.k': 'Power',
    'g4.v': 'Solar Cell (180-Day Dark)',
    'g5.k': 'Batch Lead',
    'modal.title': 'Configure Your Solarium C-01',
    'form.finish': 'Chassis Finish',
    'form.f1': 'Raw Brushed Aluminum',
    'form.f2': 'Obsidian Anodized',
    'form.email': 'Dispatch Notification Email',
    'form.price': 'Batch Allocation',
    'form.confirm': 'Confirm Allocation',
  },
  zh: {
    brand: '暮光时计 Solarium',
    'nav.manifesto': '宣言',
    'nav.optics': '纸感表盘',
    'nav.circadian': '昼夜光谱',
    'nav.charter': '工艺宪章',
    'nav.cta': '预订 C-01',
    'hero.meta1': 'C-01 桌面时计',
    'hero.meta2': '零蓝光光谱',
    'hero.meta3': '180 天太阳能续航',
    'hero.title': '重新退化，做一块安静的钟。',
    'hero.sub': '认识 Solarium C-01：采用自然光反射纸感陶瓷表盘与实心黄铜报时音梁，为深度专注工作室而生。',
    'hero.cta': '预订首版 C-01',
    'hero.secondary': '试玩纸感调光表盘',
    'mani.pre': '我们拒绝接受这样一个未来：仅仅为了看一眼时间，却不得不直视不断发出',
    'mani.word': '催促',
    'mani.post': '红点的发光屏幕。',
    'mani.hint': '悬停或点击上方带虚线的词，看看我们希望替你剥离的屏幕弹窗喧嚣。',
    'mani.intro1': '为你呈现',
    'mani.intro2': '—— 一件更温柔的时间器物。',
    'optics.kicker': '反射式陶瓷纸感盘面',
    'optics.title': '日光下清晰如纸，暮色里只留暖琥珀。',
    'optics.body': '微肌理陶瓷盘面像真实棉纸般漫反射窗边日光，毫不刺眼；入夜后向右拖动下方滑块，体验纯正 2100K 篝火琥珀夜光——零蓝光守护褪黑素分泌。',
    'slider.day': '清晨日光纸盘',
    'slider.night': '纯正篝火琥珀',
    'pil1.t': '60Hz 静音扫秒',
    'pil1.d': '连续平滑步进齿轮组，贴近桌边亦无咔嗒噪响。',
    'pil2.t': '零频闪恒流光',
    'pil2.d': '模拟直流驱动无 PWM 调制波纹，久看不累眼。',
    'pil3.t': '实心黄铜敲钟',
    'pil3.d': '可选 45 分钟专注周期轻敲一声，不打断心流。',
    'night.kicker': '告别 450nm 蓝光波峰',
    'night.title': '暮色之后只亮纯琥珀，顺应人体节律。',
    'night.body': '哪怕开启手机夜间模式，背光模组依旧残留大量刺激清醒的短波蓝光。Solarium 严格将光谱锁定在 590–630nm 暖琥珀区间。',
    'spec.solarium': 'Solarium 2100K 暖琥珀',
    'spec.phone': '常规手机夜间模式',
    'quotes.title': '来自工作室与创作者的反馈',
    'q1.body': '“把工作台计时器换成 C-01 后，秋天赶建筑画册排版期间，我睡前看手机的次数少了一半。”',
    'q2.body': '“正午朝南窗台阳光直射下，它的盘面像石刻水墨一样清晰；半夜醒来余光也绝不晃眼。”',
    'q3.body': '“不用配对 App，没有固件推送——只有拉丝铝、实心黄铜和准时轻响的 45 分钟提示音。”',
    'charter.kicker': '长期主义工艺宪章',
    'charter.title': '比流行周期更长久的结构承诺。',
    'charter.p1': '当代电子硬件让人精疲力竭，往往不是工程师不够用心，而是商业模式奖励弹窗争夺与计划报废。',
    'charter.p2': 'Solarium 坚持小批量实体工艺原则：可自主更换的太阳能锂钛储能、手工校准黄铜音梁，以及书桌内零无线电射频。',
    'glance.title': 'C-01 核心参数一览',
    'g1.k': '表盘材质',
    'g1.v': '漫反射陶瓷纸感盘面',
    'g2.k': '夜光光谱',
    'g2.v': '零蓝光 2100K 暖琥珀',
    'g3.k': '报时机构',
    'g3.v': '整块 CNC 黄铜音锤',
    'g4.k': '供能系统',
    'g4.v': '隐形光伏（暗室续航半年）',
    'g5.k': '发货周期',
    'modal.title': '配置你的 Solarium C-01',
    'form.finish': '机身表面工艺',
    'form.f1': '原色拉丝航空铝',
    'form.f2': '曜石黑阳极氧化',
    'form.email': '配额通知邮箱',
    'form.price': '批次预订定金 / 全款',
    'form.confirm': '锁定本批次配额',
  },
};

let currentLang = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let selectedFinish = 'Raw Aluminum';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (k && dict[k]) el.textContent = dict[k];
  });
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中文';
  updateDialAmbience(Number(document.getElementById('amber-slider')?.value || 20));
}

/* ==========================================================================
   EXP-02: Ambient Light Slider -> Paper Reflectance to Pure Campfire Amber
   ========================================================================== */
function updateDialAmbience(val) {
  const stage = document.getElementById('dial-preview-stage');
  const face = document.getElementById('dial-face');
  const hourHand = document.getElementById('hand-hour');
  const minHand = document.getElementById('hand-min');
  const kelvinEl = document.getElementById('kelvin-readout');
  const readoutEl = document.getElementById('dial-time-readout');
  if (!stage || !face || !hourHand || !minHand) return;

  const t = Math.max(0, Math.min(1, val / 100));
  const isAmberNight = t > 0.45;

  if (isAmberNight) {
    stage.style.backgroundColor = '#18190f';
    stage.style.color = '#faf5f2';
    stage.style.boxShadow = `0 24px 60px rgba(255, 157, 0, ${(t * 0.25).toFixed(2)})`;
    face.style.backgroundColor = '#1f2014';
    face.style.borderColor = `rgba(255, 157, 0, ${(0.35 + t * 0.55).toFixed(2)})`;
    face.style.boxShadow = `inset 0 0 38px rgba(255, 157, 0, ${(t * 0.32).toFixed(2)}), 0 0 28px rgba(255, 157, 0, ${(t * 0.22).toFixed(2)})`;
    hourHand.style.backgroundColor = '#ff9d00';
    minHand.style.backgroundColor = '#ff9d00';
  } else {
    stage.style.backgroundColor = '#faf5f2';
    stage.style.color = '#18190f';
    stage.style.boxShadow = '0 18px 40px rgba(24, 25, 15, 0.08)';
    face.style.backgroundColor = '#faf5f2';
    face.style.borderColor = 'rgba(24, 25, 15, 0.78)';
    face.style.boxShadow = 'none';
    hourHand.style.backgroundColor = '#18190f';
    minHand.style.backgroundColor = '#18190f';
  }

  const kelvin = Math.round(5600 - t * 3500);
  if (kelvinEl) kelvinEl.textContent = `${kelvin}K ${isAmberNight ? 'Campfire' : 'Matte'}`;
  if (readoutEl) {
    const modeLabel =
      currentLang === 'zh'
        ? isAmberNight
          ? '2100K 篝火零蓝光模式'
          : '日光漫反射纸盘模式'
        : isAmberNight
          ? 'ZERO-BLUE CAMPFIRE AMBER'
          : 'PAPER REFLECTANCE';
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    readoutEl.textContent = `${hh}:${mm}:${ss} · ${modeLabel}`;
  }
}

function startLiveClockHands() {
  const hourHand = document.getElementById('hand-hour');
  const minHand = document.getElementById('hand-min');
  const secHand = document.getElementById('hand-sec');
  if (!hourHand || !minHand || !secHand) return;

  const tick = () => {
    const now = new Date();
    const ms = now.getMilliseconds();
    const sec = now.getSeconds() + (prefersReducedMotion ? 0 : ms / 1000);
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    hourHand.style.transform = `translateX(-50%) rotate(${hr * 30}deg)`;
    minHand.style.transform = `translateX(-50%) rotate(${min * 6}deg)`;
    secHand.style.transform = `translateX(-50%) rotate(${sec * 6}deg)`;

    if (!prefersReducedMotion) requestAnimationFrame(tick);
  };
  tick();
  if (prefersReducedMotion) setInterval(tick, 1000);
}

/* ==========================================================================
   EXP-03: Section Index Rail Observer
   ========================================================================== */
function initIndexRail() {
  const sections = Array.from(document.querySelectorAll('[data-rail-section]'));
  const links = Array.from(document.querySelectorAll('[data-rail-target]'));
  if (!sections.length || !links.length) return;

  const onScroll = () => {
    const midY = window.innerHeight * 0.45;
    let activeId = sections[0].getAttribute('data-rail-section');
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= midY && r.bottom >= midY) {
        activeId = sec.getAttribute('data-rail-section');
        break;
      }
    }
    links.forEach((l) => {
      l.classList.toggle('is-active', l.getAttribute('data-rail-target') === activeId);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function openReserveModal() {
  const m = document.getElementById('reserve-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeReserveModal() {
  const m = document.getElementById('reserve-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  startLiveClockHands();
  initIndexRail();

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });
  document.getElementById('lang-toggle-footer')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });

  // EXP-01: Interactive Distraction Word Burst
  const noiseWord = document.getElementById('distracting-word');
  noiseWord?.addEventListener('mouseenter', () => noiseWord.classList.add('is-active'));
  noiseWord?.addEventListener('mouseleave', () => noiseWord.classList.remove('is-active'));
  noiseWord?.addEventListener('click', () => noiseWord.classList.toggle('is-active'));
  noiseWord?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      noiseWord.classList.toggle('is-active');
    }
  });

  // EXP-02: Ambient Light Slider
  document.getElementById('amber-slider')?.addEventListener('input', (e) => {
    updateDialAmbience(Number(e.target.value));
  });

  // Reserve Modal
  document.getElementById('open-reserve-btn')?.addEventListener('click', openReserveModal);
  document.getElementById('hero-reserve-btn')?.addEventListener('click', openReserveModal);
  document.getElementById('charter-reserve-btn')?.addEventListener('click', openReserveModal);
  document.getElementById('reserve-close-btn')?.addEventListener('click', closeReserveModal);
  document.getElementById('reserve-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeReserveModal();
  });

  document.querySelectorAll('.finish-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedFinish = btn.getAttribute('data-finish');
      document.querySelectorAll('.finish-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('border-2', active);
        b.classList.toggle('border-[#18190f]', active);
        b.classList.toggle('border-[#18190f]/20', !active);
      });
    });
  });

  document.getElementById('reserve-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('res-email')?.value?.trim();
    const fb = document.getElementById('reserve-feedback');
    fb.textContent =
      currentLang === 'zh'
        ? `已为 ${email} 锁定 ${selectedFinish} 版 C-01 配额（批号 #B04）。`
        : `Batch #04 allocation confirmed for ${email} (${selectedFinish}).`;
    fb.classList.remove('hidden');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeReserveModal();
  });
});
