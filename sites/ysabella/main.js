const STICKY_NOTES = [
  {
    zh: '正在鼓捣：成都茶饮季立体贴纸包 & 会打招呼的 404 怪兽',
    en: 'Currently: sculpting Chengdu tea-season sticker packs & interactive 404s',
  },
  {
    zh: '桌面在读：《平面设计的快乐语法》配冰手冲瑰夏',
    en: 'On the desk: Tactile Print Grammars + iced Geisha pourover',
  },
  {
    zh: '本周彩蛋：连点上方高亮词会有意想不到的弹跳手势',
    en: 'Studio note: hover the cobalt lime words to watch them flip',
  },
];

const FILTERS = [
  { id: 'all', zh: '全部作品', en: 'all craft' },
  { id: 'branding', zh: '品牌与 IP 形象', en: 'branding & ip' },
  { id: 'systems', zh: '设计系统', en: 'design systems' },
  { id: 'motion', zh: '交互与趣味动效', en: 'interaction design' },
  { id: 'packaging', zh: '文创包装贴纸', en: 'packaging & print' },
  { id: 'web', zh: '趣味网页开发', en: 'playful web dev' },
];

const PROJECTS = [
  {
    id: 'kinetic-beats',
    wide: true,
    bg: '#542EFF',
    cats: ['branding', 'packaging'],
    tagZh: '品牌与 IP · 文创包装贴纸',
    tagEn: 'branding & ip · packaging & print',
    titleZh: '酸波浪 ACID FLOW · 糖果厂立体贴纸与音律盲盒',
    titleEn: 'ACID FLOW · Tactile Packaging & Risograph Sticker System',
    summaryZh: '为独立糖果与精酿气水工坊打造的高饱和荧光绿/钴蓝撞色视觉，包含模切乙烯基贴纸、亚克力字母挂件与微交互盲盒 H5。',
    summaryEn: 'Vibrant acid-lime and cobalt graphic identity featuring custom die-cut sticker sheets, chunky acrylic tokens, and interactive blind-box unboxing.',
    img: '/src/assets/images/xiangtang_brand_mascot_pack_1796933056364.jpg',
    year: '2026 · 成都/上海',
  },
  {
    id: 'play-pocket',
    wide: false,
    bg: '#FF5101',
    cats: ['systems', 'web'],
    tagZh: '设计系统 · 趣味网页开发',
    tagEn: 'design systems · playful web dev',
    titleZh: 'Bento Play · 手指会微笑的模块化移动端游戏壳',
    titleEn: 'Bento Play · Tactile Clay UI & Mobile Toy Kit',
    summaryZh: '把常规生活打卡做成黏土捏塑手感的块状卡片组件，配合软胶物理回弹音效与一键换肤主题盘。',
    summaryEn: 'Turns daily habit tools into chunky clay-molded modular blocks with gentle spring acoustics and themeable color palettes.',
    img: '/src/assets/images/xiangtang_mobile_ui_objects_1796933072997.jpg',
    year: '2026 · 产品设计',
  },
  {
    id: 'print-club',
    wide: false,
    bg: '#086375',
    cats: ['branding', 'packaging'],
    tagZh: '品牌与 IP · 文创印品',
    tagEn: 'branding & ip · print zine',
    titleZh: '象糖印社 Print Club · 每年一期实体幽默周刊',
    titleEn: 'Print Club Zine · Risograph Illustrated Digest',
    summaryZh: '用四色豆油孔版印刷收录设计师们的“深夜废稿故事”，每一本附带可撕下的手绘表情贴纸页。',
    summaryEn: 'A four-color risograph quarterly celebrating late-night creative detours, packaged with perforated peelable mascot stickers.',
    img: '/src/assets/images/xiangtang_playful_studio_desk_1796933057964.jpg',
    year: '2025 · 出版实验',
  },
  {
    id: 'bounce-lab',
    wide: false,
    bg: '#A7C957',
    textDark: true,
    cats: ['motion', 'web'],
    tagZh: '交互动效 · 趣味网页',
    tagEn: 'interaction design · playful web',
    titleZh: 'Spring Doodle · 弹簧草稿纸互动贴画墙',
    titleEn: 'Spring Doodle · Physics-Driven Sticker Pinboard',
    summaryZh: '用不到 18KB 的手写微物理引擎实现全屏可甩动、贴合、翻转折角的工作室创意白板。',
    summaryEn: 'Ultra-lightweight physics playground where studio doodles peel, snap, and bounce like real paper stickers.',
    img: '/src/assets/images/xiangtang_brand_mascot_pack_1796933056364.jpg',
    year: '2026 · 低代码实验',
  },
  {
    id: 'melon-pop',
    wide: true,
    bg: '#FF0077',
    cats: ['systems', 'motion'],
    tagZh: '设计系统 · 交互动效',
    tagEn: 'design systems · motion',
    titleZh: 'Melon Pop · 200+ 可玩性微表情按钮与组件 Token 库',
    titleEn: 'Melon Pop · Expressive Micro-Interaction Component Library',
    summaryZh: '专为独立文化活动与青年消费品牌打造的响应式趣味组件库，所有焦点状态都带有折角、描边或俏皮弹跳。',
    summaryEn: 'An expressive design token kit tailored for cultural pop-ups and playful consumer brands with custom doodle focus rings.',
    img: '/src/assets/images/xiangtang_mobile_ui_objects_1796933072997.jpg',
    year: '2026 · 设计系统',
  },
];

let lang = 'zh';
let activeFilter = 'all';
let stickyIndex = 0;

const ribbonTrack = document.getElementById('xt-marquee-track');
const gridEl = document.getElementById('xt-bento-grid');
const filterStatusEl = document.getElementById('xt-filter-status');
const resetBtn = document.getElementById('xt-reset-btn');
const stickyEl = document.getElementById('xt-sticky-note');
const stickyTextEl = document.getElementById('xt-sticky-text');
const portraitEl = document.getElementById('xt-portrait');
const modalEl = document.getElementById('xt-modal-backdrop');
const drawerEl = document.getElementById('xt-studio-drawer');

function buildRibbon() {
  if (!ribbonTrack) return;
  const sequence = [...FILTERS, ...FILTERS, ...FILTERS];
  ribbonTrack.innerHTML = sequence
    .map((f, idx) => {
      const active = f.id === activeFilter ? 'is-active' : '';
      const label = lang === 'zh' ? f.zh : f.en;
      const dot = idx < sequence.length - 1 ? '<span class="xt-filter-dot" aria-hidden="true">·</span>' : '';
      return `<button type="button" class="xt-filter-btn ${active}" data-filter="${f.id}">${label}</button>${dot}`;
    })
    .join('');

  ribbonTrack.querySelectorAll('.xt-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      buildRibbon();
      renderGrid();
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderGrid() {
  if (!gridEl) return;
  const visible = activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(activeFilter));
  if (filterStatusEl) {
    const fObj = FILTERS.find((x) => x.id === activeFilter);
    filterStatusEl.textContent =
      lang === 'zh'
        ? `当前筛选：${fObj?.zh || '全部作品'}（${visible.length} 组代表造物）`
        : `Showing: ${fObj?.en || 'all craft'} (${visible.length} playful case studies)`;
  }
  if (resetBtn) {
    resetBtn.hidden = activeFilter === 'all';
  }

  gridEl.innerHTML = visible
    .map(
      (p) => `
      <button type="button" class="xt-card ${p.wide ? 'xt-card--wide' : ''}" data-project="${p.id}" style="background:${p.bg};${p.textDark ? 'color:#231f1e;' : ''}">
        <div class="xt-card-media">
          <img src="${p.img}" alt="${lang === 'zh' ? p.titleZh : p.titleEn}" referrerpolicy="no-referrer" onerror="this.style.opacity='0.25'" />
        </div>
        <div>
          <div class="xt-card-meta">${lang === 'zh' ? p.tagZh : p.tagEn} · ${p.year}</div>
          <h2 class="xt-card-title">${lang === 'zh' ? p.titleZh : p.titleEn}</h2>
        </div>
      </button>
    `
    )
    .join('');

  gridEl.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
  });
}

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p || !modalEl) return;
  document.getElementById('xt-modal-cat').textContent = (lang === 'zh' ? p.tagZh : p.tagEn) + ' · ' + p.year;
  document.getElementById('xt-modal-title').textContent = lang === 'zh' ? p.titleZh : p.titleEn;
  document.getElementById('xt-modal-desc').textContent = lang === 'zh' ? p.summaryZh : p.summaryEn;
  const imgEl = document.getElementById('xt-modal-img');
  imgEl.src = p.img;
  imgEl.alt = lang === 'zh' ? p.titleZh : p.titleEn;
  modalEl.hidden = false;
}

document.getElementById('xt-close-modal')?.addEventListener('click', () => {
  if (modalEl) modalEl.hidden = true;
});

modalEl?.addEventListener('click', (e) => {
  if (e.target === modalEl) modalEl.hidden = true;
});

stickyEl?.addEventListener('click', () => {
  stickyIndex = (stickyIndex + 1) % STICKY_NOTES.length;
  if (stickyTextEl) stickyTextEl.textContent = STICKY_NOTES[stickyIndex][lang];
});

portraitEl?.addEventListener('click', () => {
  portraitEl.classList.toggle('is-talking');
});

resetBtn?.addEventListener('click', () => {
  activeFilter = 'all';
  buildRibbon();
  renderGrid();
});

document.querySelectorAll('.xt-bracket-link').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.drawer;
    document.querySelectorAll('.xt-bracket-link').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    if (mode === 'work') {
      if (drawerEl) drawerEl.hidden = true;
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (!drawerEl) return;
    drawerEl.hidden = false;
    const titleEl = document.getElementById('xt-drawer-title');
    const copyEl = document.getElementById('xt-drawer-copy');
    if (mode === 'garden') {
      titleEl.textContent = lang === 'zh' ? '灵感苗圃 Digital Garden' : 'Digital Garden · Visual Snacks';
      copyEl.textContent =
        lang === 'zh'
          ? '我们每周往苗圃里栽种未商业化的草稿：会转圈的手绘邮票、极简纯 CSS 折角笔记、以及受成都老茶馆启发的高明度荧光色盘试验。'
          : 'Uncommissioned experiments: CSS folded-corner notes, custom sticker sheets, and Chengdu teahouse-inspired neon palettes.';
    } else if (mode === 'about') {
      titleEl.textContent = lang === 'zh' ? '关于象糖造物 About XIANGTANG' : 'About XIANGTANG Studio';
      copyEl.textContent =
        lang === 'zh'
          ? '由主理人林象糖创立于成都与上海之间，专注帮食品、文化播客与消费硬件品牌用有温度的插画和微交互讲好故事。'
          : 'Founded between Chengdu and Shanghai to help indie consumer brands, podcasts, and cultural makers tell warm tactile stories.';
    } else {
      titleEl.textContent = lang === 'zh' ? '打个招呼 Say Hello' : 'Say Hello · New Collaborations';
      copyEl.textContent =
        lang === 'zh'
          ? '欢迎携带天马行空的想法来信：hello@xiangtang.studio（周三通常在咖啡馆画贴纸草稿，其余工作日 24 小时内回信）。'
          : 'Drop your wildest brief at hello@xiangtang.studio — reply guaranteed within 24 hours.';
    }
  });
});

document.getElementById('xt-lang-btn')?.addEventListener('click', (e) => {
  lang = lang === 'zh' ? 'en' : 'zh';
  e.currentTarget.textContent = lang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
    el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  });
  if (stickyTextEl) stickyTextEl.textContent = STICKY_NOTES[stickyIndex][lang];
  buildRibbon();
  renderGrid();
});

buildRibbon();
renderGrid();
