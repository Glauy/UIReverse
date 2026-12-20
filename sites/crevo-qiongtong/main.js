const qtModal = document.getElementById("qtModal");
const qtModalTitle = document.getElementById("qtModalTitle");
const qtModalBody = document.getElementById("qtModalBody");
const qtModalKicker = document.getElementById("qtModalKicker");
const langBtn = document.getElementById("langToggle");

const CASE_DOSSIERS = [
  {
    kicker: "// OBSERVATORY 01 · LENGHU 4200M //",
    title: "冷湖赛什腾 1.6m 广域超新星巡天圆顶阵",
    titleEn: "Lenghu 4200m 1.6m Wide-Field Carbon Dome & Direct-Drive Mount",
    body: "为海拔 4200 米赛什腾山脊配置六套双壳碳纤维全自动天文圆顶及无背隙力矩直驱台架。结合全天云量红外传感器，极端暴雪与瞬间九级横风到来前 16 秒内完成双缝全密闭，冬季导星均方根误差稳定控制在 0.08 角秒以内。",
    bodyEn: "Engineered six double-shell carbon domes paired with direct-drive alt-az mounts for the 4200m Lenghu ridge. Coupled with infrared cloud radar, shutters lock sealed within 16s ahead of squalls while holding 0.08 arcsec tracking RMS."
  },
  {
    kicker: "// OPTICS 02 · LIJIANG //",
    title: "丽江高美古 420mm 蓝宝石平场改正镜组件",
    titleEn: "Lijiang 420mm Sapphire Field Corrector & Ion-Beam AR Coating",
    body: "采用真空离子束辅助沉积工艺在 420mm 口径蓝宝石改正镜双面镀制超宽带增透膜堆，覆盖 350nm 至 1100nm 波段，实测平均残余反射率低于 0.35%，成功消除亮星周边色散鬼影并抗高湿冷热循环。",
    bodyEn: "Ion-beam assisted broadband AR stack deposited on both surfaces of a 420mm sapphire field corrector covering 350-1100nm with <0.35% residual reflection, eliminating bright-star halo ghosts across humid mountain cycles."
  },
  {
    kicker: "// SENSOR 03 · CRYO CMOS //",
    title: "QT-95M -95°C 深冷大画幅系外行星搜寻相机",
    titleEn: "QT-95M Cryo-Cooled 95mm Backside-Illuminated sCMOS",
    body: "95mm 全画幅背照式科学级 CMOS 封装进高真空氩气保护腔，采用三级半导体制冷加冷湖山风微压散热鳍片，核心芯片稳态冷却至 -95°C，暗电流低至 0.0004 e-/p/s，支持十万帧级凌星微光度时序测光。",
    bodyEn: "95mm full-frame BSI scientific CMOS sealed inside an ultra-high-vacuum cavity reaching -95°C via 3-stage TEC, achieving 0.0004 e-/p/s dark current for sub-millimagnitude exoplanet transit photometry."
  },
  {
    kicker: "// ADAPTIVE OPTICS 04 · PAMIR //",
    title: "喀什帕米尔激光测距站 97 单元共相自适应副镜",
    titleEn: "Pamir Laser Ranging 97-Actuator SiC Adaptive Secondary",
    body: "轻量化碳化硅镜坯背部集成 97 通道微位移压电陶瓷促动器阵与 FPGA 波前解算引擎，以 2kHz 闭环频率实时抵消帕米尔高原上空大气强湍流，中心视场斯特列尔比从 0.28 跃升至 0.84。",
    bodyEn: "Lightweight silicon-carbide shell driven by 97 piezo actuators and an FPGA wavefront reconstructor at 2kHz, lifting central Strehl ratio from 0.28 to 0.84 under severe Pamir atmospheric turbulence."
  }
];

const I18N_EN = {
  coord_loc: "Lenghu Saishiteng 4200m Observatory Ridge · Qinghai",
  comm_lbl: "Spectral Telemetry",
  menu_btn: "MENU",
  hero_h1: "Capturing zero-jitter starlight at four thousand meters",
  hero_cta: "Schedule Station Audit",
  pt_sub: "Long-term optical hardware partner for western sky-survey arrays",
  ab_1: "Since 2016, QiongTong Space Optics has specialized in large-aperture direct-drive mounts, cryo detector packaging, and real-time wavefront correction under extreme altitude conditions.",
  ab_2: "Keeping every arcsecond steady as an optical laboratory table through minus thirty-degree plateau gales.",
  wg_1_t: "Direct-Drive Tracking",
  wg_1_d: "Dual optical encoders holding guiding RMS under 0.08 arcsec/hr.",
  wg_2_t: "Hexagonal Deformable Mirror",
  wg_2_d: "2kHz piezo actuators flattening atmospheric turbulence tremor.",
  wg_3_t: "Cryo sCMOS Packaging",
  wg_3_d: "Three-stage cooling down to -95°C with 0.0004 e-/p/s dark current.",
  wg_4_t: "Wavefront Sensing",
  wg_4_d: "Near-IR Shack-Hartmann thermal and figure drift solver.",
  wg_5_t: "Ion-Beam AR Coating",
  wg_5_d: "99.2%+ transmission across 350–1100nm sapphire windows.",
  wg_6_t: "Automated Carbon Domes",
  wg_6_d: "Weather radar linked 16-second storm closure sealing.",
  ab_cta: "Illuminate Full Manifesto",
  srv_1_t: "Direct-Drive Alt-Az Mount Systems",
  srv_2_t: "Cryogenic Scientific sCMOS Cameras",
  srv_3_t: "Silicon-Carbide Adaptive Secondary Mirrors",
  srv_4_t: "Ion-Beam Low-Loss Optical Coatings",
  srv_5_t: "Automated Sub-Zero Carbon Observatories",
  wk_years: "Years testing optics on 4000m ridges",
  cs_0_t: "Lenghu 1.6m Wide-Field Supernova Carbon Dome Array",
  cs_1_t: "Lijiang 420mm Sapphire Corrector Optical Stack",
  cs_2_t: "QT-95M -95°C Cryo Exoplanet Transit Camera",
  cs_3_t: "Pamir Laser Station 97-Unit Adaptive Secondary",
  s6_h3: "In deep sky silence, no arcsecond can afford micro-tremor.",
  s6_cta: "Connect With Lenghu Desk",
  ex_1_r: "Lead Architect · Segmented AO Mirrors & Ion-Beam Coatings",
  ex_2_r: "Director · 28-bit Direct Drive & Cryogenic Focal Planes",
  ft_cta: "Schedule On-Site Commissioning",
  ft_sub: "Subscribe to seasonal Lenghu seeing reports & firmware releases"
};

let currentLang = "zh";
const originalZh = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  originalZh[el.dataset.i18n] = el.textContent;
});

function setModalOpen(title, bodyHtml, kicker = "// OBSERVATORY DOSSIER //") {
  qtModalKicker.textContent = kicker;
  qtModalTitle.textContent = title;
  qtModalBody.innerHTML = bodyHtml;
  qtModal.classList.add("is-open");
}

document.getElementById("closeQtModal").addEventListener("click", () => {
  qtModal.classList.remove("is-open");
});

qtModal.addEventListener("click", (e) => {
  if (e.target === qtModal) qtModal.classList.remove("is-open");
});

// [:::] MENU Index Trigger
document.getElementById("openMenuBtn").addEventListener("click", () => {
  setModalOpen(
    currentLang === "zh" ? "穹瞳空间光学 · 站内导览" : "QIONGTONG · STATION DIRECTORY",
    `<p style="margin:0 0 12px;">${
      currentLang === "zh"
        ? "快速跳转至高原观测圆顶、能力账本、实测台阵案卷与调度邮箱。"
        : "Jump to mountain domes, capability ledger, case dossiers, and commissioning desk."
    }</p>
    <div class="qt-nav-links">
      <a href="#top" onclick="document.getElementById('qtModal').classList.remove('is-open')"><span>01 / 观测基地与坐标首页</span><span>TOP</span></a>
      <a href="#about" onclick="document.getElementById('qtModal').classList.remove('is-open')"><span>02 / 16–26 光学工程矩阵</span><span>ABOUT</span></a>
      <a href="#services" onclick="document.getElementById('qtModal').classList.remove('is-open')"><span>03 / [01..05] 核心系统账本</span><span>LEDGER</span></a>
      <a href="#work" onclick="document.getElementById('qtModal').classList.remove('is-open')"><span>04 / 台阵交付实景案例</span><span>WORK</span></a>
      <a href="#footer" onclick="document.getElementById('qtModal').classList.remove('is-open')"><span>05 / 联调预约与台站简报</span><span>DESK</span></a>
    </div>`,
    "// [:::] DIRECTORY //"
  );
});

// Illuminate Two-Tone Manifesto
document.getElementById("litManifestoBtn").addEventListener("click", () => {
  const m = document.getElementById("manifestoText");
  m.classList.toggle("is-lit");
});

// [01..05] Capability Ledger Accordion
document.querySelectorAll(".qt-srv-row").forEach((row) => {
  row.addEventListener("click", () => {
    const isOpen = row.classList.contains("is-open");
    document.querySelectorAll(".qt-srv-row").forEach((r) => r.classList.remove("is-open"));
    if (!isOpen) row.classList.add("is-open");
  });
});

// Staggered Case Dossier Modals
document.querySelectorAll(".qt-case-card").forEach((card) => {
  card.addEventListener("click", () => {
    const idx = Number(card.dataset.case || 0);
    const d = CASE_DOSSIERS[idx];
    if (!d) return;
    setModalOpen(
      currentLang === "zh" ? d.title : d.titleEn,
      `<p style="margin:0;">${currentLang === "zh" ? d.body : d.bodyEn}</p>`,
      d.kicker
    );
  });
});

// Footer Dispatch Commissioning Modal
document.getElementById("openDispatchModal").addEventListener("click", () => {
  setModalOpen(
    currentLang === "zh" ? "预约台站实地联合调试" : "Commissioning Request",
    `<form id="qtModalForm" style="display:grid;gap:12px;margin-top:8px;">
      <input type="text" required placeholder="${currentLang === "zh" ? "台站名称 / 望远镜口径 (例: 1.2m R-C)" : "Observatory / Aperture"}" style="padding:11px 14px;background:#0a0a0d;border:1px solid rgba(244,246,251,0.2);" />
      <input type="email" required placeholder="${currentLang === "zh" ? "课题组或工程师联系邮箱" : "Engineer Email"}" style="padding:11px 14px;background:#0a0a0d;border:1px solid rgba(244,246,251,0.2);" />
      <button type="submit" class="qt-rect-btn" style="justify-self:start;"><span class="qt-rect-btn-txt">${currentLang === "zh" ? "提交技术需求书" : "Submit Spec Request"}</span><span class="qt-rect-btn-arrow">→</span></button>
    </form>`,
    "// STATION SCHEDULE //"
  );
  const f = document.getElementById("qtModalForm");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    qtModalBody.innerHTML = `<p style="color:var(--qt-cobalt-bright);margin:0;">${
      currentLang === "zh"
        ? "已登记联调窗口请求，冷湖驻站光学工程组将在 24 小时内回传风载与热平衡评估包。"
        : "Logged! Our Lenghu optical group will send back thermal & wind-load diagnostics within 24h."
    }</p>`;
  });
});

// Newsletter Subscribe
document.getElementById("dispatchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("dispatchFeedback").textContent =
    currentLang === "zh"
      ? "✓ 已接入青藏台站视宁度季报与光学固件发布队列。"
      : "✓ Subscribed to plateau seeing telemetry & firmware dispatches.";
  e.target.reset();
});

// Language Switch
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  langBtn.textContent = currentLang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = currentLang === "en" && I18N_EN[key] ? I18N_EN[key] : originalZh[key];
  });
});

// Scroll Reveal Choreography
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".qt-reveal").forEach((el) => observer.observe(el));
