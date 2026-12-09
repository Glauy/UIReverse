const CATALOG = [
  {
    id: 'kiln-01',
    type: 'vessel',
    code: 'AK-09-01',
    title: { en: 'Volcanic Pillar Vessel', zh: '火山粗砂立柱陶器' },
    specs: '28 × 24 × 31 cm · Wood-ash reduction',
    price: 680,
    image: '/src/assets/images/kiln_ceramic_vessel_1796784102691.jpg',
    spatial: { x: -240, y: -65, z: 40, rot: -4, w: 225 },
  },
  {
    id: 'kiln-02',
    type: 'tile',
    code: 'AK-09-02',
    title: { en: 'Fluted Acoustic Clay Tile', zh: '凹槽吸音建筑陶砖（6片组）' },
    specs: '30 × 30 × 5 cm · High-iron stoneware',
    price: 440,
    image: '/src/assets/images/kiln_studio_exhibition_1796784101827.jpg',
    spatial: { x: 215, y: -90, z: -20, rot: 3, w: 245 },
  },
  {
    id: 'kiln-03',
    type: 'vessel',
    code: 'AK-09-03',
    title: { en: 'Carved Feldspar Core Cylinder', zh: '手削长石空心容器' },
    specs: '19 × 19 × 38 cm · Unglazed basalt grog',
    price: 520,
    image: '/src/assets/images/kiln_ceramic_vessel_1796784102691.jpg',
    spatial: { x: 255, y: 75, z: 65, rot: -2, w: 195 },
  },
  {
    id: 'kiln-04',
    type: 'tile',
    code: 'AK-09-04',
    title: { en: 'Suspension Wall Relief Slab', zh: '窑变悬吊浮雕立面板' },
    specs: '45 × 60 × 4 cm · Iron cable mount',
    price: 1120,
    image: '/src/assets/images/kiln_studio_exhibition_1796784101827.jpg',
    spatial: { x: -120, y: 88, z: 85, rot: 2.5, w: 215 },
  },
];

const I18N = {
  en: {
    'nav.hub': '← HUB',
    'nav.index': 'Index,',
    'nav.collections': 'Collections,',
    'nav.about': 'About',
    'nav.reception': 'ANAGAMA KILN #09 · OPEN STUDIO OCT 24',
    'nav.bag': 'Cart',
    'hero.more': 'More about Atelier Kiln',
    'hero.dragHint': 'DRAG SPACE TO PAN ARCHIVE · CLICK PIECE TO INSPECT',
    'col.kicker': 'CATALOGUE · KILN FIRING SERIES 09',
    'col.title': 'COLLECTIBLE OBJECTS & FACADES',
    'col.all': 'All Works',
    'col.vessels': 'Vessels',
    'col.tiles': 'Architectural Tiles',
    'about.kicker': 'THE HOUSE · PLATFORM & ARCHIVE',
    'about.title': 'RAW CLAY AS STRUCTURAL DIALOGUE',
    'about.p1':
      'Atelier Kiln operates between Jingdezhen’s former porcelain machine hall and an outpost courtyard in Lisbon. Each quarter, invited architects and ceramicists feed raw mineral grog into a single six-day pine reduction firing.',
    'about.p2':
      'Nothing is mass-cast or glazed for glossy uniformity. Relief acoustic wall tiles, brutalist columns, and ash-encrusted vessels remain indexed sequentially before public release.',
    'about.nextShow': 'UPCOMING RECEPTION · APPOINTMENT ONLY',
    'about.showTitle': 'ANAGAMA UNLOADING #09',
    'about.showMeta': 'OCT 24, 2026 · 14:00–19:00 CST · SANBAO VALLEY YARD',
    'about.rsvpCta': 'Book Viewing',
    'footer.note': 'RECREATION OF GENERALADMISSION.HOUSE ARCHITECTURE',
    'footer.hub': 'ARCHIVE HUB',
    'footer.report': 'ANALYSIS REPORT ↗',
    'cart.close': 'Close ×',
    'cart.subtotal': 'Subtotal',
    'cart.tax': 'Wooden crate crating & courier quote at invoice.',
    'cart.total': 'Total',
    'cart.cta': 'Request Acquisition',
    'rsvp.title': 'Anagama Firing #09 Viewing',
    'rsvp.desc': 'Entry to the kiln yard in Sanbao Valley is staggered in 45-minute groups of 12 visitors.',
    'rsvp.submit': 'Confirm Pass',
  },
  zh: {
    'nav.hub': '← 返回索引',
    'nav.index': '索引,',
    'nav.collections': '器物馆藏,',
    'nav.about': '关于公社',
    'nav.reception': '第09号柴窑开窑开放日 · 10月24日',
    'nav.bag': '藏品袋',
    'hero.more': '深入了解 KILN HOUSE',
    'hero.dragHint': '拖拽画布漫游三维藏品 · 点击器物直接入袋',
    'col.kicker': '第 09 窑烧制档案 · 限量编号目录',
    'col.title': '实验陶器与建筑立面陶砖',
    'col.all': '全部作品',
    'col.vessels': '器物雕塑',
    'col.tiles': '建筑陶砖',
    'about.kicker': '工社平台与空间档案馆',
    'about.title': '以生泥粗陶介入建筑结构对话',
    'about.p1':
      'ATELIER KILN 往返于景德镇旧瓷厂机修车间与里斯本庭院之间。每季度邀请建筑师与陶艺家共同将含铁粗矿泥投入一次长达六昼夜的松柴还原焰烧制。',
    'about.p2':
      '拒绝模具批量翻制或均质亮光釉面。所有吸音槽面陶砖、粗粝立柱器皿与落灰雕塑均先按窑位编号建档，再向藏家定量释出。',
    'about.nextShow': '近期线下预约展讯 · 仅限预约入场',
    'about.showTitle': '第09号穴窑出窑特展',
    'about.showMeta': '2026年10月24日 · 14:00–19:00 · 景德镇三宝蓬窑院',
    'about.rsvpCta': '预约看展',
    'footer.note': '参考 GENERALADMISSION.HOUSE 建筑美学重构',
    'footer.hub': '返回展示枢纽',
    'footer.report': '中文逆向报告 ↗',
    'cart.close': '关闭 ×',
    'cart.subtotal': '小计',
    'cart.tax': '定制木箱打包与艺术品物流报价随清单发送。',
    'cart.total': '总计',
    'cart.cta': '提交收藏申请',
    'rsvp.title': '第09号穴窑出窑日预约',
    'rsvp.desc': '三宝蓬窑院实行分时段限流参观，每 45 分钟开放 12 个名额。',
    'rsvp.submit': '确认预约通行证',
  },
};

let lang = 'en';
let filter = 'all';
let cart = [];

// Spatial Drag State
let panX = 0;
let panY = 0;
let targetPanX = 0;
let targetPanY = 0;
let isDragging = false;
let lastPointer = { x: 0, y: 0 };

function renderSpatialCards() {
  const layer = document.getElementById('spatial-cards-layer');
  layer.innerHTML = '';
  CATALOG.forEach((item) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className =
      'spatial-card group border border-[var(--color-separator-strong)] bg-[var(--color-paper)] p-2 text-left shadow-sm hover:border-black';
    el.style.width = `${item.spatial.w}px`;
    el.setAttribute('data-id', item.id);
    el.innerHTML = `
      <div class="overflow-hidden bg-[#f2f1ee]">
        <img src="${item.image}" alt="${item.title[lang]}" referrerpolicy="no-referrer" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div class="mt-2 flex items-baseline justify-between gap-2 text-[10px]">
        <span class="font-mono-ga text-[var(--color-grey)]">${item.code}</span>
        <span class="font-medium uppercase truncate">${item.title[lang]}</span>
      </div>
    `;
    el.addEventListener('click', (e) => {
      if (Math.hypot(targetPanX - panX, targetPanY - panY) > 6) return;
      e.stopPropagation();
      addToCart(item.id);
    });
    layer.appendChild(el);
  });
}

function animateSpatialCloud() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  panX += (targetPanX - panX) * (reduceMotion ? 1 : 0.1);
  panY += (targetPanY - panY) * (reduceMotion ? 1 : 0.1);

  const cards = document.querySelectorAll('.spatial-card');
  cards.forEach((card, idx) => {
    const s = CATALOG[idx].spatial;
    const parallax = 1 + s.z / 300;
    const x = s.x + panX * parallax;
    const y = s.y + panY * parallax;
    card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${s.z}px) rotate(${s.rot}deg)`;
  });
  requestAnimationFrame(animateSpatialCloud);
}

function initSpatialPan() {
  const stage = document.getElementById('index-stage');
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button.ga-btn')) return;
    isDragging = true;
    lastPointer = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPointer.x;
    const dy = e.clientY - lastPointer.y;
    lastPointer = { x: e.clientX, y: e.clientY };
    targetPanX = Math.max(-220, Math.min(220, targetPanX + dx * 0.85));
    targetPanY = Math.max(-140, Math.min(140, targetPanY + dy * 0.85));
  });
  window.addEventListener('pointerup', () => {
    isDragging = false;
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const items = filter === 'all' ? CATALOG : CATALOG.filter((i) => i.type === filter);
  grid.innerHTML = items
    .map(
      (item) => `
      <article class="flex flex-col justify-between bg-[var(--color-paper)] p-5">
        <div>
          <div class="mb-3 flex items-center justify-between font-mono-ga text-[11px] text-[var(--color-grey)]">
            <span>${item.code}</span>
            <span>$${item.price}</span>
          </div>
          <div class="overflow-hidden border border-[var(--color-separator)] bg-[#f4f3ef]">
            <img src="${item.image}" alt="${item.title[lang]}" referrerpolicy="no-referrer" class="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
          </div>
          <h3 class="mt-4 text-base font-medium uppercase tracking-[-0.02em]">${item.title[lang]}</h3>
          <p class="mt-1 font-mono-ga text-[11px] text-[var(--color-grey)]">${item.specs}</p>
        </div>
        <div class="mt-6">
          <button type="button" data-add="${item.id}" class="add-item-btn ga-btn w-full">
            <span class="ga-btn-label flex-1 justify-between">
              <span>${lang === 'zh' ? '收入藏品袋' : 'Add to Bag'}</span>
              <span>$${item.price}</span>
            </span>
            <span class="ga-btn-arrow">+</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.add-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.getAttribute('data-add')));
  });
}

function addToCart(id) {
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  updateCartUI();
  openCartDrawer();
}

function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce((acc, item) => {
    const prod = CATALOG.find((p) => p.id === item.id);
    return acc + (prod ? prod.price * item.qty : 0);
  }, 0);

  document.getElementById('cart-count-badge').textContent = String(totalCount);
  document.getElementById('drawer-cart-count').textContent = String(totalCount);
  document.getElementById('cart-subtotal-val').textContent = `$${totalAmount.toLocaleString()}`;
  document.getElementById('cart-total-val').textContent = `$${totalAmount.toLocaleString()}`;

  const body = document.getElementById('cart-items-body');
  if (cart.length === 0) {
    body.innerHTML = `
      <div class="flex h-full flex-col items-center justify-center py-14 text-center">
        <p class="heading-ga text-lg">${lang === 'zh' ? '藏品袋尚空。' : 'Your cart is empty.'}</p>
        <p class="mt-2 text-xs text-[var(--color-grey)]">${
          lang === 'zh' ? '可拖拽上方三维档案或浏览目录挑选作品。' : 'Explore our kiln firing editions or pan the archive.'
        }</p>
      </div>
    `;
    return;
  }

  body.innerHTML = cart
    .map((entry) => {
      const item = CATALOG.find((p) => p.id === entry.id);
      return `
        <div class="flex items-center justify-between gap-4 border-b border-[var(--color-separator)] py-4">
          <div class="flex items-center gap-3">
            <img src="${item.image}" alt="" referrerpolicy="no-referrer" class="h-14 w-16 border border-[var(--color-separator)] object-cover" />
            <div>
              <p class="font-mono-ga text-[10px] text-[var(--color-grey)]">${item.code}</p>
              <p class="text-sm font-medium uppercase">${item.title[lang]}</p>
              <p class="font-mono-ga text-xs">$${item.price}</p>
            </div>
          </div>
          <div class="flex items-center border border-[var(--color-separator-strong)] text-xs">
            <button type="button" data-dec="${item.id}" class="px-2.5 py-1 hover:bg-black hover:text-white">−</button>
            <span class="px-2 font-mono-ga">${entry.qty}</span>
            <button type="button" data-inc="${item.id}" class="px-2.5 py-1 hover:bg-black hover:text-white">+</button>
          </div>
        </div>
      `;
    })
    .join('');

  body.querySelectorAll('[data-inc]').forEach((b) =>
    b.addEventListener('click', () => {
      const target = cart.find((c) => c.id === b.getAttribute('data-inc'));
      if (target) target.qty += 1;
      updateCartUI();
    })
  );
  body.querySelectorAll('[data-dec]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-dec');
      const target = cart.find((c) => c.id === id);
      if (target) {
        target.qty -= 1;
        if (target.qty <= 0) cart = cart.filter((c) => c.id !== id);
      }
      updateCartUI();
    })
  );
}

function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('is-open');
}
function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('is-open');
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  renderSpatialCards();
  renderCatalog();
  updateCartUI();
}

function init() {
  renderSpatialCards();
  initSpatialPan();
  animateSpatialCloud();
  renderCatalog();
  updateCartUI();

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => {
        c.classList.remove('bg-black', 'text-white', 'border-black');
        c.classList.add('border-[var(--color-separator-strong)]');
      });
      chip.classList.add('bg-black', 'text-white', 'border-black');
      filter = chip.getAttribute('data-filter');
      renderCatalog();
    });
  });

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-drawer').addEventListener('click', (e) => {
    if (e.target.id === 'cart-drawer') closeCartDrawer();
  });

  document.getElementById('cart-checkout-btn').addEventListener('click', () => {
    const msg = document.getElementById('cart-confirm-msg');
    if (cart.length === 0) {
      msg.textContent = lang === 'zh' ? '请先至少选择一件藏品。' : 'Select at least one edition first.';
      return;
    }
    msg.textContent =
      lang === 'zh'
        ? `✓ 已登记收藏意向单（共 ${cart.reduce((s, c) => s + c.qty, 0)} 件），清单编号 AK-REQ-09。`
        : `✓ Studio acquisition request queued (#AK-REQ-09).`;
    cart = [];
    updateCartUI();
  });

  const dialog = document.getElementById('reception-dialog');
  const openRsvp = () => dialog.showModal();
  document.getElementById('open-reception-btn').addEventListener('click', openRsvp);
  document.getElementById('about-rsvp-btn').addEventListener('click', openRsvp);
  document.getElementById('close-reception-btn').addEventListener('click', () => dialog.close());
  document.getElementById('reception-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('rsvp-status').textContent =
      lang === 'zh' ? '✓ 已登记三宝蓬窑院访客证，请按预约时间凭邮箱入场。' : '✓ Kiln yard entry pass reserved.';
  });
}

init();
