(function () {
  const hero = document.getElementById('hero');
  const heroMotionBtn = document.getElementById('heroMotionBtn');
  const heroMotionIcon = document.getElementById('heroMotionIcon');
  const choosePlate = document.getElementById('choosePlate');
  const plateMotionBtn = document.getElementById('plateMotionBtn');
  const plateMotionIcon = document.getElementById('plateMotionIcon');
  const bentoPlate = document.getElementById('bentoVisualPlate');
  const bentoMotionBtn = document.getElementById('bentoMotionBtn');
  const bentoMotionIcon = document.getElementById('bentoMotionIcon');

  let heroPlaying = true;
  let platePlaying = true;
  let bentoPlaying = true;
  let lang = 'zh';

  function toggleMotion(el, btnIcon, state) {
    if (!el || !btnIcon) return;
    el.classList.toggle('is-motion-on', state);
    btnIcon.textContent = state ? 'II' : '▶';
  }

  heroMotionBtn?.addEventListener('click', () => {
    heroPlaying = !heroPlaying;
    toggleMotion(hero, heroMotionIcon, heroPlaying);
  });

  plateMotionBtn?.addEventListener('click', () => {
    platePlaying = !platePlaying;
    toggleMotion(choosePlate, plateMotionIcon, platePlaying);
  });

  bentoMotionBtn?.addEventListener('click', () => {
    bentoPlaying = !bentoPlaying;
    toggleMotion(bentoPlate, bentoMotionIcon, bentoPlaying);
  });

  // Service Bands 001-004 Interactive Focus
  const bands = Array.from(document.querySelectorAll('.jw-band-row'));
  bands.forEach((band) => {
    band.addEventListener('mouseenter', () => {
      bands.forEach((b) => b.classList.remove('is-active'));
      band.classList.add('is-active');
    });
    band.addEventListener('click', () => {
      bands.forEach((b) => b.classList.remove('is-active'));
      band.classList.add('is-active');
    });
  });

  // Cycling OEM Brand Card in Col 1 Bottom
  const BRANDS = [
    { mark: '◉', word: 'LINGJIE' },
    { mark: '▲', word: 'SKYLOOP' },
    { mark: '◈', word: 'DEEPSEA' },
    { mark: '✦', word: 'JINGYE' }
  ];
  let brandIdx = 0;
  const brandBtn = document.getElementById('brandCycleBtn');
  const brandMark = document.getElementById('brandLogoMark');
  const brandWord = document.getElementById('brandLogoWord');
  brandBtn?.addEventListener('click', () => {
    brandIdx = (brandIdx + 1) % BRANDS.length;
    if (brandMark) brandMark.textContent = BRANDS[brandIdx].mark;
    if (brandWord) brandWord.textContent = BRANDS[brandIdx].word;
  });

  // Proof Quote Carousel
  const QUOTES = [
    {
      avatar: '/src/assets/images/budao_coach_portrait_1797024075630.jpg',
      zh: '“极微人机让我们首次将盲操失误率压低了 68%。他们的旋钮棘轮手感和仪表状态机完美咬合，一次通过冬测评审。”',
      en: '“JIWEI cut eyes-off-road mis-taps by 68%. Their dynamic rotary detents lock cleanly with cluster states on the very first winter-test review.”',
      nameZh: '陈秉文',
      nameEn: 'Bingwen Chen',
      roleZh: '零界智驾座舱总师 · Lingjie Auto',
      roleEn: 'Chief Cockpit Architect · Lingjie Auto'
    },
    {
      avatar: '/src/assets/images/hengdu_partner_portrait_1797026817497.jpg',
      zh: '“从适航告警降级逻辑到深夜航电面板亮度曲线，这支团队真正坐在模拟驾驶席里调试像素，交付速度远超传统外包。”',
      en: '“From DO-level fallback states to zero-glare night avionics curves, they debugged right inside our simulator rig rather than from static decks.”',
      nameZh: '林书航',
      nameEn: 'Shuhang Lin',
      roleZh: '天穹低空飞控总监 · Skyloop eVTOL',
      roleEn: 'Director of Flight Decks · Skyloop'
    },
    {
      avatar: '/src/assets/images/guaxu_curator_hanging_portrait_1797028667669.jpg',
      zh: '“他们在两个月内完成了游艇防水推子结构设计与分区 DSP 界面统一，海外船东试驾后订单转化显著提升。”',
      en: '“Within eight weeks they unified IP67 fader mechanics with multi-zone acoustic DSP controls, lifting sea-trial yacht orders cleanly.”',
      nameZh: '陆明远',
      nameEn: 'Mingyuan Lu',
      roleZh: '澜海船舶产品副总裁 · Lanhai Marine',
      roleEn: 'VP of Product · Lanhai Marine'
    }
  ];

  let quoteIdx = 0;
  const quoteText = document.getElementById('quoteText');
  const quoteAvatar = document.getElementById('quoteAvatar');
  const quoteName = document.getElementById('quoteName');
  const quoteRole = document.getElementById('quoteRole');

  function renderQuote() {
    const q = QUOTES[quoteIdx];
    if (quoteText) quoteText.textContent = lang === 'en' ? q.en : q.zh;
    if (quoteAvatar) quoteAvatar.src = q.avatar;
    if (quoteName) quoteName.textContent = lang === 'en' ? q.nameEn : q.nameZh;
    if (quoteRole) quoteRole.textContent = lang === 'en' ? q.roleEn : q.roleZh;
  }

  document.getElementById('prevQuote')?.addEventListener('click', () => {
    quoteIdx = (quoteIdx - 1 + QUOTES.length) % QUOTES.length;
    renderQuote();
  });

  document.getElementById('nextQuote')?.addEventListener('click', () => {
    quoteIdx = (quoteIdx + 1) % QUOTES.length;
    renderQuote();
  });

  // Works & Blogs Detail Modal
  const WORK_DOSSIERS = [
    {
      img: '/src/assets/images/jiwei_evtol_console_1797079123078.jpg',
      meta: 'CASE 01 · AVIONICS CONSOLE',
      titleZh: '天穹 S800 载人 eVTOL 主驾台架与告警系统',
      titleEn: 'Skyloop S800 Passenger eVTOL Avionics Console',
      descZh: '针对城市低空短途接驳场景，重新梳理电量裕度、侧风修正与紧急备降航迹的三联主视图，消除 62% 的低优先级冗余徽章，主驾眼动扫视时间缩短 41%。',
      descEn: 'Redesigned triple-display energy, wind-drift, and emergency divert telemetry for urban air mobility—cutting primary glance time by 41%.',
      tags: ['AR-HUD 合图', '双冗余推力杆', '0.4s 分级告警', 'SOP 已飞测']
    },
    {
      img: '/src/assets/images/jiwei_rotary_knob_1797079144159.jpg',
      meta: 'CASE 02 · ELECTROMAGNETIC KNOB',
      titleZh: '零界 L9 电磁动态阻尼旋钮与微屏耦合',
      titleEn: 'Lingjie L9 Magnetic Detent Rotary & Embedded Ring UI',
      descZh: '摒弃纯屏滑条控制空调与悬架的繁琐步骤，定制高刚性 CNC 阳极氧化铝旋钮，切挡位呈现清脆 12 格棘轮手感，切音场切换至无级丝滑阻尼。',
      descEn: 'Machined anodized aluminum haptic encoder shifting automatically between crisp 12-stop suspension notches and fluid acoustic sweeps.',
      tags: ['CNC 7系铝', '动态阻尼曲线', '盲操失误 -68%', '2026 量产中']
    },
    {
      img: '/src/assets/images/syntax_lidar_canopy_1796784102587.jpg',
      meta: 'CASE 03 · LIDAR TERRAIN CLUSTER',
      titleZh: '境野 G7 夜间点云透视与涉水深度仪表',
      titleEn: 'Jingye G7 Night LiDAR & Fording Telemetry Cluster',
      descZh: '将车顶混合固态激光雷达点云以高对比线框投影至全液晶仪表，雨雾极夜状态下直出前方 80 米坑洼起伏与涉水实时标尺。',
      descEn: 'Streams real-time roof LiDAR wireframe elevation meshes into the cluster at 120Hz for zero-visibility night off-road runs.',
      tags: ['120Hz 点云 Shader', '极端强光可读', '地形标尺渲染']
    },
    {
      img: '/src/assets/images/echogrid_spectral_hardware_1796929662249.jpg',
      meta: 'CASE 04 · MARINE ACOUSTIC CONSOLE',
      titleZh: '澜海 68 尺游艇沙龙甲板多区声场中控站',
      titleEn: 'Lanhai 68ft Yacht Multi-Zone Marine Acoustic Bridge',
      descZh: '全密封 IP67 物理推子叠加夜视红光刻度模式，甲板风噪自适应补偿与沙龙影院模式一键切换，无眩光不扰夜航视野。',
      descEn: 'IP67 sealed physical faders paired with night-vision red reticle lighting and instant wind-noise adaptive deck zoning.',
      tags: ['IP67 防水推子', '夜航零眩光', '空间声场拓扑']
    },
    {
      img: '/src/assets/images/vestige_monocular_stone_1796784103109.jpg',
      meta: 'CASE 05 · OPTICS RANGEFINDER',
      titleZh: '远眸旗舰单目激光测距热像仪工控系统',
      titleEn: 'Yuanmou Monocular Thermal & Laser Rangefinder Optics',
      descZh: '为单手戴厚手套操作重排两侧拨轮角度与目镜 OLED 微显示层，确保零下 25℃ 山地勘测场景一触即测、零抖动锁定。',
      descEn: 'Re-indexed cold-weather thumb wheels and ocular micro-OLED reticles tested in -25°C alpine field conditions.',
      tags: ['钛合金机身', '目镜微显 HUD', '三防手套人因']
    },
    {
      img: '/src/assets/images/heliostat_dc_substation_1796807640841.jpg',
      meta: 'CASE 06 · 800V HYPERCHARGE TERMINAL',
      titleZh: '清能兆瓦级液冷超充场站现场运维终端',
      titleEn: 'Qingneng Megawatt Liquid-Cooled Hypercharge Console',
      descZh: '面向 4000nit 阳光直射下的现场工程端子，重构高压模块温度热图、枪线冷媒流速检测与远程隔离旁路按钮排布。',
      descEn: 'Sunlight-readable 4000-nit engineering terminal unifying thermal module maps, coolant pressure telemetry, and instant bypass isolation.',
      tags: ['4000nits 可读', '热力监控矩阵', '防呆物理急停']
    }
  ];

  const BLOG_ITEMS = [
    {
      img: '/src/assets/images/jiwei_rotary_knob_1797079144159.jpg',
      meta: 'HUMAN FACTORS NOTE · 2026.11',
      titleZh: '从全触控退潮看零误触：如何量化旋钮的机械阻尼曲线？',
      titleEn: 'Measuring Zero-Glance Tactility: Why Physical Rotary Torque Matters Again',
      descZh: '当高频温控与驾驶模式全数藏入三级触屏菜单，驾驶者目光离开路面超过 2.1 秒的概率飙升 3 倍。我们对比 14 组棘轮扭矩曲线，总结出一套“45° 旋转即确认”的参数基准。',
      descEn: 'Burying drive modes inside nested glass menus triples eyes-off-road time beyond 2.1s. Comparing 14 torque curves led us to a repeatable 45-degree detent standard.',
      tags: ['人因工学', '触觉扭矩', '零误触标准']
    },
    {
      img: '/src/assets/images/jiwei_evtol_console_1797079123078.jpg',
      meta: 'AVIONICS NOTE · 2026.10',
      titleZh: '百米低空 0.4 秒决策窗口：eVTOL 主驾界面信息减负实践',
      titleEn: 'Inside the 400ms Decision Window: Simplifying eVTOL Cockpit Clutter',
      descZh: '将消费电子炫技式的渐变卡片彻底请出飞行座舱。任何非紧急态数据保持低饱和暖灰，唯有俯仰角告警或电芯异常时才以高纯琥珀色点亮对应操控通道。',
      descEn: 'Banishing decorative glass clutter from flight decks: keeping nominal telemetry quiet obsidian-cream so only genuine fault thresholds burn crisp amber.',
      tags: ['航电告警树', '低空 eVTOL', '视觉降噪']
    }
  ];

  const modalBackdrop = document.getElementById('detailModal');
  const modalImg = document.getElementById('modalImg');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');

  function openModal(item) {
    if (!modalBackdrop) return;
    if (modalImg) modalImg.src = item.img;
    if (modalMeta) modalMeta.textContent = item.meta;
    if (modalTitle) modalTitle.textContent = lang === 'en' ? item.titleEn : item.titleZh;
    if (modalDesc) modalDesc.textContent = lang === 'en' ? item.descEn : item.descZh;
    if (modalTags) {
      modalTags.innerHTML = item.tags.map((t) => `<span class="jw-partner-chip">${t}</span>`).join('');
    }
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('heroFeaturedBtn')?.addEventListener('click', () => openModal(WORK_DOSSIERS[0]));
  document.querySelectorAll('.jw-work-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.getAttribute('data-work-id'));
      openModal(WORK_DOSSIERS[idx] || WORK_DOSSIERS[0]);
    });
  });
  document.querySelectorAll('.jw-blog-row-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.getAttribute('data-blog-id'));
      openModal(BLOG_ITEMS[idx] || BLOG_ITEMS[0]);
    });
  });

  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Copy Email + Inline Forms (Zero window.alert)
  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    const status = document.getElementById('copyStatus');
    if (navigator.clipboard) {
      navigator.clipboard.writeText('hello@jiwei-hmi.cn').catch(() => {});
    }
    if (status) {
      status.textContent = lang === 'en' ? 'Copied ✓' : '已复制 ✓';
      setTimeout(() => {
        status.textContent = lang === 'en' ? 'Copy' : '复制';
      }, 2200);
    }
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('contactMsg');
    if (msg) {
      msg.textContent = lang === 'en'
        ? 'Received ✓ Our HMI partner will reply with a bench review slot within 24h.'
        : '已收到台架预约需求 ✓ 极微人机主创将在 24 小时内反馈日程。';
    }
    e.target.reset();
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('newsMsg');
    if (msg) {
      msg.textContent = lang === 'en'
        ? 'Subscribed ✓ — Next Human Factors Quarterly arrives soon.'
        : '订阅成功 ✓ —— 下期《座舱人因季刊》将按时送达。';
    }
    e.target.reset();
  });

  const DICT = {
    zh: {
      brandSub: '极微人机',
      heroLead: '极微人机致力于将航电人因工程、零误触实体旋钮阻尼与全液晶座舱系统融为一体，协助出行硬件品牌打造兼具直觉与克制的旗舰驾驶席。',
      navHome: '首页', navAbout: '关于', navWorks: '案例', navJournal: '洞察', navContact: '联系合作', navServices: '核心能力',
      pauseMotion: '暂停动态', pauseLabelShort: 'Pause',
      featuredLabel: 'Featured · 本季精选项目', featTitle: '天穹 S800 航电座舱', featDesc: '专为低空载人飞行器设计的暗光零反射全向 HUD 与冗余触觉操纵台。', featAction: '查看项目详档 →',
      manifestoTitle: '以精密工业手感与可靠人因数据，驱动下一代人机座舱交互跃迁。',
      estLabel: 'Est.', aboutEyebrow: '关于极微人机', aboutCta: '探索全链路服务 →',
      aboutBody: '极微人机于 2026 年在杭州与慕尼黑两地设立人因实验室，汇聚资深汽车 HMI 架构师、数控铝合金 CNC 结构工程师与嵌入式实时图形程序员。我们从概念草图起便直接接入真机台架，让每一次盲操、旋钮刻度与屏幕响应都恰如其分。',
      worksHeadingWord: '精选案例', viewAllWorks: '预约全案评审册 →', ongoingBadge: '量产交付中',
      w0Title: '天穹 S800 eVTOL', w1Title: '零界 L9 盲操旋钮', w2Title: '境野 G7 全地形仪盘', w3Title: '澜海游艇声学中控', w4Title: '远眸工业热像观瞄镜', w5Title: '清能 800V 超充调度端',
      chooseTitle: '客户为何笃信我们', chooseSub: '整车与硬科技团队选择极微人机，因为我们从不堆砌华而不实的渲染动画——每一次交付都能直接进厂开模并在实车台架上零卡顿运行。',
      p1Title: '工程级透明沟通', p1Desc: '周度台架真机演示，零中间层传话，直接与人因主创及结构工程师联调。',
      p2Title: '核心合伙人全程驻场', p2Desc: '每一个量产项目均由十年以上汽车与航电 HMI 资深总监从立项跟进至 SOP 量产。',
      p3Title: '眼动与热图数据验证', p3Desc: '结合高速眼动仪、强光反射模拟与低温手套盲操测试，用可量化安全指标定版。',
      includedLabel: '交付包含',
      s0Title: '智能座舱 HMI 全栈架构', s0Desc: '构建兼顾 120Hz 流畅渲染与强光 1200nits 可读性的多屏信息骨架，彻底打通仪表、中控与 AR-HUD 数据语言。',
      s1Title: '电磁触觉旋钮与硬件耦合', s1Desc: '通过可编程磁阻编码器实时调节棘轮扭矩刻度，让驾驶者无需视线离开路面即可盲辨温度、风量与悬架挡位。',
      s2Title: 'eVTOL 航电安全告警架构', s2Desc: '遵循 DO-178 适航人因逻辑梳理三级分级告警颜色与声音阈值，在极高压力备降窗口下让飞行员 0.4 秒收拢操控提示。',
      s3Title: '眼动人因实测与量产走查', s3Desc: '直接在模拟驾驶台架完成 120Hz 眼动注视热图、4000nit 日照眩光对比以及防寒手套盲操压测，定量签收量产版本。',
      proofTitle: '实车成绩，真实验证', stat1Label: '台架定型与量产模块', stat1Desc: '服务新能源旗舰车型与低空载人飞行器量产人因系统交付。',
      stat2Label: '老客户多代电子电气架构续约与满意率',
      processHeading: '从概念到量产：可复现的工程化路径',
      st1Title: '座舱人因基线定义', st1Desc: '在开启任何表层美化前，先跑通强光、夜间与盲操情景下的驾驶注意安全边界。',
      st2Title: 'CNC 硬件与像素同步台架', st2Desc: '打磨真实铝合金旋钮棘轮力度曲线，并绑定高帧率 Shader 直出屏幕真机调试。',
      st3Title: '量产护航与发版落地', st3Desc: '与车规级座舱域控制器团队逐帧校验像素偏移、多国语种排版及 OTA 热更新包。',
      blogsTitle: '工程洞察 Blogs', b0Title: '从全触控退潮看零误触：如何量化旋钮的机械阻尼曲线？', b1Title: '百米低空 0.4 秒决策窗口：eVTOL 主驾界面信息减负实践',
      connectHeading: '开启合作联络', emailCap: '点击复制实验室直通邮箱', submitBtn: '预约台架评审 →',
      footerSubHead: '订阅季度人因白皮书与工程简讯', footerSubTag: '季度仅发 4 封 · 无商业噪音', subscribeBtn: '订阅',
      dirPages: '站点索引', dirContact: '实验室联络'
    },
    en: {
      brandSub: 'JIWEI LAB',
      heroLead: 'JIWEI engineers next-generation mobility cockpits—uniting avionics human factors, CNC magnetic detents, and deterministic 120Hz cluster UI.',
      navHome: 'Home', navAbout: 'About', navWorks: 'Works', navJournal: 'Journal', navContact: 'Contact us', navServices: 'Capabilities',
      pauseMotion: 'Pause', pauseLabelShort: 'Pause',
      featuredLabel: 'Featured Case Study', featTitle: 'Skyloop S800 Flight Deck', featDesc: 'Zero-glare night avionics HUD and redundant tactile rotary console built for urban eVTOL flight.', featAction: 'View Project →',
      manifestoTitle: 'We shape next-generation cockpits through precision haptics, flight ergonomics, and human-factors rigor.',
      estLabel: 'Est.', aboutEyebrow: 'About Studio', aboutCta: 'Explore Capabilities →',
      aboutBody: 'Founded across Hangzhou and Munich in 2026, JIWEI pairs senior automotive HMI architects with CNC rotary engineers and embedded shader developers. Every design runs live on real physical test rigs from day one.',
      worksHeadingWord: 'Works', viewAllWorks: 'View all dossiers →', ongoingBadge: 'Ongoing',
      w0Title: 'Skyloop S800 eVTOL', w1Title: 'Lingjie L9 Detent Dial', w2Title: 'Jingye G7 LiDAR HUD', w3Title: 'Lanhai Yacht Acoustic', w4Title: 'Yuanmou Thermal Optics', w5Title: 'Qingneng 800V Terminal',
      chooseTitle: 'Why Engineering Teams Choose Us', chooseSub: 'OEMs partner with JIWEI for production realism: zero vaporware renders, direct CAD/CNC handoff, and rock-solid frame pacing.',
      p1Title: 'Transparent Rig Reviews', p1Desc: 'Weekly bench builds tested directly with principal designers and mechanical leads—zero agency middle layers.',
      p2Title: 'Senior Partners On Bench', p2Desc: 'Every vehicle or flight program is guided by 10+ year veteran HMI directors from concept freeze to SOP.',
      p3Title: 'Eye-Tracking Validated', p3Desc: 'Sub-zero glove testing, solar glare rigs, and 120Hz gaze heatmaps lock every safety threshold quantitatively.',
      includedLabel: "What's included",
      s0Title: 'Full-Stack Cockpit HMI Architecture', s0Desc: 'Multi-screen HMI architecture engineered for 120Hz responsiveness and 1,200-nit daylight legibility across cluster and HUD.',
      s1Title: 'Magnetic Detent Knob & Coupling', s1Desc: 'Programmable magnetic detent encoders adjusting torque resistance live to UI mode for blind control.',
      s2Title: 'eVTOL Avionics Alert Hierarchy', s2Desc: 'DO-178-inspired 3-tier cockpit alert hierarchy isolating critical flight telemetry in under 400ms.',
      s3Title: 'Eye-Tracking & SOP Validation', s3Desc: 'High-speed eye-tracking rigs paired with sub-zero gloved reach tests to sign off production tooling.',
      proofTitle: 'Real results, Real clients', stat1Label: 'Successful Modules', stat1Desc: 'Delivering high-impact automotive and aviation human-factors programs that scale to SOP.',
      stat2Label: 'Multi-generation OEM satisfaction & retention',
      processHeading: 'Our proven process from vision to reality',
      st1Title: 'Ergonomic Baseline', st1Desc: 'Map solar glare envelopes, gaze duration limits, and blind-reach arcs before drawing pixels.',
      st2Title: 'CNC & Real-Time Shader Rig', st2Desc: 'Mill physical aluminum detents while tuning deterministic 120Hz shaders synchronously on glass.',
      st3Title: 'SOP Launch & QA Sign-Off', st3Desc: 'Verify pixel alignment, CJK/Latin parity, and OTA release stability with domain controllers.',
      blogsTitle: 'Blogs', b0Title: 'Measuring Zero-Glance Tactility: Why Physical Rotary Torque Matters', b1Title: 'Inside the 400ms Decision Window: Simplifying Low-Altitude eVTOL Decks',
      connectHeading: "Let's get connected", emailCap: 'email on', submitBtn: 'Request Review →',
      footerSubHead: 'Quarterly Human-Factors Briefings & Bench Notes', footerSubTag: '4 Dispatches Per Year · Zero Fluff', subscribeBtn: 'Subscribe',
      dirPages: 'Pages', dirContact: 'Contact Lab'
    }
  };

  const langToggle = document.getElementById('langToggle');
  langToggle?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    langToggle.textContent = lang === 'zh' ? 'EN' : '中文';
    const d = DICT[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && d[k]) el.textContent = d[k];
    });
    renderQuote();
  });
})();
