(() => {
  const rows = document.querySelectorAll('.jq-ticket-row');
  const noteEl = document.getElementById('schedNote');

  rows.forEach((row) => {
    row.addEventListener('click', () => {
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      noteEl.textContent = '✓ ' + row.dataset.note;
    });
  });

  const modal = document.getElementById('jqModal');
  const mTitle = document.getElementById('jqModalTitle');
  const mDone = document.getElementById('jqDone');

  function openModal(title) {
    mTitle.textContent = title;
    mDone.textContent = '';
    modal.classList.add('is-open');
  }

  document.getElementById('orderTopBtn').addEventListener('click', () => openModal('窗口免排队自取下单'));
  document.getElementById('fullMenuBtn').addEventListener('click', () => openModal('预约今日冷萃打包'));
  document.getElementById('askAreaBtn').addEventListener('click', () => openModal('咨询跨区入园驻点档期'));
  document.getElementById('caterBtn').addEventListener('click', () => openModal('派对/婚礼 50杯+ 包车方案'));
  document.getElementById('footerOrderBtn').addEventListener('click', () => openModal('致电或线上下单自取'));

  document.getElementById('jqClose').addEventListener('click', () => modal.classList.remove('is-open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });

  document.getElementById('jqForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const who = document.getElementById('jqName').value.trim();
    mDone.textContent = `✓ 已登记 ${who || '贵宾'} 的需求，车窗备茶师已收单排期！`;
    e.target.reset();
  });

  const i18nEn = {
    util_l: '● 18-HR COLD BREW OOLONG & FRESH PRESSED FIZZ · POURED DAILY',
    util_r: 'SKIP THE LINE HOTLINE: 400-882-0917',
    nav_menu: 'MENU',
    nav_find: 'FIND THE RIG',
    nav_areas: 'ZONES',
    nav_cater: 'CATERING',
    nav_cta: 'ORDER PICKUP',
    hw1: 'Steep.',
    hw2: 'Spark.',
    hw3: 'Repeat.',
    hpill: 'Double pressed citrus',
    star1: 'Street\nfavorite',
    hcta1: 'SEE THE MENU',
    hcta2: "WHERE'S THE RIG?",
    menu_tag: 'Fan favorites',
    menu_h2: "What's Pouring",
    menu_sub: 'Short menu, poured cold. Everything steeped at dawn and sold until the tanks run dry.',
    menu_btn: 'ORDER PICKUP',
    m1_t: 'Ruby Oolong',
    m1_d: '18-hr roasted tieguanyin steep, crushed red pomelo pulp, sparkling spring water & mint.',
    m2_t: 'Guava Fizz',
    m2_d: 'Pink guava purée whipped into jasmine cold brew over pebble ice with lime peel.',
    m3_t: 'Salted Barley',
    m3_d: 'Roasted oolong oat cold-brew topped with whipped sea-salt cream and caramelized crisp.',
    m4_t: 'Citrus Waffle',
    m4_d: 'Fermented French butter bubble waffle finished with wildflower honey & lemon zest.',
    sch_tag: 'This week',
    sch_h2: 'Find the Rig',
    sch_sub: 'Pinned every morning at 8:30 AM. Tap any day stub to check exact landmark parking details.',
    hotline_lbl: 'RIG DISPATCH HOTLINE',
    d0: 'Today',
    d1: 'Thu',
    d2: 'Fri',
    d3: 'Sat',
    d4: 'Sun',
    inter_h2: 'ice-cold & fizzing.',
    inter_seal: 'Extra straws\nincluded*',
    area_tag: 'We roll to you',
    area_h2: 'Service Zones',
    area_sub: 'Bookstore pop-ups, studio lunches & lawn weddings anywhere within 35 km of downtown.',
    z1_t: 'Core Zone',
    z2_t: 'Creative Belt',
    z3_t: 'Festival Ring',
    rib_txt: 'Not on the map? Our cobalt rig still rolls out to private lots.',
    rib_btn: '400-882-0917',
    star2: '400+\nEvents poured',
    cat_tag: 'Catering & events',
    cat_h2: 'Bring the Rig to Your Party',
    cat_sub: 'Self-contained cold-brew taps & crisp waffle griddles. Zero hookup hassle for 50+ guests.',
    cat_cta: 'GET A QUOTE',
    ck1: 'Min. cups',
    ck2: 'Per guest',
    ck3: 'Book ahead',
    rev_tag: 'Word on the curb',
    rev_h2: 'Crowd Talk. Loudly.',
    r1_t: '“I chase their Friday pinning updates across the bund—that ruby grapefruit cold-brew beats everything else.”',
    r2_t: '“Parked the cobalt van right beside our lawn vows—guests emptied two kegs of sea-salt barley cold brew.”',
    r3_t: '“Booked them three days straight for our courtyard festival. Every team member snapped photos.”',
    ft_h3: 'Thirsty yet?',
    ft_p: 'Call ahead for curbside handoff at the window with zero queue.',
    ft_c1: 'Explore',
    ft_c2: 'Hours',
    ft_c3: 'Contact'
  };

  let lang = 'zh';
  const zhCache = new Map();
  document.querySelectorAll('[data-i18n]').forEach((el) => zhCache.set(el.dataset.i18n, el.textContent));

  document.getElementById('langToggle').addEventListener('click', (e) => {
    lang = lang === 'zh' ? 'en' : 'zh';
    e.currentTarget.textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === 'en' ? (i18nEn[k] || el.textContent) : (zhCache.get(k) || el.textContent);
    });
  });

  const revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14 });
    revealNodes.forEach((el) => io.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  }
})();
