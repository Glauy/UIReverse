const DIAG_ITEMS = [
  {
    id: 'clinical',
    pct: 34,
    zh: {
      label: '临床等效性比对路径误选',
      title: '临床等效性比对路径误选 · 占比 34%',
      body: '研发早期选用了无法追溯核心结构参数或非同一工作机制的对比器械，导致技术要求与同品种临床评价报告无法闭环。',
      fix: '在开模前完成同品种比对矩阵与免临床目录核验，平均提前规避 14 周补正等待。',
    },
    en: {
      label: 'Wrong clinical equivalence pathway',
      title: 'Wrong Clinical Equivalence Pathway · 34%',
      body: 'Early predicate device selection lacked traceable core parameters or identical mechanism, breaking technical file closure.',
      fix: 'Validate predicate equivalence matrix and exemption rules before tooling freeze, saving ~14 weeks.',
    },
  },
  {
    id: 'docs',
    pct: 28,
    zh: {
      label: 'EMC 电磁兼容与安规整改缺项',
      title: 'EMC 电磁兼容与安规整改缺项 · 占比 28%',
      body: 'YY 9706.102 与 IEC 60601 辐射抗扰度未在结构定型前摸底，送检退机重新改板造成实验室排队作废。',
      fix: '引入摸底实验室预扫与 PCB 屏蔽隔离评审，确保正式型检一次性通过。',
    },
    en: {
      label: 'Incomplete EMC & safety test files',
      title: 'Incomplete EMC & Safety Test Files · 28%',
      body: 'Skipping IEC 60601 / YY 9706 pre-compliance scans leads to hardware board re-spins and lost test lab slots.',
      fix: 'Pre-scan shielding and isolation margins prior to formal laboratory submission.',
    },
  },
  {
    id: 'cyber',
    pct: 19,
    zh: {
      label: '软件网络安全与 SBOM 文档缺失',
      title: '软件网络安全与 SBOM 文档缺失 · 占比 19%',
      body: '含算法或联网功能的器械未按新版导则提交第三方组件物料清单（SBOM）、威胁建模与渗透测试报告。',
      fix: '内置符合 NMPA/FDA 双要求的软件生命周期（IEC 62304）与漏洞追踪模板库。',
    },
    en: {
      label: 'Missing software cybersecurity & SBOM',
      title: 'Missing Software Cybersecurity & SBOM · 19%',
      body: 'Connected devices and AI SaMD submissions often fail due to missing threat modeling and third-party SBOM logs.',
      fix: 'Generate dual NMPA/FDA compliant IEC 62304 lifecycle and vulnerability traceability matrices.',
    },
  },
  {
    id: 'bio',
    pct: 14,
    zh: {
      label: '生物学评价与灭菌验证周期漏算',
      title: '生物学评价与灭菌验证周期漏算 · 占比 14%',
      body: '接触人体组织的耗材未提前并行安排 ISO 10993 浸提试验与 EO 残留老化验证，直接卡死发证进度。',
      fix: '通过材料化学表征优先豁免部分动物试验，并与型检并行排期。',
    },
    en: {
      label: 'Biocompatibility & sterilization scheduling gaps',
      title: 'Biocompatibility & Sterilization Gaps · 14%',
      body: 'Tissue-contact consumables underestimate ISO 10993 extractables and aging timelines, stalling final filing.',
      fix: 'Leverage chemical characterization waivers and run sterilization validation in parallel.',
    },
  },
  {
    id: 'queue',
    pct: 11,
    zh: {
      label: '检验排期与补正时限窗口错失',
      title: '检验排期与补正时限窗口错失 · 占比 11%',
      body: '错过一年一次的补正回复时限或未锁定省所/国检加急排期，导致项目直接按撤回重新缴费排队。',
      fix: '专职顾问日历锁控每一个法定倒计时节点，提前 45 天准备发补模拟答辩。',
    },
    en: {
      label: 'Missed lab slots & deficiency deadlines',
      title: 'Missed Lab Slots & Deadlines · 11%',
      body: 'Unmonitored statutory response timers or testing lab bottlenecks force full submission restarts.',
      fix: 'Milestone countdown tracking with pre-booked accredited lab slots and mock deficiency reviews.',
    },
  },
  {
    id: 'label',
    pct: 9,
    zh: {
      label: '说明书预期用途界定越界',
      title: '说明书预期用途界定越界 · 占比 9%',
      body: '市场宣传文案写入了超出临床验证范围的适应症宣称，引发审评中心对安全有效性的追加质询。',
      fix: '逐句校准 IFU 说明书与产品技术要求指标，精准匹配最低风险适用人群。',
    },
    en: {
      label: 'Overbroad intended use & IFU claims',
      title: 'Overbroad Intended Use Claims · 9%',
      body: 'Marketing-driven indications inside IFUs exceed clinical trial scope, triggering extra safety queries.',
      fix: 'Calibrate indication wording tightly to bench and clinical endpoints prior to filing.',
    },
  },
];

const STEPS = [
  {
    num: 'Step 01',
    zh: {
      title: '分类界定与免临床路径评估',
      time: '30 分钟 – 3 天',
      desc: '核对器械管理类别（II/III 类）、锁定最优比对器械或创新特别审查资格，给出清晰时间预算表。',
      checks: ['产品工作原理与结构组成拆解', 'NMPA / FDA / MDR 三端监管分类比对', '免临床目录与同品种可行性结论'],
    },
    en: {
      title: 'Classification & Clinical Pathway Scoping',
      time: '30 min – 3 days',
      desc: 'Confirm device risk class, select optimal predicate device or breakthrough pathway, and map realistic budgets.',
      checks: ['Mechanism & engineering breakdown', 'NMPA / FDA / MDR classification mapping', 'Clinical exemption & predicate feasibility'],
    },
  },
  {
    num: 'Step 02',
    zh: {
      title: '技术要求定稿与型式检验陪跑',
      time: '4 – 8 周',
      desc: '编写可落地的产品技术要求（PTR），组织摸底预检与实验室排期，消灭电磁兼容和软件文档退检。',
      checks: ['产品技术要求与检验项目锁定', 'EMC / 安规预扫摸底整改支持', 'IEC 62304 软件与网络安全文档归档'],
    },
    en: {
      title: 'PTR Authoring & Lab Testing Execution',
      time: '4 – 8 weeks',
      desc: 'Draft actionable product technical requirements, run EMC/safety pre-scans, and manage accredited lab queues.',
      checks: ['PTR specifications & test method lock', 'EMC & safety pre-compliance tuning', 'IEC 62304 & cybersecurity dossier build'],
    },
  },
  {
    num: 'Step 03',
    zh: {
      title: '注册卷宗递交与体系核查答辩',
      time: '6 – 14 周',
      desc: '提交电子申报（eRPS / eSTAR），陪同质量管理体系现场核查，并由前审评专家撰写专业发补答辩回复。',
      checks: ['eRPS / eSTAR 电子卷宗零差错递交', 'ISO 13485 / GMP 生产体系核查预演', '审评发补通知逐条技术答辩'],
    },
    en: {
      title: 'eRPS / eSTAR Filing & QMS Audit Defense',
      time: '6 – 14 weeks',
      desc: 'Submit structured electronic dossiers, prepare your cleanroom for QMS inspection, and author deficiency replies.',
      checks: ['Zero-defect eRPS / eSTAR compilation', 'ISO 13485 & GMP mock inspection', 'Point-by-point technical deficiency response'],
    },
  },
  {
    num: 'Step 04',
    zh: {
      title: '获证放行与多国联报扩展',
      time: '持续伴跑',
      desc: '拿到注册证后同步建立上市后警戒（PMS）、UDI 赋码，并基于已有技术文件快速复用至海外市场。',
      checks: ['UDI 唯一标识合规赋码上线', '上市后定期安全性更新报告（PSUR）', '基于已有卷宗低成本扩展东南亚/欧洲市场'],
    },
    en: {
      title: 'Clearance & Multi-Market Expansion',
      time: 'Ongoing',
      desc: 'Launch compliant UDI labeling, establish post-market surveillance, and repurpose core files for global rollout.',
      checks: ['UDI registry & label compliance', 'PSUR & post-market vigilance setup', 'Rapid dossier reuse across APAC & EU'],
    },
  },
];

const PATHWAYS = [
  {
    cat: 'nmpa',
    rate: '97%',
    zh: {
      badge: '中国 NMPA',
      title: '三类有源医疗器械注册',
      desc: '覆盖手术能量设备、内窥镜摄像系统与高频精密主机，含同品种比对与创新特别审查通道规划。',
      time: '6 – 9 个月',
    },
    en: {
      badge: 'China NMPA',
      title: 'Class III Active Device Filing',
      desc: 'End-to-end registration for surgical energy units and endoscopic systems, including predicate evaluation.',
      time: '6 – 9 months',
    },
  },
  {
    cat: 'fda',
    rate: '98%',
    zh: {
      badge: '美国 FDA',
      title: 'FDA 510(k) 实质等同清关',
      desc: '包含 Pre-Sub 官方沟通会、Predicate 比对矩阵构建与 eSTAR 电子数据包全套撰写递交。',
      time: '4 – 6 个月',
    },
    en: {
      badge: 'US FDA',
      title: 'FDA 510(k) Clearance',
      desc: 'Q-Sub agency meeting orchestration, predicate comparison matrix, and full eSTAR submission package.',
      time: '4 – 6 months',
    },
  },
  {
    cat: 'samd',
    rate: '96%',
    zh: {
      badge: 'AI / SaMD',
      title: 'AI 辅助诊断软件与数字疗法',
      desc: '针对医学影像 AI、深度学习辅诊算法的数据集偏倚评估、软件版本控制与 PCCP 变更计划。',
      time: '5 – 7 个月',
    },
    en: {
      badge: 'AI / SaMD',
      title: 'AI Diagnostics & Digital Therapeutics',
      desc: 'Algorithm bias evaluation, dataset governance, IEC 62304 documentation, and PCCP lifecycle planning.',
      time: '5 – 7 months',
    },
  },
  {
    cat: 'mdr',
    rate: '95%',
    zh: {
      badge: '欧盟 MDR',
      title: 'EU MDR CE 技术文件与 CER 认证',
      desc: '对接 BSI / TÜV 南德等公告机构，全流程编写 GSPR 核对表、CER 临床评估与 PMS 警戒系统。',
      time: '7 – 11 个月',
    },
    en: {
      badge: 'EU MDR',
      title: 'EU MDR Technical File & CER',
      desc: 'Notified Body coordination (BSI / TÜV), GSPR checklists, Clinical Evaluation Reports, and PMS rollout.',
      time: '7 – 11 months',
    },
  },
  {
    cat: 'nmpa',
    rate: '99%',
    zh: {
      badge: '快速准入',
      title: 'NMPA 二类免临床通道',
      desc: '精准比对国家免临床目录，快速锁定省级药监局优先审评窗口与检测绿色通道。',
      time: '3 – 4.5 个月',
    },
    en: {
      badge: 'Fast Track',
      title: 'Class II Clinical-Exempt Route',
      desc: 'Exempt catalog alignment, provincial NMPA fast-track filing, and accelerated lab test scheduling.',
      time: '3 – 4.5 months',
    },
  },
  {
    cat: 'fda',
    rate: '94%',
    zh: {
      badge: '日本 / 亚太',
      title: 'PMDA 与新加坡 HSA 互认直通',
      desc: '利用已获 FDA 510(k) 或 CE 批准背书，走 HSA 加速通道最快 8 周完成亚太商业化准入。',
      time: '2 – 4 个月',
    },
    en: {
      badge: 'APAC Fast-Track',
      title: 'Japan PMDA & Singapore HSA',
      desc: 'Leverage existing FDA or CE approvals via HSA abridged pathways for rapid APAC market entry.',
      time: '2 – 4 months',
    },
  },
];

const I18N = {
  zh: {
    'nav.hub': '← 返回合集',
    'nav.brand': 'PULSEPATH 脉准',
    'nav.diagnosis': '发补诊断',
    'nav.pathways': '注册路径',
    'nav.process': '四步流转',
    'nav.cases': '获批实录',
    'nav.cta': '免费路线评估',
    'hero.kicker': 'ISO 13485 · NMPA · FDA 510(k) · EU MDR · 覆盖 32 国临床准入',
    'hero.titleLead': '让精密医疗创新，更快抵达',
    'hero.titleAccent': '合法上市',
    'hero.subtitle':
      '从第一份分类界定问询到最终拿到注册证，一位资深前审评背景顾问全程统筹，告别外包层层转包、重复型检返工与动辄半年的发补延误。',
    'hero.primaryCta': '预约 30 分钟路线预审',
    'hero.secondaryCta': '查看四步取证流转',
    'hero.proof1': ' 首次发补通过率 (2026)',
    'hero.proof2': ' 获批三类与 FDA 证照',
    'hero.proof3': '支持创新器械绿色通道',
    'ticker.label': '近期真实放行卷宗 · 今日同步更新（悬停暂停细读）',
    'ticker.c1': '微创腔镜超声刀 · NMPA 三类',
    'ticker.t1': '11 周获批',
    'ticker.c2': 'AI 眼底筛查软件 · FDA 510(k)',
    'ticker.t2': '9 周获批',
    'ticker.c3': '可降解镁合金骨钉 · EU MDR',
    'ticker.t3': '14 周获批',
    'ticker.c4': '便携式脑电监测仪 · 日本 PMDA',
    'ticker.t4': '10 周获批',
    'ticker.c5': '连续动态血糖传感器 · 新加坡 HSA',
    'ticker.t5': '7 周获批',
    'ticker.status': '✓ 已发证',
    'diag.kicker': '01 · 退审与发补归因诊断',
    'diag.titleLead': '缺少专业前置把关，走错一步就会耽误',
    'diag.titleAccent': '数月研发周期',
    'diag.statCaption': '首次发补或撤回的注册申请本可提前规避',
    'diag.fixLabel': '脉准预审对策：',
    'diag.cta': '自测我的合规风险项',
    'bridge.kicker': '02 · 以终为始的注册陪伴',
    'bridge.titleLead': '用真实',
    'bridge.titleAccent': '获批结果',
    'bridge.titleTail': '说话，而非空头承诺',
    'bridge.here': '工程样机定型，标准与临床路线尚不清晰',
    'bridge.mid': '脉准全程督办',
    'bridge.there': '一次拿证放行，进院与出海销售合法合规',
    'bridge.m1': '累计服务企业',
    'bridge.m2': '审评实战沉淀',
    'bridge.m3': '首次递交获批率',
    'consult.kicker': '1 对 1 预审对话',
    'consult.title': '预约 30 分钟合规路线诊断',
    'consult.b1': '30 分钟深度对表，无需签署任何预付款协议',
    'consult.b2': '直接判定产品管理类别与临床豁免可行性',
    'consult.b3': '给出透明的检验机构排队周期与法规预算清单',
    'consult.b4': '严格签署双向 NDA，图纸与算法架构绝对保密',
    'consult.cta': '立即预约技术预审席位',
    'consult.sla': '通常在 12 工作小时内由专职主审顾问联系',
    'proc.kicker': '03 · 透明可控的四步流转',
    'proc.titleLead': '精准而有温度的',
    'proc.titleAccent': '全周期伴跑',
    'path.kicker': '04 · 全球主要市场准入路径库',
    'path.titleLead': '为你的器械找到最稳妥的',
    'path.titleAccent': '注册通道',
    'cases.kicker': '05 · 客户实证卷宗',
    'cases.titleLead': '真实拿证团队的',
    'cases.titleAccent': '时间与结果',
    'cases.rating': '4.9 / 5.0 · 基于 310+ 家合作医疗研发机构实名反馈',
    'calc.kicker': '06 · 在线取证周期与风险自测',
    'calc.title': '估算你的合规时间窗与关键卡点',
    'calc.qClass': '1. 器械或软件属性',
    'calc.qMarket': '2. 优先申报市场',
    'calc.qStage': '3. 当前研发阶段',
    'calc.resLabel': '预计合规交付周期',
    'form.title': '提交产品简况，预约前审评顾问 1 对 1 预审',
    'form.subtitle': '我们将根据你选择的申报市场与产品分类，附带发送对应模板的《预审技术资料核查清单》。',
    'form.name': '联系人与职务',
    'form.email': '工作邮箱或电话',
    'form.device': '器械预期用途与核心痛点',
    'form.submit': '提交并锁定 30 分钟免费预审',
    'footer.note': '基于 Visaro 视觉语法与诊断交互体系的跨领域合规服务原型',
  },
  en: {
    'nav.hub': '← Back to Hub',
    'nav.brand': 'PULSEPATH',
    'nav.diagnosis': 'Risk Audit',
    'nav.pathways': 'Pathways',
    'nav.process': 'How It Works',
    'nav.cases': 'Approvals',
    'nav.cta': 'Free Scoping Call',
    'hero.kicker': 'ISO 13485 · NMPA · FDA 510(k) · EU MDR · 32 Regulatory Jurisdictions',
    'hero.titleLead': 'Your shortest path to ',
    'hero.titleAccent': 'market clearance',
    'hero.subtitle':
      'One dedicated former-reviewer regulatory lead from first classification check to final certificate—eliminating agency handoffs, repeated lab testing, and avoidable 6-month deficiencies.',
    'hero.primaryCta': 'Book 30-Min Pre-Audit',
    'hero.secondaryCta': 'See 4-Step Process',
    'hero.proof1': ' First-Cycle Clearance (2026)',
    'hero.proof2': ' Approved Class III & FDA Certificates',
    'hero.proof3': 'Breakthrough Fast-Track Ready',
    'ticker.label': 'Live Cleared Dossiers · Updated Today (Hover to pause)',
    'ticker.c1': 'Ultrasonic Scalpel · NMPA Class III',
    'ticker.t1': '11 wks approved',
    'ticker.c2': 'AI Fundus Triage SaMD · FDA 510(k)',
    'ticker.t2': '9 wks approved',
    'ticker.c3': 'Bioresorbable Mg Anchor · EU MDR',
    'ticker.t3': '14 wks approved',
    'ticker.c4': 'Portable EEG Monitor · Japan PMDA',
    'ticker.t4': '10 wks approved',
    'ticker.c5': 'Continuous Glucose Sensor · HSA',
    'ticker.t5': '7 wks approved',
    'ticker.status': '✓ Cleared',
    'diag.kicker': '01 · Root-Cause Refusal Audit',
    'diag.titleLead': 'Without specialist guidance, one blind spot costs ',
    'diag.titleAccent': 'months of R&D',
    'diag.statCaption': 'Initial regulatory rejections could be avoided upfront',
    'diag.fixLabel': 'Pulsepath Fix: ',
    'diag.cta': 'Run Readiness Self-Check',
    'bridge.kicker': '02 · Built on Clearances',
    'bridge.titleLead': 'Built on real ',
    'bridge.titleAccent': 'approvals',
    'bridge.titleTail': ', not promises',
    'bridge.here': 'Prototype frozen; classification & clinical strategy uncertain',
    'bridge.mid': 'Dedicated Lead',
    'bridge.there': 'Cleared certificates & compliant global commercialization',
    'bridge.m1': 'MedTech Clients',
    'bridge.m2': 'Active Years',
    'bridge.m3': 'First-Cycle Rate',
    'consult.kicker': '1-on-1 Pre-Audit',
    'consult.title': 'Book a free 30-min scoping consultation',
    'consult.b1': '30 minutes, zero retainer commitment required',
    'consult.b2': 'Honest classification & clinical-exemption verdict',
    'consult.b3': 'Transparent test-lab timeline & regulatory cost estimate',
    'consult.b4': 'Mutual NDA executed prior to reviewing engineering files',
    'consult.cta': 'Reserve Your Scoping Call',
    'consult.sla': 'Usually replies within 12 business hours',
    'proc.kicker': '03 · How It Works',
    'proc.titleLead': 'Guidance that feels ',
    'proc.titleAccent': 'accountable',
    'path.kicker': '04 · Global Pathways Directory',
    'path.titleLead': 'Find the exact ',
    'path.titleAccent': 'regulatory route',
    'cases.kicker': '05 · Verified Outcomes',
    'cases.titleLead': 'Real teams, ',
    'cases.titleAccent': 'real clearances',
    'cases.rating': '4.9 / 5.0 · Based on 310+ verified hardware & SaMD teams',
    'calc.kicker': '06 · Clearance Timeline Estimator',
    'calc.title': 'Estimate your delivery window & top bottleneck',
    'calc.qClass': '1. Device / Software Profile',
    'calc.qMarket': '2. Priority Market',
    'calc.qStage': '3. Current Engineering Stage',
    'calc.resLabel': 'Estimated Clearance Window',
    'form.title': 'Submit device brief for a 1-on-1 regulatory pre-audit',
    'form.subtitle': 'Receive a tailored pre-submission checklist matching your target market and risk class.',
    'form.name': 'Name & Role',
    'form.email': 'Work Email / Phone',
    'form.device': 'Device Mechanism & Key Hurdle',
    'form.submit': 'Lock 30-Min Free Pre-Audit',
    'footer.note': 'Cross-domain regulatory clearance studio diverging from Visaro UX mechanics',
  },
};

let lang = 'zh';
let activeDiagId = DIAG_ITEMS[0].id;
let activeStepIdx = 0;
let activePathFilter = 'all';
let calcState = { devClass: 'class2', market: 'nmpa', stage: 'proto' };

function renderDiag() {
  const container = document.getElementById('diagList');
  if (!container) return;
  const isZh = lang === 'zh';

  container.innerHTML = DIAG_ITEMS.map((item) => {
    const active = item.id === activeDiagId;
    const label = isZh ? item.zh.label : item.en.label;
    return `
      <button
        type="button"
        data-diag="${item.id}"
        role="option"
        aria-selected="${active}"
        class="w-full cursor-pointer rounded-[14px] border p-4 text-left transition-colors ${
          active
            ? 'border-[var(--vp-accent)] bg-[var(--vp-accent-soft)]'
            : 'border-[var(--vp-border)] bg-[var(--vp-canvas)] hover:border-[var(--vp-border-strong)]'
        }"
      >
        <div class="flex items-center justify-between gap-4 text-sm font-semibold text-[var(--vp-ink)]">
          <span>${label}</span>
          <span class="font-mono-vp text-sm font-bold ${active ? 'text-[var(--vp-accent)]' : 'text-[var(--vp-ink-muted)]'}">${item.pct}%</span>
        </div>
        <div class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--vp-border)]">
          <div
            class="vp-bar-fill h-full rounded-full ${active ? 'bg-[var(--vp-accent)]' : 'bg-[var(--vp-ink)]/45'}"
            style="width: ${Math.min(100, item.pct * 2.4)}%"
          ></div>
        </div>
      </button>
    `;
  }).join('');

  const current = DIAG_ITEMS.find((i) => i.id === activeDiagId) ?? DIAG_ITEMS[0];
  const copy = isZh ? current.zh : current.en;
  document.getElementById('diagSelectedTitle').textContent = copy.title;
  document.getElementById('diagSelectedBody').textContent = copy.body;
  document.getElementById('diagSelectedFix').textContent = copy.fix;

  container.querySelectorAll('[data-diag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDiagId = btn.dataset.diag;
      renderDiag();
    });
  });
}

function renderProcess() {
  const tabsEl = document.getElementById('stepTabs');
  const panelEl = document.getElementById('stepDetailPanel');
  if (!tabsEl || !panelEl) return;
  const isZh = lang === 'zh';

  tabsEl.innerHTML = STEPS.map((step, i) => {
    const active = i === activeStepIdx;
    const copy = isZh ? step.zh : step.en;
    return `
      <button
        type="button"
        data-step="${i}"
        role="tab"
        aria-selected="${active}"
        class="w-full cursor-pointer rounded-[16px] border p-4 text-left transition-colors ${
          active
            ? 'border-[var(--vp-ink)] bg-[var(--vp-ink)] text-white'
            : 'border-[var(--vp-border)] bg-[var(--vp-canvas)] text-[var(--vp-ink)] hover:border-[var(--vp-border-strong)]'
        }"
      >
        <div class="flex items-center justify-between text-xs font-mono-vp ${active ? 'text-[var(--vp-accent)]' : 'text-[var(--vp-ink-subtle)]'}">
          <span>${step.num}</span>
          <span>${copy.time}</span>
        </div>
        <div class="mt-1.5 text-sm font-bold">${copy.title}</div>
      </button>
    `;
  }).join('');

  const cur = STEPS[activeStepIdx];
  const copy = isZh ? cur.zh : cur.en;
  panelEl.innerHTML = `
    <div class="flex items-center justify-between gap-4 border-b border-[var(--vp-border)] pb-4">
      <span class="font-mono-vp text-xs font-semibold text-[var(--vp-accent)]">${cur.num} · ${copy.time}</span>
      <span class="font-mono-vp text-xs text-[var(--vp-sage)]">${isZh ? '全阶段可追溯交付物' : 'Traceable Deliverables'}</span>
    </div>
    <h3 class="mt-5 text-2xl font-extrabold text-[var(--vp-ink)]">${copy.title}</h3>
    <p class="mt-3 text-sm leading-relaxed text-[var(--vp-ink-muted)]">${copy.desc}</p>
    <div class="mt-6 space-y-2.5 border-t border-[var(--vp-border)] pt-5">
      ${copy.checks
        .map(
          (c, idx) => `
          <div class="flex items-center gap-3 text-sm text-[var(--vp-ink)]">
            <span class="font-mono-vp text-xs font-bold text-[var(--vp-sage)]">0${idx + 1}</span>
            <span>${c}</span>
          </div>`
        )
        .join('')}
    </div>
  `;

  tabsEl.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStepIdx = Number(btn.dataset.step);
      renderProcess();
    });
  });
}

function renderPathways() {
  const filtersEl = document.getElementById('pathwayFilters');
  const gridEl = document.getElementById('pathwayGrid');
  if (!filtersEl || !gridEl) return;
  const isZh = lang === 'zh';

  const filterDefs = [
    { id: 'all', zh: '全部通道', en: 'All' },
    { id: 'nmpa', zh: '中国 NMPA', en: 'China NMPA' },
    { id: 'fda', zh: 'FDA / 亚太', en: 'FDA & APAC' },
    { id: 'samd', zh: 'AI / 数字疗法', en: 'AI & SaMD' },
    { id: 'mdr', zh: '欧盟 MDR', en: 'EU MDR' },
  ];

  filtersEl.innerHTML = filterDefs
    .map((f) => {
      const active = f.id === activePathFilter;
      return `
        <button
          type="button"
          data-pfilter="${f.id}"
          class="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
            active
              ? 'border-[var(--vp-ink)] bg-[var(--vp-ink)] text-white'
              : 'border-[var(--vp-border-strong)] bg-white text-[var(--vp-ink-muted)] hover:text-[var(--vp-ink)]'
          }"
        >
          ${isZh ? f.zh : f.en}
        </button>
      `;
    })
    .join('');

  const list =
    activePathFilter === 'all'
      ? PATHWAYS
      : PATHWAYS.filter((p) => p.cat === activePathFilter);

  gridEl.innerHTML = list
    .map((p) => {
      const c = isZh ? p.zh : p.en;
      return `
        <article class="flex flex-col justify-between rounded-[20px] border border-[var(--vp-border)] bg-white p-6 transition-colors hover:border-[var(--vp-border-strong)]">
          <div>
            <div class="flex items-center justify-between text-xs">
              <span class="font-mono-vp font-semibold text-[var(--vp-accent)]">${c.badge}</span>
              <span class="font-mono-vp font-semibold text-[var(--vp-sage)]">${c.time}</span>
            </div>
            <h3 class="mt-3 text-lg font-extrabold text-[var(--vp-ink)]">${c.title}</h3>
            <p class="mt-2 text-xs leading-relaxed text-[var(--vp-ink-muted)]">${c.desc}</p>
          </div>
          <div class="mt-6 flex items-center justify-between border-t border-[var(--vp-border)] pt-4 text-xs">
            <span class="text-[var(--vp-ink-muted)]">${isZh ? '历史首轮通过率' : 'First-Cycle'} <strong class="font-mono-vp text-[var(--vp-ink)]">${p.rate}</strong></span>
            <button
              type="button"
              data-load-market="${p.cat === 'samd' ? 'fda' : p.cat}"
              class="cursor-pointer font-semibold text-[var(--vp-accent)] hover:underline"
            >
              ${isZh ? '载入周期测算 →' : 'Estimate →'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  filtersEl.querySelectorAll('[data-pfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePathFilter = btn.dataset.pfilter;
      renderPathways();
    });
  });

  gridEl.querySelectorAll('[data-load-market]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.loadMarket;
      if (['nmpa', 'fda', 'mdr'].includes(m)) {
        calcState.market = m;
        renderCalc();
      }
      document.getElementById('assess')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderCalc() {
  const isZh = lang === 'zh';
  const classLabels = {
    class2: isZh ? '二类有源器械' : 'Class II Active',
    class3: isZh ? '三类 / 植入物' : 'Class III / Implant',
    samd: isZh ? 'AI / SaMD 软件' : 'AI / SaMD',
  };
  const marketLabels = {
    nmpa: isZh ? '中国 NMPA' : 'China NMPA',
    fda: isZh ? '美国 FDA 510(k)' : 'FDA 510(k)',
    mdr: isZh ? '欧盟 MDR' : 'EU MDR',
  };
  const stageLabels = {
    proto: isZh ? '样机已定型' : 'Prototype Frozen',
    testing: isZh ? '送检/临床中' : 'In Lab / Trial',
    deficiency: isZh ? '收到发补通知' : 'Deficiency Letter',
  };

  const applyGroup = (elId, currentVal, labelsMap, key) => {
    const group = document.getElementById(elId);
    if (!group) return;
    group.querySelectorAll('button').forEach((btn) => {
      const v = btn.dataset.val;
      if (labelsMap[v]) btn.textContent = labelsMap[v];
      const active = v === currentVal;
      btn.className = `calc-opt cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
        active
          ? 'border-[var(--vp-accent)] bg-[var(--vp-accent-soft)] text-[var(--vp-accent)]'
          : 'border-[var(--vp-border)] bg-[var(--vp-canvas)] text-[var(--vp-ink-muted)] hover:text-[var(--vp-ink)]'
      }`;
      btn.onclick = () => {
        calcState[key] = v;
        renderCalc();
      };
    });
  };

  applyGroup('calcClassGroup', calcState.devClass, classLabels, 'devClass');
  applyGroup('calcMarketGroup', calcState.market, marketLabels, 'market');
  applyGroup('calcStageGroup', calcState.stage, stageLabels, 'stage');

  let baseMin = 4.5;
  let baseMax = 6.5;
  if (calcState.devClass === 'class3') {
    baseMin += 3.5;
    baseMax += 5.0;
  } else if (calcState.devClass === 'samd') {
    baseMin += 1.0;
    baseMax += 1.5;
  }

  if (calcState.market === 'mdr') {
    baseMin += 2.0;
    baseMax += 3.0;
  } else if (calcState.market === 'fda') {
    baseMin -= 0.5;
    baseMax -= 0.5;
  }

  if (calcState.stage === 'testing') {
    baseMin = Math.max(2.5, baseMin - 2.0);
    baseMax = Math.max(4.0, baseMax - 2.0);
  } else if (calcState.stage === 'deficiency') {
    baseMin = 1.5;
    baseMax = 3.0;
  }

  const timelineEl = document.getElementById('calcTimeline');
  const adviceEl = document.getElementById('calcAdvice');
  if (timelineEl) {
    timelineEl.textContent = isZh
      ? `${baseMin.toFixed(1)} – ${baseMax.toFixed(1)} 个月`
      : `${baseMin.toFixed(1)} – ${baseMax.toFixed(1)} Months`;
  }
  if (adviceEl) {
    if (calcState.stage === 'deficiency') {
      adviceEl.textContent = isZh
        ? '加急提示：收到补正通知书后黄金窗口有限，建议立即提交发补条目进行 48 小时内技术闭环预审。'
        : 'Urgent Priority: Deficiency clock is active. Book an emergency technical gap closure review within 48h.';
    } else if (calcState.devClass === 'samd') {
      adviceEl.textContent = isZh
        ? '核心建议：重点补齐算法集独立验证、网络安全 SBOM 与软件更新控制文档，避免二次补充资料。'
        : 'Priority Focus: Lock independent validation dataset logs, cybersecurity SBOM, and PCCP scope before filing.';
    } else {
      adviceEl.textContent = isZh
        ? '核心建议：在进入正式检验排期前，先行完成同品种临床对比矩阵与 EMC 摸底预扫，可缩减约 35% 等待时间。'
        : 'Priority Focus: Complete predicate matrix and EMC pre-compliance scan prior to formal test lab queuing.';
    }
  }
}

function applyLanguage() {
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'zh' ? 'EN' : '中文';

  renderDiag();
  renderProcess();
  renderPathways();
  renderCalc();
}

document.getElementById('langToggle')?.addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  applyLanguage();
});

const consultForm = document.getElementById('consultForm');
const formFeedback = document.getElementById('formFeedback');
consultForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const isZh = lang === 'zh';
  const name = document.getElementById('fName')?.value.trim();
  const contact = document.getElementById('fEmail')?.value.trim();
  const device = document.getElementById('fDevice')?.value.trim();

  if (!name || !contact || !device) {
    if (formFeedback) {
      formFeedback.style.color = '#d15b25';
      formFeedback.textContent = isZh
        ? '请完整填写联系人、联系方式与器械简要说明。'
        : 'Please complete your name, contact detail, and device brief.';
    }
    return;
  }

  if (formFeedback) {
    formFeedback.style.color = '#5c7a5a';
    const refId = `PP-${Math.floor(1000 + Math.random() * 9000)}`;
    formFeedback.textContent = isZh
      ? `✓ 预审卷宗已受理（编号 ${refId}），对应市场《核查清单》与顾问时段已发送至 ${contact}。`
      : `✓ Scoping docket ${refId} registered. Checklist and booking slot dispatched to ${contact}.`;
  }
  consultForm.reset();
});

applyLanguage();
