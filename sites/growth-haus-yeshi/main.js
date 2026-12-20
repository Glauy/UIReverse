(() => {
  const cases = [
    {
      handle: '@taoye.clay',
      subTag: { zh: '手工陶瓷 · 杭州', en: 'Handcrafted Ceramics · Hangzhou' },
      likes: { zh: '12,480 赞', en: '12,480 likes' },
      pill: { zh: '单场 1.2K → 4.8W 曝光', en: '1.2K → 48K Reach / Weekend' },
      quote: {
        zh: '“把桌面全部垫高二十公分并加上 ¥48 小杯试买区之后，三天市集营业额顶以前一整季，连买手店都主动来约寄卖。”',
        en: '“Raising table tiers 20cm and adding a ¥48 starter tasting bar made three weekend days beat our entire previous quarter.”'
      },
      img: '/src/assets/images/yeshi_booth_ceramic_1797420875871.jpg',
      kpiA: '38.4万',
      kpiB: '+412%',
      kpiC: '¥46,800'
    },
    {
      handle: '@manhuo.bake',
      subTag: { zh: '天然酵母 · 上海', en: 'Sourdough Bakery · Shanghai' },
      likes: { zh: '9,840 赞', en: '9,840 likes' },
      pill: { zh: '下午 4 点提前全部售罄', en: 'Sold Out Before 4 PM Daily' },
      quote: {
        zh: '“重画了天然酵母海报与两件组合折扣标签后，回头客每周专程坐地铁跑来市集找我们订周卡。”',
        en: '“Redesigning our menu placard and two-piece bundle tags turned casual passersby into weekly subway regulars.”'
      },
      img: '/src/assets/images/yeshi_booth_bakery_1797420875843.jpg',
      kpiA: '29.6万',
      kpiB: '+285%',
      kpiC: '¥34,200'
    },
    {
      handle: '@shanwu.scent',
      subTag: { zh: '草本线香 · 成都', en: 'Botanical Incense · Chengdu' },
      likes: { zh: '15,920 赞', en: '15,920 likes' },
      pill: { zh: '获邀入驻商场正中庭快闪', en: 'Invited to Atrium Flagship Pop-Up' },
      quote: {
        zh: '“原本只敢租角落小摊，做完品牌视觉系统包后，商场策展团队直接发来了主中庭联名邀约。”',
        en: '“Once our oak table kit and scent strips clicked into place, the mall curator invited us straight into the main atrium.”'
      },
      img: '/src/assets/images/yeshi_fragrance_booth_1797420917090.jpg',
      kpiA: '52.1万',
      kpiB: '+530%',
      kpiC: '¥61,900'
    }
  ];

  const articles = [
    {
      title: { zh: '黄金三秒原则：为什么 80% 的路人看完你摊位桌面扭头就走？', en: 'The 3-Second Booth Rule: Why Passersby Glance and Walk Away' },
      body: {
        zh: '绝大多数初次出摊主理人会把商品像棋盘一样平铺在桌布上。行人的平视视角只会扫到桌面正后方的竖向空间。通过「底层铺垫高差箱 + 中央 ¥48 体验钩子 + 右侧扫码取试用包」三段结构，停步询问率通常会在首场提升 2.4 倍以上。',
        en: 'Most new stallholders lay everything flat on the tablecloth. Eye-level pedestrians only process vertical focal anchors. Combining a 20cm riser rack, a tactile ¥48 entry item, and a clear scannable story card raises stop-and-chat rates over 2.4x.'
      }
    },
    {
      title: { zh: '不用硬推二维码：让顾客主动扫码加群的三张小卡片', en: 'Stop Begging for Scans: 3 Tactile Insert Cards Customers Keep' },
      body: {
        zh: '在收款码旁边直接写「加微信进群」已经失去效力。改成放一张随袋赠送的《养护手卡》或《下周限量口味预约码》，并标明只有群里公开城市快闪坐标，加群转化率会从 8% 飙升至 41%。',
        en: 'Replacing generic QR signs with a take-home Care Card that unlocks next week’s pop-up drop route boosts repeat-group opt-ins from 8% to 41%.'
      }
    },
    {
      title: { zh: '如何在两米桌面上排布「百元内引流品 + 高利润主推款」', en: 'Balancing ¥48 Entry Hooks and High-Margin Hero Pieces on a 2m Table' },
      body: {
        zh: '不要把全部库存摆上桌！桌面只放占预算 20% 的高频畅销款与高利润礼盒陈列，其余补货放在桌裙下方便随时取用。视觉清爽留白越大，整摊的品质感与议价空间越高。',
        en: 'Never crowd your whole inventory on top. Display 20% hero sets with calm breathing space while keeping backstock tucked neatly below.'
      }
    }
  ];

  const i18nEn = {
    brand: 'YEAH! CAMP',
    nav_method: 'Method',
    nav_cases: 'Receipts',
    nav_mentor: 'About Lin Yu',
    nav_blog: 'Notes',
    nav_faq: 'FAQs',
    nav_guide: 'Free Guide',
    nav_cta: 'Book 1:1 Audit',
    hero_role: 'Lin Yu · Independent Pop-Up Visual Director',
    hero_slot: 'Booking Q4 2026',
    hero_big: 'POPUP',
    hero_lead: 'Helping indie makers, bakeries & ceramic studios turn 2-meter market booths into sold-out community magnets.',
    hero_cta: 'Launch Your Booth',
    hero_meet: 'Meet Lin Yu',
    orbit_a: '+38% Repeat Sales',
    orbit_b: 'Booth Flow',
    orbit_c: '+180K Reach',
    speech: '“Are there any joint pop-up camp slots left for next month?”',
    chest_word: 'faster.',
    hero_proof: '1,400+ independent booth curators mentored across 42 cities.',
    stat_1: 'Real foot-traffic tags and organic social impressions earned across weekend fairs.',
    stat_2: 'Indie brands thriving after restructuring pricing ladders and visual height.',
    stat_3: 'Verified weekend booth & atrium pop-up sales generated across our cohorts.',
    prob_eyebrow: 'THE REAL PROBLEM',
    prob_a: 'SETTING UP AT DAWN AND STILL',
    prob_b: 'Invisible',
    prob_copy: "You don't lack good craft, and traffic isn't broken. You're missing a repeatable visual focal plinth, tasting hook, and repeat-buyer loop.",
    q1_t: '“Visitors say it looks cute, ask the price, and walk away.”',
    q1_d: 'Missing a clear ¥38–¥68 low-friction entry SKU tier.',
    q2_t: '“Long day in the sun, only added six new repeat buyers.”',
    q2_d: 'Payment code at the edge with zero physical take-home loop.',
    q3_t: '“Our table blends straight into every craft stall beside us.”',
    q3_d: 'Lacking a 3-meter signature focal plinth & clean hero backdrop.',
    meth_eyebrow: 'THE FIX → 4-STEP SYSTEM',
    meth_a: 'YEAH!',
    meth_b: '4-Step Method',
    meth_sub: 'No more guessing where to stand or what sells. One tactile system reused at every city fair.',
    m1_t: 'Anchor Focus',
    m1_d: 'Distill a bold hero silhouette plus a three-step pricing ladder buyers grasp instantly.',
    m2_t: 'Build Elevation',
    m2_d: 'Trade flat tablecloth clutter for staggered timber risers and crisp menu typography.',
    m3_t: '15s Stop Hook',
    m3_d: 'Create a natural scent or tasting ritual that starts warm human conversations.',
    m4_t: 'Pocket Loop',
    m4_d: 'Tuck next-city route stamps inside every paper bag to turn buyers into regulars.',
    mentor_b1: '7 Years Urban Fair Curation',
    mentor_b2: '190+ Packed Pop-Ups Launched',
    mentor_tag: 'MEET YOUR CURATOR MENTOR',
    mentor_hi: "HI, I'M",
    mentor_name: 'Lin Yu',
    mentor_bio: 'Seven years curating 190+ urban pop-ups across China—turning quiet corner tables into packed lines.',
    mentor_cta: 'Book Intro Call',
    ms_1: 'Offline Visual Curation',
    ms_2: 'Cities Popped Up',
    ms_3: '600+ Founder Reviews',
    work_title: 'WORK WITH US',
    work_lead: 'Start with a focused one-off teardown or go all in with 90 days of mentorship. Every track ships with an actionable stall blueprint.',
    p3_tag: 'Flagship 1:1 Track',
    p3_title_a: '90-Day 1:1',
    p3_title_b: 'Mentorship',
    p3_desc: 'Three months building together—fixing your visual booth flow, tiered pricing hooks, and mall atrium introductions.',
    p3_cta: 'Apply for a Spot',
    p3_1: 'Full visual setup, pricing ladder & repeat-loop build',
    p3_2: 'Before-and-after weekend booth teardown feedback',
    p3_3: 'Custom starter SKU tags & take-home story card source files',
    p3_4: 'Priority intros to flagship atrium pop-up curators',
    p3_5: 'Direct weekday voice notes on pricing and layout tweaks',
    p3_split: 'Or 3x ¥4,300 · Application only',
    single_heading: 'Or book a single service',
    p1_title: 'Booth Visual Audit',
    p1_kick: 'Fix why passersby walk past',
    p1_desc: 'Recorded teardown of your booth traffic blind spots, pricing tags, and a 1:1 table layout sketch.',
    p1_c1: '45-min teardown',
    p1_c2: 'Layout sketch PDF',
    p1_c3: '5-day delivery',
    p2_title: 'Pricing & Hook Sprint',
    p2_kick: '90 days mapped in one session',
    p2_desc: 'Script your 15-second tasting/scent hook and lock festive bundle margins with take-home QR cards.',
    p2_c1: '60-min live',
    p2_c2: 'Pricing ladder',
    p2_c3: 'Insert templates',
    p4_title: 'Pop-Up Space Direction',
    p4_kick: 'Full atrium pop-up curation',
    p4_desc: 'Bespoke fabrication, queue photo backdrop and opening-day creator curation for full-store pop-ups.',
    p4_c1: 'Full fixtures',
    p4_c2: 'Photo anchors',
    p4_c3: 'Creator invites',
    p4_price: 'Custom',
    single_btn: 'Book Track →',
    arch_title: 'Not sure which fits?',
    arch_sub: 'Start with a free 15-min diagnostic call before booking.',
    arch_cta: 'Book Free Intro',
    case_h2a: 'RECEIPTS, NOT',
    case_h2b: 'promises',
    kpi_a: 'Foot Reach',
    kpi_b: 'Repeat List',
    kpi_c: 'Weekend Sales',
    dm_a: 'STRAIGHT FROM THE',
    dm_b: 'Booth Chats',
    dm_live: 'Active now',
    dm1_1: 'Every single tea cup sold out before 2 PM today! 😭',
    dm1_2: 'Moving the sample tray to the right edge doubled stop rate.',
    dm1_3: 'Drop your pre-order QR card at center table tonight! 🔥',
    dm2_1: 'Finally zero leftover loaves at pack-up time 👍',
    dm2_2: 'That 5 PM two-item bundle tag worked like magic.',
    dm2_3: 'Structure + price tiers working together seamlessly!',
    dm3_1: 'Booked into the central park art festival main line!',
    dm3_2: 'Curators loved our stacked oak & paper booth mockup.',
    dm3_3: 'Quote 30% higher on your next joint fair—you earned it ❤️',
    dm4_1: 'First weekend over ¥26K in stall sales 🤯',
    dm4_2: 'Those staggered oak risers stopped every camera.',
    dm4_3: 'Lock that layout as your signature fair blueprint!',
    lead_tag: 'Free Download',
    lead_h2: '50 High-Converting Market Booth Layouts',
    lead_p: 'Includes 1:1 2-meter floorplans, ¥48 hook stickers, and atrium pitch templates.',
    lead_ph: 'Enter email for PDF guide',
    lead_btn: 'Send Me',
    faq_h2: 'FAQs',
    f1_q: 'Can I join if I only do weekend stalls with no brick-and-mortar shop?',
    f1_a: 'Yes! Over 70% of our curators joined before hitting ¥5K/month. With one solid craft or flavor line, we build your repeat-buyer engine.',
    f2_q: 'How is this different from generic design moodboard courses?',
    f2_a: 'No generic slides. We map your exact table dimensions, warm lighting plan, and margin bundles—and review your real stall receipts.',
    f3_q: 'Does it work outside Beijing and Shanghai?',
    f3_a: 'Our 1,400+ founders thrive across 42 cities from Chengdu to Xiamen using low-cost modular display setups.',
    f4_q: 'What if I hate hard-selling in person?',
    f4_a: 'Great booth visual hooks and calm 15-second tasting rituals let products sell naturally without pushy pitches.',
    blog_a: 'FREE GAME,',
    blog_b: 'Weekly Notes',
    blog_all: 'View All Notes',
    b0_t: 'The 3-Second Booth Rule: Why Passersby Glance and Walk Away',
    b1_t: 'Stop Begging for Scans: 3 Tactile Insert Cards Customers Keep',
    b2_t: 'Balancing ¥48 Entry Hooks and High-Margin Hero Pieces on a 2m Table',
    fin_badge: 'Now Booking · 4 Slots This Month',
    fin_h2: 'Ready to turn your next weekend pop-up into a packed line?',
    fin_cta1: 'Book 1:1 Audit',
    fin_cta2: 'Apply for Mentorship',
    ft_bio: 'Pop-up visual curation, booth pricing ladders, and community repeat engines.',
    ft_c1: 'Explore',
    ft_c2: 'Hubs',
    ft_c3: 'Contact'
  };

  let lang = 'zh';
  const zhCache = new Map();
  document.querySelectorAll('[data-i18n]').forEach((el) => zhCache.set(el.dataset.i18n, el.textContent));

  let activeCase = 0;

  function renderCase(idx) {
    activeCase = (idx + cases.length) % cases.length;
    const item = cases[activeCase];
    document.querySelectorAll('.ys-case-tab').forEach((btn, i) => btn.classList.toggle('is-active', i === activeCase));
    document.getElementById('caseImg').src = item.img;
    document.getElementById('caseAvatar').src = item.img;
    document.getElementById('caseHandle').textContent = item.handle;
    document.getElementById('caseSubTag').textContent = item.subTag[lang];
    document.getElementById('caseLikes').textContent = item.likes[lang];
    document.getElementById('casePill').textContent = item.pill[lang];
    document.getElementById('caseQuote').textContent = item.quote[lang];
    document.getElementById('kpiA').textContent = item.kpiA;
    document.getElementById('kpiB').textContent = item.kpiB;
    document.getElementById('kpiC').textContent = item.kpiC;
  }

  document.querySelectorAll('.ys-case-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderCase(Number(btn.dataset.case)));
  });
  document.getElementById('casePrev').addEventListener('click', () => renderCase(activeCase - 1));
  document.getElementById('caseNext').addEventListener('click', () => renderCase(activeCase + 1));

  // FAQ accordion
  document.querySelectorAll('.ys-faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.ys-faq-item');
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.ys-faq-item').forEach((n) => {
        n.classList.remove('is-open');
        n.querySelector('.ys-faq-icon').textContent = '+';
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        item.querySelector('.ys-faq-icon').textContent = '×';
      }
    });
  });

  // Lead magnet form
  document.getElementById('leadForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('leadEmail').value.trim();
    if (!email) return;
    document.getElementById('leadMsg').textContent =
      lang === 'zh'
        ? `✓ 《50 套线下市集高转化陈列指南》PDF 已排期发送至 ${email}`
        : `✓ Field guide PDF queued for ${email}`;
    e.target.reset();
  });

  // Modal helpers
  const modal = document.getElementById('ysModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openBookingModal(planLabel) {
    modalTitle.textContent = lang === 'zh' ? `预约：${planLabel}` : `Book: ${planLabel}`;
    modalBody.innerHTML = `
      <form id="modalBookForm" style="display:grid;gap:12px;">
        <input type="text" required placeholder="${lang === 'zh' ? '主理人或品牌名' : 'Studio / Maker Name'}" style="padding:12px 14px;border:2px solid #1a1915;border-radius:12px;font-size:0.95rem;" />
        <input type="text" required placeholder="${lang === 'zh' ? '所在城市 & 品类（如：杭州·手工陶瓷）' : 'City & Craft (e.g. Ceramics)'}" style="padding:12px 14px;border:2px solid #1a1915;border-radius:12px;font-size:0.95rem;" />
        <input type="text" required placeholder="${lang === 'zh' ? '微信号 / 联系邮箱' : 'WeChat ID or Email'}" style="padding:12px 14px;border:2px solid #1a1915;border-radius:12px;font-size:0.95rem;" />
        <button type="submit" class="ys-oval-cta" style="margin-top:6px;">${lang === 'zh' ? '提交并锁定 1v1 档期' : 'Confirm Slot Request'}</button>
      </form>
      <p id="modalFormDone" style="margin:12px 0 0;color:#196b45;font-weight:800;font-size:0.88rem;"></p>
    `;
    modal.classList.add('is-open');
    document.getElementById('modalBookForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      document.getElementById('modalFormDone').textContent =
        lang === 'zh'
          ? '✓ 已登记，林屿团队将在 24 小时内发送空闲视频会议时段与铺陈自查表。'
          : '✓ Request locked! Expect 3 calendar windows within 24 hours.';
    });
  }

  document.getElementById('bookHeroBtn').addEventListener('click', () => openBookingModal(lang === 'zh' ? '1v1 摊位诊断' : '1:1 Booth Audit'));
  document.getElementById('mentorBookBtn').addEventListener('click', () => openBookingModal(lang === 'zh' ? '林屿档期沟通' : 'Lin Yu Intro Call'));
  document.querySelectorAll('.ys-book-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.plan));
  });

  document.querySelectorAll('.ys-article-card').forEach((card) => {
    card.addEventListener('click', () => {
      const a = articles[Number(card.dataset.article)];
      modalTitle.textContent = a.title[lang];
      modalBody.innerHTML = `<p style="font-size:0.98rem;line-height:1.7;color:#4a443a;margin:0 0 18px;">${a.body[lang]}</p><button type="button" class="ys-cta-dark" id="modalDismiss">${lang === 'zh' ? '收好笔记' : 'Got It'}</button>`;
      modal.classList.add('is-open');
      document.getElementById('modalDismiss').addEventListener('click', () => modal.classList.remove('is-open'));
    });
  });

  document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('is-open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });

  // Bilingual switch
  document.getElementById('langToggle').addEventListener('click', (e) => {
    lang = lang === 'zh' ? 'en' : 'zh';
    e.currentTarget.textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = lang === 'en' ? (i18nEn[key] || el.textContent) : (zhCache.get(key) || el.textContent);
    });
    const phEl = document.getElementById('leadEmail');
    if (phEl) phEl.placeholder = lang === 'en' ? i18nEn.lead_ph : '输入邮箱地址接收 PDF';
    renderCase(activeCase);
  });

  // Scroll-reactive IntersectionObserver reveals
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
