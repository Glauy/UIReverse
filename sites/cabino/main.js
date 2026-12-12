/* JINGBO 静泊双舟 · Interactive Mechanics (Cabino Design Points) */

const GALLERY = [
  {
    img: '/src/assets/images/jingbo_canal_boathouse_hero_1797024076865.jpg',
    titleZh: '暮色水湾：静泊芦苇荡边的青衫柚木客舟',
    titleEn: 'Blue-Hour Canal Mooring · Reeds & Lantern Reflections',
    descZh: '两艘手造木舟各停靠在相距百余米、互不遮挡的芦苇湾私家木栈码头，留足独享水面视野与独立岸上车位。',
    descEn: 'Moored 100 meters apart along private reed-lined wooden piers—no shared decks, complete water quiet.',
  },
  {
    img: '/src/assets/images/jingbo_reed_prow_portrait_1797025157998.jpg',
    titleZh: '晨雾船艏：紧贴太湖支流苇岸的铜灯船头',
    titleEn: 'Mist Prow · Handcrafted Teak Bow & Brass Lantern',
    descZh: '震泽老木船厂师傅修整的柚木船艏，配黄铜风灯与防滑岸桥跳板，清晨水雾散开时即可划船穿入苇丛。',
    descEn: 'Teak bow refitted by Zhenze boatbuilders with brass lanterns—step aboard directly from your wooden gangplank.',
  },
  {
    img: '/src/assets/images/jingbo_cabin_berth_interior_1797024075994.jpg',
    titleZh: '铜框圆窗：水面反光跃上原木舱顶的水线寝室',
    titleEn: 'Waterline Portholes · Twin Brass Circles Above the Bunk',
    descZh: '全舱铺设水循环地暖，躺在紧贴水线的铜框双圆舷窗睡榻旁，晴天可见水波光影温柔洒上松木舱壁。',
    descEn: 'Hydronic heated floors beneath brass waterline portholes reflecting gentle morning canal light across cedar planks.',
  },
  {
    img: '/src/assets/images/jingbo_stern_deck_soak_1797024076694.jpg',
    titleZh: '船尾桧木池：推开尾门三步面向运河入汤',
    titleEn: 'Stern-Deck Hinoki Tub · Private Soaking Over the Reeds',
    descZh: '船尾露天日本桧木热水泡桶（一客一换净水），冬夜泡在 41°C 热汤里看星光与芦苇水色近在咫尺。',
    descEn: 'Private Japanese hinoki barrel refreshed before every stay—steam rises directly over calm evening reeds.',
  },
];

const SEASON_RATES = {
  winter: { alder: 1580, loft: 1280, minStay: 2 },
  spring: { alder: 1880, loft: 1480, minStay: 2 },
  summer: { alder: 1680, loft: 1380, minStay: 2 },
  holiday: { alder: 2480, loft: 1880, minStay: 3 },
};

let currentLang = 'zh';
let galIdx = 0;

function renderGallery(index) {
  galIdx = (index + GALLERY.length) % GALLERY.length;
  const g = GALLERY[galIdx];
  const img = document.getElementById('xs-gal-img');
  const counter = document.getElementById('xs-gal-counter');
  const title = document.getElementById('xs-gal-title');
  const desc = document.getElementById('xs-gal-desc');
  if (img) img.src = g.img;
  if (counter) counter.textContent = currentLang === 'zh' ? `船居画片 ${galIdx + 1} / ${GALLERY.length}` : `Print ${galIdx + 1} of ${GALLERY.length}`;
  if (title) title.textContent = currentLang === 'zh' ? g.titleZh : g.titleEn;
  if (desc) desc.textContent = currentLang === 'zh' ? g.descZh : g.descEn;

  document.querySelectorAll('[data-gal-idx]').forEach((b) => {
    b.classList.toggle('is-active', Number(b.dataset.galIdx) === galIdx);
  });
}

function recalcRate() {
  const cabin = document.getElementById('xs-est-cabin')?.value || 'alder';
  const season = document.getElementById('xs-est-season')?.value || 'spring';
  const nightsInput = document.getElementById('xs-est-nights');
  const dog = Boolean(document.getElementById('xs-est-dog')?.checked);

  const rule = SEASON_RATES[season] || SEASON_RATES.spring;
  let nights = Math.max(rule.minStay, Number(nightsInput?.value || rule.minStay));
  if (nightsInput) {
    nightsInput.min = String(rule.minStay);
    if (Number(nightsInput.value) < rule.minStay) nightsInput.value = String(rule.minStay);
  }

  const nightly = rule[cabin];
  const cleaning = 200;
  const dogFee = dog && cabin === 'alder' ? 160 * nights : 0;
  const total = nightly * nights + cleaning + dogFee;

  const totalEl = document.getElementById('xs-est-total');
  const breakEl = document.getElementById('xs-est-breakdown');
  if (totalEl) totalEl.textContent = `¥${total.toLocaleString('en-US')}`;
  if (breakEl) {
    if (currentLang === 'zh') {
      breakEl.textContent = `¥${nightly.toLocaleString('en-US')} × ${nights} 晚 + ¥200 离船清洁${dogFee ? ` + ¥${dogFee} 携犬消杀` : ''}`;
    } else {
      breakEl.textContent = `¥${nightly.toLocaleString('en-US')} × ${nights} nights + ¥200 cleaning${dogFee ? ` + ¥${dogFee} pet fee` : ''}`;
    }
  }
}

function initScrollWordScrub() {
  const words = Array.from(document.querySelectorAll('.xs-scrub-word'));
  const section = document.getElementById('hosts');
  if (!words.length || !section) return;

  const updateScrub = () => {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.55)));
    const litCount = Math.max(2, Math.ceil(progress * words.length));
    words.forEach((w, idx) => w.classList.toggle('is-lit', idx < litCount));
  };

  window.addEventListener('scroll', updateScrub, { passive: true });
  updateScrub();
}

function toggleLanguage() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  const langBtn = document.getElementById('xs-lang-btn');
  if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';

  document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
  renderGallery(galIdx);
  recalcRate();
}

function init() {
  document.getElementById('xs-lang-btn')?.addEventListener('click', toggleLanguage);

  document.querySelectorAll('.xs-angle-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const vessel = pill.dataset.vessel;
      const src = pill.dataset.src;
      const imgEl = document.getElementById(`xs-img-${vessel}`);
      if (imgEl && src) imgEl.src = src;
      document.querySelectorAll(`.xs-angle-pill[data-vessel="${vessel}"]`).forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
    });
  });

  document.querySelectorAll('[data-gal-idx]').forEach((btn) => {
    btn.addEventListener('click', () => renderGallery(Number(btn.dataset.galIdx || 0)));
  });
  document.getElementById('xs-gal-prev')?.addEventListener('click', () => renderGallery(galIdx - 1));
  document.getElementById('xs-gal-next')?.addEventListener('click', () => renderGallery(galIdx + 1));

  ['xs-est-cabin', 'xs-est-season', 'xs-est-nights', 'xs-est-dog'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', recalcRate);
    document.getElementById(id)?.addEventListener('input', recalcRate);
  });

  document.querySelectorAll('.xs-faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.xs-faq-item')?.classList.toggle('is-open');
    });
  });

  const modal = document.getElementById('xs-booking-modal');
  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const vessel = trigger.getAttribute('data-open-booking') || 'alder';
      const sel = document.getElementById('xs-modal-cabin');
      if (sel) sel.value = vessel;
      modal?.removeAttribute('hidden');
    });
  });
  document.getElementById('xs-close-modal')?.addEventListener('click', () => modal?.setAttribute('hidden', ''));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('hidden', '');
  });

  document.getElementById('xs-booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const st = document.getElementById('xs-modal-status');
    if (st) {
      st.textContent =
        currentLang === 'zh'
          ? '已收到您的码头直订申请，守岸船主老周将在 1 小时内通过电话/微信为您保留船位。'
          : 'Mooring hold requested! Host Laozhou will reply within 1 hour with pier instructions.';
    }
    e.target.reset();
  });

  initScrollWordScrub();
  renderGallery(0);
  recalcRate();
}

init();
