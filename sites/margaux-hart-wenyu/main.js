(() => {
  const quotes = [
    {
      text: {
        zh: '“第一次，整个精品酒店大厅一推开门就有属于自己的性格。连离店的客人都拿着名片跑来问同款雪松线香能不能买回家。”',
        en: '“For the first time, guests recognized our lobby silhouette the moment doors opened—asking to pack the cedarwood incense home.”'
      },
      author: { zh: '顾清晏 · 栖木山房创始人', en: 'Qingyan Gu · Founder, Qimu Retreat' },
      role: { zh: '空间气味全案客户', en: '1:1 Spatial Olfactory Client' }
    },
    {
      text: {
        zh: '“更换掉原先商场同款香氛并重构灯光色温后，客人在买手店内的停留试穿时间整整多出将近一倍。”',
        en: '“Replacing our generic mall diffuser with cold cypress notes nearly doubled how long collectors browse inside our showroom.”'
      },
      author: { zh: '林致远 · 素白买手空间主理人', en: 'Zhiyuan Lin · Director, Subai Select' },
      role: { zh: '东方植萃嗅觉营成员', en: 'Boutique Architecture Partner' }
    },
    {
      text: {
        zh: '“秋季发售的联名空间蜡烛和扩香礼盒两周全部清仓，这成了我们茶室目前毛利率最高的一条产品线。”',
        en: '“Our autumn signature candle line curated with Atelier Shen sold out in fourteen days—now our highest-margin retail pillar.”'
      },
      author: { zh: '沈安然 · 言几茶室联合创始人', en: 'Anran Shen · Co-founder, Yanji Tea' },
      role: { zh: '品牌气味定义日客户', en: 'VIP Scent Day Client' }
    }
  ];

  let lang = 'zh';
  let activeDot = 0;

  function setQuote(idx) {
    activeDot = idx;
    const item = quotes[idx];
    document.getElementById('cardQuote').textContent = item.text[lang];
    document.getElementById('cardAuthor').textContent = item.author[lang];
    document.getElementById('cardRole').textContent = item.role[lang];
    document.querySelectorAll('.wy-dot').forEach((d, i) => d.classList.toggle('is-active', i === idx));
  }

  document.querySelectorAll('.wy-dot').forEach((dot) => {
    dot.addEventListener('click', () => setQuote(Number(dot.dataset.idx)));
  });

  // Hero Counter Alternating Stat Rotation (like Reference 01/02 swap)
  const stat0 = document.getElementById('heroStat0');
  const stat1 = document.getElementById('heroStat1');
  if (stat0 && stat1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let showFirst = true;
    setInterval(() => {
      showFirst = !showFirst;
      stat0.classList.toggle('is-active', showFirst);
      stat1.classList.toggle('is-active', !showFirst);
    }, 3600);
  }

  // Gentle Podcast Chime via Web Audio API
  let audioCtx = null;
  document.getElementById('podPlayBtn').addEventListener('click', (e) => {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      [293.66, 369.99, 440].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 1.15);
      });
    } catch (_) {}
    e.currentTarget.textContent = lang === 'zh' ? '♪ 正在播映第 42 期导聆...' : '♪ Playing Ep. 42 Preview...';
  });

  // Modal triggers
  const modal = document.getElementById('wyModal');
  const mTitle = document.getElementById('wyModalTitle');
  const mDone = document.getElementById('wyDone');

  window.__openWenyuModal = (title) => {
    mTitle.textContent = title;
    mDone.textContent = '';
    modal.classList.add('is-open');
  };

  document.getElementById('bookTopBtn').addEventListener('click', () => window.__openWenyuModal(lang === 'zh' ? '预约私享气味咨询' : 'Book Olfactory Consultation'));
  document.getElementById('bioBookBtn').addEventListener('click', () => window.__openWenyuModal(lang === 'zh' ? '安福路实验室约访' : 'Book Anfu Rd. Atelier Visit'));
  document.querySelectorAll('.wy-book-plan').forEach((b) => {
    b.addEventListener('click', (ev) => {
      ev.preventDefault();
      window.__openWenyuModal(b.dataset.plan);
    });
  });

  document.getElementById('wyClose').addEventListener('click', () => modal.classList.remove('is-open'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });

  document.getElementById('wyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    mDone.textContent = lang === 'zh' ? '✓ 预约已收悉，知微助理将在今日内附上安福路采样日历。' : '✓ Inquiry received. Our studio will share tasting slots today.';
    e.target.reset();
  });

  const wbForm = document.getElementById('wyWbForm');
  if (wbForm) {
    wbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wbName').value.trim();
      document.getElementById('wbDone').textContent = lang === 'zh'
        ? `✓ 气味手账已送出至 ${name} 的邮箱，祝周末愉快！`
        : `✓ Workbook sent! Enjoy the olfactory notes, ${name}.`;
      wbForm.reset();
    });
  }

  document.getElementById('wyNewsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const em = document.getElementById('wyEmail').value.trim();
    document.getElementById('wyNewsDone').textContent = lang === 'zh' ? `✓ 周日气味通讯已订阅：${em}` : `✓ Sunday letters confirmed for ${em}`;
    e.target.reset();
  });

  const i18nEn = {
    nav_about: 'ABOUT ME',
    nav_work: 'WORK WITH ME',
    nav_method: 'METHOD',
    nav_cases: 'SPACES',
    nav_cta: 'Book a call',
    hero_title: 'Atelier Shen',
    hero_avail: '|||||| Available for work - Dec 2026',
    hero_loc: '◌ Based in Shanghai · Anfu Rd',
    hero_pitch: 'Olfactory & light direction for venues ready to be remembered, booked and felt.',
    hero_cta: 'Work with me',
    hero_script: 'scent speaks first',
    hero_stat: '120+ spaces curated since 2018',
    hero_stat_2: '480K guests walking through our rooms yearly',
    tk_1: 'Signature Program',
    tk_2: 'Scent Notes Podcast',
    tk_3: 'Spatial Curation',
    tk_4: 'Brand Partnerships',
    tk_5: '1:1 Residency',
    tk_6: 'Seasonal Archive',
    st_1: "The trouble isn't your ",
    st_2: 'interior',
    st_3: '.',
    st_sub: "It's that your venue doesn't hold an unmistakable air yet—and stone alone falls flat. Olfactory clarity turns passersby into regulars.",
    fix_label: 'What I fix',
    fix_copy: 'You need to become the scent a guest remembers three steps before the doorway opens.',
    fix_credit: 'Curated by Atelier Shen ·',
    fix_brand: 'Shen Zhiwei',
    fix_role: '· Olfactory & Light Director',
    bio_hi: "Hey, I'm Zhiwei",
    bio_h2_a: 'Founder, nose & your quietest ',
    bio_h2_b: 'director',
    bio_p1: 'Six years ago I was designing architectural shadows when a century-old tea house taught me that memory lives longer in wet cedar steam than Italian travertine.',
    bio_p2: 'Today Atelier Shen crafts botanical accords and concealed micro-diffusion systems for 120+ boutique hotels, galleries and select shops—turning quiet rooms unforgettable.',
    bio_cta: 'Read full story & book',
    of_h2: 'Work with me',
    of_sub: "Let's work together",
    o1_eye: '1 day · On-site or remote',
    o1_t: 'VIP Scent Day',
    o1_d: 'We map your airflow, light zones and visitor path, leaving you with three live trial vials.',
    o1_cta: 'Book your day',
    o2_eye: '12 weeks · Collective',
    o2_t: 'Botanical Collective',
    o2_d: 'Weekly live compounding sessions and vessel direction to launch your flagship home line.',
    o2_cta: 'View program',
    o3_eye: 'Self-paced · Monthly',
    o3_t: 'Seasonal Dispatch',
    o3_d: 'Monthly botanical hydrosol vials, blotter cards and architectural lighting notes mailed on the 1st.',
    o3_cta: 'Start today',
    fl_h2: '1:1 Residency',
    fl_sub: "Let's do this, quietly",
    fl_lead: 'Not your average consultant. Six months of private spatial direction built around your house.',
    fl_p: 'We meet every two weeks for live scent trials, reviewing concealed diffuser specs, seasonal accord rotations and retail candle margins.',
    fl_term: '/ 6 months · or 2 × ¥26,000',
    fl_cta: 'Apply for 1:1',
    fl_note: '3 residences per quarter',
    val_top: 'you get',
    val_a: "You'll get ",
    val_ring: 'direct access',
    val_b: ' to bespoke compounding, feedback and micro-diffusion guidance every step of the way—no synthetic chemical sprays.',
    val_foot: "Every house smells distinct. Here's what never changes.",
    val_bot: 'it all',
    meth_a: 'Olfactory System',
    st1_t: 'Clarify',
    st1_d: 'Measure timber humidity, HVAC return airflow & spatial silence before drafting a note.',
    st2_t: 'Craft',
    st2_d: 'Cold-distill Yunnan fir, aged citrus peel and dark vetiver free of synthetic lift.',
    st3_t: 'Diffuse',
    st3_d: 'Conceal micro-nebulizers inside plinth seams so notes follow footfall silently.',
    st4_t: 'Compound',
    st4_d: 'Translate architectural air notes into collectible vessels & pocket oils guests take home.',
    res_h2: 'Venues that stopped blending in and started staying memorable',
    res_sub: 'the proof, framed',
    pod_h2: 'Listen to the podcast',
    pod_btn: 'View episode 42',
    pod_script: "it's free, quietly",
    wb_h2: 'Find your spatial scent in one weekend',
    wb_p: '22 pages of airflow sketches, accord notes and the architectural pillar map our venues start with.',
    wb_name_l: 'Full name*',
    wb_mail_l: 'Email*',
    wb_btn: 'Send me the workbook',
    wb_proof: 'Joined by 38,000+ venue founders. Unsubscribe anytime.',
    cor_h2: 'Come say hi',
    ft_script: 'Stay close',
    ft_sub: 'Sunday letters on spatial scent, light and slow craft.',
    ft_explore: 'Explore',
    ft_visit: 'Social'
  };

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
    const mail = document.getElementById('wyEmail');
    if (mail) mail.placeholder = lang === 'en' ? 'Enter your email address' : '输入你的订阅邮箱';
    const wbName = document.getElementById('wbName');
    if (wbName) wbName.placeholder = lang === 'en' ? 'Enter your full name' : '输入你的名字';
    const wbEmail = document.getElementById('wbEmail');
    if (wbEmail) wbEmail.placeholder = lang === 'en' ? 'hello@yourhouse.com' : 'hello@atelier.cn';
    setQuote(activeDot);
  });

  // Scroll choreography: staggered editorial reveals & multi-stroke SVG ellipse draw-on
  const revealEls = document.querySelectorAll('[data-reveal]');
  const ovalMark = document.getElementById('wyOvalMark');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          if (entry.target === ovalMark || entry.target.contains(ovalMark)) {
            setTimeout(() => ovalMark && ovalMark.classList.add('is-drawn'), 220);
          }
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => revObs.observe(el));
    if (ovalMark) revObs.observe(ovalMark);
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    if (ovalMark) ovalMark.classList.add('is-drawn');
  }
})();
