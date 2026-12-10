/* QINGZHOU QZ-1 — Interactive Optical & Circadian Mechanics */

(function () {
  'use strict';

  var currentLang = 'zh';

  var I18N = {
    zh: {
      brandName: 'QINGZHOU 清昼',
      navHome: '首页',
      navOptics: '光学原理',
      navSpecs: '规格与问答',
      navCta: '预约样机',
      menuLabel: '目录',
      railWhy: '缘起',
      railPaper: '漫射天光',
      railNight: '暗夜琥珀',
      railOrder: '预约样机',
      heroH1: '建筑采光，\n被重新发明',
      heroSub: '认识 QZ-1 漫反射节律天窗。一套专为深度阅读与昼夜节律而设的零眩光自然采光终端。',
      heroStock: '✓ 苏州光学实验室现货 · 7 个工作日试装发运',
      heroCta: '预约工程样机',
      heroFilmCaption: '空间实景纪录 · 01:48',
      manifestoMuted: '我们拒绝接受这样的建筑空间：',
      manifestoLoud: '头顶照明令双目干涩、神经紧张，甚至在静止中',
      manifestoWord: '刺眼眩晕',
      manifestoFollow: '引入清昼 QZ-1——一种顺应人体视觉进化、全天零眩光且不破坏夜间节律的自然天窗系统。',
      badgeActive: '1 · 6500K 眩光警报',
      badgeClean: '0 · 漫射已开启',
      wipeTitle: '全球首套全光谱无眩光「纸面天光」采光幕墙',
      wipeLead: '向左或向右拖动遮罩滑条，直观看清普通 6500K 办公 LED 顶灯眩光与 QZ-1 微棱镜漫射天光在纸面阅读时的差别。',
      wipeTagLeft: '普通 6500K 平板灯 · 刺眼镜面反射',
      wipeTagRight: 'QZ-1 微棱镜天窗 · Ra 98.5 纸感漫射',
      wipeLabel: '滑拭对比比例',
      pillar1Idx: '01 · OPTICAL SPEED',
      pillar1Title: '瞬时无级跟随天色',
      pillar1Desc: '响应延迟低于 12ms，从阴雨补光到晴昼遮阳无缝平滑过渡，没有传统百叶机械咬合的生硬断层。',
      pillar2Idx: '02 · CALM FIELD',
      pillar2Title: '建筑墙体般的隐形秩序',
      pillar2Desc: '无外露炫目灯珠与格栅，仅在天棚留下一整片均匀微暖的漫反射光面，让你专注桌前的书与图稿。',
      pillar3Idx: '03 · EYE HEALTH',
      pillar3Title: '全天候护眼显色 Ra 98.5',
      pillar3Desc: '正午户外太阳光级显色指数，在建筑图纸与棉纸书籍表面几乎不产生高光点反射，久读不累。',
      nightTitle: '告别蓝光峰值，重拾篝火般的夜读',
      nightLead: '大多数室内照明即使开启“暖光模式”，依然在 450nm 波长泄出抑制褪黑素的蓝光。QZ-1 内置独立 2000K 纯琥珀硬件光源，夜间完全剥离蓝光。',
      kelvinHeading: '实时色温节律实验滑轨',
      kelvinSub: '拨动至 2000K，体验零蓝光纯琥珀壁炉光谱',
      metric1Title: '顺应生理褪黑素',
      metric1Desc: '夜间 2000K 波长曲线对齐日落后天然营火，不向大脑发送正午清醒误信号。',
      metric2Title: 'DC 恒流真零频闪',
      metric2Desc: '拒绝廉价 PWM 调光波形锯齿，任何亮度档位下手机慢动作拍摄均为零条纹。',
      metric3Title: '纯粹 2000K 琥珀层',
      metric3Desc: '独立硬件琥珀晶体光带覆盖微棱镜，既保空间轮廓通透，又保护深夜视网膜。',
      diveTitle: '深入探索清昼系统',
      diveSub: '点击下方任意技术档案卡，现场展开工程参数与结构细节。',
      marqueeEyebrow: 'ARCHITECTS & CURATORS · 真实空间采用者',
      charterTitle: '公义光学宪章：为什么不做靠高流明内卷的照明公司',
      charterP1: '现代室内办公楼与高密度住宅之所以普遍令人疲惫，并不是因为照明瓦数不够，而是商业评价标准长期只盯着“照度是否达标、成本是否最低”，却把刺眼蓝光峰值与高频频闪留给了使用者的神经系统。',
      charterP2: '清昼从成立第一天便把自身定位为长周期空间光学研究机构（Public Optical Lab）：每一块棱镜模块都会经历 4,000 小时的桌面纸感反射标定，确保白天还原天光通透、夜晚退守纯粹琥珀。',
      charterSig: '—— 顾知衡 / 清昼光学实验室首席架构师 · 苏州',
      glanceEyebrow: 'QZ-1 AT A GLANCE · 一览核心能力',
      glanceItems: ['全光谱漫射纸面天窗', '4000K-2000K 无极平滑切换', 'DC 恒流零频闪供电架构', 'Ra 98.5 博物级原真显色', '纯粹零蓝光夜间琥珀光幕'],
      preorderTitle: '将清昼 QZ-1 带入你的书房或建筑事务所',
      preorderSub: '首批次工程样板与桌面体验套组开放申领 · 附 30 天无忧实测期。',
      footerLabel: '订阅光学白皮书与下一批建站样板开放通知',
      footerPlaceholder: '输入常用邮箱（例如 studio@domain.cn）',
      footerSubmit: '登记接收',
      footerSaved: '已登记至苏州光学实验室季刊名录。',
      footerInvalid: '请输入有效邮箱地址后再提交。',
      modalOrderTitle: '预约 QZ-1 光学样机与勘测套装',
      modalOrderConfirm: '提交预约申领',
      modalOrderDone: '已收到你的预约档案，光学顾问将在 24 小时内通过邮件联系寄送实测样品箱。',
      modalFilmTitle: 'QZ-1 苏州庭院天光实测短片概要',
      modalFilmDesc: '本片记录了 QZ-1 微棱镜模组在梅雨阴天与正午烈日两种极端采光条件下的桌面临界亮度曲线：通过内部多层折射腔把点光源打散为类似宣纸顶棚的漫反射面光。',
    },
    en: {
      brandName: 'QINGZHOU OPTICS',
      navHome: 'Home',
      navOptics: 'Optics',
      navSpecs: 'Specs & FAQ',
      navCta: 'Order Kit',
      menuLabel: 'Menu',
      railWhy: 'Why?',
      railPaper: 'Sun Paper',
      railNight: 'Amber Night',
      railOrder: 'Order Kit',
      heroH1: 'Architectural light,\nde-invented',
      heroSub: 'Meet QZ-1. A glare-free prismatic skylight & circadian light diffuser built for deep reading and visual calm.',
      heroStock: '✓ In stock at Suzhou Optics Lab · Ships in 7 business days',
      heroCta: 'Order Demo Kit',
      heroFilmCaption: 'Field Film · 01:48',
      manifestoMuted: 'We refuse to accept a future where our buildings leave us ',
      manifestoLoud: 'squinting under harsh blue-white ceiling glare, fatigued and ',
      manifestoWord: 'overstimulated',
      manifestoFollow: 'Introducing QZ-1 — architectural optics tuned to sunlight physics, shadowless reading paper, and calm circadian rest.',
      badgeActive: '1 · 6500K Glare Alert',
      badgeClean: '0 · Diffused Calm',
      wipeTitle: 'The world’s first paper-soft prismatic skylight diffuser',
      wipeLead: 'Drag or scrub across the optical divider to compare conventional 6500K ceiling glare with QZ-1 Ra 98.5 glare-free daylight diffusion.',
      wipeTagLeft: 'Raw 6500K Ceiling LED · Specular Glare',
      wipeTagRight: 'QZ-1 Sun-Paper · Zero-Glare Ra 98.5',
      wipeLabel: 'Optical Wipe Position',
      pillar1Idx: '01 · OPTICAL SPEED',
      pillar1Title: 'Instant seamless tuning',
      pillar1Desc: '12ms solid-state prismatic response adapts smoothly from overcast drizzle to noon glare without mechanical louver rattle.',
      pillar2Idx: '02 · CALM FIELD',
      pillar2Title: 'Quiet architectural presence',
      pillar2Desc: 'No exposed bare diodes or harsh metal baffles—just a tranquil plaster-like luminous plane above your drawing desk.',
      pillar3Idx: '03 · EYE HEALTH',
      pillar3Title: 'Sunlight fidelity Ra 98.5',
      pillar3Desc: 'Natural cotton-paper diffusion eliminates glossy hotspots across ink drawings and heavy monographs all afternoon.',
      nightTitle: 'Goodbye, blue light spikes',
      nightLead: 'Even in “warm mode,” conventional ceiling fixtures leak melatonin-suppressing 450nm spikes. QZ-1 switches to a dedicated hardware 2000K pure amber layer at dusk.',
      kelvinHeading: 'Live Circadian Kelvin Simulator',
      kelvinSub: 'Dial down to 2000K for zero-blue campfire ambiance',
      metric1Title: 'Synced to melatonin',
      metric1Desc: '2000K evening emission mirrors natural hearth glow so your nervous system winds down effortlessly.',
      metric2Title: 'True DC flicker-free',
      metric2Desc: 'Zero high-frequency PWM ripple at every dimming step—crystal-calm even under slow-motion camera capture.',
      metric3Title: 'Dedicated amber array',
      metric3Desc: 'Separate warm amber emitters flood the prismatic chamber cleanly without sacrificing timber texture.',
      diveTitle: 'Dive deeper into QINGZHOU',
      diveSub: 'Select any engineering card below to inspect live specifications and structural drawings.',
      marqueeEyebrow: 'ARCHITECTS & CURATORS',
      charterTitle: 'Why we structured QINGZHOU as a Public Optical Lab',
      charterP1: 'Most modern offices and study rooms exhaust us not because lumens are scarce, but because industry specs optimize solely for cheap lux density while ignoring glare index and nocturnal circadian drift.',
      charterP2: 'Every QZ-1 canopy undergoes 4,000 hours of glare-ratio calibration over cotton rag paper before leaving our Suzhou facility—so daylight stays crisp and nights stay pure amber.',
      charterSig: '— Gu Zhiheng / Principal Optical Architect · Suzhou Lab',
      glanceEyebrow: 'QZ-1 AT A GLANCE',
      glanceItems: ['Paper-soft full-spectrum skylight', 'Seamless 5600K to 2000K shift', 'Zero-PWM constant DC drive', 'Ra 98.5 museum color accuracy', 'Blue-light-free pure amber mode'],
      preorderTitle: 'Bring QINGZHOU QZ-1 into your studio or home library',
      preorderSub: 'First studio sample batch open now · backed by our 30-day architectural field trial.',
      footerLabel: 'Receive optical whitepapers & architectural batch dispatches',
      footerPlaceholder: 'Enter studio email (e.g. studio@domain.com)',
      footerSubmit: 'Sign Up',
      footerSaved: 'Added to the Suzhou Optical Lab quarterly dispatch.',
      footerInvalid: 'Please enter a valid email address.',
      modalOrderTitle: 'Reserve QZ-1 Optical Demo Kit',
      modalOrderConfirm: 'Submit Reservation',
      modalOrderDone: 'Reservation received. Our optical engineer will email tracking for your sample case within 24 hours.',
      modalFilmTitle: 'QZ-1 Architectural Skylight Field Film Notes',
      modalFilmDesc: 'Captured in Suzhou under overcast monsoon and direct noon sun: QZ-1 disperses concentrated beams through dual micro-prismatic chambers into a uniform ceiling glow.',
    },
  };

  var PORTALS = {
    optics: {
      zh: {
        title: '双层微棱镜偏折腔体',
        desc: '上层捕捉高角度自然日光并过滤紫外余波，下层以 118° 纳米磨砂漫射膜消除直视亮斑，整体厚度仅 38mm。',
        specs: ['透光率：88.4% 全可见光谱', 'UGR 统一眩光值：< 11（图书馆极静标准）', '腔体材质：阳极氧化本色铝 + 低铁光学玻璃'],
      },
      en: {
        title: 'Dual Micro-Prismatic Optical Chamber',
        desc: 'Captures high-angle solar daylight cleanly and disperses beams through a 118° matte mineral diffuser inside a 38mm slim frame.',
        specs: ['Transmittance: 88.4% full visible spectrum', 'UGR Glare Rating: < 11 (Archival Reading Standard)', 'Frame: Brushed anodized aluminum + low-iron optics'],
      },
    },
    specs: {
      zh: {
        title: '全波段实测光学参数表',
        desc: '每一块出厂模块均附带积分球实测报告，确认 2000K 档位下 420–480nm 蓝光能量低于检出阈值。',
        specs: ['日间模式：4000K–5600K 连续可调 · Ra 98.5 / R9 96', '夜间纯琥珀：2000K 零蓝光独立灯珠 · 节律因子 < 0.08', '调光深度：0.1%–100% 纯直流无频闪恒流源'],
      },
      en: {
        title: 'Certified Spectral Telemetry',
        desc: 'Each module ships with an integrating-sphere spectral certificate verifying zero 420–480nm blue peak at 2000K.',
        specs: ['Day Mode: 4000K–5600K continuous · Ra 98.5 / R9 96', 'Night Amber: 2000K zero-blue array · Melanopic ratio < 0.08', 'Dimming: 0.1%–100% pure DC current (zero PWM)'],
      },
    },
    faq: {
      zh: {
        title: '施工安装与旧屋改造问答',
        desc: '无需拆除原屋顶结构，支持平顶吊顶嵌入或悬吊安装；单块 600×1200mm 仅重 6.8kg。',
        specs: ['供电接口：标准 AC 220V 转安全 48V 直流驱动', '控制协议：物理旋钮调光墙面开关 + DALI / Matter 接口', '质保与试用：样机箱支持 30 天现场实测退换'],
      },
      en: {
        title: 'Installation & Retrofit FAQ',
        desc: 'Mounts flush into drywall ceilings or suspends via fine aircraft cables; each 600×1200mm cassette weighs 6.8 kg.',
        specs: ['Power: Standard mains AC stepped to safe 48V DC', 'Control: Tactile rotary brass dimmer + DALI / Matter', 'Trial: 30-day architectural field-trial guarantee'],
      },
    },
    support: {
      zh: {
        title: '建筑师光环境支持服务',
        desc: '面向建筑设计院、高校图书馆与独立书房主理人提供免费 Dialux / IES 配光文件与照度模拟。',
        specs: ['交付资料：IES / LDT 光强分布曲线 + CAD 节点详图', '现场实测：苏州 / 上海 / 北京支持工程师携照度计上门', '批量周期：定制异形尺度 3–4 周交付'],
      },
      en: {
        title: 'Architect & Studio Engineering Support',
        desc: 'Complimentary IES photometric files, CAD section details, and on-site spectral metering for libraries and studios.',
        specs: ['Files: IES / LDT photometric datasets + CAD sections', 'On-site check: Engineer visits across major metro studios', 'Lead time: 3–4 weeks for bespoke architectural spans'],
      },
    },
  };

  function applyLang(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = String(dict[key]).replace(/\n/g, '<br>');
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';

    var gList = document.getElementById('glance-list');
    if (gList) {
      gList.innerHTML = dict.glanceItems
        .map(function (t) {
          return '<div class="qz-glance-item">' + t + '</div>';
        })
        .join('');
    }
    renderPortal(activePortal);
    updateBadgeText();
  }

  // 1. Glare "1" Interruption Badge in Manifesto
  var purified = false;
  var badgeBtn = document.getElementById('glare-badge');
  var manifestoSec = document.getElementById('why');
  function updateBadgeText() {
    if (!badgeBtn) return;
    var dict = I18N[currentLang];
    badgeBtn.textContent = purified ? dict.badgeClean : dict.badgeActive;
    badgeBtn.classList.toggle('is-clean', purified);
    if (manifestoSec) manifestoSec.classList.toggle('is-purified', purified);
  }
  if (badgeBtn) {
    badgeBtn.addEventListener('click', function () {
      purified = !purified;
      updateBadgeText();
    });
  }

  // 2. Optical Wipe Comparator (Mouse Drag + Range Input)
  var wipeStage = document.getElementById('wipe-stage');
  var wipeRange = document.getElementById('wipe-range');
  var wipeValText = document.getElementById('wipe-value-text');

  function setSwipe(pct) {
    var clamped = Math.max(4, Math.min(96, pct));
    document.documentElement.style.setProperty('--swipe-factor', clamped + '%');
    if (wipeRange) wipeRange.value = String(Math.round(clamped));
    if (wipeValText) wipeValText.textContent = Math.round(clamped) + '%';
  }

  if (wipeRange) {
    wipeRange.addEventListener('input', function (e) {
      setSwipe(Number(e.target.value));
    });
  }

  if (wipeStage) {
    var dragging = false;
    var updateFromPointer = function (clientX) {
      var rect = wipeStage.getBoundingClientRect();
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setSwipe(pct);
    };
    wipeStage.addEventListener('pointerdown', function (e) {
      dragging = true;
      wipeStage.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    wipeStage.addEventListener('pointermove', function (e) {
      if (dragging) updateFromPointer(e.clientX);
    });
    wipeStage.addEventListener('pointerup', function () {
      dragging = false;
    });
  }

  // 3. Circadian Kelvin Dimmer (5600K -> 2000K Pure Amber)
  var kelvinRange = document.getElementById('kelvin-range');
  var kelvinBadge = document.getElementById('kelvin-badge');
  var kelvinImg = document.getElementById('kelvin-img');
  var kelvinPresets = document.querySelectorAll('.qz-kelvin-preset');

  function setKelvin(k) {
    var val = Math.max(2000, Math.min(5600, Number(k)));
    var amberFactor = (5600 - val) / 3600; // 0 at 5600K, 1 at 2000K
    var bluePct = Math.max(0, Math.round((1 - amberFactor) * 42));
    document.documentElement.style.setProperty('--kelvin-amber', amberFactor.toFixed(2));
    if (kelvinRange) kelvinRange.value = String(val);
    if (kelvinBadge) {
      kelvinBadge.textContent =
        val + 'K · ' + (currentLang === 'zh' ? '蓝光占比 ' : 'Blue Energy ') + bluePct + '%';
    }
    if (kelvinImg) {
      var sepia = (amberFactor * 0.48).toFixed(2);
      var saturate = (1 + amberFactor * 0.45).toFixed(2);
      var brightness = (1.06 - amberFactor * 0.16).toFixed(2);
      kelvinImg.style.filter =
        'sepia(' + sepia + ') saturate(' + saturate + ') brightness(' + brightness + ')';
    }
    kelvinPresets.forEach(function (btn) {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-kelvin')) === val);
    });
  }

  if (kelvinRange) {
    kelvinRange.addEventListener('input', function (e) {
      setKelvin(e.target.value);
    });
  }
  kelvinPresets.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setKelvin(btn.getAttribute('data-kelvin'));
    });
  });

  // 4. Deep Dive Portals
  var activePortal = 'optics';
  var portalCards = document.querySelectorAll('.qz-portal-card');
  var portalDetail = document.getElementById('portal-detail');

  function renderPortal(key) {
    activePortal = key;
    portalCards.forEach(function (c) {
      c.classList.toggle('is-active', c.getAttribute('data-portal') === key);
    });
    var item = PORTALS[key] && PORTALS[key][currentLang];
    if (!item || !portalDetail) return;
    portalDetail.innerHTML =
      '<div><h4 style="margin:0 0 8px;font-family:var(--qz-font-serif);font-size:1.5rem;font-weight:400;color:var(--qz-amber-bright)">' +
      item.title +
      '</h4><p style="margin:0;color:var(--qz-moonlight-muted);line-height:1.7;font-size:0.95rem">' +
      item.desc +
      '</p></div>' +
      '<ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-family:var(--qz-font-mono);font-size:0.8rem;color:var(--qz-moonlight)">' +
      item.specs
        .map(function (s) {
          return '<li>' + s + '</li>';
        })
        .join('') +
      '</ul>';
  }

  portalCards.forEach(function (card) {
    card.addEventListener('click', function () {
      renderPortal(card.getAttribute('data-portal'));
    });
  });

  // 5. Chapter Rail Active Tracking & Polarity Contrast Swap
  var rail = document.getElementById('chapter-rail');
  var railLinks = rail ? rail.querySelectorAll('a') : [];
  var nightSection = document.getElementById('night');
  var sections = ['why', 'magic-paper', 'night', 'order']
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var secObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            railLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      {rootMargin: '-35% 0px -45% 0px'}
    );
    sections.forEach(function (s) {
      secObserver.observe(s);
    });

    if (nightSection && rail) {
      var darkCheck = new IntersectionObserver(
        function (entries) {
          var rect = nightSection.getBoundingClientRect();
          rail.classList.toggle('is-night-rail', rect.top < window.innerHeight * 0.5);
        },
        {threshold: [0, 0.1, 0.5]}
      );
      darkCheck.observe(nightSection);
    }
  }

  // 6. Language Toggle + Mobile Drawer + Modals (Order / Film)
  var langBtnEl = document.getElementById('lang-toggle');
  if (langBtnEl) {
    langBtnEl.addEventListener('click', function () {
      applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  var drawer = document.getElementById('mobile-drawer');
  var openMenuBtn = document.getElementById('mobile-menu-open');
  var closeMenuBtn = document.getElementById('mobile-menu-close');
  if (openMenuBtn && drawer) {
    openMenuBtn.addEventListener('click', function () {
      drawer.classList.add('is-open');
    });
  }
  if (closeMenuBtn && drawer) {
    closeMenuBtn.addEventListener('click', function () {
      drawer.classList.remove('is-open');
    });
  }
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.tagName === 'A') {
        drawer.classList.remove('is-open');
      }
    });
  }

  var orderModal = document.getElementById('order-modal');
  var filmModal = document.getElementById('film-modal');
  document.querySelectorAll('[data-open-order]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (orderModal) orderModal.classList.add('is-open');
    });
  });
  document.querySelectorAll('[data-open-film]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (filmModal) filmModal.classList.add('is-open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (orderModal) orderModal.classList.remove('is-open');
      if (filmModal) filmModal.classList.remove('is-open');
    });
  });

  // Kit Selection & Form Validation
  var kitOptions = document.querySelectorAll('.qz-kit-option');
  kitOptions.forEach(function (opt) {
    opt.addEventListener('click', function () {
      kitOptions.forEach(function (o) {
        o.classList.remove('is-selected');
      });
      opt.classList.add('is-selected');
    });
  });

  var orderForm = document.getElementById('order-form');
  var orderFeedback = document.getElementById('order-feedback');
  if (orderForm && orderFeedback) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      orderFeedback.textContent = I18N[currentLang].modalOrderDone;
    });
  }

  var newsForm = document.getElementById('newsletter-form');
  var newsInput = document.getElementById('newsletter-email');
  var newsStatus = document.getElementById('newsletter-status');
  if (newsForm && newsInput && newsStatus) {
    newsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = newsInput.value.trim();
      if (!val || val.indexOf('@') === -1) {
        newsStatus.textContent = I18N[currentLang].footerInvalid;
        newsStatus.style.color = 'var(--qz-glare-alert)';
        return;
      }
      newsStatus.textContent = I18N[currentLang].footerSaved;
      newsStatus.style.color = 'var(--qz-amber-bright)';
      newsInput.value = '';
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (orderModal) orderModal.classList.remove('is-open');
      if (filmModal) filmModal.classList.remove('is-open');
      if (drawer) drawer.classList.remove('is-open');
    }
  });

  // Initialize
  applyLang('zh');
  setKelvin(2000);
})();
