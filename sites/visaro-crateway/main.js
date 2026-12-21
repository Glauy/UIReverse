/* ==========================================================================
   CRATEWAY 典藏渡 — Zero-Dependency Interactive Runtime
   Blur Manifesto -> Radial Scrub · Route Filter & Modal · Form · 3D Continent Globe
   ========================================================================== */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let lang = 'zh';

  // ---------- Mobile Menu ----------
  const menuBtn = $('#menuBtn');
  const mobileDrawer = $('#mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileDrawer).forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- S2: Scroll-Driven Blur Manifesto -> Radial 7/10 Core & 6 Breakdown Pills ----------
  const diagCorridor = $('#diagnosis');
  const diagIntro = $('#diagIntro');
  const diagRing = $('#diagRing');
  const diagVal = $('#diagVal');
  const diagCap = $('#diagCap');
  const diagNodes = $$('.diag-node');

  function updateDiagScrub() {
    if (!diagCorridor || !diagIntro || !diagRing) return;
    if (window.innerWidth <= 860) {
      diagIntro.style.opacity = '1';
      diagIntro.style.filter = 'none';
      diagRing.style.opacity = '1';
      diagNodes.forEach((n) => { n.style.opacity = '1'; n.style.transform = 'none'; });
      return;
    }
    const rect = diagCorridor.getBoundingClientRect();
    const total = Math.max(1, diagCorridor.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / total));

    // Phase A (0 -> 0.34): central headline blurs & fades smoothly out just like Visaro live reference
    const introAlpha = p < 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.18);
    const blurPx = p < 0.14 ? 0 : Math.min(10, (p - 0.14) * 32);
    diagIntro.style.opacity = String(introAlpha.toFixed(3));
    diagIntro.style.filter = `blur(${blurPx.toFixed(1)}px)`;
    diagIntro.style.transform = `translateY(${(p * -22).toFixed(1)}px)`;

    // Phase B (0.14 -> 0.36): charcoal 7/10 core scales in smoothly
    const ringProgress = Math.min(1, Math.max(0, (p - 0.14) / 0.22));
    diagRing.style.opacity = String(ringProgress.toFixed(3));
    diagRing.style.transform = `scale(${(0.8 + 0.2 * ringProgress).toFixed(3)})`;

    // Phase C (0.20 -> 0.56): 6 peripheral breakdown cards bloom cleanly
    diagNodes.forEach((node, idx) => {
      const start = 0.2 + idx * 0.035;
      const local = Math.min(1, Math.max(0, (p - start) / 0.15));
      node.style.opacity = String(local.toFixed(3));
      const scale = 0.92 + 0.08 * local;
      const yShift = (1 - local) * 18;
      node.style.transform = `translateY(${yShift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    });
  }
  window.addEventListener('scroll', updateDiagScrub, { passive: true });
  window.addEventListener('resize', updateDiagScrub);
  updateDiagScrub();

  // Interactive click on diagnostic breakdown nodes focuses the core ring readout
  diagNodes.forEach((node) => {
    node.addEventListener('click', () => {
      diagNodes.forEach((x) => x.classList.remove('active'));
      node.classList.add('active');
      if (diagVal) diagVal.innerHTML = node.dataset.ratio || '7<span>/10</span>';
      if (diagCap) diagCap.textContent = lang === 'zh' ? (node.dataset.zh || '') : (node.dataset.en || '');
    });
  });
  diagRing?.addEventListener('click', () => {
    diagNodes.forEach((x) => x.classList.remove('active'));
    if (diagVal) diagVal.innerHTML = '7<span>/10</span>';
    if (diagCap) diagCap.textContent = lang === 'zh' ? '跨境扣箱事件本可提前规避' : 'Crated border holds can be avoided';
  });

  // ---------- S7: Multi-Tab Route Directory + Specification Modal ----------
  const routeSpecs = [
    {
      badgeZh: '瑞士保税专线', badgeEn: 'Swiss Free-Port',
      titleZh: '苏黎世 · 巴塞尔自由区保税线', titleEn: 'Zurich & Basel Free-Port Corridor',
      bodyZh: '直联克洛滕机场保税艺术仓与巴塞尔艺博会指定对接码头，所有独立制表样表、精密科学仪器与借展画作均可办理零押金或低保额 ATA 暂准入境并支持随展复运核销。',
      bodyEn: 'Direct link from Zurich Airport Customs Warehouse to Basel exhibition halls with zero-deposit ATA temporary importation for horology & fine objects.',
      docsZh: 'ATA Carnet 单证册 + 独立制表序列号明细表', docsEn: 'ATA Carnet + Serialized Calibre Manifest',
      crateZh: '防磁隔离衬层 · 恒温 19±1°C 气垫航空箱', crateEn: 'Anti-magnetic foam + 19±1°C Shock-Absorbed Crate',
    },
    {
      badgeZh: '日本美术馆温控线', badgeEn: 'Tokyo Museum Line',
      titleZh: '东京品川 · 美术馆温控联运线', titleEn: 'Tokyo Shinagawa Museum Cold-Chain',
      bodyZh: '对接东京品川寺田仓库与关西保税艺术区，针对景德镇薄胎瓷、大漆工艺及立轴书画提供恒湿控温 48%RH 硅胶缓冲箱及专职日本边检翻译协办。',
      bodyEn: 'Connects direct to Shinagawa fine-art bonded vaults for ceramics, lacquerware & scrolls with calibrated 48%RH silica-buffer cases.',
      docsZh: '展览借展协议 + 瓷器无涉文物复出境确认单', docsEn: 'Gallery Loan Agreement + Heritage Exemption Clearance',
      crateZh: '3D 凹模惰性内衬 · 48%RH 双向恒湿控制', crateEn: '3D Contoured Foam + 48%RH Passive Silica Regulating',
    },
    {
      badgeZh: '英国 CITES 弦乐线', badgeEn: 'London CITES Route',
      titleZh: '伦敦希思罗 · 交响巡演 CITES 线', titleEn: 'London Heathrow Orchestra & CITES Line',
      bodyZh: '覆盖英国边检及欧盟往返，重点核查百年小提琴、大提琴琴弓含有的象牙、玳瑁与巴西玫瑰木（Dalbergia nigra）历史证明，规避口岸扣琴风险。',
      bodyEn: 'Covers UK & EU concert touring with pre-approved CITES Musical Instrument Certificates (MIC) for aged rosewood, ebony & vintage bows.',
      docsZh: 'CITES 乐器证 + 制作年代木料溯源宣誓书', docsEn: 'CITES MIC Certificate + Luthiery Provenance',
      crateZh: '客舱专属占座护架或 19°C 有氧压舱定风箱', crateEn: 'In-Cabin Seat Harness or Pressurized 19°C Aero Vault',
    },
    {
      badgeZh: '德国免 X 光胶片通廊', badgeEn: 'No-X-Ray Film Corridor',
      titleZh: '柏林 / 法兰克福 · 底片免 X 光通道', titleEn: 'Berlin & Frankfurt No-X-Ray Film Express',
      bodyZh: '由德国当地地勤协调官提前 72 小时锁定期货班机特批文件，允许剧组 16mm/35mm/120 未冲底片整批免除任何行李及货仓高能 CT/X 光照射。',
      bodyEn: 'Pre-cleared 72h prior with Lufthansa Cargo ground security to guarantee hand-swab chemical inspection instead of CT/X-ray belts.',
      docsZh: '胶片乳剂感光度申报函 + 停机坪安检手检批准信', docsEn: 'Emulsion Sensitivity Declaration + Ground Hand-Swab Auth',
      crateZh: '铅箔抗杂光内袋 + 14°C 干冰隔离恒温外盒', crateEn: 'Lead-Lined Foil Pouches + 14°C Thermal Outer Case',
    },
    {
      badgeZh: '意大利水路联运', badgeEn: 'Venice Biennale Freight',
      titleZh: '威尼斯 / 米兰 · 艺术双年展联运', titleEn: 'Venice Biennale Air-Barge Corridor',
      bodyZh: '无缝串联马可波罗机场至威尼斯岛内各历史宫殿与军械库展场的私人电动货船接驳，包含大型木架拆解入场与回程空箱循环保管。',
      bodyEn: 'Bridges Venice Airport tarmac directly into historic Arsenale & Giardini palazzi via shock-damped electric canal barges.',
      docsZh: '双年展邀请函 + 意大利海关临时展品免保清单', docsEn: 'Biennale Invitation + Italian Temporary Import List',
      crateZh: '模块可拆装门框箱体 · 随船防潮硅胶护层', crateEn: 'Modular Door-Fit Crates + Marine Vapor Barrier',
    },
    {
      badgeZh: '大洋洲严检通道', badgeEn: 'Australia Biosecurity',
      titleZh: '墨尔本 · 高生态检疫净口岸', titleEn: 'Melbourne Biosecurity Cleared Gate',
      bodyZh: '针对澳大利亚生物安全部严苛的木材、稻草及织物检查标准，预先出具 IPPC 热熏蒸钢印木箱及原木乐器表面无活体蛀虫证明，加速放行。',
      bodyEn: 'Built to breeze past Australian DAFF inspections with certified 56°C kiln-stamped ISPM-15 plywood & zero-organic packing fibers.',
      docsZh: 'ISPM-15 熏蒸钢印证明 + 零有机填料声明', docsEn: 'IPPC ISPM-15 Heat-Treatment Proof + Zero-Organic Pack Cert',
      crateZh: '航空压合胶合板 · 全密封防虫防霉护箱', crateEn: 'ISPM-15 Aero Plywood + Hermetic Bio-Seal Liner',
    },
  ];

  const routeTabs = $$('#routeTabs .r-tab');
  const routeCards = $$('.route-card');
  function applyRouteFilter(cat) {
    routeTabs.forEach((t) => t.classList.toggle('active', t.dataset.filter === cat));
    routeCards.forEach((card) => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !show);
    });
  }
  routeTabs.forEach((t) => t.addEventListener('click', () => applyRouteFilter(t.dataset.filter || 'all')));
  $$('[data-route-jump]').forEach((link) => {
    link.addEventListener('click', () => applyRouteFilter(link.dataset.routeJump || 'all'));
  });

  // Route Modal
  const routeModal = $('#routeModal');
  const rmBadge = $('#rmBadge');
  const rmTitle = $('#rmTitle');
  const rmBody = $('#rmBody');
  const rmDocs = $('#rmDocs');
  const rmCrate = $('#rmCrate');

  function openRouteModal(idx) {
    const d = routeSpecs[idx] || routeSpecs[0];
    if (rmBadge) rmBadge.textContent = lang === 'zh' ? d.badgeZh : d.badgeEn;
    if (rmTitle) rmTitle.textContent = lang === 'zh' ? d.titleZh : d.titleEn;
    if (rmBody) rmBody.textContent = lang === 'zh' ? d.bodyZh : d.bodyEn;
    if (rmDocs) rmDocs.textContent = lang === 'zh' ? d.docsZh : d.docsEn;
    if (rmCrate) rmCrate.textContent = lang === 'zh' ? d.crateZh : d.crateEn;
    routeModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeRouteModal() {
    routeModal?.classList.remove('open');
    document.body.style.overflow = '';
  }
  routeCards.forEach((c) => {
    c.addEventListener('click', () => openRouteModal(Number(c.dataset.idx || 0)));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRouteModal(Number(c.dataset.idx || 0)); } });
  });
  $('#rmClose')?.addEventListener('click', closeRouteModal);
  $('#rmDismiss')?.addEventListener('click', closeRouteModal);
  $('#rmBook')?.addEventListener('click', closeRouteModal);
  routeModal?.addEventListener('click', (e) => { if (e.target === routeModal) closeRouteModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && routeModal?.classList.contains('open')) closeRouteModal(); });

  // ---------- S8 & S9: Tier Preselect + Form Validation ----------
  $$('.select-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = $('#fTier');
      if (sel && btn.dataset.tier) sel.value = btn.dataset.tier;
    });
  });

  const intakeForm = $('#intakeForm');
  const fStatus = $('#fStatus');
  intakeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = ($('#fItem')?.value || '').trim();
    const email = ($('#fEmail')?.value || '').trim();
    if (!item || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (fStatus) {
        fStatus.className = 'f-msg err';
        fStatus.textContent = lang === 'zh'
          ? '请填写物品/联络称呼与有效邮箱，以便关务专员回传单证清单。'
          : 'Please enter the item/contact name and a valid email so our customs desk can reply.';
      }
      return;
    }
    const dest = $('#fDest')?.value || 'Zurich';
    if (fStatus) {
      fStatus.className = 'f-msg ok';
      fStatus.textContent = lang === 'zh'
        ? `已生成预审单号 #CW-8842（${dest}）。对应 HS 编码建议与恒温包装报价已准备发送至 ${email}（演示流程）。`
        : `Assessment logged under #CW-8842 (${dest}). HS tariff sheet & crate quote queued for ${email} (demo).`;
    }
  });

  // ---------- S10: FAQ Accordion ----------
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const q = $('.faq-q', item);
    q?.addEventListener('click', () => {
      const open = item.classList.contains('open');
      faqItems.forEach((o) => {
        o.classList.remove('open');
        $('.faq-q', o)?.setAttribute('aria-expanded', 'false');
        const p = $('.faq-plus', o);
        if (p) p.textContent = '+';
      });
      if (!open) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        const p = $('.faq-plus', item);
        if (p) p.textContent = '−';
      }
    });
  });

  // ---------- S11: Interactive Draggable 3D Continent Dot-Matrix Sphere ----------
  const globeCanvas = $('#globeCanvas');
  const globeCaption = $('#globeCaption');
  const gCityBtns = $$('#globeCities .g-city-btn');
  if (globeCanvas && globeCanvas.getContext) {
    const ctx = globeCanvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = 330;
    globeCanvas.width = size * dpr;
    globeCanvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Simplified continental bounding boxes (lat deg, lon deg) to render crisp recognizable landmass dots vs ocean grid
    function isLand(latDeg, lonDeg) {
      // North America
      if (lonDeg > -135 && lonDeg < -58 && latDeg > 18 && latDeg < 68) {
        if (lonDeg < -80 || latDeg > 35) return true;
      }
      // South America
      if (lonDeg > -78 && lonDeg < -36 && latDeg > -50 && latDeg < 11) {
        if (latDeg > -18 || (lonDeg > -72 && lonDeg < -52)) return true;
      }
      // Europe & UK
      if (lonDeg > -10 && lonDeg < 42 && latDeg > 36 && latDeg < 66) return true;
      // Africa
      if (lonDeg > -17 && lonDeg < 49 && latDeg > -34 && latDeg < 35) {
        if (latDeg > 5 || (lonDeg > 10 && lonDeg < 40)) return true;
      }
      // Asia + Japan
      if (lonDeg >= 42 && lonDeg < 145 && latDeg > 10 && latDeg < 68) {
        if (lonDeg < 126 || (latDeg > 28 && latDeg < 46)) return true;
      }
      // Australia
      if (lonDeg > 113 && lonDeg < 153 && latDeg > -38 && latDeg < -12) return true;
      return false;
    }

    const landPts = [];
    const oceanPts = [];
    for (let lat = -78; lat <= 78; lat += 6) {
      const cosL = Math.cos((lat * Math.PI) / 180);
      const step = Math.max(6, Math.round(7 / Math.max(0.25, cosL)));
      for (let lon = -180; lon < 180; lon += step) {
        const la = (lat * Math.PI) / 180;
        const lo = (lon * Math.PI) / 180;
        const pt = {
          x: Math.cos(la) * Math.cos(lo),
          y: Math.sin(la),
          z: Math.cos(la) * Math.sin(lo),
        };
        if (isLand(lat, lon)) landPts.push(pt);
        else oceanPts.push(pt);
      }
    }

    const hubs = [
      { latDeg: 47.4, lonDeg: 8.5, zh: '苏黎世 / 巴塞尔自由保税仓', en: 'Zurich / Basel Free-Port', label: 'ZRH' },
      { latDeg: 35.6, lonDeg: 139.7, zh: '东京 · 品川艺术冷库', en: 'Tokyo Shinagawa Cold Vault', label: 'TYO' },
      { latDeg: 51.5, lonDeg: -0.45, zh: '伦敦 · 希思罗乐器通道', en: 'London Heathrow CITES Gate', label: 'LHR' },
      { latDeg: -37.8, lonDeg: 144.9, zh: '墨尔本 · 高检疫净口岸', en: 'Melbourne Biosecurity Port', label: 'MEL' },
    ];

    let rotY = -0.35;
    let rotX = 0.42;
    let targetRotY = null;
    let targetRotX = null;
    let velY = 0.003;
    let dragging = false;
    let lastX = 0, lastY = 0;
    let focusHub = 0;

    function snapToHub(idx) {
      focusHub = idx;
      const h = hubs[idx];
      // Orient globe smoothly so hub (lonDeg) faces camera (+Z after rotation)
      targetRotY = Math.PI / 2 - (h.lonDeg * Math.PI) / 180;
      targetRotX = (h.latDeg * Math.PI) / 180 * 0.55;
      velY = 0;
      gCityBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      if (globeCaption) {
        globeCaption.textContent = lang === 'zh'
          ? `按住鼠标拖动地球旋转 · 当前焦点：${h.zh}`
          : `Drag globe to explore hubs · Focus: ${h.en}`;
      }
    }
    gCityBtns.forEach((b) => b.addEventListener('click', () => snapToHub(Number(b.dataset.city || 0))));

    globeCanvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      targetRotY = null;
      targetRotX = null;
      lastX = e.clientX;
      lastY = e.clientY;
      globeCanvas.setPointerCapture(e.pointerId);
    });
    globeCanvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      rotY += dx * 0.009;
      rotX = Math.max(-0.95, Math.min(0.95, rotX + dy * 0.006));
      velY = dx * 0.0012;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    const stopDrag = () => { dragging = false; };
    globeCanvas.addEventListener('pointerup', stopDrag);
    globeCanvas.addEventListener('pointercancel', stopDrag);

    function drawGlobe() {
      ctx.clearRect(0, 0, size, size);

      if (!dragging) {
        if (targetRotY !== null) {
          rotY += (targetRotY - rotY) * 0.09;
          rotX += (targetRotX - rotX) * 0.09;
          if (Math.abs(targetRotY - rotY) < 0.005) targetRotY = null;
        } else {
          rotY += velY;
          velY *= 0.985;
          if (Math.abs(velY) < 0.0015) rotY += 0.0018;
        }
      }

      const cx = size / 2, cy = size / 2, R = 122;

      // Specular charcoal sphere body gradient (matches reference dark globe tone)
      const grad = ctx.createRadialGradient(cx - 38, cy - 42, 16, cx, cy, R);
      grad.addColorStop(0, '#363330');
      grad.addColorStop(0.65, '#22201E');
      grad.addColorStop(1, '#151413');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(250,247,242,0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      // Subtle ocean points
      for (const p of oceanPts) {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        if (z2 < 0.02) continue;
        ctx.fillStyle = `rgba(250,247,242,${(0.08 * z2).toFixed(2)})`;
        ctx.fillRect(cx + x1 * R, cy - y2 * R, 1.1, 1.1);
      }

      // Bright recognizable continental landmass dots
      for (const p of landPts) {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        if (z2 < -0.05) continue;
        const a = Math.max(0.18, Math.min(0.86, 0.25 + z2 * 0.65));
        ctx.fillStyle = `rgba(250,247,242,${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx + x1 * R, cy - y2 * R, z2 > 0.4 ? 1.85 : 1.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // City hub ember beacons
      const pulse = (Math.sin(Date.now() * 0.005) + 1) * 0.5;
      hubs.forEach((h, idx) => {
        const la = (h.latDeg * Math.PI) / 180;
        const lo = (h.lonDeg * Math.PI) / 180;
        const px = Math.cos(la) * Math.cos(lo);
        const py = Math.sin(la);
        const pz = Math.cos(la) * Math.sin(lo);
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;
        if (z2 <= 0) return;

        const sx = cx + x1 * R;
        const sy = cy - y2 * R;
        if (idx === focusHub) {
          ctx.beginPath();
          ctx.arc(sx, sy, 8 + pulse * 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(238,104,47,${(0.32 - pulse * 0.2).toFixed(2)})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(sx, sy, idx === focusHub ? 5.2 : 3.4, 0, Math.PI * 2);
        ctx.fillStyle = idx === focusHub ? '#EE682F' : 'rgba(238, 104, 47, 0.72)';
        ctx.fill();

        if (idx === focusHub) {
          ctx.font = '600 11px Inter, "Noto Sans SC", sans-serif';
          const textW = ctx.measureText(h.label).width;
          const bx = sx + 9;
          const by = sy - 10;
          ctx.fillStyle = 'rgba(22, 21, 19, 0.86)';
          ctx.beginPath();
          ctx.roundRect(bx, by, textW + 12, 20, 6);
          ctx.fill();
          ctx.strokeStyle = 'rgba(238, 104, 47, 0.55)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = '#FAF7F2';
          ctx.fillText(h.label, bx + 6, sy + 4);
        }
      });

      requestAnimationFrame(drawGlobe);
    }
    snapToHub(0);
    drawGlobe();
  }

  // ---------- Full Bilingual Toggle (ZH <-> EN) ----------
  const enCopy = {
    brandName: 'CRATEWAY · TRANSIT',
    navHome: 'Overview', navTracks: 'Specialisms', navRoutes: 'Customs Hubs', navPrice: 'Pricing', navIntake: 'Declaration',
    navCta: 'Book customs desk',
    heroBadge: 'ATA Carnet Certified · 38 Port Vaults Worldwide · Est. 2015',
    heroH1: 'Moving <span class="em">irreplaceable</span><br />objects intact',
    heroSub: 'Dedicated climate-controlled crating, CITES instrument clearance, and hand-swab film X-ray bypass—managed door-to-gallery by one customs lead.',
    heroBtn1: 'Book 30-min route check', heroBtn2: 'How transit works',
    credLbl: 'Accredited customs & museum protocols:',
    dtSub: 'Zero-damage tax-exempt clearance rate (2026)', dtSeal: '✓ Telemetry Verified',
    dtHead: 'Live customs clearance feed · Synced today',
    tDone: 'Cleared',
    diagTag: 'Why borders fail', diagHeadline: 'Without specialized crating, <span class="em">one screening mistake</span> cancels an exhibition.',
    diagCore: 'Border holds could be avoided',
    dn1: 'ATA Carnet serial mismatches', dn2: 'Omitted CITES rosewood permits', dn3: 'Unexposed film fried by X-ray',
    dn4: 'Crates lacking ISPM-15 stamp', dn5: 'Missed bonded tarmac pickup', dn6: 'Altitude cabin pressure drop',
    diagBarCopy: 'We clear customs compliance before the crate lid closes.', diagBarBtn: 'Pre-screen my route',
    tracksTag: 'What we carry', tracksH2: 'Every fragile discipline, <span class="accent">protected</span>',
    tracksSub: 'From 18th-century cellos to ISO-800 cinema rolls, handled directly by licensed specialists.',
    tk1Title: 'Antique Strings & Touring Ensembles', tk1Desc: 'End-to-end CITES rosewood & ivory permits, cabin seat mounts, or 19°C air-ride crates.',
    tk2Title: 'Wood-Fired Ceramics & Museum Loans', tk2Desc: '3D-milled inert suspension cushions and ISPM-15 solid frames ready for global biennales.',
    tk3Title: 'Silver-Halide Film & Optical Gear', tk3Desc: 'Official airport security hand-swab waivers bypassing CT scanners for unexposed stock.',
    tk4Title: 'Horology & Precision Instruments', tk4Desc: 'Bonded tarmac courier vans, anti-magnetic crating, and zero-error Geneva ATA returns.',
    bridgeTag: 'About CRATEWAY', bridgeH2: 'Built on <span class="accent">clean arrivals</span>, not excuses',
    bmHere: 'Studio Dispatch', bmHereSub: 'Atelier / Orchestra / Kiln', bmMidLbl: 'Climate crate & ATA clearance', bmThere: 'Gallery Delivery', bmThereSub: '38 airport vaults worldwide',
    m1Lbl: 'Objects escorted safely', m2Lbl: 'Cross-border track', m2Val: '11 yrs', m3Lbl: 'First-pass clearance',
    tsHead: 'Book a 30-min route review', ts1: '30-min feasibility check, zero obligations', ts2: 'Pre-screen CITES, X-ray & ISPM-15 rules',
    ts3: 'Clear crate spec, flight & duty breakdown', ts4: 'Confidential manifest handling', tsBtn: 'Request route review', tsNote: 'Customs desk replies within 12h',
    p1T: 'Zero consolidated cargo', p1D: 'Never co-loaded with noisy commercial freight; full climate sensor logging included.',
    p2T: 'Direct ATA & CITES license', p2D: 'Chamber-accredited customs leads without sub-contracted freight forwarders.',
    p3T: 'One specialist, crate-to-plinth', p3D: 'Same coordinator signs off packing at origin and unseals at destination gallery.',
    stepsTag: 'How it flows', stepsH2: 'Border clearance that feels <span class="accent">effortless</span>',
    st1T: 'Material & tariff audit', st1D: 'Verify ATA Carnet, CITES timber permits, and bonded deposit status within 30 minutes.', st1Dur: 'Under 2h',
    st2T: 'Custom crate & stamp', st2D: '3D foam milling, ISPM-15 timber stamping, and official X-ray bypass filings.', st2Dur: '3–5 business days',
    st3T: 'Pressurized flight tarmac transfer', st3D: 'Hand-swab airport clearance and dual shock/humidity black-box flight monitoring.', st3Dur: 'Locked 24h pre-flight',
    st4T: 'White-glove plinth handoff', st4D: 'Priority port retrieval and clean ATA Carnet closure upon return.', st4Dur: '4h post-landing',
    stepsFoot: 'Planning an upcoming museum loan or tour?', stepsFootLink: 'Book a 30-min route review',
    stTag: 'Verified shipments', stH2: 'Irreplaceable pieces, <span class="accent">landed intact</span>', stBtn: 'Submit shipment brief',
    ratCap: 'Verified across 1,680+ registrars & soloists',
    spTitle: 'Twice turned away by freight brokers—delivered to Zurich in 22 hours',
    spQuote: '“Two general forwarders flagged our crates for timber compliance days before opening. CRATEWAY re-built archival inserts and cleared Swiss customs overnight.”',
    spK1: '22 hrs', spK1Sub: 'Shanghai crate seal to Zurich booth', spK2Sub: 'In-crate relative humidity drift',
    rtTag: 'Direct Customs Corridors', rtH2: 'Find the cleanest <span class="accent">customs corridor</span>',
    fAll: 'All Ports (6)', fInst: 'Strings & CITES', fArt: 'Ceramics & Art', fFilm: 'No-X-Ray Film', fWatch: 'Horology & Vaults',
    cWatch: 'Horology & Vault', cArt: 'Ceramics & Art', cInst: 'Strings & CITES', cFilm: 'No-X-Ray Film',
    lblTime: 'Door-to-plinth cycle', lblRate: 'First-pass clearance',
    inTag: 'Customs Declaration', inH2: 'Every safe landing starts with a <span class="accent">30-minute audit</span>',
    ilH3: 'Lock your flight hold, crate spec, and customs file directly.', formTitle: 'Submit Route Pre-Screen',
    lblItem: 'Object & Contact Name *', lblEmail: 'Email Address *', lblPhone: 'Phone Number', lblOrigin: 'Origin Hub *',
    lblDest: 'Destination Port *', lblScope: 'Service Scope', lblPack: 'Crates & Screening', lblNotes: 'Dimensions & exhibition deadline',
    fSubmit: 'Request Customs Assessment',
    prTag: 'Transparent Pricing', prH2: 'Clear fixed scope, <span class="accent">zero demurrage surprises</span>',
    tr1T: 'ATA & CITES Filing Pack', tr1D: 'Hand-carry travel kits requiring official chamber carnets and X-ray bypass waivers.',
    tr2T: 'White-Glove Climate Transit', tr2D: 'Full 3D crating, airport tarmac supervision, customs bond, and gallery delivery.',
    tr3T: 'Multi-Venue Biennale Pass', tr3D: 'Multi-stop museum tours, touring orchestras, and bonded interval storage.',
    trBtn: 'Select this tier', tr2Btn: 'Book full transit tier', prNote: 'Custom bond deposits waived via ATA Carnet; full itemized cost locked before crating.',
    faqH2: 'Before sealing the crate, <span class="accent">questions answered</span>',
    glH2: 'Your next safe crossing <span style="color:var(--accent)">starts here</span>',
    glSub: 'Drag the interactive continental globe to inspect bonded art vaults across Europe, Japan, the UK, and Australia.',
    glBtn: 'Book customs audit', footDesc: 'Dedicated customs clearance and climate-controlled art, instrument, and film transit network.',
    fc1T: 'Directory', fc2T: 'Customs Corridors', ftSteps: 'Workflow', ftAllRoutes: 'All customs hubs →',
  };
  const zhCache = {};
  $$('[data-i18n],[data-i18n-html]').forEach((el) => {
    const k = el.dataset.i18n || el.dataset.i18nHtml;
    zhCache[k] = el.dataset.i18nHtml ? el.innerHTML : el.textContent;
  });

  const langBtn = $('#langBtn');
  langBtn?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === 'zh' ? zhCache[k] : (enCopy[k] || zhCache[k]);
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      el.innerHTML = lang === 'zh' ? zhCache[k] : (enCopy[k] || zhCache[k]);
    });
  });
})();
