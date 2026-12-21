/* ==========================================================================
   XIANYING 显影集 — Portrait Studio Interactive Runtime
   ========================================================================== */
(function () {
  const STRINGS = {
    zh: {
      nav_top: '影室总览',
      nav_manifesto: '真实人像宣言',
      nav_principles: '四款纸基介质',
      nav_stack: '四道成像工艺',
      nav_spectrum: '修图克制标尺',
      nav_sessions: '拍摄套系价目',
      nav_booking: '预约到店档期',
      hero_axis_l: 'f/1.4 · 120MM FILM',
      hero_axis_r: 'RAW · YOURS',
      hero_tick: 'PORTRAIT STUDIO · SILVER LAB · XIANYING',
      hero_h1: '值得挂上墙的肖像档案。<br /><span class="em-lock">告别流水线磨皮失真</span>',
      hero_sub: '专为创作者、家庭纪念与个人档案打造的 120 中画幅照相馆与暗房工坊。保留真实肌肤肌理与眼神神采，全套未裁切底片与选片权全归本人。',
      hero_cta: '预约到店拍摄档期 →',
      hero_foot: 'PORTRA 400 · PLANAR 80MM · ARCHIVAL RAG',
      s2_label: '§ 02 · MANIFESTO',
      s2_h2: '耐看的人像，从<span class="crimson">拒绝塑料滤镜</span>开始',
      m1_tag: 'I · 现状',
      m1_title: '我们每年拍下几万张照片，却很难挑出一张敢放大装框摆在书桌前。',
      m1_desc: '连锁照相馆追求十分钟出片的工业化流水线，同质化的影棚平光和自动美颜抹去了人的神情温度。',
      m2_tag: 'II · 症结',
      m2_title: '千人一面的修图模板、网红色调与加价赎回底片的隐性消费。',
      m2_desc: '底片按张加价买断、重度液化磨掉真实骨相，过时网红色调一年后就显过气。',
      m3_tag: 'III · 解法',
      m3_title: '单灯方向塑造 × 手工暗房灰阶校色 × 全部底片随箱交付。',
      m3_desc: '在北向自然天光与古典大型散射柔光间安静沟通；每套成片均附红蜡标片小样与 310gsm 棉纸装裱版画。',
      s3_label: '§ 03 · PAPERS',
      s3_h2: '支撑整套印像的<span class="bronze">四款典藏纸基</span>',
      s3_sub: '屏幕发光会失真，唯有落在纯棉纤维与银盐乳剂里的明暗层次能陪人走过几十年。',
      p1_title: '310gsm 纯棉美术纸',
      p1_desc: '哈内姆勒无酸全棉哑光纸基，暗部沉稳无反光，百年存放不泛黄脆裂。',
      p2_title: '120 中画幅银盐底片',
      p2_desc: 'Kodak Portra 400 与 Ilford HP5 6×6 画幅负片冲洗完封袋交由本人永久收藏。',
      p3_title: '暖调钡地纤维相纸',
      p3_desc: '手工暗房放大的经典黑白质感纸基，高光略带温润象牙白、肤色衔接自然。',
      p4_title: '博物馆无酸装裱盒',
      p4_desc: '原木实框配抗紫外线低反光玻璃及无酸卡纸槽窗，开箱即可安心上墙挂放。',
      s4_label: '§ 04 · CRAFT STACK',
      s4_h2: '一张耐看人像背后的<span class="crimson">四道暗房工序</span>',
      s5_label: '§ 05 · RETOUCH SCALE',
      s5_h2: '我们在修图克制光谱上的<span class="crimson">审美落点</span>',
      spec_axis_l: '← UNPROCESSED · 100% 原始直出',
      spec_axis_r: 'HEAVY FILTER · 100% 商业重修 →',
      b0_t: '完全零修生图直出',
      b0_d: '保留全部瑕疵与杂物，影调偏生硬',
      b1_t: 'XIANYING 肌理精校',
      b1_d: '理顺光影色温，留住人像骨骼与毛孔神韵',
      b2_t: '传统影楼磨皮模板',
      b2_d: '统一瘦脸提亮与高饱和网红色调滤镜',
      b3_t: 'AI 换脸一键精修',
      b3_d: '失真塑料质感，多年后连本人都难认出',
      s6_label: '§ 06 · SESSIONS',
      s6_h2: '公开透明的<span class="crimson">拍摄套系与印像目录</span>',
      flag_status: '本周余 4 档可约 · 明码一口价',
      tc_bars_lbl: '暗房灰阶校色密度带 · STEP WEDGE',
      flag_title: '经典单人肖像与双机档案',
      flag_desc: '包含两小时静谧摄影棚实拍（2 卷 120 胶片与全画幅数码双机记录）、12 张手工精细校色成片、红蜡标记看样页及 2 张 8×10 寸装裱版画。',
      fb1_t: '无隐形选片加价',
      fb1_d: '全部原底图档与胶片负片封袋完整交付本人',
      fb2_t: '含极简素颜理容沟通',
      fb2_d: '开拍前 30 分钟着装搭配与光线氛围试拍定调',
      fb3_t: '终身档案号云端备存',
      fb3_d: '日后如需加印更大尺寸版画可随时调档输出',
      flow_lbl: 'STUDIO FLOW · 四步到店体验',
      fl1_t: '试光定调',
      fl2_t: '双机实拍',
      fl3_t: '红笔圈片',
      fl4_t: '装裱木箱',
      kpi_cap: '全部未裁切原始底片与高像素图档<br />不设选片门槛，一次性完整移交本人',
      idx_head: 'INDEX · 02 → 04 延伸拍摄与印像服务',
      m02_desc: '2.5 小时居家或自然光影棚纪实拍摄，附 18 张精校及无酸装裱组框。',
      m03_desc: '承接自带黑白/彩色负片精洗精扫与 16 寸钡地银盐纯手工放大装裱。',
      m04_desc: '为作家、设计师、音乐人与主理人定制跨季度肖像与工作室现场纪录册。',
      view_spec: '查看套系详情',
      s7_label: '§ 07 · BOOKING',
      s7_h2: '每一卷胶片、每一次快门，本来就应该完整归你所有',
      s7_sub: '显影集日常每日仅接待 3 组客人，保留从容选片与沟通时间。杭州天目里 / 上海愚园路暗房预约中。',
      s7_cta: '立即预约拍摄时间 →',
      foot_tag: '中画幅银盐人像照相馆与档案级艺术微喷工坊。拒绝模板磨皮与底片二次加价，专心印好每一张上墙肖像。',
      foot_c1: '影室索引',
      foot_c2: '预约联络',
      foot_cad: '预约到店时段 & 服装建议',
      foot_loc: '杭州 / 上海自然光人像馆',
      f_name: '预约人称呼 / 联系方式',
      f_date: '期望拍摄城市与日期区间',
      f_pkg: '意向拍摄/冲印套系',
      f_submit: '提交预约留档 →',
    },
    en: {
      nav_top: 'Studio Overview',
      nav_manifesto: 'Portrait Manifesto',
      nav_principles: 'Archival Papers',
      nav_stack: '4-Step Darkroom Craft',
      nav_spectrum: 'Retouching Scale',
      nav_sessions: 'Sessions & Pricing',
      nav_booking: 'Book a Sitting',
      hero_axis_l: 'f/1.4 · 120MM FILM',
      hero_axis_r: 'RAW · YOURS',
      hero_tick: 'PORTRAIT STUDIO · SILVER LAB · XIANYING',
      hero_h1: 'Portraits Built for Walls.<br /><span class="em-lock">Zero Assembly-Line Airbrushing</span>',
      hero_sub: 'A 120 medium-format portrait studio & archival darkroom press. Natural skin texture, unhurried northern skylight, and 100% of original negatives handed back to you.',
      hero_cta: 'Book Your Portrait Sitting →',
      hero_foot: 'PORTRA 400 · PLANAR 80MM · ARCHIVAL RAG',
      s2_label: '§ 02 · MANIFESTO',
      s2_h2: 'Timeless portraiture starts by <span class="crimson">ditching plastic filters</span>',
      m1_tag: 'I · THE FACT',
      m1_title: 'We take thousands of photos a year, yet rarely find one worth framing above a desk.',
      m1_desc: 'Chain portrait booths chase 10-minute turnaround using flat ring lights and uniform smoothing presets that erase character.',
      m2_tag: 'II · THE PROBLEM',
      m2_title: 'Cookie-cutter retouching presets, fleeting trends, and per-photo ransom fees for originals.',
      m2_desc: 'Paying extra just to unlock raw files or scrubbing pores flat leaves portraits looking dated within twelve months.',
      m3_tag: 'III · THE SOLUTION',
      m3_title: 'Directional window light × hand darkroom curves × full original negatives included.',
      m3_desc: 'Unhurried sessions combining medium-format film and digital tethering—finished with grease-pencil contact sheets and cotton prints.',
      s3_label: '§ 03 · PAPERS',
      s3_h2: 'Four archival substrates carrying <span class="bronze">every portrait print</span>',
      s3_sub: 'Screens fade and shift tint; silver-gelatin emulsion and pure cotton rag outlast decades.',
      p1_title: '310gsm Cotton Rag Print',
      p1_desc: 'Hahnemuhle acid-free matte fiber with deep velvet shadows and museum-rated 120-year permanence.',
      p2_title: '120 Film Original Negatives',
      p2_desc: 'Exposed Kodak Portra 400 & Ilford HP5 6×6 strips sleeved neatly and archived directly with you.',
      p3_title: 'Warmtone Fiber Baryta',
      p3_desc: 'Hand-enlarged darkroom monochrome paper featuring subtle ivory highlights and creamy skin transitions.',
      p4_title: 'Archival Oak Frame Kit',
      p4_desc: 'Solid ash/oak molding fitted with UV-filtering museum glass and conservation mat boards.',
      s4_label: '§ 04 · CRAFT STACK',
      s4_h2: 'Four craft stages behind <span class="crimson">every wall portrait</span>',
      s5_label: '§ 05 · RETOUCH SCALE',
      s5_h2: 'Where XIANYING stands on <span class="crimson">retouching restraint</span>',
      spec_axis_l: '← UNPROCESSED · 100% RAW STRAIGHT',
      spec_axis_r: 'HEAVY FILTER · 100% REBUILT →',
      b0_t: 'Unedited Camera Dump',
      b0_d: 'Raw distractions intact, harsh highlights',
      b1_t: 'XIANYING True Texture',
      b1_d: 'Tonal curves & blemish dust only—bone structure intact',
      b2_t: 'Commercial Studio Preset',
      b2_d: 'Heavy skin smoothing & uniform pastel LUTs',
      b3_t: 'AI Beauty Face-Swap',
      b3_d: 'Waxen synthetic finish unrecognizable years later',
      s6_label: '§ 06 · SESSIONS',
      s6_h2: 'Transparent studio <span class="crimson">sittings & darkroom editions</span>',
      flag_status: '4 SITTINGS OPEN THIS WEEK · ALL-IN',
      tc_bars_lbl: 'DARKROOM DENSITY STEP WEDGE · CALIBRATED',
      flag_title: 'Signature Half-Day Portrait Sitting',
      flag_desc: 'Two quiet studio hours on 120 film + full-frame digital, 12 color-graded master prints, marked contact proof sheet, and 2 framed 8×10 rag prints.',
      fb1_t: 'Zero Per-Photo Ransom Fees',
      fb1_d: 'Every uncropped RAW file and processed 120 negative strip belongs to you',
      fb2_t: 'Wardrobe & Light Test Check',
      fb2_d: 'Opening 30-minute consultation calibrating fabric texture and key light',
      fb3_t: 'Permanent Negative Vault ID',
      fb3_d: 'Re-order museum large-format enlargements anytime via archive ID',
      flow_lbl: 'STUDIO FLOW · 4-STEP VISIT',
      fl1_t: 'Light Test',
      fl2_t: 'Dual Capture',
      fl3_t: 'Proof Mark',
      fl4_t: 'Crate & Mount',
      kpi_cap: 'ALL ORIGINAL NEGATIVES & RAW ARCHIVES<br />INCLUDED BY DEFAULT — ZERO UPSELLS',
      idx_head: 'INDEX · 02 → 04 ADDITIONAL STUDIO EDITIONS',
      m02_desc: '2.5-hour documentary sitting at home or studio with 18 graded selects & diptych frame.',
      m03_desc: 'Hand development, drum scan & 16-inch silver-gelatin baryta darkroom enlargement.',
      m04_desc: 'Annual seasonal sitting series tailored for authors, architects & musicians.',
      view_spec: 'VIEW EDITION SPEC',
      s7_label: '§ 07 · BOOKING',
      s7_h2: 'Every roll of film and every shutter click belongs in your hands',
      s7_sub: 'Limited to 3 private sittings per day in Hangzhou & Shanghai to keep the pace calm and unhurried.',
      s7_cta: 'Book Your Session Time →',
      foot_tag: 'Medium-format silver-gelatin portrait studio & archival print press. Zero assembly-line presets or file markups.',
      foot_c1: 'STUDIO',
      foot_c2: 'CONNECT',
      foot_cad: 'Schedule Sitting & Wardrobe Notes',
      foot_loc: 'Hangzhou / Shanghai Daylight Studio',
      f_name: 'Your Name & Phone / WeChat',
      f_date: 'Preferred City & Date Window',
      f_pkg: 'Selected Portrait / Print Edition',
      f_submit: 'Confirm Sitting Request →',
    },
  };

  const TIER_DATA = {
    '01': {
      badge: '• 01 · ACTIVE · MEDIUM FORMAT EXPOSURE',
      titleZh: '120 中画幅自然天光实拍',
      titleEn: '120 Medium-Format Skylight Sitting',
      descZh: '哈苏 500C/M 配 Planar 80mm 镜头搭配北向窗光与大面积柔和反光板，不追赶摆拍模板，给被摄者充裕的呼吸与神态进入时间。',
      descEn: 'Hasselblad 500C/M Planar 80mm paired with soft northern window daylight and calm conversation—never rushing poses.',
      rows: [
        ['CAMERA', 'HASSELBLAD 500C/M'],
        ['FILM / RAW', 'PORTRA 400 + 16-BIT'],
        ['LIGHTING', 'NATURAL + SOFT BANK'],
        ['OWNERSHIP', 'ALL NEGATIVES KEPT'],
      ],
    },
    '02': {
      badge: '• 02 · ACTIVE · HAND FILM PROCESSING',
      titleZh: '恒温小缸手冲与高分辨电分扫',
      titleEn: 'Dip-Tank Processing & High-Bit Scan',
      descZh: '每日更换新鲜配制 C41 / D76 药液避开交叉污染；风干后由哈苏 Flextight 虚拟滚筒扫描保留暗部颗粒与过渡。',
      descEn: 'Fresh single-batch C41/D76 chemistry followed by Hasselblad Flextight X5 scanning for dense shadow detail.',
      rows: [
        ['CHEMISTRY', 'SINGLE-SHOT FRESH'],
        ['SCANNER', 'FLEXTIGHT X5 16-BIT'],
        ['DUST CHECK', 'HAND SPOTTED ARCHIVE'],
        ['CONTACT', 'RED GREASE PROOF'],
      ],
    },
    '03': {
      badge: '• 03 · ACTIVE · TEXTURE CURATION',
      titleZh: '皮肤肌理保留与暗房灰阶校准',
      titleEn: 'True-Skin Grading & Tonal Calibration',
      descZh: '仅轻柔去除当周临时粉刺与飞散碎发，保留法令纹笑意与真实皮肤颗粒质感，避免塑料感柔光滤镜。',
      descEn: 'Subtle dust and temporary blemish cleanup only—retaining facial expressions, bone contour, and film grain.',
      rows: [
        ['DELTA-E', '< 0.8 EIZO CALIBRATED'],
        ['SMOOTHING', 'ZERO PLASTIC FILTER'],
        ['BLACK & WHITE', 'ZONE III–VIII BARYTA'],
        ['REVIEW', 'SIDE-BY-SIDE PROOFING'],
      ],
    },
    '04': {
      badge: '• 04 · ACTIVE · ARCHIVAL FRAMING',
      titleZh: '纯棉微喷装裱与木箱封存交付',
      titleEn: 'Cotton Rag Print & Archival Box',
      descZh: '采用哈内姆勒 310gsm 艺术棉纸输出并附白蜡木防紫外线玻璃装框；全部 120 负片装入无酸聚酯袋一并寄送。',
      descEn: 'Printed on 310gsm Hahnemuhle rag behind anti-reflective UV glazing; negative sleeves boxed beside framed work.',
      rows: [
        ['SUBSTRATE', '310GSM ACID-FREE RAG'],
        ['LONGEVITY', '120+ YEARS ARCHIVAL'],
        ['GLAZING', 'UV-99 MUSEUM GLASS'],
        ['DELIVERY', '10 DAYS HANDPACKED'],
      ],
    },
  };

  const SPECTRUM_ZONES = [
    {
      title: 'DETAIL A · RAW DUMP',
      bullets: [
        '• 皮肤处理: 完全不修饰杂乱碎发与瑕疵',
        '• 色调基准: 相机原始配置文件偏平淡',
        '• 成片移交: 未经筛选的原档文件夹',
      ],
    },
    {
      title: 'DETAIL A · 显影集标准',
      bullets: [
        '• 皮肤处理: 仅去临时痘印，保留毛孔纹路',
        '• 色调基准: 胶片感自然高光滚落 (ΔE<0.8)',
        '• 成片移交: 精修成图 + 全套原始底片/DNG',
      ],
    },
    {
      title: 'DETAIL A · 商业磨皮',
      bullets: [
        '• 皮肤处理: 高低频大面积涂抹平滑五官轮廓',
        '• 色调基准: 高对比度流行网红暖橙青色调',
        '• 成片移交: 仅限选定入册图片，底片加费',
      ],
    },
    {
      title: 'DETAIL A · AI 换脸滤镜',
      bullets: [
        '• 皮肤处理: 合成光滑假面，失真度极高',
        '• 色调基准: 千人一面固定光影与对称改妆',
        '• 成片移交: 低分辨率直出，多年后显过时',
      ],
    },
  ];

  const PKG_SPECS = {
    family: {
      eyebrow: 'EDITION 02 · COUPLE & FAMILY STORY',
      titleZh: '伴侣与家庭周年纪 (¥ 2,480)',
      titleEn: 'Couple & Family Documentary Edition',
      rows: [
        ['Duration', '2.5 Hours Studio or Home Visit'],
        ['Film Allocation', '3 Rolls 120 Color + Digital Backup'],
        ['Graded Masters', '18 Hand-Calibrated Master Files'],
        ['Framed Output', '2 × 8×10" Archival Cotton Rag Prints'],
        ['Originals', 'All Uncropped RAW & 120 Negatives Included'],
        ['Turnaround', '12 Days Hand-Packed Delivery'],
      ],
    },
    darkroom: {
      eyebrow: 'EDITION 03 · SILVER DARKROOM PRESS',
      titleZh: '120 银盐暗房手工精放 (¥ 1,280)',
      titleEn: 'Silver-Gelatin Baryta Enlargement',
      rows: [
        ['Service Scope', 'Film Processing + Enlarger Print'],
        ['Paper Choice', 'Ilford Multigrade FB Warmtone Baryta'],
        ['Edition Size', '3 × Hand-Burned 11×14" Silver Prints'],
        ['Scan Quality', 'Hasselblad Flextight 16-Bit TIFF'],
        ['Archival Wash', 'Dual-Fixer + Hypo-Clear Selenium Tone'],
        ['Lead Time', '7 Days Darkroom Bench Slot'],
      ],
    },
    portfolio: {
      eyebrow: 'EDITION 04 · CREATOR ARCHIVE PASS',
      titleZh: '创作者年度视觉档案 (¥ 3,200)',
      titleEn: 'Creator Annual Portrait & Studio Folio',
      rows: [
        ['Sessions', '2 × Seasonal Sittings Across 12 Months'],
        ['Locations', 'In-Studio + On-Location Workspace Documentary'],
        ['Deliverables', '30 Press-Ready Selects + Author Bio Cards'],
        ['Usage Rights', 'Full Global Editorial & Exhibition Rights'],
        ['Booklet', '24-Page Thread-Bound Proof Monograph'],
        ['Priority', 'Dedicated Weekend Darkroom Scheduling'],
      ],
    },
  };

  let lang = 'zh';
  const dialToggle = document.getElementById('dialToggle');
  const apertureVeil = document.getElementById('apertureVeil');
  const apertureNav = document.getElementById('apertureNav');
  const apertureRotator = document.getElementById('apertureRotator');
  const apertureItems = Array.from(document.querySelectorAll('.aperture-item'));

  function setMenuOpen(open) {
    dialToggle.classList.toggle('open', open);
    dialToggle.setAttribute('aria-expanded', String(open));
    apertureVeil.classList.toggle('open', open);
    apertureNav.classList.toggle('open', open);
  }

  dialToggle.addEventListener('click', () => setMenuOpen(!dialToggle.classList.contains('open')));
  apertureVeil.addEventListener('click', () => setMenuOpen(false));

  function activateNavSection(secId) {
    apertureItems.forEach((btn) => {
      const match = btn.dataset.sec === secId;
      btn.classList.toggle('active', match);
      if (match && apertureRotator) {
        apertureRotator.style.transform = `rotate(${btn.dataset.angle || 0}deg)`;
      }
    });
  }

  apertureItems.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      if (apertureRotator) apertureRotator.style.transform = `rotate(${btn.dataset.angle || 0}deg)`;
    });
    btn.addEventListener('click', () => {
      const id = btn.dataset.sec;
      activateNavSection(id);
      setMenuOpen(false);
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const sectionIds = ['top', 'manifesto', 'principles', 'stack', 'spectrum', 'sessions', 'booking'];
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activateNavSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  // S4: Interactive 4-Layer Optical & Darkroom Stack
  const isoTiers = Array.from(document.querySelectorAll('.iso-tier'));
  const layerTabs = Array.from(document.querySelectorAll('.layer-tab'));
  const stackBarStatus = document.getElementById('stackBarStatus');
  const sbcBadge = document.getElementById('sbcBadge');
  const sbcBgNum = document.getElementById('sbcBgNum');
  const sbcTitle = document.getElementById('sbcTitle');
  const sbcDesc = document.getElementById('sbcDesc');
  const sbcRows = document.getElementById('sbcRows');
  let activeTier = '01';

  function selectTier(tierId) {
    const info = TIER_DATA[tierId];
    if (!info) return;
    activeTier = tierId;
    isoTiers.forEach((el) => el.classList.toggle('active', el.dataset.tier === tierId));
    layerTabs.forEach((el) => el.classList.toggle('active', el.dataset.tier === tierId));
    stackBarStatus.textContent = `ACTIVE LAYER // ${tierId} · ${info.titleEn.toUpperCase().split(' ').pop()}`;
    sbcBadge.textContent = info.badge;
    sbcBgNum.textContent = tierId;
    sbcTitle.textContent = lang === 'zh' ? info.titleZh : info.titleEn;
    sbcDesc.textContent = lang === 'zh' ? info.descZh : info.descEn;
    sbcRows.innerHTML = info.rows
      .map(([k, v]) => `<div class="sbc-cell"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
  }

  isoTiers.forEach((el) => {
    el.addEventListener('click', () => selectTier(el.dataset.tier));
    el.addEventListener('mouseenter', () => selectTier(el.dataset.tier));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTier(el.dataset.tier);
      }
    });
  });
  layerTabs.forEach((btn) => btn.addEventListener('click', () => selectTier(btn.dataset.tier)));

  // S5: Scrubbable 0.0 -> 1.0 Retouching Restraint Ruler
  const slider = document.getElementById('spectrumSlider');
  const bands = Array.from(document.querySelectorAll('.spec-band'));
  const detailACard = document.getElementById('detailACard');
  const daPinLine = document.getElementById('daPinLine');
  const daTitle = document.getElementById('daTitle');
  const daRatio = document.getElementById('daRatio');
  const daList = document.getElementById('daList');

  function updateSpectrum(val) {
    const pos = Math.max(0.06, Math.min(0.94, parseFloat(val)));
    const idx = pos < 0.25 ? 0 : pos < 0.5 ? 1 : pos < 0.75 ? 2 : 3;
    detailACard.style.left = `${Math.max(18, Math.min(82, pos * 100))}%`;
    daPinLine.style.left = `${pos * 100}%`;
    daRatio.textContent = `POS ${pos.toFixed(2)}`;
    const zone = SPECTRUM_ZONES[idx];
    daTitle.textContent = zone.title;
    daList.innerHTML = zone.bullets.map((b) => `<li>${b}</li>`).join('');
    bands.forEach((b, i) => b.classList.toggle('active', i === idx));
  }

  slider.addEventListener('input', (e) => updateSpectrum(e.target.value));
  bands.forEach((band) => {
    band.addEventListener('click', () => {
      slider.value = band.dataset.pos;
      updateSpectrum(band.dataset.pos);
    });
  });

  // S6: Session Spec Drawer & Booking Modal
  const xyModal = document.getElementById('xyModal');
  const modalClose = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalSpecBody = document.getElementById('modalSpecBody');
  const bookingForm = document.getElementById('bookingForm');
  const formMsg = document.getElementById('formMsg');

  function openModal(mode, pkgKey) {
    formMsg.className = 'ms-msg';
    formMsg.textContent = '';
    if (mode === 'pkg' && pkgKey && PKG_SPECS[pkgKey]) {
      const sp = PKG_SPECS[pkgKey];
      modalEyebrow.textContent = sp.eyebrow;
      modalTitle.textContent = lang === 'zh' ? sp.titleZh : sp.titleEn;
      modalSpecBody.style.display = 'block';
      modalSpecBody.innerHTML = `
        <div class="sbc-rows" style="margin-top:0;padding-top:12px;">
          ${sp.rows.map(([k, v]) => `<div class="sbc-cell"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
      `;
      const sel = document.getElementById('fPkg');
      if (sel) sel.value = pkgKey;
    } else {
      modalEyebrow.textContent = 'XIANYING · BOOKING DESK';
      modalTitle.textContent = lang === 'zh' ? '预约照相馆拍摄档期' : 'Schedule Your Studio Sitting';
      modalSpecBody.style.display = 'none';
    }
    xyModal.classList.add('open');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('booking');
    });
  });

  document.querySelectorAll('[data-open-pkg]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const row = btn.closest('.mod-row');
      document.querySelectorAll('.mod-row').forEach((r) => r.classList.remove('selected'));
      if (row) row.classList.add('selected');
      openModal('pkg', btn.dataset.openPkg);
    });
  });

  document.querySelectorAll('.mod-row').forEach((row) => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.mod-row').forEach((r) => r.classList.remove('selected'));
      row.classList.add('selected');
    });
  });

  modalClose.addEventListener('click', () => xyModal.classList.remove('open'));
  xyModal.addEventListener('click', (e) => {
    if (e.target === xyModal) xyModal.classList.remove('open');
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const date = document.getElementById('fDate').value.trim();
    if (!name || !date) {
      formMsg.className = 'ms-msg err';
      formMsg.textContent = lang === 'zh' ? '请填写称呼联系方式与期望拍摄日期。' : 'Please enter your contact details and preferred date.';
      return;
    }
    formMsg.className = 'ms-msg ok';
    formMsg.textContent =
      lang === 'zh'
        ? `已生成档期登记号 XY-${Math.floor(1000 + Math.random() * 8999)}（${name}）。暗房顾问将在 2 小时内确认您的拍摄时段与服装参考建议。`
        : `Booking inquiry logged #XY-${Math.floor(1000 + Math.random() * 8999)} for ${name}. Our studio producer will confirm your daylight slot within 2 hours.`;
    bookingForm.reset();
  });

  // Bilingual ZH / EN Switcher
  document.getElementById('langToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = STRINGS[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k]) el.innerHTML = dict[k];
    });
    selectTier(activeTier);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      xyModal.classList.remove('open');
    }
  });

  selectTier('01');
  updateSpectrum(0.34);
})();
