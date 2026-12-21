/* NIGHTBREEZE · 晚风留声 — Interactive Stage & Scroll Choreography */
(() => {
  'use strict';

  const header = document.getElementById('siteHeader');
  const langToggle = document.getElementById('langToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const reelSection = document.getElementById('reel');
  const reelFrame = document.getElementById('reelFrame');
  const reelScrim = document.getElementById('reelScrim');
  const reelManifesto = document.getElementById('reelManifesto');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');

  const spotlightSlides = Array.from(document.querySelectorAll('.spotlight-slide'));
  const spotlightDots = Array.from(document.querySelectorAll('.spotlight-dot'));
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightCaption = document.getElementById('spotlightCaption');
  const spotlightMeta = document.getElementById('spotlightMeta');
  const spotlightNextBtn = document.getElementById('spotlightNextBtn');
  const spotlightNextThumb = document.getElementById('spotlightNextThumb');
  const spotlightNextTitle = document.getElementById('spotlightNextTitle');
  const spotlightNextMeta = document.getElementById('spotlightNextMeta');

  const accordionItems = Array.from(document.querySelectorAll('.pillar-item'));
  const sealBtns = Array.from(document.querySelectorAll('.seal-btn'));
  const testimonialQuote = document.getElementById('testimonialQuote');
  const testimonialAuthor = document.getElementById('testimonialAuthor');

  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bookingDrawer = document.getElementById('bookingDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerTabs = Array.from(document.querySelectorAll('.drawer-tab'));
  const bookingFields = document.getElementById('bookingFields');
  const clubFields = document.getElementById('clubFields');
  const bookingForm = document.getElementById('bookingForm');
  const formError = document.getElementById('formError');
  const submitDrawerBtn = document.getElementById('submitDrawerBtn');
  const ticketReceipt = document.getElementById('ticketReceipt');
  const receiptId = document.getElementById('receiptId');
  const receiptHeading = document.getElementById('receiptHeading');
  const receiptDetails = document.getElementById('receiptDetails');
  const resetDrawerBtn = document.getElementById('resetDrawerBtn');

  const footerReelDeck = document.getElementById('footerReelDeck');
  const footerReelCards = Array.from(document.querySelectorAll('.footer-reel-card'));
  const footerReelDots = Array.from(document.querySelectorAll('.reel-dot'));
  const reelPrevBtn = document.getElementById('reelPrevBtn');
  const reelNextBtn = document.getElementById('reelNextBtn');
  const previewModal = document.getElementById('previewModal');
  const previewModalImg = document.getElementById('previewModalImg');
  const previewModalTitle = document.getElementById('previewModalTitle');
  const previewModalDesc = document.getElementById('previewModalDesc');
  const closePreviewBtn = document.getElementById('closePreviewBtn');

  let currentLang = 'zh';
  let activeDrawerTab = 'booking';
  let selectedSpace = '黑胶听音厅';
  let selectedPlan = '月度会籍 · ¥380/月';
  let currentSlide = 0;

  /* ---------- Spotlight & Testimonial Data ---------- */
  const PROGRAMS = [
    {
      title: 'BLUE NOTE',
      zhCaption: '1959 蓝调经典无扩声三重奏之夜',
      zhMeta: '周五 21:00 · B1 现场厅 · 仅剩 7 席',
      zhNext: '下一场 · 周五爵士现场',
      enCaption: '1959 Unamplified Blue Note Trio Night',
      enMeta: 'Fri 21:00 · B1 Live Room · 7 seats left',
      enNext: 'Next · Friday Jazz Trio',
      thumb: '/src/assets/images/nightbreeze_spotlight_jazz_1797874444582.jpg',
    },
    {
      title: 'MIDNIGHT',
      zhCaption: '雨夜东京 City Pop 黑胶接力专场',
      zhMeta: '周六 20:30 · 1F 听音厅 · 开放预约',
      zhNext: '下一场 · 周六黑胶专场',
      enCaption: 'Rainy Tokyo City Pop Vinyl Relay',
      enMeta: 'Sat 20:30 · 1F Vinyl Lounge · Open',
      enNext: 'Next · Saturday Vinyl Set',
      thumb: '/src/assets/images/nightbreeze_spotlight_citypop_1797874468218.jpg',
    },
    {
      title: 'REEL 35',
      zhCaption: '独立胶片修复展映与导演映后谈',
      zhMeta: '周日 19:30 · 2F 放映室 · 28 席限额',
      zhNext: '下一场 · 周日 35mm 修复场',
      enCaption: 'Restored 35mm Indie Screening & Q&A',
      enMeta: 'Sun 19:30 · 2F Screening Room · 28 seats',
      enNext: 'Next · Sunday 35mm Screening',
      thumb: '/src/assets/images/nightbreeze_spotlight_reel_1797874466898.jpg',
    },
  ];

  const QUOTES = [
    {
      zh: '“把黑胶当成家具装饰的店很多，但真正把声学混响压到 0.45 秒、还允许你安静听完一整面 B 面的，全城也就晚风。”',
      zhAuthor: '林砚 · 爵士乐评人与唱片藏家',
      en: '"Plenty of bars use vinyl as wallpaper. Nightbreeze actually tunes the room to 0.45s reverb and lets Side B finish in peace."',
      enAuthor: 'Lin Yan · Jazz Critic & Collector',
    },
    {
      zh: '“在上海很少有一家空间愿意把灯光压到这么柔、把声音调到这么厚。每次映后谈结束下楼点一杯烟熏伯爵，总能像翻完一本旧画册那样平静。”',
      zhAuthor: '周明远 · 独立纪录片导演',
      en: '"Rarely does a Shanghai room dim the tungsten this softly and let the horn speakers breathe this warmly after a screening."',
      enAuthor: 'Zhou Mingyuan · Documentary Director',
    },
    {
      zh: '“下午带笔记本听黑胶喝手冲，晚上不用换场地直接切换特调与 35mm 放映，像拥有了一间离家很近的私家客厅。”',
      zhAuthor: '陈琪 · 咖啡烘焙师与年度会员',
      en: '"Pour-over coffee and crate digging in the afternoon, seamless cocktails and 35mm film at night—it feels like my second living room."',
      enAuthor: 'Chen Qi · Coffee Roaster & Annual Member',
    },
  ];

  const I18N = {
    en: {
      nav_exp: 'Experiences',
      nav_origin: 'Story',
      nav_program: 'Program',
      nav_rules: 'House Rules',
      nav_club: 'Club',
      nav_book: 'Reserve',
      hero_meta: 'SHANGHAI · 148 FUXING RD · 14:00–02:00',
      hero_l1: 'Real acoustics.',
      hero_l2: 'Live tonight.',
      hero_l3: 'Analog warmth.',
      hero_sub: '12,000+ first-press vinyl records, a 28-seat 35mm velvet screening room, strictly capped at 65 guests nightly.',
      hero_cta: 'Book Tonight',
      hero_prog: 'Weekly Program →',
      reel_p1: 'From first-press vinyl and seasonal pours to restored 35mm prints, every evening is tuned for people who want to ',
      reel_script: 'slow down',
      reel_p2: ' and hear the whole album through.',
      sound_btn: 'Ambient Vinyl',
      stack_kicker: 'Tonight',
      stack_title: 'Four Spaces',
      stack_desc: 'Afternoon coffee and crate digging, late-night jazz selectors, and a velvet screening room—three acoustically isolated floors.',
      stack_cta: 'Check Seats',
      meta_hours_l: 'Hours',
      meta_cap_l: 'Capacity',
      meta_cap_v: '65 Seats · Reserved',
      c1_t: 'Vinyl Lounge',
      c1_d: '12,000+ first-press LPs driven by classic horn speakers and tube amps. Full-side listening requests welcome.',
      c2_t: '35mm Screening',
      c2_d: '28 tiered velvet seats showing restored independent films nightly at 20:30 with guest Q&As.',
      c3_t: 'Analog Bar',
      c3_d: 'Twelve signature pours inspired by tonight’s record mood, seasonal citrus, hojicha, and peated whisky.',
      c4_t: 'Live Sessions',
      c4_d: 'Weekend unamplified jazz trios and back-to-back vinyl selectors in an intimate acoustic room.',
      origin_h1: 'From a 38㎡ lane-house record room to a three-story ',
      origin_h2: 'listening sanctuary.',
      origin_p: 'Founded in 2019 by three film and vinyl obsessives with 1,800 personal records. Six years on—no algorithm playlists, no loud TVs, just pure sound and real conversation.',
      stat_lp: 'Vinyl Archive',
      stat_seat: 'Cinema Seats',
      stat_show: 'Live Nights / Yr',
      origin_cta: 'Explore Club',
      spot_kicker: 'Featured',
      spot_cta: 'Lock Seats',
      p1_q: 'Why listen at Nightbreeze',
      p1_a: 'Acoustically treated to 0.45s decay—deep warmth without harsh volume, so conversations stay effortless right beside the horns.',
      p2_q: 'Strict cap · Never overcrowded',
      p2_a: 'We never oversell standing tickets. Each evening caps at 65 seated guests so every chair keeps proper acoustic focus and breathing room.',
      p3_q: 'Full-album requests & lending',
      p3_a: 'Browse our archive indexed by pressing, label, and mood. Members borrow up to two first-press LPs per month.',
      p4_q: 'Daytime coffee · Late-night cinema',
      p4_a: 'Open 14:00–18:00 for pour-over coffee, headphone corners, and crate swaps; warm tungsten dims down at 18:30 for cocktails and film.',
      club_kicker: 'NIGHTBREEZE CLUB · 120 MEMBERS MAX',
      club_title: 'Where sound, film & flavor meet.',
      club_desc: '¥380/month buys two unhurried evenings a month—with private bottle lockers and priority LP borrowing.',
      club_p1: '2 monthly tickets for the 35mm screening room',
      club_p2: 'Priority vinyl borrowing from 12,000+ records',
      club_p3: 'Zero corkage, private locker & 48h early seat holds',
      club_cta: 'Join the Club',
      foot_l1: 'What’s spinning this weekend?',
      foot_l2: 'Stay until ',
      foot_script: 'last call',
      foot_l3: '.',
      foot_cta: 'Reserve Now',
      reel_hint: 'Drag to flip · Click card to preview',
    },
  };

  const FOOTER_REELS = [
    {
      img: '/src/assets/images/nightbreeze_reel_turntable_1797874444957.jpg',
      zhTag: '01 / 1F VINYL · 01:42',
      zhTitle: '黄铜唱臂与黑胶声场',
      zhDesc: '12,000+ 张头版实体唱片，电子管后级与号角音箱直推。开启「环境黑胶」可同步试听。',
      enTag: '01 / 1F VINYL · 01:42',
      enTitle: 'Brass Tonearm & Analog Stage',
      enDesc: '12,000+ first-press LPs driven by tube amps and horn speakers. Toggle Ambient Vinyl for live warmth.',
    },
    {
      img: '/src/assets/images/nightbreeze_spotlight_jazz_1797874444582.jpg',
      zhTag: '02 / B1 LIVE · 02:18',
      zhTitle: '周五蓝调无扩声三重奏',
      zhDesc: '周五至周日 B1 原声现场厅，混响控制在 0.45s，零距离听见指尖拨弦与呼吸。',
      enTag: '02 / B1 LIVE · 02:18',
      enTitle: 'Friday Unamplified Jazz Trio',
      enDesc: 'Intimate acoustic sessions Fri–Sun in our B1 room tuned to 0.45s decay.',
    },
    {
      img: '/src/assets/images/nightbreeze_card_screening_1797874445700.jpg',
      zhTag: '03 / 2F CINEMA · 01:55',
      zhTitle: '28 席 35mm 私享放映室',
      zhDesc: '弧形丝绒阶梯座，每晚 20:30 独立修复电影放映，周末附导演映后对谈。',
      enTag: '03 / 2F CINEMA · 01:55',
      enTitle: '28-Seat 35mm Velvet Cinema',
      enDesc: 'Tiered velvet seating screening restored indie prints nightly at 20:30 with guest Q&As.',
    },
    {
      img: '/src/assets/images/nightbreeze_card_cocktail_1797874444576.jpg',
      zhTag: '04 / 1F BAR · 00:58',
      zhTitle: '按唱片调制的特调酒单',
      zhDesc: '随当晚播放调性与季节柑橘、焙茶、泥煤威士忌打造的 12 款限定风味。',
      enTag: '04 / 1F BAR · 00:58',
      enTitle: 'Record-Paired Cocktails',
      enDesc: 'Twelve signature pours tuned to tonight’s vinyl mood with seasonal citrus and peated whisky.',
    },
  ];

  const zhOriginals = new Map();
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    zhOriginals.set(el.dataset.i18n, el.textContent);
  });

  /* ---------- 1. Adaptive Contrast Header & Scroll Choreography ---------- */
  const drawPaths = Array.from(document.querySelectorAll('.scroll-draw-path')).map((path) => {
    const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 600;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    return {path, len};
  });

  const themeBands = Array.from(document.querySelectorAll('[data-header-theme]'));

  let ticking = false;
  function updateOnScroll() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 900;

    // Header scrolled state & light/dark polarity tracking
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
      const probeY = Math.max(24, Math.round((header.offsetHeight || 64) * 0.5));
      let activeTheme = 'dark';
      for (let i = themeBands.length - 1; i >= 0; i--) {
        const band = themeBands[i];
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeTheme = band.dataset.headerTheme || 'dark';
          break;
        }
      }
      header.classList.toggle('is-light', activeTheme === 'light');
      header.classList.toggle('is-dark', activeTheme !== 'light');
    }

    // S2 Scroll-expanding showcase reel (desktop only)
    if (reelSection && reelFrame && reelScrim && reelManifesto && window.innerWidth > 960) {
      const rect = reelSection.getBoundingClientRect();
      const maxScroll = Math.max(1, reelSection.offsetHeight - vh);
      const progress = Math.min(1, Math.max(0, -rect.top / maxScroll));

      const scale = 0.88 + progress * 0.12;
      const wPct = 74 + progress * 26;
      const hVh = 66 + progress * 34;
      const rad = Math.max(0, 18 * (1 - progress * 1.4));

      reelFrame.style.width = `min(${wPct.toFixed(2)}vw, ${progress > 0.82 ? 100 : 1440}px)`;
      reelFrame.style.width = progress > 0.65 ? `${wPct.toFixed(2)}vw` : `min(${wPct.toFixed(2)}vw, 1340px)`;
      reelFrame.style.height = `${hVh.toFixed(2)}vh`;
      reelFrame.style.borderRadius = `${rad.toFixed(1)}px`;
      reelFrame.style.transform = `scale(${scale.toFixed(3)})`;

      const scrimAlpha = 0.24 + Math.min(1, progress * 1.25) * 0.48;
      reelScrim.style.background = `rgba(24, 19, 16, ${scrimAlpha.toFixed(3)})`;

      const textProgress = Math.min(1, Math.max(0, (progress - 0.22) / 0.45));
      reelManifesto.style.opacity = `${textProgress.toFixed(3)}`;
      reelManifesto.style.transform = `translateY(${((1 - textProgress) * 34).toFixed(1)}px)`;
    }

    // Scroll-drawn coral ribbon SVG paths
    for (const item of drawPaths) {
      const svg = item.path.closest('svg');
      if (!svg) continue;
      const rect = svg.getBoundingClientRect();
      const start = vh * 0.92;
      const end = -rect.height * 0.2;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      item.path.style.strokeDashoffset = `${(item.len * (1 - p)).toFixed(1)}`;
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    {passive: true}
  );
  window.addEventListener('resize', updateOnScroll, {passive: true});
  updateOnScroll();

  /* ---------- 2. Real Subtle Web Audio API Ambient Vinyl Loop ---------- */
  let audioCtx = null;
  let masterGain = null;
  let chordTimer = null;
  let isPlaying = false;

  function startAmbientVinyl() {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return false;
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      // Soft warm vinyl crackle buffer
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuf = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const dust = Math.random() > 0.9985 ? (Math.random() - 0.5) * 0.32 : 0;
        data[i] = (Math.random() - 0.5) * 0.014 + dust;
      }
      const noiseSrc = audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2600;
      noiseSrc.connect(filter);
      filter.connect(masterGain);
      noiseSrc.start();

      // Gentle Rhodes-like Maj7 chords every 4.2s
      const chords = [
        [220.0, 261.63, 329.63, 392.0], // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 349.23], // G7
        [164.81, 196.0, 246.94, 293.66], // Em7
      ];
      let step = 0;
      const triggerChord = () => {
        if (!audioCtx || !masterGain || !isPlaying) return;
        const now = audioCtx.currentTime;
        const notes = chords[step % chords.length];
        step++;
        notes.forEach((freq) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.025, now + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.9);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now);
          osc.stop(now + 4.0);
        });
      };
      triggerChord();
      chordTimer = window.setInterval(triggerChord, 4200);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 0.45);
    return true;
  }

  function stopAmbientVinyl() {
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    }
  }

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      isPlaying = !isPlaying;
      soundToggle.classList.toggle('is-playing', isPlaying);
      soundToggle.setAttribute('aria-pressed', String(isPlaying));
      if (isPlaying) {
        startAmbientVinyl();
        if (soundLabel) soundLabel.textContent = currentLang === 'zh' ? '正在播放' : 'Playing';
      } else {
        stopAmbientVinyl();
        if (soundLabel) soundLabel.textContent = currentLang === 'zh' ? '环境黑胶' : 'Ambient Vinyl';
      }
    });
  }

  /* ---------- 3. Spotlight Program Carousel ---------- */
  function renderSpotlight(index) {
    currentSlide = (index + PROGRAMS.length) % PROGRAMS.length;
    const item = PROGRAMS[currentSlide];
    const next = PROGRAMS[(currentSlide + 1) % PROGRAMS.length];

    spotlightSlides.forEach((s, idx) => s.classList.toggle('is-active', idx === currentSlide));
    spotlightDots.forEach((d, idx) => d.classList.toggle('is-active', idx === currentSlide));

    if (spotlightTitle) spotlightTitle.textContent = item.title;
    if (spotlightCaption) spotlightCaption.textContent = currentLang === 'zh' ? item.zhCaption : item.enCaption;
    if (spotlightMeta) spotlightMeta.textContent = currentLang === 'zh' ? item.zhMeta : item.enMeta;
    if (spotlightNextThumb) spotlightNextThumb.src = next.thumb;
    if (spotlightNextTitle) spotlightNextTitle.textContent = next.title;
    if (spotlightNextMeta) spotlightNextMeta.textContent = currentLang === 'zh' ? next.zhNext : next.enNext;
  }

  if (spotlightNextBtn) {
    let spotDrag = null;
    let spotJustDragged = false;

    spotlightNextBtn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      spotDrag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        dx: 0,
        moved: 0,
      };
      spotlightNextBtn.classList.add('is-dragging');
      spotlightNextBtn.setPointerCapture(e.pointerId);
    });

    spotlightNextBtn.addEventListener('pointermove', (e) => {
      if (!spotDrag || e.pointerId !== spotDrag.id) return;
      spotDrag.dx = e.clientX - spotDrag.startX;
      spotDrag.moved = Math.max(spotDrag.moved, Math.hypot(spotDrag.dx, e.clientY - spotDrag.startY));
      const clampedX = Math.max(-46, Math.min(46, spotDrag.dx * 0.55));
      const rot = clampedX * 0.036;
      spotlightNextBtn.style.transform = `translate3d(${clampedX.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
    });

    const endSpotDrag = (e) => {
      if (!spotDrag || e.pointerId !== spotDrag.id) return;
      const {dx, moved} = spotDrag;
      spotDrag = null;
      spotlightNextBtn.classList.remove('is-dragging');
      spotlightNextBtn.style.transform = '';
      if (moved >= 7) {
        spotJustDragged = true;
        if (dx < -38) renderSpotlight(currentSlide + 1);
        else if (dx > 38) renderSpotlight(currentSlide - 1);
        window.setTimeout(() => {
          spotJustDragged = false;
        }, 60);
      }
    };

    spotlightNextBtn.addEventListener('pointerup', endSpotDrag);
    spotlightNextBtn.addEventListener('pointercancel', endSpotDrag);
    spotlightNextBtn.addEventListener('click', (e) => {
      if (spotJustDragged) {
        e.preventDefault();
        return;
      }
      renderSpotlight(currentSlide + 1);
    });
  }
  spotlightDots.forEach((dot) => {
    dot.addEventListener('click', () => renderSpotlight(Number(dot.dataset.slide || 0)));
  });

  /* ---------- 4. Expandable Venue Pillars Accordion ---------- */
  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.pillar-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      accordionItems.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.pillar-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 5. Guest Testimonials Circular Seal Switcher ---------- */
  function renderQuote(idx) {
    const q = QUOTES[idx];
    if (!q) return;
    sealBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (testimonialQuote) testimonialQuote.textContent = currentLang === 'zh' ? q.zh : q.en;
    if (testimonialAuthor) testimonialAuthor.textContent = currentLang === 'zh' ? q.zhAuthor : q.enAuthor;
  }

  sealBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderQuote(Number(btn.dataset.quote || 0)));
  });

  /* ---------- 6. Bilingual ZH / EN Switcher ---------- */
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      langToggle.textContent = currentLang === 'zh' ? 'EN' : '中文';
      document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (currentLang === 'en' && I18N.en[key]) {
          el.textContent = I18N.en[key];
        } else if (zhOriginals.has(key)) {
          el.textContent = zhOriginals.get(key);
        }
      });

      renderSpotlight(currentSlide);
      syncFooterReelLanguage();
      const activeSeal = sealBtns.findIndex((b) => b.classList.contains('is-active'));
      renderQuote(activeSeal >= 0 ? activeSeal : 1);
      if (isPlaying && soundLabel) {
        soundLabel.textContent = currentLang === 'zh' ? '正在播放' : 'Playing';
      }
    });
  }

  /* ---------- 7. Reservation & Club Drawer ---------- */
  function setDrawerTab(tab) {
    activeDrawerTab = tab;
    drawerTabs.forEach((btn) => {
      const active = btn.dataset.drawerTab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (bookingFields) bookingFields.hidden = tab !== 'booking';
    if (clubFields) clubFields.hidden = tab !== 'club';
    if (submitDrawerBtn) {
      submitDrawerBtn.innerHTML = `<span>${tab === 'booking' ? '确认提交预约' : '提交会员申请'}</span>`;
    }
    if (formError) formError.textContent = '';
  }

  function openDrawer(tab = 'booking', spaceOverride = '') {
    if (spaceOverride) {
      selectedSpace = spaceOverride;
      document.querySelectorAll('#spaceChoices .choice-chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.value === selectedSpace);
      });
    }
    setDrawerTab(tab);
    if (bookingForm) bookingForm.hidden = false;
    if (ticketReceipt) ticketReceipt.hidden = true;
    drawerBackdrop?.classList.add('is-open');
    bookingDrawer?.classList.add('is-open');
    bookingDrawer?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeMobileNav();
  }

  function closeDrawer() {
    drawerBackdrop?.classList.remove('is-open');
    bookingDrawer?.classList.remove('is-open');
    bookingDrawer?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', () => {
      openDrawer(el.dataset.openDrawer || 'booking', el.dataset.space || '');
    });
  });

  drawerTabs.forEach((tab) => {
    tab.addEventListener('click', () => setDrawerTab(tab.dataset.drawerTab || 'booking'));
  });

  document.querySelectorAll('#spaceChoices .choice-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedSpace = chip.dataset.value || '黑胶听音厅';
      document.querySelectorAll('#spaceChoices .choice-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  document.querySelectorAll('#planChoices .choice-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedPlan = chip.dataset.value || '月度会籍 · ¥380/月';
      document.querySelectorAll('#planChoices .choice-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    });
  });

  closeDrawerBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  resetDrawerBtn?.addEventListener('click', closeDrawer);

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('guestName')?.value || '').trim();
    const phone = (document.getElementById('guestPhone')?.value || '').trim();
    if (!name || phone.length < 7) {
      if (formError) formError.textContent = '请填写您的称呼与有效的联系电话。';
      return;
    }
    if (formError) formError.textContent = '';

    const code = `NB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (receiptId) receiptId.textContent = code;
    if (receiptHeading) {
      receiptHeading.textContent = activeDrawerTab === 'booking' ? '席位已为您保留' : '会员登记已收到';
    }
    if (receiptDetails) {
      if (activeDrawerTab === 'booking') {
        const dt = document.getElementById('bookDate')?.value || '';
        const guests = document.getElementById('bookGuests')?.value || '';
        const album = (document.getElementById('bookAlbum')?.value || '').trim() || '到店现场点播';
        receiptDetails.innerHTML = `
          <div><dt>预约空间</dt><dd>${selectedSpace}</dd></div>
          <div><dt>时段</dt><dd>${dt}</dd></div>
          <div><dt>人数</dt><dd>${guests}</dd></div>
          <div><dt>点播备注</dt><dd>${album}</dd></div>
          <div><dt>联系人</dt><dd>${name} (${phone})</dd></div>
        `;
      } else {
        receiptDetails.innerHTML = `
          <div><dt>申请会籍</dt><dd>${selectedPlan}</dd></div>
          <div><dt>联系人</dt><dd>${name} (${phone})</dd></div>
          <div><dt>后续安排</dt><dd>店长 24h 内致电确认存酒格与放映券</dd></div>
        `;
      }
    }
    bookingForm.hidden = true;
    if (ticketReceipt) ticketReceipt.hidden = false;
  });

  /* ---------- 8. Draggable Footer Reel Card Stack & Preview Modal ---------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SLOT_POSES = [
    {x: 0, y: 0, s: 1, r: 0, o: 1, f: 1, z: 40},
    {x: 20, y: 7, s: 0.942, r: 3.8, o: 0.92, f: 0.86, z: 30},
    {x: -18, y: 13, s: 0.892, r: -3.4, o: 0.78, f: 0.72, z: 20},
    {x: 9, y: 18, s: 0.844, r: 1.8, o: 0.56, f: 0.58, z: 10},
  ];
  let reelOrder = footerReelCards.map((_, i) => i);
  let reelAnimating = false;
  let reelDrag = null;

  function applyPose(card, pose) {
    card.style.zIndex = String(pose.z);
    card.style.opacity = pose.o.toFixed(3);
    card.style.filter = `brightness(${pose.f.toFixed(3)})`;
    card.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) scale(${pose.s.toFixed(4)}) rotate(${pose.r.toFixed(2)}deg)`;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function syncFooterReelLanguage() {
    footerReelCards.forEach((card, idx) => {
      const data = FOOTER_REELS[idx];
      if (!data) return;
      const tagEl = card.querySelector('.footer-reel-tag');
      const titleEl = card.querySelector('.footer-reel-title');
      if (tagEl) tagEl.textContent = currentLang === 'zh' ? data.zhTag : data.enTag;
      if (titleEl) titleEl.textContent = currentLang === 'zh' ? data.zhTitle : data.enTitle;
    });
  }

  function renderReelStack(stateClass = '') {
    const activeIdx = reelOrder[0] ?? 0;
    reelOrder.forEach((cardIdx, slot) => {
      const card = footerReelCards[cardIdx];
      if (!card) return;
      card.classList.remove('is-dragging', 'is-settling', 'is-flinging');
      if (stateClass) card.classList.add(stateClass);
      const pose = SLOT_POSES[Math.min(slot, SLOT_POSES.length - 1)];
      applyPose(card, pose);
      card.setAttribute('aria-hidden', slot === 0 ? 'false' : 'true');
      const playBtn = card.querySelector('.footer-play-btn');
      if (playBtn) playBtn.tabIndex = slot === 0 ? 0 : -1;
    });
    footerReelDots.forEach((dot, idx) => {
      const active = idx === activeIdx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function openPreviewFor(idx) {
    const item = FOOTER_REELS[idx] || FOOTER_REELS[0];
    if (!item || !previewModal) return;
    if (previewModalImg) {
      previewModalImg.src = item.img;
      previewModalImg.alt = currentLang === 'zh' ? item.zhTitle : item.enTitle;
    }
    if (previewModalTitle) {
      previewModalTitle.textContent = currentLang === 'zh' ? `晚风留声 · ${item.zhTitle}` : `NIGHTBREEZE · ${item.enTitle}`;
    }
    if (previewModalDesc) {
      previewModalDesc.textContent = currentLang === 'zh' ? item.zhDesc : item.enDesc;
    }
    previewModal.classList.add('is-open');
    previewModal.setAttribute('aria-hidden', 'false');
  }

  function closePreview() {
    previewModal?.classList.remove('is-open');
    previewModal?.setAttribute('aria-hidden', 'true');
  }

  function advanceReelNext(dir = 1) {
    if (reelAnimating || footerReelCards.length < 2) return;
    const frontCard = footerReelCards[reelOrder[0]];
    if (prefersReducedMotion || !frontCard) {
      reelOrder.push(reelOrder.shift());
      renderReelStack();
      return;
    }

    reelAnimating = true;
    const flingX = dir * Math.max(300, Math.min(440, window.innerWidth * 0.65));
    const flingRot = dir * 16;

    // Fling front card outward while background cards rise smoothly forward
    frontCard.classList.remove('is-dragging', 'is-settling');
    frontCard.classList.add('is-flinging');
    frontCard.style.zIndex = '50';
    frontCard.style.opacity = '0';
    frontCard.style.transform = `translate3d(${flingX}px, 24px, 0) scale(0.95) rotate(${flingRot}deg)`;

    for (let slot = 1; slot < reelOrder.length; slot++) {
      const card = footerReelCards[reelOrder[slot]];
      const target = SLOT_POSES[Math.max(0, slot - 1)];
      card.classList.remove('is-dragging', 'is-flinging');
      card.classList.add('is-settling');
      applyPose(card, target);
    }

    const nextActiveIdx = reelOrder[1];
    footerReelDots.forEach((dot, idx) => {
      const active = idx === nextActiveIdx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    window.setTimeout(() => {
      reelOrder.push(reelOrder.shift());
      // Silently place recycled card behind the stack with zero jump
      frontCard.classList.remove('is-flinging', 'is-settling');
      frontCard.style.transition = 'none';
      const backPose = SLOT_POSES[SLOT_POSES.length - 1];
      applyPose(frontCard, {...backPose, y: backPose.y + 8, s: backPose.s * 0.96, o: 0});
      void frontCard.offsetHeight;
      frontCard.style.transition = '';
      renderReelStack();
      reelAnimating = false;
    }, 310);
  }

  function stepReelPrev() {
    if (reelAnimating || footerReelCards.length < 2) return;
    if (prefersReducedMotion) {
      reelOrder.unshift(reelOrder.pop());
      renderReelStack();
      return;
    }

    reelAnimating = true;
    const incomingIdx = reelOrder.pop();
    reelOrder.unshift(incomingIdx);
    const incomingCard = footerReelCards[incomingIdx];

    // Stage incoming card slightly off left before springing smoothly onto front
    incomingCard.classList.remove('is-dragging', 'is-settling', 'is-flinging');
    incomingCard.style.transition = 'none';
    incomingCard.style.zIndex = '50';
    incomingCard.style.opacity = '0';
    incomingCard.style.transform = 'translate3d(-240px, 16px, 0) scale(0.94) rotate(-11deg)';
    void incomingCard.offsetHeight;
    incomingCard.style.transition = '';

    renderReelStack('is-settling');
    window.setTimeout(() => {
      reelAnimating = false;
    }, 380);
  }

  function jumpToReel(targetIdx) {
    if (reelAnimating || targetIdx === reelOrder[0]) return;
    const pos = reelOrder.indexOf(targetIdx);
    if (pos <= 0) return;
    reelOrder = reelOrder.slice(pos).concat(reelOrder.slice(0, pos));
    renderReelStack('is-settling');
  }

  if (footerReelDeck && footerReelCards.length > 0) {
    renderReelStack();

    footerReelDeck.addEventListener('pointerdown', (e) => {
      if (reelAnimating) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('.footer-play-btn')) return;

      const frontCard = footerReelCards[reelOrder[0]];
      if (!frontCard) return;

      reelDrag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastT: performance.now(),
        dx: 0,
        dy: 0,
        vx: 0,
        moved: 0,
      };
      footerReelDeck.classList.add('is-dragging');
      footerReelCards.forEach((c) => c.classList.add('is-dragging'));
      footerReelDeck.setPointerCapture(e.pointerId);
    });

    footerReelDeck.addEventListener('pointermove', (e) => {
      if (!reelDrag || e.pointerId !== reelDrag.id) return;
      const now = performance.now();
      const dt = Math.max(1, now - reelDrag.lastT);
      const rawDx = e.clientX - reelDrag.startX;
      const rawDy = e.clientY - reelDrag.startY;
      reelDrag.vx = (e.clientX - reelDrag.lastX) / dt;
      reelDrag.lastX = e.clientX;
      reelDrag.lastT = now;
      reelDrag.dx = rawDx;
      reelDrag.dy = rawDy;
      reelDrag.moved = Math.max(reelDrag.moved, Math.hypot(rawDx, rawDy));

      const frontCard = footerReelCards[reelOrder[0]];
      if (frontCard) {
        const tilt = Math.max(-16, Math.min(16, rawDx * 0.048));
        const dampedY = Math.max(-36, Math.min(36, rawDy * 0.22));
        frontCard.style.transform = `translate3d(${rawDx.toFixed(1)}px, ${dampedY.toFixed(1)}px, 0) scale(1.015) rotate(${tilt.toFixed(2)}deg)`;
        frontCard.style.opacity = '1';
      }

      // Real-time background card promotion while peeling front card
      const p = Math.min(1, Math.abs(rawDx) / 145);
      for (let slot = 1; slot < reelOrder.length; slot++) {
        const card = footerReelCards[reelOrder[slot]];
        const cur = SLOT_POSES[Math.min(slot, SLOT_POSES.length - 1)];
        const nxt = SLOT_POSES[Math.max(0, slot - 1)];
        applyPose(card, {
          x: lerp(cur.x, nxt.x, p),
          y: lerp(cur.y, nxt.y, p),
          s: lerp(cur.s, nxt.s, p),
          r: lerp(cur.r, nxt.r, p),
          o: lerp(cur.o, nxt.o, p),
          f: lerp(cur.f, nxt.f, p),
          z: cur.z,
        });
      }
    });

    const releaseReelDrag = (e) => {
      if (!reelDrag || e.pointerId !== reelDrag.id) return;
      const {dx, vx, moved} = reelDrag;
      reelDrag = null;
      footerReelDeck.classList.remove('is-dragging');
      footerReelCards.forEach((c) => c.classList.remove('is-dragging'));

      if (moved < 7) {
        renderReelStack('is-settling');
        openPreviewFor(reelOrder[0]);
        return;
      }

      if (Math.abs(dx) > 64 || Math.abs(vx) > 0.36) {
        const dir = Math.abs(vx) > 0.36 ? (vx >= 0 ? 1 : -1) : (dx >= 0 ? 1 : -1);
        advanceReelNext(dir);
      } else {
        renderReelStack('is-settling');
      }
    };

    footerReelDeck.addEventListener('pointerup', releaseReelDrag);
    footerReelDeck.addEventListener('pointercancel', releaseReelDrag);

    footerReelDeck.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        advanceReelNext(-1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepReelPrev();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPreviewFor(reelOrder[0]);
      }
    });

    footerReelCards.forEach((card) => {
      const btn = card.querySelector('.footer-play-btn');
      btn?.addEventListener('click', (e) => {
        e.stopPropagation();
        openPreviewFor(reelOrder[0]);
      });
    });

    reelPrevBtn?.addEventListener('click', stepReelPrev);
    reelNextBtn?.addEventListener('click', () => advanceReelNext(-1));
    footerReelDots.forEach((dot) => {
      dot.addEventListener('click', () => jumpToReel(Number(dot.dataset.reelDot || 0)));
    });
  }

  closePreviewBtn?.addEventListener('click', closePreview);
  previewModal?.addEventListener('click', (e) => {
    if (e.target === previewModal) closePreview();
  });

  function closeMobileNav() {
    mobileNav?.classList.remove('is-open');
    mobileNav?.setAttribute('aria-hidden', 'true');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const open = !mobileNav?.classList.contains('is-open');
    mobileNav?.classList.toggle('is-open', open);
    mobileNav?.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  mobileNav?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeMobileNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closePreview();
      closeMobileNav();
    }
  });
})();
