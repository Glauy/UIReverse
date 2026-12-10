/* ==========================================================================
   MERIDIAN FIELD (Travelio Divergence) — Interactive Controller
   Implements:
   - Fullscreen Menu Overlay + Scroll-aware Header
   - Hero Live Keyword Search & Quick Discipline Chips
   - Drag-enabled Horizontal Pastel Category Slider
   - 5-Medallion Region Station Switcher + Arrow Carousel
   - Signature 1-0-0-0 Vertical Rolling Digit Odometer Stepper
   - Mega Metric Counter Animation & Multi-Track Ticker
   - Slide-over Syllabus & Seat Fee Estimator / Custom Proposal / Journal Reader
   - Complete Bilingual Dictionary (zh-CN / en)
   ========================================================================== */

(() => {
  const I18N = {
    zh: {
      'brand.name': 'MERIDIAN 经纬',
      'nav.menu': '目录导航',
      'nav.cta': '定制考察路线',
      'menu.kicker': 'MERIDIAN FIELD ARCHIVE · 2014–2026',
      'menu.close': '关闭目录',
      'menu.l1': '田野学科谱系',
      'menu.l2': '年度精选路线',
      'menu.l3': '驻留坐标驿站',
      'menu.l4': '联合策展流程',
      'menu.l5': '田野志与随笔',
      'menu.foot1': '京都 · 景德镇 · 维克 · 马拉喀什 四地直属驻留联络站',
      'hero.badge': '始于 2014 · 面向设计实践者的深度田野研究机构',
      'hero.t1': '潜入造物',
      'hero.t2': '表象之外',
      'hero.sub': '直达非遗木构工坊、松柴古窑烧制现场与极境地质剖面，为建筑师、材质研究员与独立工作室定制 6–10 人学术级驻留行程。',
      'hero.searchPh': '检索考察主题、城市或材料工艺（如：京都木构、龙窑、玄武岩）...',
      'hero.searchBtn': '检索档期',
      'filter.all': '全部路线',
      'cat.eyebrow': '五大研究门类 · Field Disciplines',
      'cat.h1': '发现真正契合',
      'cat.h2': '创作母题的路线',
      'cat.timber.name': '木构营建',
      'cat.timber.count': '6 期年度班 · 木工坊实操',
      'cat.timber.desc': '京都吉野桧选材、社寺无钉榫卯测绘与茶室斗拱尺度推演。',
      'cat.kiln.name': '窑火器物',
      'cat.kiln.count': '4 期驻留 · 72 小时守窑',
      'cat.kiln.desc': '景德镇山坡松柴龙窑、天然草木灰釉片烧成热力学实录。',
      'cat.geology.name': '地貌石材',
      'cat.geology.count': '5 期极境测绘 · 地质锤采',
      'cat.geology.desc': '冰岛六角玄武岩节理、火山凝灰岩海岸清水混凝土构造。',
      'cat.earth.name': '夯土绿洲',
      'cat.earth.count': '4 期生态营造 · 气候测站',
      'cat.earth.desc': '阿特拉斯山南麓生土垒筑热惰性测算与被动式拔风中庭。',
      'cat.archive.name': '全科田野库',
      'cat.archive.count': '38+ 合作独立工作室档案',
      'cat.archive.desc': '浏览全部开放申请的跨学科田野研学项目与工作室包团方案。',
      'cat.viewAll': '浏览全部学科档期',
      'promise.eyebrow': '机构方法论 · Our Promise',
      'promise.s1': '我们不只策划一次旅行，而是交付一套陪伴',
      'promise.s2': '终身创作的物证档案',
      'promise.c1.t': '一线匠人与建筑师带队',
      'promise.c1.d': '拒绝观光导游，全程由在地木构栋梁、驻场窑主与结构教授同席示范讲解。',
      'promise.c2.t': '工坊与档案馆内场权限',
      'promise.c2.d': '进入不对公众开放的物料样库、窑炉测温室与私家老宅测绘图档柜。',
      'promise.c3.t': '小班制课题按需裁定',
      'promise.c3.d': '每期严格限定 6 至 10 人，亦支持建筑事务所或高校实验室独立包团定制。',
      'promise.c4.t': '随行物证标本箱寄送',
      'promise.c4.d': '每次田野考察结束均可携带合规标注的木样、矿土釉片或地质切片返回工作室。',
      'tours.eyebrow': '精选田野档案 · Featured Expeditions',
      'tours.h1': '为建造者与研究者',
      'tours.h2': '打磨的实地课程',
      'tours.sub': '每条路线均包含前期文献书单、手绘测绘工具包、工坊材料耗材及双语同行学伴协作。',
      'tours.cta': '重置查看全部',
      'tours.clear': '清除筛选',
      'interlude.t1': '准备好开启属于团队的',
      'interlude.t2': '下一次实地采样了吗？',
      'interlude.cta': '提交研学需求函',
      'regions.eyebrow': '地理坐标驿站 · Explore Coordinates',
      'regions.h1': '本季正在驻留中的',
      'regions.h2': '五大核心产区',
      'steps.eyebrow': '协同作业法 · How a Study Forms',
      'steps.h1': '从课题拟定到',
      'steps.h2': '标本归档四步',
      'stats.eyebrow': '同行学者与建成项目 · Alumni Network',
      'stats.sub': '位独立建筑师、材质设计师、策展人与研究生随行完成田野测绘',
      'stats.c1.t': '常驻合作手工工坊',
      'stats.c1.d': '覆盖日、中、冰岛、摩洛哥与意大利白云岩区。',
      'stats.c2.t': '连续田野档案积累',
      'stats.c2.d': '始自 2014 年，已整理超过 1,900 份物理构造卡片。',
      'stats.c3.t': '工作室二次返程率',
      'stats.c3.d': '大多数设计事务所将春季或秋季驻留列为年度研发常规。',
      'testi.eyebrow': '归来者的样本反馈 · Field Notes',
      'testi.h1': '带着真实图纸与釉片',
      'testi.h2': '回到工作室',
      'testi.ratingSub': '基于 640+ 位实名学者回访',
      'closing.t1': '整座物理工艺世界',
      'closing.t2': '正在工坊深处等你出发',
      'closing.cta': '开始规划本季田野考察',
      'journal.eyebrow': '田野通信刊 · Field Journal',
      'journal.h1': '来自现场测绘与',
      'journal.h2': '窑口夜班的笔记',
      'journal.cta': '阅读本期特稿',
      'footer.subKicker': '月度田野档期通讯 · Field Letter',
      'footer.subTitle': '每月直邮新开班次与材料测绘简报',
      'footer.subNote': '超过 12,000 名建筑与手工实践者已订阅 · 无广告随时退订',
      'footer.emailPh': '输入工作室或个人邮箱...',
      'footer.subBtn': '立即订阅',
      'footer.about': '始自 2014 年，专注于将东方大木作、陶瓷热工、极境岩石与夯土建造转化为当代设计师可触及的实地研究课堂。',
      'footer.col1': '站内板块',
      'footer.col2': '核心产区',
      'footer.col3': '联络驿站',
      'footer.addr': '上海市徐汇区延庆路田野资料室 / 京都中京区',
      'footer.copy': '© 2026 MERIDIAN FIELD ARCHIVE · 仅作跨界体验重构研究示例',
      'footer.report': '查看逆向设计分析报告 →',
      'reg.r0.short': '京都 · 丹波木构',
      'reg.r1.short': '景德镇 · 柴窑区',
      'reg.r2.short': '冰岛南岸 · 维克',
      'reg.r3.short': '阿特拉斯 · 夯土谷'
    },
    en: {
      'brand.name': 'MERIDIAN FIELD',
      'nav.menu': 'Menu',
      'nav.cta': 'Plan a Study',
      'menu.kicker': 'MERIDIAN FIELD ARCHIVE · 2014–2026',
      'menu.close': 'Close Menu',
      'menu.l1': 'Field Disciplines',
      'menu.l2': 'Featured Expeditions',
      'menu.l3': 'Active Coordinates',
      'menu.l4': 'Co-Design Process',
      'menu.l5': 'Field Journal',
      'menu.foot1': 'Field Stations: Kyoto · Jingdezhen · Vík · High Atlas · Dolomites',
      'hero.badge': 'Crafted Field Expeditions Since 2014',
      'hero.t1': 'Study',
      'hero.t2': 'Beyond Surface',
      'hero.sub': 'Direct bench access to historic timber joinery masters, wood-fired dragon kilns, and basalt coastal architecture in 6–10 fellow cohorts.',
      'hero.searchPh': 'Search craft, city, or material (e.g. Kyoto timber, kiln, basalt)...',
      'hero.searchBtn': 'Search Cohorts',
      'filter.all': 'All Expeditions',
      'cat.eyebrow': 'Five Disciplines · Curated Access',
      'cat.h1': 'Discover Studies',
      'cat.h2': 'That Fit Your Practice',
      'cat.timber.name': 'Timber Joinery',
      'cat.timber.count': '6 Annual Cohorts · Bench Practice',
      'cat.timber.desc': 'Yoshino cypress selection, mortise-and-tenon temple surveying, and tea-house framing.',
      'cat.kiln.name': 'Wood-Fired Kilns',
      'cat.kiln.count': '4 Residencies · 72h Night Firing',
      'cat.kiln.desc': 'Hillside dragon kiln thermodynamics and natural ash-glaze firing logs in Jingdezhen.',
      'cat.geology.name': 'Basalt & Geology',
      'cat.geology.count': '5 Field Surveys · Core Sampling',
      'cat.geology.desc': 'Columnar basalt fractures, volcanic aggregate concrete, and Nordic wind bracing.',
      'cat.earth.name': 'Rammed Earth',
      'cat.earth.count': '4 Vernacular Labs · Thermal Logs',
      'cat.earth.desc': 'High Atlas compacted earth thermal lag testing and passive courtyard ventilation.',
      'cat.archive.name': 'Full Discipline Index',
      'cat.archive.count': '38+ Partner Guild Workshops',
      'cat.archive.desc': 'Explore every open field residency and custom studio research charter.',
      'cat.viewAll': 'Browse All Disciplines',
      'promise.eyebrow': 'Our Promise to Fellows',
      'promise.s1': 'We don’t just book trips, we craft ',
      'promise.s2': 'Material Archives for a Lifetime',
      'promise.c1.t': 'Master Guild Hosts',
      'promise.c1.d': 'Zero tour buses. Every session is co-taught by temple carpenters, kiln masters, and structural engineers.',
      'promise.c2.t': 'Back-Room Archive Access',
      'promise.c2.d': 'Step inside closed glaze libraries, private timber drawing vaults, and quarry sample rooms.',
      'promise.c3.t': 'Calibrated 6–10 Cohorts',
      'promise.c3.d': 'Tightly capped studio sizes with optional private charters for architectural practices and university labs.',
      'promise.c4.t': 'Take-Home Specimen Case',
      'promise.c4.d': 'Leave each cohort with cataloged joinery offcuts, kiln test tiles, or documented stone mineral samples.',
      'tours.eyebrow': 'Featured Expeditions',
      'tours.h1': 'Studies Crafted',
      'tours.h2': 'For Makers & Architects',
      'tours.sub': 'Each cohort includes a pre-departure reading dossier, drafting kit, workshop consumables, and bilingual field facilitation.',
      'tours.cta': 'Show All Studies',
      'tours.clear': 'Clear Filter',
      'interlude.t1': 'Ready to Step Into',
      'interlude.t2': 'Your Next Material Field?',
      'interlude.cta': 'Draft a Study Brief',
      'regions.eyebrow': 'Explore the World · Active Stations',
      'regions.h1': 'Top Field Regions',
      'regions.h2': 'In Session This Season',
      'steps.eyebrow': 'How a Study Forms',
      'steps.h1': 'Four Steps From Brief',
      'steps.h2': 'To Studio Index',
      'stats.eyebrow': 'Alumni Fellow Network',
      'stats.sub': 'architects, material researchers, ceramicists, and fellows who completed field documentation with us',
      'stats.c1.t': 'Active Guild Workshops',
      'stats.c1.d': 'Operating across Japan, China, Iceland, Morocco, and Northern Italy.',
      'stats.c2.t': 'Years of Archival Practice',
      'stats.c2.d': 'Documenting living craft & vernacular geology since 2014.',
      'stats.c3.t': 'Repeat Studio Return Rate',
      'stats.c3.d': 'Most partner practices book seasonal cohorts as annual R&D retreats.',
      'testi.eyebrow': 'What Our Fellows Say',
      'testi.h1': 'Returning With',
      'testi.h2': 'Drawings & Fired Proof',
      'testi.ratingSub': 'Based on 640+ verified practitioner reviews',
      'closing.t1': 'The Whole Living',
      'closing.t2': 'Craft World is Waiting',
      'closing.cta': 'Start Planning Your Cohort',
      'journal.eyebrow': 'Field Journal · From the Bench',
      'journal.h1': 'Notes From Measuring',
      'journal.h2': '& Night Firings',
      'journal.cta': 'Read Featured Essay',
      'footer.subKicker': 'Monthly Field Letter',
      'footer.subTitle': 'New Cohort Dates & Material Monographs',
      'footer.subNote': 'Join 12,000+ architects & makers · Unsubscribe anytime',
      'footer.emailPh': 'Enter studio or personal email...',
      'footer.subBtn': 'Subscribe Now',
      'footer.about': 'Curating living architectural joinery, dragon kiln thermodynamics, and geo-ecology field studies since 2014.',
      'footer.col1': 'Explore',
      'footer.col2': 'Stations',
      'footer.col3': 'Field Desks',
      'footer.addr': 'Yanqing Rd Archive, Shanghai & Nakagyo, Kyoto',
      'footer.copy': '© 2026 MERIDIAN FIELD ARCHIVE · Divergent Study',
      'footer.report': 'Read Reverse-Engineering Report →',
      'reg.r0.short': 'Kyoto · Tamba Timber',
      'reg.r1.short': 'Jingdezhen · Kiln',
      'reg.r2.short': 'Iceland · Basalt Vík',
      'reg.r3.short': 'High Atlas · Earth'
    }
  };

  const EXPEDITIONS = [
    {
      id: 'kyoto-hinoki',
      cat: 'timber',
      regionIdx: 0,
      image: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
      feeUSD: 3480,
      feeCNY: 24800,
      durationZh: '7 天 / 限 8 位学者',
      durationEn: '7 Days / Max 8 Fellows',
      tagZh: '木构营建 · 京都',
      tagEn: 'Timber · Kyoto',
      titleZh: '京都桧木与无钉榫卯社寺测绘营',
      titleEn: 'Kyoto Hinoki Joinery & Temple Framing Survey',
      descZh: '随宫大工栋梁实地拆解斗拱与追挂大栓接榫，完成 1:10 榫头实木手板与百年茶室平面测绘。',
      descEn: 'Work beside miyadaiku masters dissecting kake-tsugi joints, Yoshino cypress selection, and 1:10 tea-house framing models.',
      syllabusZh: [
        'Day 01–02 · 吉野林区百年桧木采伐纹理与含水率分选',
        'Day 03–04 · 墨壶放样实操与追挂大栓手凿加工课',
        'Day 05–06 · 大德寺非公开塔头木窗棂尺度精确测绘',
        'Day 07 · 实木榫卯样本封箱与京都建筑档案库复盘'
      ],
      syllabusEn: [
        'Day 01–02 · Yoshino cypress grain grading & kiln moisture logs',
        'Day 03–04 · Sumitsubo ink-line layout & chiseling compound joints',
        'Day 05–06 · Private survey inside Daitoku-ji sub-temple joinery',
        'Day 07 · Timber specimen boxing & Kyoto archival critique'
      ]
    },
    {
      id: 'jingdezhen-kiln',
      cat: 'kiln',
      regionIdx: 1,
      image: '/src/assets/images/meridian_jingdezhen_kiln_1796816354481.jpg',
      feeUSD: 2890,
      feeCNY: 19600,
      durationZh: '6 天 / 限 10 位学者',
      durationEn: '6 Days / Max 10 Fellows',
      tagZh: '窑火器物 · 景德镇',
      tagEn: 'Kiln Lab · Jingdezhen',
      titleZh: '景德镇山坡松柴龙窑与草木灰釉驻留',
      titleEn: 'Jingdezhen Dragon Kiln & Ash-Glaze Thermodynamics',
      descZh: '入驻三宝蓬山谷与葫芦窑老窑口，亲自配制稻壳灰与青白泥，轮班守候 72 小时窑火气氛与开窑实录。',
      descEn: 'Mix pine-ash glazes and local kaolin clay before taking night stoking shifts across a 72-hour wood-fired kiln cycle.',
      syllabusZh: [
        'Day 01–02 · 高岭矿区淘洗胎土特性与 12 组灰釉梯度试片调配',
        'Day 03–04 · 满窑装坯热流道布局与马尾松柴火投料节奏',
        'Day 05 · 通宵测温曲线绘制、还原气氛变色点判断',
        'Day 06 · 凉窑开膛、自然落灰釉面归档与建筑陶瓷墙砖评测'
      ],
      syllabusEn: [
        'Day 01–02 · Kaolin washing & 12-tile ash-glaze matrix testing',
        'Day 03–04 · Stacking chamber aerodynamics & pine-stoking rhythm',
        'Day 05 · Overnight pyrometer curve & reduction atmosphere shift',
        'Day 06 · Kiln unbricking & architectural ceramic tile evaluation'
      ]
    },
    {
      id: 'iceland-basalt',
      cat: 'geology',
      regionIdx: 2,
      image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
      feeUSD: 4120,
      feeCNY: 29400,
      durationZh: '8 天 / 限 6 位学者',
      durationEn: '8 Days / Max 6 Fellows',
      tagZh: '地貌石材 · 冰岛',
      tagEn: 'Geology · Iceland',
      titleZh: '冰岛南岸六角玄武岩与耐候混凝土构造研学',
      titleEn: 'Iceland Columnar Basalt & Volcanic Concrete Shelter',
      descZh: '穿行维克黑沙断崖与地热谷，测绘当地建筑如何借火山碎屑骨料与重风压锚固立面抵御北大西洋强风。',
      descEn: 'Survey basalt cliff tectonics, pozzolan volcanic aggregate mixing, and high-wind coastal concrete pavilions.',
      syllabusZh: [
        'Day 01–02 · 雷克雅未克建筑事务所实地座谈：冰岛地热构造法',
        'Day 03–05 · 维克玄武岩柱状节理三维激光/手绘断面采样',
        'Day 06–07 · 火山灰轻骨料混凝土抗冻融配合比试验',
        'Day 08 · 海岸悬崖观测亭草图汇报与岩石标本编号封装'
      ],
      syllabusEn: [
        'Day 01–02 · Reykjavik practice visit on geothermal envelope detailing',
        'Day 03–05 · Columnar basalt fracture mapping along Vík cliffs',
        'Day 06–07 · Volcanic scoria aggregate freeze-thaw lab mixing',
        'Day 08 · Coastal observatory critique & mineral archive sealing'
      ]
    },
    {
      id: 'atlas-rammed-earth',
      cat: 'earth',
      regionIdx: 3,
      image: '/src/assets/images/meridian_atlas_kasbah_1796816356580.jpg',
      feeUSD: 3260,
      feeCNY: 22900,
      durationZh: '7 天 / 限 8 位学者',
      durationEn: '7 Days / Max 8 Fellows',
      tagZh: '夯土绿洲 · 摩洛哥',
      tagEn: 'Rammed Earth · Atlas',
      titleZh: '阿特拉斯南麓夯土堡垒与被动微气候营建',
      titleEn: 'High Atlas Rammed Earth Kasbah & Passive Microclimate',
      descZh: '在玫瑰谷与古老黏土堡垒群测量 600mm 土墙昼夜温差延迟，联合泥瓦匠实操模板分层夯实技术。',
      descEn: 'Measure 10-hour thermal lag across 600mm mudbrick walls and compact stratified rammed earth lifts with local masons.',
      syllabusZh: [
        'Day 01–02 · 坎儿井暗渠灌溉系统与绿洲聚落空间热力学测绘',
        'Day 03–04 · 黏土砂砾配比筛分与传统木夹板夯筑实操',
        'Day 05–06 · 枣椰木梁柱耐拉节点与光影天井穿堂风监测',
        'Day 07 · 夯土样块抗压检定与中东生态构造笔记汇编'
      ],
      syllabusEn: [
        'Day 01–02 · Khettara oasis aqueducts & thermal mass mapping',
        'Day 03–04 · Clay-aggregate sieving & timber formwork compaction',
        'Day 05–06 · Date-palm lintel detailing & stack-vent monitoring',
        'Day 07 · Specimen compression review & passive dossier binding'
      ]
    },
    {
      id: 'tamba-cedar',
      cat: 'timber',
      regionIdx: 0,
      image: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
      feeUSD: 3180,
      feeCNY: 22400,
      durationZh: '6 天 / 限 8 位学者',
      durationEn: '6 Days / Max 8 Fellows',
      tagZh: '木构营建 · 丹波',
      tagEn: 'Timber · Tamba',
      titleZh: '丹波古民居茅草顶与炭化杉木立面修缮课',
      titleEn: 'Tamba Thatched Minka & Yakisugi Charred Facade Lab',
      descZh: '直击传统烧杉板炭化火候控制与茅草捆扎排水倾角，重构低维护气候适应型木材表皮做法。',
      descEn: 'Master traditional yakisugi surface charring kinetics and high-pitch reed-thatch eaves detailing.',
      syllabusZh: [
        'Day 01–02 · 美山町古民居大梁烟熏防水剖面实测',
        'Day 03–04 · 三角炭化炉烧杉板火候与碳层毫米级剖切',
        'Day 05–06 · 茅草屋檐排水坡度模型与立面样板评审'
      ],
      syllabusEn: [
        'Day 01–02 · Miyama minka smoke-cured attic truss inspection',
        'Day 03–04 · Triangular kiln yakisugi charring & char-depth profiling',
        'Day 05–06 · Thatch eaves runoff rig & facade sample critique'
      ]
    },
    {
      id: 'dolomites-stone',
      cat: 'geology',
      regionIdx: 4,
      image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
      feeUSD: 3790,
      feeCNY: 26800,
      durationZh: '7 天 / 限 8 位学者',
      durationEn: '7 Days / Max 8 Fellows',
      tagZh: '地貌石材 · 阿尔卑斯',
      tagEn: 'Alpine Stone · Dolomites',
      titleZh: '南蒂罗尔白云石采石场与落叶松山地构造',
      titleEn: 'South Tyrol Dolomite Quarries & Larch Alpine Craft',
      descZh: '探访阿尔卑斯线锯采石坑口与当代高山木石复合构造，解读冷温带石材劈裂质感与声学细部。',
      descEn: 'Explore precision wire-cut dolomite quarries and contemporary alpine larch-and-stone envelope details.',
      syllabusZh: [
        'Day 01–02 · 喀斯特白云岩矿脉线锯切割现场考察',
        'Day 03–05 · 山地木石交接泛水节点与落叶松耐候处理',
        'Day 06–07 · 高海拔避难所构造剖析与材料样本册装帧'
      ],
      syllabusEn: [
        'Day 01–02 · Alpine dolomite quarry wire-sawing observation',
        'Day 03–05 · Flashing details between stone plinths & alpine larch',
        'Day 06–07 · High-altitude refuge joinery & material portfolio prep'
      ]
    }
  ];

  const REGIONS = [
    {
      code: 'JP',
      bg: '#ffdfcd',
      coordZh: '35.01° N · 135.76° E · 东亚木构区',
      coordEn: '35.01° N · 135.76° E · EAST ASIA',
      shortZh: '京都 · 丹波',
      shortEn: 'Kyoto, Japan',
      titleZh: '京都与吉野山 · 大木作与古宅档案站',
      titleEn: 'Kyoto & Yoshino · Cypress Joinery Station',
      descZh: '四季分明的木作研学核心基地：春季测绘社寺斗拱与樱木细作，秋冬深入吉野杉林区直击百年材木风干库。',
      descEn: 'Open temple framing workshops and Yoshino cedar drying yards accessible exclusively through our guild fellowship.',
      windowZh: '最佳季候：3–5月 / 10–11月',
      windowEn: 'Best Window: Mar–May / Oct–Nov',
      cohortsZh: '本季剩 4 个名额',
      cohortsEn: '4 Seats Remaining',
      image: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
      cat: 'timber'
    },
    {
      code: 'CN',
      bg: '#fedbe5',
      coordZh: '29.29° N · 117.20° E · 赣东北窑区',
      coordEn: '29.29° N · 117.20° E · JIANGXI',
      shortZh: '景德镇窑区',
      shortEn: 'Jingdezhen, China',
      titleZh: '景德镇三宝蓬 · 松柴古窑热力学工作站',
      titleEn: 'Jingdezhen · Wood-Fired Dragon Kiln Hub',
      descZh: '连接十余座仍在烧炼的传统柴窑与当代建筑陶瓷实验室，可直接入炉烧制大尺度立面釉面样砖。',
      descEn: 'Partnered with active wood-fired chambers and architectural ceramic labs for large-format facade tile testing.',
      windowZh: '最佳季候：4–6月 / 9–11月',
      windowEn: 'Best Window: Apr–Jun / Sep–Nov',
      cohortsZh: '本季剩 3 个名额',
      cohortsEn: '3 Seats Remaining',
      image: '/src/assets/images/meridian_jingdezhen_kiln_1796816354481.jpg',
      cat: 'kiln'
    },
    {
      code: 'IS',
      bg: '#d2e6f6',
      coordZh: '63.41° N · 19.00° W · 北大西洋极境',
      coordEn: '63.41° N · 19.00° W · NORTH ATLANTIC',
      shortZh: '冰岛维克岸',
      shortEn: 'Vík, Iceland',
      titleZh: '冰岛南岸 · 六角玄武岩与地热筑造驿站',
      titleEn: 'South Iceland · Basalt & Geothermal Shelter',
      descZh: '直面大西洋风暴的极简构造课堂：聚焦火山碎屑混凝土、岩浆冷却断面与极端低维护表面耐候材料。',
      descEn: 'Inspect volcanic pozzolan mixes, columnar basalt strata, and wind-calibrated Nordic coastal pavilions.',
      windowZh: '最佳季候：5–9月 / 极昼窗口',
      windowEn: 'Best Window: May–Sep Solstice',
      cohortsZh: '本季剩 2 个名额',
      cohortsEn: '2 Seats Remaining',
      image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
      cat: 'geology'
    },
    {
      code: 'MA',
      bg: '#fff6c7',
      coordZh: '31.38° N · 6.13° W · 高阿特拉斯山',
      coordEn: '31.38° N · 6.13° W · HIGH ATLAS',
      shortZh: '阿特拉斯谷',
      shortEn: 'High Atlas, Morocco',
      titleZh: '达代斯河谷 · 夯土热惰性与沙漠绿洲站',
      titleEn: 'Dades Valley · Rammed Earth & Passive Cooling',
      descZh: '研究零机械制冷环境下，如何借 600 毫米生土夯筑墙体与坎儿井冷源实现 12℃ 室内外温差平衡。',
      descEn: 'Examine zero-HVAC passive residences stabilized by 600mm compacted earth walls and subterranean spring channels.',
      windowZh: '最佳季候：3–4月 / 10–11月',
      windowEn: 'Best Window: Mar–Apr / Oct–Nov',
      cohortsZh: '本季开放 2 个席位',
      cohortsEn: '2 Seats Open',
      image: '/src/assets/images/meridian_atlas_kasbah_1796816356580.jpg',
      cat: 'earth'
    },
    {
      code: 'IT',
      bg: '#e4f2e7',
      coordZh: '46.54° N · 11.86° E · 南蒂罗尔山脉',
      coordEn: '46.54° N · 11.86° E · DOLOMITES',
      shortZh: '阿尔卑斯石区',
      shortEn: 'Dolomites, Italy',
      titleZh: '南蒂罗尔 · 白云岩线锯采区与落叶松工坊',
      titleEn: 'South Tyrol · Quarry Masonry & Larch Workshop',
      descZh: '穿梭阿尔卑斯木匠世家与山地石材加工厂，学习寒温带建筑冷热桥断开节点与精密干挂石材系统。',
      descEn: 'Deep dive into alpine larch precision milling, quarry wire-cutting, and cold-bridge thermal isolation details.',
      windowZh: '最佳季候：6–9月',
      windowEn: 'Best Window: Jun–Sep',
      cohortsZh: '开放团队预约',
      cohortsEn: 'Open for Teams',
      image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
      cat: 'geology'
    }
  ];

  const STEPS = [
    {
      digits: ['0', '1', '0', '0'],
      tagZh: '第 01 步 · 需求访谈',
      tagEn: 'STEP 01 · RESEARCH BRIEF',
      titleZh: '明确研究母题与材料清单',
      titleEn: 'Define Your Material Thesis & Questions',
      descZh: '不填冰冷订单，而是用 25 分钟研究对谈厘清你们团队正在攻克的构造节点、气候课题或釉料色域。',
      descEn: 'No generic booking forms. A 25-minute studio call clarifies the structural joints, glazes, or climates your team is researching.'
    },
    {
      digits: ['0', '2', '5', '0'],
      tagZh: '第 02 步 · 导师配对',
      tagEn: 'STEP 02 · MASTER PAIRING',
      titleZh: '锁定工坊内场与夜间档期',
      titleEn: 'Lock In Master Guild Access & Kiln Firing',
      descZh: '根据目标工艺季节性（如春伐木期、秋烧柴窑），提前 60 天向合作工坊预定工位与测绘通道。',
      descEn: 'We align travel dates with kiln firing schedules and timber mill windows 60 days ahead, locking private workbench hours.'
    },
    {
      digits: ['0', '7', '5', '0'],
      tagZh: '第 03 步 · 行前箱包',
      tagEn: 'STEP 03 · ARCHIVAL KIT PREP',
      titleZh: '寄出文献读本与测绘仪器袋',
      titleEn: 'Receive Reading Dossier & Field Measuring Kit',
      descZh: '出发前 14 天收到中英对照工艺术语手册、游标卡尺、红外测温枪与标本封样编号贴纸。',
      descEn: 'Two weeks prior, each fellow receives a bilingual terminology fieldbook, calipers, IR thermometer, and specimen sample bags.'
    },
    {
      digits: ['1', '0', '0', '0'],
      tagZh: '第 04 步 · 物理入库',
      tagEn: 'STEP 04 · STUDIO ARCHIVING',
      titleZh: '带着实物样板与图纸回程落地',
      titleEn: 'Return With Indexed Material Boards & Drawings',
      descZh: '行后一周内完成实物样本清关直邮，所有测绘图纸与烧成温控表均汇入你们团队可复用的物理材料墙。',
      descEn: 'Specimens ship straight to your studio shelf alongside calibrated kiln logs and 1:10 surveyed drawings ready for project specs.'
    }
  ];

  const TESTIMONIALS = [
    {
      initials: '林屿',
      nameZh: '林屿 · 建筑事务所合伙人 · 上海',
      nameEn: 'Lin Yu · Architecture Partner · Shanghai',
      quoteZh: '我们在京都与宫大工一起手凿追挂大栓的四天，直接推翻了后来杭州茶室方案的钢件节点，省下 30% 隐蔽工程误差。',
      quoteEn: 'Four days chiseling kake-tsugi joints beside Kyoto temple carpenters transformed the structural detailing of our Hangzhou tea pavilion.'
    },
    {
      initials: 'EW',
      nameZh: 'Elena Weber · 陶瓷建筑立面设计师 · 柏林',
      nameEn: 'Elena Weber · Facade Ceramicist · Berlin',
      quoteZh: '凌晨三点守在景德镇松柴龙窑投柴口记录草木灰落灰曲线，这是任何高校实验室烧电窑都给不了的物理直觉。',
      quoteEn: 'Watching pine ash glaze melt across brick frames at 3 AM in Jingdezhen gave us physical intuition no electric lab furnace could match.'
    },
    {
      initials: '陈默',
      nameZh: '陈默 · 室内与陈列总监 · 深圳',
      nameEn: 'Chen Mo · Spatial Director · Shenzhen',
      quoteZh: '随行寄回来的阿特拉斯夯土试块与冰岛火山灰混凝土样板，现在就摆在公司挑样台最显眼的位置，客户一摸就懂质感。',
      quoteEn: 'Our Atlas rammed earth cores and Icelandic scoria blocks still sit at the center of our material library—clients immediately trust the texture.'
    },
    {
      initials: 'HT',
      nameZh: 'Hiroshi Tanaka · 材料工程师 · 东京',
      nameEn: 'Hiroshi Tanaka · Materials Engineer · Tokyo',
      quoteZh: '同团全部是建筑与手工背景的同行者，晚餐桌上的讨论经常比白天参观本身还激发出新的构造灵感。',
      quoteEn: 'Traveling inside an 8-person cohort of practicing architects meant dinner debates sparked as many prototypes as the daylight studio work.'
    },
    {
      initials: 'SR',
      nameZh: 'Sofía Reyes · 可持续住宅研究学者 · 马德里',
      nameEn: 'Sofía Reyes · Vernacular Researcher · Madrid',
      quoteZh: '从红外测温计到泥土粒径筛分工具都备齐了，没有任何游客感，就像一场真正按科研级水准运转的流动实验站。',
      quoteEn: 'With soil sieves and IR loggers waiting on day one, there was zero tourist friction—just a smoothly orchestrated traveling lab.'
    },
    {
      initials: '陆野',
      nameZh: '陆野 · 独立家具品牌创始人 · 杭州',
      nameEn: 'Lu Ye · Furniture Founder · Hangzhou',
      quoteZh: '丹波烧杉板的炭化火焰控制细节让我们回国后立马改进了屋外长椅表皮工艺，防裂耐久测试整整翻倍。',
      quoteEn: 'Observing yakisugi flame timing in Tamba doubled the outdoor weathering lifespan of our studio’s charred cedar bench line.'
    }
  ];

  const JOURNAL = [
    {
      featured: true,
      image: '/src/assets/images/meridian_jingdezhen_kiln_1796816354481.jpg',
      catZh: '窑火热力学 · 特稿',
      catEn: 'Kiln Physics · Featured',
      dateZh: '2026 年 11 月刊',
      dateEn: 'Nov 2026',
      readZh: '阅读 6 分钟',
      readEn: '6 min read',
      titleZh: '为什么现代建筑釉面砖仍然无法完全复刻马尾松柴窑的还原斑斓？',
      titleEn: 'Why Gas Kilns Still Fail to Replicate Pine-Ash Flaming on Architectural Tile',
      bodyZh: '在景德镇三宝蓬 1280℃ 窑膛内，天然马尾松树脂燃烧产生的钾钠蒸气会顺着火焰抽力飘落至生坯迎风面，形成每片都无法机械重复的玻化结晶厚度梯度。本刊实录了我们驻留第 4 期在三号窑位采集到的 18 组测温对比与冷却气氛剖面图。',
      bodyEn: 'Inside a 1,280°C hillside dragon kiln, vaporized pine ash travels along convective draft eddies, depositing unrepeatable glass thickness gradients across vertical facade tiles. This field report charts 18 pyrometer nodes recorded during Cohort 04.'
    },
    {
      featured: false,
      catZh: '结构测绘 · 笔记',
      catEn: 'Structural Survey · Essay',
      dateZh: '2026 年 10 月刊',
      dateEn: 'Oct 2026',
      readZh: '阅读 4 分钟',
      readEn: '4 min read',
      titleZh: '京都木构：零铁钉抗震体系中那 1.5 毫米「木隙压缩量」的真实作用',
      titleEn: 'Kyoto Joinery: The Hidden 1.5mm Seismic Compression Gap Inside Temple Brackets',
      bodyZh: '传统大木作并非越严丝合缝越好。宫大工在加工斗拱受压面时会刻意留出微小的纤维屈服余量，让木材在百年重力与地震横波中通过缓慢形变吸收动能，而非像刚性焊接点那样发生脆断。',
      bodyEn: 'Precision temple joinery is engineered to yield cleanly rather than snap rigidly. Miyadaiku carpenters calibrate intentional millimeter tolerances so dry cypress fibers absorb lateral shock across centuries.'
    },
    {
      featured: false,
      catZh: '极境构造 · 实录',
      catEn: 'Extreme Climate · Note',
      dateZh: '2026 年 9 月刊',
      dateEn: 'Sep 2026',
      readZh: '阅读 5 分钟',
      readEn: '5 min read',
      titleZh: '在冰岛维克海风中浇筑火山浮石：低水泥碱激发材料的抗盐蚀测试',
      titleEn: 'Casting Volcanic Scoria Beside the North Atlantic: Salt-Resistant Coastal Concrete',
      bodyZh: '当地采用磨细凝灰岩替代高达 35% 的熟料水泥，配合黑色玄武岩碎屑骨料，不仅显著降低运输碳足迹，更让海滨建筑在苔藓自然附着十年后与悬崖融为一体。',
      bodyEn: 'Replacing up to 35% clinker with ground volcanic tuff yields coastal slabs that resist salt-spray spalling while welcoming wild arctic moss onto the exposed basalt skin.'
    }
  ];

  let lang = 'zh';
  let activeCategory = 'all';
  let searchQuery = '';
  let activeRegionIdx = 0;
  let activeStepIdx = 0;

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    qsa('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      el.textContent = t(k);
    });
    qsa('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(k));
    });
    qs('#mfLangToggle').textContent = lang === 'zh' ? 'EN / 中文' : '中文 / EN';
    renderExpeditions();
    renderMedallions();
    renderRegionCard(false);
    renderSteps();
    renderTickers();
    renderJournal();
  }

  /* ========================================================================
     01. Header Scroll + Fullscreen Menu Overlay
     ======================================================================== */
  const header = qs('#mfHeader');
  const menuBtn = qs('#mfMenuBtn');
  const menuOverlay = qs('#mfMenuOverlay');
  const menuClose = qs('#mfMenuClose');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }, { passive: true });

  function toggleMenu(open) {
    menuOverlay.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuBtn.addEventListener('click', () => toggleMenu(true));
  menuClose.addEventListener('click', () => toggleMenu(false));
  qsa('.mf-menu-link').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  /* ========================================================================
     02. Filtering + Hero Live Search + Pastel Category Track Drag
     ======================================================================== */
  const searchInput = qs('#mfSearchInput');
  const searchForm = qs('#mfHeroSearchForm');
  const filterBanner = qs('#mfFilterBanner');
  const filterBannerText = qs('#mfFilterBannerText');
  const toursGrid = qs('#mfToursGrid');

  function syncCategoryChips() {
    qsa('[data-filter-cat]').forEach((btn) => {
      const cat = btn.getAttribute('data-filter-cat');
      if (btn.classList.contains('mf-chip-btn')) {
        btn.classList.toggle('is-active', cat === activeCategory);
      }
      if (btn.classList.contains('mf-cat-card')) {
        btn.classList.toggle('is-selected', cat === activeCategory && cat !== 'all');
      }
    });
  }

  function renderExpeditions() {
    syncCategoryChips();
    const q = searchQuery.trim().toLowerCase();
    const filtered = EXPEDITIONS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.cat === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.titleZh, item.titleEn, item.descZh, item.descEn, item.tagZh, item.tagEn
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    if (activeCategory !== 'all' || q) {
      filterBanner.hidden = false;
      filterBannerText.textContent = lang === 'zh'
        ? `当前显示 ${filtered.length} 个匹配田野班次${q ? `（关键词：“${searchQuery}”）` : ''}`
        : `Showing ${filtered.length} matching field cohorts${q ? ` for “${searchQuery}”` : ''}`;
    } else {
      filterBanner.hidden = true;
    }

    if (filtered.length === 0) {
      toursGrid.innerHTML = `
        <div style="grid-column:1/-1;padding:3rem;text-align:center;border-radius:var(--radius-card);background:var(--bg-soft);">
          <p style="margin:0 0 1rem;font-size:1.1rem;font-weight:600;">${lang === 'zh' ? '暂无匹配该关键词的公开班次，但支持为您专门组建课题组。' : 'No preset cohort matches that query—custom studio charters are available.'}</p>
          <button type="button" class="mf-chip-btn is-active" onclick="window.__mfResetAll()">${lang === 'zh' ? '显示全部路线' : 'Reset Filters'}</button>
        </div>`;
      return;
    }

    toursGrid.innerHTML = filtered.map((item) => {
      const priceStr = lang === 'zh' ? `¥${item.feeCNY.toLocaleString()}` : `$${item.feeUSD.toLocaleString()}`;
      const unitStr = lang === 'zh' ? '/学者席位' : '/fellow';
      const title = lang === 'zh' ? item.titleZh : item.titleEn;
      const desc = lang === 'zh' ? item.descZh : item.descEn;
      const tag = lang === 'zh' ? item.tagZh : item.tagEn;
      const dur = lang === 'zh' ? item.durationZh : item.durationEn;
      const btnText = lang === 'zh' ? '大纲与测算' : 'Syllabus';

      return `
        <article class="mf-tour-card">
          <div class="mf-tour-media">
            <img src="${item.image}" alt="${title}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
            <div class="mf-tour-blur" aria-hidden="true"></div>
            <span class="mf-tour-tag">${tag}</span>
          </div>
          <div class="mf-tour-body">
            <h3 class="mf-tour-title">${title}</h3>
            <p class="mf-tour-desc">${desc}</p>
            <div class="mf-tour-line"></div>
            <div class="mf-tour-bottom">
              <div>
                <div class="mf-tour-price">${priceStr} <small>${unitStr}</small></div>
                <div class="mf-tour-meta">${dur}</div>
              </div>
              <button class="mf-flip-btn mf-flip-btn--white" type="button" data-open-syllabus="${item.id}">
                <span class="mf-flip-text-wrap">
                  <span class="mf-flip-title mf-flip-title--default">${btnText}</span>
                  <span class="mf-flip-title mf-flip-title--hover" aria-hidden="true">${btnText}</span>
                </span>
                <span class="mf-flip-icon-wrap" aria-hidden="true">
                  <span class="mf-flip-icon mf-flip-icon--default">→</span>
                  <span class="mf-flip-icon mf-flip-icon--hover">→</span>
                </span>
              </button>
            </div>
          </div>
        </article>`;
    }).join('');

    qsa('[data-open-syllabus]', toursGrid).forEach((btn) => {
      btn.addEventListener('click', () => openSyllabusDrawer(btn.getAttribute('data-open-syllabus')));
    });
  }

  window.__mfResetAll = () => {
    activeCategory = 'all';
    searchQuery = '';
    searchInput.value = '';
    renderExpeditions();
  };

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderExpeditions();
  });

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    renderExpeditions();
    qs('#expeditions').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  qsa('[data-filter-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter-cat');
      renderExpeditions();
      if (btn.classList.contains('mf-cat-card')) {
        qs('#expeditions').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  qs('#mfResetFilterBtn').addEventListener('click', window.__mfResetAll);
  qs('#mfClearFilterInline').addEventListener('click', window.__mfResetAll);

  // Horizontal drag-to-scroll on pastel category track
  const catTrack = qs('#mfCatTrack');
  let isDraggingTrack = false;
  let trackStartX = 0;
  let trackScrollStart = 0;

  catTrack.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    isDraggingTrack = true;
    trackStartX = e.clientX;
    trackScrollStart = catTrack.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDraggingTrack) return;
    catTrack.scrollLeft = trackScrollStart - (e.clientX - trackStartX);
  });
  window.addEventListener('pointerup', () => { isDraggingTrack = false; });

  /* ========================================================================
     03. Interactive 5-Medallion Region Station Switcher + Carousel
     ======================================================================== */
  const medallionBar = qs('#mfMedallionBar');
  const regionCard = qs('#mfRegionCard');

  function renderMedallions() {
    medallionBar.innerHTML = REGIONS.map((reg, idx) => {
      const label = lang === 'zh' ? reg.shortZh : reg.shortEn;
      return `
        <button
          class="mf-medallion-btn ${idx === activeRegionIdx ? 'is-active' : ''}"
          type="button"
          role="tab"
          aria-selected="${idx === activeRegionIdx}"
          data-region-idx="${idx}"
        >
          <span class="mf-medallion-badge" style="background:${reg.bg};">${reg.code}</span>
          <span class="mf-medallion-label">${label}</span>
        </button>`;
    }).join('');

    qsa('[data-region-idx]', medallionBar).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegionIdx = Number(btn.getAttribute('data-region-idx'));
        renderMedallions();
        renderRegionCard(true);
      });
    });
  }

  function renderRegionCard(animate) {
    const reg = REGIONS[activeRegionIdx];
    const render = () => {
      const coord = lang === 'zh' ? reg.coordZh : reg.coordEn;
      const title = lang === 'zh' ? reg.titleZh : reg.titleEn;
      const desc = lang === 'zh' ? reg.descZh : reg.descEn;
      const win = lang === 'zh' ? reg.windowZh : reg.windowEn;
      const coh = lang === 'zh' ? reg.cohortsZh : reg.cohortsEn;
      const cta = lang === 'zh' ? '查看对应学科路线' : 'Filter Regional Studies';

      regionCard.innerHTML = `
        <div class="mf-region-photo">
          <img src="${reg.image}" alt="${title}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
        </div>
        <div>
          <div class="mf-region-coord">${coord}</div>
          <h3 class="mf-region-title">${title}</h3>
          <p class="mf-region-desc">${desc}</p>
          <div class="mf-region-meta">
            <span>◎ ${win}</span>
            <span>✦ ${coh}</span>
          </div>
          <button class="mf-flip-btn mf-flip-btn--black" type="button" id="mfRegionJumpBtn">
            <span class="mf-flip-text-wrap">
              <span class="mf-flip-title mf-flip-title--default">${cta}</span>
              <span class="mf-flip-title mf-flip-title--hover" aria-hidden="true">${cta}</span>
            </span>
            <span class="mf-flip-icon-wrap" aria-hidden="true">
              <span class="mf-flip-icon mf-flip-icon--default">→</span>
              <span class="mf-flip-icon mf-flip-icon--hover">→</span>
            </span>
          </button>
        </div>`;

      qs('#mfRegionJumpBtn', regionCard).addEventListener('click', () => {
        activeCategory = reg.cat;
        renderExpeditions();
        qs('#expeditions').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };

    if (animate) {
      regionCard.classList.add('is-switching');
      setTimeout(() => {
        render();
        regionCard.classList.remove('is-switching');
      }, 150);
    } else {
      render();
    }
  }

  qs('#mfRegionPrev').addEventListener('click', () => {
    activeRegionIdx = (activeRegionIdx - 1 + REGIONS.length) % REGIONS.length;
    renderMedallions();
    renderRegionCard(true);
  });

  qs('#mfRegionNext').addEventListener('click', () => {
    activeRegionIdx = (activeRegionIdx + 1) % REGIONS.length;
    renderMedallions();
    renderRegionCard(true);
  });

  qsa('[data-jump-region]').forEach((a) => {
    a.addEventListener('click', () => {
      activeRegionIdx = Number(a.getAttribute('data-jump-region'));
      renderMedallions();
      renderRegionCard(false);
    });
  });

  /* ========================================================================
     04. Signature Step Section with Rolling Digit Odometer (1-0-0-0 Reel)
     ======================================================================== */
  const stepNav = qs('#mfStepNav');
  const stepStage = qs('#mfStepStage');
  const stepStageBody = qs('#mfStepStageBody');
  const odoIds = ['#mfOdoD0', '#mfOdoD1', '#mfOdoD2', '#mfOdoD3'];

  function initOdometerReels() {
    odoIds.forEach((id) => {
      const track = qs(id);
      track.innerHTML = Array.from({ length: 10 }, (_, d) => `<div class="mf-odo-digit">${d}</div>`).join('');
    });
  }

  function updateOdometer(digits) {
    digits.forEach((char, i) => {
      const track = qs(odoIds[i]);
      const val = Number(char) || 0;
      track.style.transform = `translateY(-${val * 10}%)`;
    });
  }

  function renderSteps() {
    stepNav.innerHTML = STEPS.map((st, idx) => {
      const num = `0${idx + 1}`;
      const title = lang === 'zh' ? st.titleZh : st.titleEn;
      return `
        <button
          class="mf-step-item ${idx === activeStepIdx ? 'is-active' : ''}"
          type="button"
          role="tab"
          aria-selected="${idx === activeStepIdx}"
          data-step-idx="${idx}"
        >
          <span class="mf-step-item-num">${num}</span>
          <span class="mf-step-item-title">${title}</span>
          <span aria-hidden="true">${idx === activeStepIdx ? '→' : '·'}</span>
        </button>`;
    }).join('');

    const current = STEPS[activeStepIdx];
    stepStage.setAttribute('data-step', String(activeStepIdx));
    updateOdometer(current.digits);
    stepStageBody.innerHTML = `
      <span class="mf-step-stage-tag">${lang === 'zh' ? current.tagZh : current.tagEn}</span>
      <h3 class="mf-step-stage-title">${lang === 'zh' ? current.titleZh : current.titleEn}</h3>
      <p class="mf-step-stage-desc">${lang === 'zh' ? current.descZh : current.descEn}</p>`;

    qsa('[data-step-idx]', stepNav).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStepIdx = Number(btn.getAttribute('data-step-idx'));
        renderSteps();
      });
    });
  }

  initOdometerReels();

  /* ========================================================================
     05. Multi-Track Testimonials Ticker + Field Journal
     ======================================================================== */
  function buildQuoteCard(item) {
    return `
      <article class="mf-quote-card">
        <p class="mf-quote-text">“${lang === 'zh' ? item.quoteZh : item.quoteEn}”</p>
        <div class="mf-quote-author">
          <div class="mf-quote-initials">${item.initials}</div>
          <div style="font-size:0.875rem;font-weight:600;">${lang === 'zh' ? item.nameZh : item.nameEn}</div>
        </div>
      </article>`;
  }

  function renderTickers() {
    const firstHalf = TESTIMONIALS.slice(0, 3);
    const secondHalf = TESTIMONIALS.slice(3, 6);
    qs('#mfTickerRow1').innerHTML = [...firstHalf, ...firstHalf, ...firstHalf].map(buildQuoteCard).join('');
    qs('#mfTickerRow2').innerHTML = [...secondHalf, ...secondHalf, ...secondHalf].map(buildQuoteCard).join('');
  }

  function renderJournal() {
    const feat = JOURNAL[0];
    const side = JOURNAL.slice(1);
    const grid = qs('#mfJournalGrid');

    grid.innerHTML = `
      <article class="mf-article-lg" style="cursor:pointer;" data-open-article="0">
        <img src="${feat.image}" alt="" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
        <div class="mf-article-lg-blur" aria-hidden="true"></div>
        <div class="mf-article-badges">
          <span class="mf-pill-badge mf-pill-badge--accent">${lang === 'zh' ? '本期精选' : 'Featured Post'}</span>
          <span class="mf-pill-badge">${lang === 'zh' ? feat.catZh : feat.catEn}</span>
        </div>
        <div class="mf-article-lg-foot">
          <div class="mf-article-meta">
            <span>${lang === 'zh' ? feat.dateZh : feat.dateEn}</span>
            <span>·</span>
            <span>${lang === 'zh' ? feat.readZh : feat.readEn}</span>
          </div>
          <h3 style="margin:0.65rem 0 0;font-size:clamp(1.4rem,2.3vw,2rem);line-height:1.25;">${lang === 'zh' ? feat.titleZh : feat.titleEn}</h3>
        </div>
      </article>

      <div class="mf-article-stack">
        ${side.map((art, i) => `
          <article class="mf-article-sm" style="cursor:pointer;" data-open-article="${i + 1}">
            <div>
              <span class="mf-pill-badge">${lang === 'zh' ? art.catZh : art.catEn}</span>
              <h3 style="margin:0.9rem 0 0.5rem;font-size:1.3rem;line-height:1.3;">${lang === 'zh' ? art.titleZh : art.titleEn}</h3>
              <p style="margin:0;color:var(--fg-muted);font-size:0.92rem;line-height:1.5;">${(lang === 'zh' ? art.bodyZh : art.bodyEn).slice(0, 74)}...</p>
            </div>
            <div class="mf-article-meta">
              <span>${lang === 'zh' ? art.dateZh : art.dateEn}</span>
              <span>·</span>
              <span>${lang === 'zh' ? art.readZh : art.readEn}</span>
            </div>
          </article>`).join('')}
      </div>`;

    qsa('[data-open-article]').forEach((el) => {
      el.addEventListener('click', () => openArticleDrawer(Number(el.getAttribute('data-open-article'))));
    });
  }

  /* ========================================================================
     06. Slide-Over Drawer (Syllabus + Seat Estimator / Custom Brief / Article)
     ======================================================================== */
  const drawerBackdrop = qs('#mfDrawerBackdrop');
  const drawer = qs('#mfDrawer');
  const drawerTitle = qs('#mfDrawerTitle');
  const drawerBody = qs('#mfDrawerBody');
  const drawerClose = qs('#mfDrawerClose');

  function openDrawer(title, html) {
    drawerTitle.textContent = title;
    drawerBody.innerHTML = html;
    drawerBackdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerClose.addEventListener('click', closeDrawer);

  function openSyllabusDrawer(id) {
    const item = EXPEDITIONS.find((e) => e.id === id) || EXPEDITIONS[0];
    const title = lang === 'zh' ? item.titleZh : item.titleEn;
    const syllabus = lang === 'zh' ? item.syllabusZh : item.syllabusEn;
    const baseFee = lang === 'zh' ? item.feeCNY : item.feeUSD;
    const sym = lang === 'zh' ? '¥' : '$';

    openDrawer(title, `
      <img src="${item.image}" alt="${title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--radius-inset);margin-bottom:1.25rem;" referrerpolicy="no-referrer" />
      <p style="margin:0 0 1.25rem;color:var(--fg-muted);">${lang === 'zh' ? item.descZh : item.descEn}</p>
      <h4 style="margin:0 0 0.85rem;font-size:1rem;">${lang === 'zh' ? '逐日田野课表' : 'Day-by-Day Field Syllabus'}</h4>
      ${syllabus.map((day) => `<div class="mf-syllabus-day">${day}</div>`).join('')}

      <div class="mf-seat-calc">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
          <strong>${lang === 'zh' ? '席位与材料箱费用即时估算' : 'Cohort Seat & Specimen Kit Calculator'}</strong>
          <span id="mfSeatTotal" style="font-size:1.35rem;font-weight:700;">${sym}${baseFee.toLocaleString()}</span>
        </div>
        <label style="display:block;font-size:0.875rem;margin-bottom:0.45rem;">
          ${lang === 'zh' ? '同行人数（2 人起享工作室学伴 92 折）' : 'Number of Fellows (8% studio pair discount for 2+)'}:
          <strong id="mfSeatCountLabel">1</strong>
        </label>
        <input id="mfSeatSlider" type="range" min="1" max="8" value="1" style="width:100%;accent-color:var(--bg-ink);" />
        <label style="display:flex;align-items:center;gap:0.55rem;margin-top:0.85rem;font-size:0.875rem;cursor:pointer;">
          <input id="mfSpecimenBox" type="checkbox" checked />
          <span>${lang === 'zh' ? '加订实验室物理标本直邮木箱 (+¥1,200 / $160)' : 'Include Sealed Lab Specimen Crate (+$160 / ¥1,200)'}</span>
        </label>
        <button id="mfProceedProposal" class="mf-flip-btn mf-flip-btn--black" style="width:100%;justify-content:space-between;margin-top:1.15rem;" type="button">
          <span class="mf-flip-text-wrap">
            <span class="mf-flip-title mf-flip-title--default">${lang === 'zh' ? '载入此路线预留席位' : 'Reserve Cohort Seat'}</span>
            <span class="mf-flip-title mf-flip-title--hover" aria-hidden="true">${lang === 'zh' ? '载入此路线预留席位' : 'Reserve Cohort Seat'}</span>
          </span>
          <span class="mf-flip-icon-wrap"><span class="mf-flip-icon mf-flip-icon--default">→</span><span class="mf-flip-icon mf-flip-icon--hover">→</span></span>
        </button>
      </div>
    `);

    const slider = qs('#mfSeatSlider', drawerBody);
    const boxCheck = qs('#mfSpecimenBox', drawerBody);
    const totalEl = qs('#mfSeatTotal', drawerBody);
    const countLabel = qs('#mfSeatCountLabel', drawerBody);

    function recalc() {
      const n = Number(slider.value);
      countLabel.textContent = String(n);
      const rate = n >= 2 ? 0.92 : 1;
      const boxFee = boxCheck.checked ? (lang === 'zh' ? 1200 : 160) : 0;
      const sum = Math.round(baseFee * n * rate + boxFee * n);
      totalEl.textContent = `${sym}${sum.toLocaleString()}`;
    }

    slider.addEventListener('input', recalc);
    boxCheck.addEventListener('change', recalc);
    recalc();

    qs('#mfProceedProposal', drawerBody).addEventListener('click', () => {
      openProposalDrawer(title);
    });
  }

  function openProposalDrawer(prefillRoute = '') {
    openDrawer(lang === 'zh' ? '定制考察与席位意向函' : 'Field Study Brief & Seat Inquiry', `
      <p style="margin:0 0 1.25rem;color:var(--fg-muted);font-size:0.95rem;">
        ${lang === 'zh' ? '请简述您的工作室或研究方向，驻地领队将在 12 小时内寄出含工坊日历的详细研究提案。' : 'Tell us about your practice focus and preferred season. Our field director replies within 12 hours.'}
      </p>
      <form id="mfProposalForm" style="display:grid;gap:1rem;">
        <div>
          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">${lang === 'zh' ? '姓名 / 机构工作室*' : 'Name / Studio*'}</label>
          <input class="mf-input-field" required placeholder="${lang === 'zh' ? '如：林屿 · 素筑建筑' : 'e.g. Studio Meridian'}" />
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">${lang === 'zh' ? '联络邮箱*' : 'Work Email*'}</label>
          <input class="mf-input-field" type="email" required placeholder="studio@example.com" />
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">${lang === 'zh' ? '意向路线或课题方向' : 'Preferred Cohort or Discipline'}</label>
          <input class="mf-input-field" value="${prefillRoute}" placeholder="${lang === 'zh' ? '如：京都桧木测绘营 / 团队包团' : 'e.g. Kyoto Hinoki / Private Studio Charter'}" />
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">${lang === 'zh' ? '计划出行人数与季度' : 'Cohort Size & Target Season'}</label>
          <textarea class="mf-input-field" rows="3" placeholder="${lang === 'zh' ? '如：工作室 4 位设计师，计划 10 月前往...' : 'e.g. 4 architects looking at October departures...'}"></textarea>
        </div>
        <button class="mf-flip-btn mf-flip-btn--black" style="justify-content:space-between;" type="submit">
          <span class="mf-flip-text-wrap">
            <span class="mf-flip-title mf-flip-title--default">${lang === 'zh' ? '寄出田野需求函' : 'Send Field Study Brief'}</span>
            <span class="mf-flip-title mf-flip-title--hover" aria-hidden="true">${lang === 'zh' ? '寄出田野需求函' : 'Send Field Study Brief'}</span>
          </span>
          <span class="mf-flip-icon-wrap"><span class="mf-flip-icon mf-flip-icon--default">✓</span><span class="mf-flip-icon mf-flip-icon--hover">✓</span></span>
        </button>
      </form>
      <div id="mfProposalDone" style="margin-top:1rem;padding:1rem;border-radius:16px;background:var(--pastel-sage);font-weight:600;" hidden></div>
    `);

    qs('#mfProposalForm', drawerBody).addEventListener('submit', (e) => {
      e.preventDefault();
      const done = qs('#mfProposalDone', drawerBody);
      done.hidden = false;
      done.textContent = lang === 'zh'
        ? '✓ 已建档编号 MF-2026-841。完整日程与文献预览已发送至您的邮箱。'
        : '✓ Logged as Archive Brief #MF-2026-841. Preliminary reading pack dispatched.';
    });
  }

  function openArticleDrawer(idx) {
    const art = JOURNAL[idx] || JOURNAL[0];
    openDrawer(lang === 'zh' ? art.catZh : art.catEn, `
      <div style="font-size:0.85rem;color:var(--fg-muted);margin-bottom:0.65rem;">${lang === 'zh' ? `${art.dateZh} · ${art.readZh}` : `${art.dateEn} · ${art.readEn}`}</div>
      <h2 style="margin:0 0 1.25rem;font-size:1.65rem;line-height:1.25;">${lang === 'zh' ? art.titleZh : art.titleEn}</h2>
      ${art.image ? `<img src="${art.image}" alt="" style="width:100%;border-radius:var(--radius-inset);margin-bottom:1.25rem;" referrerpolicy="no-referrer" />` : ''}
      <p style="font-size:1.05rem;line-height:1.75;color:var(--fg-primary);">${lang === 'zh' ? art.bodyZh : art.bodyEn}</p>
      <div style="margin-top:2rem;padding:1.25rem;border-radius:var(--radius-inset);background:var(--pastel-butter);">
        <strong style="display:block;margin-bottom:0.45rem;">${lang === 'zh' ? '实地验证此课题' : 'Experience This Research In Person'}</strong>
        <button id="mfArticleToProposal" class="mf-chip-btn is-active" type="button">${lang === 'zh' ? '预约相关田野席位 →' : 'Request Cohort Syllabus →'}</button>
      </div>
    `);

    qs('#mfArticleToProposal', drawerBody).addEventListener('click', () => openProposalDrawer(lang === 'zh' ? art.titleZh : art.titleEn));
  }

  qsa('[data-open-proposal]').forEach((btn) => {
    btn.addEventListener('click', () => openProposalDrawer());
  });

  qs('#mfNewsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const status = qs('#mfNewsletterStatus');
    const mail = qs('#mfNewsletterEmail').value.trim();
    status.hidden = false;
    status.textContent = lang === 'zh'
      ? `✓ ${mail} 已加入本月田野通讯名录。`
      : `✓ ${mail} has been added to our Monthly Field Letter.`;
    e.target.reset();
  });

  qs('#mfLangToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    applyTranslations();
  });

  // Scroll reveal observer
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  qsa('.mf-reveal').forEach((el) => revealObs.observe(el));

  applyTranslations();
})();
