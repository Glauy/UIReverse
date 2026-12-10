/* ==========================================================================
   SHIYING 拾影集 (Good Garms Divergence) — Interactive Controller
   Implements:
   - Opposing continuous 3:4 portrait hero loops (move-up / move-down)
   - Horizontal showcase strip with dual-image hover crossfade (img1 <-> img2)
   - Category pill-cloud with live item superscript counts & instant filtering
   - Portrait session & archival print specifier drawer (film stock / frame size)
   - Live Collection Bag (选片清单) drawer with quantity control & budget summary
   - Darkroom monograph article reader & Transparency FAQ 0fr -> 1fr accordion
   - Full bilingual support (zh-CN / EN), zero Western imagery
   ========================================================================== */

(() => {
  const I18N = {
    zh: {
      'brand.name': '拾影集 SHIYING',
      'nav.why': '选片准则',
      'nav.newIn': '本月新档与版画',
      'nav.cats': '按画幅与主题浏览',
      'nav.articles': '暗房志',
      'nav.faqs': '透明准则 FAQ',
      'nav.bag': '选片清单',
      'nav.menu': '目录',
      'hero.kicker': '严选全国 28 间独立人像暗房 · 拒绝影楼流水线',
      'hero.t1': '留存真实且',
      'hero.t2': '不过时的',
      'hero.t3': '东方日常影像',
      'hero.sub': '不用在海量同质化探店账号里苦苦筛图。我们把坚持 120 中画幅胶片实拍、手工银盐暗房印相与棉浆无酸装裱的独立摄影师及典藏版画聚合在一起，明码标价、底片可读。',
      'hero.cta1': '挑选档期与版画 →',
      'hero.cta2': '了解严选标准',
      'why.q': '为什么选',
      'why.brand': '拾影集？',
      'why.c1.t': '独立好摄影师都在这里',
      'why.c1.d': '筛选拒绝磨皮液化、坚持自然天光与胶片真实颗粒度的本土肖像工作室，让十年后翻看依然认得出当时的自己。',
      'why.c2.t': '每一张相纸与药水可溯源',
      'why.c2.d': '所有写真套系与限量挂画均标明拍摄机位（120 / 4×5）、胶卷型号与无酸纯棉相纸规格，悬停即可预检接触印相底片条。',
      'why.c3.t': '告别盲盒沟通与隐形加选',
      'why.c3.d': '我们提前审核完出片稳定性、底片全送比率及实体装裱细节，您只需挑选顺眼的质感，一口价直接锁定档期。',
      'newin.kicker': 'NEW IN · 本月上新企划',
      'newin.h': '严选自城市胡同与江南园林',
      'newin.btn': '浏览全部分类 ↓',
      'cats.t1': '按',
      'cats.t2': '影像质感',
      'cats.t3': '筛选全部作品',
      'cats.sub': '点击任意带件数标牌的分类胶囊，即时过滤下方人像档期与可购入艺术微喷版画（悬停卡片可翻看底片与暗房细节）。',
      'how.kicker': 'QUALITY OVER QUANTITY · HOW IT WORKS',
      'how.h1': '宁缺毋滥 · 三步定格',
      'how.h2': '值得传承的影像',
      'how.s1.t': '选定光影语言，不赌摄影师手感',
      'how.s1.d': '按人像气质、建筑庭院或家庭松弛感筛选作品集，每套均标明实际使用机身与冲洗暗房，样片即成片下限。',
      'how.s2.t': '细查银盐相纸与全底片交付标准',
      'how.s2.d': '所有写真档期默认赠送全部已校色数字底片与接触印相索引单；版画收藏附摄影师铅笔亲签编号证书。',
      'how.s3.t': '消费向好：5% 平台佣金反哺老暗房保育',
      'how.s3.d': '拾影集每季从平台撮合营收中拨出 5%，定向资助独立社区黑房设备维护及老式胶片机修缮工坊。',
      'art.kicker': 'ARTICLES · 暗房读物',
      'art.h': '关于胶片、相纸与自然人像的手记',
      'quote.kicker': '真实预约者回访 · WHAT PEOPLE ARE SAYING',
      'quote.body': '“一直想拍一套不带影楼塑料感、能摆在家里书架二十年的周年纪念像，在拾影集五分钟就定好了苏州水廊的 120 胶片档期，连接触印相小样都舍不得收进盒子里。”',
      'quote.author': '— 沈知微 & 周序 · 上海建筑师夫妇',
      'faq.kicker': 'TRANSPARENCY IS VITAL',
      'faq.h': '预约与购买前最关心的透明问答',
      'news.h': '接收稀缺暗房档期与新锐作品 👌',
      'news.sub': '不发广告推送，仅在换季摄影师档期开启及新棉浆版画限量上架时轻声提醒（支持随时退订）。',
      'news.ph': '输入常用电子邮箱...',
      'news.btn': '订阅档期通讯',
      'footer.about': '立足上海、北京与杭州的中文独立影像与典藏版画策展选品站。让每次按动快门都经得起时间审视。',
      'footer.c1': '探索板块',
      'footer.c2': '工艺保证',
      'footer.c3': '策展联络',
      'footer.report': '查看逆向分析报告 →',
      'footer.copy': '© 2026 SHIYING 拾影集 · 严选东方银盐人像与艺术微喷版画',
      'footer.origin': '灵感结构逆向研究自 Good Garms · 仅展示本土东亚创作影像'
    },
    en: {
      'brand.name': 'SHIYING COLLECTIVE',
      'nav.why': 'Criteria',
      'nav.newIn': 'New Sessions & Prints',
      'nav.cats': 'Categories',
      'nav.articles': 'Darkroom Journal',
      'nav.faqs': 'Transparency FAQ',
      'nav.bag': 'Selection Bag',
      'nav.menu': 'Menu',
      'hero.kicker': 'Curated Across 28 Chinese Analog Portrait Darkrooms · Zero Retouch Cliché',
      'hero.t1': 'Timeless East Asian',
      'hero.t2': 'Analog',
      'hero.t3': 'Portraits & Prints',
      'hero.sub': 'Skip cookie-cutter chain studios. We bring together independent Chinese medium-format portraitists, silver gelatin printers, and cotton-rag fine art prints with full film provenance.',
      'hero.cta1': 'Browse Sessions & Prints →',
      'hero.cta2': 'How We Curate',
      'why.q': 'Why',
      'why.brand': 'SHIYING?',
      'why.c1.t': 'Independent Chinese Portraitists',
      'why.c1.d': 'Handpicked photographers shooting natural daylight and honest 120 film skin tones—built to age gracefully for decades.',
      'why.c2.t': 'Traceable Film & Archival Paper',
      'why.c2.d': 'Every session and wall print discloses camera format, film stock, and archival rag paper. Hover any item to inspect its darkroom contact sheet.',
      'why.c3.t': 'Upfront Pricing, Zero Upsells',
      'why.c3.d': 'Full calibrated digital negatives included by default—no hidden extra-photo fees after the shoot.',
      'newin.kicker': 'NEW IN · CURATED THIS MONTH',
      'newin.h': 'From Quiet Courtyards to Darkrooms',
      'newin.btn': 'Browse All Categories ↓',
      'cats.t1': 'Shop by',
      'cats.t2': 'Tactile Format',
      'cats.t3': '& Tone',
      'cats.sub': 'Select any category pill below to filter portrait bookings and walnut-framed cotton prints (hover cards to crossfade film contact proof).',
      'how.kicker': 'QUALITY OVER QUANTITY · HOW IT WORKS',
      'how.h1': 'Honest craft in',
      'how.h2': 'three clear steps',
      'how.s1.t': 'Choose daylight language over trendy filters',
      'how.s1.d': 'Browse by courtyard, studio window, or heirloom family format—each session states exact camera & lab chemistry.',
      'how.s2.t': 'Inspect silver contact sheets before booking',
      'how.s2.d': 'Every portrait session ships all color-calibrated scans plus contact proof strips; framed prints carry signed numbering.',
      'how.s3.t': '5% pledged to community darkroom preservation',
      'how.s3.d': 'Each quarter we channel 5% of platform commission directly to neighborhood film repairers and analog darkroom co-ops.',
      'art.kicker': 'ARTICLES · DARKROOM NOTES',
      'art.h': 'Essays on Film Stock, Paper & Unhurried Portraits',
      'quote.kicker': 'WHAT COLLECTORS & SITTERS SAY',
      'quote.body': '“We wanted an anniversary portrait that wouldn’t feel dated in twenty years. Within five minutes on SHIYING we booked a 120 film Suzhou veranda session—even the silver contact strip sits framed on our desk.”',
      'quote.author': '— Shen Zhiwei & Zhou Xu · Architects, Shanghai',
      'faq.kicker': 'TRANSPARENCY IS VITAL',
      'faq.h': 'How curation, prints, and bookings stay honest',
      'news.h': 'Get the seasonal studio openings 👌',
      'news.sub': 'No clutter or spam—only quarterly notes when portraitists open slots or signed editions drop.',
      'news.ph': 'Enter your email address...',
      'news.btn': 'Join Field Dispatch',
      'footer.about': 'Curated East Asian analog portrait bookings and museum-grade archival editions across Shanghai, Beijing, and Hangzhou.',
      'footer.c1': 'Explore',
      'footer.c2': 'Standards',
      'footer.c3': 'Curator Desk',
      'footer.report': 'Read Reverse-Engineering Report →',
      'footer.copy': '© 2026 SHIYING COLLECTIVE · Analog Portraits & Fine Art Prints',
      'footer.origin': 'Structural UX/UI study inspired by Good Garms · Exclusively East Asian aesthetics'
    }
  };

  const HERO_LOOP_ITEMS = [
    { img: '/src/assets/images/shiying_courtyard_portrait_a_1796924344404.jpg', capZh: '松影白墙 · 120 胶片', capEn: 'Courtyard · 120 Film' },
    { img: '/src/assets/images/shiying_darkroom_prints_1796924342540.jpg', capZh: '银盐接触印相小样', capEn: 'Silver Contact Proof' },
    { img: '/src/assets/images/shiying_tea_couple_portrait_1796924344102.jpg', capZh: '江南水廊 · 双人肖像', capEn: 'Veranda · Couple' },
    { img: '/src/assets/images/shiying_studio_portrait_b_1796924344868.jpg', capZh: '南窗日光 · 人文男像', capEn: 'Window · Portrait' }
  ];

  const PRODUCTS = [
    {
      id: 'courtyard-120',
      cat: 'portrait',
      isNew: true,
      img1: '/src/assets/images/shiying_courtyard_portrait_a_1796924344404.jpg',
      img2: '/src/assets/images/shiying_darkroom_prints_1796924342540.jpg',
      studioZh: '林溪暗房 · 杭州 / 北京',
      studioEn: 'Linxi Darkroom · Hangzhou',
      titleZh: '素壁竹影 120 中画幅单人肖像档期',
      titleEn: 'Sunlit Courtyard 120 Film Solo Portrait',
      priceCNY: 1880,
      priceUSD: 265,
      filmSpecZh: '哈苏 500C/M · Kodak Portra 400（含 2 卷 24 格精调底片）',
      filmSpecEn: 'Hasselblad 500C/M · Portra 400 (24 calibrated frames)',
      variantsZh: ['单人午后 2h 拍摄 + 接触印相单', '加购：8 寸手工银盐放大装裱版'],
      variantsEn: ['Solo 2h Session + Contact Sheet', 'Add 8x10 Hand-Printed Darkroom Frame']
    },
    {
      id: 'window-portrait',
      cat: 'studio',
      isNew: true,
      img1: '/src/assets/images/shiying_studio_portrait_b_1796924344868.jpg',
      img2: '/src/assets/images/shiying_analog_camera_1796924345116.jpg',
      studioZh: '木格光室 · 上海静安',
      studioEn: 'Timber Light Studio · Shanghai',
      titleZh: '南窗木格自然光人文肖像与著作人档案',
      titleEn: 'Window Daylight Humanist Portrait Session',
      priceCNY: 2150,
      priceUSD: 298,
      filmSpecZh: 'Rolleiflex 2.8F 双反 · Ilford HP5 黑白 + 彩色双修底',
      filmSpecEn: 'Rolleiflex 2.8F TLR · Ilford HP5 + Portra dual pack',
      variantsZh: ['自然光棚拍 2h · 含黑白/彩色双套片', '加购：作家/主理人印刷物料肖像授权'],
      variantsEn: ['Studio 2h · B&W + Color Negative', 'Add Editorial Print Licensing']
    },
    {
      id: 'veranda-couple',
      cat: 'family',
      isNew: false,
      img1: '/src/assets/images/shiying_tea_couple_portrait_1796924344102.jpg',
      img2: '/src/assets/images/shiying_darkroom_prints_1796924342540.jpg',
      studioZh: '山外庭院 · 苏州平江',
      studioEn: 'Shanwai Courtyard · Suzhou',
      titleZh: '江南水廊晨茶 · 双人与小家庭松弛感纪实',
      titleEn: 'Jiangnan Tea Veranda · Couple & Family Film Session',
      priceCNY: 2680,
      priceUSD: 375,
      filmSpecZh: 'Pentax 67 · Kodak Portra 160（含全部 30 格数字底片 + 亚麻线装小样册）',
      filmSpecEn: 'Pentax 67 · Portra 160 (30 frames + handmade linen proof book)',
      variantsZh: ['双人/三口之家 2.5h 实拍 + 亚麻手账册', '加购：双亲金婚 3 代全家福扩拍档'],
      variantsEn: ['Couple / Small Family + Linen Proof Book', 'Add Extended Multi-Generation Slot']
    },
    {
      id: 'karst-print-set',
      cat: 'print',
      isNew: true,
      img1: '/src/assets/images/shiying_ceramic_frames_1796924344912.jpg',
      img2: '/src/assets/images/shiying_analog_camera_1796924345116.jpg',
      studioZh: '栖山版画工坊 · 桂林 / 丽江',
      studioEn: 'Qishan Print Workshop · Guilin',
      titleZh: '漓江烟岚与寒松静湖 · 308g 纯棉无酸艺术微喷双联框',
      titleEn: 'Misty Karst & Calm Pine Lake · 308g Cotton-Rag Framed Diptych',
      priceCNY: 980,
      priceUSD: 138,
      filmSpecZh: 'Hahnemühle Photo Rag 308g + 北美浅胡桃木低反射博物馆玻璃框',
      filmSpecEn: 'Hahnemühle 308g Cotton Rag + Pale Walnut UV Glass Frame',
      variantsZh: ['单幅 40×50cm 浅胡桃木框', '双联整组收藏套装（立减 ¥180）'],
      variantsEn: ['Single 40×50cm Walnut Framed', 'Diptych Collector Pair (-¥180)']
    },
    {
      id: 'silver-proof-book',
      cat: 'zine',
      isNew: false,
      img1: '/src/assets/images/shiying_darkroom_prints_1796924342540.jpg',
      img2: '/src/assets/images/shiying_ceramic_frames_1796924344912.jpg',
      studioZh: '微尘暗房 · 成都玉林',
      studioEn: 'Weichen Darkroom · Chengdu',
      titleZh: '《光影手记》手工亚麻精装银盐肖像画册与放大镜礼盒',
      titleEn: '“Moments in Light” Handbound Linen Silver Portrait Zine Box',
      priceCNY: 420,
      priceUSD: 59,
      filmSpecZh: '320g 棉麻封面凹凸压印 · 内附 3 张真实暗房明胶银盐接触印相原片',
      filmSpecEn: 'Embossed Linen Hardcover · Includes 3 Gelatin Silver Proof Strips',
      variantsZh: ['标准典藏本（附 3 条银盐原片）', '精装签号版（另附黄铜暗房 8× 放大镜）'],
      variantsEn: ['Standard Cloth Edition', 'Collector Box (+ Brass Darkroom Loupe)']
    },
    {
      id: 'tlr-starter-kit',
      cat: 'studio',
      isNew: false,
      img1: '/src/assets/images/shiying_analog_camera_1796924345116.jpg',
      img2: '/src/assets/images/shiying_studio_portrait_b_1796924344868.jpg',
      studioZh: '拾影暗房实验室 · 上海',
      studioEn: 'SHIYING Lab · Shanghai',
      titleZh: '双反 120 银盐自冲体验 + 两卷富士 Neopan 400 黑白暗房套餐',
      titleEn: '120 Twin-Lens Darkroom Hand-Processing & Film Pack',
      priceCNY: 640,
      priceUSD: 89,
      filmSpecZh: '包含 2 卷 120 黑白银盐胶片、纯棉观片手套、底片无酸木盒与暗房药浴实操',
      filmSpecEn: '2x Neopan 400 120 Rolls + Cotton Gloves + Cedar Negative Box',
      variantsZh: ['暗房冲扫入门套装（含 2h 药浴指导）', '纯底片木盒收藏礼盒装'],
      variantsEn: ['Workshop Pack (incl. 2h Darkroom Lab)', 'Archival Cedar Box Only']
    }
  ];

  const CATEGORIES = [
    { id: 'all', count: 6, zh: '全部选品', en: 'All Curated' },
    { id: 'portrait', count: 14, zh: '户外自然光人像', en: 'Daylight Portraits' },
    { id: 'studio', count: 9, zh: '棚内胶片肖像', en: '120 Studio Film' },
    { id: 'family', count: 8, zh: '双人与家传纪实', en: 'Couples & Family' },
    { id: 'print', count: 11, zh: '棉浆装裱版画', en: 'Framed Prints' },
    { id: 'zine', count: 6, zh: '手工线装影集', en: 'Handmade Zines' }
  ];

  const ARTICLES = [
    {
      tagZh: '暗房工艺 · 4 分钟',
      tagEn: 'Darkroom · 4 min',
      dateZh: '2026-11-28',
      dateEn: 'Nov 28, 2026',
      titleZh: '为什么手工棉浆无酸相纸能保存超过 100 年而不偏黄？',
      titleEn: 'Why Cotton-Rag Archival Prints Outlast Synthetic Inkjet Papers by a Century',
      bodyZh: '市面上普通廉价光面相纸大多以木浆漂白为底，几年内就会因木质素氧化导致高光部位发黄发脆。拾影集所有版画均采用德国 Hahnemühle 100% 纯棉纤维纸基与颜料墨水微喷或真实暗房纤维相纸，不加荧光增白剂，让影像真正做到传代不褪色。',
      bodyEn: 'Standard commercial gloss papers use acid-bleached wood pulp that yellows rapidly under indoor UV light. Every framed edition in SHIYING uses 100% cotton-rag archival sheets free of optical brighteners.'
    },
    {
      tagZh: '人像实拍 · 5 分钟',
      tagEn: 'Portrait Guide · 5 min',
      dateZh: '2026-11-14',
      dateEn: 'Nov 14, 2026',
      titleZh: '写给面对镜头就僵硬的人：拍摄 120 胶片前只需要做这两件小事',
      titleEn: 'For People Who Freeze on Camera: Two Simple Ways to Prepare for 120 Film',
      bodyZh: '数字相机一秒十连拍常常把人逼进摆拍焦虑；而 120 双反或中画幅每卷只有 10–12 张的物理节奏，天然鼓励摄影师放下机器与你喝半杯茶。穿材质垂坠干净的棉麻旧衣、避开生硬反光板，神情反而舒展下来。',
      bodyEn: 'Digital burst shooting creates stiffness. Medium format’s unhurried 12-frame roll rhythm naturally invites quiet tea conversation before the first shutter release.'
    },
    {
      tagZh: '胶卷发色 · 6 分钟',
      tagEn: 'Film Chemistry · 6 min',
      dateZh: '2026-10-30',
      dateEn: 'Oct 30, 2026',
      titleZh: 'Portra 400 vs 传统黑白银盐：东亚肤色在不同日光环境下的发色表现',
      titleEn: 'Portra 400 vs Silver Gelatin: How East Asian Skin Tones Respond to Morning Light',
      bodyZh: '面对白墙竹影或清晨冷调散射光，Portra 系列在过曝一档时能为黄皮肤带来极温润透亮的质感；而在木格室内深暗阴影下，Ilford 银盐黑白则能压出电影感极强的轮廓层次。',
      bodyEn: 'Rated slightly overexposed in courtyard shade, Portra 400 renders subtle warm peach skin tones, whereas silver gelatin HP5 carves deep architectural chiaroscuro indoors.'
    }
  ];

  const FAQS = [
    {
      qZh: '拾影集筛选独立摄影师的标准是什么？工作室能不能付费买推荐位？',
      qEn: 'How do you vet portrait studios, and can studios pay to be featured?',
      aZh: '绝不接受商业买榜或广告软文推荐。所有合作摄影师均须经过三轮暗访成片核验：1）近两年持续使用真实胶片或可查控色流程；2）无后期重度磨皮、换头或模板套用；3）履约交付透明，全数原比例精调底片交予客人。',
      aEn: 'Zero paid placements. Every studio passes blind sample checks verifying consistent un-retouched skin tones, traceable darkroom chemistry, and honest digital negative delivery.'
    },
    {
      qZh: '在平台上预约人像写真后，如果对样片有特殊想法或遇到雨天改期怎么办？',
      qEn: 'What happens if it rains on our outdoor courtyard portrait date?',
      aZh: '因为坚持自然光实拍，每份档期订单默认包含 1 次提前 24 小时免费晴雨顺延改期权；若是需要棚内补救，摄影师亦会优先协调合作老洋房室内自然光景位，不额外收取棚费。',
      aEn: 'Because we prioritize real daylight, every session includes one free 24-hour weather reschedule or seamless switch to an atmospheric indoor window studio at zero extra charge.'
    },
    {
      qZh: '拾影集如何盈利？是否比直接联系摄影师更贵？',
      qEn: 'How does SHIYING earn revenue—are prices marked up?',
      aZh: '我们的定价与工作室官方直约价完全一致，且多数套餐由平台额外补贴赠送接触印相小样单或暗房手账本。拾影集仅从工作室公开价中提取固定佣金维持策展运转，其中 5% 会每季度公开透明捐给民间暗房修复基金。',
      aEn: 'Prices match studio direct rates verbatim, often with complimentary archival contact strips subsidized by us. 5% of our studio commission is donated quarterly to darkroom heritage co-ops.'
    }
  ];

  let lang = 'zh';
  let activeCat = 'all';
  const bag = [];

  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || k;

  function applyTranslations() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    qsa('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    qsa('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    qs('#ggLangToggle').textContent = lang === 'zh' ? 'EN / 中文' : '中文 / EN';
    renderHeroLoops();
    renderNewInStrip();
    renderCategoryPills();
    renderFilteredGrid();
    renderArticles();
    renderBrandMarquee();
    renderFaqs();
  }

  /* ========================================================================
     Mobile Menu
     ======================================================================== */
  const hamBtn = qs('#ggHamburger');
  const mobMenu = qs('#ggMobileMenu');
  hamBtn.addEventListener('click', () => {
    const open = !mobMenu.classList.contains('is-open');
    mobMenu.classList.toggle('is-open', open);
    hamBtn.setAttribute('aria-expanded', String(open));
  });
  qsa('a', mobMenu).forEach((a) => {
    a.addEventListener('click', () => {
      mobMenu.classList.remove('is-open');
      hamBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     Opposing Vertical Portrait Loops in Hero (move-up / move-down)
     ======================================================================== */
  function renderHeroLoops() {
    const colA = [HERO_LOOP_ITEMS[0], HERO_LOOP_ITEMS[1]];
    const colB = [HERO_LOOP_ITEMS[2], HERO_LOOP_ITEMS[3]];
    const buildTile = (item) => `
      <div class="gg-portrait-frame">
        <img src="${item.img}" alt="${lang === 'zh' ? item.capZh : item.capEn}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
        <span class="gg-portrait-cap">${lang === 'zh' ? item.capZh : item.capEn}</span>
      </div>`;
    qs('#ggLoopUp').innerHTML = [...colA, ...colA, ...colA].map(buildTile).join('');
    qs('#ggLoopDown').innerHTML = [...colB, ...colB, ...colB].map(buildTile).join('');
  }

  /* ========================================================================
     Product Card Builder with Dual-Image Hover Crossfade (img1 <-> img2)
     ======================================================================== */
  function buildProductCard(p) {
    const studio = lang === 'zh' ? p.studioZh : p.studioEn;
    const title = lang === 'zh' ? p.titleZh : p.titleEn;
    const price = lang === 'zh' ? `¥${p.priceCNY.toLocaleString()}` : `$${p.priceUSD}`;
    const swapLabel = lang === 'zh' ? '悬停看底片/细节' : 'Hover Proof';

    return `
      <article class="gg-product-card" data-open-item="${p.id}" tabindex="0" role="button">
        <div class="gg-card-media">
          ${p.isNew ? `<span class="gg-new-tag">${lang === 'zh' ? '新上' : 'NEW'}</span>` : ''}
          <img class="gg-card-img-1" src="${p.img1}" alt="${title}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
          <img class="gg-card-img-2" src="${p.img2}" alt="" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
          <span class="gg-swap-hint">${swapLabel}</span>
        </div>
        <div class="gg-card-studio">${studio}</div>
        <h3 class="gg-card-title">${title}</h3>
        <div class="gg-card-price">${price}</div>
      </article>`;
  }

  function bindCardClicks(container) {
    qsa('[data-open-item]', container).forEach((card) => {
      const open = () => openItemDrawer(card.getAttribute('data-open-item'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderNewInStrip() {
    const row = qs('#ggNewInRow');
    row.innerHTML = PRODUCTS.map(buildProductCard).join('');
    bindCardClicks(row);
  }

  /* ========================================================================
     Category Pill Cloud with Live Superscripts + Filtered Grid
     ======================================================================== */
  function renderCategoryPills() {
    const cloud = qs('#ggCatPills');
    cloud.innerHTML = CATEGORIES.map((c) => `
      <button
        class="gg-cat-pill ${c.id === activeCat ? 'is-active' : ''}"
        type="button"
        role="tab"
        aria-selected="${c.id === activeCat}"
        data-cat-id="${c.id}"
      >
        <span>${lang === 'zh' ? c.zh : c.en}</span>
        <sup>${c.count}</sup>
      </button>`).join('');

    qsa('[data-cat-id]', cloud).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-cat-id');
        renderCategoryPills();
        renderFilteredGrid();
      });
    });
  }

  function renderFilteredGrid() {
    const list = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat);
    const grid = qs('#ggFilteredGrid');
    grid.innerHTML = list.map(buildProductCard).join('');
    bindCardClicks(grid);
  }

  /* ========================================================================
     Articles + Brand Marquee + Transparency FAQs
     ======================================================================== */
  function renderArticles() {
    const grid = qs('#ggArticlesGrid');
    grid.innerHTML = ARTICLES.map((art, idx) => `
      <article class="gg-article-card" data-open-art="${idx}" tabindex="0" role="button">
        <div>
          <span style="font-size:0.78rem;font-weight:700;color:var(--dark-slate-grey);">${lang === 'zh' ? art.tagZh : art.tagEn}</span>
          <h3 style="margin:0.65rem 0 0.65rem;font-family:var(--font-display);font-size:1.3rem;line-height:1.3;">${lang === 'zh' ? art.titleZh : art.titleEn}</h3>
          <p style="margin:0;color:var(--indigo-75);font-size:0.92rem;line-height:1.58;">${(lang === 'zh' ? art.bodyZh : art.bodyEn).slice(0, 68)}...</p>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--indigo-65);padding-top:0.85rem;border-top:1px solid var(--black-10);">
          <span>${lang === 'zh' ? art.dateZh : art.dateEn}</span>
          <strong>${lang === 'zh' ? '展开阅读 →' : 'Read Note →'}</strong>
        </div>
      </article>`).join('');

    qsa('[data-open-art]', grid).forEach((el) => {
      el.addEventListener('click', () => openArticleDrawer(Number(el.getAttribute('data-open-art'))));
    });
  }

  function renderBrandMarquee() {
    const labs = [
      '林溪暗房 LINXI', '木格光室 MUGE', '山外庭院 SHANWAI', '微尘暗房 WEICHEN',
      '栖山版画 QISHAN', '拾影上海 SHIYING LAB', '吉野银盐 YOSHINO', '青石工坊 QINGSHI'
    ];
    qs('#ggBrandsTrack').innerHTML = [...labs, ...labs, ...labs].map((b) => `<span>· ${b}</span>`).join('');
  }

  function renderFaqs() {
    const list = qs('#ggFaqList');
    list.innerHTML = FAQS.map((f, idx) => `
      <div class="gg-faq-item ${idx === 0 ? 'is-open' : ''}">
        <button class="gg-faq-trigger" type="button" aria-expanded="${idx === 0}">
          <span>${lang === 'zh' ? f.qZh : f.qEn}</span>
          <span aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="gg-faq-panel">
          <div class="gg-faq-inner">
            <p>${lang === 'zh' ? f.aZh : f.aEn}</p>
          </div>
        </div>
      </div>`).join('');

    qsa('.gg-faq-trigger', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.gg-faq-item');
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        btn.lastElementChild.textContent = open ? '−' : '+';
      });
    });
  }

  /* ========================================================================
     Slide-Over Drawer: Item Specifier / Bag Checkout / Article Reader
     ======================================================================== */
  const backdrop = qs('#ggBackdrop');
  const drawer = qs('#ggDrawer');
  const drawerTitle = qs('#ggDrawerTitle');
  const drawerBody = qs('#ggDrawerBody');

  function openDrawer(title, html) {
    drawerTitle.textContent = title;
    drawerBody.innerHTML = html;
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  backdrop.addEventListener('click', closeDrawer);
  qs('#ggDrawerClose').addEventListener('click', closeDrawer);

  function updateBagCounter() {
    qs('#ggBagCount').textContent = String(bag.length);
  }

  function openItemDrawer(id) {
    const p = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
    const title = lang === 'zh' ? p.titleZh : p.titleEn;
    const vars = lang === 'zh' ? p.variantsZh : p.variantsEn;
    let selectedIdx = 0;

    openDrawer(lang === 'zh' ? p.studioZh : p.studioEn, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1.25rem;">
        <img src="${p.img1}" alt="${title}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-card);" referrerpolicy="no-referrer" />
        <img src="${p.img2}" alt="Film Proof" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:var(--radius-card);" referrerpolicy="no-referrer" />
      </div>
      <h2 style="margin:0 0 0.5rem;font-family:var(--font-display);font-size:1.45rem;">${title}</h2>
      <div style="font-size:1.3rem;font-weight:700;color:var(--dark-slate-grey);margin-bottom:0.85rem;">${lang === 'zh' ? `¥${p.priceCNY}` : `$${p.priceUSD}`}</div>
      <div style="padding:0.9rem 1rem;border-radius:var(--radius-card);background:var(--papaya-whip);font-size:0.88rem;margin-bottom:1.25rem;">
        <strong>${lang === 'zh' ? '机位与材质溯源：' : 'Film & Paper Spec: '}</strong>
        <span>${lang === 'zh' ? p.filmSpecZh : p.filmSpecEn}</span>
      </div>

      <strong style="display:block;font-size:0.88rem;margin-bottom:0.55rem;">${lang === 'zh' ? '选择套系或装裱规格：' : 'Select Format / Framing:'}</strong>
      <div id="ggVariantChips" style="display:grid;gap:0.55rem;margin-bottom:1.5rem;">
        ${vars.map((v, i) => `
          <button type="button" class="gg-option-chip ${i === 0 ? 'is-selected' : ''}" data-vidx="${i}" style="text-align:left;">${v}</button>`).join('')}
      </div>

      <button id="ggAddBagBtn" class="gg-btn-primary" style="width:100%;" type="button">
        ${lang === 'zh' ? '加入选片与订购清单 +' : 'Add to Selection Bag +'}
      </button>
    `);

    qsa('[data-vidx]', drawerBody).forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedIdx = Number(btn.getAttribute('data-vidx'));
        qsa('[data-vidx]', drawerBody).forEach((b, i) => b.classList.toggle('is-selected', i === selectedIdx));
      });
    });

    qs('#ggAddBagBtn', drawerBody).addEventListener('click', () => {
      bag.push({
        titleZh: p.titleZh,
        titleEn: p.titleEn,
        variant: vars[selectedIdx],
        priceCNY: p.priceCNY,
        priceUSD: p.priceUSD
      });
      updateBagCounter();
      openBagDrawer();
    });
  }

  function openBagDrawer() {
    const totalCNY = bag.reduce((s, item) => s + item.priceCNY, 0);
    const totalUSD = bag.reduce((s, item) => s + item.priceUSD, 0);

    openDrawer(lang === 'zh' ? `选片与订购清单 (${bag.length})` : `Selection Bag (${bag.length})`, bag.length === 0 ? `
      <div style="padding:3rem 1rem;text-align:center;color:var(--indigo-65);">
        <p style="margin:0 0 1rem;">${lang === 'zh' ? '清单中尚无档期或版画作品。' : 'Your selection bag is currently empty.'}</p>
        <button class="gg-btn-secondary gg-btn-small" type="button" id="ggBagCloseExplore">${lang === 'zh' ? '返回逛选品' : 'Explore Collection'}</button>
      </div>
    ` : `
      <div style="display:grid;gap:0.85rem;margin-bottom:1.5rem;">
        ${bag.map((item, idx) => `
          <div style="padding:1rem;border-radius:var(--radius-card);background:var(--off-white);border:1px solid var(--black-10);display:flex;justify-content:space-between;align-items:start;gap:0.75rem;">
            <div>
              <strong style="font-size:0.95rem;">${lang === 'zh' ? item.titleZh : item.titleEn}</strong>
              <div style="font-size:0.82rem;color:var(--indigo-65);margin-top:0.25rem;">${item.variant}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              <div style="font-weight:700;color:var(--dark-slate-grey);">${lang === 'zh' ? `¥${item.priceCNY}` : `$${item.priceUSD}`}</div>
              <button type="button" data-rm-bag="${idx}" style="border:0;background:transparent;color:var(--red);font-size:0.78rem;cursor:pointer;margin-top:0.25rem;">${lang === 'zh' ? '移除' : 'Remove'}</button>
            </div>
          </div>`).join('')}
      </div>
      <div style="padding:1.25rem;border-radius:var(--radius-card);background:var(--papaya-whip);margin-bottom:1rem;">
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1.1rem;margin-bottom:0.4rem;">
          <span>${lang === 'zh' ? '合计参考预算' : 'Estimated Total'}</span>
          <span>${lang === 'zh' ? `¥${totalCNY.toLocaleString()}` : `$${totalUSD.toLocaleString()}`}</span>
        </div>
        <div style="font-size:0.82rem;color:var(--indigo-75);">
          ${lang === 'zh' ? `✦ 其中 5%（约 ¥${Math.round(totalCNY * 0.05)}）将公开拨入社区老暗房保育基金` : `✦ 5% ($${Math.round(totalUSD * 0.05)}) supports community analog darkroom repair`}
        </div>
      </div>
      <form id="ggCheckoutForm" style="display:grid;gap:0.75rem;">
        <input type="text" required placeholder="${lang === 'zh' ? '您的称呼与微信号 / 电话*' : 'Your Name & WeChat / Phone*'}" style="padding:0.78rem 1rem;border-radius:var(--radius-card);border:1px solid var(--black-10);background:#fff;" />
        <button class="gg-btn-primary" style="width:100%;" type="submit">${lang === 'zh' ? '锁定时段与出货清单 →' : 'Request Booking & Invoice →'}</button>
      </form>
      <div id="ggBagDone" style="margin-top:1rem;padding:0.9rem;border-radius:var(--radius-card);background:#dff0e8;color:var(--dark-slate-grey);font-weight:700;" hidden></div>
    `);

    const exploreBtn = qs('#ggBagCloseExplore', drawerBody);
    if (exploreBtn) exploreBtn.addEventListener('click', closeDrawer);

    qsa('[data-rm-bag]', drawerBody).forEach((btn) => {
      btn.addEventListener('click', () => {
        bag.splice(Number(btn.getAttribute('data-rm-bag')), 1);
        updateBagCounter();
        openBagDrawer();
      });
    });

    const checkoutForm = qs('#ggCheckoutForm', drawerBody);
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const done = qs('#ggBagDone', drawerBody);
        done.hidden = false;
        done.textContent = lang === 'zh'
          ? '✓ 档期与版画需求单 #SY-2026-318 已生成！策展助理将在 2 小时内确认具体摄影棚/暗房时间。'
          : '✓ Request #SY-2026-318 logged! Our curator replies within 2 hours with studio availability.';
      });
    }
  }

  function openArticleDrawer(idx) {
    const art = ARTICLES[idx] || ARTICLES[0];
    openDrawer(lang === 'zh' ? art.tagZh : art.tagEn, `
      <div style="font-size:0.85rem;color:var(--indigo-65);margin-bottom:0.5rem;">${lang === 'zh' ? art.dateZh : art.dateEn}</div>
      <h2 style="margin:0 0 1.25rem;font-family:var(--font-display);font-size:1.6rem;line-height:1.28;">${lang === 'zh' ? art.titleZh : art.titleEn}</h2>
      <p style="font-size:1.05rem;line-height:1.78;color:var(--indigo-75);">${lang === 'zh' ? art.bodyZh : art.bodyEn}</p>
    `);
  }

  qs('#ggBagBtn').addEventListener('click', openBagDrawer);

  qs('#ggNewsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const st = qs('#ggNewsStatus');
    st.hidden = false;
    st.textContent = lang === 'zh'
      ? `✓ ${qs('#ggNewsEmail').value.trim()} 已加入拾影集暗房档期通讯。`
      : `✓ ${qs('#ggNewsEmail').value.trim()} added to seasonal darkroom dispatches.`;
    e.target.reset();
  });

  qs('#ggLangToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    applyTranslations();
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  qsa('.gg-reveal').forEach((el) => obs.observe(el));

  applyTranslations();
})();
