/* ==========================================================================
   PULSEPATH MedReg (Visaro Divergence) — Interactive Controller
   Implements:
   - Hover-pausable live docket clearance marquee
   - Interactive 7/10 deficiency root-cause audit updating live remediation card
   - Scope cards linking directly to pathway filter
   - 4-Step interactive workflow highlighting signature Step-Green (#7c9a7a)
   - Click-to-Flip Outcomes Spotlight Card (Founder Quote <-> Clearance Timeline)
   - Filterable Regulatory Pathway Directory + One-Click Pre-fill into Intake Form
   - Live Estimated Clearance Window calculator inside Consultation Intake
   - Smooth 0fr -> 1fr FAQ Accordion & Complete Bilingual Switcher (zh-CN / en)
   ========================================================================== */

(() => {
  const I18N = {
    zh: {
      'brand.name': 'PULSEPATH 脉准',
      'nav.n1': '发补归因诊断',
      'nav.n2': '注册门类',
      'nav.n3': '四步法',
      'nav.n4': '准入路径库',
      'nav.n5': '透明报价',
      'nav.cta': '免费预审评估',
      'nav.menu': '菜单',
      'hero.badge': 'ISO 13485 体系认证 · 32 国准入通道 · 始于 2012',
      'hero.t1': '让重磅器械',
      'hero.t2': '更早、更稳',
      'hero.t3': '获批上市。',
      'hero.sub': '资深法规首席工程师与临床撰稿人全程一对一主导您的 NMPA、FDA 510(k) 与 EU MDR 注册案卷，从源头规避补正停滞与检测返工。',
      'hero.cta1': '预约 30 分钟免费预审 →',
      'hero.cta2': '查看四阶段交付法',
      'hero.accLabel': '覆盖权威监管体系与测试协议',
      'hero.floatSub': '2026 首轮审评一次放行率',
      'hero.floatPill': 'CNAS / ISO 13485 合规中',
      'ticker.head': '实时获批卷宗动态 · 今日更新（悬停可暂停细读）',
      'prob.eyebrow': '临床与安规发补审计 · The Problem We Solve',
      'prob.h1': '缺乏首席法规预审时，',
      'prob.h2': '一次失误',
      'prob.h3': '往往拖慢商业化 9 个月。',
      'prob.avoidTitle': '项注册发补原本可在递交前彻底避免',
      'prob.avoidDesc': '点击右侧任意历史发补主因，查看脉准实验室在立项预审期如何提前工程堵漏。',
      'scope.eyebrow': '全类别器械覆盖 · What We Handle',
      'scope.h1': '每一条',
      'scope.h2': '临床准入赛道',
      'scope.h3': '皆有专线工程团队。',
      'app.eyebrow': '关于脉准 · Built on Clearances',
      'app.h1': '立足真实',
      'app.h2': '批件与数据，',
      'app.h3': '而非口头承诺。',
      'app.here': '工程样机定型，对比器械路径与临床方案尚不明朗',
      'app.mid': '专属首席引导 →',
      'app.there': '零发补签发注册证，顺利进入全球医院采购目录',
      'app.s1': '成功拿证高端器械',
      'app.s2': '连续合规实战年限',
      'app.s3': '首轮核准放行率',
      'app.darkTag': '今日仍有专家预审档期',
      'app.darkTitle': '预约免费 30 分钟路径预审会',
      'app.darkSub': '不强推全包合约，先为您坦诚拆解真实现金预算与临床免检窗口。',
      'app.c1': '坦诚评估主等同器械（Predicate）可对比性',
      'app.c2': '拆解安规 EMC / 生物相容性排期与官方规费',
      'app.c3': '默认签署双向保密协议（NDA），图纸零泄露风险',
      'app.c4': '工作日 12 小时内由分管总监亲自回复',
      'app.darkBtn': '立即锁定预审席位 →',
      'trust.t1.h': '控量不求多 · 精密高于吞吐',
      'trust.t1.d': '每位首席工程师同期仅限主导 4 个三类或创新项目，绝不外包初级写手。',
      'trust.t2.h': '全链路体系认证',
      'trust.t2.d': '内部案卷质量严格对齐 ISO 13485:2016 与 IEC 62304 软件生命周期规范。',
      'trust.t3.h': '单人统筹全生命周期',
      'trust.t3.d': '没有踢皮球与呼叫中心，同一位工程师陪您走完检验、临床、答辩到拿证。',
      'steps.eyebrow': '四步交付节奏 · How It Works',
      'steps.h1': '像研发伴侣般',
      'steps.h2': '沉稳可控，',
      'steps.h3': '绝非冷冰冰的外包工单。',
      'stories.eyebrow': '拿证团队证言 · Clinical Outcomes',
      'stories.h1': '真实研发团队，',
      'stories.h2': '真实临床跨越。',
      'stories.cta': '开启您的拿证案卷 →',
      'stories.rateKicker': '综合客户满意评分',
      'stories.rateSub': '累计服务超过 180 家高成长医疗器械与 AI 诊断创新企业',
      'routes.eyebrow': '全球准入路径数据库 · Regulatory Pathways',
      'routes.h1': '检索您的目标市场与',
      'routes.h2': '最优审评通道。',
      'contact.eyebrow': '立即启动预审 · Free 30-Min Consultation',
      'contact.h1': '每一张批件，',
      'contact.h2': '都始于一次',
      'contact.h3': '深度技术对话。',
      'contact.hours': '周一至周五 · 09:00–18:30 (CST) · 专家直连',
      'contact.sla': '工作日 12 小时内寄出书面路径与周期初评',
      'contact.addrTitle': '苏州生物医药产业园 B2 / 波士顿 Kendall 实验室',
      'contact.addrSub': '支持样机线下预检对接与线上加密审阅',
      'contact.formTitle': '预约专属合规预审评估',
      'form.name': '姓名 / 研发负责人*',
      'form.namePh': '例如：张工 / 首席医学官',
      'form.email': '企业邮箱*',
      'form.market': '目标注册法规市场*',
      'form.type': '器械技术分类*',
      'form.stage': '当前研发与检验进展*',
      'form.notes': '器械适应症与核心壁垒简述',
      'form.notesPh': '简述适用人群、主要能量形式或拟对比的已上市同类器械...',
      'form.submit': '提交预审并生成 NDA 回执 →',
      'price.eyebrow': '透明阶梯服务费 · Pricing',
      'price.h1': '结构清晰透明，',
      'price.h2': '无隐形追加费。',
      'price.t1.tag': '案卷自申预审版',
      'price.t1.name': 'Essentials 差距诊断',
      'price.t1.desc': '适合已有成熟法规专员、需独立外部专家对注册卷宗逐页“红队”审阅的团队。',
      'price.t1.unit': '/ 单个注册案',
      'price.t1.f1': '主等同器械对比表精校',
      'price.t1.f2': '安规及软件文档缺陷清单',
      'price.t1.f3': '官方发补模拟提问演练',
      'price.cta': '选择此方案',
      'price.t2.tag': '主推全托管 · 从样机到批件',
      'price.t2.name': 'Full Clearance 全流程托管',
      'price.t2.desc': '首席工程师统筹送检对接、英文/中文核心卷宗撰稿、官方系统递交及专家审评会陪答。',
      'price.t2.unit': '/ 全周期单通道',
      'price.t2.f1': 'EMC / 生物相容性实验室陪检统筹',
      'price.t2.f2': '全套技术文件 / CER / IFU 原创撰写',
      'price.t2.f3': 'NMPA eRPS / FDA eSTAR 直接递交托管',
      'price.t2.f4': '无限次发补响应直至下发正式注册证',
      'price.ctaFeat': '预约全托管预审 →',
      'price.t3.tag': '多国同步扩张 · 中美欧并行',
      'price.t3.name': 'Global Parallel 并行护航',
      'price.t3.desc': '一套标准化动物/临床前母本数据同时支撑 FDA 510(k)、EU MDR 与 NMPA 审评，消除重复测试。',
      'price.t3.unit': '/ 双市场统筹',
      'price.t3.f1': '中美欧三地兼容性测试矩阵设计',
      'price.t3.f2': 'ISO 13485 体系与海外工厂飞检辅导',
      'price.t3.f3': '驻美 / 驻欧法规代表 (US Agent / EC Rep)',
      'faq.eyebrow': '常见疑虑解答 · FAQs',
      'faq.title': '工程与临床负责人的高频问题',
      'bottom.tag': '启动您的注册路线图 · 420+ 器械已获批',
      'bottom.t1': '让专业合规团队接管繁文缛节，',
      'bottom.t2': '专注您的核心医工创新。',
      'bottom.cta': '立即预约免费预审 →',
      'footer.about': '始自 2012 年，专注于有源手术器械、微创植入耗材与 AI 医疗软件（SaMD）的全球临床与法规加速落地。',
      'footer.c1': '站点导航',
      'footer.c2': '主力准入通道',
      'footer.c3': '联络中心',
      'footer.copy': '© 2026 PULSEPATH MedReg · 仅作跨界体验重构研究示例',
      'footer.report': '查看逆向设计分析报告 →'
    },
    en: {
      'brand.name': 'PULSEPATH MedReg',
      'nav.n1': 'Refusal Audit',
      'nav.n2': 'Device Scope',
      'nav.n3': 'How It Works',
      'nav.n4': 'Pathways',
      'nav.n5': 'Pricing',
      'nav.cta': 'Free Pre-Check',
      'nav.menu': 'Menu',
      'hero.badge': 'ISO 13485 Certified · 32 Regulatory Jurisdictions · Est. 2012',
      'hero.t1': 'Your device path to',
      'hero.t2': 'clearance',
      'hero.t3': 'made certain.',
      'hero.sub': 'One dedicated principal regulatory engineer from your first predicate check to agency approval across NMPA, FDA 510(k), and EU MDR.',
      'hero.cta1': 'Book 30-Min Pre-Check →',
      'hero.cta2': 'How Our Process Works',
      'hero.accLabel': 'Accredited Across Major Jurisdictions & Standards',
      'hero.floatSub': '2026 First-Cycle Clearance Rate',
      'hero.floatPill': 'ISO 13485 Audited',
      'ticker.head': 'Live cleared dossiers · Updated today (Hover to pause)',
      'prob.eyebrow': 'The Problem We Solve · Pre-Submission Audit',
      'prob.h1': 'Without principal review,',
      'prob.h2': 'one mistake',
      'prob.h3': 'delays commercialization by 9 months.',
      'prob.avoidTitle': 'major deficiency notices could be prevented upfront',
      'prob.avoidDesc': 'Select any root-cause row on the right to inspect PulsePath’s pre-submission engineering fix.',
      'scope.eyebrow': 'What We Handle · Engineering Verticals',
      'scope.h1': 'Every',
      'scope.h2': 'regulatory pathway,',
      'scope.h3': 'staffed by domain specialists.',
      'app.eyebrow': 'About PulsePath · Built on Clearances',
      'app.h1': 'Built on',
      'app.h2': 'clearances,',
      'app.h3': 'not sales promises.',
      'app.here': 'Prototype frozen, unclear predicate equivalence or bench gaps',
      'app.mid': 'Principal guidance →',
      'app.there': 'Cleared cleanly into hospital formularies worldwide',
      'app.s1': 'Cleared Devices',
      'app.s2': 'Active Years',
      'app.s3': 'First-Cycle Rate',
      'app.darkTag': 'Pre-Check Slots Open Today',
      'app.darkTitle': 'Book a free 30-minute route scoping session',
      'app.darkSub': 'Honest technical feedback before locking lab testing budgets.',
      'app.c1': 'Honest predicate & substantial equivalence viability audit',
      'app.c2': 'Exact EMC, biocompatibility & official agency fee timeline',
      'app.c3': 'Mutual NDA active from minute one—zero IP exposure',
      'app.c4': 'Written response from a principal engineer within 12 hours',
      'app.darkBtn': 'Lock Your Pre-Check Slot →',
      'trust.t1.h': 'Precision over volume',
      'trust.t1.d': 'Principal leads cap active Class III programs at 4 concurrent builds.',
      'trust.t2.h': 'ISO 13485 Governed',
      'trust.t2.d': 'Every dossier follows IEC 62304, ISO 14971, and QSR/MDR templates.',
      'trust.t3.h': 'One Engineer, Start to Seal',
      'trust.t3.d': 'Zero call centers or rotating coordinators—continuous case ownership.',
      'steps.eyebrow': 'How It Works · Four Clear Gates',
      'steps.h1': 'Clearance support that feels',
      'steps.h2': 'calibrated,',
      'steps.h3': 'never chaotic.',
      'stories.eyebrow': 'Client Outcomes · Real Hardware Shipped',
      'stories.h1': 'Real MedTech teams,',
      'stories.h2': 'real market access.',
      'stories.cta': 'Start Your Dossier →',
      'stories.rateKicker': 'Verified Sponsor Rating',
      'stories.rateSub': 'Trusted by 180+ surgical hardware, implant, and AI SaMD innovators',
      'routes.eyebrow': 'Global Regulatory Directory · Filter by Market',
      'routes.h1': 'Inspect every',
      'routes.h2': 'clearance pathway.',
      'contact.eyebrow': 'Start With a Technical Review · 30 Min Free',
      'contact.h1': 'Every certificate',
      'contact.h2': 'starts with a',
      'contact.h3': 'precise conversation.',
      'contact.hours': 'Mon–Fri · 09:00–18:30 (CST) · Direct Principal Desk',
      'contact.sla': 'Written pathway scoping sent within 12 business hours',
      'contact.addrTitle': 'Suzhou BioBay Lab B2 / Boston Kendall Suite',
      'contact.addrSub': 'Bench hardware pre-inspection & encrypted eSTAR room',
      'contact.formTitle': 'Schedule Your Free Scoping Review',
      'form.name': 'Full Name / R&D Lead*',
      'form.namePh': 'e.g. Dr. Lin / VP of Regulatory',
      'form.email': 'Work Email*',
      'form.market': 'Target Market*',
      'form.type': 'Device Technology*',
      'form.stage': 'Current Lab Stage*',
      'form.notes': 'Indications & Predicate Summary',
      'form.notesPh': 'Brief summary of intended use, energy source, or target predicate device...',
      'form.submit': 'Generate NDA Scoping Brief →',
      'price.eyebrow': 'Pricing · Transparent Retainers',
      'price.h1': 'Clear milestones, zero',
      'price.h2': 'billing surprises.',
      'price.t1.tag': 'Red-Team Review',
      'price.t1.name': 'Essentials Dossier Audit',
      'price.t1.desc': 'Ideal for internal QA teams seeking senior agency-level red-lining prior to upload.',
      'price.t1.unit': '/ dossier',
      'price.t1.f1': 'Predicate equivalence matrix verification',
      'price.t1.f2': 'EMC / IEC 62304 gap & labeling inspection',
      'price.t1.f3': 'Simulated reviewer RTA question drill',
      'price.cta': 'Select Audit Plan',
      'price.t2.tag': 'Most Selected · Full Ownership',
      'price.t2.name': 'Full Clearance Turnkey',
      'price.t2.desc': 'Principal lead coordinates certified lab testing, authors full CER/STED dossiers, submits eSTAR/eRPS, and handles all agency Q&As.',
      'price.t2.unit': '/ single market',
      'price.t2.f1': 'EMC & biocompatibility lab coordination',
      'price.t2.f2': 'End-to-end technical file, CER & IFU authoring',
      'price.t2.f3': 'Direct eSTAR / NMPA eRPS filing management',
      'price.t2.f4': 'Unlimited RTA & deficiency responses until cleared',
      'price.ctaFeat': 'Start Full Clearance →',
      'price.t3.tag': 'Multi-Jurisdiction Sync',
      'price.t3.name': 'Global Parallel Track',
      'price.t3.desc': 'Single harmonized preclinical test protocol feeding FDA 510(k), EU MDR, and NMPA simultaneously.',
      'price.t3.unit': '/ dual market',
      'price.t3.f1': 'Harmonized bench protocol avoiding re-testing',
      'price.t3.f2': 'ISO 13485 QMS & factory mock audit',
      'price.t3.f3': 'US Agent & EU Authorized Representative setup',
      'faq.eyebrow': 'Frequently Asked Questions',
      'faq.title': 'Technical answers before you commit.',
      'bottom.tag': '420+ Clearances Delivered · Next Window Open',
      'bottom.t1': 'Focus on engineering breakthroughs,',
      'bottom.t2': 'we’ll carry the submission.',
      'bottom.cta': 'Book Free Pre-Check →',
      'footer.about': 'Accelerating active surgical systems, implants, and AI SaMD clearances across NMPA, FDA, and EU MDR since 2012.',
      'footer.c1': 'Navigation',
      'footer.c2': 'Core Pathways',
      'footer.c3': 'Direct Desk',
      'footer.copy': '© 2026 PULSEPATH MedReg · Divergent UI Research Study',
      'footer.report': 'Read Reverse-Engineering Report →'
    }
  };

  const DOCKETS = [
    { nameZh: 'LumenEndo 4K 荧光内窥镜 · NMPA 三类', nameEn: 'LumenEndo 4K Scope · NMPA III', timeZh: '11 周 · 零发补获批', timeEn: '11 wks · Cleared', status: 'APPROVED' },
    { nameZh: 'CardioPulse AI 房颤软件 · FDA 510(k)', nameEn: 'CardioPulse AI SaMD · FDA 510(k)', timeZh: '98 天 · E-STAR 放行', timeEn: '98d · Cleared', status: 'CLEARED' },
    { nameZh: 'VascuStent 可降解冠脉支架 · EU MDR', nameEn: 'VascuStent Bio-Scaffold · EU MDR', timeZh: 'NB 终审通过', timeEn: 'NB Signed Off', status: 'CERTIFIED' },
    { nameZh: 'NeuroAblate 脉冲消融主机 · 创新通道', nameEn: 'NeuroAblate PFA Console · Priority', timeZh: '特别审评准入', timeEn: 'Priority Granted', status: 'PRIORITY' },
    { nameZh: 'OptiRetina 眼底辅助筛查 · De Novo', nameEn: 'OptiRetina AI Triage · De Novo', timeZh: '首创无对照获批', timeEn: 'De Novo Granted', status: 'CLEARED' }
  ];

  const CAUSES = [
    {
      id: 'ID 01',
      pct: 34,
      labelZh: '主等同器械（Predicate）选择错误或性能边界偏离',
      labelEn: 'Wrong Predicate Device / Non-Equivalent Energy Specs',
      fixZh: '工程预审介入：在冻结样机前建立 14 项关键电气与临床边界对比矩阵，锁定官方认可度最高且免临床概率最大的主等同对照型号。',
      fixEn: 'Pre-Submission Fix: Run a 14-point electrical & indication matrix before freezing hardware specs, isolating the cleanest SE predicate with zero clinical hold triggers.'
    },
    {
      id: 'ID 02',
      pct: 28,
      labelZh: 'IEC 60601 EMC / 安规或软件网络安全验证证据缺失',
      labelEn: 'Incomplete EMC / IEC 60601 / Cybersecurity Bench Logs',
      fixZh: '工程预审介入：在送往第三方 CNAS/NRTL 实验室前由硬件合规官执行摸底预扫，一次补齐骚扰极限、SBOM 漏洞清单与边界测试协议。',
      fixEn: 'Pre-Submission Fix: Execute bench pre-scans prior to NRTL booking, packaging emission limits, SBOM disclosures, and worst-case mode test logs properly.'
    },
    {
      id: 'ID 03',
      pct: 19,
      labelZh: '临床评价报告（CER）文献检索策略与可比性论证薄弱',
      labelEn: 'Weak Clinical Evaluation Report (CER) Justification',
      fixZh: '工程预审介入：联合临床医学博士按 MEDDEV 2.7/1 rev 4 重写双盲检索词条与等同性生物学-技术双轨论证表。',
      fixEn: 'Pre-Submission Fix: Rebuild MEDDEV 2.7/1 rev 4 search appraisals paired with biological, technical, and clinical equivalence grids.'
    },
    {
      id: 'ID 04',
      pct: 14,
      labelZh: '检测报告有效期与审评发补倒计时窗口错配',
      labelEn: 'Expired Bench Reports & Missed Deficiency Timelines',
      fixZh: '工程预审介入：采用全周期倒排甘特锁位，将动物实验、生物相容性 10993 报告出具时间与 eRPS/eSTAR 上传窗口严丝合缝咬合。',
      fixEn: 'Pre-Submission Fix: Critical-path Gantt synchronization between ISO 10993 final reports and submission cutoffs prevents costly report re-runs.'
    },
    {
      id: 'ID 05',
      pct: 11,
      labelZh: '软件风险分析（ISO 14971）未能闭环至代码验证用例',
      labelEn: 'Broken Traceability Matrix in IEC 62304 / ISO 14971',
      fixZh: '工程预审介入：直接导入您的 Git/Jira 需求库生成端到端双向追溯矩阵（RTM），确保每条高风险失效模式都有真实单元与系统测试记录。',
      fixEn: 'Pre-Submission Fix: Compile an unbroken Bidirectional Traceability Matrix linking every software hazard directly to verified test execution logs.'
    },
    {
      id: 'ID 06',
      pct: 9,
      labelZh: '说明书（IFU）、标签禁忌症与临床声称范围互相冲突',
      labelEn: 'Labeling / IFU Claims Exceeding Tested Indications',
      fixZh: '工程预审介入：逐字核对多语种外箱铭牌、UDI 编码与临床适应症边界，消除营销宣称触发审评扩大适用人群质询的风险。',
      fixEn: 'Pre-Submission Fix: Line-by-line claim scrubbing across carton labels, UDI strings, and IFU contraindications before uploading.'
    }
  ];

  const SCOPES = [
    {
      cat: 'fda',
      img: '/src/assets/images/pulsepath_medtech_lab_1796816353739.jpg',
      titleZh: '有源手术与光学器械',
      titleEn: 'Active Class II/III Hardware',
      descZh: '高能射频/激光主机、内窥镜系统、生命支持监护仪全套安规与性能递交。',
      descEn: 'RF/laser consoles, surgical scopes, and patient monitoring bench + clinical filings.'
    },
    {
      cat: 'samd',
      img: '/src/assets/images/pulsepath_cleanroom_audit_1796816353788.jpg',
      titleZh: 'AI 医疗软件 (SaMD)',
      titleEn: 'AI Diagnostics & SaMD',
      descZh: '医学影像深度学习算法、PCCP 预设变更控制计划与 IEC 62304 软件文档包。',
      descEn: 'Deep-learning triage algorithms, FDA PCCP change protocols, and IEC 62304 documentation.'
    },
    {
      cat: 'mdr',
      img: '/src/assets/images/pulsepath_medtech_lab_1796816353739.jpg',
      titleZh: '高端无源植入物',
      titleEn: 'Bio-Implants & Vascular',
      descZh: '骨科关节、神经导管及生物可吸收材料 ISO 10993 生物相容性与 MDR 临床评价。',
      descEn: 'Orthopedic, neurovascular, and resorbable scaffolds with full ISO 10993 + CER.'
    },
    {
      cat: 'nmpa',
      img: '/src/assets/images/pulsepath_cleanroom_audit_1796816353788.jpg',
      titleZh: '伴随诊断与 IVD',
      titleEn: 'IVD & Companion Diagnostics',
      descZh: '分子 POCT 微流控芯片、注册检验性能评估及多中心临床对照方案设计。',
      descEn: 'Microfluidic POC cartridges, analytical validation studies, and multi-site clinical trials.'
    }
  ];

  const STEPS = [
    {
      num: 'Step 01',
      timeZh: '30 分钟 · 免费',
      timeEn: '30 min · Free',
      titleZh: '产品定界与主等同路径锁定',
      titleEn: 'Classification & Predicate Audit',
      descZh: '明确注册分类代码（Code）、豁免临床可能性，并对比三条可行路径的时间与现金总成本。',
      descEn: 'Map exact product codes, clinical exemption feasibility, and fastest comparative routes.'
    },
    {
      num: 'Step 02',
      timeZh: '2–3 周 · 摸底排雷',
      timeEn: '2–3 wks · Bench Lock',
      titleZh: '样机合规预检与缺口清零',
      titleEn: 'Gap Analysis & Lab Readiness',
      descZh: '在正式花大钱送检前逐项验证安规、EMC、生物相容及软件文档，确保一次性通过型检。',
      descEn: 'Pre-audit EMC, ISO 10993, and software traceability prior to formal laboratory testing.'
    },
    {
      num: 'Step 03',
      timeZh: '8–16 周 · 递交审评',
      timeEn: '8–16 wks · eSTAR / eRPS',
      titleZh: '案卷撰写、官方递交与发补陪答',
      titleEn: 'Dossier Authoring & Agency Q&A',
      descZh: '首席工程师亲自撰写核心技术文件并提交官方系统，全程主导 RTA 预审与发补答复。',
      descEn: 'Direct authoring, eSTAR/eRPS submission, and full defense during regulatory review cycles.'
    },
    {
      num: 'Step 04',
      timeZh: '长期 · 体系伴行',
      timeEn: 'Ongoing · PMS Guard',
      titleZh: '注册证签发与上市后变更护航',
      titleEn: 'Clearance & Post-Market Updates',
      descZh: '协助落地生产体系核查、UDI 赋码及后续软硬件迭代的变更备案与海外拓展。',
      descEn: 'QMS inspection support, UDI registration, and seamless follow-on generation filings.'
    }
  ];

  const STORIES = [
    {
      quoteZh: '“此前我们自己申报 510(k) 因性能基准差吃过一次 RTA 退回。脉准重构对照矩阵后，98 天直接一次性放行。”',
      quoteEn: '“After our in-house 510(k) hit an RTA hold, PulsePath re-engineered our predicate table and secured clearance in 98 days.”',
      authorZh: '林博士 · 心血管介入 CTO · 上海',
      authorEn: 'Dr. Lin · Vascular Robotics CTO · Shanghai'
    },
    {
      quoteZh: '“AI 皮肤病辅助软件把 PCCP 预设变更计划一起打包过审，省下今后每次模型微调重新拿证的半年时间。”',
      quoteEn: '“Packaging a Predetermined Change Control Plan with our SaMD cleared future model updates without repeat submissions.”',
      authorZh: 'Hannah Chen · 视觉诊断 CEO · 波士顿',
      authorEn: 'Hannah Chen · MedVision AI CEO · Boston'
    },
    {
      quoteZh: '“同一批猪实验与疲惫测试数据直接兼顾了 NMPA 三类与 EU MDR，为 A 轮前省下超过 180 万元重复检验经费。”',
      quoteEn: '“One harmonized preclinical protocol satisfied both NMPA Class III and EU MDR, saving $250k prior to our Series A.”',
      authorZh: '周总监 · 脊柱微创研发 VP · 苏州',
      authorEn: 'VP Zhou · Spine Implants · Suzhou'
    }
  ];

  const PATHWAYS = [
    {
      cat: 'fda',
      titleZh: 'FDA 510(k) 实质等同通道（eSTAR 电子递交）',
      titleEn: 'FDA 510(k) Substantial Equivalence (eSTAR)',
      descZh: '适用于能找到 1976 年后合法上市相似器械（Predicate）的有源主机及通用耗材，临床免除率最高。',
      descEn: 'Fastest clearance track for Class II hardware matching legally marketed US predicate devices.',
      weeksZh: '官方审评约 90 个工作日（合计 4–6 月）',
      weeksEn: '90-day FDA clock (4–6 months total)',
      pct: 42,
      tiers: ['Class II', 'Predicate SE']
    },
    {
      cat: 'nmpa',
      titleZh: 'NMPA 创新医疗器械特别审查 + 三类注册',
      titleEn: 'NMPA Priority Innovation & Class III Track',
      descZh: '面向拥有核心中国发明专利且具有显著临床应用价值的国产/进口首创重磅设备，享专人早期介入指导。',
      descEn: 'Dedicated CMDE early-consultation priority pathway for novel domestic or imported breakthroughs.',
      weeksZh: '优先队列提速约 40%（合计 7–11 月）',
      weeksEn: '~40% priority acceleration (7–11 mos)',
      pct: 72,
      tiers: ['Class III', 'Innovation Fast-Track']
    },
    {
      cat: 'mdr',
      titleZh: 'EU MDR 2017/745 欧盟 CE 公告机构取证',
      titleEn: 'EU MDR 2017/745 Notified Body CE Mark',
      descZh: '覆盖 IIa / IIb / III 类器械全套 Annex II/III 技术文档编制、PMCF 计划与资深临床评价报告（CER）。',
      descEn: 'Complete Annex II/III technical documentation, CER authoring, and Notified Body defense.',
      weeksZh: '公告机构排期约 8–12 个月',
      weeksEn: '8–12 months NB cycle',
      pct: 84,
      tiers: ['Class IIb/III', 'EU Rep Included']
    },
    {
      cat: 'samd',
      titleZh: 'AI / 独立医疗软件 SaMD + PCCP 迭代护航',
      titleEn: 'AI / SaMD + FDA PCCP Pre-Approved Protocol',
      descZh: '专为临床影像辅助决策与可穿戴慢病算法定制，规范多中心回顾性/前瞻性数据集统计边界。',
      descEn: 'Calibrated retrospective & prospective multi-center dataset architecture for clinical AI.',
      weeksZh: '软件验证 + 审评约 5–8 个月',
      weeksEn: '5–8 months software cycle',
      pct: 56,
      tiers: ['IEC 62304', 'PCCP Enabled']
    },
    {
      cat: 'nmpa',
      titleZh: '同品种临床评价免临床试验（NMPA / FDA 双用）',
      titleEn: 'Clinical Evaluation Exemption via Equivalence',
      descZh: '通过严密的台架物理测试与同类上市产品文献对比论证免做大规模人体试验，大幅压缩上市现金流消耗。',
      descEn: 'Rigorous bench equivalence replacing costly human multi-center trials where permitted.',
      weeksZh: '省去 12+ 个月临床入组周期',
      weeksEn: 'Saves 12+ months trial window',
      pct: 36,
      tiers: ['Zero Trial', 'Bench Equivalence']
    }
  ];

  const FAQS = [
    {
      qZh: '我们的核心原型样机还在微调，什么时候引入合规工程最划算？',
      qEn: 'Our hardware prototype is still iterating—when should we bring in regulatory engineering?',
      aZh: '在结构与电路板（PCBA）冻结前的“工程样机收尾前 4–6 周”介入最省钱。此时仅需调整微小的绝缘爬电距离、滤波电容或软件告警文字，即可避免日后进入检测所因安规不合格而彻底重改模具与板卡的 3–6 个月返工。',
      aEn: 'Ideal timing is 4–6 weeks prior to PCB and enclosure design freeze. Early EMC, creepage/clearance, and alarm-state adjustments eliminate costly re-tooling delays after lab testing fails.'
    },
    {
      qZh: '你们和传统只管翻译递交的代理中介有什么本质区别？',
      qEn: 'How does PulsePath differ from standard translation-style filing agencies?',
      aZh: '传统中介只负责收集工厂交来的现成资料按格式提交，一旦局方发补技术问题就只能停滞等待企业自答。脉准配置具备真实硬件安规、生物相容性及临床医学背景的首席工程师，直接帮您写核心论据、陪跑摸底测试并承担发补实质应答。',
      aEn: 'Traditional brokers merely format client files. PulsePath assigns principal engineers with hardware, biocompatibility, and biostatistics fluency who author the technical narrative and defend every agency query.'
    },
    {
      qZh: '能否用同一套测试数据同时申报中国 NMPA 与美国 FDA？',
      qEn: 'Can one test campaign feed both China NMPA and US FDA submissions?',
      aZh: '可以，但前提必须在送检前设计“双标兼容实验协议”。例如生物相容性 ISO 10993 与电磁兼容测试若只做局部标准往往不能互认；我们会帮您规划满足两国公认实验室资质与极值参数的单一母本试验包，减少 35% 以上重复烧钱。',
      aEn: 'Yes—when protocols are harmonized beforehand across GLP lab standards and worst-case configurations, cutting redundant testing spend by over 35%.'
    },
    {
      qZh: '如果项目需要保密，发给你们的电路图纸与算法文档如何保障安全？',
      qEn: 'How do you protect proprietary schematics and AI training architectures?',
      aZh: '我们在首次 30 分钟预审会议前即默认提供双向 NDA 保密协议。所有研发文件托管于符合 ISO 27001 的独立加密审阅室，不混用外部兼职翻译人员。',
      aEn: 'Mutual NDAs apply from the very first scoping call. Files stay inside ISO 27001 encrypted review rooms handled strictly by full-time engineering leads.'
    }
  ];

  let lang = 'zh';
  let activeCauseIdx = 0;
  let activeStepIdx = 1; // Signature Step-Green defaults to Step 02 like reference Visaro!
  let spotlightFlipped = false;
  let activeRouteCat = 'all';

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
    qs('#ppLangToggle').textContent = lang === 'zh' ? 'EN / 中文' : '中文 / EN';
    renderTicker();
    renderCauses();
    renderScopes();
    renderSteps();
    renderSpotlight();
    renderStories();
    renderRouteTabs();
    renderRoutes();
    renderFaqs();
    updateCycleEstimate();
  }

  /* ========================================================================
     Mobile Nav Drawer
     ======================================================================== */
  const mobileBtn = qs('#ppMobileBtn');
  const mobileDrawer = qs('#ppMobileDrawer');
  mobileBtn.addEventListener('click', () => {
    const open = !mobileDrawer.classList.contains('is-open');
    mobileDrawer.classList.toggle('is-open', open);
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  qsa('a', mobileDrawer).forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     Live Dossier Marquee
     ======================================================================== */
  function renderTicker() {
    const items = [...DOCKETS, ...DOCKETS, ...DOCKETS];
    qs('#ppDocketTrack').innerHTML = items.map((d) => `
      <div class="pp-docket-pill">
        <div>
          <strong style="font-size:0.9rem;">${lang === 'zh' ? d.nameZh : d.nameEn}</strong>
          <div style="font-size:0.78rem;color:var(--fg-muted);">${lang === 'zh' ? d.timeZh : d.timeEn}</div>
        </div>
        <span class="pp-docket-status">${d.status}</span>
      </div>`).join('');
  }

  /* ========================================================================
     Interactive 7/10 Root-Cause Diagnostic Breakdown
     ======================================================================== */
  function renderCauses() {
    const causeList = qs('#ppCauseList');
    const remCard = qs('#ppRemediationCard');
    const active = CAUSES[activeCauseIdx];

    causeList.innerHTML = CAUSES.map((c, idx) => `
      <button
        class="pp-cause-row ${idx === activeCauseIdx ? 'is-active' : ''}"
        type="button"
        role="tab"
        aria-selected="${idx === activeCauseIdx}"
        data-cause-idx="${idx}"
      >
        <div class="pp-cause-bar" style="width:${c.pct * 2}%;"></div>
        <span class="pp-cause-label">
          <strong style="font-size:0.75rem;color:var(--fg-muted);margin-right:0.5rem;">${c.id}</strong>
          <span style="font-weight:600;font-size:0.95rem;">${lang === 'zh' ? c.labelZh : c.labelEn}</span>
        </span>
        <span class="pp-cause-pct">${c.pct}%</span>
      </button>`).join('');

    remCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.55rem;">
        <span style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;color:var(--accent-coral);">${active.id} · ${active.pct}% ROOT CAUSE</span>
        <a href="#contact" style="font-size:0.8rem;font-weight:600;color:#a6cca3;">${lang === 'zh' ? '预约堵漏预审 →' : 'Fix Before Filing →'}</a>
      </div>
      <p style="margin:0;font-size:0.92rem;line-height:1.58;color:rgba(255,255,255,0.92);">${lang === 'zh' ? active.fixZh : active.fixEn}</p>`;

    qsa('[data-cause-idx]', causeList).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCauseIdx = Number(btn.getAttribute('data-cause-idx'));
        renderCauses();
      });
    });
  }

  /* ========================================================================
     What We Handle (4 Editorial Scope Cards)
     ======================================================================== */
  function renderScopes() {
    qs('#ppScopeGrid').innerHTML = SCOPES.map((sc) => `
      <article class="pp-scope-card pp-reveal is-visible">
        <div>
          <div class="pp-scope-img">
            <img src="${sc.img}" alt="${lang === 'zh' ? sc.titleZh : sc.titleEn}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.2'" />
          </div>
          <div class="pp-scope-body">
            <h3 style="margin:0 0 0.45rem;font-size:1.2rem;font-weight:600;">${lang === 'zh' ? sc.titleZh : sc.titleEn}</h3>
            <p style="margin:0 0 1rem;color:var(--fg-muted);font-size:0.9rem;line-height:1.5;">${lang === 'zh' ? sc.descZh : sc.descEn}</p>
          </div>
        </div>
        <button class="pp-btn pp-btn--soft" style="width:100%;padding:0.65rem 1rem;" type="button" data-jump-cat="${sc.cat}">
          ${lang === 'zh' ? '检索对应路径 →' : 'Filter Pathways →'}
        </button>
      </article>`).join('');

    qsa('[data-jump-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRouteCat = btn.getAttribute('data-jump-cat');
        renderRouteTabs();
        renderRoutes();
        qs('#routes').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ========================================================================
     How It Works (Steps 01-04 + Signature Step-Green Highlight)
     ======================================================================== */
  function renderSteps() {
    qs('#ppStepsGrid').innerHTML = STEPS.map((st, idx) => `
      <button
        class="pp-step-card ${idx === activeStepIdx ? 'is-step-green' : ''}"
        type="button"
        data-step-idx="${idx}"
      >
        <div>
          <div style="font-size:0.78rem;font-weight:700;opacity:0.75;margin-bottom:0.55rem;">${st.num}</div>
          <h3 style="margin:0 0 0.65rem;font-size:1.22rem;line-height:1.25;">${lang === 'zh' ? st.titleZh : st.titleEn}</h3>
          <p style="margin:0;font-size:0.9rem;line-height:1.55;color:${idx === activeStepIdx ? 'rgba(255,255,255,0.88)' : 'var(--fg-muted)'};">${lang === 'zh' ? st.descZh : st.descEn}</p>
        </div>
        <span class="pp-step-badge">${lang === 'zh' ? st.timeZh : st.timeEn}</span>
      </button>`).join('');

    qsa('[data-step-idx]', qs('#ppStepsGrid')).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStepIdx = Number(btn.getAttribute('data-step-idx'));
        renderSteps();
      });
    });
  }

  /* ========================================================================
     Client Stories + Click-to-Flip Outcomes Spotlight Card
     ======================================================================== */
  const spotlightBox = qs('#ppFlipSpotlight');

  function renderSpotlight() {
    if (!spotlightFlipped) {
      spotlightBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="pp-sage-chip" style="background:rgba(124,154,122,0.22);color:#b7dfb4;">FDA 510(k) · K260412</span>
          <span style="font-size:0.8rem;opacity:0.75;">${lang === 'zh' ? '点击翻面查看审评实录 ↻' : 'Click to flip proof log ↻'}</span>
        </div>
        <p style="margin:0;font-size:1.25rem;line-height:1.45;font-weight:500;">
          ${lang === 'zh'
            ? '“我们在动物热损伤实验模型上原本陷入死胡同，脉准首席工程师用两周重构台架等效模型，助我们一次性拿下 510(k) 并顺利完成 B 轮交割。”'
            : '“We were stuck on thermal injury justification until PulsePath rebuilt our bench equivalence model in two weeks—clearing 510(k) on cycle one just ahead of our Series B close.”'}
        </p>
        <div style="font-size:0.88rem;opacity:0.8;">${lang === 'zh' ? 'Dr. Marcus Tang · 微创能量外科创始合伙人' : 'Dr. Marcus Tang · Minimally Invasive Energy Founder'}</div>`;
    } else {
      spotlightBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.8rem;font-weight:700;color:var(--accent-coral);">${lang === 'zh' ? '审评里程碑真实审计 · K260412' : 'CLEARED AUDIT LOG · K260412'}</span>
          <span style="font-size:0.8rem;opacity:0.75;">${lang === 'zh' ? '点击翻回评语 ↻' : 'Click to flip back ↻'}</span>
        </div>
        <div style="display:grid;gap:0.75rem;">
          <div style="display:flex;justify-content:space-between;padding-bottom:0.55rem;border-bottom:1px solid rgba(255,255,255,0.12);">
            <span>Day 01 · ${lang === 'zh' ? '锁定 2 项高兼容性主等同器械' : 'Dual Predicate SE Matrix Locked'}</span><strong>✓</strong>
          </div>
          <div style="display:flex;justify-content:space-between;padding-bottom:0.55rem;border-bottom:1px solid rgba(255,255,255,0.12);">
            <span>Day 28 · ${lang === 'zh' ? 'IEC 60601-1-2 EMC 摸底零整改通过' : 'IEC 60601 EMC Passed First Run'}</span><strong>✓</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>Day 98 · ${lang === 'zh' ? 'eSTAR 一次放行签发 SE 批文' : 'FDA SE Clearance Issued (Zero RTA)'}</span><strong style="color:#a6cca3;">CLEARED</strong>
          </div>
        </div>`;
    }
  }

  spotlightBox.addEventListener('click', () => {
    spotlightFlipped = !spotlightFlipped;
    renderSpotlight();
  });
  spotlightBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      spotlightFlipped = !spotlightFlipped;
      renderSpotlight();
    }
  });

  function renderStories() {
    qs('#ppStoriesGrid').innerHTML = STORIES.map((st) => `
      <article class="pp-story-card">
        <p style="margin:0;font-size:0.95rem;line-height:1.6;">${lang === 'zh' ? st.quoteZh : st.quoteEn}</p>
        <div style="padding-top:0.85rem;border-top:1px solid var(--border-hairline);font-size:0.84rem;font-weight:600;color:var(--fg-muted);">
          ${lang === 'zh' ? st.authorZh : st.authorEn}
        </div>
      </article>`).join('');
  }

  /* ========================================================================
     Filterable Regulatory Pathway Directory (Visa Route Tabs)
     ======================================================================== */
  const ROUTE_CATS = [
    { id: 'all', zh: '全部准入通道', en: 'All Pathways' },
    { id: 'fda', zh: 'FDA 510(k)', en: 'FDA 510(k)' },
    { id: 'nmpa', zh: 'NMPA 三类/免临床', en: 'NMPA Class III' },
    { id: 'mdr', zh: '欧盟 EU MDR', en: 'EU MDR' },
    { id: 'samd', zh: 'AI / SaMD 软件', en: 'AI / SaMD' }
  ];

  function renderRouteTabs() {
    qs('#ppRouteTabs').innerHTML = ROUTE_CATS.map((c) => `
      <button
        class="pp-tab-btn ${c.id === activeRouteCat ? 'is-active' : ''}"
        type="button"
        role="tab"
        aria-selected="${c.id === activeRouteCat}"
        data-route-cat="${c.id}"
      >${lang === 'zh' ? c.zh : c.en}</button>`).join('');

    qsa('[data-route-cat]', qs('#ppRouteTabs')).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRouteCat = btn.getAttribute('data-route-cat');
        renderRouteTabs();
        renderRoutes();
      });
    });
  }

  function renderRoutes() {
    const list = activeRouteCat === 'all' ? PATHWAYS : PATHWAYS.filter((p) => p.cat === activeRouteCat);
    qs('#ppRoutesList').innerHTML = list.map((p) => `
      <article class="pp-route-row">
        <div>
          <h3 style="margin:0 0 0.35rem;font-size:1.15rem;font-weight:600;">${lang === 'zh' ? p.titleZh : p.titleEn}</h3>
          <p style="margin:0;color:var(--fg-muted);font-size:0.9rem;">${lang === 'zh' ? p.descZh : p.descEn}</p>
          <div class="pp-route-badges">
            ${p.tiers.map((tier) => `<span class="pp-tag-pill">${tier}</span>`).join('')}
          </div>
        </div>
        <div>
          <div style="font-size:0.84rem;font-weight:600;margin-bottom:0.45rem;">${lang === 'zh' ? p.weeksZh : p.weeksEn}</div>
          <div class="pp-route-timeline">
            <div class="pp-route-line"><div class="pp-route-line-fill" style="width:${p.pct}%;"></div></div>
          </div>
        </div>
        <button class="pp-btn pp-btn--soft" type="button" data-select-route="${p.cat}">
          ${lang === 'zh' ? '载入评估 →' : 'Assess →'}
        </button>
      </article>`).join('');

    qsa('[data-select-route]', qs('#ppRoutesList')).forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-select-route');
        const marketEl = qs('#ppMarket');
        const typeEl = qs('#ppDeviceType');
        if (cat === 'samd') {
          typeEl.value = 'samd';
        } else {
          marketEl.value = cat;
        }
        updateCycleEstimate();
        qs('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ========================================================================
     Consultation Intake Form + Live Estimated Clearance Window
     ======================================================================== */
  function updateCycleEstimate() {
    const m = qs('#ppMarket').value;
    const d = qs('#ppDeviceType').value;
    const estEl = qs('#ppLiveCycleEst');
    const windows = {
      nmpa: lang === 'zh' ? '7–11 个月' : '7–11 mos',
      fda: lang === 'zh' ? '4.5–6.5 个月' : '4.5–6.5 mos',
      mdr: lang === 'zh' ? '8–12 个月' : '8–12 mos',
      dual: lang === 'zh' ? '8–10 个月（并行）' : '8–10 mos (sync)'
    };
    const suffix = d === 'samd' ? (lang === 'zh' ? '（含软件算法审评）' : ' (incl. SaMD)') : '';
    estEl.textContent = lang === 'zh'
      ? `⏱ 预计审评窗口：${windows[m]}${suffix}`
      : `⏱ Est. Clearance Window: ${windows[m]}${suffix}`;
  }

  qs('#ppMarket').addEventListener('change', updateCycleEstimate);
  qs('#ppDeviceType').addEventListener('change', updateCycleEstimate);

  qs('#ppIntakeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const receipt = qs('#ppFormReceipt');
    receipt.hidden = false;
    receipt.textContent = lang === 'zh'
      ? '✓ 已生成加密预审档案 #PP-2026-904（附带标准 NDA）。分管首席合规工程师将在 12 小时内寄出路径对比简报。'
      : '✓ Encrypted Scoping Docket #PP-2026-904 logged with mutual NDA. A principal engineer replies within 12 hours.';
  });

  /* ========================================================================
     Smooth 0fr -> 1fr FAQs Accordion
     ======================================================================== */
  function renderFaqs() {
    const faqList = qs('#ppFaqList');
    faqList.innerHTML = FAQS.map((f, idx) => `
      <div class="pp-faq-item ${idx === 0 ? 'is-open' : ''}">
        <button class="pp-faq-trigger" type="button" aria-expanded="${idx === 0}">
          <span>${lang === 'zh' ? f.qZh : f.qEn}</span>
          <span aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="pp-faq-panel">
          <div class="pp-faq-inner">
            <p>${lang === 'zh' ? f.aZh : f.aEn}</p>
          </div>
        </div>
      </div>`).join('');

    qsa('.pp-faq-trigger', faqList).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.pp-faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
        btn.lastElementChild.textContent = isOpen ? '−' : '+';
      });
    });
  }

  qs('#ppLangToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    applyTranslations();
  });

  // Scroll reveal
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  qsa('.pp-reveal').forEach((el) => revObs.observe(el));

  applyTranslations();
})();
