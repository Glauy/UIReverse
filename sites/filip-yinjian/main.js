/* ==========================================================================
   印鉴 YINJIAN · Archival Contact-Sheet Gallery Logic
   Pure vanilla JS — polarity toggle, proof/ledger views, hex copy,
   filmstrip inspector, framing calculator, scribble notes, folio drawer
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_POLARITY = 'yinjian:polarity';
  const STORAGE_FOLIO = 'yinjian:folio';

  const CATEGORIES = [
    { id: 'all', zh: '全部', en: 'All' },
    { id: 'ridge', zh: '雾霭山脊', en: 'Mist & Ridges' },
    { id: 'coast', zh: '海岸礁石', en: 'Coast & Dusk' },
    { id: 'forest', zh: '林间静物', en: 'Forest & Still' },
    { id: 'shelter', zh: '建筑光影', en: 'Refuge & Light' },
  ];

  const SIZES = [
    { id: 's', labelZh: '30×45 cm', labelEn: '30×45 cm', mult: 1.0 },
    { id: 'm', labelZh: '50×75 cm', labelEn: '50×75 cm', mult: 1.55 },
    { id: 'l', labelZh: '70×105 cm', labelEn: '70×105 cm', mult: 2.25 },
  ];

  const FRAMES = [
    { id: 'unframed', labelZh: '纯棉原纸', labelEn: 'Unframed', add: 0 },
    { id: 'walnut', labelZh: '胡桃木框', labelEn: 'Walnut Frame', add: 680 },
    { id: 'aluminum', labelZh: '拉丝铝框', labelEn: 'Aluminum', add: 520 },
  ];

  const SCRIBBLE_NOTES = {
    paper: {
      tagZh: '纸基 · Paper',
      tagEn: 'Paper Stock',
      zh: '选用德国哈内姆勒 Photo Rag 310gsm 100% 纯棉无酸蚀刻纸，零荧光增白剂，呈现柔和哑光雾面肌理。',
      en: 'Printed on Hahnemühle Photo Rag 310gsm acid-free 100% cotton paper with zero optical brighteners.',
    },
    ink: {
      tagZh: '墨水 · Ink',
      tagEn: 'Pigment Ink',
      zh: '爱普生十色超精微矿物颜料墨水，中性灰通道独立校准，室内正常光照保存寿命超过 120 年。',
      en: 'Ten-channel archival mineral pigment ink with dedicated neutral grays rated beyond 120 years indoors.',
    },
    polarity: {
      tagZh: '光线 · Wall Polarity',
      tagEn: 'Wall Polarity',
      zh: '浅色「档案纸」模拟日间白墙与自然采光；深色「暗房」模拟夜间低照度酒廊与深色木饰面效果。',
      en: 'Light paper simulates daylight lime walls; darkroom polarity previews low-light evening lounges.',
    },
    palette: {
      tagZh: '色值 · Palette',
      tagEn: 'Swatch Reference',
      zh: '每幅印样预先采样 4 个画面主色值，点击即可复制到剪贴板，方便软装、墙漆与提案板快速配比。',
      en: 'Four dominant tones extracted per plate—click any chip to copy hex directly into moodboards.',
    },
  };

  const I18N = {
    zh: {
      skip: '跳至印样总表',
      navSheet: '印样总表',
      navCraft: '印制规范',
      navEdition: '收藏保障',
      folio: '藏单',
      eyebrow: '2024–2026 雾霭、晨昏与高地影像档案 · 限量签名微喷',
      headline: '把安静的自然光线，印成可以挂在墙上的编号原作。',
      lead: '面向室内设计师与私人藏家的收藏级摄影印样总表。一键切换浅灰墙面与暗房光线，提取画面主色值，在线核验剩余版数与装裱方案。',
      factPlates: '幅在册印样',
      factPaper: '哈内姆勒纯棉纸 310gsm',
      factCap: '单幅限印 15 版',
      sortLabel: '排序',
      sortIndex: '档案编号',
      sortYear: '拍摄年份',
      sortRemain: '剩余版数',
      sortPrice: '起始售价',
      viewSheet: '印样',
      viewLedger: '账本',
      stmtLabel: '印制手记 · Edition Notes',
      std1Title: '亲笔编号与干印证书',
      std1Body: '每幅原作严格限量 15 版（含 2 幅艺术家留版），随箱附压花钢印纸本收藏证书与原版底片档案号。',
      std2Title: '空间级低反光装裱',
      std2Body: '提供原纸平铺、北美哑光黑胡桃木及拉丝阳极铝框三种方式，搭配博物馆级防紫外线亚克力面板。',
      std3Title: '双层气柱木箱直发',
      std3Body: '下单后 7 个工作日内于上海恒温装裱室印制质检并顺丰保价发出，支持开票与空间项目批量询价。',
      footerCopy: '收藏级风光摄影印样档案与限量艺术微喷发行',
      close: '关闭',
      paletteLabel: '画面主色值 · 点击复制 HEX',
      specLabel: '档案参数',
      sizeLabel: '输出尺寸',
      frameLabel: '装裱方式',
      addFolio: '加入藏单预留',
      hintSwitch: '切换',
      hintDark: '光线',
      hintClose: '返回',
      drawerTitle: '我的藏单与预留登记',
      paperLight: '档案纸',
      paperDark: '暗房',
      openLabel: '检视 →',
      emptyFilter: '当前筛选下没有匹配的印样。',
      resetFilter: '重置筛选',
      ledgerColTitle: '作品名称',
      ledgerColPlace: '拍摄地',
      ledgerColGear: '器材',
      ledgerColColor: '主色',
      ledgerColEd: '余量',
      ledgerColPrice: '起价',
      remainPrefix: '余 ',
      totalEdition: ' / 15 版',
      drawerEmpty: '藏单暂为空。点击任意印样检视细节并添加预留。',
      drawerSubtotal: '预估合计（含基础包装）',
      fieldName: '联系人 / 设计师姓名',
      fieldPhone: '电话或微信号',
      fieldSpace: '计划悬挂空间 / 备注（可选）',
      submitFolio: '提交限量版预留',
      copiedPrefix: '已复制色值 ',
      addedToast: '已加入藏单预留',
      removedToast: '已移除',
      errorEmpty: '请填写联系人与电话/微信号，方便装裱室核对版号。',
      receiptTitle: '预留申请已登记',
      receiptBody: '档案单号 ',
      receiptSuffix: '。上海恒温装裱室将于 1 个工作日内联系确认具体版号、开票信息与寄送时间。',
      continueBrowse: '继续浏览印样',
    },
    en: {
      skip: 'Jump to proof sheet',
      navSheet: 'Proof Sheet',
      navCraft: 'Print Notes',
      navEdition: 'Guarantee',
      folio: 'Folio',
      eyebrow: '2024–2026 Fog, Dawn & Highland Archive · Signed Pigment Editions',
      headline: 'Quiet natural light, printed as numbered works for calm rooms.',
      lead: 'A contact-sheet print archive for interior architects and collectors. Flip between daylight paper and darkroom polarity, copy dominant color swatches, and reserve numbered editions.',
      factPlates: 'cataloged plates',
      factPaper: 'Hahnemühle Photo Rag 310gsm',
      factCap: 'Edition of 15',
      sortLabel: 'Sort',
      sortIndex: 'Archive No.',
      sortYear: 'Year',
      sortRemain: 'Availability',
      sortPrice: 'Price',
      viewSheet: 'Sheet',
      viewLedger: 'Ledger',
      stmtLabel: 'Edition Notes',
      std1Title: 'Signed & Embossed COA',
      std1Body: 'Strictly limited to 15 prints per plate (plus 2 APs), shipped with an embossed certificate referencing the archival negative number.',
      std2Title: 'Gallery-Grade Framing',
      std2Body: 'Available unframed on deckle rag paper, matte American walnut, or brushed anodized aluminum behind UV-filtering acrylic.',
      std3Title: 'Crated Insured Dispatch',
      std3Body: 'Printed, inspected, and crated in Shanghai within 7 business days. Trade invoicing and project sets supported.',
      footerCopy: 'Fine-art landscape proof-sheet archive & limited pigment print editions',
      close: 'Close',
      paletteLabel: 'Dominant Palette · Click to Copy',
      specLabel: 'Archive Record',
      sizeLabel: 'Print Size',
      frameLabel: 'Framing',
      addFolio: 'Reserve in Folio',
      hintSwitch: 'Step',
      hintDark: 'Light',
      hintClose: 'Close',
      drawerTitle: 'Edition Folio & Reservation',
      paperLight: 'Paper',
      paperDark: 'Darkroom',
      openLabel: 'Inspect →',
      emptyFilter: 'No plates match the current filter.',
      resetFilter: 'Reset filter',
      ledgerColTitle: 'Title',
      ledgerColPlace: 'Location',
      ledgerColGear: 'Camera',
      ledgerColColor: 'Palette',
      ledgerColEd: 'Left',
      ledgerColPrice: 'From',
      remainPrefix: '',
      totalEdition: ' / 15 left',
      drawerEmpty: 'Your folio is empty. Inspect any plate to select size and framing.',
      drawerSubtotal: 'Estimated Subtotal',
      fieldName: 'Name / Studio',
      fieldPhone: 'Phone or WeChat',
      fieldSpace: 'Room / Project Note (Optional)',
      submitFolio: 'Submit Edition Hold',
      copiedPrefix: 'Copied ',
      addedToast: 'Added to folio',
      removedToast: 'Removed',
      errorEmpty: 'Please provide your name and phone/WeChat to lock the edition number.',
      receiptTitle: 'Reservation Logged',
      receiptBody: 'Reference ',
      receiptSuffix: '. Our Shanghai framing desk will confirm edition number and shipping window within 1 business day.',
      continueBrowse: 'Continue Browsing',
    },
  };

  const PLATES = [
    {
      num: '01',
      slug: 'mist-ridge',
      cat: 'ridge',
      ar: '3 / 4',
      img: '/src/assets/images/yinjian_mist_ridge_1798318504299.jpg',
      titleZh: '云海断脊',
      titleEn: 'Cloud Sea Ridge',
      placeZh: '意大利 · 多洛米蒂东峰',
      placeEn: 'Eastern Dolomites, IT',
      year: 2026,
      remaining: 4,
      basePrice: 1880,
      camera: 'Hasselblad X2D · 90mm',
      exposure: 'f/8 · 1/125s · ISO 64',
      swatches: ['#C8CCD2', '#8B8D92', '#5B5950', '#2E302F'],
      descZh: '破晓前十五分钟的低层冷雾把灰岩断崖切成三层空间，冷暖比例极克制，适合大面留白的微水泥客厅。',
      descEn: 'Fifteen minutes before dawn, low fog divides pale limestone cliffs into three calm tonal bands suited to plaster rooms.',
    },
    {
      num: '02',
      slug: 'coastal-dusk',
      cat: 'coast',
      ar: '4 / 3',
      img: '/src/assets/images/yinjian_coastal_dusk_1798318506608.jpg',
      titleZh: '潮退玄石',
      titleEn: 'Basalt at Slack Tide',
      placeZh: '英国 · 康沃尔北岸',
      placeEn: 'North Cornwall, UK',
      year: 2026,
      remaining: 6,
      basePrice: 1680,
      camera: 'Mamiya 7 II · 65mm',
      exposure: 'f/11 · 12s · Portra 160',
      swatches: ['#D2D5DB', '#8A98A4', '#2A343E', '#13181C'],
      descZh: '蓝调时刻十二秒慢门将退潮海水抚平为铅灰色丝绸，暗部礁石仍保有湿润岩石纹理。',
      descEn: 'A twelve-second twilight exposure softens the receding tide into pewter silk while keeping wet basalt crisp.',
    },
    {
      num: '03',
      slug: 'pine-fog',
      cat: 'forest',
      ar: '3 / 4',
      img: '/src/assets/images/yinjian_pine_fog_1798318506439.jpg',
      titleZh: '杉雾沉声',
      titleEn: 'Spruce Silence',
      placeZh: '瑞士 · 格劳宾登林带',
      placeEn: 'Graubünden, CH',
      year: 2025,
      remaining: 3,
      basePrice: 1960,
      camera: 'Leica SL2-S · 50mm',
      exposure: 'f/4 · 1/200s · ISO 200',
      swatches: ['#D8DDE0', '#879391', '#48544E', '#1D2421'],
      descZh: '垂直挺拔的冷杉树干在浓雾中逐层退晕，纵向韵律非常适合走廊端景或胡桃木书房。',
      descEn: 'Slender spruce trunks step backward through dense cloud, bringing serene vertical cadence to hallways and studies.',
    },
    {
      num: '04',
      slug: 'alpine-road',
      cat: 'ridge',
      ar: '16 / 9',
      img: '/src/assets/images/yinjian_alpine_road_1798318507447.jpg',
      titleZh: '暮秋山口道',
      titleEn: 'Pass into Fog',
      placeZh: '苏格兰 · 高地北线',
      placeEn: 'Scottish Highlands, UK',
      year: 2026,
      remaining: 8,
      basePrice: 1780,
      camera: 'Mamiya 7 II · 65mm',
      exposure: 'f/8 · 1/60s · Portra 400',
      swatches: ['#CBD3DC', '#8C6F4C', '#5C6167', '#262A2C'],
      descZh: '雨后泛青的柏油路面折入苔原与低云交界，宽幅构图适合沙发主墙或长会议桌背景。',
      descEn: 'Wet slate asphalt bends toward low cloud between muted ochre heather slopes in a poised wide-format frame.',
    },
    {
      num: '05',
      slug: 'stone-cabin',
      cat: 'shelter',
      ar: '4 / 3',
      img: '/src/assets/images/yinjian_stone_cabin_1798318509208.jpg',
      titleZh: '荒原石屋',
      titleEn: 'Stone Refuge',
      placeZh: '挪威 · 尤通黑门山麓',
      placeEn: 'Jotunheimen, NO',
      year: 2025,
      remaining: 2,
      basePrice: 2150,
      camera: 'Hasselblad 500C/M · 80mm',
      exposure: 'f/5.6 · 1/250s · Portra 400',
      swatches: ['#BFC3C8', '#8D8B7B', '#6A614A', '#222321'],
      descZh: '低垂铅云下仅有孤立的石木牧屋锚定整片苔原，留出大片安静负空间，耐看且极具建筑感。',
      descEn: 'A lone dry-stone hut anchors a wide expanse of highland meadow beneath calm silver overcast skies.',
    },
    {
      num: '06',
      slug: 'snow-hush',
      cat: 'ridge',
      ar: '3 / 4',
      img: '/src/assets/images/yinjian_snow_hush_1798318509427.jpg',
      titleZh: '白坡寂林',
      titleEn: 'Winter Hush',
      placeZh: '日本 · 北海道美瑛',
      placeEn: 'Biei, Hokkaido, JP',
      year: 2026,
      remaining: 5,
      basePrice: 1880,
      camera: 'Phase One IQ4 · 110mm',
      exposure: 'f/8 · 1/500s · ISO 50',
      swatches: ['#ECEFF2', '#D4D8DD', '#9CA1A6', '#464C4F'],
      descZh: '几乎全白的漫射雪雾画面中，仅留一道斜坡弧线与几株覆霜远松，在深色暗房墙面上尤为透亮。',
      descEn: 'Near-monochrome snowfall broken only by a diagonal crest and distant frosted pines—striking against dark walls.',
    },
    {
      num: '07',
      slug: 'basalt-sea',
      cat: 'coast',
      ar: '16 / 9',
      img: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
      titleZh: '黑沙折岸',
      titleEn: 'Basalt Shoreline',
      placeZh: '冰岛 · 维克南海岸',
      placeEn: 'Vík, South Coast, IS',
      year: 2024,
      remaining: 7,
      basePrice: 1620,
      camera: 'Mamiya 7 II · 80mm',
      exposure: 'f/11 · 4s · Portra 160',
      swatches: ['#B8C0C7', '#6C757D', '#373B40', '#181A1D'],
      descZh: '火山玄武岩与冷灰浪涌形成利落的明暗节奏，纯棉纸面可忠实还原近黑区域的细腻层次。',
      descEn: 'Volcanic basalt strata and muted Atlantic surf rendered with deep open shadows on cotton rag paper.',
    },
    {
      num: '08',
      slug: 'glacier-listen',
      cat: 'coast',
      ar: '16 / 9',
      img: '/src/assets/images/kura_glacier_hero_1796782424535.jpg',
      titleZh: '蓝冰采声',
      titleEn: 'Glacier Listening',
      placeZh: '挪威 · 斯瓦尔巴峡湾',
      placeEn: 'Svalbard Fjord, NO',
      year: 2025,
      remaining: 4,
      basePrice: 2080,
      camera: 'Leica M6 · 35mm',
      exposure: 'f/2.8 · 1/60s · Portra 800',
      swatches: ['#8FA9BA', '#4E6B80', '#23323E', '#0F161D'],
      descZh: '极暮微光下的冰川纪实瞬间，蓝灰冷调中点缀一抹古铜反射，为冷静空间带入叙事温度。',
      descEn: 'A quiet twilight field-recording study beside glacial blue ice punctuated by a warm brass parabola.',
    },
    {
      num: '09',
      slug: 'timber-eave',
      cat: 'shelter',
      ar: '4 / 3',
      img: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
      titleZh: '檐下木影',
      titleEn: 'Timber Sanctuary',
      placeZh: '日本 · 京都北山',
      placeEn: 'Kitayama, Kyoto, JP',
      year: 2025,
      remaining: 5,
      basePrice: 1750,
      camera: 'Hasselblad 500C/M · 80mm',
      exposure: 'f/4 · 1/125s · Portra 400',
      swatches: ['#C8BEB0', '#8C745B', '#544638', '#231E1A'],
      descZh: '自然老化桧木与静谧院光构成克制的几何框景，非常契合茶室、木作空间与日式侘寂卧室。',
      descEn: 'Weathered cypress joinery framing diffused courtyard light, tuned for tea rooms and natural timber homes.',
    },
    {
      num: '10',
      slug: 'skylight-plaster',
      cat: 'shelter',
      ar: '16 / 9',
      img: '/src/assets/images/qingzhou_hero_skylight_1796928785077.jpg',
      titleZh: '天光折墙',
      titleEn: 'Skylight Plaster',
      placeZh: '中国 · 浙江松阳',
      placeEn: 'Songyang, Zhejiang, CN',
      year: 2026,
      remaining: 9,
      basePrice: 1580,
      camera: 'Hasselblad X2D · 55mm',
      exposure: 'f/5.6 · 1/250s · ISO 64',
      swatches: ['#EAE6DE', '#CBC1B2', '#8B8174', '#4B443C'],
      descZh: '午后斜射天光在手工夯土与石灰墙面上勾勒出精准光带，属于耐看度极高的极简建筑静物。',
      descEn: 'Afternoon skylight traces clean geometry across hand-troweled lime plaster—quiet, timeless, architectural.',
    },
    {
      num: '11',
      slug: 'valley-mist',
      cat: 'forest',
      ar: '4 / 3',
      img: '/src/assets/images/xunwu_hero_mist_1797174472449.jpg',
      titleZh: '岚气过谷',
      titleEn: 'Valley Mist',
      placeZh: '中国 · 安徽黄山南麓',
      placeEn: 'South Huangshan, CN',
      year: 2025,
      remaining: 6,
      basePrice: 1680,
      camera: 'Mamiya 7 II · 80mm',
      exposure: 'f/8 · 1/125s · Portra 160',
      swatches: ['#D7DBDA', '#99A19E', '#575E5B', '#282E2B'],
      descZh: '东方水墨般的灰绿雾层在山谷间缓缓流动，放大至 70×105cm 后纸面仍保留极柔和的空气感。',
      descEn: 'Ink-wash layers of cool sage mist drifting across southern mountain valleys with airy medium-format grain.',
    },
    {
      num: '12',
      slug: 'alpine-field',
      cat: 'forest',
      ar: '4 / 3',
      img: '/src/assets/images/vestige_alpine_field_1796784103464.jpg',
      titleZh: '高地草坡',
      titleEn: 'Highland Field',
      placeZh: '奥地利 · 蒂罗尔牧场',
      placeEn: 'Tyrol, Austria',
      year: 2024,
      remaining: 11,
      basePrice: 1520,
      camera: 'Leica M6 · 50mm',
      exposure: 'f/5.6 · 1/500s · Portra 400',
      swatches: ['#CBD0C8', '#898F7C', '#565B4B', '#2D3129'],
      descZh: '风吹过微黄的高山牧草与灰绿松林，色相柔和低饱和，适合作为组合墙面的舒缓过渡幅。',
      descEn: 'Quiet dry meadow grasses and muted spruce slopes designed as a breathing anchor in multi-print walls.',
    },
  ];

  // Application State
  const state = {
    lang: 'zh',
    polarity: loadPolarity(),
    category: 'all',
    sort: 'index',
    view: 'sheet',
    density: 'gallery',
    inspectorIndex: -1,
    selectedSize: 'm',
    selectedFrame: 'unframed',
    folio: loadFolio(),
    orderRef: null,
  };

  let toastTimer = null;

  function loadPolarity() {
    try {
      const saved = localStorage.getItem(STORAGE_POLARITY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return 'light';
  }

  function loadFolio() {
    try {
      const raw = localStorage.getItem(STORAGE_FOLIO);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveFolio() {
    try {
      localStorage.setItem(STORAGE_FOLIO, JSON.stringify(state.folio));
    } catch (_) {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
  }

  function formatRmb(num) {
    return '¥' + Math.round(num).toLocaleString('zh-CN');
  }

  function calcPrice(plate, sizeId, frameId) {
    const size = SIZES.find((s) => s.id === sizeId) || SIZES[0];
    const frame = FRAMES.find((f) => f.id === frameId) || FRAMES[0];
    return Math.round((plate.basePrice * size.mult) / 10) * 10 + frame.add;
  }

  function getFilteredPlates() {
    const list =
      state.category === 'all'
        ? [...PLATES]
        : PLATES.filter((p) => p.cat === state.category);
    switch (state.sort) {
      case 'year':
        list.sort((a, b) => b.year - a.year || Number(a.num) - Number(b.num));
        break;
      case 'remaining':
        list.sort((a, b) => a.remaining - b.remaining);
        break;
      case 'price':
        list.sort((a, b) => a.basePrice - b.basePrice);
        break;
      default:
        list.sort((a, b) => Number(a.num) - Number(b.num));
    }
    return list;
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.setAttribute('data-show', 'true');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.setAttribute('data-show', 'false');
    }, 1800);
  }

  function copyHex(hex) {
    const done = () => showToast(t('copiedPrefix') + hex.toUpperCase());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).then(done).catch(() => fallbackCopy(hex, done));
    } else {
      fallbackCopy(hex, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(ta);
    cb();
  }

  function applyPolarity(next) {
    state.polarity = next;
    document.documentElement.setAttribute('data-polarity', next);
    try {
      localStorage.setItem(STORAGE_POLARITY, next);
    } catch (_) {}
    const isDark = next === 'dark';
    const btn = document.getElementById('btnPolarity');
    const lbl = document.getElementById('polarityLabel');
    const inspLbl = document.getElementById('inspPolarityLabel');
    if (btn) btn.setAttribute('aria-pressed', String(isDark));
    if (lbl) lbl.textContent = isDark ? t('paperDark') : t('paperLight');
    if (inspLbl) inspLbl.textContent = isDark ? t('paperLight') : t('paperDark');
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    const langBtn = document.getElementById('btnLang');
    if (langBtn) langBtn.textContent = state.lang === 'zh' ? 'EN' : '中文';
    const densityBtns = document.querySelectorAll('#densityGroup .seg-btn');
    if (densityBtns[0]) densityBtns[0].textContent = state.lang === 'zh' ? '4 列' : '4-Col';
    if (densityBtns[1]) densityBtns[1].textContent = state.lang === 'zh' ? '6 列' : '6-Col';
    const statTotal = document.getElementById('statTotal');
    if (statTotal) statTotal.textContent = String(PLATES.length);
    applyPolarity(state.polarity);
  }

  function renderNumero(num) {
    return `<span class="numero"><span class="numero-prefix">N</span><span class="numero-o">o</span>.${num}</span>`;
  }

  function renderFilterTabs() {
    const wrap = document.getElementById('filterTabs');
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map((c) => {
      const count =
        c.id === 'all' ? PLATES.length : PLATES.filter((p) => p.cat === c.id).length;
      const active = state.category === c.id;
      const label = state.lang === 'zh' ? c.zh : c.en;
      return `
        <button type="button" class="filter-tab" data-cat="${c.id}" aria-pressed="${active}">
          <span>${label}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');
    wrap.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-cat');
        renderFilterTabs();
        renderStage();
      });
    });
  }

  function renderStage() {
    const container = document.getElementById('proofContainer');
    const densityGroup = document.getElementById('densityGroup');
    if (densityGroup) {
      densityGroup.style.display = state.view === 'sheet' ? 'inline-flex' : 'none';
    }
    if (!container) return;

    const list = getFilteredPlates();
    if (list.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>${t('emptyFilter')}</p>
          <button type="button" class="text-action" id="btnResetFilter">${t('resetFilter')}</button>
        </div>
      `;
      const reset = document.getElementById('btnResetFilter');
      if (reset) {
        reset.addEventListener('click', () => {
          state.category = 'all';
          renderFilterTabs();
          renderStage();
        });
      }
      return;
    }

    if (state.view === 'ledger') {
      const head = `
        <div class="ledger-row is-head" aria-hidden="true">
          <span>No.</span>
          <span></span>
          <span>${t('ledgerColTitle')}</span>
          <span class="col-place">${t('ledgerColPlace')}</span>
          <span class="col-gear">${t('ledgerColGear')}</span>
          <span class="col-color">${t('ledgerColColor')}</span>
          <span class="col-edition" style="text-align:right">${t('ledgerColEd')}</span>
        </div>
      `;
      const rows = list
        .map((p) => {
          const title = state.lang === 'zh' ? p.titleZh : p.titleEn;
          const place = state.lang === 'zh' ? p.placeZh : p.placeEn;
          const dots = p.swatches
            .map((hex) => `<span style="background:${hex}" title="${hex}"></span>`)
            .join('');
          return `
            <div class="ledger-row" data-open-slug="${p.slug}" tabindex="0" role="button" aria-label="${title}">
              <span class="numero" style="font-size:11px;color:var(--ink-subtle)">${p.num}</span>
              <img class="ledger-thumb" src="${p.img}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" />
              <span class="ledger-title">${title}</span>
              <span class="ledger-place">${place}</span>
              <span class="ledger-gear">${p.camera}</span>
              <span class="ledger-swatches">${dots}</span>
              <span class="ledger-edition">${p.remaining}/15 · ${formatRmb(p.basePrice)}</span>
            </div>
          `;
        })
        .join('');
      container.innerHTML = `<div class="ledger">${head}${rows}</div>`;
      container.querySelectorAll('[data-open-slug]').forEach((row) => {
        const open = () => openInspectorBySlug(row.getAttribute('data-open-slug'));
        row.addEventListener('click', open);
        row.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
      return;
    }

    // Proof Sheet Grid
    const cards = list
      .map((p) => {
        const title = state.lang === 'zh' ? p.titleZh : p.titleEn;
        const place = state.lang === 'zh' ? p.placeZh : p.placeEn;
        const swatches = p.swatches
          .map(
            (hex) =>
              `<button type="button" class="mini-swatch" data-hex="${hex}" style="background:${hex}" aria-label="Copy ${hex}" title="${hex}"></button>`
          )
          .join('');
        const isLow = p.remaining <= 3;
        return `
          <figure class="proof-card">
            <div class="proof-frame" data-open-slug="${p.slug}" role="button" tabindex="0" aria-label="${title}">
              <img src="${p.img}" alt="${title}" loading="lazy" referrerpolicy="no-referrer" style="--ar:${p.ar}" />
              <div class="proof-overlay">
                <div class="mini-swatches">${swatches}</div>
                <span class="overlay-open-label">${t('openLabel')}</span>
              </div>
            </div>
            <figcaption>
              <div class="proof-meta">
                <div class="proof-title-row">
                  <span class="proof-num">${renderNumero(p.num)}</span>
                  <button type="button" class="proof-title" data-open-slug="${p.slug}">${title}</button>
                </div>
                <span class="proof-edition ${isLow ? 'is-low' : ''}">${t('remainPrefix')}${p.remaining}/15</span>
              </div>
              <div class="proof-sub">
                <span class="proof-place">${place}</span>
                <span class="proof-price">${formatRmb(p.basePrice)}</span>
              </div>
            </figcaption>
          </figure>
        `;
      })
      .join('');

    container.innerHTML = `<div class="proof-grid" data-density="${state.density}">${cards}</div>`;

    container.querySelectorAll('[data-hex]').forEach((sw) => {
      sw.addEventListener('click', (e) => {
        e.stopPropagation();
        copyHex(sw.getAttribute('data-hex'));
      });
    });

    container.querySelectorAll('[data-open-slug]').forEach((el) => {
      const open = () => openInspectorBySlug(el.getAttribute('data-open-slug'));
      el.addEventListener('click', open);
      if (el.classList.contains('proof-frame')) {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  // Inspector Lightbox
  function openInspectorBySlug(slug) {
    const idx = PLATES.findIndex((p) => p.slug === slug);
    if (idx === -1) return;
    state.inspectorIndex = idx;
    state.selectedSize = 'm';
    state.selectedFrame = 'unframed';
    renderInspector();
    const modal = document.getElementById('inspector');
    if (modal) {
      modal.setAttribute('data-open', 'true');
      modal.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeInspector() {
    const modal = document.getElementById('inspector');
    if (modal) {
      modal.setAttribute('data-open', 'false');
      modal.setAttribute('aria-hidden', 'true');
    }
    state.inspectorIndex = -1;
    document.body.style.overflow = '';
  }

  function stepInspector(delta) {
    if (state.inspectorIndex < 0) return;
    state.inspectorIndex = (state.inspectorIndex + delta + PLATES.length) % PLATES.length;
    renderInspector();
  }

  function renderInspector() {
    const p = PLATES[state.inspectorIndex];
    if (!p) return;
    const title = state.lang === 'zh' ? p.titleZh : p.titleEn;
    const place = state.lang === 'zh' ? p.placeZh : p.placeEn;
    const desc = state.lang === 'zh' ? p.descZh : p.descEn;

    document.getElementById('inspNum').innerHTML = renderNumero(p.num);
    document.getElementById('inspTopTitle').textContent = title;
    document.getElementById('inspSubMeta').textContent = `${place} · ${p.year}`;
    document.getElementById('inspTitle').textContent = title;
    document.getElementById('inspDesc').textContent = desc;

    const img = document.getElementById('inspImg');
    img.src = p.img;
    img.alt = title;

    const wrap = document.getElementById('inspFrameWrap');
    wrap.setAttribute('data-frame', state.selectedFrame);

    // Palette copy strip
    const palWrap = document.getElementById('inspPalette');
    palWrap.innerHTML = p.swatches
      .map(
        (hex) => `
        <button type="button" class="swatch-chip" data-copy-hex="${hex}" title="Copy ${hex}">
          <span class="swatch-block" style="background:${hex}"></span>
          <span class="swatch-hex">${hex.toUpperCase()}</span>
        </button>
      `
      )
      .join('');
    palWrap.querySelectorAll('[data-copy-hex]').forEach((btn) => {
      btn.addEventListener('click', () => copyHex(btn.getAttribute('data-copy-hex')));
    });

    // Metadata ledger
    const metaWrap = document.getElementById('inspMeta');
    metaWrap.innerHTML = `
      <div class="meta-row"><dt>${state.lang === 'zh' ? '拍摄器材' : 'Camera'}</dt><dd>${p.camera}</dd></div>
      <div class="meta-row"><dt>${state.lang === 'zh' ? '曝光参数' : 'Exposure'}</dt><dd>${p.exposure}</dd></div>
      <div class="meta-row"><dt>${state.lang === 'zh' ? '档案编号' : 'Negative'}</dt><dd>YJ-${p.year}-${p.num}</dd></div>
    `;

    // Size options
    const sizeWrap = document.getElementById('sizeOptions');
    sizeWrap.innerHTML = SIZES.map(
      (s) => `
      <button type="button" class="opt-btn" data-size="${s.id}" aria-pressed="${state.selectedSize === s.id}">
        ${state.lang === 'zh' ? s.labelZh : s.labelEn}
      </button>
    `
    ).join('');
    sizeWrap.querySelectorAll('[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSize = btn.getAttribute('data-size');
        renderInspector();
      });
    });

    // Frame options
    const frameWrap = document.getElementById('frameOptions');
    frameWrap.innerHTML = FRAMES.map(
      (f) => `
      <button type="button" class="opt-btn" data-frame="${f.id}" aria-pressed="${state.selectedFrame === f.id}">
        ${state.lang === 'zh' ? f.labelZh : f.labelEn}
      </button>
    `
    ).join('');
    frameWrap.querySelectorAll('[data-frame]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedFrame = btn.getAttribute('data-frame');
        renderInspector();
      });
    });

    const price = calcPrice(p, state.selectedSize, state.selectedFrame);
    document.getElementById('inspPrice').textContent = formatRmb(price);
    document.getElementById('inspEditionNote').textContent =
      `${t('remainPrefix')}${p.remaining}${t('totalEdition')}`;

    // Mini Filmstrip Ruler
    const strip = document.getElementById('filmstrip');
    strip.innerHTML = PLATES.map(
      (item, idx) => `
      <button type="button" class="film-thumb" data-jump="${idx}" data-active="${idx === state.inspectorIndex}" aria-label="${item.num} ${item.titleZh}">
        <img src="${item.img}" alt="" loading="lazy" referrerpolicy="no-referrer" />
      </button>
    `
    ).join('');
    strip.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.inspectorIndex = Number(btn.getAttribute('data-jump'));
        renderInspector();
      });
    });
    const activeThumb = strip.querySelector('[data-active="true"]');
    if (activeThumb && activeThumb.scrollIntoView) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  // Folio Drawer
  function updateFolioBadge() {
    const el = document.getElementById('folioCount');
    if (el) el.textContent = String(state.folio.length);
  }

  function openFolioDrawer() {
    state.orderRef = null;
    renderFolioDrawer();
    document.getElementById('drawerBackdrop').setAttribute('data-open', 'true');
    const drawer = document.getElementById('folioDrawer');
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeFolioDrawer() {
    document.getElementById('drawerBackdrop').setAttribute('data-open', 'false');
    const drawer = document.getElementById('folioDrawer');
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    if (state.inspectorIndex < 0) document.body.style.overflow = '';
  }

  function addCurrentToFolio() {
    const p = PLATES[state.inspectorIndex];
    if (!p) return;
    const size = SIZES.find((s) => s.id === state.selectedSize) || SIZES[0];
    const frame = FRAMES.find((f) => f.id === state.selectedFrame) || FRAMES[0];
    const price = calcPrice(p, size.id, frame.id);
    state.folio.push({
      id: `${p.slug}-${Date.now()}`,
      slug: p.slug,
      num: p.num,
      titleZh: p.titleZh,
      titleEn: p.titleEn,
      img: p.img,
      sizeZh: size.labelZh,
      sizeEn: size.labelEn,
      frameZh: frame.labelZh,
      frameEn: frame.labelEn,
      price,
    });
    saveFolio();
    updateFolioBadge();
    showToast(t('addedToast'));
    closeInspector();
    openFolioDrawer();
  }

  function renderFolioDrawer() {
    const body = document.getElementById('drawerBody');
    if (!body) return;

    if (state.orderRef) {
      body.innerHTML = `
        <div class="receipt-box">
          <h3>${t('receiptTitle')}</h3>
          <p>${t('receiptBody')}<strong class="numero">${state.orderRef}</strong>${t('receiptSuffix')}</p>
        </div>
        <button type="button" class="primary-cta" id="btnContinue">${t('continueBrowse')}</button>
      `;
      document.getElementById('btnContinue').addEventListener('click', closeFolioDrawer);
      return;
    }

    if (state.folio.length === 0) {
      body.innerHTML = `<p style="color:var(--ink-muted);font-size:var(--text-sm);margin:24px 0;">${t('drawerEmpty')}</p>`;
      return;
    }

    const total = state.folio.reduce((sum, item) => sum + item.price, 0);
    const listHtml = state.folio
      .map(
        (item, idx) => `
        <div class="folio-item">
          <img src="${item.img}" alt="" referrerpolicy="no-referrer" />
          <div style="min-width:0">
            <div class="folio-item-title">${item.num} · ${state.lang === 'zh' ? item.titleZh : item.titleEn}</div>
            <div class="folio-item-sub">${state.lang === 'zh' ? item.sizeZh : item.sizeEn} · ${state.lang === 'zh' ? item.frameZh : item.frameEn}</div>
          </div>
          <div class="folio-item-right">
            <span class="folio-item-price">${formatRmb(item.price)}</span>
            <button type="button" class="remove-btn" data-remove="${idx}">${state.lang === 'zh' ? '移除' : 'Remove'}</button>
          </div>
        </div>
      `
      )
      .join('');

    body.innerHTML = `
      <div class="folio-list">${listHtml}</div>
      <div class="price-row">
        <span class="price-note">${t('drawerSubtotal')}</span>
        <span class="price-amount">${formatRmb(total)}</span>
      </div>
      <form class="folio-form" id="folioForm" novalidate>
        <div class="field">
          <label for="fName">${t('fieldName')}</label>
          <input id="fName" name="name" type="text" required placeholder="${state.lang === 'zh' ? '如：林知行 / 拾光室内' : 'e.g. Lin Zhixing'}" />
        </div>
        <div class="field">
          <label for="fPhone">${t('fieldPhone')}</label>
          <input id="fPhone" name="phone" type="text" required placeholder="138-0000-0000 / WeChat" />
        </div>
        <div class="field">
          <label for="fNote">${t('fieldSpace')}</label>
          <textarea id="fNote" name="note" rows="2" placeholder="${state.lang === 'zh' ? '客厅墙面宽 3.2m，需含增值税专票' : 'Room lighting / invoice notes'}"></textarea>
        </div>
        <p class="form-msg" id="formMsg" role="alert"></p>
        <button type="submit" class="primary-cta">${t('submitFolio')}</button>
      </form>
    `;

    body.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-remove'));
        state.folio.splice(idx, 1);
        saveFolio();
        updateFolioBadge();
        renderFolioDrawer();
        showToast(t('removedToast'));
      });
    });

    const form = document.getElementById('folioForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const msg = document.getElementById('formMsg');
      if (!name || !phone) {
        msg.textContent = t('errorEmpty');
        return;
      }
      msg.textContent = '';
      const rand = String(Math.floor(1000 + Math.random() * 9000));
      state.orderRef = `YJ-26${rand}`;
      state.folio = [];
      saveFolio();
      updateFolioBadge();
      renderFolioDrawer();
    });
  }

  // Interactive Scribble Annotations
  function initScribbleNotes() {
    const terms = document.querySelectorAll('.scribble-term');
    const tagEl = document.getElementById('scribbleTag');
    const textEl = document.getElementById('scribbleText');
    if (!terms.length || !tagEl || !textEl) return;

    const activate = (term) => {
      const key = term.getAttribute('data-note');
      const note = SCRIBBLE_NOTES[key];
      if (!note) return;
      terms.forEach((b) => b.setAttribute('aria-expanded', String(b === term)));
      tagEl.textContent = state.lang === 'zh' ? note.tagZh : note.tagEn;
      textEl.textContent = state.lang === 'zh' ? note.zh : note.en;
    };

    terms.forEach((term) => {
      term.addEventListener('mouseenter', () => activate(term));
      term.addEventListener('focus', () => activate(term));
      term.addEventListener('click', () => activate(term));
    });
  }

  // Event Wiring
  function bindEvents() {
    document.getElementById('btnHome').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('btnPolarity').addEventListener('click', () => {
      applyPolarity(state.polarity === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('inspPolarity').addEventListener('click', () => {
      applyPolarity(state.polarity === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('btnLang').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      applyI18n();
      renderFilterTabs();
      renderStage();
      if (state.inspectorIndex >= 0) renderInspector();
      if (document.getElementById('folioDrawer').getAttribute('data-open') === 'true') {
        renderFolioDrawer();
      }
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderStage();
    });

    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.getAttribute('data-view');
        document.querySelectorAll('[data-view]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
        renderStage();
      });
    });

    document.querySelectorAll('[data-density]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.density = btn.getAttribute('data-density');
        document.querySelectorAll('[data-density]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
        renderStage();
      });
    });

    document.getElementById('inspClose').addEventListener('click', closeInspector);
    document.getElementById('btnPrev').addEventListener('click', () => stepInspector(-1));
    document.getElementById('btnNext').addEventListener('click', () => stepInspector(1));
    document.getElementById('btnAddFolio').addEventListener('click', addCurrentToFolio);

    document.getElementById('btnOpenFolio').addEventListener('click', openFolioDrawer);
    document.getElementById('btnCloseFolio').addEventListener('click', closeFolioDrawer);
    document.getElementById('drawerBackdrop').addEventListener('click', closeFolioDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'd' || e.key === 'D') {
        if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
        applyPolarity(state.polarity === 'dark' ? 'light' : 'dark');
        return;
      }
      if (e.key === 'Escape') {
        if (document.getElementById('folioDrawer').getAttribute('data-open') === 'true') {
          closeFolioDrawer();
        } else if (state.inspectorIndex >= 0) {
          closeInspector();
        }
        return;
      }
      if (state.inspectorIndex >= 0) {
        if (e.key === 'ArrowLeft') stepInspector(-1);
        if (e.key === 'ArrowRight') stepInspector(1);
      }
    });
  }

  // Boot
  applyI18n();
  updateFolioBadge();
  renderFilterTabs();
  renderStage();
  initScribbleNotes();
  bindEvents();
})();
