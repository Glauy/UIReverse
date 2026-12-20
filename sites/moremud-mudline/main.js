(() => {
  'use strict';

  /* 1. Live Trail Weather Telemetry Selector */
  const STATIONS = [
    '崇明东滩 · 11°C · 泥泞度 84% ↻',
    '武功山发云界 · 6°C · 阵风 28km/h ↻',
    '莫干山北坡 · 13°C · 轻雨湿滑 ↻',
  ];
  let stationIdx = 0;
  const weatherBtn = document.getElementById('weatherBtn');
  const weatherReadout = document.getElementById('weatherReadout');
  weatherBtn?.addEventListener('click', () => {
    stationIdx = (stationIdx + 1) % STATIONS.length;
    if (weatherReadout) weatherReadout.textContent = STATIONS[stationIdx];
  });

  /* 2. Pointer-Draggable Horizontal Tracks */
  function enableDragScroll(el) {
    if (!el) return;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      isDown = true;
      moved = false;
      startX = e.pageX;
      scrollLeft = el.scrollLeft;
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 5) moved = true;
      el.scrollLeft = scrollLeft - dx * 1.25;
    });
    const end = (e) => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('is-dragging');
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }
  enableDragScroll(document.getElementById('shopTrack'));
  enableDragScroll(document.getElementById('fieldTrack'));

  /* 3. Scroll-Accelerated Continuous Press Marquee */
  const pressTrack = document.getElementById('pressTrack');
  let offset = 0;
  let extraVel = 0;
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const dy = window.scrollY - lastY;
    lastY = window.scrollY;
    extraVel += dy * 0.25;
  }, { passive: true });

  function tickMarquee() {
    if (pressTrack && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const half = pressTrack.scrollWidth / 2 || 1000;
      extraVel *= 0.9;
      offset = (offset + 0.65 + Math.abs(extraVel)) % half;
      pressTrack.style.transform = `translate3d(${-offset.toFixed(1)}px, 0, 0)`;
    }
    requestAnimationFrame(tickMarquee);
  }
  requestAnimationFrame(tickMarquee);

  /* 4. Real-Time Ray-Shaded 3D Inflated Obsidian Metaball Sculpture (Studio Softbox Normals!) */
  const canvas = document.getElementById('mudSculptCanvas');
  const ctx = canvas?.getContext('2d');
  let sculptHoverX = 0.15;
  let sculptHoverY = -0.18;
  let sculptTiltX = 0.15;
  let sculptTiltY = -0.18;
  let sculptPhase = 0;

  // Offscreen ray-shaded SDF buffer (crisp 3D obsidian lacquer without blurry CSS circles)
  const BUF = 240;
  const off = document.createElement('canvas');
  off.width = BUF;
  off.height = BUF;
  const octx = off.getContext('2d');
  const imgData = octx.createImageData(BUF, BUF);

  function resizeSculpt() {
    if (!canvas || !canvas.parentElement) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeSculpt();
  window.addEventListener('resize', resizeSculpt);

  const sculptWrap = document.getElementById('sculptWrap');
  sculptWrap?.addEventListener('pointermove', (e) => {
    const r = sculptWrap.getBoundingClientRect();
    sculptHoverX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    sculptHoverY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  // Smooth-min SDF primitives for crisp inflated obsidian lacquer letterforms & rings
  function smin(a, b, k) {
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  }
  function sdCapsule(px, py, ax, ay, bx, by, r) {
    const pax = px - ax, pay = py - ay;
    const bax = bx - ax, bay = by - ay;
    const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
    return Math.hypot(pax - bax * h, pay - bay * h) - r;
  }
  function sdRing(px, py, cx, cy, R, thick) {
    return Math.abs(Math.hypot(px - cx, py - cy) - R) - thick;
  }

  function renderMetaballObsidian(phase, tx, ty) {
    const data = imgData.data;
    const w1 = Math.sin(phase * 0.7) * 0.018;
    const w2 = Math.cos(phase * 0.55) * 0.018;
    const ox = tx * 0.03;
    const oy = ty * 0.025;

    // Two distinct studio softbox lights for glossy pitch-black latex/obsidian sheen
    const lx1 = -0.58 + tx * 0.45, ly1 = -0.68 + ty * 0.4, lz1 = 0.68;
    const l1Len = Math.hypot(lx1, ly1, lz1);
    const L1x = lx1 / l1Len, L1y = ly1 / l1Len, L1z = lz1 / l1Len;
    const lx2 = 0.72, ly2 = 0.44, lz2 = 0.52;
    const l2Len = Math.hypot(lx2, ly2, lz2);
    const L2x = lx2 / l2Len, L2y = ly2 / l2Len, L2z = lz2 / l2Len;

    // Overhead sharp grazing rim light to carve inner edges of every inflated ridge
    const L3x = -0.18, L3y = 0.88, L3z = 0.44;
    const l3Len = Math.hypot(L3x, L3y, L3z);
    const R3x = L3x / l3Len, R3y = L3y / l3Len, R3z = L3z / l3Len;

    function sceneDist(x, y) {
      // Sculpted inflated 'D' / arched lobe on upper-left with crisp carved counter
      const leftOuter = sdRing(x + ox * 0.4, y + oy * 0.4, -0.54, -0.18 + w1, 0.24, 0.11);
      const leftStem = sdCapsule(x + ox * 0.4, y + oy * 0.4, -0.74, -0.44, -0.72, 0.16, 0.115);
      let d = smin(leftOuter, leftStem, 0.08);

      // Middle sculpted fluid 'm' / 'i' organic loop cluster
      const midArc = sdRing(x, y, -0.11, -0.12 - w2, 0.135, 0.085);
      const midDrop = sdCapsule(x, y, -0.24, -0.34, -0.17, 0.12, 0.075);
      d = smin(d, smin(midArc, midDrop, 0.06), 0.09);

      // Bold puffed 'O' obsidian donut ring on right with deep clean center aperture
      const bigRing = sdRing(x - ox * 0.5, y - oy * 0.4, 0.38, -0.05 + w2, 0.26, 0.13);
      d = smin(d, bigRing, 0.095);

      // Satellite bubble eye attached upper-right of the donut (signature silhouette echo)
      const satRing = sdRing(x - ox * 0.7, y - oy * 0.6, 0.68, -0.46 - w1, 0.09, 0.052);
      d = smin(d, satRing, 0.055);

      // Lower sculptural ribbon/knot tying the composition together
      const lowLeft = sdCapsule(x, y, -0.42, 0.34 + w1, -0.02, 0.28, 0.105);
      const lowStem = sdCapsule(x, y, -0.28, 0.12, -0.36, 0.56, 0.105);
      const lowLoop = sdRing(x, y, 0.08, 0.44 - w2, 0.11, 0.072);
      d = smin(d, smin(smin(lowLeft, lowStem, 0.08), lowLoop, 0.07), 0.08);

      return d;
    }

    const eps = 0.008;
    const bevel = 0.115; // Inflation dome depth
    let p = 0;
    for (let py = 0; py < BUF; py++) {
      const y = (py / (BUF - 1)) * 2 - 1;
      for (let px = 0; px < BUF; px++) {
        const x = (px / (BUF - 1)) * 2 - 1;

        const dist = sceneDist(x, y);
        if (dist < 0.008) {
          // Razor-sharp anti-aliased jet-black silhouette edge
          const alpha = Math.min(1, Math.max(0, (0.008 - dist) / 0.011));

          // Finite-difference surface gradient pointing outward from shape
          const dx = sceneDist(x + eps, y) - sceneDist(x - eps, y);
          const dy = sceneDist(x, y + eps) - sceneDist(x, y - eps);
          const gLen = Math.hypot(dx, dy) || 1;
          const gnx = dx / gLen;
          const gny = dy / gLen;

          // Inflated tubular dome profile: steep gloss bevel at edges, plump flat center
          const t = Math.min(1, Math.max(0, -dist / bevel));
          const slope = Math.cos(t * Math.PI * 0.5);
          const nz = Math.max(0.1, Math.sin(t * Math.PI * 0.5));
          let nx = gnx * slope * 0.95;
          let ny = gny * slope * 0.95;
          const nLen = Math.hypot(nx, ny, nz);
          nx /= nLen; ny /= nLen; const nnz = nz / nLen;

          // Studio lacquer shading: ultra-dark obsidian body + crisp inward reflections (no white halo)
          const h1x = L1x, h1y = L1y, h1z = L1z + 1;
          const h1l = Math.hypot(h1x, h1y, h1z);
          const ndh1 = Math.max(0, (nx * h1x + ny * h1y + nnz * h1z) / h1l);
          const spec1 = Math.pow(ndh1, 52) * 1.1 + Math.pow(ndh1, 12) * 0.1;

          const h2x = L2x, h2y = L2y, h2z = L2z + 1;
          const h2l = Math.hypot(h2x, h2y, h2z);
          const ndh2 = Math.max(0, (nx * h2x + ny * h2y + nnz * h2z) / h2l);
          const spec2 = Math.pow(ndh2, 38) * 0.55;

          const h3x = R3x, h3y = R3y, h3z = R3z + 1;
          const h3l = Math.hypot(h3x, h3y, h3z);
          const ndh3 = Math.max(0, (nx * h3x + ny * h3y + nnz * h3z) / h3l);
          const spec3 = Math.pow(ndh3, 32) * 0.42;

          // Confine rim highlights strictly inward from the outermost contour pixel
          const rimMask = Math.min(1, Math.max(0, (t - 0.14) / 0.28));
          const fresnel = Math.pow(1 - Math.max(0, nnz), 3.4) * 0.52 * rimMask;
          const diffuse = Math.max(0, nx * L1x + ny * L1y + nnz * L1z) * 10;

          let lum = 3 + diffuse + (spec1 + spec2 + spec3) * (0.25 + 0.75 * rimMask) * 238 + fresnel * 220;
          lum = Math.min(250, lum);
          data[p] = lum;
          data[p + 1] = lum;
          data[p + 2] = Math.min(255, lum * 1.015);
          data[p + 3] = Math.round(alpha * 255);
        } else {
          data[p + 3] = 0;
        }
        p += 4;
      }
    }
    octx.putImageData(imgData, 0, 0);
  }

  let frameSkip = 0;
  function drawMoltenBlob() {
    if (!canvas || !ctx) return;
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    sculptTiltX += (sculptHoverX - sculptTiltX) * 0.08;
    sculptTiltY += (sculptHoverY - sculptTiltY) * 0.08;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) sculptPhase += 0.022;

    if (frameSkip % 2 === 0 || reduced) {
      renderMetaballObsidian(sculptPhase, sculptTiltX, sculptTiltY);
    }
    frameSkip++;

    ctx.clearRect(0, 0, w, h);
    const size = Math.min(w, h) * 0.94;
    const x = (w - size) / 2 + sculptTiltX * 10;
    const y = (h - size) / 2 + sculptTiltY * 8;

    ctx.drawImage(off, x, y, size, size);
    if (!reduced) requestAnimationFrame(drawMoltenBlob);
  }
  drawMoltenBlob();

  /* 5. Interactive 3-Slide Manifesto Card */
  const THESES = [
    {
      title: '纸本抗水涂层不是塑料感，而是留存记忆的皮肤。',
      body: '电子屏幕上所有的山峰都在三秒内被滑动略过。我们把 GPS 轨迹切片、气压梯度曲线与 120 胶卷暗房颗粒压印在 135g 无木浆纸面——沾上雨水后晾干，起伏波纹本身就是路测的一部分。',
    },
    {
      title: '16mm 胶片实拍准则 · 零三脚架与补光灯干预。',
      body: '所有随刊发行摄影均规定随队轻装跟跑手持 16mm 或 35mm 旁轴实拍，允许暴雨虚焦与泥点飞溅落在镜头保护镜上——保留人体喘息时的视平线。',
    },
    {
      title: '城市混凝土映厅 × 冬季山野巡映计划。',
      body: '每年十二月把阿尔卑斯泥沼与崇明冬季长片带回城市毛坯画廊空间。每张通票对应一条免费公开下载的当地林道 GPX 等高线档案。',
    },
  ];
  let slideIdx = 0;
  const thesisTitle = document.getElementById('thesisTitle');
  const thesisBody = document.getElementById('thesisBody');
  const dots = Array.from(document.querySelectorAll('#thesisDots .ml-dot'));
  function showSlide(i) {
    slideIdx = (i + THESES.length) % THESES.length;
    if (thesisTitle) thesisTitle.textContent = THESES[slideIdx].title;
    if (thesisBody) thesisBody.textContent = THESES[slideIdx].body;
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === slideIdx));
    sculptHoverX = (slideIdx - 1) * 0.65;
  }
  dots.forEach((d) => d.addEventListener('click', () => showSlide(Number(d.getAttribute('data-slide')))));
  document.getElementById('thesisNext')?.addEventListener('click', () => showSlide(slideIdx + 1));

  /* 6. Live Shopping Bag Drawer */
  const bag = [];
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagItems = document.getElementById('bagItems');
  const bagCount = document.getElementById('bagCount');
  const bagTotal = document.getElementById('bagTotal');
  const bagOrderMsg = document.getElementById('bagOrderMsg');

  function renderBag() {
    const qty = bag.reduce((s, x) => s + x.qty, 0);
    const total = bag.reduce((s, x) => s + x.qty * x.price, 0);
    if (bagCount) bagCount.textContent = String(qty);
    if (bagTotal) bagTotal.textContent = `¥${total}`;
    if (!bagItems) return;
    if (bag.length === 0) {
      bagItems.innerHTML = `<p style="color:var(--ml-ink-muted);font-size:13px;">书袋目前为空，请先选取发行单品。</p>`;
      return;
    }
    bagItems.innerHTML = bag.map((item, idx) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#f4f4f4;border-radius:10px;">
        <div>
          <strong style="font-size:14px;">${item.title}</strong>
          <div style="font-family:var(--ml-font-mono);font-size:11px;color:#555;">¥${item.price}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" data-step="${idx}:-1" class="ml-lang-btn">-</button>
          <span style="font-family:var(--ml-font-mono);font-size:12px;">${item.qty}</span>
          <button type="button" data-step="${idx}:1" class="ml-lang-btn">+</button>
        </div>
      </div>
    `).join('');
    bagItems.querySelectorAll('[data-step]').forEach((b) => {
      b.addEventListener('click', () => {
        const [iStr, dStr] = b.getAttribute('data-step').split(':');
        const idx = Number(iStr);
        bag[idx].qty += Number(dStr);
        if (bag[idx].qty <= 0) bag.splice(idx, 1);
        renderBag();
      });
    });
  }
  renderBag();

  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const payload = JSON.parse(btn.getAttribute('data-add'));
      const found = bag.find((x) => x.id === payload.id);
      if (found) found.qty += 1;
      else bag.push({ ...payload, qty: 1 });
      renderBag();
      bagBackdrop?.classList.add('is-open');
    });
  });
  document.getElementById('bagTrigger')?.addEventListener('click', () => bagBackdrop?.classList.add('is-open'));
  document.getElementById('bagClose')?.addEventListener('click', () => bagBackdrop?.classList.remove('is-open'));
  bagBackdrop?.addEventListener('click', (e) => {
    if (e.target === bagBackdrop) bagBackdrop.classList.remove('is-open');
  });
  document.getElementById('bagCheckout')?.addEventListener('click', () => {
    if (!bagOrderMsg) return;
    if (bag.length === 0) {
      bagOrderMsg.textContent = '请先添加刊物或通票后再结算。';
      bagOrderMsg.style.display = 'block';
      return;
    }
    bagOrderMsg.textContent = `订单 #ML-${Math.floor(1000 + Math.random() * 8999)} 已生成，含离线 GPX 轨迹凭证！`;
    bagOrderMsg.style.display = 'block';
    bag.length = 0;
    renderBag();
  });

  /* 7. Article Reader & SKU Modals */
  const ARTICLES = [
    {
      title: '北纬 37 度冬雾：胶东砾石坡勘路记',
      body: '凌晨五点半的海风温度停在 3°C，潮汐刚退下黑褐色礁石带。我们在没有信号灯塔的碎石滩跑了三小时——鞋带结了半层冰碴，相机测光表却给出了整季度最细腻的灰阶过渡。全文随刊附带离线 GPX 等高线。',
    },
    {
      title: '冻雨夜宿老林木屋：纸质等高线与热红茶',
      body: '山区木屋没有无线电信号，壁炉边挂着透湿的蜡染外套。摊开折叠纸质地形图用红铅笔复盘全天爬升坡度，纸页边缘卷曲起毛，反而记住了当天每公里泥泞深度。',
    },
    {
      title: '泥水与蒸汽：《Cold Mud》导演手记',
      body: '用 4 卷柯达 Tri-X 16mm 反冲记录从爱丁堡外郊到莫干山冬雨林道的跑者群体。本片不配励志旁白，只保留踩进泥沼的气泡声、呼吸与雨点敲打冲锋衣帽檐的声音。',
    },
  ];
  const SKU_INFO = {
    sku1: { title: 'Issue 09 · 湿岩与苔藓双月刊', body: '尺寸 170×240mm，内文 135g 芬兰无涂布道林纸，180° 平摊钴蓝锁线裸脊装帧，随刊赠送一张防水地形贴纸。' },
    sku2: { title: '湿岩函套 + 黄铜指北针组', body: 'CNC 原铜密封机械指北针与 16oz 涂蜡防泼水帆布书盒组合，零电池依赖，长久泛起独特氧化包浆。' },
    sku3: { title: '2026 冬季山野巡映单场通票', body: '包含 16mm 放映场次电子入场凭证及现场签名编号海报 1 张（可选上海西岸或杭州天目里专场）。' },
    sku4: { title: 'Issue 08 · 苏格兰泥炭典藏卷', body: '首印已全数寄出；输入邮件即可优先锁定 2027 年春限印 300 册档案复刻版名额。' },
  };
  const mlModal = document.getElementById('mlModal');
  const mlModalTitle = document.getElementById('mlModalTitle');
  const mlModalBody = document.getElementById('mlModalBody');

  function openMlModal(t, b) {
    if (mlModalTitle) mlModalTitle.textContent = t;
    if (mlModalBody) mlModalBody.innerHTML = `<p style="margin:0;">${b}</p>`;
    mlModal?.classList.add('is-open');
  }
  document.querySelectorAll('[data-article]').forEach((card) => {
    card.addEventListener('click', () => {
      const a = ARTICLES[Number(card.getAttribute('data-article'))];
      if (a) openMlModal(a.title, a.body);
    });
  });
  document.querySelectorAll('[data-inspect]').forEach((b) => {
    b.addEventListener('click', () => {
      const s = SKU_INFO[b.getAttribute('data-inspect')];
      if (s) openMlModal(s.title, s.body);
    });
  });
  document.querySelectorAll('[data-notify]').forEach((b) => {
    b.addEventListener('click', () => {
      openMlModal('二刷加印到货通知 · Waitlist', '已记录您的候补意愿！二刷开印前 48 小时将向订阅列表发送独家通道链接。');
    });
  });
  document.getElementById('openArchiveFilter')?.addEventListener('click', () => {
    openMlModal('MUDLINE 双月档案库索引', '现开放第 05–09 期全文试读与 14 条实测山野 GPX 线路包，可点击任意网格封面进入单篇选读。');
  });
  document.getElementById('mlModalClose')?.addEventListener('click', () => mlModal?.classList.remove('is-open'));
  mlModal?.addEventListener('click', (e) => {
    if (e.target === mlModal) mlModal.classList.remove('is-open');
  });

  /* 8. Newsletter & Bilingual EN/ZH */
  document.getElementById('mlNewsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('mlNewsMsg');
    if (msg) {
      msg.textContent = '已登记！下一期开印编号及山野路线 GPX 文件将直发您的信箱。';
      msg.style.display = 'block';
    }
  });

  const EN_DICT = {
    strip: 'ISSUE 09 DISPATCHING GLOBALLY · FREE SHIPPING ON ¥280+ ORDERS',
    nav_issues: 'ISSUES',
    nav_phil: 'MANIFESTO',
    nav_zine: 'ARCHIVE',
    nav_field: 'FIELD FILM',
    nav_bag: 'BAG',
    hero_h1: 'PRINT ARCHIVES<br/>FOR WET TRAILS',
    hero_cta: 'SHOP ISSUE 09 ↳',
    man_p: 'Outdoor media has grown sterile and overly filtered.<br/>mudline™ prints uncoated monographs and 16mm field reels<br/>for runners who never skirt the mud.',
    shop_h2: 'Shop Editions & Objects',
    shop_all: 'ALL ARCHIVE ↳',
    btn_more: 'DETAILS ↳',
    btn_add: 'ADD TO BAG',
    btn_notify: 'NOTIFY ME',
    fb_k: 'WHY MUDLINE MATTERS',
    fb_h: "WE DON'T RETOUCH<br/>THE RAIN.",
    fb_c: 'ENTER ARCHIVE ↳',
    zine_h2: 'Mudline Archive',
    zine_read: 'READ ALL ↳',
    call_h2: 'TESTED IN RAIN.<br/>LOVED ON PAPER.',
    call_cta: 'SHOP ALL ↳',
    mid_h2: 'THEY’RE<br/>WILD.',
    nl_t: 'JOIN THE PRINT DISPATCH',
    nl_d: 'Bi-monthly print drops and unedited mountain GPX coordinates only.',
    nl_btn: 'SIGN UP ↳',
  };
  let lang = 'zh';
  const zhCache = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    zhCache[el.getAttribute('data-i18n')] = el.innerHTML;
  });
  document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中文';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (lang === 'en' && EN_DICT[k]) el.innerHTML = EN_DICT[k];
      else if (zhCache[k]) el.innerHTML = zhCache[k];
    });
  });
})();
