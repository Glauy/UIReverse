// CHUYIN PRESS 初印出版工坊 — Interactive Logic
(function () {
  const EDITION_DB = {
    reel: {
      code: 'PRESS REEL · HANGZHOU & SHANGHAI',
      titleZh: '杭州良渚与上海印房驻场对色实录 (2024–2026)',
      titleEn: 'Hangzhou & Shanghai On-Press Registration Reel (2024–2026)',
      img: '/src/assets/images/chuyin_press_hero_1797547373902.jpg',
      specA: '140g 纯棉纸 / 160g 超感纸',
      specB: '海德堡双色胶印 + MZ1070 四色孔版',
      specC: '平均 48h 出机样 · 误差 ±0.15mm',
      descZh:
        '记录初印编辑与印刷技师在夜间开机调试墨色密度的过程：从大豆油墨网点加压到纯棉纸纤维吸墨测试，每批限量图书均需经三轮实机签字校样方准正式开印。',
      descEn:
        'Behind-the-scenes on-press calibration comparing offset lithography and four-drum Risograph soy ink absorption across uncoated archival cotton stock.'
    },
    concrete: {
      code: 'ED.01 · ARCHITECTURAL MONOGRAPH',
      titleZh: '《混凝土与微光》— 当代空间营造黑白建筑摄影大册',
      titleEn: 'Concrete & Quiet Light — Brutalist Architecture Monograph',
      img: '/src/assets/images/chuyin_monograph_spread_1797547372531.jpg',
      specA: '140g 英国无涂布纯棉纸 · 银灰亚麻硬壳',
      specB: '黑银双专色平版胶印 · 广色域压光油',
      specC: '312 页大 16 开 · 限量 800 册编号',
      descZh:
        '收录十座江南及欧洲粗野主义水泥建筑的大画幅摄影文献。采用双黑叠加银墨印刷曲线，极大保留混凝土表面细微孔洞灰阶过渡；硬壳内埋丝带书签并配独立藏书编号票。',
      descEn:
        'Dual-pass carbon black plus metallic silver lithography preserving deep concrete shadow tonalities across 312 archival cotton spreads.'
    },
    spine: {
      code: 'ED.02 · EXPOSED SMYTH-SEWN EDITION',
      titleZh: '良渚瓷器双年展 · 钴蓝线裸脊图录',
      titleEn: 'Liangzhu Ceramic Biennial — Cobalt Exposed-Spine Catalog',
      img: '/src/assets/images/chuyin_exposed_spine_1797547371612.jpg',
      specA: '128g 竹棉混纺纸 · 18股钴蓝蜡线裸脊',
      specB: '四色精印 + 封面无墨击凸凹痕',
      specC: '196 页正度 16K · 首印 1,200 册',
      descZh:
        '专为展厅器物对照阅读设计，裸露 COBALT BLUE 麻线锁线确保翻开任何跨页均可 180 度自然垂平，避免装订中缝吞没瓷器口沿剖面线稿。',
      descEn:
        'Engineered to lay completely flat at 180 degrees via heavy waxed cobalt Smyth-sewn signatures, protecting panoramic ceramic cross-section plates.'
    },
    riso: {
      code: 'ED.03 · FOUR-DRUM RISOGRAPH JOURNAL',
      titleZh: '城市声景游走笔记 · 四色大豆油墨季刊',
      titleEn: 'Urban Acoustic Walks — 4-Color Risograph Quarterly',
      img: '/src/assets/images/folio_riso_prints_1796806404831.jpg',
      specA: '130g 蒙肯再生道林纸 · 双钉线骑马装',
      specB: '荧光粉 / 钴蓝 / 金黄 / 炭黑四鼓分色叠印',
      specC: '88 页 B5 轻便携 · 单季 300 册',
      descZh:
        '保留植物油墨颗粒感与轻微天然错位趣味的田野声景刊物。每期随刊附赠可撕下的 Risograph 手工折页地铁拾音地图一张。',
      descEn:
        'Printed in vibrant soy ink drums (Fluorescent Pink, Cobalt, Yellow, Black) with tactile halftone noise and tear-out foldout listening maps.'
    },
    desk: {
      code: 'ED.04 · LETTERPRESS & LINEN SLIPCASE',
      titleZh: '景德镇窑口志 · 凸版压印麻布函套典藏版',
      titleEn: 'Jingdezhen Kiln Chronicle — Letterpress & Slipcase',
      img: '/src/assets/images/folio_bindery_desk_1796806406036.jpg',
      specA: '320g 再生棉卡盒体 × 115g 米白桑皮插页',
      specB: '铅活字凸版深压凹 × 手工烫哑白箔',
      specC: '240 页函套版 · 限量 450 套',
      descZh:
        '邀请手工纸匠与活字排版师傅协作完成：外函采用原色粗麻布手工裱糊硬板，封面直下 1.2mm 凹痕质感再现瓷坯拍打肌理。',
      descEn:
        'Combines rough natural linen slipcase crafting with deep 1.2mm cylinder-letterpress blind debossing directly into 320gsm cotton board.'
    },
    reading: {
      code: 'ED.05 · LIGHTWEIGHT POCKET READER',
      titleZh: '山间茶室读本 · 轻量便携小开本文库版',
      titleEn: 'Mountain Teahouse Reader — Featherweight Pocket Edition',
      img: '/src/assets/images/qingzhou_paper_reading_1796928785880.jpg',
      specA: '90g 蒙肯轻型纸 · 32K 双折勒口',
      specB: '单黑油墨高精度网点调幅印刷',
      specC: '264 页仅重 210g · 印量 2,500 册',
      descZh:
        '专为单手长时阅读调校翻阅手感的袖珍学术随笔本，行距与左右切口余量严格遵循东亚文库本黄金阅读比例，久拿不累手腕。',
      descEn:
        'Featherweight 210g scholarly reader printed on warm cream uncoated Munken stock calibrated for relaxed single-hand reading comfort.'
    }
  };

  const ROSTER_INFO = {
    liangzhu: {
      zh: '连续三年承印跨年度瓷器与空间双年展图录：全系采用 140g 纯棉纸配钴蓝线裸脊工艺，总计交付馆藏典藏本 3,400+ 册。',
      en: 'Annual museum exhibition catalogs on 140gsm cotton with exposed cobalt Smyth sewing—3,400+ museum archive volumes delivered.'
    },
    yefeng: {
      zh: '携手七位青年胶片摄影师推出独立摄影书系：自研银灰＋暖黑双胶片模拟挂网曲线，四次入围东京艺术书展推荐清单。',
      en: 'Independent East Asian analog photobook imprint utilizing custom duotone separation curves; 4× Tokyo Art Book Fair featured.'
    },
    taoxichuan: {
      zh: '统筹年度手作匠人年鉴编排、驻场窑口田野拍摄与手工亚麻函套批产交付，实现 0 脱胶耐翻典藏标准。',
      en: 'Bespoke yearly craft compendium with linen slipcases, cotton foldouts, and full heirloom archival structural QC.'
    },
    mogan: {
      zh: '长期驻点支持 M50 与湖滨艺术书展快闪单元：3 天快速交付四色 Risograph 现场加印刊物、双面藏书票与策展导览折页。',
      en: '4-color Risograph live-press partner for Shanghai M50 book fairs, producing rapid exhibition zines & tactile gallery maps.'
    }
  };

  const I18N = {
    zh: {
      nav_home: '印社概览',
      nav_work: '印物案卷',
      nav_services: '装帧报价',
      nav_roster: '出版名录',
      nav_cta: '申请纸样打样',
      hero_reel: '驻厂套印实录 Press Reel',
      hero_loc: '杭州良渚 / 上海莫干山路',
      hero_run: '精工小批量起印',
      hero_kicker: 'FINE ART MONOGRAPHS · SMYTH BINDERY · RISOGRAPH',
      hero_title: '让建筑、摄影与器物故事，在裸脊棉纸与孔版墨色间久留。',
      hero_sub: '初印是一家同时写排版脚本与下印厂跟机对色的独立出版工坊——为美术馆展陈、设计事务所及生活品牌印制值得收藏的实体文献。',
      hero_btn_work: '翻阅已印案卷 ↓',
      hero_btn_quote: '索取装帧纸样',
      man_1: '好的书从不在屏幕上完结，',
      man_2: '而在纸纹咬合豆油墨、钴蓝线脊随掌心 180 度摊平',
      man_3: '被翻阅与标注的那一刻，真正成为可触摸的建筑。',
      cloud_kicker: 'PAPER STOCKS & THREADS',
      cloud_headline: '以纸张与油墨，<br/>建构可触摸的档案。',
      work_heading: '出版画册与特种印物档案',
      work_sub: '点击任意版面打开完整印制工艺单：涵盖克重纸基、锁线针数、油墨专色鼓与印量规模。',
      f_all: '全部 5 册',
      f_mono: '画册与文献',
      f_riso: '孔版与特装',
      ed_open: '阅览印制单 ↗',
      ed1_t: '《混凝土与微光》— 当代空间营造黑白建筑摄影大册',
      ed1_s: '黑银双色平版胶印 · 亚麻书布精装硬壳 · 限量 800 册编号',
      ed2_t: '良渚瓷器双年展 · 钴蓝线裸脊图录',
      ed2_s: '180° 平摊锁线工艺 × 封面凹陷烫压黑漆',
      ed3_t: '城市声景游走笔记 · 四色大豆油墨季刊',
      ed3_s: '荧光粉 + 钴蓝套印网点 · 300 册现场快闪派发',
      ed4_t: '景德镇窑口志 · 凸版压印麻布函套版',
      ed4_s: '320g 再生棉卡压凹 · 手工裱糊书匣装订',
      ed5_t: '山间茶室读本 · 轻量便携小开本文库版',
      ed5_s: '90g 蒙肯轻型纸 · 毛边勒口折页设计',
      mq_1: '裸脊钴蓝锁线',
      mq_2: '驻厂看机对色',
      cap_bar_l: 'BINDERY / PRINT SPECIFICATIONS',
      cap_bar_r: 'DESCRIPTIONS & RMB ESTIMATES',
      cap1_t: '01 · 编辑策划与图录网格梳理',
      cap2_t: '02 · 裸脊锁线与精装装帧工程',
      cap3_t: '03 · Risograph 多鼓套色与分色试印',
      cap4_t: '04 · 印厂驻场看机与函套典藏打包',
      cap_select: '带入报价单',
      roster_since: '始于',
      roster_kicker: 'SELECTED PUBLISHERS & MUSEUMS · CLICK TO INSPECT',
      roster_cert: '纸张样本免费寄送（限机构与创作者）',
      close_l1: '一起印一本，',
      close_l2: '留得住的书。',
      close_desc: '告知您的画册页数、理想开本与预计印量，我们将在 24 小时内寄出对应克重的纸张小样与装帧工艺报价。',
      close_btn: '填写印前打样清单 →',
      ft_labs: 'PRESSROOMS & VISITS',
      ft_hz: '杭州良渚 · 装帧纸库与 Risograph 印房',
      ft_sh: '上海莫干山路 M50 · 对色看样室',
      ft_contact: 'ARCHIVAL DESK',
      ft_cases: '印物档案 ED.01–05',
      ft_rates: '工艺收费标准',
      inq_title: '预约画册装帧与纸样寄送',
      inq_scope: '需求工艺',
      inq_name: '姓名与所属机构 / 工作室',
      inq_brief: '预计页数、开本大小及印数范围',
      inq_submit: '提交并寄送免费纸样包'
    },
    en: {
      nav_home: 'Overview',
      nav_work: 'Editions',
      nav_services: 'Bindery Rates',
      nav_roster: 'Publishers',
      nav_cta: 'Request Paper Kit',
      hero_reel: 'On-Press Registration Reel',
      hero_loc: 'Hangzhou / Shanghai M50',
      hero_run: 'Small-Run Archival Books',
      hero_kicker: 'FINE ART MONOGRAPHS · SMYTH BINDERY · RISOGRAPH',
      hero_title: 'Printing monographs, exposed-spine folios & Risograph volumes engineered to outlast fifty years.',
      hero_sub: 'CHUYIN is an independent print & bookmaking press uniting algorithmic grid typesetting with overnight press checks in Hangzhou and Shanghai.',
      hero_btn_work: 'Browse Printed Folios ↓',
      hero_btn_quote: 'Order Paper Swatches',
      man_1: 'A great book never finishes on a monitor — ',
      man_2: 'it begins when cotton tooth grips soy ink and cobalt Smyth threads open flat 180 degrees ',
      man_3: 'inside the reader’s hands, enduring like quiet architecture.',
      cloud_kicker: 'PAPER STOCKS & THREADS',
      cloud_headline: 'Tactile archives<br/>built in rag & ink.',
      work_heading: 'Archival Monographs & Special Editions',
      work_sub: 'Open any spread to examine exact paper GSM, thread stitch counts, drum inks, and press run scale.',
      f_all: 'All 5 Folios',
      f_mono: 'Monographs',
      f_riso: 'Riso & Slipcase',
      ed_open: 'Inspect Print Spec ↗',
      ed1_t: 'Concrete & Quiet Light — Brutalist Architecture Photography Monograph',
      ed1_s: 'Carbon + Silver Duotone Offset · Linen Hardcover · Ed. 800 Numbered',
      ed2_t: 'Liangzhu Ceramic Biennial — Cobalt Exposed-Spine Catalog',
      ed2_s: '180° Lay-Flat Smyth Binding · Debossed Matte Lacquer Cover',
      ed3_t: 'Urban Acoustic Walks — 4-Color Soy Ink Risograph Journal',
      ed3_s: 'Fluorescent Pink & Cobalt Drums · 300 Fair Pop-Up Copies',
      ed4_t: 'Jingdezhen Kiln Chronicle — Letterpress & Slipcase Edition',
      ed4_s: '320g Debossed Rag Board · Hand-Bound Natural Linen Box',
      ed5_t: 'Mountain Teahouse Reader — Featherweight Munken Pocket Edition',
      ed5_s: '90g Uncoated Cream Stock · Raw Fore-Edge French Flaps',
      mq_1: 'COBALT SMYTH SEWN',
      mq_2: 'ON-PRESS CALIBRATION',
      cap_bar_l: 'BINDERY / PRINT SPECIFICATIONS',
      cap_bar_r: 'DELIVERABLES & RMB RATES',
      cap1_t: '01 · Editorial Sequencing & Grid Systems',
      cap2_t: '02 · Exposed Smyth-Sewn & Slipcase Engineering',
      cap3_t: '03 · 4-Drum Risograph Separation & Proofing',
      cap4_t: '04 · Overnight Press Check & Archival Packing',
      cap_select: 'Select Scope',
      roster_since: 'SINCE',
      roster_kicker: 'SELECTED PUBLISHERS & MUSEUMS · CLICK TO INSPECT',
      roster_cert: 'Complimentary paper swatches shipped to studios & museums',
      close_l1: 'Let us print,',
      close_l2: 'one lasting book.',
      close_desc: 'Share page count, preferred trim size, and print run—we dispatch matched paper dummies & RMB estimates within 24 hours.',
      close_btn: 'Start Paper Sample Request →',
      ft_labs: 'PRESSROOMS & VISITS',
      ft_hz: 'Hangzhou Liangzhu · Paper Vault & Risograph Room',
      ft_sh: 'Shanghai M50 · Press-Proof Inspection Studio',
      ft_contact: 'ARCHIVAL DESK',
      ft_cases: 'Print Index ED.01–05',
      ft_rates: 'Production Rates',
      inq_title: 'Book Production & Swatch Kit Inquiry',
      inq_scope: 'Craft Discipline',
      inq_name: 'Your Name & Institution / Studio',
      inq_brief: 'Estimated pages, trim format & print run',
      inq_submit: 'Submit & Ship Swatch Kit'
    }
  };

  let currentLang = 'zh';
  const langToggle = document.getElementById('langToggle');
  const rosterButtons = document.querySelectorAll('.roster-item-btn');
  const rosterReadout = document.getElementById('rosterReadout');
  let activePub = 'liangzhu';

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'cloud_headline') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
    if (rosterReadout && ROSTER_INFO[activePub]) {
      rosterReadout.textContent = ROSTER_INFO[activePub][lang];
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Live Hangzhou/Shanghai CST Press Clock
  const pressClock = document.getElementById('pressClock');
  function updatePressClock() {
    if (!pressClock) return;
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    pressClock.textContent = `${formatted} CST`;
  }
  updatePressClock();
  setInterval(updatePressClock, 30000);

  // Scroll Registration Seal Rotation + Illuminated Manifesto Words
  const stampSeal = document.getElementById('stampSeal');
  const illumWords = document.querySelectorAll('.illum-word');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScrollEffects() {
    if (stampSeal && !prefersReduced) {
      const deg = Math.min(window.scrollY * 0.08, 120);
      stampSeal.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }
    const vh = window.innerHeight;
    illumWords.forEach((word, idx) => {
      const rect = word.getBoundingClientRect();
      if (rect.top < vh * (0.85 - idx * 0.06)) {
        word.classList.add('is-lit');
      }
    });
  }
  window.addEventListener('scroll', onScrollEffects, { passive: true });
  onScrollEffects();

  // Gentle Protected Safe-Zone Specimen Cloud Pointer Depth Parallax
  const cloudStage = document.getElementById('specimenCloud');
  const spCards = document.querySelectorAll('.sp-card');
  if (cloudStage && !prefersReduced) {
    cloudStage.addEventListener('pointermove', (e) => {
      const rect = cloudStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      spCards.forEach((card) => {
        const depth = Number(card.getAttribute('data-depth') || 1);
        card.style.transform = `translate3d(${(nx * 16 * depth).toFixed(1)}px, ${(ny * 12 * depth).toFixed(1)}px, 0)`;
      });
    });
    cloudStage.addEventListener('pointerleave', () => {
      spCards.forEach((c) => (c.style.transform = 'translate3d(0,0,0)'));
    });
  }

  // Edition Category Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const editionPlates = document.querySelectorAll('.edition-plate');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      editionPlates.forEach((plate) => {
        const cat = plate.getAttribute('data-cat');
        plate.classList.toggle('is-hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  // Edition Dossier Modal
  const edModal = document.getElementById('editionModal');
  const closeEdModal = document.getElementById('closeEditionModal');
  function openEditionSpec(key) {
    const data = EDITION_DB[key];
    if (!data || !edModal) return;
    document.getElementById('edModalCode').textContent = data.code;
    document.getElementById('edModalTitle').textContent = currentLang === 'zh' ? data.titleZh : data.titleEn;
    document.getElementById('edModalImg').src = data.img;
    document.getElementById('edModalSpecA').textContent = data.specA;
    document.getElementById('edModalSpecB').textContent = data.specB;
    document.getElementById('edModalSpecC').textContent = data.specC;
    document.getElementById('edModalDesc').textContent = currentLang === 'zh' ? data.descZh : data.descEn;
    edModal.classList.add('is-open');
  }

  document.getElementById('openPressReelBtn')?.addEventListener('click', () => openEditionSpec('reel'));
  editionPlates.forEach((plate) => {
    plate.addEventListener('click', () => openEditionSpec(plate.getAttribute('data-ed')));
  });
  closeEdModal?.addEventListener('click', () => edModal?.classList.remove('is-open'));
  edModal?.addEventListener('click', (e) => {
    if (e.target === edModal) edModal.classList.remove('is-open');
  });

  // Ivory Bindery Ledger Row Focus Highlighting
  const ledgerRows = document.querySelectorAll('.ledger-row');
  ledgerRows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      ledgerRows.forEach((r) => {
        r.classList.remove('is-focused');
        r.classList.add('is-dimmed');
      });
      row.classList.add('is-focused');
      row.classList.remove('is-dimmed');
    });
  });

  // Roster Selection
  rosterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activePub = btn.getAttribute('data-pub') || 'liangzhu';
      rosterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (rosterReadout && ROSTER_INFO[activePub]) {
        rosterReadout.textContent = ROSTER_INFO[activePub][currentLang];
      }
    });
  });

  // Inquiry Modal + Scope Pre-fill
  const inqModal = document.getElementById('inquiryModal');
  const inqScope = document.getElementById('inqScopeSelect');
  const inqForm = document.getElementById('inquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  function openInquiry(scopeValue) {
    if (scopeValue && inqScope) inqScope.value = scopeValue;
    if (formFeedback) formFeedback.classList.remove('is-visible');
    inqModal?.classList.add('is-open');
  }

  document.getElementById('headerInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.getElementById('heroInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.getElementById('footerInquiryBtn')?.addEventListener('click', () => openInquiry());
  document.querySelectorAll('[data-select-scope]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiry(btn.getAttribute('data-select-scope')));
  });

  document.getElementById('closeInquiryModal')?.addEventListener('click', () => inqModal?.classList.remove('is-open'));
  inqModal?.addEventListener('click', (e) => {
    if (e.target === inqModal) inqModal.classList.remove('is-open');
  });

  inqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqContactName')?.value.trim();
    const scope = inqScope?.value;
    if (formFeedback) {
      formFeedback.textContent =
        currentLang === 'zh'
          ? `已收到 ${name || '您'} 的「${scope}」打样需求。初印纸库管理员将于 24 小时内寄出对应克重实样书包并附上印前排期建议。`
          : `Swatch & quote request logged for ${name || 'your studio'} (${scope}). Matched cotton dummies ship within 24 hours.`;
      formFeedback.classList.add('is-visible');
    }
    inqForm.reset();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      edModal?.classList.remove('is-open');
      inqModal?.classList.remove('is-open');
    }
  });
})();
