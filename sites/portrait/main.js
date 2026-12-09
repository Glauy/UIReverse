const INITIAL_TILES = [
  {
    type: 'image',
    span: 'col-span-2 row-span-2',
    title: { en: 'Oslo Bindery Desk · Winter Plates', zh: '奥斯陆装帧工坊桌面 · 冬季版样' },
    img: '/src/assets/images/folio_bindery_desk_1796806406036.jpg',
    subtitle: '240gsm Cotton Rag · Brass Bone Folder',
  },
  {
    type: 'note',
    span: 'col-span-1 row-span-1',
    title: { en: 'Colophon', zh: '版本记录' },
    text: {
      en: 'Typeset in 11pt Junicode, stitched with waxed linen thread in editions of 150.',
      zh: '11pt 衬线手工排版，亚麻打蜡线骑马缝装，每版仅印 150 册。',
    },
  },
  {
    type: 'image',
    span: 'col-span-1 row-span-2',
    title: { en: 'Two-Drum Riso Test #14', zh: '双滚筒孔版分色样张 #14' },
    img: '/src/assets/images/folio_riso_prints_1796806404831.jpg',
    subtitle: 'Fluorescent Orange + Federal Blue',
  },
  {
    type: 'link',
    span: 'col-span-1 row-span-1',
    title: { en: 'Bindery Paper Stock Index →', zh: '棉纸克重与供货目录 →' },
    subtitle: '340+ swatches logged',
  },
];

const EXTRA_SAMPLES = {
  print: {
    type: 'image',
    span: 'col-span-1 row-span-1',
    title: { en: 'Fresh Proof · Soy Ink', zh: '新添豆油墨分色打样' },
    img: '/src/assets/images/folio_riso_prints_1796806404831.jpg',
    subtitle: 'Added just now',
  },
  colophon: {
    type: 'note',
    span: 'col-span-1 row-span-1',
    title: { en: 'Press Note', zh: '印刷札记' },
    text: {
      en: 'Wait 18 hours before folding soy ink over heavy matte rag sheets.',
      zh: '重磅哑光纯棉纸吸墨慢，过墨后需静置晾干十八小时再折页。',
    },
  },
  link: {
    type: 'link',
    span: 'col-span-2 row-span-1',
    title: { en: 'Open Atelier Hours · Saturday Morning Stitch Clinic →', zh: '每周六晨间手工装帧开放日预约 →' },
    subtitle: 'Oslo Courtyard Workshop',
  },
};

const I18N = {
  en: {
    'nav.hub': '← Index',
    'nav.canvas': 'Bento Builder',
    'nav.tools': 'Crafts Matrix',
    'nav.commerce': 'Edition Desk',
    'nav.plus': 'Press Plus',
    'nav.signup': 'Claim Press URL',
    'hero.kicker': 'THE TOOLS BINDERS ALREADY USE — WITHOUT ALGORITHM NOISE',
    'hero.your': 'Your',
    'hero.forever': 'forever',
    'hero.space': 'press shelf for every edition you bind.',
    'hero.sub':
      'More than a static link list — a tactile Bento portfolio to share Riso proofs, stitch patterns, colophon essays, and small-batch editions in minutes.',
    'hero.claimBtn': 'Claim',
    'hero.report': 'UI Dissection Report ↗',
    'builder.addPrint': '+ Add Riso Proof',
    'builder.addNote': '+ Add Colophon Note',
    'builder.addLink': '+ Add Workshop Link',
    'builder.reset': 'Reset Grid',
    'prox.kicker': 'MOVE POINTER TO TEST PROXIMITY CONSTELLATION',
    'prox.title': 'Print notes, stitch diagrams, and editions — in one place.',
    'prox.sub': 'Works cleanly alongside your custom studio domain without forcing readers through five fractured apps.',
    'comm.kicker': 'DIRECT STUDIO SETTLEMENT · 0% PLATFORM CUT',
    'comm.title': 'Turn printed monographs straight into studio funding.',
    'comm.sub':
      'Attach an acquisition card directly inside your Bento grid. Readers check out in two taps — proceeds land directly in your press balance without marketplace fees.',
    'comm.playAgain': 'Reset',
    'comm.productTitle': 'Red Thread Stitched Monograph',
    'comm.buyBtn': 'Acquire Zine · Settle Instantly',
    'plus.p1Title': 'Link custom domain',
    'plus.p1Desc': 'Point marenlund.studio straight to your Bento canvas with zero DNS headache.',
    'plus.p2Title': 'Open Riso proofs',
    'plus.p2Desc': 'Export print-ready PDF proofs and stitch instructions directly from uploaded tiles.',
    'plus.p3Title': 'Portable open graph',
    'plus.p3Desc': 'No platform lock-in: download your entire JSON folio archive in one tap anytime.',
    'footer.hub': 'Archive Hub',
    'footer.report': 'UI Analysis Report ↗',
  },
  zh: {
    'nav.hub': '← 返回索引',
    'nav.canvas': '拼贴画布',
    'nav.tools': '工艺矩阵',
    'nav.commerce': '直售台账',
    'nav.plus': '进阶域',
    'nav.signup': '抢注专属短链',
    'hero.kicker': '献给独立装帧与印刷创作者的无噪永久主场',
    'hero.your': '属于你',
    'hero.forever': '永恒在线',
    'hero.space': '的独立出版与手工纸样陈列台。',
    'hero.sub':
      '不止步于死板的链接清单——用可自由拼装的多维便当盒（Bento），在几分钟内展示 Riso 分色试样、针线装订图谱与直邮刊物。',
    'hero.claimBtn': '抢注',
    'hero.report': '查看中文分析报告 ↗',
    'builder.addPrint': '+ 添加分色样张',
    'builder.addNote': '+ 添加版权札记',
    'builder.addLink': '+ 添加工坊链接',
    'builder.reset': '重置画布',
    'prox.kicker': '移动光标触发距离感应星图徽章',
    'prox.title': '印制札记、缝线图谱与手工画册 —— 尽汇一页之内。',
    'prox.sub': '无缝绑定你自己的独立出版域名，无需让读者在五个零散平台之间迷路跳转。',
    'comm.kicker': '读者直连工作室结算 · 零平台抽成',
    'comm.title': '让限量手工印品直接成为工作室下一本书的资助金。',
    'comm.sub': '直接在页面卡片中嵌入直购单元。读者两次点击完成支付——货款实时落入你的出版账户，不受抽成折损。',
    'comm.playAgain': '重置演示',
    'comm.productTitle': '红线穿脊孔版印刷艺术画册',
    'comm.buyBtn': '立即收藏画册 · 模拟实时到账',
    'plus.p1Title': '绑定个人出版域',
    'plus.p1Desc': '一行解析即可将独立工作室域名平滑指向你的网格主页。',
    'plus.p2Title': '双滚筒原图样张展示',
    'plus.p2Desc': '无压缩保留网点颗粒质感，支持随附纸张克重参数签。',
    'plus.p3Title': '开源可携带档案结构',
    'plus.p3Desc': '绝不捆绑创作者数据，随时一键打包导出全部画布排版 JSON。',
    'footer.hub': '返回展示总览',
    'footer.report': '中文逆向分析报告 ↗',
  },
};

let lang = 'en';
let tiles = [...INITIAL_TILES];
let balance = 342.0;

function renderBento() {
  const grid = document.getElementById('bento-grid');
  grid.innerHTML = tiles
    .map((t) => {
      if (t.type === 'image') {
        return `
          <article class="bento-tile ${t.span} relative overflow-hidden">
            <img src="${t.img}" alt="${t.title[lang]}" referrerpolicy="no-referrer" class="h-full w-full object-cover" />
            <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 text-white">
              <p class="font-mono-fp text-[10px] uppercase opacity-80">${t.subtitle}</p>
              <h3 class="mt-0.5 text-sm font-semibold">${t.title[lang]}</h3>
            </div>
          </article>
        `;
      }
      if (t.type === 'note') {
        return `
          <article class="bento-tile ${t.span} flex flex-col justify-between bg-white p-5">
            <span class="font-mono-fp text-[11px] uppercase text-[var(--fp-muted)]">${t.title[lang]}</span>
            <p class="text-sm leading-relaxed text-[var(--fp-ink)]">${t.text[lang]}</p>
          </article>
        `;
      }
      return `
        <article class="bento-tile ${t.span} flex flex-col justify-between bg-[#eef2ff] p-5">
          <span class="font-mono-fp text-[10px] uppercase text-[var(--fp-blue)]">${t.subtitle}</span>
          <h3 class="text-sm font-semibold text-[#1e3a8a]">${t.title[lang]}</h3>
        </article>
      `;
    })
    .join('');
}

function initProximityConstellation() {
  const stage = document.getElementById('proximity-stage');
  const badges = stage.querySelectorAll('.prox-badge');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  stage.addEventListener('pointermove', (e) => {
    badges.forEach((b) => {
      const r = b.getBoundingClientRect();
      const bx = r.left + r.width / 2;
      const by = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - bx, e.clientY - by);
      const scale = dist < 240 ? 1 + (1 - dist / 240) * 0.45 : 1;
      b.style.transform = `scale(${scale.toFixed(3)})`;
    });
  });

  stage.addEventListener('pointerleave', () => {
    badges.forEach((b) => {
      b.style.transform = 'scale(1)';
    });
  });
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  renderBento();
}

function init() {
  renderBento();
  initProximityConstellation();

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));

  document.getElementById('handle-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = document.getElementById('handle-input').value.trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'studio';
    document.getElementById('handle-status').textContent =
      lang === 'zh'
        ? `✓ 已保留域名通道：folio.press/${raw}`
        : `✓ Handle reserved for creation: folio.press/${raw}`;
  });

  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.getAttribute('data-add');
      if (tiles.length >= 8) tiles.pop();
      tiles.push(EXTRA_SAMPLES[kind]);
      renderBento();
    });
  });

  document.getElementById('reset-bento-btn').addEventListener('click', () => {
    tiles = [...INITIAL_TILES];
    renderBento();
  });

  document.getElementById('buy-zine-btn').addEventListener('click', () => {
    balance += 18;
    document.getElementById('studio-balance').textContent = `$${balance.toFixed(2)}`;
    document.getElementById('settle-msg').textContent =
      lang === 'zh' ? '✓ +$18.00 已即时结算入账（0 平台手续费）' : '✓ +$18.00 settled directly to press balance';
  });

  document.getElementById('reset-balance-btn').addEventListener('click', () => {
    balance = 342.0;
    document.getElementById('studio-balance').textContent = '$342.00';
    document.getElementById('settle-msg').textContent = '';
  });
}

init();
