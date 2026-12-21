// FOLIA · 刊印 — Split-Curtain Menu, Color-Morphing Exhibition, Reader Modal & Live Cart Drawer

(() => {
  const CATALOG = {
    'issue-14': {
      id: 'issue-14',
      series: 'ISSUE NO.14 · TEXTILE & PAPER',
      title: '织物与光',
      price: 168,
      img: '/src/assets/images/folia_issue_blush_linen_1797868601741.jpg',
      desc: '走访杭州、京都与清迈四处手工织坊与植物染室，以柔雾中画幅胶片记录生丝、毛边棉纸与北窗晨光交汇的细腻肌理，全书共收录 118 幅未修剪原幅照片与 3 篇织物史长谈。',
      specs: [
        { k: '开本规格', v: '210 × 280 mm' },
        { k: '页数装帧', v: '248 页 · 裸脊锁线' },
        { k: '内页用纸', v: '140g 蒙肯无涂布纸' },
        { k: '首印编号', v: '2,400 册（余 184）' },
      ],
    },
    'issue-15': {
      id: 'issue-15',
      series: 'ISSUE NO.15 · ARCHITECTURE',
      title: '建筑的安静时刻',
      price: 188,
      img: '/src/assets/images/folia_issue_glacier_arch_1797868601682.jpg',
      desc: '在访客尚未踏入的清晨，以 35mm 镜头凝视八座跨京都、苏黎世与杭州的混凝土天井、弧形梯道与天窗冷调光影，并附四张可展开的手绘空间剖面折页。',
      specs: [
        { k: '开本规格', v: '220 × 295 mm' },
        { k: '页数装帧', v: '272 页 · 含 4 张拉页' },
        { k: '文本语言', v: '中文 / English 双语' },
        { k: '内页印刷', v: '大豆油墨四色专灰' },
      ],
    },
    'issue-16': {
      id: 'issue-16',
      series: 'ISSUE NO.16 · NEW RELEASE',
      title: '器物年轮',
      price: 178,
      img: '/src/assets/images/folia_issue_cream_ceramic_1797868603650.jpg',
      desc: '本季全新正刊，聚焦粗陶、天然洞石与干燥植物在四季更迭中的时间质感，收录十二位器物作者的工作台访谈、釉料手稿与随书附赠的独立编号银盐明信片。',
      specs: [
        { k: '开本规格', v: '210 × 280 mm' },
        { k: '页数装帧', v: '256 页 · 布面精装' },
        { k: '封面工艺', v: '亚麻布压凹无色烫' },
        { k: '特别随附', v: '编号银盐明信片 ×1' },
      ],
    },
    'issue-11': {
      id: 'issue-11',
      series: 'ISSUE NO.11 · PHOTOGRAPHY',
      title: '暗房与银盐笔记',
      price: 158,
      img: '/src/assets/images/folia_archive_darkroom_prints_1797868625970.jpg',
      desc: '梳理六位纪实摄影师二十余年间的原始黑白接触印相片与手写红笔放片批注，完整还原银盐时代的编辑筛选逻辑与暗房节奏。',
      specs: [
        { k: '开本规格', v: '205 × 265 mm' },
        { k: '页数装帧', v: '224 页 · 线装平摊' },
        { k: '印版工艺', v: '黑白双色专版印刷' },
        { k: '库存状态', v: '少量余册现货' },
      ],
    },
    'issue-12': {
      id: 'issue-12',
      series: 'ISSUE NO.12 · ARCHITECTURE',
      title: '独立书店的空间语法',
      price: 168,
      img: '/src/assets/images/folia_archive_bookshop_shelf_1797868629388.jpg',
      desc: '走访东亚十二家非连锁独立艺术书店，以平等克制的空间平视角度记录书架模数、自然漫射光与读者停驻尺度的微妙关系。',
      specs: [
        { k: '开本规格', v: '210 × 280 mm' },
        { k: '页数装帧', v: '240 页 · 锁线软精装' },
        { k: '收录城市', v: '沪 / 京 / 杭 / 东京 / 台北' },
        { k: '库存状态', v: '第二刷在售' },
      ],
    },
    'sub-annual': {
      id: 'sub-annual',
      series: 'ANNUAL MEMBERSHIP · NO.16—19',
      title: '全年四期订阅计划',
      price: 598,
      img: '/src/assets/images/folia_hero_monograph_film_1797868601588.jpg',
      desc: '连续四个季度自动顺丰特快包邮寄达最新正刊（No.16 至 No.19），锁定首印前 300 号低编号并享全年绝版特刊优先购买权。',
      specs: [
        { k: '周期', v: '4 期 / 年（每季发行）' },
        { k: '折扣', v: '较单购享约 85 折' },
        { k: '邮寄方式', v: '顺丰包邮防撞牛皮箱' },
        { k: '会员礼遇', v: '首印低编号 + 优先购' },
      ],
    },
    'box-trilogy': {
      id: 'box-trilogy',
      series: 'COLLECTOR BOX · LIMITED 80',
      title: '创刊典藏三册礼盒',
      price: 520,
      img: '/src/assets/images/folia_issue_cream_ceramic_1797868603650.jpg',
      desc: '精选 No.14《织物与光》、No.15《建筑的安静时刻》与 No.16《器物年轮》三期连号套装，配备定制亚麻布书函与编号收藏卡。',
      specs: [
        { k: '套装内容', v: 'No.14 / 15 / 16 连号' },
        { k: '包装材质', v: '原色亚麻硬质书函' },
        { k: '限量印数', v: '80 套售完即止' },
        { k: '收藏卡', v: '摄影师签名手印编号' },
      ],
    },
  };

  // ── Bilingual Copy Toggle ──
  const I18N = {
    zh: {
      bagLabel: '购书袋',
      menuLabel: '目录',
      navHome: '当期封面',
      navManifesto: '出版宗旨',
      navIssues: '典藏特辑',
      navArchive: '往期索引',
      navSub: '季刊订阅',
      navStockist: '实体书店',
      heroCaption: '独立艺术出版 · 限量纸本画册 · 季刊第 16 期在售',
      heroRightRail: '订阅 — 季刊',
      mKicker: '01 · ABOUT FOLIA PRESS',
      mTitle: '我们为缓慢阅读的人，<br />印制值得留存十年的纸本画册。',
      mBody: 'FOLIA 刊印是一家专注于摄影集、建筑空间与材质工艺的独立出版计划。每一期均采用原浆无涂布艺术纸与裸脊锁线装帧，限量编印 2,400 册，永不追逐信息流里的喧嚣，只记录光线落在器物与日常里的真实痕迹。',
      mCtaPrimary: '浏览当期色系特辑',
      mCtaSecondary: '了解全年订阅',
      ms1: '已独立出版期数 · 季度发行',
      ms2: '每期全球限量编号印数',
      ms3: '亚洲与欧洲合作实体独立书店',
      exKicker: '02 · FEATURED EDITIONS · 随期号切换展台色相',
      readMore: '翻阅内页规格',
      arTitle: '往期画册索引',
      fAll: '全部',
      fPhoto: '摄影集',
      fArch: '空间建筑',
      fCraft: '材质工艺',
      subTitle: '订阅与购置方式',
      t1Name: '当期单本精装',
      t2Name: '全年四期订阅',
      t3Name: '创刊典藏礼盒',
      stockistLabel: 'GLOBAL STOCKISTS · 实体发行点',
    },
    en: {
      bagLabel: 'BAG',
      menuLabel: 'MENU',
      navHome: 'Cover',
      navManifesto: 'Manifesto',
      navIssues: 'Editions',
      navArchive: 'Archive',
      navSub: 'Subscribe',
      navStockist: 'Stockists',
      heroCaption: 'Independent Art Press · Numbered Print Monographs · Issue 16 Out Now',
      heroRightRail: 'Subscribe — Press',
      mKicker: '01 · ABOUT FOLIA PRESS',
      mTitle: 'Quiet print monographs crafted<br />to stay on your shelf for a decade.',
      mBody: 'FOLIA Press publishes numbered quarterly books on photography, serene architecture, and tactile material craft. Printed on uncoated Japanese cotton paper with exposed thread binding—never chasing feeds, only quiet light.',
      mCtaPrimary: 'View Chromatic Editions',
      mCtaSecondary: 'Annual Subscription',
      ms1: 'Independent issues published quarterly',
      ms2: 'Numbered print run per volume',
      ms3: 'Partner art bookshops worldwide',
      exKicker: '02 · FEATURED EDITIONS · AMBIENT PALETTE FOLLOWS EACH ISSUE',
      readMore: 'Inspect specs & order',
      arTitle: 'Complete Archive',
      fAll: 'All',
      fPhoto: 'Photography',
      fArch: 'Architecture',
      fCraft: 'Material',
      subTitle: 'Editions & Subscriptions',
      t1Name: 'Single Hardcover Issue',
      t2Name: 'Annual 4-Issue Pass',
      t3Name: 'Collector Trilogy Box',
      stockistLabel: 'GLOBAL STOCKISTS',
    },
  };

  let lang = 'zh';
  const langBtn = document.getElementById('langBtn');
  langBtn?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    langBtn.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
  });

  // ── Split-Curtain Dark Fullscreen Menu ──
  const curtain = document.getElementById('curtainMenu');
  const openMenu = () => {
    curtain?.classList.add('open');
    curtain?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    curtain?.classList.remove('open');
    curtain?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.getElementById('menuOpenBtn')?.addEventListener('click', openMenu);
  document.getElementById('menuCloseBtn')?.addEventListener('click', closeMenu);
  document.querySelectorAll('.curtain-link').forEach((a) => {
    a.addEventListener('click', () => closeMenu());
  });
  document.getElementById('heroQuickSub')?.addEventListener('click', () => {
    document.getElementById('subscribe')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ── Adaptive Top Nav Polarity & Scroll Color-Morphing Canvas ──
  const siteNav = document.getElementById('siteNav');
  const heroEl = document.getElementById('hero');
  const tintZones = Array.from(document.querySelectorAll('[data-bg]'));
  const dotBtns = Array.from(document.querySelectorAll('.exhibit-dot-btn'));
  const plates = Array.from(document.querySelectorAll('.edition-plate'));

  function syncScrollAtmosphere() {
    const heroH = heroEl ? heroEl.offsetHeight : 700;
    if (siteNav) {
      siteNav.classList.toggle('is-dark', window.scrollY > heroH - 72);
    }

    const focusY = window.scrollY + window.innerHeight * 0.42;
    let activeBg = '#E9E9E6';
    let activeIssueId = 'issue-14';

    for (const el of tintZones) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= focusY) {
        activeBg = el.getAttribute('data-bg') || activeBg;
        if (el.classList.contains('edition-plate')) {
          activeIssueId = el.id;
        }
      }
    }
    document.body.style.backgroundColor = activeBg;
    document.documentElement.style.setProperty('--active-bg', activeBg);

    dotBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-jump') === activeIssueId);
    });
  }
  window.addEventListener('scroll', syncScrollAtmosphere, { passive: true });
  syncScrollAtmosphere();

  dotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-jump') || '');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // Subtle parallax depth on hero image
  const heroImg = document.querySelector('.hero-bg-img');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        heroImg.style.transform = `scale(1.06) translateY(${y * 0.14}px)`;
      }
    }, { passive: true });
  }

  // ── Archive Theme Filter ──
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const archiveCards = Array.from(document.querySelectorAll('.archive-card'));
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.toggle('active', t === tab));
      archiveCards.forEach((card) => {
        const show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ── Toast Helper ──
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ── Live Shopping Bag Drawer ──
  const bagDrawer = document.getElementById('bagDrawer');
  const bagItemsEl = document.getElementById('bagItems');
  const bagCountEl = document.getElementById('bagCount');
  const bagTotalEl = document.getElementById('bagTotal');
  const bagMsgEl = document.getElementById('bagMsg');
  const cart = new Map();

  function renderBag() {
    let totalQty = 0;
    let totalPrice = 0;
    cart.forEach((item) => {
      totalQty += item.qty;
      totalPrice += item.qty * item.price;
    });
    if (bagCountEl) bagCountEl.textContent = String(totalQty);
    if (bagTotalEl) bagTotalEl.textContent = `¥${totalPrice.toLocaleString()}`;

    if (!bagItemsEl) return;
    if (cart.size === 0) {
      bagItemsEl.innerHTML = '<div class="bag-empty">购书袋目前为空，点击任一画册或订阅方案即可加入。</div>';
      return;
    }

    bagItemsEl.innerHTML = Array.from(cart.values())
      .map((item) => `
        <div class="bag-item">
          <img src="${item.img}" alt="${item.title}" referrerpolicy="no-referrer" />
          <div>
            <div class="bag-item-title">${item.title}</div>
            <div class="bag-item-meta">¥${item.price} / 件</div>
            <div class="bag-qty-row">
              <div class="qty-ctrl">
                <button type="button" data-op="dec" data-id="${item.id}" aria-label="减少数量">−</button>
                <span>${item.qty}</span>
                <button type="button" data-op="inc" data-id="${item.id}" aria-label="增加数量">+</button>
              </div>
              <button type="button" class="bag-rm" data-op="rm" data-id="${item.id}">移除</button>
            </div>
          </div>
        </div>
      `)
      .join('');

    bagItemsEl.querySelectorAll('button[data-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const op = btn.getAttribute('data-op');
        const entry = cart.get(id);
        if (!entry) return;
        if (op === 'inc') entry.qty += 1;
        if (op === 'dec') {
          entry.qty -= 1;
          if (entry.qty <= 0) cart.delete(id);
        }
        if (op === 'rm') cart.delete(id);
        if (bagMsgEl) bagMsgEl.textContent = '';
        renderBag();
      });
    });
  }

  function addToBag(id) {
    const product = CATALOG[id];
    if (!product) return;
    const existing = cart.get(id);
    if (existing) existing.qty += 1;
    else cart.set(id, { ...product, qty: 1 });
    if (bagMsgEl) bagMsgEl.textContent = '';
    renderBag();
    showToast(`已加入购书袋 · ${product.title}`);
  }

  const openBag = () => {
    bagDrawer?.classList.add('open');
    bagDrawer?.setAttribute('aria-hidden', 'false');
    renderBag();
  };
  const closeBag = () => {
    bagDrawer?.classList.remove('open');
    bagDrawer?.setAttribute('aria-hidden', 'true');
  };
  document.getElementById('openBagBtn')?.addEventListener('click', openBag);
  document.getElementById('bagCloseBtn')?.addEventListener('click', closeBag);
  bagDrawer?.addEventListener('click', (e) => { if (e.target === bagDrawer) closeBag(); });

  document.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToBag(btn.getAttribute('data-id')));
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.size === 0) {
      if (bagMsgEl) {
        bagMsgEl.style.color = '#B92B38';
        bagMsgEl.textContent = '请先添加至少一册画册或订阅方案。';
      }
      return;
    }
    const orderNo = `FL-${String(Math.floor(100000 + Math.random() * 899999))}`;
    if (bagMsgEl) {
      bagMsgEl.style.color = '#2E5A47';
      bagMsgEl.textContent = `预订清单已登记（编号 ${orderNo}），顺丰发出前将发送确认短信。`;
    }
    cart.clear();
    renderBag();
  });

  // ── Sample Spread Reader Modal ──
  const readerModal = document.getElementById('readerModal');
  const readerImg = document.getElementById('readerImg');
  const readerSeries = document.getElementById('readerSeries');
  const readerTitle = document.getElementById('readerTitle');
  const readerDesc = document.getElementById('readerDesc');
  const readerSpecs = document.getElementById('readerSpecs');
  const readerPrice = document.getElementById('readerPrice');
  const readerAddBtn = document.getElementById('readerAddBtn');
  let readerCurrentId = 'issue-16';

  function openReader(id) {
    const item = CATALOG[id];
    if (!item) return;
    readerCurrentId = id;
    if (readerImg) readerImg.src = item.img;
    if (readerSeries) readerSeries.textContent = item.series;
    if (readerTitle) readerTitle.textContent = item.title;
    if (readerDesc) readerDesc.textContent = item.desc;
    if (readerPrice) readerPrice.textContent = `¥${item.price}`;
    if (readerSpecs) {
      readerSpecs.innerHTML = item.specs
        .map((s) => `<div><span>${s.k}</span><strong>${s.v}</strong></div>`)
        .join('');
    }
    readerModal?.classList.add('open');
  }
  const closeReader = () => readerModal?.classList.remove('open');
  document.getElementById('readerClose')?.addEventListener('click', closeReader);
  readerModal?.addEventListener('click', (e) => { if (e.target === readerModal) closeReader(); });
  readerAddBtn?.addEventListener('click', () => {
    addToBag(readerCurrentId);
    closeReader();
    openBag();
  });

  document.querySelectorAll('.open-reader-btn').forEach((btn) => {
    btn.addEventListener('click', () => openReader(btn.getAttribute('data-id')));
  });
  archiveCards.forEach((card) => {
    card.addEventListener('click', () => openReader(card.getAttribute('data-id')));
  });

  // Escape closes overlays
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeReader();
      closeBag();
    }
  });

  renderBag();
})();
