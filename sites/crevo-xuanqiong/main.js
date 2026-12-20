const EN_XQ = {
  brand: "XUANQIONG®",
  coord_loc: "Zhoushan Offshore Survey Hub",
  comm_lbl: "Telemetry",
  menu_btn: "INDEX",
  hero_h1: "Sub-millimeter sensing for harsh offshore horizons",
  hero_cta: "Schedule sea survey",
  pt_sub: "Trusted third-party surveyor for deep-sea turbine foundations and subseaHV corridors",
  ab_1: "Since 2018, XUANQIONG deploys wind-hardened drone LiDAR and autonomous multibeam surface vessels across storm corridors.",
  ab_2: "Ensuring every 100-meter offshore monopole and converter platform maintains an auditable pre-typhoon digital twin.",
  wg_1_t: "Airborne Wind LiDAR",
  wg_1_d: "1.2M pts/sec point clouds mapping micro-cracks along 90m turbine blades.",
  wg_2_t: "Synthetic Aperture SAR",
  wg_2_d: "Penetrates dense marine fog to track millimeter monopile drift.",
  wg_3_t: "USV Subsea Sonar",
  wg_3_d: "18-hour 8-knot autonomous depth runs over high-current cable trenches.",
  wg_4_t: "Harmonic Resonance",
  wg_4_d: "Remote laser Doppler vibrometry on flange bolts and nacelle mounts.",
  wg_5_t: "Switchgear Thermal",
  wg_5_d: "0.03°C infrared anomaly detection across offshore HVDC rooms.",
  wg_6_t: "Engineering Twin",
  wg_6_d: "Exports classified LAS and BIM point meshes straight to O&M desks.",
  ab_cta: "Illuminate full charter",
  srv_1_t: "Wind-Hardened Turbine Drone Inspection",
  srv_1_d: "Without chartering costly jack-up vessels, twin salt-sealed tethered quadrotors finish full 3-blade + hub mapping per 12MW turbine in 22 minutes.",
  srv_1_s: "Accuracy ±0.4mm · 14 turbines/day · GeoTIFF+LAS",
  srv_2_t: "Autonomous Subsea Cable Burial Profiling",
  srv_2_d: "Dispatches Hydro-Scan USVs down 220kV corridors under murky currents to isolate free-spanning cable trenches and rock-berm shifts.",
  srv_2_s: "Depth error ≤ 2cm · Up to 300m shelf · Native BAG",
  srv_3_t: "Post-Typhoon SAR & Foundation Stiffness Twin",
  srv_3_d: "Combines pre/post-storm interferometric radar tracks with tilt arrays inside 48 hours to dispatch diver weld work orders.",
  srv_3_s: "Sub-cm subsidence · WebGL viewport · Instant O&M BOM",
  wk_h_1: "SELECTED",
  wk_h_2: "WORK",
  cs_0_t: "Shengsi Deepwater Array · 48-Unit Pre-Typhoon Sweep",
  cs_1_t: "Zhoushan Archipelago 220kV Subsea Cable USV Audit",
  cs_2_t: "Yangjiang Offshore HVDC Converter Thermal Inspection",
  cw_1: "CLIENT'S",
  cw_2: "WORD",
  cb_1a: "We only had a three-day window before Typhoon No. 8 arrived—too rough for rope teams.",
  cb_1b: "XUANQIONG delivered full 32-turbine point clouds in 36 hours, isolating two fatigued flange assemblies in time.",
  cr_1: "✓ Zero window miss",
  ca_1: "Eastsea Offshore O&M Director",
  cb_2a: "With 4-knot cross-currents, towed fish sonar always skewed too badly for dredge designs.",
  cb_2b: "Hydro-Scan 07 profiles matched diver ground truth within 4cm, saving two weeks of barge standby costs.",
  cr_2: "↗ ≤ 4cm Trench Error",
  ca_2: "Lead Subsea Cable Engineer",
  cb_3a: "Past vendors left us drowning in ten thousand raw unstructured JPG thumbnails.",
  cb_3b: "Their 3D work-order mesh ranks crack severity, GPS, and salt corrosion cleanly on one dispatch card.",
  cr_3: "⚡ 4.5× Faster Triage",
  ca_3: "Renewable Asset Head",
  s6_h3: "In gale-force squalls, clean millimeter telemetry cannot blink.",
  s6_cta: "Ping Zhoushan Station",
  s7_h2: "Marine flight control & interferometric radar leads",
  ex_1_r: "Chief Marine LiDAR & Flight Control Architect",
  ex_2_r: "Lead SAR Deformation & Point-Cloud Physicist",
  hn_1: "China Renewable Energy Society Offshore O&M Breakthrough Award",
  hn_1_s: "Salt-fog LiDAR flight envelope",
  hn_2: "IEEE Oceanic Engineering USV Routing Distinction",
  hn_2_s: "Turbid-current sonar stabilization",
  hn_3: "1,400+ Offshore Turbines Mapped With Zero Collision Record",
  hn_3_s: "Annual Safety Certification",
  ft_cta: "Book survey window",
  ft_sub: "Receive quarterly sea-state flight briefs & engineering notes",
  ft_ph: "Enter engineering email",
  ln_1: "HOME · Overview",
  ln_2: "ABOUT · Sensors",
  ln_3: "CAPABILITIES · Ledger",
  ln_4: "WORK (03) · Cases",
};

const CASES = [
  {
    k: "// CASE 01 · SHENGSI //",
    zhT: "嵊泗深水示范场 · 48 座机位防台风普查",
    enT: "Shengsi Deepwater Array · 48-Unit Pre-Typhoon Sweep",
    zhB: "风速 14.2m/s 侧风条件下出动两组耐盐雾系留 LiDAR 无人机，连续 36 小时输出 48 座 12MW 机组完整前缘侵蚀分布与紧固件热斑台账，精准定位 3 起前期不易察觉的叶片排水孔微裂纹。",
    enB: "Dispatched twin salt-sealed tethered LiDAR drones across 14.2m/s gusts to map all 48 turbines inside 36 hours, pinpointing three hairline tip cracks prior to typhoon landfall.",
  },
  {
    k: "// CASE 02 · ZHOUSHAN //",
    zhT: "舟山群岛 220kV 跨海缆沟自主声呐扫测",
    enT: "Zhoushan Archipelago 220kV Subsea Cable USV Audit",
    zhB: "派出 7 米级全自主测量无人艇执行 68 公里主海缆路由加密多波束测量，在能见度低于 0.2 米浊流水道内标定出两处冲刷裸露区段，提供精确碎石回填方量清单。",
    enB: "Executed 68km autonomous multibeam trench mapping through high-turbidity straits, mapping two exposed scour segments with exact rock-dump volumes.",
  },
  {
    k: "// CASE 03 · YANGJIANG //",
    zhT: "阳江深远海柔直海上升压站无人化热斑审计",
    enT: "Yangjiang Offshore HVDC Converter Thermal Inspection",
    zhB: "联合空基热红外相机与千兆网口高频局放探针，在不中断并网的前提下完成海上升压站外立面防腐层测厚与 GIS 开关温度梯度基线建档。",
    enB: "Completed energized structural coating and 800kV GIS switchyard thermal baselines with zero grid curtailment.",
  },
];

let lang = "zh";
const zhCache = new Map();

function captureZh() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k && !zhCache.has(k)) zhCache.set(k, el.innerHTML);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const k = el.getAttribute("data-i18n-ph");
    if (k && !zhCache.has(k)) zhCache.set(k, el.getAttribute("placeholder") || "");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  captureZh();

  document.getElementById("langToggle")?.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.innerHTML = lang === "zh" ? zhCache.get(k) || el.innerHTML : EN_XQ[k] || el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (k) el.setAttribute("placeholder", lang === "zh" ? zhCache.get(k) || "" : EN_XQ[k] || "");
    });
    document.getElementById("langToggle").textContent = lang === "zh" ? "EN" : "中文";
  });

  // Lit dual-tone manifesto toggle
  document.getElementById("litManifestoBtn")?.addEventListener("click", () => {
    document.getElementById("manifestoText")?.classList.toggle("is-lit");
  });

  // Hairline [01]..[03] accordion
  document.querySelectorAll(".xq-srv-row").forEach((row) => {
    row.addEventListener("click", () => {
      row.classList.toggle("is-open");
    });
  });

  // Case Dossiers & Menu Drawer
  const modal = document.getElementById("xqModal");
  const mKicker = document.getElementById("xqModalKicker");
  const mTitle = document.getElementById("xqModalTitle");
  const mBody = document.getElementById("xqModalBody");

  document.querySelectorAll("[data-case]").forEach((plate) => {
    plate.addEventListener("click", () => {
      const c = CASES[Number(plate.getAttribute("data-case")) || 0];
      mKicker.textContent = c.k;
      mTitle.textContent = lang === "zh" ? c.zhT : c.enT;
      mBody.textContent = lang === "zh" ? c.zhB : c.enB;
      modal?.classList.add("is-open");
    });
  });

  document.getElementById("openMenuBtn")?.addEventListener("click", () => {
    mKicker.textContent = "// NAVIGATION INDEX //";
    mTitle.textContent = lang === "zh" ? "玄穹勘测站内导航" : "XUANQIONG Site Directory";
    mBody.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:12px;"><a href="#top">01 / 海试总览 HOME</a><a href="#about">02 / 传感矩阵 ABOUT</a><a href="#services">03 / 能力账本 CAPABILITIES</a><a href="#work">04 / 工程案卷 WORK</a><a href="#footer">05 / 调度联络 CONTACT</a></div>';
    modal?.classList.add("is-open");
  });

  document.getElementById("openDispatchModal")?.addEventListener("click", () => {
    mKicker.textContent = "// WINDOW DISPATCH //";
    mTitle.textContent = lang === "zh" ? "舟山外海工勘排期台" : "Zhoushan Offshore Dispatch";
    mBody.textContent =
      lang === "zh"
        ? "请发送海域风场经纬度、升压站数量及期望巡检窗口至 ops@xuanqiong-survey.cn，值班总工 6 小时内响应航路空域评估。"
        : "Email farm coordinates, turbine count, and weather window targets to ops@xuanqiong-survey.cn for 6-hour airspace & sea-state scheduling.";
    modal?.classList.add("is-open");
  });

  document.getElementById("closeXqModal")?.addEventListener("click", () => modal?.classList.remove("is-open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("is-open");
  });

  document.getElementById("dispatchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fb = document.getElementById("dispatchFeedback");
    if (fb) {
      fb.textContent =
        lang === "zh"
          ? "✓ 已登记海域天气窗口简报订阅（季报代码 XQ-2026）。"
          : "✓ Registered for quarterly marine weather & SAR briefs (XQ-2026).";
    }
  });
});
