const CASES = {
  stone: {
    tag: "Web & Commerce · 2026",
    titleZh: "素屿 SUYU 建筑感箱包线上展厅",
    titleEn: "SUYU Architectural Leather Digital Flagship",
    bodyZh: "全案负责品牌字标重塑、物理陈列拍摄指导以及零干扰电商浏览框架。将实体洞石展台的光影质感直接转化为无卡片极简网格，上线首季独立访问转化率提升 2.4 倍。",
    bodyEn: "Directed brand typography, travertine still-life photography, and zero-chrome digital storefront boosting conversion by 2.4x.",
    img: "/src/assets/images/chenmo_stone_object_1797174490259.jpg"
  },
  prism: {
    tag: "UI / Motion · 2025",
    titleZh: "棱镜光学 PRISMA 动态色彩与互动册",
    titleEn: "PRISMA Optical Caustic Identity & Specimen",
    bodyZh: "基于真实透镜焦散折射规律定制一套可实时微调的网页动态关键视觉与交互排版手册，兼顾出版印刷级精密与高帧率浏览器运行效率。",
    bodyEn: "Designed an interactive caustic refraction visual grammar balancing print typographic precision with fluid browser performance.",
    img: "/src/assets/images/chenmo_prism_flora_1797174492257.jpg"
  },
  ceramic: {
    tag: "Brand System · 2025",
    titleZh: "止窑器皿馆全渠道包装与字标矩阵",
    titleEn: "ZHIYAO Porcelain Gallery & Packaging System",
    bodyZh: "摒弃浮夸礼盒装饰，仅利用直立窄比例字体与原始素坯白瓷纹理搭配日光斜影摄影，统一线上图录与景德镇线下买手空间形象。",
    bodyEn: "Unified online archive and physical kiln gallery under austere proportions, custom paper boxes, and crisp late-day light studies.",
    img: "/src/assets/images/chenmo_ceramic_forms_1797174492141.jpg"
  },
  library: {
    tag: "Spatial Identity · 2024",
    titleZh: "衡山建筑读物馆空间导视与索引网",
    titleEn: "Hengshan Architectural Reading Room Wayfinding",
    bodyZh: "构建横跨三层清水混凝土书架的铝合金编号索引体系，并同步交付支持按出版年份、开本尺寸实时检索的馆藏网页目录。",
    bodyEn: "Engineered anodized shelf numbering across three concrete floors synced cleanly with a live catalog web directory.",
    img: "/src/assets/images/xunwu_architecture_hall_1797174472959.jpg"
  }
};

const I18N = {
  zh: {
    nav_about: "关于 ABOUT",
    nav_work: "作品 WORK",
    nav_awards: "荣誉 AWARDS",
    nav_contact: "联络 CONTACT",
    btn_start_project: "START PROJECT",
    hero_head: "我是陈默，常驻上海与苏黎世的独立品牌指导。十年来专注构建克制、锐利且",
    hero_tail: "兼具高辨识度字体排印与实时工程交付的数字及空间品牌系统。",
    skill_1: "数字体验架构 · WEB EXPERIENCE",
    skill_2: "完整品牌识别 · BRAND IDENTITY",
    skill_3: "零售空间导视 · SPATIAL SYSTEMS",
    skill_4: "中英文定制字形 · TYPOGRAPHY",
    skill_5: "高帧互动工程 · CREATIVE DEV",
    case_1_title: "素屿 SUYU 建筑感箱包线上展厅",
    case_2_title: "棱镜光学 PRISMA 动态色彩与互动册",
    case_3_title: "止窑器皿馆全渠道包装与字标矩阵",
    case_4_title: "衡山建筑读物馆空间导视与索引网",
    awards_title: "HONORS & AWARDS"
  },
  en: {
    nav_about: "ABOUT",
    nav_work: "WORK",
    nav_awards: "AWARDS",
    nav_contact: "CONTACT",
    btn_start_project: "START PROJECT",
    hero_head: "HEY THERE! I'M CHEN MO, BASED BETWEEN SHANGHAI & ZURICH. CRAFTING SHARP DIGITAL AND ",
    hero_tail: "SPATIAL BRAND SYSTEMS ROOTED IN SWISS TYPOGRAPHIC RIGOR AND LIVE CODE EXECUTION.",
    skill_1: "WEB EXPERIENCE",
    skill_2: "BRAND IDENTITY",
    skill_3: "SPATIAL SYSTEMS",
    skill_4: "CUSTOM TYPOGRAPHY",
    skill_5: "CREATIVE DEVELOPMENT",
    case_1_title: "SUYU ARCHITECTURAL FLAGSHIP",
    case_2_title: "PRISMA CAUSTIC IDENTITY",
    case_3_title: "ZHIYAO PORCELAIN ARCHIVE",
    case_4_title: "HENGSHAN READING ROOM",
    awards_title: "OUR AWARDS"
  }
};

let currentLang = "zh";

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  const label = lang === "zh" ? "EN" : "中";
  const b1 = document.getElementById("langToggle");
  const b2 = document.getElementById("mobileLangBtn");
  if (b1) b1.textContent = label;
  if (b2) b2.textContent = label;

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k && dict[k]) el.textContent = dict[k];
  });
}

function updateScrollUnblur() {
  const tail = document.getElementById("blurTail");
  if (!tail) return;
  const y = window.scrollY;
  // Smoothly unblurs from 5.5px at scrollY=0 to 0px by scrollY=240
  const progress = Math.min(1, Math.max(0, y / 240));
  const blurPx = (5.5 * (1 - progress)).toFixed(2);
  const opacity = (0.45 + 0.55 * progress).toFixed(2);
  tail.style.setProperty("--tail-blur", `${blurPx}px`);
  tail.style.setProperty("--tail-opacity", opacity);
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang("zh");
  updateScrollUnblur();
  window.addEventListener("scroll", updateScrollUnblur, { passive: true });

  ["langToggle", "mobileLangBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });
  });

  const caseModal = document.getElementById("caseModal");
  document.querySelectorAll("[data-case-id]").forEach((card) => {
    const open = () => {
      const item = CASES[card.getAttribute("data-case-id")];
      if (!item) return;
      document.getElementById("caseImg").src = item.img;
      document.getElementById("caseTag").textContent = item.tag;
      document.getElementById("caseTitle").textContent = currentLang === "zh" ? item.titleZh : item.titleEn;
      document.getElementById("caseBody").textContent = currentLang === "zh" ? item.bodyZh : item.bodyEn;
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

  const projModal = document.getElementById("projectModal");
  ["openProjectBtn", "mobileProjectBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => projModal.classList.add("is-open"));
  });
  document.getElementById("closeProjectBtn")?.addEventListener("click", () => projModal.classList.remove("is-open"));

  [caseModal, projModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      caseModal?.classList.remove("is-open");
      projModal?.classList.remove("is-open");
    }
  });

  document.getElementById("copyEmailLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    navigator.clipboard?.writeText("hello@chenmo.design").catch(() => {});
    document.getElementById("emailNotice").textContent = currentLang === "zh"
      ? "已复制 hello@chenmo.design 至剪贴板"
      : "Copied hello@chenmo.design to clipboard";
  });

  document.getElementById("projectForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("projectFeedback").textContent = currentLang === "zh"
      ? "委托书已送达，陈默将在 48 小时内亲自回复。"
      : "Inquiry received — Chen Mo will reply personally within 48 hours.";
    e.target.reset();
  });
});
