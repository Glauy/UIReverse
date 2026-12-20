(() => {
  'use strict';

  const FILMS = {
    'rain-alley': {
      title: '《红霓虹巷》· 2026 开幕夜特别首映',
      meta: '35MM KODAK 500T · 118 MIN · 12.19 19:30 · 油罐 5 号厅',
      img: '/src/assets/images/yingjie_crimson_still_1797549810224.jpg',
      desc: '冬夜上海老城区拆迁前夕的一场偶遇与失踪寻访。导演携 35mm 原片拷贝现场映后对谈，仅限 12 月 19 日开幕夜与 12 月 23 日加映两场。',
      seat: '单场余票 19 席 · ¥120 / 席',
      price: 120,
      label: '《红霓虹巷》35mm 开幕场单场票',
    },
    'cobalt-stairs': {
      title: '《白岸阶梯》· 亚洲新锐建筑影像竞赛',
      meta: '4K DCP · 94 MIN · 12.21 15:00 · M50 暗房剧场',
      img: '/src/assets/images/yingjie_cobalt_still_1797549827854.jpg',
      desc: '沿着东南沿海五座废弃混凝土观海梯展开的空间长镜头叙事。全片无配乐，仅以风声、潮汐与足音构建建筑时间感。',
      seat: '单场余票 42 席 · ¥95 / 席',
      price: 95,
      label: '《白岸阶梯》竞赛单元单场票',
    },
    'tank-dome': {
      title: '《声场沉降》· 西岸油罐穹顶 8.1 通道现场',
      meta: 'SPATIAL AV LIVE · 75 MIN · 12.25 21:00 · 油罐 5 号厅',
      img: '/src/assets/images/yingjie_tank_hall_1797549809519.jpg',
      desc: '针对直径 28 米纯钢混凝土穹顶定制的 8.1 全向声压与激光投影演出，三组声音艺术家同步现场调制实时影像波形。',
      seat: '跨夜站席余票 28 席 · ¥160 / 席',
      price: 160,
      label: '《声场沉降》油罐穹顶现场票',
    },
    'booth-chronicle': {
      title: '《片孔纪事》· 经典胶片修复与放映师对话',
      meta: '35MM ARCHIVE · 106 MIN · 12.22 19:00 · 外滩胶片馆',
      img: '/src/assets/images/yingjie_projection_reel_1797549807760.jpg',
      desc: '追踪华东最后一批双机换片胶片放映师的日常记录，放映结束后开放机房 15 分钟近距离观摩 35mm 装片工艺。',
      seat: '单场余票 31 席 · ¥110 / 席',
      price: 110,
      label: '《片孔纪事》档案单场票',
    },
    'catwalk-beam': {
      title: '《银盐切光》· 闭幕无声电影与合成器配乐',
      meta: 'LIVE SCORE + 16MM · 88 MIN · 12.27 20:00 · 民生码头厅',
      img: '/src/assets/images/yingjie_monochrome_auditorium_1797549810198.jpg',
      desc: '以 16 毫米黑白正片双机投映工业码头档案，现场由模拟模块合成器乐队完成全程即兴配乐，为本届映界画上句点。',
      seat: '闭幕单场余票 24 席 · ¥140 / 席',
      price: 140,
      label: '《银盐切光》闭幕配乐场票',
    },
  };

  const VENUES = {
    tank5: '油罐 5 号厅 · 240 席 / 8.1 穹顶声场 + 双机 4K 激光 · 12.19 余票 19 席',
    m50: 'M50 暗房当代剧场 · 120 席 / 阶梯银幕 + 近场监听 · 12.21 余票 42 席',
    bund: '外滩胶片资料馆 · 86 席 / 35mm 双机无缝换片机房 · 12.22 余票 31 席',
    minsheng: '民生码头声场厅 · 180 席 / 16mm 放映 + 现场电声扩声 · 12.27 余票 24 席',
    westbund: '龙美术馆阶梯影室 · 140 席 / 建筑影像专题对谈主场 · 12.24 余票 36 席',
    rockbund: '洛克外滩 16mm 放映室 · 64 席 / 私人档案文献闭门展映 · 12.23 余票 14 席',
    psa: '当代艺术馆报告厅 · 280 席 / 跨学科声学与空间对话 · 12.26 余票 52 席',
  };

  const I18N = {
    zh: {
      nav_home: '首页',
      nav_program: '片单',
      nav_passes: '通票',
      nav_venues: '映厅',
      header_cta: '选票购票',
      hero_play: '播放先导片',
      hero_city: '上海西岸 · M50',
      hero_clock_label: '北京时间',
      hero_dates: '第 07 届冬季展映 2026.12.19 — 12.27',
      hero_brief: '35mm 胶片首映 + 穹顶声画现场\n上海西岸官方选片与票务',
      hero_link: '浏览 18 部官方片单 & 选座 →',
      hero_fluid_hint: '在黑色暗幕上划动指针，透视 35mm 胶片潜影',
      ms_1: '我们是一座',
      ms_2: '在冬夜向城市敞开的',
      ms_3: '独立电影与',
      ms_4: '空间声场院线，',
      ms_5: '把 35 毫米原版胶片、',
      ms_6: '穹顶全向声波、',
      ms_7: '导演长谈与五座沿江映厅',
      ms_8: '交还给专注凝视银幕的',
      ms_9: '每一位入席观众。',
      cloud_title: '胶片入匣，声场破界。',
      cloud_hint: '按住任意区域自由拖拽全景拼贴 · 轻点剧照直达场次选座',
      cloud_reset: '复原拼贴位置',
      prog_eyebrow: 'OFFICIAL SELECTION',
      prog_prefix: '入围',
      prog_summary: '覆盖华语长片世界首映、35mm 经典拷贝修复、西岸油罐穹顶声画委托及冬夜实验短片集。',
      f_all: '全部 18 部',
      f_35mm: '35mm 胶片',
      f_dome: '穹顶声画',
      f_coastal: '海岸竞赛',
      p1_title: '单日观影通票',
      p1_desc: '适合周末单日深度观影：自由预约 12.19 至 12.27 任选一天的常规展映场次。',
      p2_title: '三日全展通行证',
      p2_desc: '面向资深影迷与声音艺术爱好者，打通长片首映与西岸油罐穹顶夜场演出的主力通行证。',
      p3_title: '开幕夜 35mm 专享',
      p3_desc: '包含 12 月 19 日开幕式与全球首映礼黄金视线中区座席，映后设 45 分钟主创长谈。',
      p4_title: '双人同行 & 学生票',
      p4_desc: '鼓励结伴看片与高校电影社团组队入场，双人同笔订单自动锁定相邻连座并享九折立减。',
      venues_lead: '五座沿江艺术剧场与胶片放映厅同步联网排片，实时更新余票与声场参数。',
      close_1: '立即',
      close_2: '入席',
      footer_desc: '第 07 届上海西岸独立电影与空间视听双年展官方售票平台 · 2026 年 12 月 19 日 — 27 日',
    },
    en: {
      nav_home: 'Home',
      nav_program: 'Program',
      nav_passes: 'Passes',
      nav_venues: 'Venues',
      header_cta: 'Tickets',
      hero_play: 'Play reel',
      hero_city: 'Shanghai West Bund',
      hero_clock_label: 'Shanghai',
      hero_dates: 'Dec 19 — 27, 2026 · Edition 07',
      hero_brief: '35mm Premieres + Dome Audio Live\nOfficial Festival Box Office',
      hero_link: 'Explore 18 Official Selections & Book →',
      hero_fluid_hint: 'Glide cursor across the dark stage to reveal 35mm film stills',
      ms_1: 'We run an independent ',
      ms_2: 'cinema and spatial sound ',
      ms_3: 'program returning ',
      ms_4: '35mm archival prints, ',
      ms_5: 'dome audio live acts, ',
      ms_6: 'director conversations, ',
      ms_7: 'and five waterfront halls ',
      ms_8: 'back to attentive eyes ',
      ms_9: 'in uncompromised dark.',
      cloud_title: 'Film in. Sound unbound.',
      cloud_hint: 'Drag anywhere to pan the infinite collage · Tap any frame to book',
      cloud_reset: 'Reset collage positions',
      prog_eyebrow: 'OFFICIAL SELECTION',
      prog_prefix: 'Curated',
      prog_summary: 'Feature premieres, 35mm restorations, oil-tank dome sound commissions, and winter midnight shorts.',
      f_all: 'All 18 Films',
      f_35mm: '35mm Print',
      f_dome: 'Dome AV',
      f_coastal: 'Coastal',
      p1_title: 'Single-Day Pass',
      p1_desc: 'Book any three regular screenings on a chosen festival date between Dec 19 and Dec 27.',
      p2_title: '3-Day All-Access',
      p2_desc: 'Full program pass covering feature premieres, priority seating, and one West Bund Tank 8.1 night.',
      p3_title: 'Opening 35mm VIP',
      p3_desc: 'Center-row seating for Dec 19 opening gala in 35mm plus 45-min filmmaker Q&A.',
      p4_title: 'Duo & Student Pass',
      p4_desc: 'Paired contiguous seats for two attendees or verified student societies with instant receipts.',
      venues_lead: 'Waterfront theaters and 35mm booths synced live across Shanghai West Bund and M50.',
      close_1: 'Book',
      close_2: 'Now',
      footer_desc: 'Official Box Office · 7th Shanghai West Bund Film & Spatial Sound Biennale (Dec 19–27, 2026)',
    },
  };

  let currentLang = 'zh';
  let activeFilmKey = 'rain-alley';
  const bag = [{ id: 'three-day-pass', label: '三日全展通行证', price: 460, qty: 1 }];
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  // Live Shanghai Clock
  const clockEl = document.getElementById('cstClock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const cst = new Date(utc + 8 * 3600000);
    clockEl.textContent = `${String(cst.getHours()).padStart(2, '0')}:${String(cst.getMinutes()).padStart(2, '0')} CST`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Bilingual Toggle
  document.getElementById('langToggle')?.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'hero_brief') {
        el.innerHTML = dict[key].replace('\n', '<br />');
      } else {
        el.textContent = dict[key];
      }
    });
  });

  // Scroll Choreography Engine (Header Scrim + Parallax Elements + Chrome Crest + Word-Scrub Manifesto + Cumulative Sticky Stack)
  const siteHeader = document.getElementById('top');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const crestEl = document.getElementById('chromeCrest');
  const manifestoStage = document.getElementById('manifesto');
  const scrubSegs = Array.from(document.querySelectorAll('.scrub-seg'));
  const passRows = Array.from(document.querySelectorAll('.pass-sticky-row'));

  function updateScrollChoreography() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 900;
    const isDesktop = window.innerWidth > 900;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (reducedMotion) return;

    // 1. Multi-layer Parallax Transforms
    parallaxEls.forEach((el) => {
      if (!isDesktop && el.classList.contains('still-slot')) {
        el.style.transform = '';
        return;
      }
      const speed = parseFloat(el.getAttribute('data-parallax') || '0');
      const rect = el.getBoundingClientRect();
      const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
      const dy = Math.round(centerOffset * speed * 10) / 10;
      el.style.transform = `translate3d(0, ${dy}px, 0)`;
    });

    // 2. Sculpted Chrome Crest Subtle Depth Tilt
    if (crestEl) {
      const rect = crestEl.getBoundingClientRect();
      const p = Math.min(1.2, Math.max(-0.5, (vh - rect.top) / (vh + rect.height)));
      const rotY = (p - 0.5) * 18;
      const rotZ = (p - 0.5) * 10;
      const ty = (p - 0.5) * -32;
      crestEl.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rotZ.toFixed(1)}deg) scale(${(0.96 + p * 0.08).toFixed(3)})`;
      crestEl.dataset.tilt = rotY.toFixed(1);
    }

    // 3. Word-by-Word Scroll Scrubbed Manifesto Illumination
    if (manifestoStage && scrubSegs.length > 0) {
      const rect = manifestoStage.getBoundingClientRect();
      const start = vh * 0.88;
      const end = vh * 0.16;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      scrubSegs.forEach((seg, idx) => {
        const threshold = idx / scrubSegs.length;
        const local = Math.min(1, Math.max(0, (progress - threshold * 0.72) / 0.28));
        const alpha = 0.24 + local * 0.76;
        seg.style.color = `rgba(244, 244, 241, ${alpha.toFixed(3)})`;
      });
    }

    // 4. Cumulative Sticky Pass Deck Recede Depth (Covered cards subtly dim & compress behind incoming sibling)
    if (isDesktop && passRows.length > 1) {
      const rects = passRows.map((row) => row.getBoundingClientRect());
      passRows.forEach((row, idx) => {
        const nextRect = rects[idx + 1];
        if (!nextRect) {
          row.style.opacity = '1';
          row.style.transform = 'scale(1)';
          return;
        }
        const overlapGap = nextRect.top - rects[idx].top;
        const cardH = Math.max(240, rects[idx].height);
        // When next card glides up toward sticky top line (overlapGap goes from cardH down to 0)
        const coverRatio = Math.min(1, Math.max(0, 1 - overlapGap / cardH));
        const opacity = 1 - coverRatio * 0.86;
        const scale = 1 - coverRatio * 0.025;
        row.style.opacity = opacity.toFixed(3);
        row.style.transform = `scale(${scale.toFixed(4)})`;
      });
    } else {
      passRows.forEach((row) => {
        row.style.opacity = '1';
        row.style.transform = '';
      });
    }
  }

  let rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(() => {
      updateScrollChoreography();
      rafPending = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateScrollChoreography, { passive: true });
  updateScrollChoreography();

  // S1 Hero Real GPU Navier-Stokes Fluid Advection + 3D Simplex Noise Threshold Mask
  (function initHeroFluidReveal() {
    const heroStage = document.getElementById('heroStage');
    const canvas = document.getElementById('heroFluidCanvas');
    const whisper = document.getElementById('heroFluidWhisper');
    if (!heroStage || !canvas || reducedMotion) return;

    // Build dual-plate festival reveal atlas (cobalt left/upper-left + crimson right) onto offscreen canvas
    const atlasCanvas = document.createElement('canvas');
    atlasCanvas.width = 1920;
    atlasCanvas.height = 1080;
    const atlasCtx = atlasCanvas.getContext('2d');
    let atlasReadyCount = 0;

    function drawCoverSlice(ctx, img, dx, dy, dw, dh, alignY = 0.42) {
      if (!img.complete || img.naturalWidth === 0) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const sr = dw / dh;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (ir > sr) {
        sw = img.naturalHeight * sr;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / sr;
        sy = (img.naturalHeight - sh) * alignY;
      }
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }

    function refreshAtlas(onUpdate) {
      if (!atlasCtx) return;
      const W = atlasCanvas.width;
      const H = atlasCanvas.height;
      atlasCtx.fillStyle = '#0a0a0a';
      atlasCtx.fillRect(0, 0, W, H);

      if (leftImg.complete && leftImg.naturalWidth > 0) {
        drawCoverSlice(atlasCtx, leftImg, 0, 0, Math.round(W * 0.52), H, 0.35);
      }
      if (rightImg.complete && rightImg.naturalWidth > 0) {
        drawCoverSlice(atlasCtx, rightImg, Math.round(W * 0.44), 0, Math.round(W * 0.56), H, 0.32);
      }
      // Subtle center obsidian seam dissolve so left/right editorial plates feel curated in studio darkroom
      const seamGrad = atlasCtx.createLinearGradient(W * 0.38, 0, W * 0.56, 0);
      seamGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');
      seamGrad.addColorStop(0.45, 'rgba(10, 10, 10, 0.92)');
      seamGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');
      atlasCtx.fillStyle = seamGrad;
      atlasCtx.fillRect(W * 0.36, 0, W * 0.24, H);

      onUpdate?.();
    }

    const leftImg = new Image();
    const rightImg = new Image();
    let uploadTexture = () => {};

    leftImg.onload = () => {
      atlasReadyCount++;
      refreshAtlas(uploadTexture);
    };
    rightImg.onload = () => {
      atlasReadyCount++;
      refreshAtlas(uploadTexture);
    };
    leftImg.src = '/src/assets/images/yingjie_cobalt_still_1797549827854.jpg';
    rightImg.src = '/src/assets/images/yingjie_crimson_still_1797549810224.jpg';

    // Try WebGL2 first for genuine Navier-Stokes GPU Fluid + Simplex Noise threshold shader
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    const hasFloatExt = gl && Boolean(gl.getExtension('EXT_color_buffer_float'));
    const hasHalfFloatLinear = gl && Boolean(gl.getExtension('OES_texture_half_float_linear') || gl.getExtension('OES_texture_float_linear'));

    function initWebGL2Fluid(gl) {
      const quadVerts = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, quadVerts, gl.STATIC_DRAW);

      const VERT = `#version 300 es
        in vec2 a_pos;
        out vec2 vUv;
        void main() {
          vUv = a_pos * 0.5 + 0.5;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }`;

      function compileProgram(fragSrc) {
        const vs = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(vs, VERT);
        gl.compileShader(vs);
        const fs = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(fs, fragSrc);
        gl.compileShader(fs);
        if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
          return null;
        }
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
        return prog;
      }

      const VEL_SPLAT_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_target;
        uniform vec2 u_point;
        uniform vec2 u_splatVel;
        uniform float u_radius;
        uniform float u_aspect;
        void main() {
          vec2 p = vUv - u_point;
          p.x *= max(u_aspect, 1.0);
          p.y *= max(1.0 / u_aspect, 1.0);
          float splat = exp(-dot(p, p) / (u_radius * u_radius));
          vec4 base = texture(u_target, vUv);
          base.xy += splat * u_splatVel;
          fragColor = base;
        }`;

      const DENSITY_SPLAT_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_target;
        uniform vec2 u_point;
        uniform float u_radius;
        uniform float u_aspect;
        uniform float u_amount;
        void main() {
          vec2 p = vUv - u_point;
          p.x *= max(u_aspect, 1.0);
          p.y *= max(1.0 / u_aspect, 1.0);
          float splat = exp(-dot(p, p) / (u_radius * u_radius));
          float base = texture(u_target, vUv).r;
          fragColor = vec4(min(1.8, base + splat * u_amount), 0.0, 0.0, 1.0);
        }`;

      const ADVECT_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_velocity;
        uniform sampler2D u_source;
        uniform vec2 u_texelSize;
        uniform float u_dt;
        uniform float u_dissipation;
        void main() {
          vec2 vel = texture(u_velocity, vUv).xy;
          vec2 pos = vUv - vel * u_texelSize * u_dt;
          fragColor = texture(u_source, pos) * u_dissipation;
        }`;

      const CURL_VORTICITY_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_velocity;
        uniform vec2 u_texelSize;
        uniform float u_curl;
        void main() {
          float vL = texture(u_velocity, vUv - vec2(u_texelSize.x, 0.0)).y;
          float vR = texture(u_velocity, vUv + vec2(u_texelSize.x, 0.0)).y;
          float vT = texture(u_velocity, vUv + vec2(0.0, u_texelSize.y)).x;
          float vB = texture(u_velocity, vUv - vec2(0.0, u_texelSize.y)).x;
          vec2 vel = texture(u_velocity, vUv).xy;
          float strength = u_curl * 0.00018;
          vel.x += strength * (vT - vB);
          vel.y += strength * (vL - vR);
          fragColor = vec4(vel, 0.0, 1.0);
        }`;

      const DIVERGENCE_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_velocity;
        uniform vec2 u_texelSize;
        void main() {
          float L = texture(u_velocity, vUv - vec2(u_texelSize.x, 0.0)).x;
          float R = texture(u_velocity, vUv + vec2(u_texelSize.x, 0.0)).x;
          float T = texture(u_velocity, vUv + vec2(0.0, u_texelSize.y)).y;
          float B = texture(u_velocity, vUv - vec2(0.0, u_texelSize.y)).y;
          float div = 0.5 * ((R - L) + (T - B));
          fragColor = vec4(div, 0.0, 0.0, 1.0);
        }`;

      const PRESSURE_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_pressure;
        uniform sampler2D u_divergence;
        uniform vec2 u_texelSize;
        void main() {
          float L = texture(u_pressure, vUv - vec2(u_texelSize.x, 0.0)).r;
          float R = texture(u_pressure, vUv + vec2(u_texelSize.x, 0.0)).r;
          float T = texture(u_pressure, vUv + vec2(0.0, u_texelSize.y)).r;
          float B = texture(u_pressure, vUv - vec2(0.0, u_texelSize.y)).r;
          float C = texture(u_divergence, vUv).r;
          float p = (L + R + T + B - C) * 0.25;
          fragColor = vec4(p, 0.0, 0.0, 1.0);
        }`;

      const GRAD_SUB_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_velocity;
        uniform sampler2D u_pressure;
        uniform vec2 u_texelSize;
        void main() {
          float L = texture(u_pressure, vUv - vec2(u_texelSize.x, 0.0)).r;
          float R = texture(u_pressure, vUv + vec2(u_texelSize.x, 0.0)).r;
          float T = texture(u_pressure, vUv + vec2(0.0, u_texelSize.y)).r;
          float B = texture(u_pressure, vUv - vec2(0.0, u_texelSize.y)).r;
          vec2 vel = texture(u_velocity, vUv).xy;
          vel.x -= 0.5 * (R - L);
          vel.y -= 0.5 * (T - B);
          fragColor = vec4(vel, 0.0, 1.0);
        }`;

      const COMPOSITE_FRAG = `#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D u_densityTex;
        uniform sampler2D u_frontImage;
        uniform float u_time;
        uniform float u_progress;
        uniform float u_circleBoost;
        uniform float u_noiseFreq;
        uniform float u_noiseStrength;
        uniform float u_noiseSize;
        uniform float u_timeSpeed;
        uniform float u_frontAspect;
        uniform float u_containerAspect;

        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

        float snoise(vec3 v) {
          const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          vec3 i  = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          i = mod289(i);
          vec4 p = permute(permute(permute(
                    i.z + vec4(0.0, i1.z, i2.z, 1.0))
                  + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                  + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          float n_ = 0.142857142857;
          vec3 ns = n_ * D.wyz - D.xzx;
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          vec4 x = x_ * ns.x + ns.yyyy;
          vec4 y = y_ * ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          vec4 s0 = floor(b0) * 2.0 + 1.0;
          vec4 s1 = floor(b1) * 2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
          p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
          vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
        }

        void main() {
          vec2 uv = vUv;
          float density = texture(u_densityTex, uv).r * u_circleBoost * u_progress;

          float offx = uv.x + (u_time * u_timeSpeed * 0.1) + sin(uv.y + u_time * u_timeSpeed * 0.1);
          float offy = uv.y - cos(u_time * u_timeSpeed * 0.001) * 0.01;
          float effectiveFreq = u_noiseFreq / u_noiseSize;
          float n1 = snoise(vec3(offx * effectiveFreq, offy * effectiveFreq, u_time * u_timeSpeed)) - 1.0;
          float n2 = snoise(vec3(offx * effectiveFreq * 0.5, offy * effectiveFreq * 0.5, u_time * u_timeSpeed * 0.7)) - 1.0;
          float n = (n1 + n2 * 0.5) * 0.7;

          float finalMask = smoothstep(0.35, 0.55, (n * u_noiseStrength) + pow(density, 1.5));

          vec2 rUv = uv;
          if (u_frontAspect > 0.0 && u_containerAspect > 0.0) {
            if (u_frontAspect > u_containerAspect) {
              float scale = u_frontAspect / u_containerAspect;
              rUv.x = (uv.x - 0.5) / scale + 0.5;
            } else {
              float scale = u_containerAspect / u_frontAspect;
              rUv.y = (uv.y - 0.5) / scale + 0.5;
            }
          }

          vec4 frontColor = texture(u_frontImage, rUv);
          float outAlpha = frontColor.a * finalMask;
          if (outAlpha < 0.01) outAlpha = 0.0;
          fragColor = vec4(frontColor.rgb, outAlpha);
        }`;

      const progs = {
        velSplat: compileProgram(VEL_SPLAT_FRAG),
        denSplat: compileProgram(DENSITY_SPLAT_FRAG),
        advect: compileProgram(ADVECT_FRAG),
        curl: compileProgram(CURL_VORTICITY_FRAG),
        div: compileProgram(DIVERGENCE_FRAG),
        pressure: compileProgram(PRESSURE_FRAG),
        gradSub: compileProgram(GRAD_SUB_FRAG),
        composite: compileProgram(COMPOSITE_FRAG),
      };
      if (Object.values(progs).some((p) => !p)) return false;

      const filter = hasFloatExt && hasHalfFloatLinear ? gl.LINEAR : hasFloatExt ? gl.NEAREST : gl.LINEAR;
      const internalFmt = hasFloatExt ? gl.RGBA16F : gl.RGBA8;
      const texType = hasFloatExt ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;

      function makeFBO(w, h) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFmt, w, h, 0, gl.RGBA, texType, null);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return { tex, fbo, w, h, ok };
      }

      function makeDoubleFBO(w, h) {
        let a = makeFBO(w, h);
        let b = makeFBO(w, h);
        return {
          get read() { return a; },
          get write() { return b; },
          swap() { const tmp = a; a = b; b = tmp; },
          get ok() { return a.ok && b.ok; },
          dispose() {
            [a, b].forEach((t) => { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); });
          },
        };
      }

      const frontTex = gl.createTexture();
      uploadTexture = () => {
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.bindTexture(gl.TEXTURE_2D, frontTex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
      };
      refreshAtlas(uploadTexture);

      let width = 1;
      let height = 1;
      let simW = 128;
      let simH = 128;
      let velFBO = null;
      let denFBO = null;
      let divFBO = null;
      let presFBO = null;

      function rebuildBuffers() {
        const rect = heroStage.getBoundingClientRect();
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        width = Math.max(2, Math.round(rect.width * dpr));
        height = Math.max(2, Math.round(rect.height * dpr));
        canvas.width = width;
        canvas.height = height;
        simW = Math.max(64, Math.floor(rect.width * 0.5));
        simH = Math.max(64, Math.floor(rect.height * 0.5));

        velFBO?.dispose();
        denFBO?.dispose();
        presFBO?.dispose();
        if (divFBO) { gl.deleteTexture(divFBO.tex); gl.deleteFramebuffer(divFBO.fbo); }

        velFBO = makeDoubleFBO(simW, simH);
        denFBO = makeDoubleFBO(simW, simH);
        divFBO = makeFBO(simW, simH);
        presFBO = makeDoubleFBO(simW, simH);
      }

      rebuildBuffers();
      if (!velFBO.ok || !denFBO.ok || !divFBO.ok || !presFBO.ok) return false;
      window.addEventListener('resize', rebuildBuffers, { passive: true });

      function bindQuad(prog) {
        gl.useProgram(prog);
        const loc = gl.getAttribLocation(prog, 'a_pos');
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      }

      function blit(targetFBO) {
        if (targetFBO) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, targetFBO.fbo);
          gl.viewport(0, 0, targetFBO.w, targetFBO.h);
        } else {
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, width, height);
        }
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      let isHovering = false;
      let shrinkExpireAt = 0;
      let animId = null;
      let lastTime = performance.now();
      let uTime = 0;
      let progress = 0;
      let targetProgress = 0;
      const mouse = { x: 0.5, y: 0.5 };
      const lastMouse = { x: 0.5, y: 0.5 };

      function step() {
        const now = performance.now();
        const active = isHovering || now < shrinkExpireAt || progress > 0.008;
        if (!active) {
          animId = null;
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, width, height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          return;
        }

        const dtSec = Math.min(0.05, (now - lastTime) * 0.001);
        lastTime = now;
        uTime += dtSec;
        progress += (targetProgress - progress) * 0.08;

        const aspect = width / Math.max(1, height);
        const texelX = 1 / simW;
        const texelY = 1 / simH;

        let dx = mouse.x - lastMouse.x;
        let dy = mouse.y - lastMouse.y;
        const moveDist = Math.hypot(dx, dy);
        // Subtle organic living shimmer when resting cursor still
        if (isHovering && moveDist < 0.0005) {
          dx = Math.sin(uTime * 2.1) * 0.0006;
          dy = Math.cos(uTime * 1.7) * 0.0006;
        }

        gl.disable(gl.BLEND);

        // 1 & 2. Interpolated Velocity + Density Splat along pointer stroke (silky continuous fluid tail)
        if (isHovering) {
          const steps = Math.min(6, Math.max(1, Math.ceil(moveDist / 0.025)));
          const velUniform = [dx * 34.0 / steps, dy * 34.0 / steps];
          const splatRadius = 0.095;
          for (let s = 1; s <= steps; s++) {
            const tStep = s / steps;
            const px = lastMouse.x + (mouse.x - lastMouse.x) * tStep;
            const py = lastMouse.y + (mouse.y - lastMouse.y) * tStep;

            bindQuad(progs.velSplat);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
            gl.uniform1i(gl.getUniformLocation(progs.velSplat, 'u_target'), 0);
            gl.uniform2f(gl.getUniformLocation(progs.velSplat, 'u_point'), px, py);
            gl.uniform2f(gl.getUniformLocation(progs.velSplat, 'u_splatVel'), velUniform[0], velUniform[1]);
            gl.uniform1f(gl.getUniformLocation(progs.velSplat, 'u_radius'), splatRadius);
            gl.uniform1f(gl.getUniformLocation(progs.velSplat, 'u_aspect'), aspect);
            blit(velFBO.write);
            velFBO.swap();

            bindQuad(progs.denSplat);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, denFBO.read.tex);
            gl.uniform1i(gl.getUniformLocation(progs.denSplat, 'u_target'), 0);
            gl.uniform2f(gl.getUniformLocation(progs.denSplat, 'u_point'), px, py);
            gl.uniform1f(gl.getUniformLocation(progs.denSplat, 'u_radius'), splatRadius);
            gl.uniform1f(gl.getUniformLocation(progs.denSplat, 'u_aspect'), aspect);
            gl.uniform1f(gl.getUniformLocation(progs.denSplat, 'u_amount'), steps > 1 ? 0.65 : 0.88);
            blit(denFBO.write);
            denFBO.swap();
          }
        }
        lastMouse.x = mouse.x;
        lastMouse.y = mouse.y;

        // 3. Velocity advection
        bindQuad(progs.advect);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.uniform1i(gl.getUniformLocation(progs.advect, 'u_velocity'), 0);
        gl.uniform1i(gl.getUniformLocation(progs.advect, 'u_source'), 1);
        gl.uniform2f(gl.getUniformLocation(progs.advect, 'u_texelSize'), texelX, texelY);
        gl.uniform1f(gl.getUniformLocation(progs.advect, 'u_dt'), 1.0);
        gl.uniform1f(gl.getUniformLocation(progs.advect, 'u_dissipation'), 0.986);
        blit(velFBO.write);
        velFBO.swap();

        // 4. Curl vorticity
        bindQuad(progs.curl);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.uniform1i(gl.getUniformLocation(progs.curl, 'u_velocity'), 0);
        gl.uniform2f(gl.getUniformLocation(progs.curl, 'u_texelSize'), texelX, texelY);
        gl.uniform1f(gl.getUniformLocation(progs.curl, 'u_curl'), 25.0);
        blit(velFBO.write);
        velFBO.swap();

        // 5. Divergence
        bindQuad(progs.div);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.uniform1i(gl.getUniformLocation(progs.div, 'u_velocity'), 0);
        gl.uniform2f(gl.getUniformLocation(progs.div, 'u_texelSize'), texelX, texelY);
        blit(divFBO);

        // 6. Pressure Jacobi iterations
        bindQuad(progs.pressure);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, divFBO.tex);
        gl.uniform1i(gl.getUniformLocation(progs.pressure, 'u_divergence'), 1);
        gl.uniform2f(gl.getUniformLocation(progs.pressure, 'u_texelSize'), texelX, texelY);
        for (let iter = 0; iter < 18; iter++) {
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, presFBO.read.tex);
          gl.uniform1i(gl.getUniformLocation(progs.pressure, 'u_pressure'), 0);
          blit(presFBO.write);
          presFBO.swap();
        }

        // 7. Gradient subtract
        bindQuad(progs.gradSub);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, presFBO.read.tex);
        gl.uniform1i(gl.getUniformLocation(progs.gradSub, 'u_velocity'), 0);
        gl.uniform1i(gl.getUniformLocation(progs.gradSub, 'u_pressure'), 1);
        gl.uniform2f(gl.getUniformLocation(progs.gradSub, 'u_texelSize'), texelX, texelY);
        blit(velFBO.write);
        velFBO.swap();

        // 8. Density advection & slow 3.8s dissipation
        const shrinkDecay = Math.pow(0.01, 1 / (60 * 3.8));
        bindQuad(progs.advect);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velFBO.read.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, denFBO.read.tex);
        gl.uniform1i(gl.getUniformLocation(progs.advect, 'u_velocity'), 0);
        gl.uniform1i(gl.getUniformLocation(progs.advect, 'u_source'), 1);
        gl.uniform2f(gl.getUniformLocation(progs.advect, 'u_texelSize'), texelX, texelY);
        gl.uniform1f(gl.getUniformLocation(progs.advect, 'u_dt'), 1.0);
        gl.uniform1f(gl.getUniformLocation(progs.advect, 'u_dissipation'), shrinkDecay);
        blit(denFBO.write);
        denFBO.swap();

        // 9. Final Composite Pass onto Screen Canvas with Crisp Simplex Edge Threshold
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, width, height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        bindQuad(progs.composite);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, denFBO.read.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, frontTex);
        gl.uniform1i(gl.getUniformLocation(progs.composite, 'u_densityTex'), 0);
        gl.uniform1i(gl.getUniformLocation(progs.composite, 'u_frontImage'), 1);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_time'), uTime);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_progress'), progress);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_circleBoost'), 2.95);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_noiseFreq'), 6.8);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_noiseStrength'), 1.05);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_noiseSize'), 0.72);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_timeSpeed'), 0.45);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_frontAspect'), atlasCanvas.width / atlasCanvas.height);
        gl.uniform1f(gl.getUniformLocation(progs.composite, 'u_containerAspect'), aspect);
        blit(null);

        animId = window.requestAnimationFrame(step);
      }

      function activateLoop() {
        if (!animId) {
          lastTime = performance.now();
          animId = window.requestAnimationFrame(step);
        }
      }

      function updatePointer(clientX, clientY) {
        const rect = heroStage.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
        if (!isHovering) {
          lastMouse.x = nx;
          lastMouse.y = ny;
        }
        mouse.x = nx;
        mouse.y = ny;
        isHovering = true;
        targetProgress = 1;
        shrinkExpireAt = Infinity;
        if (whisper) whisper.classList.add('is-faded');
        activateLoop();
      }

      heroStage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        updatePointer(e.clientX, e.clientY);
      });
      heroStage.addEventListener('mousemove', (e) => {
        updatePointer(e.clientX, e.clientY);
      });
      heroStage.addEventListener('mouseleave', () => {
        isHovering = false;
        targetProgress = 0;
        shrinkExpireAt = performance.now() + 3750;
      });
      return true;
    }

    const ok = gl && initWebGL2Fluid(gl);
    if (!ok) {
      // Thresholded Canvas 2D liquid metaball fallback (crisp cutout silhouette, zero muddy gradients)
      const ctx2d = canvas.getContext('2d');
      const maskCanvas = document.createElement('canvas');
      const maskCtx = maskCanvas.getContext('2d');
      const compCanvas = document.createElement('canvas');
      const compCtx = compCanvas.getContext('2d');
      if (!ctx2d || !maskCtx || !compCtx) return;

      const drops = [];
      let hovering = false;
      let px = -999;
      let py = -999;
      let raf2d = null;

      function syncSize2d() {
        const r = heroStage.getBoundingClientRect();
        canvas.width = Math.max(2, Math.round(r.width));
        canvas.height = Math.max(2, Math.round(r.height));
        maskCanvas.width = Math.max(64, Math.round(r.width * 0.4));
        maskCanvas.height = Math.max(64, Math.round(r.height * 0.4));
        compCanvas.width = canvas.width;
        compCanvas.height = canvas.height;
      }
      syncSize2d();
      window.addEventListener('resize', syncSize2d, { passive: true });

      function render2d(now) {
        const w = canvas.width;
        const h = canvas.height;
        const mw = maskCanvas.width;
        const mh = maskCanvas.height;
        const sx = mw / w;
        const sy = mh / h;

        maskCtx.clearRect(0, 0, mw, mh);
        if (hovering && px >= 0) {
          const r = 132 * sx;
          const g = maskCtx.createRadialGradient(px * sx, py * sy, 0, px * sx, py * sy, r);
          g.addColorStop(0, 'rgba(255,255,255,1)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          maskCtx.fillStyle = g;
          maskCtx.beginPath();
          maskCtx.arc(px * sx, py * sy, r, 0, Math.PI * 2);
          maskCtx.fill();
        }
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          const age = now - d.born;
          if (age > 3500) { drops.splice(i, 1); continue; }
          const k = 1 - age / 3500;
          const r = 112 * k * sx;
          const g = maskCtx.createRadialGradient(d.x * sx, d.y * sy, 0, d.x * sx, d.y * sy, r);
          g.addColorStop(0, `rgba(255,255,255,${k.toFixed(2)})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          maskCtx.fillStyle = g;
          maskCtx.beginPath();
          maskCtx.arc(d.x * sx, d.y * sy, r, 0, Math.PI * 2);
          maskCtx.fill();
        }

        // Apply crisp threshold so edges stay razor clean like metaball liquid
        const imgData = maskCtx.getImageData(0, 0, mw, mh);
        const pxArr = imgData.data;
        for (let i = 3; i < pxArr.length; i += 4) {
          const a = pxArr[i];
          pxArr[i] = a > 125 ? 255 : a > 98 ? Math.round(((a - 98) / 27) * 255) : 0;
        }
        maskCtx.putImageData(imgData, 0, 0);

        compCtx.clearRect(0, 0, w, h);
        compCtx.globalCompositeOperation = 'source-over';
        compCtx.drawImage(maskCanvas, 0, 0, w, h);
        compCtx.globalCompositeOperation = 'source-in';
        compCtx.drawImage(atlasCanvas, 0, 0, w, h);
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.drawImage(compCanvas, 0, 0);

        if (hovering || drops.length > 0) {
          raf2d = requestAnimationFrame(render2d);
        } else {
          raf2d = null;
        }
      }

      heroStage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = heroStage.getBoundingClientRect();
        px = e.clientX - r.left;
        py = e.clientY - r.top;
        hovering = true;
        if (drops.length === 0 || Math.hypot(px - drops[drops.length - 1].x, py - drops[drops.length - 1].y) > 26) {
          drops.push({ x: px, y: py, born: performance.now() });
        }
        if (whisper) whisper.classList.add('is-faded');
        if (!raf2d) raf2d = requestAnimationFrame(render2d);
      });
      heroStage.addEventListener('mouseleave', () => { hovering = false; });
    }
  })();

  // S3 Infinite Seamless 2x2 Tiled Parallax Cloud + Exponential Spring Drag
  (function initCloudInfiniteParallax() {
    const stage = document.getElementById('cloudStage');
    const container = document.getElementById('cloudInfiniteCanvas');
    if (!stage || !container) return;

    const TILE_BLUEPRINT = [
      { x: 58, y: 42, w: 360, h: 245, img: '/src/assets/images/yingjie_crimson_still_1797549810224.jpg', alt: '《红霓虹巷》剧照', film: 'rain-alley' },
      { x: 96, y: 245, w: 420, h: 280, img: '/src/assets/images/yingjie_cobalt_still_1797549827854.jpg', alt: '《白岸阶梯》剧照', film: 'cobalt-stairs' },
      { x: 645, y: 120, w: 365, h: 245, img: '/src/assets/images/yingjie_projection_reel_1797549807760.jpg', alt: '35mm 放映室片盘', film: 'booth-chronicle' },
      { x: 1175, y: 215, w: 265, h: 198, img: '/src/assets/images/yingjie_tank_hall_1797549809519.jpg', alt: '西岸油罐穹顶现场', film: 'tank-dome' },
      { x: 245, y: 690, w: 260, h: 285, img: '/src/assets/images/yingjie_monochrome_auditorium_1797549810198.jpg', alt: '银盐光束映厅', film: 'catwalk-beam' },
      { x: 750, y: 830, w: 215, h: 162, img: '/src/assets/images/yingjie_crimson_still_1797549810224.jpg', alt: '开幕夜胶片街头质感', film: 'rain-alley' },
      { x: 1130, y: 535, w: 255, h: 330, img: '/src/assets/images/yingjie_monochrome_auditorium_1797549810198.jpg', alt: '光束阶梯映厅剧照', film: 'catwalk-beam' },
      { x: 1035, y: 835, w: 380, h: 280, img: '/src/assets/images/yingjie_tank_hall_1797549809519.jpg', alt: '油罐 8.1 声场演出', film: 'tank-dome' },
      { x: 65, y: 945, w: 335, h: 245, img: '/src/assets/images/yingjie_projection_reel_1797549807760.jpg', alt: '双机胶片放映机房', film: 'booth-chronicle' },
      { x: 485, y: 1045, w: 295, h: 220, img: '/src/assets/images/yingjie_cobalt_still_1797549827854.jpg', alt: '海岸建筑长镜头剧照', film: 'cobalt-stairs' },
    ];
    const BASE_TILE = { w: 1522, h: 1238 };
    const MOUSE_PARALLAX = 0.6;
    const BASE_IMG_SCALE = 1.18;

    const scroll = {
      ease: 0.06,
      current: { x: 0, y: 0 },
      target: { x: 0, y: 0 },
      last: { x: 0, y: 0 },
      delta: { x: { c: 0, t: 0 }, y: { c: 0, t: 0 } },
    };
    const mouse = { x: { t: 0.5, c: 0.5 }, y: { t: 0.5, c: 0.5 }, press: { t: 0, c: 0 } };
    const drag = { active: false, startX: 0, startY: 0, scrollX: 0, scrollY: 0, maxDist: 0, targetTile: null };

    let items = [];
    let wrapSize = { w: 0, h: 0 };
    let stageSize = { w: 1440, h: 980 };
    let rafId = null;

    function buildGrid() {
      const cw = container.clientWidth || window.innerWidth;
      const ch = container.clientHeight || 980;
      stageSize = { w: cw, h: ch };

      let tileW = cw;
      if (cw < 768) tileW = cw * 1.72;
      else if (cw < 1024) tileW = cw * 1.25;
      const tileH = (tileW * BASE_TILE.h) / BASE_TILE.w;
      wrapSize = { w: tileW * 2, h: tileH * 2 };

      const sx = tileW / BASE_TILE.w;
      const sy = tileH / BASE_TILE.h;
      container.innerHTML = '';
      items = [];

      const frag = document.createDocumentFragment();
      const IMAGE_SIZE_SCALE = cw < 768 ? 0.72 : 0.70;
      [0, tileW].forEach((tx) => {
        [0, tileH].forEach((ty) => {
          TILE_BLUEPRINT.forEach((slot, idx) => {
            const w = Math.round(slot.w * sx * IMAGE_SIZE_SCALE);
            const h = Math.round(slot.h * sy * IMAGE_SIZE_SCALE);
            const wrap = document.createElement('div');
            wrap.className = 'cloud-tile';
            wrap.setAttribute('data-draggable', '');
            wrap.setAttribute('data-film-tile', slot.film);
            wrap.style.width = `${w}px`;
            wrap.style.height = `${h}px`;

            const inner = document.createElement('div');
            inner.className = 'cloud-tile-inner';

            const img = document.createElement('img');
            img.src = slot.img;
            img.alt = slot.alt;
            img.draggable = false;
            img.referrerPolicy = 'no-referrer';

            inner.appendChild(img);
            wrap.appendChild(inner);
            frag.appendChild(wrap);

            items.push({
              el: wrap,
              img,
              film: slot.film,
              x: slot.x * sx + tx,
              y: slot.y * sy + ty,
              w,
              h,
              extraX: 0,
              extraY: 0,
              ease: 0.5 + ((idx * 37) % 50) / 100,
              phase: idx * 0.72,
            });
          });
        });
      });
      container.appendChild(frag);

      scroll.current.x = scroll.target.x = scroll.last.x = -cw * 0.02;
      scroll.current.y = scroll.target.y = scroll.last.y = -ch * 0.03;
    }

    function renderLoop(now) {
      const t = now * 0.001;
      scroll.current.x += (scroll.target.x - scroll.current.x) * scroll.ease;
      scroll.current.y += (scroll.target.y - scroll.current.y) * scroll.ease;

      scroll.delta.x.t = scroll.current.x - scroll.last.x;
      scroll.delta.y.t = scroll.current.y - scroll.last.y;
      scroll.delta.x.c += (scroll.delta.x.t - scroll.delta.x.c) * 0.04;
      scroll.delta.y.c += (scroll.delta.y.t - scroll.delta.y.c) * 0.04;

      mouse.x.c += (mouse.x.t - mouse.x.c) * 0.045;
      mouse.y.c += (mouse.y.t - mouse.y.c) * 0.045;
      mouse.press.c += (mouse.press.t - mouse.press.c) * 0.05;

      const leanX = scroll.delta.x.c * 0.42;
      const leanY = scroll.delta.y.c * 0.42;
      container.style.transform = `translate3d(${leanX.toFixed(2)}px, ${leanY.toFixed(2)}px, 0)`;

      const dirX = scroll.current.x > scroll.last.x ? 'right' : 'left';
      const dirY = scroll.current.y > scroll.last.y ? 'down' : 'up';

      items.forEach((item) => {
        const breathX = Math.sin(t * 0.45 + item.phase) * 3.5;
        const breathY = Math.cos(t * 0.38 + item.phase) * 2.5;
        const offsetX = 5 * scroll.delta.x.c * item.ease + (mouse.x.c - 0.5) * item.w * MOUSE_PARALLAX + breathX;
        const offsetY = 5 * scroll.delta.y.c * item.ease + (mouse.y.c - 0.5) * item.h * MOUSE_PARALLAX + breathY;

        const testX = item.x + scroll.current.x + item.extraX + offsetX;
        const testY = item.y + scroll.current.y + item.extraY + offsetY;

        if (dirX === 'right' && testX > stageSize.w) item.extraX -= wrapSize.w;
        else if (dirX === 'left' && testX + item.w < 0) item.extraX += wrapSize.w;
        if (dirY === 'down' && testY > stageSize.h) item.extraY -= wrapSize.h;
        else if (dirY === 'up' && testY + item.h < 0) item.extraY += wrapSize.h;

        const fx = item.x + scroll.current.x + item.extraX + offsetX;
        const fy = item.y + scroll.current.y + item.extraY + offsetY;
        item.el.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0)`;

        const scale = BASE_IMG_SCALE + 0.18 * mouse.press.c * item.ease;
        const panImgX = -mouse.x.c * item.ease * 9.0;
        const panImgY = -mouse.y.c * item.ease * 9.0;
        item.img.style.transform = `scale(${scale.toFixed(4)}) translate3d(${panImgX.toFixed(2)}%, ${panImgY.toFixed(2)}%, 0)`;
      });

      scroll.last.x = scroll.current.x;
      scroll.last.y = scroll.current.y;
      rafId = requestAnimationFrame(renderLoop);
    }

    buildGrid();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(renderLoop);
    } else {
      items.forEach((item) => {
        item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
      });
    }

    window.addEventListener('resize', buildGrid, { passive: true });

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      drag.active = true;
      drag.startX = e.clientX;
      drag.startY = e.clientY;
      drag.scrollX = scroll.target.x;
      drag.scrollY = scroll.target.y;
      drag.maxDist = 0;
      drag.targetTile = e.target.closest?.('.cloud-tile') || null;
      mouse.press.t = 1;
      stage.classList.add('is-dragging');
      stage.setPointerCapture?.(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        mouse.x.t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        mouse.y.t = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      }
      if (!drag.active) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      drag.maxDist = Math.max(drag.maxDist, Math.hypot(dx, dy));
      scroll.target.x = drag.scrollX + dx;
      scroll.target.y = drag.scrollY + dy;
    });

    function releaseDrag(e) {
      if (!drag.active) return;
      const wasTap = drag.maxDist < 6;
      const tile = drag.targetTile;
      drag.active = false;
      drag.targetTile = null;
      mouse.press.t = 0;
      stage.classList.remove('is-dragging');
      if (e?.pointerId !== undefined) {
        stage.releasePointerCapture?.(e.pointerId);
      }
      if (wasTap && tile) {
        const key = tile.getAttribute('data-film-tile');
        if (key) openFilmModal(key);
      }
    }

    stage.addEventListener('pointerup', releaseDrag);
    stage.addEventListener('pointercancel', releaseDrag);
    stage.addEventListener('mouseleave', () => {
      mouse.x.t = 0.5;
      mouse.y.t = 0.5;
    });
  })();

  // S3 Editorial Typewriter Headline Cycling (matches Framer Jp rhythm)
  (function initCloudTypewriter() {
    const outEl = document.getElementById('cloudTypeText');
    if (!outEl || reducedMotion) return;

    const PHRASES = {
      zh: ['胶片入匣，声场破界。', '为专注凝视银幕的观众而生。', '让每一帧暗房光影有声可循。'],
      en: ['Film in. Sound unbound.', 'Built for attentive cinema eyes.', 'Making darkroom craft audible.'],
    };

    let idx = 0;
    let charPos = PHRASES.zh[0].length;
    let deleting = true;
    let lastLang = currentLang;

    function tick() {
      if (lastLang !== currentLang) {
        lastLang = currentLang;
        idx = 0;
        const fresh = PHRASES[currentLang][0];
        charPos = fresh.length;
        deleting = true;
        outEl.textContent = fresh;
        setTimeout(tick, 1400);
        return;
      }

      const list = PHRASES[currentLang] || PHRASES.zh;
      const word = list[idx % list.length];
      if (!deleting) {
        charPos++;
        outEl.textContent = word.slice(0, charPos);
        if (charPos >= word.length) {
          deleting = true;
          setTimeout(tick, 1550);
          return;
        }
        setTimeout(tick, 88);
      } else {
        charPos--;
        outEl.textContent = word.slice(0, Math.max(0, charPos));
        if (charPos <= 0) {
          deleting = false;
          idx = (idx + 1) % list.length;
          setTimeout(tick, 260);
          return;
        }
        setTimeout(tick, 42);
      }
    }

    setTimeout(tick, 1600);
  })();

  // Reveal Observer for Gallery Plates & Staggered Closing
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => revealIo.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // Program Filter Links
  document.querySelectorAll('.filter-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-link').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.querySelectorAll('.program-plate').forEach((plate) => {
        const cat = plate.getAttribute('data-cat');
        const show = filter === 'all' || cat === filter;
        plate.classList.toggle('is-hidden', !show);
        if (show) plate.classList.add('is-revealed');
      });
    });
  });

  // Film Modal Logic
  const filmModal = document.getElementById('filmModal');
  function openFilmModal(key) {
    const film = FILMS[key] || FILMS['rain-alley'];
    activeFilmKey = key;
    document.getElementById('filmModalMeta').textContent = film.meta;
    document.getElementById('filmModalTitle').textContent = film.title;
    document.getElementById('filmModalImg').src = film.img;
    document.getElementById('filmModalDesc').textContent = film.desc;
    document.getElementById('filmModalSeatInfo').textContent = film.seat;
    filmModal?.classList.add('is-open');
  }

  document.querySelectorAll('[data-film]').forEach((el) => {
    el.addEventListener('click', () => {
      const suppressUntil = Number(el.dataset.suppressClickUntil || '0');
      if (performance.now() < suppressUntil) return;
      openFilmModal(el.getAttribute('data-film'));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFilmModal(el.getAttribute('data-film'));
      }
    });
  });

  document.getElementById('closeFilmModal')?.addEventListener('click', () => {
    filmModal?.classList.remove('is-open');
  });

  // Ticket Bag State & Checkout Drawer
  const bagModal = document.getElementById('bagModal');
  const bagItemsList = document.getElementById('bagItemsList');
  const bagTotalPrice = document.getElementById('bagTotalPrice');
  const headerBagCount = document.getElementById('headerBagCount');
  const checkoutStatus = document.getElementById('checkoutStatus');

  function addItemToBag(id, label, price) {
    const existing = bag.find((item) => item.id === id);
    if (existing) existing.qty += 1;
    else bag.push({ id, label, price, qty: 1 });
    renderBag();
  }

  function renderBag() {
    const totalCount = bag.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = bag.reduce((sum, i) => sum + i.qty * i.price, 0);
    if (headerBagCount) headerBagCount.textContent = String(totalCount);
    if (bagTotalPrice) bagTotalPrice.textContent = `¥${totalPrice}`;

    if (!bagItemsList) return;
    if (bag.length === 0) {
      bagItemsList.innerHTML = '<p style="color: var(--ink-secondary); padding: 14px 0;">暂未选择任何通票或单场席位。</p>';
      return;
    }

    bagItemsList.innerHTML = bag
      .map(
        (item, idx) => `
      <div class="bag-item">
        <div>
          <strong>${item.label}</strong>
          <div style="font-size: 0.78rem; color: var(--ink-secondary); font-family: var(--font-mono);">¥${item.price} × ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="减少数量">-</button>
          <span style="min-width: 18px; text-align: center; font-family: var(--font-mono);">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="增加数量">+</button>
        </div>
      </div>`
      )
      .join('');

    bagItemsList.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-qty-idx'));
        const delta = Number(btn.getAttribute('data-delta'));
        bag[idx].qty += delta;
        if (bag[idx].qty <= 0) bag.splice(idx, 1);
        renderBag();
      });
    });
  }
  renderBag();

  document.querySelectorAll('[data-add-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addItemToBag(
        btn.getAttribute('data-add-pass'),
        btn.getAttribute('data-label'),
        Number(btn.getAttribute('data-price'))
      );
      checkoutStatus.innerHTML = '';
      bagModal?.classList.add('is-open');
    });
  });

  document.getElementById('addFilmTicketBtn')?.addEventListener('click', () => {
    const film = FILMS[activeFilmKey];
    if (!film) return;
    addItemToBag(`film-${activeFilmKey}`, film.label, film.price);
    filmModal?.classList.remove('is-open');
    checkoutStatus.innerHTML = '';
    bagModal?.classList.add('is-open');
  });

  document.getElementById('openBagHeaderBtn')?.addEventListener('click', () => bagModal?.classList.add('is-open'));
  document.getElementById('openBagClosingBtn')?.addEventListener('click', () => bagModal?.classList.add('is-open'));
  document.getElementById('closeBagModal')?.addEventListener('click', () => bagModal?.classList.remove('is-open'));

  // Trailer Modal
  const trailerModal = document.getElementById('trailerModal');
  document.getElementById('openTrailerBtn')?.addEventListener('click', () => trailerModal?.classList.add('is-open'));
  document.getElementById('closeTrailerModal')?.addEventListener('click', () => trailerModal?.classList.remove('is-open'));

  // Venue Roster Live Readout
  const venueReadout = document.getElementById('venueReadout');
  document.querySelectorAll('.venue-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.venue-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const key = btn.getAttribute('data-venue');
      if (venueReadout && VENUES[key]) venueReadout.textContent = VENUES[key];
    });
  });

  // Ticket Checkout Validation & Instant E-Ticket Code Generation
  document.getElementById('ticketCheckoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('buyerName')?.value.trim();
    const phone = document.getElementById('buyerPhone')?.value.trim();
    const dateVal = document.getElementById('visitDate')?.value;

    if (bag.length === 0) {
      checkoutStatus.innerHTML = '<div class="form-status is-error">请至少选择一张通票或单场门票后再出票。</div>';
      return;
    }
    if (!name || !phone || phone.replace(/\s+/g, '').length < 8) {
      checkoutStatus.innerHTML = '<div class="form-status is-error">请填写有效的观影人姓名与接收电子票根手机号。</div>';
      return;
    }

    const code = `YJ-2026-1217-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = bag.reduce((s, i) => s + i.qty * i.price, 0);
    checkoutStatus.innerHTML = `<div class="form-status">出票成功 · 电子核验码 <strong>${code}</strong> 已绑定至 ${name}（${dateVal} · 实付 ¥${total}）。请于开场前 20 分钟至映厅门口扫码入座。</div>`;
  });

  // Backdrop click & Escape key close
  [filmModal, bagModal, trailerModal].forEach((modal) => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('is-open');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [filmModal, bagModal, trailerModal].forEach((m) => m?.classList.remove('is-open'));
    }
  });
})();
