const CATEGORIES = [
  {
    id: 'timber',
    bg: 'var(--tr-peach)',
    zh: { title: '木构与古建', count: '12 条路线', desc: '东亚榫卯大木作、町屋修缮与竹木构筑现场' },
    en: { title: 'Timber & Joinery', count: '12 Routes', desc: 'East Asian mortise joinery, machiya restoration & cedar craft' },
  },
  {
    id: 'kilns',
    bg: 'var(--tr-blush)',
    zh: { title: '窑口与手艺', count: '8 条路线', desc: '柴窑烧制、天然矿物釉料与地方织染工作坊' },
    en: { title: 'Kilns & Craft', count: '8 Routes', desc: 'Wood-fired dragon kilns, mineral glazes & indigenous looms' },
  },
  {
    id: 'geology',
    bg: 'var(--tr-butter)',
    zh: { title: '荒野与地质', count: '9 条路线', desc: '柱状玄武岩、地热建筑与极端地貌观察营' },
    en: { title: 'Basalt & Geology', count: '9 Routes', desc: 'Columnar basalt coasts, geothermal architecture & glaciers' },
  },
  {
    id: 'stone',
    bg: 'var(--tr-sky)',
    zh: { title: '石构与夯土', count: '7 条路线', desc: '高山现浇石材混凝土、高原夯土民居与光影聚落' },
    en: { title: 'Stone & Earth', count: '7 Routes', desc: 'Alpine stone monoliths, rammed-earth kasbahs & courtyards' },
  },
  {
    id: 'botany',
    bg: 'var(--tr-mist)',
    zh: { title: '山地生态科考', count: '6 条路线', desc: '高黎贡山立体植被带、手工造纸植物纤维采集' },
    en: { title: 'Alpine Botany', count: '6 Routes', desc: 'Vertical mountain biomes & botanical handmade paper mills' },
  },
];

const EXPEDITIONS = [
  {
    id: 'kyoto-timber',
    cat: 'timber',
    image: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
    priceNum: 18800,
    priceZh: '¥18,800',
    priceEn: '$2,650',
    daysZh: '7 天 6 晚',
    daysEn: '7 D / 6 N',
    zh: {
      badge: '木构与古建',
      title: '京都吉野杉木构与町屋修缮田野营',
      summary: '随京大木构研究室学者深入北区百年工坊，实测无钉榫卯节点、传统灰泥墙与雨落排水构造。',
      syllabus: [
        'Day 01 · 京都西阵町屋现场测绘与材料简报',
        'Day 02 · 大木匠工坊：桧木刨削与追挂大栓榫实操',
        'Day 03 · 桂离宫外苑及隐蔽水景铺装尺度研读',
        'Day 04–05 · 奈良法隆寺周边古建木构应力修缮观摩',
        'Day 06–07 · 吉野山百年人工林场与选材分等现场',
      ],
    },
    en: {
      badge: 'Timber & Joinery',
      title: 'Kyoto Hinoki Joinery & Machiya Field Study',
      summary: 'Measure nail-free mortise joints, earthen plaster layers, and courtyard drainage alongside Kyoto timber scholars.',
      syllabus: [
        'Day 01 · Nishijin machiya structural survey & briefing',
        'Day 02 · Master carpenter workshop: cypress hand-planing',
        'Day 03 · Katsura outer pavilion stone & water proportions',
        'Day 04–05 · Nara temple timber repair archive inspection',
        'Day 06–07 · Yoshino old-growth cedar forestry walk',
      ],
    },
  },
  {
    id: 'atlas-kasbah',
    cat: 'stone',
    image: '/src/assets/images/meridian_atlas_kasbah_1796816356580.jpg',
    priceNum: 21400,
    priceEn: '$2,980',
    priceZh: '¥21,400',
    daysZh: '6 天 5 晚',
    daysEn: '6 D / 5 N',
    zh: {
      badge: '石构与夯土',
      title: '阿特拉斯山脉夯土筑造与光影院落线',
      summary: '跨越达德斯峡谷与高原柏柏尔聚落，记录生土夯筑配比、雪松木过梁结构与被动式通风庭院。',
      syllabus: [
        'Day 01 · 马拉喀什传统灰泥 Tadelakt 工坊防水实测',
        'Day 02 · 穿越蒂什卡山口，测绘高原夯土碉楼断面',
        'Day 03–04 · 斯库拉绿洲泥砖配比与木模板夯筑体验',
        'Day 05–06 · 本·哈杜村光影开口规律与手工织毯染坊',
      ],
    },
    en: {
      badge: 'Stone & Earth',
      title: 'High Atlas Rammed-Earth & Courtyard Study',
      summary: 'Document earth-lime ratios, carved cedar lintels, and passive desert courtyard cooling across Berber kasbahs.',
      syllabus: [
        'Day 01 · Marrakech lime-soap Tadelakt plaster workshop',
        'Day 02 · Tizi n’Tichka pass & fortified granary survey',
        'Day 03–04 · Skoura oasis mud-brick timber formwork trial',
        'Day 05–06 · Daylight aperture geometry & mineral dye looms',
      ],
    },
  },
  {
    id: 'iceland-basalt',
    cat: 'geology',
    image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
    priceNum: 29600,
    priceZh: '¥29,600',
    priceEn: '$4,120',
    daysZh: '8 天 7 晚',
    daysEn: '8 D / 7 N',
    zh: {
      badge: '荒野与地质',
      title: '冰岛南岸玄武岩地貌与极地混凝土站线',
      summary: '沿火山裂谷与黑沙滩追踪柱状玄武岩节理构造，实地参访地热温室与低干预极地野奢建筑。',
      syllabus: [
        'Day 01 · 雷克雅未克地热市政管网与能源中心',
        'Day 02–03 · 维克黑沙滩六边形玄武岩柱状节理实地素描',
        'Day 04–05 · 地热温室结构抗风压与极简混凝土海岸观察站',
        'Day 06–08 · 瓦特纳冰原边缘沉积地貌与冰舌断面踏勘',
      ],
    },
    en: {
      badge: 'Basalt & Geology',
      title: 'South Iceland Basalt Cliffs & Geothermal Pavilions',
      summary: 'Trace hexagonal basalt fractures along volcanic coastlines and inspect zero-carbon geothermal field architecture.',
      syllabus: [
        'Day 01 · Reykjavik geothermal district infrastructure tour',
        'Day 02–03 · Vik columnar basalt geological fracture sketching',
        'Day 04–05 · Raw coastal concrete pavilion & wind-load study',
        'Day 06–08 · Vatnajökull glacial outwash plain field traverse',
      ],
    },
  },
  {
    id: 'jingdezhen-kiln',
    cat: 'kilns',
    image: '/src/assets/images/meridian_jingdezhen_kiln_1796816354481.jpg',
    priceNum: 9800,
    priceZh: '¥9,800',
    priceEn: '$1,380',
    daysZh: '5 天 4 晚',
    daysEn: '5 D / 4 N',
    zh: {
      badge: '窑口与手艺',
      title: '景德镇古龙窑柴烧驻留与釉料矿脉寻访',
      summary: '从瑶里高岭土原矿踩泥开始，参与完整 36 小时松柴投柴升温曲线，并带回亲手测试的青瓷釉片集。',
      syllabus: [
        'Day 01 · 瑶里古矿洞寻访与瓷石水碓粉碎工坊',
        'Day 02 · 手工配制灰釉、草木灰试片矩阵制备',
        'Day 03–04 · 镇窑满窑码匣钵与松柴通宵看火温记录',
        'Day 05 · 开窑分拣、釉面气泡显微观察与汇报对谈',
      ],
    },
    en: {
      badge: 'Kilns & Craft',
      title: 'Jingdezhen Wood-Fired Kiln & Mineral Glaze Lab',
      summary: 'Forage raw kaolin veins, formulate wood-ash celadon test tiles, and log a 36-hour pine-fired kiln firing.',
      syllabus: [
        'Day 01 · Yaoli historical kaolin mines & water-hammer mill',
        'Day 02 · Formulating mineral ash glaze test matrices',
        'Day 03–04 · Saggar stacking & overnight pine-stoking curve',
        'Day 05 · Kiln opening, glaze microscopy & critique',
      ],
    },
  },
  {
    id: 'graubunden-stone',
    cat: 'stone',
    image: '',
    svgMotif: 'swiss',
    priceNum: 24500,
    priceZh: '¥24,500',
    priceEn: '$3,400',
    daysZh: '6 天 5 晚',
    daysEn: '6 D / 5 N',
    zh: {
      badge: '石构与夯土',
      title: '格劳宾登州高山石材与极简混凝土建筑线',
      summary: '走入瑞士瓦尔斯片麻岩浴场与山谷谷仓改建作品群，拆解本地石料砌筑、木模板肌理与极端雪荷载节点。',
      syllabus: [
        'Day 01 · 库尔罗马遗迹保护轻钢木构展亭测绘',
        'Day 02–03 · 瓦尔斯 6 万片石英片麻岩叠砌温泉深度感知',
        'Day 04–05 · 阿尔卑斯山谷石木混合谷仓再生与细部考察',
        'Day 06 · 苏黎世 ETH 材料档案库专题阅览',
      ],
    },
    en: {
      badge: 'Stone & Earth',
      title: 'Graubünden Alpine Quartzite & Concrete Route',
      summary: 'Study Vals stacked gneiss stonework, timber-shuttered concrete shelters, and mountain roof snow engineering.',
      syllabus: [
        'Day 01 · Chur Roman archaeological timber-steel shelter',
        'Day 02–03 · Vals stacked quartzite thermal architecture study',
        'Day 04–05 · Alpine stone-timber granary conversions',
        'Day 06 · Zurich material archive & structural critiques',
      ],
    },
  },
  {
    id: 'gaoligong-botany',
    cat: 'botany',
    image: '',
    svgMotif: 'botany',
    priceNum: 11200,
    priceZh: '¥11,200',
    priceEn: '$1,560',
    daysZh: '6 天 5 晚',
    daysEn: '6 D / 5 N',
    zh: {
      badge: '山地生态科考',
      title: '高黎贡山垂直植被带与古法构皮造纸坊',
      summary: '沿横断山脉怒江峡谷徒步记录五层森林群落，并在腾冲古法抄纸作坊完成构树皮长纤维成纸实验。',
      syllabus: [
        'Day 01 · 腾冲火山柱状节理与山地微气候站入门',
        'Day 02–03 · 高黎贡山百花岭苔藓杜鹃林样方记录',
        'Day 04–05 · 界头手工抄纸坊：蒸煮、漂洗、竹帘抄纸全流程',
        'Day 06 · 植物纤维手抄样本装订与地方风土晚餐',
      ],
    },
    en: {
      badge: 'Alpine Botany',
      title: 'Gaoligong Biome & Handmade Mulberry Paper Lab',
      summary: 'Traverse vertical Hengduan mountain flora zones and hand-pull long-fiber sheets at Tengchong paper mills.',
      syllabus: [
        'Day 01 · Tengchong volcanic columns & microclimate briefing',
        'Day 02–03 · Gaoligong moss forest & rhododendron transects',
        'Day 04–05 · Bark steaming, beating & bamboo-screen papermaking',
        'Day 06 · Botanical folio binding & field notes wrap-up',
      ],
    },
  },
];

const DESTINATIONS = [
  {
    id: 'jp',
    tabZh: '日本 · 京都',
    tabEn: 'Japan',
    regionZh: '东亚 · 35.0116° N, 135.7681° E · 最佳季 4–5月 / 10–11月',
    regionEn: 'East Asia · 35.0116° N, 135.7681° E · Best Apr–May / Oct–Nov',
    titleZh: '京都与吉野山',
    titleEn: 'Kyoto & Yoshino',
    descZh: '千年木构大木作传统仍在日常街区呼吸：从町屋格栅光影到山谷深处的三百年人工杉林，是一场关于尺度、接缝与时间老化的立体教材。',
    descEn: 'Centuries-old cypress joinery still breathes across residential lanes and deep Yoshino forests—an unmatched classroom in proportion, drainage, and material patina.',
    image: '/src/assets/images/meridian_kyoto_timber_1796816354176.jpg',
    filterCat: 'timber',
  },
  {
    id: 'cn',
    tabZh: '中国 · 景德镇',
    tabEn: 'Jingdezhen',
    regionZh: '江南 · 29.2687° N, 117.1784° E · 最佳季 3–6月 / 9–11月',
    regionEn: 'China · 29.2687° N, 117.1784° E · Best Mar–Jun / Sep–Nov',
    titleZh: '景德镇与瑶里矿脉',
    titleEn: 'Jingdezhen Kilns',
    descZh: '世界罕见的活态瓷业协作生态：水碓捣石、老窑柴火升温、年轻陶艺家与传承七代的拉坯老师傅在同一条弄堂里实验新材料语言。',
    descEn: 'A rare living porcelain ecosystem where traditional pine kilns, mountain kaolin mills, and experimental industrial designers share the same alleyways.',
    image: '/src/assets/images/meridian_jingdezhen_kiln_1796816354481.jpg',
    filterCat: 'kilns',
  },
  {
    id: 'is',
    tabZh: '冰岛 · 南岸',
    tabEn: 'Iceland',
    regionZh: '北大西洋 · 63.4186° N, 19.0060° W · 最佳季 6–9月',
    regionEn: 'North Atlantic · 63.4186° N, 19.0060° W · Best Jun–Sep',
    titleZh: '维克玄武岩与冰原带',
    titleEn: 'Vik & Vatnajökull',
    descZh: '板块撕裂处最直观的地质切片。在极高风速与低角度冷光下，极简混凝土建筑与黑色玄武岩崖壁之间构成了最纯粹的自然建造比例。',
    descEn: 'Raw tectonic geology meets low-angle subarctic light and wind-resilient Nordic concrete shelters along black basalt sea cliffs.',
    image: '/src/assets/images/meridian_iceland_basalt_1796816354999.jpg',
    filterCat: 'geology',
  },
  {
    id: 'ma',
    tabZh: '摩洛哥 · 阿特拉斯',
    tabEn: 'Morocco',
    regionZh: '北非 · 31.0472° N, 7.1299° W · 最佳季 3–5月 / 9–11月',
    regionEn: 'North Africa · 31.0472° N, 7.1299° W · Best Mar–May / Sep–Nov',
    titleZh: '高阿特拉斯夯土聚落',
    titleEn: 'High Atlas Kasbahs',
    descZh: '就地取材的红粘土、稻草与雪松木建起整座抗震防晒的山城。研究光束如何在厚达 60 厘米的土墙门洞间切出随太阳移动的阴影。',
    descEn: 'Earth, straw, and cedar lintels sculpted into thermally balanced mountain fortresses where 60cm earthen walls slice harsh sun into measured shadow.',
    image: '/src/assets/images/meridian_atlas_kasbah_1796816356580.jpg',
    filterCat: 'stone',
  },
];

const PLAN_STEPS = [
  {
    num: '01',
    zh: {
      title: '明确你的关注坐标与主题',
      desc: '不必填繁琐问卷——直接告诉我们你想深入考察的建造材料、手艺门类或个人设计课题，哪怕只有一个模糊灵感。',
    },
    en: {
      title: 'Share Your Curiosity & Scale',
      desc: 'No rigid forms—simply tell us the building materials, craft lineages, or landscape questions you want to study firsthand.',
    },
  },
  {
    num: '02',
    zh: {
      title: '匹配在地建筑师或学术向导',
      desc: '根据课题方向指派对应领域的实地研究员与双语译介，确保对话能深入到构造节点、工具配比与历史脉络。',
    },
    en: {
      title: 'Match Local Field Scholars',
      desc: 'We pair your group with practicing architects, geologists, or ceramicists who translate craft nuances and technical details.',
    },
  },
  {
    num: '03',
    zh: {
      title: '打通非公开工坊与现场准入',
      desc: '逐一敲定私宅主人、传承人作坊时间窗与气候最佳观察季，同时控制小团人数不打扰现场劳作节奏。',
    },
    en: {
      title: 'Unlock Private Studio Access',
      desc: 'We coordinate private workshop calendars, firing schedules, and micro-climate windows without tourist crowd friction.',
    },
  },
  {
    num: '04',
    zh: {
      title: '携带田野档案成行并沉淀记录',
      desc: '出发前交付随身《田野测绘册》，归来后汇总成员样本照片、釉料试片与草图，印制成册供团队长久留存。',
    },
    en: {
      title: 'Field Dispatch & Bound Archive',
      desc: 'Travel with a printed architectural fieldbook and return with compiled site drawings, material notes, and group logs.',
    },
  },
];

const I18N = {
  zh: {
    'nav.hub': '← 返回合集',
    'nav.brand': '经纬行研所 MERIDIAN',
    'nav.disciplines': '考察学科',
    'nav.expeditions': '当季路线',
    'nav.destinations': '坐标档案',
    'nav.journal': '田野手记',
    'nav.cta': '定制考察行程',
    'hero.kicker': '自 2012 年起深耕建筑、工艺与自然田野现场 · 36 条非公开路线',
    'hero.titleLead': '越过观光手册，走进',
    'hero.titleAccent': '真实的田野现场',
    'hero.subtitle': '由在地建筑学者、工艺传人与地质研究者带队：每团不超过 10 人，推开不对外开放的木构工坊、古龙窑口与冰川研究站。',
    'hero.searchBtn': '检索路线',
    'cat.kicker': '01 · 五大研究光谱',
    'cat.titleLead': '选择最契合你视角的',
    'cat.titleAccent': '观察尺度',
    'cat.viewAll': '显示全部学科路线',
    'promise.lead': '我们不贩卖打卡景点，而是组织能陪伴你多年的',
    'promise.accent': '空间与物质记忆',
    'promise.p1t': '在地建筑学者领队',
    'promise.p1d': '由一线执业建筑师、高校田野研究员或非遗策展人全程伴随讲解与测绘。',
    'promise.p2t': '10 人上限深度小团',
    'promise.p2d': '确保每座私宅庭院、窑场炉前与研究所空间都保留安静的观察氛围。',
    'promise.p3t': '完全按需定制排期',
    'promise.p3d': '支持设计事务所团建包团、个人课题驻留与跨国采样许可代办。',
    'promise.p4t': '48+ 非公开现场准入',
    'promise.p4d': '十二年建立的匠人信任网络，进入常规旅行社无法预约的工坊与档案库。',
    'exp.kicker': '02 · 精选田野考察路线',
    'exp.titleLead': '为不同学科好奇心打磨的',
    'exp.titleAccent': '深度行程档案',
    'dest.kicker': '03 · 季节窗口与坐标档案',
    'dest.titleLead': '本季最佳踏勘',
    'dest.titleAccent': '地理切片',
    'plan.kicker': '04 · 我们如何共创一次考察',
    'plan.titleLead': '四步完成一次',
    'plan.titleAccent': '定制田野出行',
    'num.n1t': '同行研究者与设计师',
    'num.n1d': '来自建筑事务所、独立出版室与高校实验室',
    'num.n2t': '自主测绘主题线路',
    'num.n2d': '覆盖东亚木构、北欧地质与地中海夯土聚落',
    'num.n3t': '在地工坊协作积累',
    'num.n3d': '自 2012 年起维持一手匠人拜访与测绘档案',
    'num.n4t': '二次再行率',
    'num.n4d': '绝大多数成员每年随季节再次加入新坐标',
    'story.kicker': '05 · 同行者回响与田野手记',
    'story.titleLead': '从现场带回工作室的',
    'story.titleAccent': '长期回声',
    'story.rating': '4.9 / 5.0 · 基于 1,280+ 条同行学者手写评语',
    'story.s1': '“在京都町屋梁架维修工地上，随队教授带着我们用卡尺实测百年桧木暗榫公差，回来后直接改写了我自己的展陈节点设计。”',
    'story.a1': '林致远 · 上海主创建筑师',
    'story.r1': '京都木构与町屋修缮线',
    'story.s2': '“冰岛玄武岩海岸的气象窗口极短。领队算准潮汐与低云缝隙把我们带进极地混凝土观测亭，拍到了此生难忘的光影断面。”',
    'story.a2': '沈墨 · 空间摄影师',
    'story.r2': '冰岛南岸地质建筑线',
    'story.s3': '“不是走马观花买瓷器，而是跟着老师傅一起上山采原矿瓷石、记录 1280 度柴窑气氛曲线，甚至拿到了烧成的釉料试片集。”',
    'story.a3': '顾清晏 · 工业材质设计师',
    'story.r3': '景德镇古龙窑釉料驻留',
    'cta.kicker': '2026 春夏田野档案开放预约',
    'cta.titleLead': '整座地球的构造现场，正等待你的',
    'cta.titleAccent': '亲自抵达',
    'cta.desc': '告诉我们你偏好的材质、地理坐标或团队人数，我们的研究员会在 24 小时内回传一份可落地的定制踏勘提案。',
    'cta.f1': '✓ 含工坊准入与学者译介',
    'cta.f2': '✓ 附赠随行田野测绘手册',
    'cta.f3': '✓ 支持事务所对公票据',
    'form.name': '姓名或机构名称',
    'form.contact': '邮箱或微信',
    'form.brief': '期望目的地、人数与关注方向',
    'form.submit': '提交田野行程定制需求',
    'footer.note': '基于 Travelio 视觉体系重构的建筑与手艺田野研学平台',
  },
  en: {
    'nav.hub': '← Back to Hub',
    'nav.brand': 'MERIDIAN FIELD',
    'nav.disciplines': 'Disciplines',
    'nav.expeditions': 'Expeditions',
    'nav.destinations': 'Coordinates',
    'nav.journal': 'Field Notes',
    'nav.cta': 'Plan a Study Trip',
    'hero.kicker': 'Field Architecture, Craft & Geo-Ecology Since 2012 · 36 Private Routes',
    'hero.titleLead': 'Go beyond tourism into ',
    'hero.titleAccent': 'living craft sites',
    'hero.subtitle': 'Scholar-led expeditions capped at 10 seats—unlocking private timber workshops, dragon kilns, and subarctic geology stations.',
    'hero.searchBtn': 'Search Routes',
    'cat.kicker': '01 · Five Study Lenses',
    'cat.titleLead': 'Discover field routes that match your ',
    'cat.titleAccent': 'curiosity',
    'cat.viewAll': 'View All Disciplines',
    'promise.lead': 'We don’t sell checklists—we craft field journeys that stay in your ',
    'promise.accent': 'studio practice',
    'promise.p1t': 'Scholar-Led Fieldwork',
    'promise.p1d': 'Guided by practicing architects, conservationists, and geologists rather than script-reading tour leaders.',
    'promise.p2t': '10-Scholar Group Cap',
    'promise.p2d': 'Intimate cohorts preserve quiet observation inside private courtyards and active craft studios.',
    'promise.p3t': 'Custom Studio Charters',
    'promise.p3d': 'Tailored firm retreats, university fellowships, and custom material sampling logistics.',
    'promise.p4t': '48+ Private Access Sites',
    'promise.p4d': 'Twelve years of artisan relationships opening workshops closed to general agencies.',
    'exp.kicker': '02 · Curated Expeditions',
    'exp.titleLead': 'Field itineraries built for ',
    'exp.titleAccent': 'deep observation',
    'dest.kicker': '03 · Seasonal Coordinates',
    'dest.titleLead': 'Top field regions ',
    'dest.titleAccent': 'this season',
    'plan.kicker': '04 · How We Co-Design',
    'plan.titleLead': 'Four steps to your ',
    'plan.titleAccent': 'custom expedition',
    'num.n1t': 'Field Scholars',
    'num.n1d': 'Architects, industrial designers & editors worldwide',
    'num.n2t': 'Curated Field Routes',
    'num.n2d': 'Spanning East Asian timber, basalt coasts & earth architecture',
    'num.n3t': 'Years of Craft Ties',
    'num.n3d': 'Direct studio & archive access built since 2012',
    'num.n4t': 'Repeat Cohort Rate',
    'num.n4d': 'Most participants return each season for a new coordinate',
    'story.kicker': '05 · Scholar Reflections',
    'story.titleLead': 'Notes that return to the ',
    'story.titleAccent': 'drafting table',
    'story.rating': '4.9 / 5.0 · Based on 1,280+ participant logs',
    'story.s1': '“Measuring centuries-old hinoki blind-mortise tolerances inside a live Kyoto machiya renovation permanently reshaped how I detail joinery.”',
    'story.a1': 'Lin Zhiyuan · Principal Architect, Shanghai',
    'story.r1': 'Kyoto Timber Joinery Cohort',
    'story.s2': '“With a tiny meteorological window on Iceland’s basalt coast, our scholar timed low tides perfectly at the raw concrete field pavilion.”',
    'story.a2': 'Shen Mo · Architectural Photographer',
    'story.r2': 'South Iceland Geology Route',
    'story.s3': '“Not a gift-shop porcelain tour—we prospected raw kaolin clay, logged a 1280°C wood firing curve, and brought home tested celadon glaze tiles.”',
    'story.a3': 'Gu Qingyan · Material Designer',
    'story.r3': 'Jingdezhen Dragon Kiln Residency',
    'cta.kicker': '2026 Field Calendar Now Open',
    'cta.titleLead': 'The built and geological world is waiting to be ',
    'cta.titleAccent': 'measured',
    'cta.desc': 'Share your preferred material discipline, dates, or studio cohort size and receive a custom briefing within 24 hours.',
    'cta.f1': '✓ Private studio permits & translation',
    'cta.f2': '✓ Printed architectural fieldbook included',
    'cta.f3': '✓ Institutional & firm invoicing',
    'form.name': 'Name or Studio',
    'form.contact': 'Email or WeChat',
    'form.brief': 'Destination, Cohort Size & Focus',
    'form.submit': 'Request Custom Study Proposal',
    'footer.note': 'Cross-domain field architecture & craft study platform diverging from Travelio',
  },
};

let lang = 'zh';
let activeCat = 'all';
let searchQuery = '';
let activeDestId = 'jp';
let activePlanIdx = 0;

function renderFallbackSvg(motif) {
  if (motif === 'swiss') {
    return `
      <svg viewBox="0 0 400 300" class="h-full w-full bg-[#e6edf5]" aria-hidden="true">
        <rect x="40" y="70" width="320" height="170" fill="#cdd8e6" stroke="#1a1a17" stroke-width="2" />
        <line x1="40" y1="126" x2="360" y2="126" stroke="#1a1a17" stroke-width="1.5" stroke-dasharray="6 4" />
        <line x1="40" y1="182" x2="360" y2="182" stroke="#1a1a17" stroke-width="1.5" />
        <rect x="155" y="130" width="90" height="110" fill="#1a1a17" />
        <text x="52" y="54" fill="#1a1a17" font-family="monospace" font-size="13">VALS GNEISS // ELEV. +1250M</text>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 400 300" class="h-full w-full bg-[#e7efe6]" aria-hidden="true">
      <path d="M20 240 Q 110 120, 200 185 T 380 110" fill="none" stroke="#1a1a17" stroke-width="2.5" />
      <path d="M20 265 Q 130 165, 220 215 T 380 155" fill="none" stroke="#5e5e5e" stroke-width="1.5" stroke-dasharray="5 4" />
      <circle cx="200" cy="185" r="5" fill="#fa8f21" stroke="#1a1a17" stroke-width="2" />
      <text x="36" y="48" fill="#1a1a17" font-family="monospace" font-size="13">GAOLIGONG BIOME // 2400M</text>
    </svg>
  `;
}

function renderCategories() {
  const el = document.getElementById('categoryTiles');
  if (!el) return;
  const isZh = lang === 'zh';

  el.innerHTML = CATEGORIES.map((c) => {
    const active = activeCat === c.id;
    const copy = isZh ? c.zh : c.en;
    return `
      <button
        type="button"
        data-cat="${c.id}"
        style="background-color: ${c.bg};"
        class="tr-cat-tile flex cursor-pointer flex-col justify-between rounded-[20px] border-2 p-5 text-left ${
          active ? 'border-[var(--tr-ink)] shadow-md' : 'border-transparent hover:border-[var(--tr-border-strong)]'
        }"
      >
        <span class="font-mono-tr text-[11px] font-semibold text-[var(--tr-ink-muted)]">${copy.count}</span>
        <div class="mt-6">
          <h3 class="text-lg font-extrabold text-[var(--tr-ink)]">${copy.title}</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-[var(--tr-ink-muted)]">${copy.desc}</p>
        </div>
      </button>
    `;
  }).join('');

  el.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = activeCat === btn.dataset.cat ? 'all' : btn.dataset.cat;
      renderCategories();
      renderExpeditions();
    });
  });
}

function renderExpeditions() {
  const grid = document.getElementById('expeditionGrid');
  const statusEl = document.getElementById('expFilterStatus');
  if (!grid) return;
  const isZh = lang === 'zh';

  const q = searchQuery.trim().toLowerCase();
  const list = EXPEDITIONS.filter((e) => {
    const catOk = activeCat === 'all' || e.cat === activeCat;
    if (!catOk) return false;
    if (!q) return true;
    const blob = `${e.zh.title} ${e.zh.summary} ${e.zh.badge} ${e.en.title} ${e.en.summary} ${e.en.badge}`.toLowerCase();
    return blob.includes(q);
  });

  if (statusEl) {
    statusEl.textContent = isZh ? `当前显示 ${list.length} 条考察路线` : `Showing ${list.length} field expeditions`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full rounded-[20px] border border-dashed border-[var(--tr-border-strong)] py-16 text-center text-sm text-[var(--tr-ink-muted)]">
        ${isZh ? '未找到匹配该关键词的田野路线，请尝试清空检索或切换学科。' : 'No expeditions match your search. Reset filters to view all.'}
      </div>
    `;
    return;
  }

  grid.innerHTML = list
    .map((exp) => {
      const c = isZh ? exp.zh : exp.en;
      const price = isZh ? exp.priceZh : exp.priceEn;
      const days = isZh ? exp.daysZh : exp.daysEn;
      const mediaHtml = exp.image
        ? `<img src="${exp.image}" alt="${c.title}" referrerpolicy="no-referrer" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />`
        : renderFallbackSvg(exp.svgMotif);

      return `
        <article class="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--tr-border)] bg-white">
          <div>
            <div class="aspect-[4/3] w-full overflow-hidden bg-[var(--tr-surface)]">
              ${mediaHtml}
            </div>
            <div class="p-6">
              <div class="flex items-center justify-between text-xs font-mono-tr text-[var(--tr-ink-muted)]">
                <span class="font-semibold text-[#c45c11]">${c.badge}</span>
                <span>${days}</span>
              </div>
              <h3 class="mt-2.5 text-lg font-extrabold leading-snug text-[var(--tr-ink)]">${c.title}</h3>
              <p class="mt-2 text-xs leading-relaxed text-[var(--tr-ink-muted)]">${c.summary}</p>
            </div>
          </div>
          <div class="flex items-center justify-between border-t border-[var(--tr-border)] px-6 py-4">
            <div>
              <strong class="font-mono-tr text-base font-extrabold text-[var(--tr-ink)]">${price}</strong>
              <span class="text-xs text-[var(--tr-ink-muted)]">${isZh ? ' /位' : ' /scholar'}</span>
            </div>
            <button
              type="button"
              data-open-exp="${exp.id}"
              class="cursor-pointer text-xs font-bold text-[var(--tr-ink)] hover:text-[#c45c11]"
            >
              ${isZh ? '查看逐日课表与席位 →' : 'Syllabus & Seats →'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-open-exp]').forEach((btn) => {
    btn.addEventListener('click', () => openExpeditionModal(btn.dataset.openExp));
  });
}

function renderDestinations() {
  const tabsEl = document.getElementById('destTabs');
  const boxEl = document.getElementById('destShowcase');
  if (!tabsEl || !boxEl) return;
  const isZh = lang === 'zh';

  tabsEl.innerHTML = DESTINATIONS.map((d) => {
    const active = d.id === activeDestId;
    return `
      <button
        type="button"
        data-dest="${d.id}"
        role="tab"
        aria-selected="${active}"
        class="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
          active
            ? 'border-[var(--tr-ink)] bg-[var(--tr-ink)] text-white'
            : 'border-[var(--tr-border-strong)] bg-white text-[var(--tr-ink-muted)] hover:text-[var(--tr-ink)]'
        }"
      >
        ${isZh ? d.tabZh : d.tabEn}
      </button>
    `;
  }).join('');

  const cur = DESTINATIONS.find((d) => d.id === activeDestId) ?? DESTINATIONS[0];
  boxEl.innerHTML = `
    <div class="aspect-[4/3] overflow-hidden rounded-[16px] bg-[var(--tr-surface)] lg:col-span-6">
      <img src="${cur.image}" alt="${isZh ? cur.titleZh : cur.titleEn}" referrerpolicy="no-referrer" class="h-full w-full object-cover" />
    </div>
    <div class="flex flex-col justify-center lg:col-span-6">
      <p class="font-mono-tr text-xs font-semibold text-[#c45c11]">${isZh ? cur.regionZh : cur.regionEn}</p>
      <h3 class="mt-2 text-3xl font-extrabold text-[var(--tr-ink)]">${isZh ? cur.titleZh : cur.titleEn}</h3>
      <p class="mt-4 text-sm leading-relaxed text-[var(--tr-ink-muted)]">${isZh ? cur.descZh : cur.descEn}</p>
      <div class="mt-7 flex flex-wrap gap-3">
        <button type="button" data-filter-from-dest="${cur.filterCat}" class="tr-btn-dark cursor-pointer px-5 py-2.5 text-xs">
          ${isZh ? '筛选该地对应路线 →' : 'Filter Regional Routes →'}
        </button>
      </div>
    </div>
  `;

  tabsEl.querySelectorAll('[data-dest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDestId = btn.dataset.dest;
      renderDestinations();
    });
  });

  boxEl.querySelector('[data-filter-from-dest]')?.addEventListener('click', (e) => {
    activeCat = e.currentTarget.dataset.filterFromDest;
    renderCategories();
    renderExpeditions();
    document.getElementById('expeditions')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function renderPlanSteps() {
  const btnsEl = document.getElementById('planStepBtns');
  const boxEl = document.getElementById('planStepContent');
  if (!btnsEl || !boxEl) return;
  const isZh = lang === 'zh';

  btnsEl.innerHTML = PLAN_STEPS.map((s, i) => {
    const active = i === activePlanIdx;
    return `
      <button
        type="button"
        data-pstep="${i}"
        role="tab"
        aria-selected="${active}"
        class="font-mono-tr cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
          active
            ? 'border-[var(--tr-ink)] bg-[var(--tr-ink)] text-white'
            : 'border-[var(--tr-border-strong)] bg-white text-[var(--tr-ink-muted)] hover:text-[var(--tr-ink)]'
        }"
      >
        ${s.num}
      </button>
    `;
  }).join('');

  const cur = PLAN_STEPS[activePlanIdx];
  const copy = isZh ? cur.zh : cur.en;
  boxEl.innerHTML = `
    <span class="font-mono-tr text-xs font-bold text-[#c45c11]">STEP ${cur.num}</span>
    <h3 class="mt-1.5 text-xl font-extrabold text-[var(--tr-ink)]">${copy.title}</h3>
    <p class="mt-2.5 text-sm leading-relaxed text-[var(--tr-ink-muted)]">${copy.desc}</p>
  `;

  btnsEl.querySelectorAll('[data-pstep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePlanIdx = Number(btn.dataset.pstep);
      renderPlanSteps();
    });
  });
}

function openExpeditionModal(expId) {
  const modal = document.getElementById('expeditionModal');
  const exp = EXPEDITIONS.find((e) => e.id === expId);
  if (!modal || !exp) return;
  const isZh = lang === 'zh';
  const c = isZh ? exp.zh : exp.en;
  const days = isZh ? exp.daysZh : exp.daysEn;

  document.getElementById('modalDiscipline').textContent = `${c.badge} · ${days}`;
  document.getElementById('modalTitle').textContent = c.title;

  let seats = 2;
  const bodyEl = document.getElementById('modalBody');
  const updateBody = () => {
    const total = exp.priceNum * seats;
    const totalStr = isZh ? `¥${total.toLocaleString()}` : `$${Math.round(total / 7.1).toLocaleString()}`;

    bodyEl.innerHTML = `
      <p class="text-sm leading-relaxed text-[var(--tr-ink-muted)]">${c.summary}</p>
      <div class="rounded-[16px] bg-[var(--tr-surface)] p-5">
        <p class="font-mono-tr text-xs font-bold text-[var(--tr-ink)]">${isZh ? '逐日田野考察课表' : 'Day-by-Day Field Syllabus'}</p>
        <ul class="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--tr-ink)]">
          ${c.syllabus.map((item) => `<li class="border-b border-[var(--tr-border)] pb-2 last:border-b-0 last:pb-0">${item}</li>`).join('')}
        </ul>
      </div>

      <div class="rounded-[16px] border border-[var(--tr-border-strong)] p-5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-[var(--tr-ink)]">${isZh ? '同行席位人数（限 10 人/团）' : 'Scholar Seats (Max 10)'}</span>
          <div class="flex items-center gap-3">
            <button type="button" id="seatMinus" class="h-7 w-7 cursor-pointer rounded-full border border-[var(--tr-border-strong)] text-sm font-bold hover:bg-[var(--tr-surface)]">-</button>
            <strong class="font-mono-tr text-sm font-bold">${seats}</strong>
            <button type="button" id="seatPlus" class="h-7 w-7 cursor-pointer rounded-full border border-[var(--tr-border-strong)] text-sm font-bold hover:bg-[var(--tr-surface)]">+</button>
          </div>
        </div>
        <div class="mt-4 flex items-baseline justify-between border-t border-[var(--tr-border)] pt-3">
          <span class="text-xs text-[var(--tr-ink-muted)]">${isZh ? '预估小团费用合计' : 'Estimated Cohort Total'}</span>
          <strong class="font-mono-tr text-xl font-extrabold text-[#c45c11]">${totalStr}</strong>
        </div>
        <button type="button" id="modalReserveBtn" class="tr-btn-dark mt-4 w-full cursor-pointer py-3 text-xs">
          ${isZh ? '带上此路线去定制预约 →' : 'Carry Route to Custom Proposal →'}
        </button>
      </div>
    `;

    document.getElementById('seatMinus').onclick = () => {
      seats = Math.max(1, seats - 1);
      updateBody();
    };
    document.getElementById('seatPlus').onclick = () => {
      seats = Math.min(8, seats + 1);
      updateBody();
    };
    document.getElementById('modalReserveBtn').onclick = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      const briefEl = document.getElementById('tBrief');
      if (briefEl) {
        briefEl.value = isZh
          ? `希望咨询路线：《${c.title}》，同行人数 ${seats} 位。`
          : `Inquiring about "${c.title}" for ${seats} scholar seats.`;
      }
      document.getElementById('custom-plan')?.scrollIntoView({ behavior: 'smooth' });
    };
  };

  updateBody();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

document.getElementById('modalClose')?.addEventListener('click', () => {
  const modal = document.getElementById('expeditionModal');
  modal?.classList.add('hidden');
  modal?.classList.remove('flex');
});

document.getElementById('expeditionModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.add('hidden');
    e.currentTarget.classList.remove('flex');
  }
});

function applyLanguage() {
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });
  const searchIn = document.getElementById('heroSearchInput');
  if (searchIn) {
    searchIn.placeholder =
      lang === 'zh'
        ? '搜索目的地、建筑或工艺关键词（如 京都 / 柴窑 / 冰岛）…'
        : 'Search destinations, timber, kilns, or basalt routes…';
  }
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'zh' ? 'EN' : '中文';

  renderCategories();
  renderExpeditions();
  renderDestinations();
  renderPlanSteps();
}

document.getElementById('langToggle')?.addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  applyLanguage();
});

document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
  activeCat = 'all';
  searchQuery = '';
  const searchIn = document.getElementById('heroSearchInput');
  if (searchIn) searchIn.value = '';
  renderCategories();
  renderExpeditions();
});

document.getElementById('heroSearchInput')?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderExpeditions();
});

document.getElementById('heroSearchForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('expeditions')?.scrollIntoView({ behavior: 'smooth' });
});

const inquiryForm = document.getElementById('customInquiryForm');
const inquiryFeedback = document.getElementById('inquiryFeedback');
inquiryForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const isZh = lang === 'zh';
  const name = document.getElementById('tName')?.value.trim();
  const contact = document.getElementById('tContact')?.value.trim();
  const brief = document.getElementById('tBrief')?.value.trim();

  if (!name || !contact || !brief) {
    if (inquiryFeedback) {
      inquiryFeedback.style.color = '#ffdfcd';
      inquiryFeedback.textContent = isZh
        ? '请完整填写称呼、联系方式以及期望考察方向。'
        : 'Please fill in your name, contact, and study brief.';
    }
    return;
  }

  if (inquiryFeedback) {
    inquiryFeedback.style.color = '#d2e6f6';
    const refId = `MF-${Math.floor(1000 + Math.random() * 9000)}`;
    inquiryFeedback.textContent = isZh
      ? `✓ 定制提案已登记（档号 ${refId}），学术领队将于 24 小时内通过 ${contact} 与您核对工坊排期。`
      : `✓ Brief ${refId} received. Field scholar will reply via ${contact} within 24h.`;
  }
  inquiryForm.reset();
});

applyLanguage();
