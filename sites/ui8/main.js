// ============================================================================
// ECHOGRID 声栅实验室 — Interactive Audio Asset Marketplace Engine
// ============================================================================

const ASSETS = [
  {
    id: 'hydraulic-press-foley',
    titleZh: '重型机械与液压精密拟音母带',
    titleEn: 'Heavy Hydraulic & Precision Latch Foley',
    category: 'foley',
    engine: 'Wwise',
    author: 'Klangwerk 台北拟音棚',
    format: 'Wwise / 24bit 192kHz',
    price: 268,
    popularity: 98,
    image: '/src/assets/images/echogrid_foley_bench_1796929643399.jpg',
    soundPreset: 'metallic',
  },
  {
    id: 'anechoic-ir-vault',
    titleZh: '几何消声室与玄武岩洞窟空间脉冲 IR',
    titleEn: 'Geometric Anechoic & Basalt Cavern IR Pack',
    category: 'ir',
    engine: 'Unreal 5',
    author: 'NORD-04 声学实验室',
    format: 'UE5 MetaSounds / WAV',
    price: 320,
    popularity: 95,
    image: '/src/assets/images/echogrid_anechoic_chamber_1796929662039.jpg',
    soundPreset: 'shimmer',
  },
  {
    id: 'obsidian-modular-wavetable',
    titleZh: '黑色阳极模块合成器 FM 脉冲波表集',
    titleEn: 'Anodized Modular Patchbay FM Wavetable',
    category: 'synth',
    engine: 'Kontakt',
    author: 'MONOLITH 声波造物',
    format: 'Kontakt 7 / Serum',
    price: 198,
    popularity: 91,
    image: '/src/assets/images/echogrid_modular_synth_1796929643997.jpg',
    soundPreset: 'synth',
  },
  {
    id: 'titanium-rotary-ui-clicks',
    titleZh: '精密钛合金旋钮与车载硬件阻尼触感音库',
    titleEn: 'Machined Titanium Rotary & Cockpit Haptics',
    category: 'engine',
    engine: 'Wwise',
    author: 'ECHOGRID 实验室开源组',
    format: 'Wwise / 96kHz WAV',
    price: 0,
    popularity: 99,
    image: '/src/assets/images/echogrid_spectral_hardware_1796929662249.jpg',
    soundPreset: 'click',
  },
  {
    id: 'volcanic-quartz-fracture',
    titleZh: '玄武岩碎裂、玻璃共振与极寒冰川摩擦音',
    titleEn: 'Volcanic Quartz Fracture & Glacial Scrape',
    category: 'foley',
    engine: 'WAV 24bit',
    author: 'Klangwerk 台北拟音棚',
    format: 'WAV 24bit UCS',
    price: 148,
    popularity: 86,
    image: '/src/assets/images/echogrid_foley_bench_1796929643399.jpg',
    soundPreset: 'shimmer',
  },
  {
    id: 'vacuum-tube-sub-engine',
    titleZh: '电子管低频母线与近未来舰桥环境底噪系统',
    titleEn: 'Vacuum Tube Sub-Bus & Bridge Ambience Kit',
    category: 'engine',
    engine: 'Unreal 5',
    author: 'MONOLITH 声波造物',
    format: 'UE5 MetaSounds',
    price: 0,
    popularity: 92,
    image: '/src/assets/images/echogrid_spectral_hardware_1796929662249.jpg',
    soundPreset: 'synth',
  },
];

const state = {
  lang: 'zh',
  category: 'all',
  engine: 'all',
  freeOnly: false,
  sort: 'popular',
  query: '',
  billing: 'annual',
  playingId: null,
  bag: ['titanium-rotary-ui-clicks'],
};

let audioCtx = null;
function playAcousticPreview(preset) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;
  const master = audioCtx.createGain();
  master.connect(audioCtx.destination);
  master.gain.setValueAtTime(0.001, now);

  if (preset === 'click') {
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1420, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.06);
    master.gain.exponentialRampToValueAtTime(0.24, now + 0.005);
    master.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(master);
    osc.start(now);
    osc.stop(now + 0.1);
  } else if (preset === 'metallic') {
    [220, 587, 932].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.68, now + 0.35);
      osc.connect(master);
      osc.start(now);
      osc.stop(now + 0.38);
    });
    master.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
    master.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  } else if (preset === 'shimmer') {
    [196, 293.66, 440, 587.33].forEach((freq) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(master);
      osc.start(now);
      osc.stop(now + 0.65);
    });
    master.gain.exponentialRampToValueAtTime(0.14, now + 0.12);
    master.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  } else {
    const carrier = audioCtx.createOscillator();
    const mod = audioCtx.createOscillator();
    const modGain = audioCtx.createGain();
    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(110, now);
    mod.frequency.setValueAtTime(220, now);
    modGain.gain.setValueAtTime(85, now);
    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(master);
    master.gain.exponentialRampToValueAtTime(0.2, now + 0.04);
    master.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    carrier.start(now);
    mod.start(now);
    carrier.stop(now + 0.58);
    mod.stop(now + 0.58);
  }
}

function getFilteredAssets() {
  const q = state.query.trim().toLowerCase();
  const list = ASSETS.filter((item) => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    if (state.engine !== 'all' && item.engine !== state.engine) return false;
    if (state.freeOnly && item.price !== 0) return false;
    if (q) {
      const hay = `${item.titleZh} ${item.titleEn} ${item.author} ${item.format}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    return [...list].sort((a, b) => a.price - b.price);
  }
  if (state.sort === 'popular') {
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }
  return list;
}

function renderCatalog() {
  const grid = document.getElementById('asset-grid');
  const countEl = document.getElementById('asset-result-count');
  if (!grid) return;

  const items = getFilteredAssets();
  if (countEl) {
    countEl.textContent =
      state.lang === 'zh' ? `共筛选出 ${items.length} 套认证声学工程` : `${items.length} verified audio kits`;
  }

  if (items.length === 0) {
    grid.innerHTML = `<div class="eg-empty-state">${
      state.lang === 'zh'
        ? '当前筛选条件下未找到匹配音库，请放宽引擎格式或清空关键词。'
        : 'No matching sound kits under current filters.'
    }</div>`;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const inBag = state.bag.includes(item.id);
      const isPlaying = state.playingId === item.id;
      const title = state.lang === 'zh' ? item.titleZh : item.titleEn;
      const priceLabel = item.price === 0 ? (state.lang === 'zh' ? '限时免费' : 'FREE') : `¥${item.price}`;
      const playText = isPlaying
        ? state.lang === 'zh'
          ? '● 声波试听中'
          : '● Auditioning'
        : state.lang === 'zh'
          ? '▶ 试听母带'
          : '▶ Audition';
      const bagLabel = inBag
        ? state.lang === 'zh'
          ? '✓ 已入包'
          : '✓ In Kit'
        : state.lang === 'zh'
          ? '+ 工程包'
          : '+ Add Kit';

      return `
        <article class="eg-card" data-asset-id="${item.id}">
          <div class="eg-card-media">
            <img
              src="${item.image}"
              alt="${title}"
              referrerpolicy="no-referrer"
              onerror="this.style.opacity='0.25'"
            />
            <button
              type="button"
              class="eg-play-btn ${isPlaying ? 'is-playing' : ''}"
              data-play-id="${item.id}"
            >${playText}</button>
          </div>
          <div class="eg-card-body">
            <h3 class="eg-card-title">${title}</h3>
            <div class="eg-card-meta">
              <span>${item.author}</span>
              <span class="eg-format-chip">${item.format}</span>
            </div>
            <div class="eg-card-footer">
              <span class="eg-price ${item.price === 0 ? 'eg-price--free' : ''}">${priceLabel}</span>
              <button type="button" class="eg-add-btn ${inBag ? 'in-bag' : ''}" data-bag-id="${item.id}">
                ${bagLabel}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderBag() {
  const countBadge = document.getElementById('header-bag-count');
  const drawerItems = document.getElementById('drawer-items');
  const subtotalEl = document.getElementById('drawer-subtotal');

  if (countBadge) countBadge.textContent = String(state.bag.length);
  if (!drawerItems || !subtotalEl) return;

  const chosen = ASSETS.filter((a) => state.bag.includes(a.id));
  const total = chosen.reduce((sum, a) => sum + a.price, 0);
  subtotalEl.textContent = `¥${total}`;

  if (chosen.length === 0) {
    drawerItems.innerHTML = `<div class="eg-empty-state">${
      state.lang === 'zh' ? '工程包当前为空，可在目录中任选音频资产加入。' : 'Your kit bag is empty.'
    }</div>`;
    return;
  }

  drawerItems.innerHTML = chosen
    .map(
      (item) => `
      <div class="eg-drawer-row">
        <div>
          <div style="font-weight:700;font-size:0.88rem">${state.lang === 'zh' ? item.titleZh : item.titleEn}</div>
          <div style="font-size:0.76rem;color:var(--eg-ink-muted);font-family:var(--eg-font-mono)">
            ${item.format} · ${item.price === 0 ? 'FREE' : `¥${item.price}`}
          </div>
        </div>
        <button type="button" class="eg-btn eg-btn--ghost" style="padding:5px 10px;font-size:0.76rem" data-remove-bag="${item.id}">
          移除
        </button>
      </div>`
    )
    .join('');
}

function renderBilling() {
  const proEl = document.getElementById('price-pro');
  const studioEl = document.getElementById('price-studio');
  const lifeEl = document.getElementById('price-lifetime');
  if (!proEl || !studioEl || !lifeEl) return;

  if (state.billing === 'annual') {
    proEl.innerHTML = '¥680 <small>/ 年（省 35%）</small>';
    studioEl.innerHTML = '¥1,680 <small>/ 年（5 席团队）</small>';
    lifeEl.innerHTML = '¥3,280 <small>/ 永久全库解锁</small>';
  } else {
    proEl.innerHTML = '¥89 <small>/ 月</small>';
    studioEl.innerHTML = '¥218 <small>/ 月（5 席团队）</small>';
    lifeEl.innerHTML = '¥3,280 <small>/ 永久买断</small>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  renderBag();
  renderBilling();

  // Category & Engine Pills
  document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-filter-cat') || 'all';
      document.querySelectorAll('[data-filter-cat]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCatalog();
    });
  });

  document.querySelectorAll('[data-filter-engine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.engine = btn.getAttribute('data-filter-engine') || 'all';
      document.querySelectorAll('[data-filter-engine]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCatalog();
    });
  });

  // Mosaic quick category links
  document.querySelectorAll('[data-jump-cat]').forEach((tile) => {
    tile.addEventListener('click', () => {
      const targetCat = tile.getAttribute('data-jump-cat') || 'all';
      state.category = targetCat;
      document.querySelectorAll('[data-filter-cat]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-filter-cat') === targetCat);
      });
      renderCatalog();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Free toggle, sort, search
  const freeToggle = document.getElementById('toggle-free');
  freeToggle?.addEventListener('click', () => {
    state.freeOnly = !state.freeOnly;
    freeToggle.classList.toggle('is-active', state.freeOnly);
    renderCatalog();
  });

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalog-search')?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalog();
  });

  // Event delegation for Grid Play + Bag Add
  document.getElementById('asset-grid')?.addEventListener('click', (e) => {
    const playBtn = e.target.closest('[data-play-id]');
    if (playBtn) {
      const id = playBtn.getAttribute('data-play-id');
      const asset = ASSETS.find((a) => a.id === id);
      if (asset) {
        state.playingId = id;
        playAcousticPreview(asset.soundPreset);
        renderCatalog();
        window.setTimeout(() => {
          if (state.playingId === id) {
            state.playingId = null;
            renderCatalog();
          }
        }, 700);
      }
      return;
    }

    const bagBtn = e.target.closest('[data-bag-id]');
    if (bagBtn) {
      const id = bagBtn.getAttribute('data-bag-id');
      if (!id) return;
      if (state.bag.includes(id)) {
        state.bag = state.bag.filter((item) => item !== id);
      } else {
        state.bag = [...state.bag, id];
      }
      renderCatalog();
      renderBag();
    }
  });

  // Drawer open/close + remove
  const drawerBackdrop = document.getElementById('bag-drawer-backdrop');
  document.getElementById('open-bag-btn')?.addEventListener('click', () => {
    drawerBackdrop?.classList.add('is-open');
  });
  document.getElementById('close-bag-btn')?.addEventListener('click', () => {
    drawerBackdrop?.classList.remove('is-open');
  });
  drawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) drawerBackdrop.classList.remove('is-open');
  });

  document.getElementById('drawer-items')?.addEventListener('click', (e) => {
    const rem = e.target.closest('[data-remove-bag]');
    if (!rem) return;
    const id = rem.getAttribute('data-remove-bag');
    state.bag = state.bag.filter((item) => item !== id);
    renderCatalog();
    renderBag();
  });

  document.getElementById('checkout-bag-btn')?.addEventListener('click', () => {
    const status = document.getElementById('drawer-status');
    if (status) {
      status.textContent =
        state.bag.length > 0
          ? '✓ 商用授权码与工程母带校验包已生成至本地下载队列。'
          : '请先向工程包添加至少 1 套资产。';
    }
  });

  // Billing toggle
  document.querySelectorAll('[data-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.billing = btn.getAttribute('data-billing') || 'annual';
      document.querySelectorAll('[data-billing]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBilling();
    });
  });

  // Weekly drop newsletter validation
  document.getElementById('drop-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('drop-email');
    const msg = document.getElementById('drop-status');
    if (!input || !msg) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      msg.textContent = '请输入有效的常用电子邮箱地址。';
      return;
    }
    msg.textContent = '✓ 已订阅每周五声栅免费母带与空间脉冲特辑！';
    input.value = '';
  });

  // Lang switch
  document.getElementById('lang-toggle')?.addEventListener('click', (e) => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    e.target.textContent = state.lang === 'zh' ? 'EN' : '中文';
    renderCatalog();
    renderBag();
  });
});
