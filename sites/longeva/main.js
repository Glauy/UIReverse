/* BUDAO 步态工坊 · Interactive Mechanics (faithful to Longeva UX Design Points) */

const PROFILES = {
  sub330: {
    runnerZh: 'Runner #BD-0419 · 90 天复测档案（全马破 3:30 样本）',
    runnerEn: 'Runner #BD-0419 · Day-90 Sample (Sub-3:30)',
    deltaZh: '+18.4% 跑步经济性',
    deltaEn: '+18.4% Running Economy',
    pace: "4′28″ / km",
    bars: [
      { val: '218 ms', pct: '86%' },
      { val: '178 spm', pct: '90%' },
      { val: '49.8 / 50.2%', pct: '95%' },
      { val: '56.4 ml/kg', pct: '79%' },
    ],
  },
  itb: {
    runnerZh: 'Runner #BD-0892 · 90 天复健样本（髂胫束消痛）',
    runnerEn: 'Runner #BD-0892 · Day-90 Rehab (IT-Band Clear)',
    deltaZh: '-68% 膝关节外侧峰值力矩',
    deltaEn: '-68% Knee Valgus Torque Peak',
    pace: "5′06″ / km（全程零痛）",
    bars: [
      { val: '234 ms', pct: '78%' },
      { val: '174 spm', pct: '84%' },
      { val: '49.4 / 50.6%', pct: '91%' },
      { val: '49.2 ml/kg', pct: '68%' },
    ],
  },
};

const SLIDES = [
  {
    img: '/src/assets/images/budao_track_intervals_1797025156723.jpg',
    tag: 'MARATHON RESET · 90 DAYS',
    quoteZh:
      '“之前跑过 25 公里左右膝外侧就必痛，换了两双昂贵厚底鞋都没用。在测力台看清左骨盆每步下沉 4 度并连续做了六周臀中肌激活后，今年上马不仅全程无痛完赛，还把全马从 342 刷新到了 318。”',
    quoteEn:
      '“Left knee pain used to hit at 25 km regardless of shoes. Fixing a 4-degree pelvic drop on the force plate cut pain completely and dropped my marathon from 3:42 to 3:18.”',
    nameZh: '周启明 · 34 岁金融分析师',
    nameEn: 'Qiming Zhou · 34, Financial Analyst',
    metaZh: '上海徐汇实验室 · 全马 PB 3:18',
    metaEn: 'Shanghai Xuhui Lab · Marathon PB 3:18',
  },
  {
    img: '/src/assets/images/budao_shoe_forceplate_1797025157987.jpg',
    tag: 'FOOTWEAR & LACTATE · 6 WEEKS',
    quoteZh:
      '“在实验室测力台上把日常穿的三双跑鞋逐个比对后才发现，所谓顶级碳板在我目前的小腿力量下后跟剪切力剧增，换回精准刚度赛鞋后半马心率低了整整 7 次。”',
    quoteEn:
      '“Testing my three shoes on the dual force plate showed an overly stiff carbon plate spiked ankle shear. Switching to a matched foam dropped half-marathon HR by 7 bpm.”',
    nameZh: '顾宇轩 · 29 岁软件工程师',
    nameEn: 'Yuxuan Gu · 29, Software Engineer',
    metaZh: '杭州滨江中心 · 上马 BQ 达标',
    metaEn: 'Hangzhou Lab · Boston Qualifier',
  },
  {
    img: '/src/assets/images/budao_gait_lab_hero_1797024076219.jpg',
    tag: 'TRAIL ENDURANCE · CHONGLI 100K',
    quoteZh:
      '“长下坡股四头肌抽筋曾经是我的噩梦，用三维动捕找准落脚制动力过大后，九周离心抗阻让我在百公里越野后半程还能稳稳放开步伐下坡。”',
    quoteEn:
      '“Downhill quad cramping plagued every ultra until optical capture exposed excessive heel braking. Nine weeks of eccentric work changed my 100K splits.”',
    nameZh: '沈凯文 · 37 岁建筑设计师',
    nameEn: 'Kaiwen Shen · 37, Architect',
    metaZh: '上海徐汇实验室 · 崇礼 100K 完赛',
    metaEn: 'Shanghai Lab · 100K Trail Finisher',
  },
];

let currentLang = 'zh';
let currentProfile = 'sub330';
let currentSlide = 0;

function applyProfile(key) {
  currentProfile = key;
  const data = PROFILES[key];
  const runnerEl = document.getElementById('nh-rep-runner');
  const deltaEl = document.getElementById('nh-rep-delta');
  const paceEl = document.getElementById('nh-rep-pace');
  if (runnerEl) runnerEl.textContent = currentLang === 'zh' ? data.runnerZh : data.runnerEn;
  if (deltaEl) deltaEl.textContent = currentLang === 'zh' ? data.deltaZh : data.deltaEn;
  if (paceEl) paceEl.textContent = data.pace;

  data.bars.forEach((b, i) => {
    const valEl = document.getElementById(`nh-bar-v${i}`);
    const fillEl = document.getElementById(`nh-bar-f${i}`);
    if (valEl) valEl.textContent = b.val;
    if (fillEl) fillEl.style.width = b.pct;
  });

  document.querySelectorAll('.nh-profile-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.profile === key);
  });
}

function applySlide(idx) {
  currentSlide = (idx + SLIDES.length) % SLIDES.length;
  const s = SLIDES[currentSlide];
  const img = document.getElementById('nh-slide-img');
  const tag = document.getElementById('nh-slide-tag');
  const quote = document.getElementById('nh-slide-quote');
  const name = document.getElementById('nh-slide-name');
  const meta = document.getElementById('nh-slide-meta');
  if (img) img.src = s.img;
  if (tag) tag.textContent = s.tag;
  if (quote) quote.textContent = currentLang === 'zh' ? s.quoteZh : s.quoteEn;
  if (name) name.textContent = currentLang === 'zh' ? s.nameZh : s.nameEn;
  if (meta) meta.textContent = currentLang === 'zh' ? s.metaZh : s.metaEn;
}

function toggleLanguage() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  const langBtn = document.getElementById('nh-lang-btn');
  if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';

  document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
    if (el.tagName === 'H1' || el.tagName === 'H2') {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    } else {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    }
  });
  applyProfile(currentProfile);
  applySlide(currentSlide);
}

function initInteractions() {
  document.getElementById('nh-lang-btn')?.addEventListener('click', toggleLanguage);

  document.querySelectorAll('.nh-widget-row.is-interactive').forEach((row) => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.nh-widget-row.is-interactive').forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      const noteEl = document.getElementById('nh-step01-note');
      if (noteEl) noteEl.textContent = row.dataset.stepInfo || '';
    });
  });

  document.querySelectorAll('.nh-profile-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyProfile(btn.dataset.profile || 'sub330'));
  });

  document.getElementById('nh-slide-prev')?.addEventListener('click', () => applySlide(currentSlide - 1));
  document.getElementById('nh-slide-next')?.addEventListener('click', () => applySlide(currentSlide + 1));

  document.querySelectorAll('.nh-faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.nh-faq-item');
      item?.classList.toggle('is-open');
    });
  });

  const modal = document.getElementById('nh-quiz-modal');
  document.getElementById('nh-open-quiz')?.addEventListener('click', () => modal?.removeAttribute('hidden'));
  document.getElementById('nh-close-quiz')?.addEventListener('click', () => modal?.setAttribute('hidden', ''));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('hidden', '');
  });

  document.querySelectorAll('.nh-quiz-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.nh-quiz-opt').forEach((o) => o.classList.remove('is-picked'));
      opt.classList.add('is-picked');
      const res = document.getElementById('nh-quiz-result');
      if (res) res.textContent = currentLang === 'zh' ? opt.dataset.recZh || '' : opt.dataset.recEn || '';
    });
  });

  document.getElementById('nh-consult-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const st = document.getElementById('nh-consult-status');
    if (st) {
      st.textContent =
        currentLang === 'zh'
          ? '已登记您的初测预约需求，实验室排班专员将在 24 小时内联系确认跑台时段。'
          : 'Evaluation request logged. Our lab coordinator will confirm your 90-min slot within 24 hours.';
    }
    e.target.reset();
  });

  applyProfile('sub330');
  applySlide(0);
}

initInteractions();
