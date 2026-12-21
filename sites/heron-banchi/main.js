// BANCHI · 版尺 — Live Crosshair Coordinates, Pattern Fit Approval Engine, Fabric Filter & Cutting Bag

(() => {
  const PRODUCTS = {
    'poplin-shirt': { id: 'poplin-shirt', name: '定制府绸正装衬衫', code: 'BC-01 · 125g', price: 580 },
    'linen-shirt': { id: 'linen-shirt', name: '水洗亚麻棉通勤衬衫', code: 'BC-02 · 155g', price: 640 },
    'oxford-shirt': { id: 'oxford-shirt', name: '重磅水洗牛津纺衬衫', code: 'BC-04 · 190g', price: 620 },
    'trench-coat': { id: 'trench-coat', name: '单排扣防泼水风衣', code: 'BC-04 · 280g', price: 1680 },
    'bundle-3': { id: 'bundle-3', name: '三件季换衣柜套组', code: 'BC-03 · SET×3', price: 1580 },
  };

  const FLAGS = [
    {
      id: 'collar',
      code: 'FLAG-01',
      title: '领窝外翻余量偏紧',
      detail: '按日常解开第一颗扣子状态推算，前领窝偏浅会引起轻微向外翻折。',
      delta: '加深前领窝 +0.6 cm',
      note: '当前检视：01 领口 — 解开首粒纽扣时前领口微张，建议加深领窝 0.6 cm',
      resolvedNote: '已采纳：前领窝加深 0.6 cm，领尖自然贴合锁骨',
    },
    {
      id: 'shoulder',
      code: 'FLAG-02',
      title: '右肩斜度偏平',
      detail: '标准平肩模板易在斜方肌下方产生斜向牵拉余褶。',
      delta: '肩斜下压 +0.8 cm',
      note: '当前检视：02 肩斜 — 后肩线存在轻微余褶风险，建议下调肩斜 0.8 cm',
      resolvedNote: '已采纳：肩线按 22.5° 下调 0.8 cm，肩部平整贴合',
    },
    {
      id: 'chest',
      code: 'FLAG-03',
      title: '胸围劈门静态张力',
      detail: '双臂前伸打字或驾车时，腋下与第二粒纽扣之间易出现横向拉扯。',
      delta: '前胸宽放量 +1.2 cm',
      note: '当前检视：03 胸围 — 动态伸手时前门襟微绷，建议放宽 1.2 cm',
      resolvedNote: '已采纳：胸围放宽至 106.4 cm，活动无牵拉',
    },
    {
      id: 'cuff',
      code: 'FLAG-04',
      title: '左袖口未预留手表位',
      detail: '常戴 38–42 mm 机械表时，左右等宽袖口容易卡滞抬袖动作。',
      delta: '左袖口单边 +1.5 cm',
      note: '当前检视：04 袖口 — 未区分表腕空间，建议左袖口单边加宽 1.5 cm',
      resolvedNote: '已采纳：左袖口扩展至 +3.9 cm 腕围余量，入表顺滑',
    },
  ];

  const resolvedSet = new Set();
  let activeFlagId = 'collar';

  // ── Live CAD Crosshair Cursor Guides ──
  const crossX = document.getElementById('crossX');
  const crossY = document.getElementById('crossY');
  const hudXY = document.getElementById('hudXY');
  const hudStatus = document.getElementById('hudStatus');

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('pointermove', (e) => {
      if (window.innerWidth <= 1020) return;
      document.body.classList.add('crosshair-active');
      if (crossX) crossX.style.top = `${e.clientY}px`;
      if (crossY) crossY.style.left = `${e.clientX}px`;
      if (hudXY) {
        const mx = String(Math.round(e.clientX * 0.5)).padStart(4, '0');
        const my = String(Math.round((e.clientY + window.scrollY) * 0.5)).padStart(4, '0');
        hudXY.textContent = `X ${mx} · Y ${my} mm`;
      }
    }, { passive: true });
    window.addEventListener('pointerleave', () => document.body.classList.remove('crosshair-active'));
  }

  // ── Interactive Pattern Fit Inspector ──
  const flagListEl = document.getElementById('flagList');
  const statusChip = document.getElementById('statusChip');
  const queueProgress = document.getElementById('queueProgress');
  const bpActiveNote = document.getElementById('bpActiveNote');
  const footHint = document.getElementById('footHint');
  const stAudit = document.getElementById('stAudit');
  const bodicePath = document.getElementById('bodicePath');
  const cuffRect = document.getElementById('cuffRect');
  const dimShoulder = document.getElementById('dimShoulder');
  const dimChest = document.getElementById('dimChest');
  const dimCuff = document.getElementById('dimCuff');

  function syncPatternGeometry() {
    const colDip = resolvedSet.has('collar') ? 122 : 108;
    const shDrop = resolvedSet.has('shoulder') ? 98 : 88;
    const chWide = resolvedSet.has('chest') ? 404 : 392;
    const chWideL = resolvedSet.has('chest') ? 96 : 108;

    if (bodicePath) {
      bodicePath.setAttribute(
        'd',
        `M 206 58 Q 250 ${colDip} 294 58 L 390 ${shDrop} Q 374 146 ${chWide} 178 L 378 362 Q 250 382 122 362 L ${chWideL} 178 Q 126 146 110 ${shDrop} Z`
      );
    }
    if (cuffRect) {
      cuffRect.setAttribute('width', resolvedSet.has('cuff') ? '142' : '128');
    }
    if (dimShoulder) dimShoulder.textContent = resolvedSet.has('shoulder') ? '肩宽 45.2 cm · 斜度 22.5°' : '肩宽 45.2 cm';
    if (dimChest) dimChest.textContent = resolvedSet.has('chest') ? '胸围 106.4 cm (+2.4)' : '胸围 104.0 cm';
    if (dimCuff) dimCuff.textContent = resolvedSet.has('cuff') ? '左腕余量 +3.9 cm (入表)' : '腕围余量 +2.4 cm';

    FLAGS.forEach((f) => {
      const zone = document.getElementById(`zone-${f.id}`);
      const pin = document.querySelector(`.pin-btn[data-flag="${f.id}"]`);
      const isDone = resolvedSet.has(f.id);
      if (zone) zone.classList.toggle('resolved', isDone);
      if (pin) {
        pin.classList.toggle('active', activeFlagId === f.id);
        const circle = pin.querySelector('circle');
        if (circle) circle.setAttribute('fill', isDone ? '#2E5A47' : '#F15534');
      }
    });

    const remain = FLAGS.length - resolvedSet.size;
    if (statusChip) {
      statusChip.textContent = remain === 0 ? '全部 4 处已校准 ✓' : `${remain} 处待修正`;
      statusChip.classList.toggle('all-ok', remain === 0);
    }
    if (queueProgress) queueProgress.textContent = `${resolvedSet.size} / ${FLAGS.length} 已采纳`;
    if (hudStatus) hudStatus.textContent = remain === 0 ? '纸样已签核 ✓' : `${remain} 处待核对`;
    if (stAudit) {
      stAudit.textContent = `${resolvedSet.size} / ${FLAGS.length} 已修正`;
      stAudit.style.color = remain === 0 ? 'var(--verified)' : 'var(--vermilion)';
    }
    if (footHint) {
      footHint.textContent = remain === 0 ? '纸样已通过全部校核，可直接签单下发裁床' : '全部采纳后自动同步至下方裁床单';
    }
    const activeObj = FLAGS.find((f) => f.id === activeFlagId) || FLAGS[0];
    if (bpActiveNote) {
      bpActiveNote.textContent = resolvedSet.has(activeObj.id) ? activeObj.resolvedNote : activeObj.note;
    }
  }

  function renderFlagQueue() {
    if (!flagListEl) return;
    flagListEl.innerHTML = FLAGS.map((f) => {
      const isDone = resolvedSet.has(f.id);
      const isActive = f.id === activeFlagId;
      return `
        <div class="flag-item ${isActive ? 'active' : ''} ${isDone ? 'resolved' : ''}" data-select="${f.id}">
          <div class="flag-row-top">
            <span class="flag-code">${f.code}</span>
            <span class="flag-state">${isDone ? '已修正 ✓' : '待核对'}</span>
          </div>
          <div class="flag-title">${f.title}</div>
          <p class="flag-detail">${f.detail}</p>
          <div class="flag-fix-bar">
            <span class="fix-delta">${f.delta}</span>
            <button type="button" class="apply-btn ${isDone ? 'is-done' : ''}" data-toggle="${f.id}">
              ${isDone ? '撤销修正' : '采纳修正'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    flagListEl.querySelectorAll('[data-select]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-toggle]')) return;
        activeFlagId = card.getAttribute('data-select');
        renderFlagQueue();
        syncPatternGeometry();
      });
    });

    flagListEl.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle');
        activeFlagId = id;
        if (resolvedSet.has(id)) resolvedSet.delete(id);
        else resolvedSet.add(id);
        renderFlagQueue();
        syncPatternGeometry();
      });
    });
  }

  document.querySelectorAll('.pin-btn').forEach((pin) => {
    const pick = () => {
      activeFlagId = pin.getAttribute('data-flag');
      renderFlagQueue();
      syncPatternGeometry();
    };
    pin.addEventListener('click', pick);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
  });

  document.getElementById('resetFlagsBtn')?.addEventListener('click', () => {
    resolvedSet.clear();
    activeFlagId = 'collar';
    renderFlagQueue();
    syncPatternGeometry();
    showToast('已重置为初稿纸样');
  });

  // ── Fabric Filter Tabs ──
  const fTabs = Array.from(document.querySelectorAll('.f-tab'));
  const swCards = Array.from(document.querySelectorAll('.swatch-card'));
  fTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-cat');
      fTabs.forEach((t) => t.classList.toggle('active', t === tab));
      swCards.forEach((card) => card.classList.toggle('hidden', cat !== 'all' && card.getAttribute('data-cat') !== cat));
    });
  });

  // ── Title-Block Configurator Sync ──
  const cfgGarment = document.getElementById('cfgGarment');
  const cfgFit = document.getElementById('cfgFit');
  const cfgHeight = document.getElementById('cfgHeight');
  const cfgWeight = document.getElementById('cfgWeight');
  const stFabric = document.getElementById('stFabric');
  const stPattern = document.getElementById('stPattern');
  const tbPrice = document.getElementById('tbPrice');

  function syncTitleBlock() {
    const opt = cfgGarment?.selectedOptions?.[0];
    if (!opt) return;
    const price = Number(opt.getAttribute('data-price') || 580);
    if (stFabric) stFabric.textContent = opt.getAttribute('data-code') || 'BC-01 · 125g';
    if (tbPrice) tbPrice.textContent = `¥${price.toLocaleString()}`;
    const h = Number(cfgHeight?.value || 175);
    const w = Number(cfgWeight?.value || 70);
    if (stPattern) stPattern.textContent = `BC-${h}${w}-${cfgFit?.value?.[0] || 'S'}`;
  }
  [cfgGarment, cfgFit, cfgHeight, cfgWeight].forEach((el) => el?.addEventListener('input', syncTitleBlock));
  syncTitleBlock();

  // ── Toast ──
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ── Cutting Bag Drawer ──
  const bagDrawer = document.getElementById('bagDrawer');
  const bagList = document.getElementById('bagList');
  const bagCount = document.getElementById('bagCount');
  const bagTotal = document.getElementById('bagTotal');
  const orderMsg = document.getElementById('orderMsg');
  const cart = new Map();

  function renderBag() {
    let qty = 0;
    let total = 0;
    cart.forEach((it) => { qty += it.qty; total += it.qty * it.price; });
    if (bagCount) bagCount.textContent = String(qty);
    if (bagTotal) bagTotal.textContent = `¥${total.toLocaleString()}`;
    if (!bagList) return;
    if (cart.size === 0) {
      bagList.innerHTML = '<div class="bag-empty">裁单袋为空，可从面料图册或裁床派工单加入定制成衣。</div>';
      return;
    }
    bagList.innerHTML = Array.from(cart.values()).map((it) => `
      <div class="bag-row">
        <div class="bag-row-top">
          <strong>${it.name}</strong>
          <span>¥${(it.price * it.qty).toLocaleString()}</span>
        </div>
        <div class="bag-row-meta">${it.code}${it.note ? ` · ${it.note}` : ''}</div>
        <div class="bag-row-ops">
          <div class="qty-box">
            <button type="button" data-op="dec" data-key="${it.key}" aria-label="减少">−</button>
            <span>${it.qty}</span>
            <button type="button" data-op="inc" data-key="${it.key}" aria-label="增加">+</button>
          </div>
          <button type="button" class="rm-btn" data-op="rm" data-key="${it.key}">移除</button>
        </div>
      </div>
    `).join('');

    bagList.querySelectorAll('button[data-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        const op = btn.getAttribute('data-op');
        const entry = cart.get(key);
        if (!entry) return;
        if (op === 'inc') entry.qty += 1;
        if (op === 'dec') {
          entry.qty -= 1;
          if (entry.qty <= 0) cart.delete(key);
        }
        if (op === 'rm') cart.delete(key);
        if (orderMsg) orderMsg.textContent = '';
        renderBag();
      });
    });
  }

  function addItem(id, note = '') {
    const p = PRODUCTS[id];
    if (!p) return;
    const key = note ? `${id}::${note}` : id;
    const prev = cart.get(key);
    if (prev) prev.qty += 1;
    else cart.set(key, { ...p, key, note, qty: 1 });
    if (orderMsg) orderMsg.textContent = '';
    renderBag();
    showToast(`已加入裁单袋 · ${p.name}`);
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
  document.getElementById('jumpOrderBtn')?.addEventListener('click', () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  });
  bagDrawer?.addEventListener('click', (e) => { if (e.target === bagDrawer) closeBag(); });

  document.querySelectorAll('.quick-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => addItem(btn.getAttribute('data-id')));
  });

  document.getElementById('tbSubmitBtn')?.addEventListener('click', () => {
    const id = cfgGarment?.value || 'poplin-shirt';
    const note = `${stPattern?.textContent || 'BC-104'} · ${resolvedSet.size}/4已校核`;
    addItem(id, note);
    openBag();
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.size === 0) {
      if (orderMsg) {
        orderMsg.style.color = '#F15534';
        orderMsg.textContent = '请先添加至少一件定制成衣。';
      }
      return;
    }
    const orderId = `BC-${Math.floor(100000 + Math.random() * 899999)}`;
    if (orderMsg) {
      orderMsg.style.color = '#2E5A47';
      orderMsg.textContent = `裁床派工单已登记（编号 ${orderId}），版师复核后 7 个工作日顺丰寄出。`;
    }
    cart.clear();
    renderBag();
  });

  // ── Bilingual Toggle ──
  const I18N = {
    zh: {
      navInspect: '版型校核', navProc: '剪裁流程', navFabric: '面料图册', navPrice: '透明定价', navOrder: '裁床派单',
      bagText: '裁单袋', ctaMini: '开始量体',
      heroEye: '线上纸样直购 · 拒绝均码凑合',
      heroTitle: '像建筑审图一样，<br /><em>逐毫米校准</em>你的<br />合身衬衫。',
      heroLead: '上传一张标准身高体型数据或常用成衣平铺尺码，系统自动标红领口外翻、肩斜压褶与袖口卡表等隐性拉扯点，经你逐项确认后直接下发单件纸样裁床。',
      heroCta1: '进入版型校核台 →', heroCta2: '浏览克重面料',
      sp1: '单人独立纸样裁剪公差', sp2: '高密包缝与天然贝母扣', sp3: '审图确认后直寄顺丰包邮', sp4: '一次校准，后续一键复购换料',
      sec1Stamp: 'LIVE PATTERN AUDIT · 在线纸样红线校核',
      inspH2: '点击红标位置，<br />查看并一键采纳版型修正。',
      inspDesc: '以典型「175 cm / 70 kg · 日常通勤衬衫」初稿纸样为例：系统检出 4 处常见成衣拉扯隐患，点击任意节点预览修改后的裁片走线。',
      sec2Stamp: 'WORKFLOW · 从量体数据到成衣寄出',
      p1T: '提交基础尺码与习惯', p1D: '无需复杂软尺全身测量：填写身高、体重、常用衬衫领围，或勾选「常戴机械表 / 偏爱落肩」即可生成初稿纸样。',
      p2T: '逐项核对红线修正', p2D: '在线纸样台以毫米级标注易起褶部位，给出具体加减量与对比效果。你不满意任何一处，随时可退回微调。',
      p3T: '单件裁床与永久建档', p3D: '确认签单后直接输出 1:1 激光纸样裁切缝制，7 个工作日顺丰包邮送达。专属纸样编号永久保留，换季一键复购。',
      sec3Stamp: 'FABRIC ARCHIVE · 面料克重与织造图册',
      fabH2: '先选对面料肌理，再定剪裁松量。',
      sec4Stamp: 'TRANSPARENT LEDGER · 单件明码定价表',
      tbTitle: '锁定专属版型编号，<br />直发单件裁床。',
      tbDesc: '下方数据会自动读取你在「版型校核台」已采纳的修正项。确认品类与面料后，生成唯一纸样编号并加入裁单袋。',
    },
    en: {
      navInspect: 'Audit', navProc: 'Workflow', navFabric: 'Fabrics', navPrice: 'Pricing', navOrder: 'Cut Sheet',
      bagText: 'BAG', ctaMini: 'Start Fit',
      heroEye: 'Made-to-Measure Pattern Commerce · Zero Guessing',
      heroTitle: 'Draft your shirt<br />with <em>millimeter</em><br />precision.',
      heroLead: 'Enter baseline measurements and watch red-pen pattern flags pinpoint collar gape, shoulder pull, and watch-cuff tightness before your garment hits the cutting table.',
      heroCta1: 'Open Pattern Audit →', heroCta2: 'Browse Fabrics',
      sp1: 'Single-piece pattern cut tolerance', sp2: 'Single-needle seams & MOP buttons', sp3: 'Direct express dispatch in 7 days', sp4: 'One-click reorder archived pattern',
      sec1Stamp: 'LIVE PATTERN AUDIT',
      inspH2: 'Click any red flag<br />to preview & approve seam fixes.',
      inspDesc: 'Based on a 175 cm / 70 kg daily commuter draft block. Four common pull zones are flagged—approve edits to watch the bodice SVG shift live.',
      sec2Stamp: 'WORKFLOW · MEASURE TO DISPATCH',
      p1T: 'Baseline Intake', p1D: 'No tailor tape required: enter height, weight, collar size, and habits like watch wrist or relaxed shoulder drape.',
      p2T: 'Red-Pen Approval', p2D: 'Inspect flagged tension zones with millimeter deltas. Approve or revert any alteration live on the drafting sheet.',
      p3T: 'Laser Cut & Archive', p3D: 'Approved specs go straight to single-piece cutting. Your pattern code stays archived for effortless seasonal reorders.',
      sec3Stamp: 'FABRIC ARCHIVE · GSM & WEAVE',
      fabH2: 'Select the cloth weight before locking ease.',
      sec4Stamp: 'TRANSPARENT LEDGER · FIXED PRICING',
      tbTitle: 'Sign off pattern no.<br />and dispatch to cut.',
      tbDesc: 'Live audit status pulls straight from your approved pattern edits above. Choose cloth and fit preset to add to your cutting bag.',
    },
  };

  let lang = 'zh';
  const langBtn = document.getElementById('langBtn');
  langBtn?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    const d = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k]) el.innerHTML = d[k];
    });
    langBtn.textContent = lang === 'zh' ? 'EN / 中' : '中 / EN';
  });

  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBag(); });

  renderFlagQueue();
  syncPatternGeometry();
  renderBag();
})();
