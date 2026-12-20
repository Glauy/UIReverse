const zsModal = document.getElementById("zsModal");
const zsModalTag = document.getElementById("zsModalTag");
const zsModalTitle = document.getElementById("zsModalTitle");
const zsModalBody = document.getElementById("zsModalBody");

function openZsModal(title, html, tag = "ZHENGSHI · HOROLOGY DESK") {
  zsModalTag.textContent = tag;
  zsModalTitle.textContent = title;
  zsModalBody.innerHTML = html;
  zsModal.classList.add("is-open");
}

document.getElementById("closeZsModal").addEventListener("click", () => {
  zsModal.classList.remove("is-open");
});

zsModal.addEventListener("click", (e) => {
  if (e.target === zsModal) zsModal.classList.remove("is-open");
});

// Top-left Fixed Burger Navigation Drawer
document.getElementById("openDrawerBtn").addEventListener("click", () => {
  openZsModal(
    "正时修表 · 工坊空间索引",
    `<p style="margin:0;">选择以下版块直达机芯养护工单、透明价格体系与保修收件流程：</p>
    <div class="zs-drawer-nav">
      <a href="#top" onclick="document.getElementById('zsModal').classList.remove('is-open')"><span>01 / 首屏基准与精准率宣言</span><span>HOME</span></a>
      <a href="#services" onclick="document.getElementById('zsModal').classList.remove('is-open')"><span>02 / 核心机芯精修工单</span><span>SERVICES</span></a>
      <a href="#results" onclick="document.getElementById('zsModal').classList.remove('is-open')"><span>03 / 七日校表交付标准</span><span>RESULTS</span></a>
      <a href="#pricing" onclick="document.getElementById('zsModal').classList.remove('is-open')"><span>04 / 01–04 透明分级报价</span><span>PLANS</span></a>
      <a href="#process" onclick="document.getElementById('zsModal').classList.remove('is-open')"><span>05 / 送修与开盖检视三步</span><span>PROCESS</span></a>
    </div>`,
    "DIRECTORY · SITEMAP"
  );
});

// Appointment Booking Trigger (Rail + Service CTA + Pricing Plan CTAs)
function showBookingSheet() {
  openZsModal(
    "预约制表师机芯检测与开盖评估",
    `<form id="zsBookForm" style="display:grid;gap:14px;">
      <input type="text" required placeholder="腕表品牌、型号与大略购入年份 (例: Cal.321 计时表)" style="padding:11px 14px;border:1px solid #c83721;background:transparent;" />
      <input type="text" required placeholder="主要异常症状 (例: 停走、每日偏慢 30 秒、进水起雾)" style="padding:11px 14px;border:1px solid #c83721;background:transparent;" />
      <input type="email" required placeholder="接收显微开盖报告与报价单的邮箱" style="padding:11px 14px;border:1px solid #c83721;background:transparent;" />
      <button type="submit" class="zs-oval-btn" style="justify-self:start;margin-top:8px;">提交送修档案登记</button>
    </form>`,
    "APPOINTMENT · BENCH 01"
  );
  document.getElementById("zsBookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    zsModalBody.innerHTML = `<p style="margin:0;font-weight:600;">✓ 已登记工位排期！上海外滩工坊将在当日工作时段发送顺丰保价包装箱寄递指引与进厂编码。</p>`;
  });
}

document.getElementById("railBookBtn").addEventListener("click", showBookingSheet);
document.querySelectorAll(".open-book-trigger").forEach((btn) => {
  btn.addEventListener("click", showBookingSheet);
});

// Results Inspection Archive Modal
document.getElementById("openResultsModal").addEventListener("click", () => {
  openZsModal(
    "近期古董机芯无损洗油校准案卷",
    `<p style="margin:0 0 14px;"><strong>档案编号 #ZH-2026-041</strong>：1968 年手动导柱轮计时机芯入厂摆幅仅余 194°，归零按钮滞涩卡顿。</p>
     <p style="margin:0;">经正时超声波全面拆洗后重塑心形归零凸轮润滑角并换装原规格氟胶防水垫圈，七天六方位追踪交付平均日差 +0.7 秒，满弦摆幅跃升至 296°。</p>`,
    "ARCHIVE · BENCHMARK"
  );
});

// Article Modals in Vermilion Band
const ARTICLES = [
  {
    t: "为什么长期静置不戴的机械腕表更需要按期更换老化干涸润滑油？",
    b: "即便表冠静止不动，发条匣与擒纵叉珠座间注涂的油脂同样会随环境温湿度挥发、迁移或凝结为微粒油垢。一旦隔数年忽然满弦激活运行，干磨工况将在数周内对高转速轴榫造成不可逆转的拉丝损伤。"
  },
  {
    t: "过度镜面抛光会抹平多少珍贵表耳切角：谈原壳轮廓守护底线",
    b: "普通抛光布轮的反复高速切削往往令棱角凌厉的表耳边缘变圆、生耳孔凹陷甚至露铜。正时除非受严重深刮痕委托，否则始终建议保留自然岁月佩戴的轻微痕迹（Patina），仅用微米级超声清洁恢复金属纯净光泽。"
  },
  {
    t: "蓝牙耳机与笔记本磁扣阵：当代藏家不可不知的五个常见隐形磁场源",
    b: "翻盖平板电脑护套、无线耳机收纳盒内置的高强度钕铁硼磁铁会在零点几秒内粘连合金游丝圈壁，造成日走时骤快十余分钟。随表赠送防磁检测卡并养成晚间距电脑二十厘米放置习惯是最轻巧的长寿法则。"
  }
];

document.querySelectorAll(".zs-art-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const art = ARTICLES[Number(btn.dataset.art || 0)];
    if (art) openZsModal(art.t, `<p style="margin:0;">${art.b}</p>`, "JOURNAL · INSIGHT");
  });
});

// Testimonial Switcher
const quotes = [
  {
    q: "“历时六周把家族传承的 1968 年手动小三针腕表从每日快近四分钟平稳校回日差零点八秒，最打动人的是他们连拆下的铜质古董发条盒也拍了一整套清洗档案交还给我。”",
    a: "— 周秉文 · 沪上现代机械时计藏家"
  },
  {
    q: "“送去海外原厂排期动辄十个月而且强行要求换新夜光盘面。正时完整保留了原装氧化奶油针面与原外壳棱线，只花了四周便让 321 计时恢复顺滑清脆的推杆手感。”",
    a: "— 陆维康 · 独立时计独立藏家"
  }
];
let qi = 0;
document.getElementById("zsNextQ").addEventListener("click", () => {
  qi = (qi + 1) % quotes.length;
  document.getElementById("zsQuoteTxt").textContent = quotes[qi].q;
  document.getElementById("zsQuoteAuthor").textContent = quotes[qi].a;
});
document.getElementById("zsPrevQ").addEventListener("click", () => {
  qi = (qi - 1 + quotes.length) % quotes.length;
  document.getElementById("zsQuoteTxt").textContent = quotes[qi].q;
  document.getElementById("zsQuoteAuthor").textContent = quotes[qi].a;
});

// ZH / EN Bilingual Switch
const langBtn = document.getElementById("langToggle");
const EN_DICT = {
  brand: "ZHENGSHI HOROLOGY",
  rail_btn: "Book appraisal",
  hero_rate: "4.9 from 3,200+ mechanical watch collectors",
  hero_h1: "Restoring pure mechanical beat",
  hero_sub: "Independent caliber overhaul, Breguet hairspring poised regulation, and ten-bar vacuum pressure testing for vintage chronographs.",
  hero_cta: "Our bench services",
  st_cap: "Overhauled calibers steady within ±2 sec/day",
  st_body: "True horological conservation goes far beyond spot oiling. Every jewel bearing and pivot is audited under 40x stereo optics.",
  vm_h2: "Master caliber restoration",
  vm_p: "Every timepiece is individually cataloged by Swiss-trained independent watchmakers.",
  vm_b1: "High-res macro disassembly dossier captured upon intake",
  vm_b2: "Strictly follows multi-viscosity Moebius lubrication points",
  srv_h2: "Bench overhaul services",
  srv_cta: "Schedule intake",
  rs_h2: "Witschi-verified bench accuracy",
  rs_cta: "Inspect restoration cases",
  pr_h2: "Service tiers",
  hw_h2: "How bench intake works",
  ins_h2: "Horology notes"
};
const zhStore = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  zhStore[el.dataset.i18n] = el.innerHTML;
});
let lang = "zh";
langBtn.addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  langBtn.textContent = lang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (lang === "en" && EN_DICT[k]) el.textContent = EN_DICT[k];
    else el.innerHTML = zhStore[k];
  });
});

// Reveal Animations
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        obs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".zs-reveal").forEach((el) => obs.observe(el));
