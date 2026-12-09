/* ==========================================================================
   GRITWORK CYCLING LAB — Storefront Mechanics & Bench Science Logic
   ========================================================================== */

const PRODUCTS = {
  sku1: {
    id: 'sku1',
    titleEn: 'Wax Brick 02 (Paraffin + Tungsten)',
    titleZh: '02 号热熔链蜡砖（精炼石蜡 + 二硫化钨）',
    defaultSize: '500g',
    defaultPrice: 28,
  },
  sku2: {
    id: 'sku2',
    titleEn: 'Cassette Prep Bath 01',
    titleZh: '01 号飞轮超声波前处理液',
    defaultSize: '500ml',
    defaultPrice: 22,
  },
  sku3: {
    id: 'sku3',
    titleEn: 'DWR Shell Rescue Wash',
    titleZh: 'DWR 防水透气冲锋衣中性洗液',
    defaultSize: '500ml',
    defaultPrice: 24,
  },
};

const selectedVariant = {
  sku1: { size: '500g', price: 28 },
  sku2: { size: '500ml', price: 22 },
  sku3: { size: '500ml', price: 24 },
};

const BENCH_MODES = {
  wax: {
    labelEn: 'Highland Wet Abrasion Test · 500km',
    labelZh: '苏格兰高地泥水磨损实测 · 500km',
    deltaEn: '14× Less Wear',
    deltaZh: '磨损降低 14 倍',
    aNameEn: 'Gritwork Wax Brick 02',
    aNameZh: 'Gritwork 固体热熔蜡',
    aValEn: '0.08% chain stretch',
    aValZh: '0.08% 链条拉伸量',
    aPct: 14,
    bNameEn: 'Conventional Wet Lube',
    bNameZh: '常规湿性链条油',
    bValEn: '1.12% chain stretch',
    bValZh: '1.12% 链条拉伸量',
    bPct: 92,
    noteEn: 'Measured on 12-speed stainless gravel chains across 500km wet slate fire roads with zero mid-ride oil top-ups.',
    noteZh: '在 500 公里碎石泥水林道中对 12 速不锈钢链条进行的实测数据，全程零补油。',
  },
  membrane: {
    labelEn: '3-Layer ePTFE Hydrostatic Recovery · 10 Washes',
    labelZh: '三层防水膜耐静水压保留率 · 洗涤 10 次后',
    deltaEn: '98% Pore Openness',
    deltaZh: '98% 微孔透气保留',
    aNameEn: 'Gritwork pH 7.0 Shell Wash',
    aNameZh: 'Gritwork pH 7.0 中性洗液',
    aValEn: '98% breathable recovery',
    aValZh: '98% 透气微孔保持畅通',
    aPct: 96,
    bNameEn: 'Household Laundry Soap',
    bNameZh: '普通家用洗衣液',
    bValEn: '31% membrane pore blockage',
    bValZh: '31% 防水微孔被残留堵塞',
    bPct: 31,
    noteEn: 'Standard laundry detergents contain brighteners and softeners that coat microscopic pores; pH-neutral non-ionic surfactants rinse completely clear.',
    noteZh: '家用洗衣液中的增白剂与柔顺剂会堵塞防水薄膜微孔；中性非离子表活可彻底漂洗零残留。',
  },
};

const I18N = {
  en: {
    brand: 'gritwork™',
    'top.shipping': 'FREE UK & EU DISPATCH ON ORDERS £45+ · ZERO PTFE FORMULATIONS',
    'nav.shop': 'Shop All',
    'nav.science': 'Drivetrain Math',
    'nav.formulation': 'Formulation',
    'nav.field': 'In Use',
    'nav.bag': 'Bag',
    'hero.loc': 'Glasgow Lab',
    'hero.spec': '100% Biodegradable Wax',
    'hero.title': 'Everyday essentials for wet-weather bikes',
    'hero.sub': 'Hot-melt paraffin drive protection and membrane-safe rain washes engineered in Scotland.',
    'hero.cta': 'Shop Kits',
    'press.q1': '“gritwork™ signals a quiet revolution in gravel care.”',
    'press.q2': '“Best New Workshop Essential.”',
    'press.q3': '“Kills chain paste without stripping gore membranes.”',
    'press.q4': '“Tested through 400km of Highland bog.”',
    'shop.kicker': 'Core Workshop Lineup',
    'shop.title': 'Shop Everyday Lab',
    'shop.meta': '3 Formulations · Direct Workshop Dispatch',
    'sku1.title': 'Wax Brick 02 (Paraffin + Tungsten)',
    'sku1.desc': '500g dry hot-melt block · Zero road-grit magnet, 900km per dip.',
    'sku2.title': 'Cassette Prep Bath 01',
    'sku2.desc': 'Biodegradable citrus-ester strip solution prior to first wax melt.',
    'sku3.title': 'DWR Shell Rescue Wash',
    'sku3.desc': 'pH 7.0 non-ionic wash + pore restore · Zero residue on waterproof film.',
    'shop.add': 'Add to Bag',
    'sci.kicker': 'For riders who clean properly',
    'sci.title': 'We don’t clog waterproof pores.',
    'sci.body': 'Wet oil lubricants turn road silica into grinding paste within 15 kilometers. And standard household detergent coats DWR membranes in optical brighteners that kill beading overnight.',
    'bench.tab1': 'Solid Wax vs Wet Oil',
    'bench.tab2': 'Shell Wash vs Soap',
    'disc.title': 'Inside the Formula',
    'spec1.title': '74°C Low-Drag Hydrophobic Melt',
    'spec1.desc': 'Formulated with food-grade refined paraffin and micronized WS2 (tungsten disulfide) to shed water droplets without attracting mud paste.',
    'spec2.title': '7.0 pH Zero-Optical Shell Wash',
    'spec2.desc': 'Zero perfumes, softeners, or hydrophobic silicones—cleans salt crust cleanly while preserving factory ePTFE breathability.',
    'spec3.title': 'Runoff-Safe Trail Chemistry',
    'spec3.desc': 'Every flake that wears off along highland streams contains zero persistent fluoropolymers or petroleum solvents.',
    'banner.kicker': 'Field Standard',
    'banner.title': 'Tested in real downpours. Riders love it.',
    'inuse.title': 'gritwork™ in use',
    'use1.title': 'Peat Crossing Wax Test',
    'use2.title': 'Dry Brush Cassette Reset',
    'use3.title': 'Aluminum Workshop Batch',
    'use4.title': 'DWR Storm Jacket Care',
    'footer.lead': 'Join the clean-drivetrain dispatch for small-batch wax drops and winter test logs.',
    'footer.signup': 'Sign Up',
    'footer.col1': 'Quick Links',
    'footer.col2': 'Workshop',
    'bag.title': 'Workshop Bag',
    'bag.subtotal': 'Subtotal',
    'bag.checkout': 'Dispatch Order',
  },
  zh: {
    brand: 'gritwork™ 粗砂实验室',
    'top.shipping': '满 £45 免英国及欧盟邮费 · 全线零含氟 PTFE 配方',
    'nav.shop': '全部产品',
    'nav.science': '传动实测',
    'nav.formulation': '配方机理',
    'nav.field': '泥泞实拍',
    'nav.bag': '装备袋',
    'hero.loc': '格拉斯哥化学车间',
    'hero.spec': '100% 可降解冷浸蜡',
    'hero.title': '雨雪碎石公路车的日常护理基准',
    'hero.sub': '苏格兰雨雾湿地研发的热熔石蜡链条保护与不伤膜中性冲锋衣洗剂。',
    'hero.cta': '选购套装',
    'press.q1': '“gritwork™ 正在悄悄改写全天候砾石骑行的保养规范。”',
    'press.q2': '“年度最值得常备的车房护理单品。”',
    'press.q3': '“彻底告别黑泥糊链条，同时不破坏压胶透气膜。”',
    'press.q4': '“经受 400 公里高地泥沼暴雨连续冲刷验证。”',
    'shop.kicker': '车房核心三件套',
    'shop.title': '车间直发产品清单',
    'shop.meta': '3 款核心配方 · 格拉斯哥直发',
    'sku1.title': '02 号热熔链蜡砖（石蜡 + 二硫化钨）',
    'sku1.desc': '干燥疏水不沾泥沙，单次热浸续航可达 900 公里。',
    'sku2.title': '01 号飞轮前处理脱脂浴',
    'sku2.desc': '柑橘酯生物可降解溶剂，初次上蜡前一步彻底清油。',
    'sku3.title': 'DWR 暴雨冲锋衣中性修护洗液',
    'sku3.desc': 'pH 7.0 非离子无残留配方，洗净泥盐同时唤醒荷叶拒水。',
    'shop.add': '加入装备袋',
    'sci.kicker': '写给真正爱护器材的骑手',
    'sci.title': '我们绝不堵塞防水膜的呼吸微孔。',
    'sci.body': '湿性链条油在雨骑 15 公里内就会把路面石英砂吸附成研磨膏；而普通家用洗衣液里的荧光增白剂与柔顺剂，洗一次就能封死防风防水膜孔。',
    'bench.tab1': '热熔蜡 vs 湿性油',
    'bench.tab2': '中性洗液 vs 洗衣液',
    'disc.title': '拆解配方硬指标',
    'spec1.title': '74°C 低阻疏水微晶熔点',
    'spec1.desc': '采用高精炼石蜡配伍微米级二硫化钨（WS2），在泥水中快速排斥水滴而不吸附砂砾。',
    'spec2.title': 'pH 7.0 零荧光增白中性体系',
    'spec2.desc': '不含香精、硅油柔顺剂或阳离子成分，清除汗盐污渍同时保留原厂 ePTFE 透气率。',
    'spec3.title': '溪流友好的零 PTFE 环境标准',
    'spec3.desc': '随路况剥落的每一丝微蜡碎屑均不含永久性含氟聚合物或芳香烃石油溶剂。',
    'banner.kicker': '野战检验',
    'banner.title': '实景暴雨测试通过。链条干爽如新。',
    'inuse.title': 'gritwork™ 现场实拍',
    'use1.title': '凯恩戈姆泥沼涉水实测',
    'use2.title': '干刷直清零黑泥飞轮',
    'use3.title': '再生铝瓶工坊小批量灌装',
    'use4.title': '30°C 低温冲锋衣防泼水复原',
    'footer.lead': '订阅实验室简报，获取下一批微晶蜡开炉与冬季高地路测报告。',
    'footer.signup': '订阅',
    'footer.col1': '快速导航',
    'footer.col2': '制造车间',
    'bag.title': '车间装备袋',
    'bag.subtotal': '小计',
    'bag.checkout': '确认车房发货',
  },
};

let currentLang = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentBench = 'wax';
const cart = [];

function renderBench(mode) {
  currentBench = mode;
  const data = BENCH_MODES[mode];
  if (!data) return;
  const zh = currentLang === 'zh';
  document.getElementById('bench-label').textContent = zh ? data.labelZh : data.labelEn;
  document.getElementById('bench-delta').textContent = zh ? data.deltaZh : data.deltaEn;
  document.getElementById('bench-a-name').textContent = zh ? data.aNameZh : data.aNameEn;
  document.getElementById('bench-a-val').textContent = zh ? data.aValZh : data.aValEn;
  document.getElementById('bench-a-bar').style.width = `${data.aPct}%`;
  document.getElementById('bench-b-name').textContent = zh ? data.bNameZh : data.bNameEn;
  document.getElementById('bench-b-val').textContent = zh ? data.bValZh : data.bValEn;
  document.getElementById('bench-b-bar').style.width = `${data.bPct}%`;
  document.getElementById('bench-note').textContent = zh ? data.noteZh : data.noteEn;

  document.querySelectorAll('.bench-tab').forEach((btn) => {
    const active = btn.getAttribute('data-bench-mode') === mode;
    btn.classList.toggle('bg-black', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('text-black/70', !active);
  });
}

function renderCart() {
  const countEl = document.getElementById('bag-count');
  const listEl = document.getElementById('bag-items-list');
  const subtotalEl = document.getElementById('bag-subtotal');
  const shipNote = document.getElementById('bag-shipping-note');

  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
  if (countEl) countEl.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = `£${totalPrice}`;

  if (shipNote) {
    const remaining = Math.max(0, 45 - totalPrice);
    shipNote.textContent =
      remaining === 0
        ? currentLang === 'zh'
          ? '已解锁 £45+ 免费车间直邮'
          : 'Unlocked Free £45+ Workshop Shipping'
        : currentLang === 'zh'
          ? `还差 £${remaining} 即可免邮`
          : `£${remaining} away from free shipping`;
  }

  if (!listEl) return;
  if (cart.length === 0) {
    listEl.innerHTML = `<p class="py-12 text-center text-sm text-black/55">${
      currentLang === 'zh' ? '装备袋目前为空，请先从清单中添加产品。' : 'Your workshop bag is empty. Add a formulation from the lineup.'
    }</p>`;
    return;
  }

  listEl.innerHTML = cart
    .map((item, idx) => {
      const prod = PRODUCTS[item.id];
      const name = currentLang === 'zh' ? prod.titleZh : prod.titleEn;
      return `
        <div class="flex items-center justify-between gap-4 rounded-xl border border-black/12 bg-[#f0f0f0] p-4">
          <div>
            <p class="text-sm font-bold">${name}</p>
            <p class="mt-0.5 font-mono-tabular text-xs text-black/60">${item.size} · £${item.price}</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" data-qty-step="${idx}:-1" class="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-black/25 bg-white text-xs font-bold">-</button>
            <span class="w-5 text-center font-mono-tabular text-xs font-bold">${item.qty}</span>
            <button type="button" data-qty-step="${idx}:1" class="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-black/25 bg-white text-xs font-bold">+</button>
          </div>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-qty-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [idxStr, deltaStr] = btn.getAttribute('data-qty-step').split(':');
      const idx = Number(idxStr);
      const delta = Number(deltaStr);
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      renderCart();
    });
  });
}

function openBag() {
  const drawer = document.getElementById('bag-drawer');
  drawer.classList.remove('hidden');
  drawer.classList.add('flex');
  renderCart();
}

function closeBag() {
  const drawer = document.getElementById('bag-drawer');
  drawer.classList.add('hidden');
  drawer.classList.remove('flex');
}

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
  renderBench(currentBench);
  renderCart();
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });
  document.getElementById('lang-toggle-footer')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });

  // Variant selector per SKU
  document.querySelectorAll('.variant-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sku = btn.getAttribute('data-variant');
      const size = btn.getAttribute('data-size');
      const price = Number(btn.getAttribute('data-price'));
      selectedVariant[sku] = { size, price };

      const card = btn.closest('.sku-card');
      card.querySelectorAll('.variant-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('bg-black', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('border-black', active);
        b.classList.toggle('border-black/25', !active);
        b.classList.toggle('text-black', !active);
      });
      const priceEl = card.querySelector('.sku-price');
      if (priceEl) priceEl.textContent = `£${price}`;
    });
  });

  // Add to Bag buttons
  document.querySelectorAll('[data-add-sku]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-sku');
      const { size, price } = selectedVariant[id];
      const existing = cart.find((c) => c.id === id && c.size === size);
      if (existing) existing.qty += 1;
      else cart.push({ id, size, price, qty: 1 });
      openBag();
    });
  });

  document.getElementById('open-bag-btn')?.addEventListener('click', openBag);
  document.getElementById('bag-close-btn')?.addEventListener('click', closeBag);
  document.getElementById('bag-drawer')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeBag();
  });

  document.getElementById('bag-checkout-btn')?.addEventListener('click', () => {
    const msg = document.getElementById('bag-order-msg');
    if (cart.length === 0) {
      msg.textContent = currentLang === 'zh' ? '请先添加至少一件商品。' : 'Add at least one item before dispatching.';
      msg.classList.remove('hidden');
      return;
    }
    msg.textContent =
      currentLang === 'zh'
        ? `工单 #GW-${Math.floor(1000 + Math.random() * 8999)} 已登记，格拉斯哥车间准备装罐打包。`
        : `Workshop Order #GW-${Math.floor(1000 + Math.random() * 8999)} confirmed for dispatch.`;
    msg.classList.remove('hidden');
    cart.length = 0;
    renderCart();
  });

  // Bench toggle
  document.querySelectorAll('.bench-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderBench(btn.getAttribute('data-bench-mode')));
  });

  // Formulation specimen accordion
  document.querySelectorAll('.spec-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.spec-card');
      const isOpen = card.getAttribute('data-open') === 'true';
      card.setAttribute('data-open', isOpen ? 'false' : 'true');
      btn.querySelector('span:last-child').textContent = isOpen ? '+' : '−';
    });
  });

  // Newsletter form
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('newsletter-status');
    const email = document.getElementById('newsletter-email')?.value?.trim();
    status.textContent =
      currentLang === 'zh'
        ? `已将 ${email} 加入格拉斯哥路测简报队列。`
        : `Subscribed ${email} to Glasgow winter test dispatches.`;
    status.classList.remove('hidden');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBag();
  });
});
