// ============================================================================
// ZIYUN 字云格物 — Chinese Display Type & 3D Packaging Mockup Marketplace
// ============================================================================

const ASSETS = [
  {
    id: 'ziyun-song-variable',
    titleZh: '字云清刻宋 · 可变字重中文标题字族（GB2312）',
    titleEn: 'Ziyun Qingke Song · Variable CJK Display Typeface',
    category: 'type',
    format: 'OTF / Variable',
    author: '字云造字社 Shanghai',
    formatLabel: 'OTF / Variable WOFF2',
    price: 380,
    popularity: 99,
    sampleText: '万象入墨 · 形意共生',
    image: '/src/assets/images/ziyun_typography_specimen_card_1796931425315.jpg',
  },
  {
    id: 'amber-serum-box-3d',
    titleZh: '护肤玻璃滴管瓶与压纹灰卡礼盒 3D 样机套组',
    titleEn: 'Amber Dropper & Embossed Carton 3D Mockup Pack',
    category: 'mockup',
    format: 'Blender / PSD',
    author: 'MONOFORM 物型厂',
    formatLabel: 'Blender 4.2 / PSD',
    price: 248,
    popularity: 96,
    sampleText: '纯净植物精粹 · 实验室配方',
    image: '/src/assets/images/ziyun_packaging_mockup_3d_1796931427442.jpg',
  },
  {
    id: 'monograph-editorial-grid',
    titleZh: '建筑艺术精装画册与多栏出版网格 InDesign 模板',
    titleEn: 'Art Monograph Spread & Editorial Grid System',
    category: 'editorial',
    format: 'InDesign / Figma',
    author: 'BANYE 半页出版组',
    formatLabel: 'InDesign / Figma',
    price: 198,
    popularity: 92,
    sampleText: '结构与留白 · 第一辑双月刊',
    image: '/src/assets/images/ziyun_book_spread_mockup_1796931428501.jpg',
  },
  {
    id: 'hologram-tea-can-pack',
    titleZh: '新茶饮拉丝铝罐与全息烫银腰封 3D 包装模型库',
    titleEn: 'Craft Tea Can & Holographic Foil Sleeve 3D Kit',
    category: 'mockup',
    format: 'Blender / PSD',
    author: 'MONOFORM 物型厂',
    formatLabel: 'Blender / Cinema4D',
    price: 268,
    popularity: 94,
    sampleText: '东方乌龙冷萃 · 限量双罐',
    image: '/src/assets/images/ziyun_beverage_can_mockup_1796931427420.jpg',
  },
  {
    id: 'zhuyun-grotesque-trial',
    titleZh: '竹韵几何无衬线标题字体（开源个人与试排授权）',
    titleEn: 'Zhuyun Geometric Grotesque · Free Specimen Pack',
    category: 'type',
    format: 'OTF / Variable',
    author: '字云造字社 Shanghai',
    formatLabel: 'OTF / Figma Font',
    price: 0,
    popularity: 98,
    sampleText: '清晰有力 · 现代中文几何字',
    image: '/src/assets/images/ziyun_typography_specimen_card_1796931425315.jpg',
  },
  {
    id: 'kinetic-type-reel-kit',
    titleZh: '播客片头与品牌发布会动态字体排印 Motion 工程',
    titleEn: 'Kinetic Title & Brand Launch Motion Pack',
    category: 'motion',
    format: 'After Effects',
    author: 'FRAMEWORKS 动态社',
    formatLabel: 'AE / Lottie JSON',
    price: 0,
    popularity: 90,
    sampleText: '2026 春季新品发布 · 帧态排印',
    image: '/src/assets/images/ziyun_book_spread_mockup_1796931428501.jpg',
  },
];

const state = {
  lang: 'zh',
  category: 'all',
  format: 'all',
  freeOnly: false,
  sort: 'popular',
  query: '',
  billing: 'annual',
  bag: ['zhuyun-grotesque-trial'],
};

function filteredAssets() {
  const q = state.query.trim().toLowerCase();
  const res = ASSETS.filter((a) => {
    if (state.category !== 'all' && a.category !== state.category) return false;
    if (state.format !== 'all' && a.format !== state.format) return false;
    if (state.freeOnly && a.price !== 0) return false;
    if (q) {
      const hay = `${a.titleZh} ${a.titleEn} ${a.author} ${a.formatLabel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') return [...res].sort((a, b) => a.price - b.price);
  return [...res].sort((a, b) => b.popularity - a.popularity);
}

function renderGrid() {
  const grid = document.getElementById('asset-grid');
  const count = document.getElementById('result-count');
  if (!grid) return;

  const list = filteredAssets();
  if (count) {
    count.textContent =
      state.lang === 'zh' ? `共精选 ${list.length} 套商用设计资产` : `${list.length} commercial design kits`;
  }

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:48px;text-align:center;border:1px dashed var(--zy-border-strong);border-radius:18px;color:var(--zy-ink-muted)">
      未找到匹配素材，请放宽宿主格式筛选或清除关键词。
    </div>`;
    return;
  }

  grid.innerHTML = list
    .map((item) => {
      const inBag = state.bag.includes(item.id);
      const title = state.lang === 'zh' ? item.titleZh : item.titleEn;
      const priceText = item.price === 0 ? (state.lang === 'zh' ? '免费试用版' : 'FREE') : `¥${item.price}`;
      const bagText = inBag ? (state.lang === 'zh' ? '✓ 已入素材袋' : '✓ In Bag') : state.lang === 'zh' ? '+ 加入素材袋' : '+ Add Bag';

      return `
        <article class="zy-card">
          <div class="zy-card-media">
            <img src="${item.image}" alt="${title}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.25'" />
            <button type="button" class="zy-inspect-btn" data-inspect-id="${item.id}">👁 实时试排预览</button>
          </div>
          <div class="zy-card-body">
            <h3 class="zy-card-title">${title}</h3>
            <div class="zy-card-meta">
              <span>${item.author}</span>
              <span class="zy-fmt-chip">${item.formatLabel}</span>
            </div>
            <div class="zy-card-foot">
              <span class="zy-price ${item.price === 0 ? 'zy-price--free' : ''}">${priceText}</span>
              <button type="button" class="zy-add-btn ${inBag ? 'in-bag' : ''}" data-bag-id="${item.id}">${bagText}</button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function renderBag() {
  const badge = document.getElementById('header-bag-count');
  const itemsEl = document.getElementById('bag-items');
  const subEl = document.getElementById('bag-subtotal');
  if (badge) badge.textContent = String(state.bag.length);
  if (!itemsEl || !subEl) return;

  const chosen = ASSETS.filter((a) => state.bag.includes(a.id));
  const sum = chosen.reduce((acc, a) => acc + a.price, 0);
  subEl.textContent = `¥${sum}`;

  if (chosen.length === 0) {
    itemsEl.innerHTML = `<div style="padding:32px;text-align:center;color:var(--zy-ink-muted)">素材袋暂无资产，请在市集任选加入。</div>`;
    return;
  }

  itemsEl.innerHTML = chosen
    .map(
      (item) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px;border-radius:12px;background:var(--zy-bg);border:1px solid var(--zy-border)">
        <div>
          <div style="font-weight:700;font-size:0.86rem">${state.lang === 'zh' ? item.titleZh : item.titleEn}</div>
          <div style="font-size:0.74rem;color:var(--zy-ink-muted);font-family:var(--zy-font-mono)">${item.formatLabel} · ${
            item.price === 0 ? 'FREE' : `¥${item.price}`
          }</div>
        </div>
        <button type="button" class="zy-btn zy-btn--ghost" style="padding:5px 10px;font-size:0.74rem" data-remove-id="${item.id}">移除</button>
      </div>`
    )
    .join('');
}

function renderBilling() {
  const p1 = document.getElementById('price-pro');
  const p2 = document.getElementById('price-studio');
  const p3 = document.getElementById('price-lifetime');
  if (!p1 || !p2 || !p3) return;
  if (state.billing === 'annual') {
    p1.innerHTML = '¥690 <small>/ 年（省 35%）</small>';
    p2.innerHTML = '¥1,780 <small>/ 年（5 席团队）</small>';
    p3.innerHTML = '¥3,480 <small>/ 全库永久买断</small>';
  } else {
    p1.innerHTML = '¥92 <small>/ 月</small>';
    p2.innerHTML = '¥228 <small>/ 月（5 席团队）</small>';
    p3.innerHTML = '¥3,480 <small>/ 一次性买断</small>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderGrid();
  renderBag();
  renderBilling();

  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-cat') || 'all';
      document.querySelectorAll('[data-cat]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGrid();
    });
  });

  document.querySelectorAll('[data-fmt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.format = btn.getAttribute('data-fmt') || 'all';
      document.querySelectorAll('[data-fmt]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGrid();
    });
  });

  document.querySelectorAll('[data-jump-cat]').forEach((tile) => {
    tile.addEventListener('click', () => {
      const cat = tile.getAttribute('data-jump-cat') || 'all';
      state.category = cat;
      document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-cat') === cat));
      renderGrid();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('free-toggle')?.addEventListener('click', (e) => {
    state.freeOnly = !state.freeOnly;
    e.currentTarget.classList.toggle('is-active', state.freeOnly);
    renderGrid();
  });

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderGrid();
  });

  document.getElementById('search-input')?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  const specModal = document.getElementById('spec-modal');
  const specInput = document.getElementById('spec-live-input');
  const specStage = document.getElementById('spec-stage');
  const specWeight = document.getElementById('spec-weight');

  document.getElementById('asset-grid')?.addEventListener('click', (e) => {
    const inspectBtn = e.target.closest('[data-inspect-id]');
    if (inspectBtn) {
      const item = ASSETS.find((a) => a.id === inspectBtn.getAttribute('data-inspect-id'));
      if (item && specModal && specInput && specStage) {
        document.getElementById('spec-title').textContent = item.titleZh;
        specInput.value = item.sampleText;
        specStage.textContent = item.sampleText;
        specModal.classList.add('is-open');
      }
      return;
    }

    const bagBtn = e.target.closest('[data-bag-id]');
    if (bagBtn) {
      const id = bagBtn.getAttribute('data-bag-id');
      if (!id) return;
      state.bag = state.bag.includes(id) ? state.bag.filter((x) => x !== id) : [...state.bag, id];
      renderGrid();
      renderBag();
    }
  });

  specInput?.addEventListener('input', (e) => {
    if (specStage) specStage.textContent = e.target.value || '字云格物 · 中文排印样张';
  });

  specWeight?.addEventListener('input', (e) => {
    if (specStage) specStage.style.fontWeight = e.target.value;
  });

  document.getElementById('close-spec-btn')?.addEventListener('click', () => specModal?.classList.remove('is-open'));
  specModal?.addEventListener('click', (e) => {
    if (e.target === specModal) specModal.classList.remove('is-open');
  });

  const bagDrawer = document.getElementById('bag-drawer');
  document.getElementById('open-bag-btn')?.addEventListener('click', () => bagDrawer?.classList.add('is-open'));
  document.getElementById('close-bag-btn')?.addEventListener('click', () => bagDrawer?.classList.remove('is-open'));
  bagDrawer?.addEventListener('click', (e) => {
    if (e.target === bagDrawer) bagDrawer.classList.remove('is-open');
  });

  document.getElementById('bag-items')?.addEventListener('click', (e) => {
    const rem = e.target.closest('[data-remove-id]');
    if (!rem) return;
    state.bag = state.bag.filter((x) => x !== rem.getAttribute('data-remove-id'));
    renderGrid();
    renderBag();
  });

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    const st = document.getElementById('bag-status');
    if (st) {
      st.textContent = state.bag.length ? '✓ 已生成字体商用许可书与打包下载链接！' : '请先加入至少一套设计资产。';
    }
  });

  document.querySelectorAll('[data-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.billing = btn.getAttribute('data-billing') || 'annual';
      document.querySelectorAll('[data-billing]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBilling();
    });
  });

  document.getElementById('drop-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('drop-email')?.value.trim() || '';
    const msg = document.getElementById('drop-msg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (msg) msg.textContent = '请输入正确的常用邮箱地址。';
      return;
    }
    if (msg) msg.textContent = '✓ 已订阅每周五免费中文字体试排与 3D 样机礼盒掉落！';
  });

  document.getElementById('lang-toggle')?.addEventListener('click', (e) => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    e.target.textContent = state.lang === 'zh' ? 'EN' : '中文';
    renderGrid();
    renderBag();
  });
});
