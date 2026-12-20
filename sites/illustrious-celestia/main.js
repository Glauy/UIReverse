(() => {
  'use strict';

  /* ---------- Bilingual Dictionary ---------- */
  const I18N = {
    zh: {
      promo: '全新发布：在星绘引擎中训练你的专属画风 LoRA 与 v3.6 权重配方 →',
      nav_showcase: '配方展厅',
      nav_studio: '交互工作台',
      nav_taxonomy: '模型谱系',
      nav_gallery: '星群画廊',
      nav_timeline: '演化轨迹',
      nav_pricing: '算力方案',
      nav_cta: '立即试用',
      hero_eyebrow: 'OPEN ILLUSTRATION ENGINE · 权重与配方中枢',
      hero_sub: '面向漫画主笔、独立游戏美术与视觉档案创作者的高保真二次元生成基座。原生支持自然语言与词条双语法、同词风格横评与一键参数复刻。',
      hero_cta_primary: '进入交互工作台',
      hero_cta_secondary: '浏览配方展厅',
      stat_1: '最新旗舰权重',
      stat_2: '风格分支系列',
      stat_3: '原生高分直出',
      stat_4: '配方透明可复现',
      sc_kicker: 'BLUEPRINT INSPECTOR',
      sc_title: '配方展厅与实时参数透视',
      sc_sub: '左右切换社区精选样张，逐字检视正向提示词、负向词与采样器蓝图，一键复制完整参数。',
      sc_by: '作者配方：',
      sc_copy: '复制完整配方参数',
      sc_zoom: '放大检视原图',
      inv_title: '让你的下一组设定登上星群展厅',
      inv_copy: '提交带有完整 Prompt 与 Seed 的原生输出，经校验后可进入星绘公共配方索引，帮助上万名创作者快速对齐画风、打光与构图基准。',
      inv_cta: '提交作品配方',
      st1_kicker: 'PROMPT ENHANCERS & STYLIZE',
      st1_title: '词条增强器与实时调色滤镜',
      st1_desc: '告别静态录屏演示。直接点击左侧增强芯片，实时观察自然语言词条叠加后的画面对比度、线条锐度与光晕变化。',
      st1_li1: '自动补全 Danbooru 词条与自然语言场景语法',
      st1_li2: '低饱和钢笔线稿与电影冷青色彩一键叠加',
      st1_li3: '锁定主角色结构，避免词条堆叠引起构图崩坏',
      st_score: '画面张力评分',
      st_mode: '权重路径',
      boost_mood: '电影逆光氛围',
      boost_ink: '精细钢笔线稿',
      boost_cine: '冷青电影调色',
      boost_film: '柔焦星芒辉光',
      st2_kicker: 'ASPECT RATIO & PRESETS',
      st2_title: '灵活画幅缩放与预设存取',
      st2_desc: '拖动宽高滑块或点击下方常用预设，画布框立即按真实像素比动态重排，将采样步数、分辨率与种子打包为可复用的创作模板。',
      st2_li1: '从 3:4 竖版立绘到 16:10 分镜宽幕均不拉扯畸变',
      st2_li2: '团队共享预设卡片，保证章节插图统一光影',
      st2_li3: '原生支持 64px 对齐采样，直出印刷级细腻锐度',
      pr_1: '角色立绘',
      pr_2: '电影横屏',
      pr_3: '头像封面',
      ser_1: '轻量词条基座，适合快速草图探索与经典赛璐璐平涂',
      ser_2: '强化人体透视与角色一致性，兼顾生成速度与细节',
      ser_3: '旗舰 vPred 光影架构，支持自然语言长句与大师级材质',
      pil_creative: '鼓励构图想象力与柔和手绘笔触，适合童话、梦幻及概念氛围探索。',
      pil_refined: '极高词条服从度与复杂道具结构表现，精确呈现服装纹样与光影边界。',
      pil_expressive: '强化戏剧性轮廓光与情绪张力，直出具有漫画分镜感的黄金高光。',
      pil_plus: '在原系列上追加多阶段微调与质感增强，赋予发丝、布料与瞳孔更深层次。',
      cmp_note: '同一提示词、同一种子下，点击上方风格卡高亮筛选下方四列输出',
      gal_title: '星群作品档案墙',
      gal_sub: '精选 8 幅不同长宽比与笔触风格的原生直出作品，点击任意画面即可查看放大原图与配方说明。',
      man_quote: '每一代权重都是一颗恒星。<br />真正的进步不是堆砌算力，而是让每一笔线条都更接近创作者脑海中的那束光。',
      tl_title: '星轨演化历程',
      tl_1: '确立原生二次元标签解析规范与基础高分辨率构图稳定性。',
      tl_2: '引入双语词条增强训练与动态姿态库，复杂手部与双人互动显著改善。',
      tl_3: '拆分 Creative / Refined / Expressive 三大分支，推出透明可比对配方系统。',
      tl_4: '迁移至 v-prediction 光影动态范围架构，暗部通透度与电影逆光跃升。',
      tl_5: '开放专属画风微调与在线参数沙盒，持续点亮下一颗创作坐标。',
      cl_title: '即刻启程，点亮下一幅作品',
      cl_sub: '零部署门槛直达全系列模型与在线 LoRA 微调。按算力包灵活使用，未用额度长期有效。',
      pl_1: '每日 40 次基础推理体验，支持浏览并一键复制社区全部公开配方蓝图。',
      pl_2: '畅享 XL v3.6 vPred 高速队列、2048px 原生直出及 3 个专属风格 LoRA 槽位。',
      pl_3: '专属推理节点、团队共享预设模板库与商用授权导出协议，适配漫画与游戏研发管线。',
      pl_btn1: '免费创建工作区',
      pl_btn2: '开启创作者版',
      pl_btn3: '预约接口接入',
      ft_desc: '面向视觉叙事创作者的开放式二次元绘图基座、风格对比与配方蓝图档案中枢。',
      ft_c1: '核心模块',
      ft_c2: '模型版本',
      ft_c3: '规范与许可',
      ft_note: '参考源逆向重构演示 · 全量图片素材已本地化归档'
    },
    en: {
      promo: 'NEW: Train your own custom LoRA & v3.6 recipe directly inside CELESTIA XL →',
      nav_showcase: 'Blueprints',
      nav_studio: 'Live Studio',
      nav_taxonomy: 'Model Series',
      nav_gallery: 'Constellation',
      nav_timeline: 'Chronicle',
      nav_pricing: 'Credits',
      nav_cta: 'Try Free',
      hero_eyebrow: 'OPEN ILLUSTRATION ENGINE · WEIGHTS & RECIPES',
      hero_sub: 'A high-fidelity anime & illustration engine built for manga leads, indie game artists, and visual archivists. Dual tag/natural-language syntax, side-by-side audits, and one-click parameter cloning.',
      hero_cta_primary: 'Launch Live Studio',
      hero_cta_secondary: 'Explore Blueprints',
      stat_1: 'Flagship vPred Base',
      stat_2: 'Style Branch Families',
      stat_3: 'Native High-Res Output',
      stat_4: 'Reproducible Recipes',
      sc_kicker: 'BLUEPRINT INSPECTOR',
      sc_title: 'Interactive Showcase & Prompt Blueprints',
      sc_sub: 'Cycle curated outputs, inspect exact prompts, negative tokens, and sampler configs, then copy the complete stack.',
      sc_by: 'Recipe by ',
      sc_copy: 'Copy Full Prompt Setup',
      sc_zoom: 'Inspect Full Image',
      inv_title: 'Feature Your Next Creation in the Gallery',
      inv_copy: 'Submit native generations with verified prompts and seeds to enter our public recipe index for fellow illustrators.',
      inv_cta: 'Submit Recipe',
      st1_kicker: 'PROMPT ENHANCERS & STYLIZE',
      st1_title: 'Live Tag Boosters & Style Modifiers',
      st1_desc: 'No sluggish pre-recorded GIFs. Click enhancement chips on the left to watch live prompt stacks, contrast, and mood glow respond immediately.',
      st1_li1: 'Auto-balances Danbooru tags with natural language context',
      st1_li2: 'Layer crisp ink linework and cyan cinema grading on demand',
      st1_li3: 'Locks core silhouette fidelity without prompt bloat',
      st_score: 'Visual Tension',
      st_mode: 'Model Route',
      boost_mood: 'Rimlight Mood',
      boost_ink: 'Crisp Ink Line',
      boost_cine: 'Cyan Cinema LUT',
      boost_film: 'Soft Star Bloom',
      st2_kicker: 'ASPECT RATIO & PRESETS',
      st2_title: 'Dynamic Frame Ratio & Saved Presets',
      st2_desc: 'Drag width/height sliders or jump between saved framing cards to lock steps, ratios, and seeds into reusable team templates.',
      st2_li1: 'Native scaling from 3:4 character sheets to 16:10 storyboards',
      st2_li2: 'Share preset cards across chapter artists for unified lighting',
      st2_li3: '64px-aligned latent grids for print-ready crispness',
      pr_1: 'Portrait',
      pr_2: 'Widescreen',
      pr_3: 'Square Cover',
      ser_1: 'Lightweight tag base for rapid ideation and flat cel shading',
      ser_2: 'Stronger anatomy and character lock balancing speed and detail',
      ser_3: 'Flagship vPred lighting engine with natural-language mastery',
      pil_creative: 'Encourages expressive brushwork and atmospheric freedom for fantasy storytelling.',
      pil_refined: 'High prompt adherence and intricate prop precision across fabrics and architecture.',
      pil_expressive: 'Bold comic rimlighting and emotional contrast built for dramatic key frames.',
      pil_plus: 'Additional fine-tuning stages adding depth across hair strands, cloth, and eyes.',
      cmp_note: 'Same prompt, same seed — click any pillar card above to highlight its match below',
      gal_title: 'Constellation Artwork Wall',
      gal_sub: 'Eight curated local outputs across varied ratios. Click any plate to inspect full resolution and recipe notes.',
      man_quote: 'Every model is a star.<br />Real progress is not raw compute — it is bringing every stroke closer to the light inside the artist’s mind.',
      tl_title: 'Journey Through the Stars',
      tl_1: 'Established native anime tag parsing and clean high-res composition stability.',
      tl_2: 'Added bilingual tag training and dynamic poses for multi-character scenes.',
      tl_3: 'Split Creative, Refined, and Expressive branches with transparent comparison.',
      tl_4: 'Transitioned to v-prediction dynamic range for luminous backlight and shadow clarity.',
      tl_5: 'Opened custom LoRA training and live parameter sandbox for creators.',
      cl_title: 'Begin Your Next Constellation',
      cl_sub: 'Zero setup required to access the full model family and online LoRA pipelines. Flexible credit packs that never expire.',
      pl_1: '40 daily base generations plus full read & copy access to public blueprints.',
      pl_2: 'Priority XL v3.6 vPred queue, 2048px outputs, and 3 custom style LoRA slots.',
      pl_3: 'Dedicated inference endpoint, shared team presets, and commercial licensing.',
      pl_btn1: 'Start Free Workspace',
      pl_btn2: 'Go Creator Pro',
      pl_btn3: 'Book Team API',
      ft_desc: 'An open-aesthetic anime illustration engine, branch comparator, and prompt blueprint hub.',
      ft_c1: 'Platform',
      ft_c2: 'Models',
      ft_c3: 'Policies',
      ft_note: 'Divergent UI study · All visual assets archived locally'
    }
  };

  let currentLang = 'zh';
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) {
        if (key === 'man_quote') el.innerHTML = I18N[lang][key];
        else el.textContent = I18N[lang][key];
      }
    });
    const label = lang === 'zh' ? 'EN / 中文' : '中文 / EN';
    const b1 = document.getElementById('langToggle');
    const b2 = document.getElementById('langToggleMobile');
    if (b1) b1.textContent = label;
    if (b2) b2.textContent = label;
  }

  document.getElementById('langToggle')?.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));
  document.getElementById('langToggleMobile')?.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));

  /* Mobile Drawer */
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  menuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- S2: Showcase Blueprint Carousel ---------- */
  const BLUEPRINTS = [
    {
      model: 'CELESTIA v3.5',
      tier: 'EXPRESSIVE+',
      tierClass: '',
      author: '@kuroha_lab',
      img: '/src/assets/images/celestia_art_09.jpg',
      res: '1025 × 1400',
      prompt: '1girl, indigo twilight classroom, chin resting on wooden desk, oversized white cardigan, luminous violet hair highlights, translucent soft rimlight, detailed iris reflection, depth of field',
      negative: 'worst quality, low quality, lowres, bad anatomy, extra fingers, blurry, watermark, text, artist sign, jpeg artifacts',
      params: '1025*1400 | steps:28 | seed:2462957 | CFG:5.8 | sampler:euler_ancestral | scheduler:normal'
    },
    {
      model: 'CELESTIA v3.6',
      tier: 'REFINED',
      tierClass: 'refined',
      author: '@sora_roofline',
      img: '/src/assets/images/celestia_art_14.jpg',
      res: '1100 × 1100',
      prompt: '1boy sitting on traditional ceramic roof tiles, white wind turbines against towering cumulus sky, dark zip hoodie, crisp anime ink linework, bright daylight clarity, wide-angle low perspective',
      negative: 'worst quality, muddy colors, crooked roof geometry, extra limbs, blurry clouds, signature, border',
      params: '1152*1152 | steps:30 | seed:9104421 | CFG:6.0 | sampler:dpmpp_2m_sde | scheduler:karras'
    },
    {
      model: 'CELESTIA v3.5',
      tier: 'CREATIVE+',
      tierClass: 'creative',
      author: '@neon_dusk',
      img: '/src/assets/images/celestia_art_05.jpg',
      res: '1100 × 1328',
      prompt: '1boy drinking iced coffee inside midnight blue cafe, vivid crimson streetwear hoodie, stark cyan-red bounce lighting, glossy tabletop reflection, modern editorial anime illustration',
      negative: 'low detail, flat shading, distorted cup, bad hands, washed out contrast, text overlay, logo',
      params: '1088*1344 | steps:26 | seed:3381702 | CFG:5.5 | sampler:euler_ancestral | scheduler:karras'
    },
    {
      model: 'CELESTIA v3.6',
      tier: 'EXPRESSIVE+',
      tierClass: '',
      author: '@monochrome_rain',
      img: '/src/assets/images/celestia_art_16.jpg',
      res: '933 × 1400',
      prompt: 'silver-haired gothic maiden wearing black rose crown in monochrome pouring rain, fine ink wash gradients, piercing pale eyes, melancholic editorial portrait, delicate lace collar',
      negative: 'oversaturated colors, cartoon thick lines, bad face symmetry, blurry rain streaks, watermark, username',
      params: '960*1408 | steps:32 | seed:5501928 | CFG:6.2 | sampler:euler | scheduler:normal'
    },
    {
      model: 'CELESTIA v3.5',
      tier: 'CREATIVE',
      tierClass: 'creative',
      author: '@emerald_tide',
      img: '/src/assets/images/celestia_art_11.jpg',
      res: '1100 × 1100',
      prompt: 'blonde elf girl with emerald eyes resting chin above glowing turquoise shallow water, sunlight caustics across face, loose braid, translucent ripples, serene luminous anime painting',
      negative: 'worst quality, rough noise, extra ears, mutated fingers, overexposed highlights, cropped head',
      params: '1152*1152 | steps:28 | seed:7742039 | CFG:5.6 | sampler:dpmpp_2m | scheduler:karras'
    }
  ];

  let scIdx = 0;
  const scImg = document.getElementById('scImage');
  const scModel = document.getElementById('scModel');
  const scTier = document.getElementById('scTier');
  const scAuthor = document.getElementById('scAuthor');
  const scPrompt = document.getElementById('scPrompt');
  const scNegative = document.getElementById('scNegative');
  const scParams = document.getElementById('scParams');
  const scResLabel = document.getElementById('scResLabel');
  const scTagCount = document.getElementById('scTagCount');
  const scDots = document.getElementById('scDots');

  BLUEPRINTS.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slide-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Blueprint ${idx + 1}`);
    dot.addEventListener('click', () => renderBlueprint(idx));
    scDots?.appendChild(dot);
  });

  function renderBlueprint(idx) {
    scIdx = (idx + BLUEPRINTS.length) % BLUEPRINTS.length;
    const item = BLUEPRINTS[scIdx];
    scImg?.classList.add('fading');
    setTimeout(() => {
      if (scImg) scImg.src = item.img;
      scImg?.classList.remove('fading');
    }, 150);
    if (scModel) scModel.textContent = item.model;
    if (scTier) {
      scTier.textContent = item.tier;
      scTier.className = 'tier-badge ' + item.tierClass;
    }
    if (scAuthor) scAuthor.textContent = item.author;
    if (scPrompt) scPrompt.textContent = item.prompt;
    if (scNegative) scNegative.textContent = item.negative;
    if (scParams) scParams.textContent = item.params;
    if (scResLabel) scResLabel.textContent = item.res;
    if (scTagCount) scTagCount.textContent = `${item.prompt.split(',').length} clauses`;
    scDots?.querySelectorAll('.slide-dot').forEach((d, i) => d.classList.toggle('active', i === scIdx));
  }

  renderBlueprint(0);
  document.getElementById('scPrev')?.addEventListener('click', () => renderBlueprint(scIdx - 1));
  document.getElementById('scNext')?.addEventListener('click', () => renderBlueprint(scIdx + 1));

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* fallback silent */
    }
    showToast(successMsg);
  }

  document.getElementById('copyRecipeBtn')?.addEventListener('click', () => {
    const item = BLUEPRINTS[scIdx];
    const full = `Prompt: ${item.prompt}\nNegative: ${item.negative}\nParams: ${item.params}`;
    copyText(full, currentLang === 'zh' ? '已复制完整配方与参数' : 'Full prompt recipe copied');
  });

  /* ---------- S4A: Live Prompt Enhancer & Filter Simulator ---------- */
  const BASE_PROMPT = '1girl, crimson eyes, short bob hair, standing inside misty forest clearing, soft dappled leaves';
  const BOOST_MAP = {
    mood: { tag: 'volumetric backlight, atmospheric mist depth', filter: 'contrast(1.08) brightness(1.04)', score: 10 },
    ink: { tag: 'crisp ink linework, razor sharp silhouette', filter: 'contrast(1.16) saturate(0.92)', score: 12 },
    cine: { tag: 'teal cyan color grading, shadow separation', filter: 'hue-rotate(-8deg) saturate(1.18)', score: 11 },
    film: { tag: 'delicate lens bloom, luminous edge glow', filter: 'brightness(1.08) contrast(0.98) saturate(1.08)', score: 9 }
  };

  const activeBoosts = new Set(['mood']);
  const enhInput = document.getElementById('enhancerInput');
  const enhPreview = document.getElementById('enhancerPreview');
  const enhLabel = document.getElementById('enhancerFilterLabel');
  const enhScore = document.getElementById('enhancerScore');
  const enhFill = document.getElementById('enhancerFill');

  function updateEnhancer() {
    const tags = [BASE_PROMPT];
    let score = 74;
    let contrast = 1;
    let bright = 1;
    let sat = 1;
    let hue = 0;

    activeBoosts.forEach((k) => {
      tags.push(BOOST_MAP[k].tag);
      score += BOOST_MAP[k].score;
      if (k === 'mood') { contrast += 0.08; bright += 0.04; }
      if (k === 'ink') { contrast += 0.16; sat -= 0.14; }
      if (k === 'cine') { hue -= 10; sat += 0.2; }
      if (k === 'film') { bright += 0.08; sat += 0.08; }
    });

    if (enhInput) enhInput.value = tags.join(', ');
    if (enhPreview) enhPreview.style.filter = `contrast(${contrast.toFixed(2)}) brightness(${bright.toFixed(2)}) saturate(${sat.toFixed(2)}) hue-rotate(${hue}deg)`;
    if (enhLabel) enhLabel.textContent = activeBoosts.size ? `BASE + ${Array.from(activeBoosts).join(' · ').toUpperCase()}` : 'RAW BASE';
    const clamped = Math.min(99, score);
    if (enhScore) enhScore.textContent = String(clamped);
    if (enhFill) enhFill.style.width = `${clamped}%`;
  }

  document.querySelectorAll('#boosterChips .booster-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const k = chip.getAttribute('data-boost');
      if (activeBoosts.has(k)) {
        activeBoosts.delete(k);
        chip.classList.remove('active');
      } else {
        activeBoosts.add(k);
        chip.classList.add('active');
      }
      updateEnhancer();
    });
  });
  updateEnhancer();

  /* ---------- S4B: Aspect Ratio Slider & Preset Manager ---------- */
  const arW = document.getElementById('arWSlider');
  const arH = document.getElementById('arHSlider');
  const arWVal = document.getElementById('arWVal');
  const arHVal = document.getElementById('arHVal');
  const arReadout = document.getElementById('arReadout');
  const arFrame = document.getElementById('arFrame');
  const arImage = document.getElementById('arImage');

  function updateAR() {
    const w = Number(arW?.value || 1024);
    const h = Number(arH?.value || 1344);
    if (arWVal) arWVal.textContent = `${w}px`;
    if (arHVal) arHVal.textContent = `${h}px`;
    if (arReadout) arReadout.textContent = `${w} × ${h}`;
    const maxW = 280;
    const maxH = 210;
    const ratio = w / h;
    let fw = maxW;
    let fh = fw / ratio;
    if (fh > maxH) {
      fh = maxH;
      fw = fh * ratio;
    }
    if (arFrame) {
      arFrame.style.width = `${Math.round(fw)}px`;
      arFrame.style.height = `${Math.round(fh)}px`;
    }
  }

  arW?.addEventListener('input', updateAR);
  arH?.addEventListener('input', updateAR);

  document.querySelectorAll('#presetCards .preset-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#presetCards .preset-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      if (arW) arW.value = card.getAttribute('data-w');
      if (arH) arH.value = card.getAttribute('data-h');
      if (arImage) arImage.src = card.getAttribute('data-img');
      updateAR();
    });
  });
  updateAR();

  /* ---------- S5: Interactive Pillars Filter ---------- */
  const pillarBtns = document.querySelectorAll('#pillarTabs .pillar-card');
  const quadItems = document.querySelectorAll('#quadStrip .quad-item');

  pillarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-pillar');
      pillarBtns.forEach((b) => b.classList.toggle('active', b === btn));
      quadItems.forEach((q) => {
        const v = q.getAttribute('data-variant') || '';
        const match = target === 'refined' ? true : v.includes(target);
        q.classList.toggle('highlighted', match);
        q.classList.toggle('dimmed', !match);
      });
    });
  });

  /* ---------- Lightbox Modal ---------- */
  const lb = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbTitle = document.getElementById('lbTitle');
  const lbPrompt = document.getElementById('lbPrompt');

  function openLightbox(src, title, prompt) {
    if (lbImage) lbImage.src = src;
    if (lbTitle) lbTitle.textContent = title;
    if (lbPrompt) lbPrompt.textContent = prompt;
    lb?.classList.add('open');
  }

  document.querySelectorAll('[data-lightbox-img]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(
        el.getAttribute('data-lightbox-img'),
        el.getAttribute('data-lightbox-title') || 'CELESTIA XL',
        el.getAttribute('data-lightbox-prompt') || ''
      );
    });
  });

  document.getElementById('openRecipeModal')?.addEventListener('click', () => {
    const item = BLUEPRINTS[scIdx];
    openLightbox(item.img, `${item.model} · ${item.tier}`, `${item.prompt}\n\n${item.params}`);
  });

  document.getElementById('lbClose')?.addEventListener('click', () => lb?.classList.remove('open'));
  lb?.addEventListener('click', (e) => {
    if (e.target === lb) lb.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lb?.classList.remove('open');
  });

  document.getElementById('lbCopyBtn')?.addEventListener('click', () => {
    copyText(lbPrompt?.textContent || '', currentLang === 'zh' ? '配方已复制到剪贴板' : 'Recipe copied to clipboard');
  });

  /* Non-blocking interactive feedback CTAs */
  document.getElementById('submitToastBtn')?.addEventListener('click', () => {
    showToast(currentLang === 'zh' ? '演示站点：配方投稿通道已就绪（需登录创作者账号）' : 'Demo mode: Submission queue ready for signed-in creators');
  });

  document.querySelectorAll('[data-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.getAttribute('data-plan');
      showToast(currentLang === 'zh' ? `已选中 ${p} 算力方案` : `Selected ${p} plan`);
    });
  });

  /* Scroll Reveal Observer */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
