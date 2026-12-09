const i18n = {
  en: {
    'nav.hub': '← Hub',
    'nav.stack': 'One Stack',
    'nav.calc': '800V Sizing',
    'nav.briefs': 'Engineering Briefs',
    'nav.faq': 'Specs FAQ',
    'nav.cta': 'Reserve Feeder',
    'hero.kicker': '800 VDC Industrial Substation Architecture',
    'hero.title': 'We are powered port intelligence.',
    'hero.subtitle':
      'One vertically integrated 800-volt DC architecture—from solid-state medium-voltage breakers to liquid-cooled maritime shore chargers and industrial microgrid racks.',
    'hero.primaryCta': 'Explore 4-Layer Stack',
    'hero.secondaryCta': 'Read 800 VDC Primer',
    'stack.kicker': '01 · One Stack Architecture',
    'stack.title': 'From utility substation to vessel berth without conversion waste',
    'stack.l0Title': '800V DC Copper Busbar Spine',
    'stack.l1Title': 'Direct Liquid Coolant Loop',
    'stack.l2Title': 'Solid-State SiC Protection Bay',
    'stack.l3Title': 'Bare-Metal Berth Dispatch Telemetry',
    'stack.s1Label': 'PEAK EFFICIENCY',
    'stack.s2Label': 'COPPER MASS',
    'stack.s3Label': 'THERMAL DELTA',
    'calc.kicker': '02 · Terminal Scaling Math',
    'calc.title': 'Compare 400V AC feeders against Heliostat 800 VDC architecture',
    'calc.subtitle':
      'Slide container crane & shore-charging berths below to calculate cable copper reduction and continuous peak capacity.',
    'calc.berthLabel': 'ACTIVE TERMINAL BERTHS',
    'calc.c1': 'CONTINUOUS DC DRAW',
    'calc.c2': 'COPPER SAVED',
    'calc.c3': 'ANNUAL LOSS SAVED',
    'briefs.kicker': '03 · Field Engineering Notes',
    'briefs.title': 'Technical primers & substation deployment briefs',
    'faq.title': 'Substation commissioning questions',
    'faq.q1': 'Why shift shore power distribution from 400V AC to 800 VDC?',
    'faq.a1':
      'Maritime gantry cranes and high-capacity battery storage operate natively on DC. Bridging them directly via a central 800V DC bus removes bulky step-down transformers and cuts copper gauge thickness more than half.',
    'faq.q2': 'How do solid-state SiC breakers isolate high-voltage DC arcs?',
    'faq.a2':
      'Silicon-carbide MOSFET arrays sense short-circuit current gradients and interrupt fault flow in 12 microseconds—over 400× faster than mechanical oil-filled breakers.',
  },
  zh: {
    'nav.hub': '← 返回合集',
    'nav.stack': '一体架构',
    'nav.calc': '800V 测算',
    'nav.briefs': '工程白皮书',
    'nav.faq': '并网问答',
    'nav.cta': '预约馈线勘测',
    'hero.kicker': '800 VDC 工业微电网与港口变电站底层架构',
    'hero.title': '重塑直驱工业与海港的直流能源底座。',
    'hero.subtitle':
      '打通固态中压断路器、液冷高密度汇流铜排与海港重卡/船舶岸电系统的全栈 800 伏直流架构——彻底剔除低效交流降压转换损耗。',
    'hero.primaryCta': '浏览四层能源栈',
    'hero.secondaryCta': '阅读 800 VDC 技术简报',
    'stack.kicker': '01 · 垂直一体能源栈（One Stack）',
    'stack.title': '从变电站总线直通码头泊位，消除多级交流变频浪费',
    'stack.l0Title': '800V 直流双极实心铜排骨干',
    'stack.l1Title': '微通道闭式去离子水冷回路',
    'stack.l2Title': '碳化硅（SiC）固态毫秒级断路舱',
    'stack.l3Title': '裸金属泊位实时负荷遥测网络',
    'stack.s1Label': '整栈峰值效率',
    'stack.s2Label': '省铜线材减重',
    'stack.s3Label': '铜排温升压差',
    'calc.kicker': '02 · 港口与园区容量测算',
    'calc.title': '实时比对传统 400V 交流电缆与 800 VDC 母线投入差额',
    'calc.subtitle': '拖动下方码头充电泊位或龙门吊数量，立即换算省铜吨位与年均网损节省电量。',
    'calc.berthLabel': '接入高功率直流泊位数',
    'calc.c1': '持续直流稳态功率',
    'calc.c2': '免除昂贵铜缆重量',
    'calc.c3': '年均减少变频热损',
    'briefs.kicker': '03 · 工程专题与现场部署档案',
    'briefs.title': '一线电力工程师撰写的直流微网实录手册',
    'faq.title': '大型微电网与岸电并网常见问题',
    'faq.q1': '为什么要把港口岸电配网从成熟的 400V 交流切向 800 VDC？',
    'faq.a1':
      '重型集装箱龙门吊电机与大型集装箱式电池储能本征上均工作在高压直流域。使用统一的 800V 直流中心母线直接并接后，不仅省去了笨重工频变压器，还可将码头沟道铜缆截面直接削减 58%。',
    'faq.q2': '面对极难灭弧的高压直流短路，固态碳化硅断路器如何保证安全？',
    'faq.a2':
      '阵列式碳化硅 MOSFET 可于电流波形刚攀升之际在 12 微秒内实现无电弧关断，比传统油浸/真空机械开关快 400 倍以上。',
  },
};

const stackLayers = {
  en: [
    {
      code: 'STRATA 01 / 04',
      title: 'Solid Copper Dual-Polarity 800V Bus',
      desc: 'Eliminate redundant 400V step-down iron transformers. Doubling DC bus voltage slashes feeder copper mass by 58% across multi-acre port terminals.',
      m1: '98.4 %',
      m2: '-58 %',
      m3: '4.2 °C',
    },
    {
      code: 'STRATA 02 / 04',
      title: 'Sealed Glycol-Water Busbar Heat Exchangers',
      desc: 'Continuous dielectric-isolated copper plates draw 35 kW heat density straight off inverter switches, holding switchgear racks whisper-quiet.',
      m1: '99.1 %',
      m2: '2.8 L/m',
      m3: '2.1 °C',
    },
    {
      code: 'STRATA 03 / 04',
      title: '12-Microsecond Solid-State Fault Clearing',
      desc: 'Replace mechanical contact arcing with bidirectional SiC FET breaker banks calibrated for continuous quay shock and crane regenerative braking.',
      m1: '12 µs',
      m2: '0 Arcs',
      m3: 'UL 489',
    },
    {
      code: 'STRATA 04 / 04',
      title: 'Deterministic Quay Load Balancing Kernel',
      desc: 'Sub-millisecond telemetry allocates idle crane capture energy straight into neighboring shore vessels without taxing utility transformer feeders.',
      m1: '0.4 ms',
      m2: '97.9 %',
      m3: 'MODBUS',
    },
  ],
  zh: [
    {
      code: '第 01 层 / 04',
      title: '双极实心 800V 直流铜排骨干母线',
      desc: '取消全站成排笨重的 400V 工频降压变压器。倍增直流线电压后，跨境多泊位长距离输电铜缆重量直降 58%。',
      m1: '98.4 %',
      m2: '-58 %',
      m3: '4.2 °C',
    },
    {
      code: '第 02 层 / 04',
      title: '闭式微通道去离子水冷散热门排',
      desc: '绝缘微通道冷板紧贴逆变桥臂与母排触点带走 35 kW 级高密度热流，告别喧嚣粉尘防腐蚀空冷风机。',
      m1: '99.1 %',
      m2: '2.8 L/分',
      m3: '2.1 °C',
    },
    {
      code: '第 03 层 / 04',
      title: '12 微秒无弧碳化硅（SiC）电子熔断舱',
      desc: '采用双向碳化硅开关阵列替代机械刀闸，专为龙门吊高频制动回馈电流冲击实现零火花瞬时限流。',
      m1: '12 µs',
      m2: '零电弧',
      m3: 'UL 489',
    },
    {
      code: '第 04 层 / 04',
      title: '亚毫秒级码头双向能量微调度核',
      desc: '岸吊下放重箱回收的再生电能实时充入相邻停靠船舶辅助电池库，大幅压降向外部电网购买的峰值需量费。',
      m1: '0.4 ms',
      m2: '97.9 %',
      m3: '实时直连',
    },
  ],
};

const engineeringBriefs = [
  {
    tag: 'ARCHITECTURE BRIEF · 01',
    enTitle: 'A Primer on 800 VDC Power Delivery Across Heavy Ports',
    zhTitle: '重型港口全面迈向 800 VDC 配网底层白皮书',
    enDesc: 'Quantitative copper, switchgear footprint, and converter stage elimination analysis across 12MW quays.',
    zhDesc: '定量拆解 12MW 级大码头剔除中间变压器后节省的铜材成本与土建沟槽体积。',
  },
  {
    tag: 'SYSTEMS NOTE · 02',
    enTitle: 'Bare-Metal Microgrid Kernel Without Cloud Lock-In',
    zhTitle: '脱离公有云断网风险的本地微电网确定性控制核',
    enDesc: 'Keep shore transformers balanced locally under fiber outages using deterministic ring-bus telemetry.',
    zhDesc: '当外部广域光纤中断时，靠本地环网总线实现百台储能簇微秒级黑启动同步。',
  },
  {
    tag: 'DEPLOYMENT LOG · 03',
    enTitle: 'Commissioning 14 Container Cranes on Common DC Bus',
    zhTitle: '14 台大型集装箱岸吊并网共直流母线投产实录',
    enDesc: 'Capturing 31% hoist braking energy straight into lithium-iron phosphate quay buffers.',
    zhDesc: '现场实测精准回收 31% 起重机制动势能并反哺至码头磷酸铁锂缓冲阵列。',
  },
  {
    tag: 'SAFETY SPEC · 04',
    enTitle: 'Liquid Manifold Corrosion & Dielectric Isolation Tests',
    zhTitle: '高盐雾海风环境下水冷歧管与介电隔离严苛测试',
    enDesc: 'Five-year salt-fog chamber durability data across brazed stainless coolant quick-disconnects.',
    zhDesc: '高盐雾沿海港口连续五年热冷交变环境下全不锈钢快速接头零渗漏验证报告。',
  },
];

let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
let currentLayer = 0;
let briefOffset = 0;

function renderStackLayer() {
  const info = stackLayers[currentLang][currentLayer];
  document.getElementById('layerCode').textContent = info.code;
  document.getElementById('layerHeading').textContent = info.title;
  document.getElementById('layerDesc').textContent = info.desc;
  document.getElementById('layerM1').textContent = info.m1;
  document.getElementById('layerM2').textContent = info.m2;
  document.getElementById('layerM3').textContent = info.m3;

  document.querySelectorAll('.rad-layer-btn').forEach((btn, idx) => {
    const label = btn.querySelector('span');
    if (idx === currentLayer) {
      btn.className = 'rad-layer-btn rounded-xl border border-[var(--rad-cobalt)] bg-[rgba(77,101,255,0.14)] p-5 text-left';
      label.className = 'font-mono-rad text-xs font-semibold text-[var(--rad-cobalt)]';
    } else {
      btn.className = 'rad-layer-btn rounded-xl border border-[var(--rad-hairline)] bg-[var(--rad-obsidian)] p-5 text-left hover:border-white/35';
      label.className = 'font-mono-rad text-xs font-semibold text-[var(--rad-muted)]';
    }
  });
}

function renderBerthCalc() {
  const berths = Number(document.getElementById('berthSlider').value);
  document.getElementById('berthCountVal').textContent = currentLang === 'zh' ? `${berths} 座泊位` : `${berths} BERTHS`;
  document.getElementById('calcPower').textContent = `${(berths * 1.2).toFixed(1)} MW`;
  document.getElementById('calcCopper').textContent = `${(berths * 1.8).toFixed(1)} t`;
  document.getElementById('calcEnergy').textContent = `${Math.round(berths * 52)} MWh`;
}

function renderBriefs() {
  const track = document.getElementById('briefsTrack');
  track.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const item = engineeringBriefs[(briefOffset + i) % engineeringBriefs.length];
    const card = document.createElement('article');
    card.className = 'rad-panel flex flex-col justify-between bg-[var(--rad-obsidian)] p-7';
    card.innerHTML = `
      <div>
        <span class="font-mono-rad text-xs font-semibold text-[var(--rad-cobalt)]">${item.tag}</span>
        <h3 class="mt-3 text-lg font-bold text-white">${currentLang === 'zh' ? item.zhTitle : item.enTitle}</h3>
        <p class="mt-3 text-sm leading-relaxed text-[var(--rad-muted)]">${currentLang === 'zh' ? item.zhDesc : item.enDesc}</p>
      </div>
    `;
    track.appendChild(card);
  }
}

function applyTranslations() {
  const dict = i18n[currentLang];
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  renderStackLayer();
  renderBerthCalc();
  renderBriefs();
}

// Stack layer selector
document.querySelectorAll('.rad-layer-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentLayer = Number(btn.getAttribute('data-layer'));
    renderStackLayer();
  });
});

// Berth sizing slider
document.getElementById('berthSlider').addEventListener('input', renderBerthCalc);

// Briefs slider controls
document.getElementById('prevBriefBtn').addEventListener('click', () => {
  briefOffset = (briefOffset - 1 + engineeringBriefs.length) % engineeringBriefs.length;
  renderBriefs();
});
document.getElementById('nextBriefBtn').addEventListener('click', () => {
  briefOffset = (briefOffset + 1) % engineeringBriefs.length;
  renderBriefs();
});

// FAQ accordion
document.querySelectorAll('.rad-faq-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.rad-faq-item');
    const open = item.getAttribute('data-open') === 'true';
    item.setAttribute('data-open', open ? 'false' : 'true');
  });
});

// Language switch
document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyTranslations();
});

renderStackLayer();
renderBerthCalc();
renderBriefs();
applyTranslations();
