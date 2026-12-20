const CASES = {
  kuro: {
    tag: "// 01 // AUTOMOTIVE CGI & STAGE LIGHTING",
    titleZh: "KURO GT-09 激光流光车身发布片",
    titleEn: "KURO GT-09 Anamorphic Laser Vehicle Reveal",
    bodyZh: "全片于上海 C3 黑盒影棚实拍基础底板并与 ACEScg 数字高光合成：对碳纤维车身曲率做毫米级实时光线追踪反射模拟，仅靠三道高能红光刀锋扫描完成概念发布视觉。",
    bodyEn: "Captured in Shanghai Studio C3 combining physical wet-concrete floor plates with ACEScg specular raytracing across matte carbon surfaces.",
    img: "/src/assets/images/crevo_auto_cgi_1797174474715.jpg"
  },
  nox: {
    tag: "// 02 // REAL-TIME ARENA ENGINE",
    titleZh: "NOX 巡演混凝土巨构主舞台视效",
    titleEn: "NOX Brutalist Arena Monolith Stage Visuals",
    bodyZh: "为 8 座万人室内体育馆构建悬吊双面高通透冰屏塔柱，由 Unreal 5 实时驱动激光 DMX 与 12K 视觉画面，确保乐队鼓点节奏零帧延迟同步。",
    bodyEn: "Engineered dual-sided suspended monolithic LED towers across 8 arenas synced via timecode and Unreal 5 real-time ray-marching shaders.",
    img: "/src/assets/images/crevo_led_stage_1797174488554.jpg"
  },
  dome: {
    tag: "// 03 // SPATIAL PROJECTION MAPPING",
    titleZh: "西岸零号地下油罐 · 水面激光声景常设装置",
    titleEn: "West Bund Subterranean Tank Spatial Laser Installation",
    bodyZh: "针对直径 42 米圆柱地下空间定制点云校正与地面浅水镜面反射计算，游客步入时脚步声波将实时重构悬空红色几何光笼的相位频率。",
    bodyEn: "LIDAR-calibrated laser spatial projection reflecting dynamically across a dark mirror water pool inside a converted cylindrical tank.",
    img: "/src/assets/images/crevo_spatial_dome_1797174519969.jpg"
  }
};

const I18N = {
  zh: {
    brand: "极帧视造",
    menu_btn: "索引",
    hero_desc: "专注新能源汽车概念灯光编舞、万人级现场实时引擎视效与空间裸眼激光影像的暗室制片工社。",
    about_kicker: "关于极帧",
    about_statement: '我们把每一束实拍激光、工业级汽车曲面反光与实时演算粒子，精准缝合到同一条时间码轴上；<span class="dim">不堆砌浮夸廉价的特效模板，只打造能震慑全场的第一帧光影现场。</span>',
    wire_1: "光学级物理渲染",
    wire_2: "实时 DMX 声光联动",
    wire_3: "车载流媒体灯语",
    wire_4: "低延迟空间跟踪",
    wire_5: "异形幕布精准融合",
    wire_6: "全链路影棚实拍监制",
    btn_know_more: "预约片场与技术规格书",
    svc_kicker: "核心制片能力",
    svc_1_title: "整车实拍与数字光照 CG",
    svc_1_desc: "基于实体漆面 BRDF 实测扫光数据构建影棚数字孪生，在概念车尚处油泥模型阶段即可输出 8K 实拍质感首发短片。",
    svc_2_title: "万人场馆实时舞台引擎",
    svc_2_desc: "单台主机多机位 12K 同步推流至超宽 LED 巨幕，所有矩阵光束、激光扫描与现场鼓点采样维持毫秒级硬同步。",
    svc_3_title: "建筑级空间裸眼投影",
    svc_3_desc: "以点云激光雷达逆向还原工业建筑结构误差，定制零畸变空间视觉投影与交互传感器反馈。",
    work_word: "WORKS",
    years_exp: "年一线商业制片实绩",
    btn_view_archive: "索取内部加密样片库",
    case_1_title: "KURO GT-09 激光流光车身发布片",
    case_2_title: "NOX 巡演混凝土巨构主舞台视效",
    case_3_title: "西岸零号地下油罐 · 水面激光声景常设装置",
    clients_sub: "场千万级大型发布现场验证",
    callout_title: '别让粗糙的演示毁掉十年磨一剑的产品，把第一帧的震撼<em>交给我们</em>',
    btn_start_proj: "锁定下一季度档期",
    crew_kicker: "领衔主创",
    crew_desc: "核心主创均出身一线电影视效组与工业灯光实验室，确保任何创意图纸都能经受片场实拍检验。",
    awards_kicker: "行业认可与记录",
    awards_statement: '从国际商业广告电影节到实时图形学大会，<span class="dim">十二年间每一项荣誉背后，都是凌晨四点片场反复推倒重调的光比曲线。</span>',
    footer_bio: "订阅片场月报，不定期发送实体车棚测试幕后解析与新 Shader 技术札记。",
    nav_about: "关于极帧工社",
    nav_services: "制片与技术能力",
    nav_work: "精选高帧案例",
    nav_crew: "领衔主创与影棚"
  },
  en: {
    brand: "JIZHEN",
    menu_btn: "MENU",
    hero_desc: "Obsidian darkroom studio directing automotive lighting choreography, arena real-time engines, and spatial laser cinematography.",
    about_kicker: "ABOUT US",
    about_statement: 'We stitch physical laser optics, automotive surfacing reflections, and real-time particle systems to one timecode spine;<span class="dim"> skipping disposable template effects to engineer commanding first-frame impact.</span>',
    wire_1: "Physical BRDF Shading",
    wire_2: "Real-Time DMX Sync",
    wire_3: "Vehicle Light Choreography",
    wire_4: "Sub-ms Spatial Tracking",
    wire_5: "Anamorphic Projection Calibration",
    wire_6: "In-House Blackbox Supervision",
    btn_know_more: "Request Studio Spec Deck",
    svc_kicker: "WHAT WE DO BEST",
    svc_1_title: "Automotive Lighting CGI & Live Plate",
    svc_1_desc: "Building measured BRDF vehicle digital twins so flagship launch films carry physical-lens authority even at clay-model stage.",
    svc_2_title: "Arena Real-Time Stage Engines",
    svc_2_desc: "12K multi-frustum Disguise + Unreal 5 feeds locking beam choreography, laser pulses, and live percussion without frame drift.",
    svc_3_title: "Architectural Anamorphic Mapping",
    svc_3_desc: "LIDAR point-cloud surveyed projection pipelines engineered cleanly for concrete, water mirror, and curved museum vaults.",
    work_word: "WORK",
    years_exp: "years field production",
    btn_view_archive: "Request Private Reel Link",
    case_1_title: "KURO GT-09 Crimson Laser Reveal",
    case_2_title: "NOX Brutalist Arena Monolith Stage",
    case_3_title: "West Bund Tank · Mirror Pool Laser Suite",
    clients_sub: "high-stakes live premieres shipped",
    callout_title: 'Never hand years of hardware engineering over to flat visuals. Bring the room to silence <em>with us</em>',
    btn_start_proj: "Book Q2 Stage Window",
    crew_kicker: "OUR EXPERTS",
    crew_desc: "Led by senior film VFX supervisors and kinetic stage architects built for unforgiving live production nights.",
    awards_kicker: "ACHIEVEMENTS",
    awards_statement: 'From Cannes Digital Craft to SIGGRAPH Real-Time Live,<span class="dim"> twelve years of recognition forged during 4 AM light-meter calibration tests.</span>',
    footer_bio: "Receive production dispatches, real-time shader breakdowns, and stage test reels.",
    nav_about: "About Studio",
    nav_services: "Capabilities",
    nav_work: "Selected Works",
    nav_crew: "Leadership & Stage"
  }
};

let currentLang = "zh";

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.getElementById("langToggle").textContent = lang === "zh" ? "EN" : "中";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k && dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.getAttribute("data-i18n-html");
    if (k && dict[k]) el.innerHTML = dict[k];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang("zh");

  document.getElementById("langToggle")?.addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh");
  });

  // Expandable [01]..[03] service rows
  document.querySelectorAll(".jz-service-row").forEach((row) => {
    const toggle = () => {
      document.querySelectorAll(".jz-service-row").forEach((r) => r.classList.remove("is-open"));
      row.classList.add("is-open");
    };
    row.addEventListener("click", toggle);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Menu Modal
  const menuModal = document.getElementById("menuModal");
  document.getElementById("openMenuBtn")?.addEventListener("click", () => menuModal.classList.add("is-open"));
  document.getElementById("closeMenuBtn")?.addEventListener("click", () => menuModal.classList.remove("is-open"));
  document.querySelectorAll(".jz-menu-link").forEach((link) => {
    link.addEventListener("click", () => menuModal.classList.remove("is-open"));
  });

  // Case Dossier Modal
  const caseModal = document.getElementById("caseModal");
  document.querySelectorAll("[data-case-id]").forEach((card) => {
    const open = () => {
      const c = CASES[card.getAttribute("data-case-id")];
      if (!c) return;
      document.getElementById("caseImg").src = c.img;
      document.getElementById("caseTag").textContent = c.tag;
      document.getElementById("caseTitle").textContent = currentLang === "zh" ? c.titleZh : c.titleEn;
      document.getElementById("caseBody").textContent = currentLang === "zh" ? c.bodyZh : c.bodyEn;
      caseModal.classList.add("is-open");
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
  document.getElementById("closeCaseBtn")?.addEventListener("click", () => caseModal.classList.remove("is-open"));

  // Brief Modal
  const briefModal = document.getElementById("briefModal");
  ["openBriefBtn", "openBriefMidBtn", "openBriefFooterOrb"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => briefModal.classList.add("is-open"));
  });
  document.getElementById("closeBriefBtn")?.addEventListener("click", () => briefModal.classList.remove("is-open"));

  [menuModal, caseModal, briefModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [menuModal, caseModal, briefModal].forEach((m) => m?.classList.remove("is-open"));
    }
  });

  document.getElementById("briefForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("briefFeedback").textContent = currentLang === "zh"
      ? "需求单已登记至制片组，我们将在 24 小时内发送档期与规格文档。"
      : "Production brief logged — our stage producer will respond within 24 hours.";
    e.target.reset();
  });

  document.getElementById("footerNewsForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("footerNewsEmail");
    document.getElementById("footerNewsFeedback").textContent = currentLang === "zh"
      ? `已添加 ${input.value.trim()} 至极帧片场月报清单。`
      : `Added ${input.value.trim()} to JIZHEN field reel list.`;
    input.value = "";
  });
});
