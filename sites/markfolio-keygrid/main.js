(() => {
  'use strict';

  /* 1. Sticky Scroll-Recede Physics */
  const stackSlots = Array.from(document.querySelectorAll('.kg-stack-slot'));
  const stackCards = stackSlots.map((slot) => slot.querySelector('.kg-case-card'));

  function updateStickyStack() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stackSlots.forEach((slot, i) => {
      const card = stackCards[i];
      if (!card) return;
      const nextSlot = stackSlots[i + 1];
      if (!nextSlot) {
        card.style.transform = 'scale(1)';
        card.style.opacity = '1';
        return;
      }
      const nextRect = nextSlot.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - nextRect.top) / (vh * 0.88)));
      const scale = 1 - progress * 0.48;
      const opacity = 1 - progress * 0.84;
      card.style.transform = `scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
    });
  }

  /* 2. Pointer-Following Circular ↗ Reticle */
  stackCards.forEach((card) => {
    const backdrop = card.querySelector('.kg-case-backdrop');
    const reticle = card.querySelector('.kg-cursor-reticle');
    if (!backdrop || !reticle) return;
    backdrop.addEventListener('pointermove', (e) => {
      const rect = backdrop.getBoundingClientRect();
      reticle.style.left = `${e.clientX - rect.left}px`;
      reticle.style.top = `${e.clientY - rect.top}px`;
    });
    backdrop.addEventListener('pointerleave', () => {
      reticle.style.left = '50%';
      reticle.style.top = '50%';
    });
  });

  /* 3. Interactive Keygrid 6-Key Layer Matrix */
  const LAYERS = [
    ['⌘ + C · 复制', '⌘ + V · 粘贴', '⌘ + Z · 撤回', 'Spotlight', '截图区域', '静音开关'],
    ['刀片工具 (B)', '一级色轮重置', '节点旁通 (⌥D)', '逐帧后退', '逐帧前进', '导出渲染'],
    ['tmux 分屏', 'git status', 'Clear 终端', 'Nvim 保存', 'FZF 搜索', '运行测试'],
  ];
  const padGrid = document.getElementById('padGrid');
  const padReadout = document.getElementById('padReadout');
  const layerTabs = document.getElementById('layerTabs');

  function renderLayer(idx) {
    if (!padGrid) return;
    const keys = LAYERS[idx] || LAYERS[0];
    padGrid.innerHTML = keys
      .map(
        (label, kIdx) =>
          `<button type="button" class="kg-key" data-k="${kIdx}"><span style="display:block;opacity:0.45;font-size:9px;">K${kIdx + 1}</span><span>${label}</span></button>`,
      )
      .join('');
    padGrid.querySelectorAll('.kg-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        padGrid.querySelectorAll('.kg-key').forEach((b) => b.classList.remove('is-hit'));
        btn.classList.add('is-hit');
        const label = btn.querySelector('span:last-child')?.textContent || '';
        if (padReadout) padReadout.textContent = `HID_SEND -> [ ${label} ] · OK`;
      });
    });
  }
  renderLayer(0);

  layerTabs?.querySelectorAll('.kg-layer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      layerTabs.querySelectorAll('.kg-layer-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const l = Number(btn.getAttribute('data-layer'));
      renderLayer(l);
      if (padReadout) padReadout.textContent = `ACTIVE_LAYER -> Layer ${l}`;
    });
  });

  document.querySelectorAll('#appChips .kg-app-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#appChips .kg-app-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const target = chip.getAttribute('data-app') || '';
      if (padReadout) padReadout.textContent = `APP_FOCUS: ${target}`;
      const match = target.match(/Layer (\d)/);
      if (match) {
        const idx = Number(match[1]);
        layerTabs?.querySelectorAll('.kg-layer-btn').forEach((b, bi) => b.classList.toggle('is-active', bi === idx));
        renderLayer(idx);
      }
    });
  });

  /* 4. Progressive Scroll-Lit Word Manifesto */
  const scrollProse = document.getElementById('scrollProse');
  let proseChunks = [];
  function splitProse() {
    if (!scrollProse) return;
    const text = scrollProse.textContent.trim();
    const tokens = text.split(/(?<=[，。、—\s])/).filter(Boolean);
    scrollProse.innerHTML = tokens.map((t) => `<span class="kg-scroll-word">${t}</span>`).join('');
    proseChunks = Array.from(scrollProse.querySelectorAll('.kg-scroll-word'));
  }
  splitProse();

  function updateProseLighting() {
    if (!scrollProse || proseChunks.length === 0) return;
    const rect = scrollProse.getBoundingClientRect();
    const vh = window.innerHeight;
    const ratio = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    const litCount = Math.floor(ratio * proseChunks.length);
    proseChunks.forEach((span, i) => span.classList.toggle('is-lit', i <= litCount));
  }

  /* 5. Vertical-Cascade Atmospheric Step Deck */
  const deckTabs = Array.from(document.querySelectorAll('#deckTabs .kg-deck-tab'));
  const fanCards = Array.from(document.querySelectorAll('#deckStage .kg-fan-card'));
  function setActiveStep(idx) {
    deckTabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    fanCards.forEach((c, i) => {
      const offset = (i - idx + fanCards.length) % fanCards.length;
      c.setAttribute('data-pos', String(offset));
    });
  }
  deckTabs.forEach((t) => t.addEventListener('click', () => setActiveStep(Number(t.getAttribute('data-step')))));
  fanCards.forEach((c) => c.addEventListener('click', () => setActiveStep((Number(c.getAttribute('data-step')) + 1) % fanCards.length)));

  /* 6. Segmented Story-Scrubber Quotes */
  const QUOTES = [
    {
      name: '陆沉 · DI 调色指导',
      role: '上海胶片调色棚 · Studio 套件用户',
      text: '“以前每换一台棚里的工作站就要重配半小时旋钮速度。现在把配置文件烧进主板，插线一秒开始推片，再也没卡过延迟。”',
    },
    {
      name: '顾行 · 独立音频工程师',
      role: 'Berlin / 杭州 声音工作室',
      text: '“电动推子通道直接走原生 OSC/MIDI，没有后台 Chrome 进程偷偷弹窗，混 48 轨工程 CPU 占用还是 0.1%。”',
    },
    {
      name: '宋辞 · 基础架构研发 Lead',
      role: 'Neovim + Rust 重度用户',
      text: '“整个密钥层就保存在一个几百行的 JSON 里并入 dotfiles。重装 Linux 发行版零配置成本，键位和旋钮完全一致。”',
    },
    {
      name: 'Kira · 三维动效总监',
      role: 'Cinema 4D / Octane 渲染管线',
      text: '“2.4GHz 加密狗切换摄影机时间轴的阻尼感非常顺滑，桌面上终于不用再挂满乱七八糟的三根转接线。”',
    },
  ];
  const storyBars = Array.from(document.querySelectorAll('#storyBars .kg-story-bar'));
  const storyName = document.getElementById('storyName');
  const storyRole = document.getElementById('storyRole');
  const storyQuote = document.getElementById('storyQuote');
  let storyIdx = 0;
  let storyPct = 0;

  function showQuote(idx) {
    storyIdx = idx % QUOTES.length;
    storyPct = 0;
    const item = QUOTES[storyIdx];
    if (storyName) storyName.textContent = item.name;
    if (storyRole) storyRole.textContent = item.role;
    if (storyQuote) storyQuote.textContent = item.text;
    storyBars.forEach((b, i) => {
      b.classList.toggle('is-done', i < storyIdx);
      const fill = b.querySelector('.kg-story-fill');
      if (fill) fill.style.width = i < storyIdx ? '100%' : '0%';
    });
  }
  storyBars.forEach((b, i) => b.addEventListener('click', () => showQuote(i)));
  showQuote(0);

  setInterval(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    storyPct += 2;
    const activeFill = storyBars[storyIdx]?.querySelector('.kg-story-fill');
    if (activeFill) activeFill.style.width = `${storyPct}%`;
    if (storyPct >= 100) showQuote((storyIdx + 1) % QUOTES.length);
  }, 110);

  /* 7. Hardware Wireless Dongle Pricing Toggle */
  const dongleSwitch = document.getElementById('dongleSwitch');
  const priceKit = document.getElementById('priceKit');
  dongleSwitch?.addEventListener('click', () => {
    const next = dongleSwitch.getAttribute('aria-checked') !== 'true';
    dongleSwitch.setAttribute('aria-checked', String(next));
    if (priceKit) priceKit.textContent = next ? '¥1,419' : '¥1,299';
  });

  /* 8. FAQ Accordion */
  document.querySelectorAll('.kg-faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.kg-faq-item');
      const open = item.classList.toggle('is-open');
      const icon = btn.querySelector('.kg-faq-plus');
      if (icon) icon.textContent = open ? '−' : '+';
    });
  });

  /* 9. Case, Note & Order Modals */
  const PRESET_DETAILS = {
    color: {
      title: 'PRESET 01 · DaVinci Resolve 19 调色矩阵',
      body: '包含一级色轮 Lift/Gamma/Gain 微调旋钮曲线、节点一键旁通与静帧抓取宏，触发延时 0.8ms，支持导入主板第 1 层闪存。',
    },
    audio: {
      title: 'PRESET 02 · Ableton Live 12 混音推子总线',
      body: '14-bit 高精度 MIDI 推杆自动化包络控制，附带 Solo/Mute/Loop 三组物理快捷键，即插即用零音频驱动冲突。',
    },
    code: {
      title: 'PRESET 03 · Neovim + Figma 跨窗口双层栈',
      body: 'Rust 后台焦点监听器在切入终端或 Figma 时自动秒切键位层，常驻内存低于 9MB。',
    },
  };
  const NOTE_DETAILS = {
    cnc: {
      title: '工程手记 01 · 为什么改用双轴承磁编旋钮',
      body: '相比传统碳膜电位器，无接触式 16-bit 磁性角度编码器在 500 万次旋转后依旧保持线性阻尼，零杂波抖动，非常适合精确到 0.01 的调色偏移值。',
    },
    rust: {
      title: '工程手记 02 · 从 800MB 到 9MB 的重写纪实',
      body: '桌面外设配套软件最大的痛点不是缺功能，而是常驻的浏览器内核。我们用纯 Rust 直接对接 macOS Accessibility API、Windows Hook 与 Linux udev，让后台进程彻底消失在活动监视器里。',
    },
  };

  const modal = document.getElementById('kgModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openModal(title, html) {
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.innerHTML = html;
    modal?.classList.add('is-open');
  }

  stackCards.forEach((c) => {
    c.addEventListener('click', () => {
      const d = PRESET_DETAILS[c.getAttribute('data-preset')];
      if (!d) return;
      openModal(d.title, `<p style="line-height:1.75;margin:0 0 18px;">${d.body}</p><code style="display:block;padding:12px;border-radius:10px;background:#07090e;color:#93c5fd;font-family:var(--kg-font-mono);font-size:12px;">{"layer":1,"pollHz":1000,"profile":"persistent_eeprom"}</code>`);
    });
  });

  document.querySelectorAll('.kg-note-card').forEach((card) => {
    card.addEventListener('click', () => {
      const d = NOTE_DETAILS[card.getAttribute('data-note')];
      if (!d) return;
      openModal(d.title, `<p style="line-height:1.85;margin:0;">${d.body}</p>`);
    });
  });

  document.querySelectorAll('[data-open-order], #dockOrderBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(
        '下载 KEYGRID v4.2 引擎或预订硬件套件',
        `<form id="kgOrderForm" style="display:grid;gap:12px;">
          <input required type="email" placeholder="接收安装包与追踪单号的邮箱 (e.g. name@domain.com)" style="padding:12px;border-radius:10px;border:1px solid var(--kg-hairline-strong);background:#07090d;color:#fff;" />
          <button type="submit" class="kg-btn-amber">发送下载包 / 登记首批硬件排期</button>
          <p id="kgOrderFeedback" aria-live="polite" style="margin:4px 0 0;color:#34d399;display:none;"></p>
        </form>`,
      );
      document.getElementById('kgOrderForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fb = document.getElementById('kgOrderFeedback');
        if (fb) {
          fb.textContent = '已登记！v4.2 通用离线安装包链接与预售批次确认函已发送至您的邮箱。';
          fb.style.display = 'block';
        }
      });
    });
  });

  document.getElementById('modalClose')?.addEventListener('click', () => modal?.classList.remove('is-open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('is-open');
  });

  /* 10. Smooth Jump + Bilingual Toggle inside Dock */
  document.querySelectorAll('[data-jump]').forEach((b) => {
    b.addEventListener('click', () => {
      const target = document.querySelector(b.getAttribute('data-jump'));
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const EN_DICT = {
    hero_chip: 'Firmware v4.2 Ready · 30 Batch Units Open',
    hero_l1: 'Sub-ms Control',
    hero_l2: 'for Demanding',
    hero_l3: 'Creator Desks',
    pill_a: 'Direct QMK Firmware',
    pill_b: 'App-Aware Layers',
    bento_h1: 'Compiled for',
    bento_h2: 'tactile',
    bento_h3: 'desktop flow',
    ab_h1: 'Hardware precision,',
    ab_h2: 'code-level',
    ab_h3: 'transparency.',
    vs_h1: 'Pure Firmware',
    vs_h2: 'Cloud Bloatware',
    st_h1: 'Three steps',
    st_h2: 'to own your desk',
    st_cta: 'Reserve First Batch',
    qt_h1: 'Real creator',
    qt_h2: 'bench reports',
    stk_h1: 'The Stack Behind',
    stk_h2: 'Our Engine',
    pr_h1: 'Simple pricing.',
    pr_h2: 'Own it offline.',
    blog_h1: 'Latest From',
    blog_h2: 'Engineering',
    dock_cta: 'Reserve Kit',
  };
  let lang = 'zh';
  const origZh = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    origZh[el.getAttribute('data-i18n')] = el.textContent;
  });
  document.getElementById('langBtn')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      el.textContent = lang === 'en' ? (EN_DICT[k] || origZh[k]) : origZh[k];
    });
  });

  /* Scroll Frame Loop */
  let raf = false;
  window.addEventListener(
    'scroll',
    () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        updateStickyStack();
        updateProseLighting();
        raf = false;
      });
    },
    { passive: true },
  );
  updateStickyStack();
  updateProseLighting();
})();
