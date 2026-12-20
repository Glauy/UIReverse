(() => {
  const I18N = {
    zh: {
      brand: "墨筑排印",
      nav_features: "排印引擎",
      nav_workflow: "印前流程",
      nav_integrations: "字体与格式",
      nav_pricing: "订阅方案",
      nav_roles: "扩展插件",
      nav_cta: "进入工作台",
      hero_badge: "上新",
      hero_tag: "重塑中文书刊排版与印前审校工作流",
      hero_h1: "几下点击，<br />落定出版级中文版心",
      hero_lead: "集网格定义、光学字距调校与多人实时批注于一身。让你的<strong>中文排印手感</strong>与<strong>编辑印务协同</strong>在同一桌面端顺畅推进。",
      hero_cta: "免费开启首个版面",
      f1_h2: "为中文出版人打造的 <span class=\"muted\">全套版式工具</span>",
      f1_sub: "不再与英文软件的断词规则苦斗，从拖拽版心框到多人批注皆可在同一画布轻松完成。",
      c1_t: "直观拖拽版心排版",
      c1_d: "所见即所得切换订口余量与栏网比例，对页镜像留白同步自动对齐。",
      c2_t: "多规则串联预检流",
      c2_d: "无需编写任何脚本，图形化串起避头尾国标、字偶挤压与四色预检规则。",
      c3_t: "编辑部与印厂实时协同",
      c3_d: "编辑、设计师与印务技师直接在样张原位签批修改，告别微信传大 PDF。",
      step_h2: "化繁为简的 <span class=\"muted\">印前流程</span>",
      st1_t: "导入书稿并锁定装帧开本",
      st1_d: "自动识别 Markdown 章节、注释与图注层级，套用 A5 或 16 开网格。",
      st2_t: "光学字距与中西混排精校",
      st2_d: "标红孤立短行与违例标点行首，半全角符号一键统一为出版规范。",
      st3_t: "PDF/X-4 分色预检与导出",
      st3_d: "自动嵌入字体子集与套准裁切线，生成直接上印刷机的成品工程包。",
      os_note: "原生支持 Windows & macOS 桌面端",
      int_h2: "一个工作台，<br /><span class=\"muted\">连通全部格式</span>",
      int_cta: "查看全部兼容格式",
      quote_txt: "“过去做双语建筑年鉴，仅核对中英文折行与专色叠印就要返工三轮；换成墨筑排印后，主编、装帧师与印厂机长终于在同一画板上对齐。”",
      quote_by: "林序 · 独立建筑书局主编与出版人",
      dark_h2: "面向高密度出版工程的底层引擎",
      d1_t: "跨城云端字库与工程热同步",
      d1_d: "打开工程即可实时载入授权中文字库子集，编辑与印刷厂随时审阅最新版本。",
      d2_t: "毫秒级印前预检与分色防护",
      d2_d: "每一次文本折行与图像置入自动触发 300DPI 及总墨量扫描，杜绝发片惊吓。",
      d3_t: "毫厘级基准线吸附",
      d3_d: "任意图框、角注与题注自动贴合行距基准线，确保对页横向齐整。",
      d4_t: "专色与叠印模拟",
      d4_d: "在画布中直接预览烫金、专色叠印及纸张吸收率变化。",
      d5_t: "一键交付印厂工程包",
      d5_d: "自动核验出血线、缺字预警与 ICC 配置，导出即可上机打样。",
      t_h2: "深受装帧师 <span class=\"muted\">与编辑部喜爱</span>",
      p_h2: "灵活透明的 <span class=\"muted\">出版订阅方案</span>",
      p_sub: "从独立一人小册子开始，随时按出版体量平滑升级至团队协同印前。",
      role_h2: "适配各类 <span class=\"muted\">中文出版角色</span>",
      role_sub: "无论你负责单本 Zine 的独立编排，还是跨院馆年度图录的大规模协同校对，都能找到精准对位的版式预设。",
      cta_h2: "把中文书刊排印 <span class=\"muted\">推向下一水准</span>",
      cta_sub: "立即领取首发开本网格预设与 14 天团队全功能通行证，告别反复转存返工。",
      cta_btn: "开启首本样书"
    },
    en: {
      brand: "MOZHU",
      nav_features: "Engine",
      nav_workflow: "Prepress",
      nav_integrations: "Formats",
      nav_pricing: "Pricing",
      nav_roles: "Power-Ups",
      nav_cta: "Open Studio",
      hero_badge: "New",
      hero_tag: "Revolutionize CJK print grid & prepress review",
      hero_h1: "Publication CJK layouts,<br />composed in clicks.",
      hero_lead: "Grid architecture, optical kerning, and live review unified in one studio. Elevate your <strong>typesetting craft</strong> with seamless <strong>editorial teamwork</strong>.",
      hero_cta: "Start Free Spread",
      f1_h2: "The ultimate <span class=\"muted\">toolkit for publishers & teams</span>",
      f1_sub: "Stop fighting Latin line-wrap limits—punctuation spacing, grid mirrors, and prepress notes flow smoothly.",
      c1_t: "Intuitive drag & drop grids",
      c1_d: "Snap spine gutters and facing margins effortlessly with synchronized page mirroring.",
      c2_t: "Visual prepress rules",
      c2_d: "Chain CJK line-break rules, quarter-em gaps, and CMYK ink checks visually.",
      c3_t: "Real-time review cursors",
      c3_d: "Annotate directly on live spreads with editors and pressmen—no heavy PDFs.",
      step_h2: "Simplify your <span class=\"muted\">workflow</span>",
      st1_t: "Import manuscript & trim format",
      st1_d: "Parse Markdown headings and footnotes straight into A5 or 16K facing templates.",
      st2_t: "Optical kerning polish",
      st2_d: "Highlight widow lines and awkward punctuation breaks with one-click cleanup.",
      st3_t: "Preflight & press export",
      st3_d: "Embed subset fonts, registration marks, and spot-ink plates as PDF/X-4.",
      os_note: "Available on Windows & macOS",
      int_h2: "One workbench, <span class=\"muted\">unlimited press formats</span>",
      int_cta: "View all integrations",
      quote_txt: "“Aligning bilingual architecture annuals used to take three proofing cycles. With MOZHU, editors, designers, and pressmen finally sign off on one board.”",
      quote_by: "Lin Xu · Chief Editor, Independent Architecture Press",
      dark_h2: "Engineered for dense publication sprints",
      d1_t: "Cloud font subsets & live cross-city sync",
      d1_d: "Open 400-page books instantly with licensed CJK subsets and synced press reviews.",
      d2_t: "Instant preflight & overprint guard",
      d2_d: "Every edit continuously validates 300 DPI images and ink limits prior to plating.",
      d3_t: "Baseline grid snap",
      d3_d: "Align captions and callouts evenly across left and right spreads.",
      d4_t: "Spot ink & foil simulation",
      d4_d: "Inspect metallic stamping and overprints right on the canvas.",
      d5_t: "One-click press handoff",
      d5_d: "Verify bleed trim, missing glyphs, and ICC profiles for immediate printing.",
      t_h2: "Loved by <span class=\"muted\">bookmakers & editors</span>",
      p_h2: "Flexible <span class=\"muted\">publishing plans</span>",
      p_sub: "Start with a personal zine and scale smoothly into a multi-title editorial team.",
      role_h2: "The ideal fit <span class=\"muted\">for every publishing role</span>",
      role_sub: "Switch live role presets tailored for bookbinders, type studios, museums, or packaging teams.",
      cta_h2: "Take your CJK print craft <span class=\"muted\">to the next level</span>",
      cta_sub: "Claim starter grid presets and a 14-day team pass for seamless bilingual publishing.",
      cta_btn: "Start First Book"
    }
  };

  let lang = "zh";
  const langToggle = document.getElementById("langToggle");
  langToggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    langToggle.textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (I18N[lang][k]) el.innerHTML = I18N[lang][k];
    });
  });

  // Hero Desktop Tool Rail & Companion Alignment Dock
  const heroToolLabel = document.getElementById("heroToolLabel");
  document.querySelectorAll(".mz-tool-btn[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-tool-btn[data-tool]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      heroToolLabel.textContent = `跨页版心 // A5 148×210 · 当前：${btn.getAttribute("data-tool")}`;
    });
  });

  const heroSpreadHeading = document.getElementById("heroSpreadHeading");
  document.querySelectorAll(".mz-align-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-align-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.getAttribute("data-align");
      heroSpreadHeading.style.textAlign = mode === "居中基准" ? "center" : mode === "右齐尾" ? "right" : "left";
      heroToolLabel.textContent = `跨页版心 // 已应用：${mode}`;
    });
  });

  document.getElementById("heroShareBtn").addEventListener("click", () => {
    heroToolLabel.textContent = "已生成加密审校链接，支持编辑部与印厂实时查看！";
  });

  // S4 Card 1: Floating Toolbar + Click-to-Slide Dropzone Frame
  const toolbarNote = document.getElementById("toolbarNote");
  const dragSpecimen = document.getElementById("dragSpecimen");
  document.querySelectorAll(".mz-bar-icon").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-bar-icon").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      toolbarNote.textContent = btn.getAttribute("data-bar");
      dragSpecimen.classList.toggle("is-shifted");
    });
  });
  dragSpecimen.addEventListener("click", () => {
    dragSpecimen.classList.toggle("is-shifted");
    toolbarNote.textContent = dragSpecimen.classList.contains("is-shifted")
      ? "已吸附至左栏基准网 · 3mm 天头对齐"
      : "已恢复右栏跨页流 · 镜像自动计算";
  });

  // S4 Card 2: Interactive Flowchart Nodes
  const flowNote = document.getElementById("flowNote");
  document.querySelectorAll(".mz-node-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-node-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      flowNote.textContent = btn.getAttribute("data-flow");
    });
  });

  // S4 Card 3: Orbiting Collaborator Avatars
  const radarNote = document.getElementById("radarNote");
  document.querySelectorAll(".mz-orbit-avatar").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-orbit-avatar").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      radarNote.textContent = btn.getAttribute("data-collab");
    });
  });

  // S5 Steps -> Inspector Mockup Updates
  const stepSpecs = [
    {
      crumb: "A5 开本画册",
      tag: "P112 封面网线",
      title: "欢迎回到画册审校台",
      img: "/src/assets/images/mozhu_editorial_desk_1797170436994.jpg",
      x: "X 148", y: "Y 210", w: "W 148", h: "H 210", ink: "280%"
    },
    {
      crumb: "16 开双语混排",
      tag: "避头尾 +0.02em",
      title: "中西混排字偶微调与基准锁",
      img: "/src/assets/images/mozhu_type_workbench_1797170455785.jpg",
      x: "X 185", y: "Y 260", w: "W 185", h: "H 260", ink: "265%"
    },
    {
      crumb: "PDF/X-4 分色预检",
      tag: "CMYK + 专色通过",
      title: "直接上印刷机的成品工程包",
      img: "/src/assets/images/mozhu_print_proofs_1797170438513.jpg",
      x: "X 210", y: "Y 285", w: "W 210", h: "H 285", ink: "300%"
    }
  ];
  document.querySelectorAll(".mz-step-row").forEach((row) => {
    row.addEventListener("click", () => {
      document.querySelectorAll(".mz-step-row").forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
      const s = stepSpecs[Number(row.getAttribute("data-step"))];
      document.getElementById("inspCrumb").textContent = s.crumb;
      document.getElementById("inspSheetTag").textContent = s.tag;
      document.getElementById("inspSheetTitle").textContent = s.title;
      document.getElementById("inspSheetImg").src = s.img;
      document.getElementById("propX").textContent = s.x;
      document.getElementById("propY").textContent = s.y;
      document.getElementById("propW").textContent = s.w;
      document.getElementById("propH").textContent = s.h;
      document.getElementById("propInk").textContent = s.ink;
    });
  });

  // S6 Integration Hub Tiles
  const hubStatus = document.getElementById("hubStatus");
  document.querySelectorAll(".mz-app-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      document.querySelectorAll(".mz-app-tile").forEach((t) => t.classList.remove("is-active"));
      tile.classList.add("is-active");
      hubStatus.textContent = `当前激活：${tile.getAttribute("data-node")}`;
    });
  });

  // S8 Tilted Avatars Testimonial Switcher
  const quotes = [
    {
      q: "“双语对照展览图录过去总因为中文折行把英文顶乱，用墨筑的双基准线锁死后，400 页画册三天内便定稿交厂。”",
      a: "陈思雨 · 杭州当代美术馆出版部设计总监"
    },
    {
      q: "“编辑和印厂老师傅终于不用在群里反复传 600MB 的 PDF 了，直接在云端样张上标出专色通道与出血提醒即可开机。”",
      a: "陆明远 · 上海假杂志出版工作室装帧主管"
    },
    {
      q: "“国标避头尾规则和四分之一全角标点挤压非常地道，让团队新人也能一上手就排出呼吸感极佳的书刊内页。”",
      a: "周芷若 · 独立品牌书刊与年鉴主编"
    },
    {
      q: "“跨书系母版样式同步太救命了，整套十二本城市建筑田野志只需改一次角注规范就能全书瞬间重构。”",
      a: "林序 · 独立建筑书局主编与出版人"
    },
    {
      q: "“专色叠印和轻型纸吸墨预览和最终铜版纸打样几乎零偏差，为我们省下了两轮实体打样周期。”",
      a: "苏清和 · 雅昌印艺特装书刊工艺总监"
    }
  ];
  document.querySelectorAll(".mz-tilt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mz-tilt-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const item = quotes[Number(btn.getAttribute("data-idx"))];
      document.getElementById("testiQuote").textContent = item.q;
      document.getElementById("testiAuthor").textContent = item.a;
    });
  });

  // S9 Billing Switch (-20%)
  const billSwitch = document.getElementById("billSwitch");
  let isYearly = false;
  billSwitch.addEventListener("click", () => {
    isYearly = !isYearly;
    billSwitch.classList.toggle("is-yearly", isYearly);
    document.querySelectorAll(".mz-price-val").forEach((v) => {
      v.textContent = isYearly ? v.getAttribute("data-y") : v.getAttribute("data-m");
    });
  });

  const planFeedback = document.getElementById("planFeedback");
  document.querySelectorAll(".plan-pick").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cycle = isYearly ? "按年（省20%）" : "按月";
      planFeedback.textContent = `已选定「${btn.getAttribute("data-plan")} · ${cycle}」，请滚动至下方点击「开启首本样书」填写工作邮箱。`;
    });
  });

  // S10 Swatch Popover + Role Arrow Links
  document.querySelectorAll(".mz-dot-btn").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.querySelectorAll(".mz-dot-btn").forEach((d) => d.classList.remove("is-active"));
      dot.classList.add("is-active");
      const col = dot.getAttribute("data-color");
      document.getElementById("roleAccentPill").style.color = col;
      document.getElementById("roleSpec1").style.color = col;
      document.getElementById("roleSpec2").style.color = col;
      document.getElementById("roleSpec3").style.color = col;
    });
  });

  document.querySelectorAll(".mz-role-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".mz-role-link").forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      document.getElementById("roleCardHeading").textContent = link.getAttribute("data-role");
      document.getElementById("roleSpec1").textContent = link.getAttribute("data-s1");
      document.getElementById("roleSpec2").textContent = link.getAttribute("data-s2");
      document.getElementById("roleSpec3").textContent = link.getAttribute("data-s3");
    });
  });

  // S11 Layers Sidebar + Inline Email Drawer
  document.querySelectorAll(".mz-layer-item").forEach((item) => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".mz-layer-item").forEach((i) => i.classList.remove("is-active"));
      item.classList.add("is-active");
      document.getElementById("finaleArtTitle").textContent = item.getAttribute("data-layer");
    });
  });

  const ctaForm = document.getElementById("ctaForm");
  document.getElementById("openEmailCapture").addEventListener("click", () => {
    ctaForm.classList.toggle("is-open");
    if (ctaForm.classList.contains("is-open")) {
      document.getElementById("ctaEmail").focus();
    }
  });

  ctaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("ctaEmail").value.trim();
    if (!val) return;
    document.getElementById("ctaFeedback").textContent = `已将首批开本网格模板包与 14 天团队通行证发送至 ${val}。`;
    document.getElementById("ctaEmail").value = "";
  });
})();
