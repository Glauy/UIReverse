// Horizontal 3-Column Solution Slider
const track = document.getElementById("solTrack");
let slideIdx = 0;
const totalCards = track.children.length;

function visibleCols() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function updateCarousel() {
  const cols = visibleCols();
  const maxIdx = Math.max(0, totalCards - cols);
  if (slideIdx > maxIdx) slideIdx = maxIdx;
  const gap = 24;
  const cardWidth = track.children[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${slideIdx * (cardWidth + gap)}px)`;
}

document.getElementById("solNext").addEventListener("click", () => {
  const maxIdx = Math.max(0, totalCards - visibleCols());
  slideIdx = slideIdx >= maxIdx ? 0 : slideIdx + 1;
  updateCarousel();
});

document.getElementById("solPrev").addEventListener("click", () => {
  const maxIdx = Math.max(0, totalCards - visibleCols());
  slideIdx = slideIdx <= 0 ? maxIdx : slideIdx - 1;
  updateCarousel();
});

window.addEventListener("resize", updateCarousel);

// Halftone Dotted Interactive Globe Canvas
const canvas = document.getElementById("dotGlobe");
const ctx = canvas.getContext("2d");
const globeReadout = document.getElementById("globeReadout");

const pins = [
  { lat: 0.52, lon: 2.13, label: "舟山海藻碳汇基准站 · 30.0°N 122.1°E" },
  { lat: 0.37, lon: 1.9, label: "广西北海红树林保育区 · 21.4°N 109.1°E" },
  { lat: 0.47, lon: 2.09, label: "福建霞浦大叶藻育苗点 · 26.8°N 120.0°E" },
  { lat: 0.61, lon: 2.11, label: "山东荣成冷流贝藻礁阵 · 37.1°N 122.4°E" }
];

let rotLon = 1.95;
const dots = [];
for (let i = 0; i < 620; i++) {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 620);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  dots.push({ phi, theta });
}

function drawGlobe() {
  const w = canvas.width;
  const h = canvas.height;
  const r = w * 0.42;
  const cx = w / 2;
  const cy = h / 2;
  ctx.clearRect(0, 0, w, h);

  // Subtle Outer Glow Circle
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(7, 27, 34, 0.55)";
  ctx.fill();
  ctx.strokeStyle = "rgba(54, 230, 176, 0.25)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Render Fibonacci halftone sphere points
  dots.forEach((d) => {
    const x3 = Math.sin(d.phi) * Math.cos(d.theta + rotLon);
    const y3 = Math.cos(d.phi);
    const z3 = Math.sin(d.phi) * Math.sin(d.theta + rotLon);
    if (z3 > -0.15) {
      const px = cx + x3 * r;
      const py = cy - y3 * r;
      const alpha = Math.max(0.08, (z3 + 0.2) * 0.65);
      ctx.beginPath();
      ctx.arc(px, py, z3 > 0.4 ? 1.8 : 1.15, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(54, 230, 176, ${alpha})`;
      ctx.fill();
    }
  });

  // Render Coastline Observation Pins
  pins.forEach((p, idx) => {
    const x3 = Math.cos(p.lat) * Math.cos(p.lon - rotLon);
    const y3 = Math.sin(p.lat);
    const z3 = Math.cos(p.lat) * Math.sin(p.lon - rotLon);
    if (z3 > 0) {
      const px = cx + x3 * r;
      const py = cy - y3 * r;
      ctx.beginPath();
      ctx.arc(px, py, idx === activePin ? 6.5 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, py, idx === activePin ? 11 : 7, 0, Math.PI * 2);
      ctx.strokeStyle = "#36e6b0";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    rotLon += 0.0022;
    requestAnimationFrame(drawGlobe);
  }
}

let activePin = 0;
canvas.addEventListener("click", () => {
  activePin = (activePin + 1) % pins.length;
  globeReadout.textContent = pins[activePin].label;
});

drawGlobe();

// Hairline FAQ Accordions
document.querySelectorAll(".cs-faq-row").forEach((row) => {
  row.addEventListener("click", () => {
    const open = row.classList.contains("is-open");
    document.querySelectorAll(".cs-faq-row").forEach((r) => {
      r.classList.remove("is-open");
      r.querySelector(".cs-faq-plus").textContent = "+";
    });
    if (!open) {
      row.classList.add("is-open");
      row.querySelector(".cs-faq-plus").textContent = "−";
    }
  });
});

// Testimonials Switcher
const quotes = [
  {
    q: "“以前台风过后礁盘里总是挂满断掉的塑料刺网，现在全村船老大多了海底打捞积分和海藻护育收入，今年青蟹洄游明显比前五年都密。”",
    a: "陈渔生",
    r: "东海嵊泗县海藻共养合作社理事长"
  },
  {
    q: "“把废弃流刺网送进再生工厂压成注塑扣具与海洋浮球颗粒后，我们户外装备产线首次拿到了真正可溯源到渔港经纬度的再生尼龙认证。”",
    a: "许静怡",
    r: "华南海洋再生聚合物供应链负责人"
  }
];
let qi = 0;
function showQuote() {
  document.getElementById("quoteBody").textContent = quotes[qi].q;
  document.getElementById("quoteAuthor").textContent = quotes[qi].a;
  document.getElementById("quoteRole").textContent = quotes[qi].r;
}
document.getElementById("quoteNext").addEventListener("click", () => { qi = (qi + 1) % quotes.length; showQuote(); });
document.getElementById("quotePrev").addEventListener("click", () => { qi = (qi - 1 + quotes.length) % quotes.length; showQuote(); });

// Case Studies & Articles Modal
const csModal = document.getElementById("csModal");
const csModalTitle = document.getElementById("csModalTitle");
const csModalBody = document.getElementById("csModalBody");

const MODAL_CONTENT = {
  case0: {
    t: "北部湾防风红树带 · 十年滩涂碳汇核证简报",
    b: "2019 年起联合钦州、北海三处湾口潮沟社区重塑天然红树林水文潮道，避免机械清淤硬质化海堤。实测十年期淤泥层有机碳埋藏速率提升 3.4 倍，冬季栖息涉禽群落扩大至 42 种。"
  },
  case1: {
    t: "浙江台州外港 · 废旧幽灵渔网造粒再生公社",
    b: "设立港池码头智能化积分回收入口，渔船进港即可称重兑换防污油料及补网津贴；收回废旧聚酰胺流刺网经淡水盐分剥离与真空再生切粒后直供精密结构件制造。"
  },
  art0: {
    t: "离网滩涂光伏站：零碳传感浮标如何在冬季寒潮保持在线",
    b: "传统铅酸浮标在冬季阴雨潮期常因电解液结晶而掉线 20 小时以上。潮生研发的低倾角钛合金漂浮微网通过双面发电配低温钛酸锂电池组，确保每十五分钟水下碳通量回传不中断。"
  },
  art1: {
    t: "从碳汇测算到渔民收益：立体贝藻混养的双重生态账",
    b: "单一单物种密集紫菜浮筏易导致水层溶氧日夜剧震。我们在海带表层之下套养底栖牡蛎笼，以贝类排泄氨氮滋养褐藻生长，藻类释氧反向助推贝类钙化增速，实现单位水域固碳产值双提升。"
  },
  art2: {
    t: "一吨海捞幽灵渔网的旅程：清洗脱盐、化学造粒与工程重塑",
    b: "海底残留十年以上的断网附着大量藤壶与微钙壳。我们自研超声波高旋剥离机与近红外分选线，让原本只能填埋焚烧的海废尼龙恢复 94% 原生拉伸模量。"
  }
};

function openModal(title, html) {
  csModalTitle.textContent = title;
  csModalBody.innerHTML = html;
  csModal.classList.add("is-open");
}

document.querySelectorAll(".inspect-case-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const d = MODAL_CONTENT[`case${btn.dataset.case}`];
    if (d) openModal(d.t, `<p style="margin:0;">${d.b}</p>`);
  });
});

document.querySelectorAll(".cs-article-card").forEach((card) => {
  card.addEventListener("click", () => {
    const d = MODAL_CONTENT[`art${card.dataset.art}`];
    if (d) openModal(d.t, `<p style="margin:0;">${d.b}</p>`);
  });
});

document.getElementById("viewAllSolBtn").addEventListener("click", () => {
  openModal("近海蓝碳五维一体技术体系", `<p style="margin:0;">涵盖深海浮筏褐藻牧场、废网再生闭环、仿生贝壳牡蛎礁、无人传感碳汇计量，以及休渔期渔民生态巡护薪资体系，支持按单湾区打包委托实施。</p>`);
});

document.getElementById("openBentoAll").addEventListener("click", () => {
  openModal("中国近海蓝碳示范站点实测总表", `<p style="margin:0;">目前舟山嵊泗、广西北海、福建霞浦及山东荣成四大海区站点已全线接入公开监测台账，年度累计固碳与渔网清运报告每季度 15 日面向合作伙伴开放查验。</p>`);
});

function showJoinModal() {
  openModal("加入潮生蓝碳护海公社", `<form id="csJoinForm" style="display:grid;gap:12px;"><input type="text" required placeholder="姓名或机构名称" style="padding:10px 12px;border:1px solid #cbd5d7;" /><input type="email" required placeholder="联系邮箱" style="padding:10px 12px;border:1px solid #cbd5d7;" /><button type="submit" class="cs-pill-dark">提交志愿或协作申请</button></form>`);
  document.getElementById("csJoinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    csModalBody.innerHTML = `<p style="margin:0;color:var(--cs-teal);font-weight:600;">✓ 申请已登记至舟山外海生态枢纽站，感谢同行蔚蓝修复计划！</p>`;
  });
}

document.getElementById("openJoinModal").addEventListener("click", showJoinModal);
document.getElementById("bannerJoinBtn").addEventListener("click", showJoinModal);

document.getElementById("closeCsModal").addEventListener("click", () => csModal.classList.remove("is-open"));
csModal.addEventListener("click", (e) => { if (e.target === csModal) csModal.classList.remove("is-open"); });

document.getElementById("csSubForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("csSubMsg").textContent = "✓ 感谢订阅！本季度近海蓝碳遥测数据简报已入列发送。";
  e.target.reset();
});

// ZH / EN Switch
const langToggle = document.getElementById("langToggle");
const EN_MAP = {
  brand: "CHAOSHENG MARINE",
  nav_1: "• Home",
  nav_2: "About",
  nav_3: "Solutions",
  nav_4: "Journal",
  nav_cta: "Contact",
  hero_h1: "Restoring coastal kelp forests, anchoring blue carbon.",
  hero_sub: "Connecting fishing cooperatives, marine stations, and circular nylon recyclers to rebuild China's living intertidal reefs.",
  hero_cta: "Join Marine Commons",
  who_k: "Who we are",
  who_lead: "A coastal engineering collective restoring native seaweeds, oyster reefs, and port-recovered nylon across East Asia.",
  allies_k: "Our coastal allies",
  sol_h2: "Marine engineering solutions",
  sol_cta: "View all five modules",
  imp_d: "Native mangrove and eelgrass shoots transplanted along sixty-four kilometers of living shoreline.",
  bn_h2: "Coastal restoration dossiers",
  bn_cta: "Inspect field reports",
  ban_h2: "Every reef restored brings resilience back to coastal tides.",
  ins_h2: "Field dispatches & tidal research",
  ft_sub: "Subscribe to quarterly coastal telemetry"
};
const zhStore = {};
document.querySelectorAll("[data-i18n]").forEach((el) => { zhStore[el.dataset.i18n] = el.innerHTML; });
let lang = "zh";
langToggle.addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  langToggle.textContent = lang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (lang === "en" && EN_MAP[k]) el.textContent = EN_MAP[k];
    else el.innerHTML = zhStore[k];
  });
});

// Reveal Animation
const obs = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".cs-reveal").forEach((el) => obs.observe(el));
