/* ==========================================================================
   STOKED 蒸屿 — Interactive Runtime (Zero Dependencies)
   ========================================================================== */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ---------- Toast ----------
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // ---------- Mobile Menu Toggle ----------
  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Scroll-Lit Value Stack (01–05) ----------
  const reasonPills = $$('#reasonStack .reason-pill');
  const storyBand = $('#story');
  function updateReasonLit() {
    if (!storyBand || !reasonPills.length) return;
    const rect = storyBand.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    // Progress from 0 when section top reaches 85% vh to 1 when bottom hits 55% vh
    const start = vh * 0.85;
    const end = -Math.max(120, rect.height - vh * 0.65);
    const ratio = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    const litCount = Math.max(1, Math.min(reasonPills.length, Math.ceil(ratio * reasonPills.length)));
    reasonPills.forEach((pill, idx) => {
      pill.classList.toggle('lit', idx < litCount);
    });
  }
  window.addEventListener('scroll', updateReasonLit, { passive: true });
  window.addEventListener('resize', updateReasonLit);
  updateReasonLit();

  // ---------- Frosted Testimonial Carousel ----------
  const testimonials = [
    {
      img: '/src/assets/images/shiying_courtyard_portrait_a_1796924344404.jpg',
      zh: '“周五下班把电脑锁进柜子，三轮热蒸加冰浴之后整周的肩颈僵硬全散了。更难得的是池边每个人都在认真听风声、聊真话。”',
      en: '“Locking my laptop away on Friday evening and running three hot-cold rounds melts an entire week of tension. Nobody scrolls by the firepit—everyone actually talks.”',
      nameZh: '林乔', nameEn: 'Qiao Lin',
      roleZh: '建筑设计师 · 暮色常驻会员', roleEn: 'Architect · Twilight Resident',
    },
    {
      img: '/src/assets/images/keygrid_founder_profile_1797614019895.jpg',
      zh: '“半马长距离训练后第二天来晨光炉泡两轮 4°C 紫铜冰池，双腿恢复速度快得离谱，已经变成我每周日的固定课表。”',
      en: '“Two dips in the 4°C copper plunge after my Sunday long run cut soreness in half. It has quietly become the anchor of my training week.”',
      nameZh: '周晏', nameEn: 'Yan Zhou',
      roleZh: '跑团领跑 · 晨光卡会员', roleEn: 'Run Club Pacer · Morning Pass',
    },
    {
      img: '/src/assets/images/liangwu_apron_artisan_1797262100119.jpg',
      zh: '“最喜欢亚麻浴巾和雪松草本皂的干净气味。没有推销，没有喧闹的音乐，下雨天坐在玻璃桶里看水汽升起来特别治愈。”',
      en: '“No upsells, no booming playlists—just crisp linen towels, cedar soap, and steam curling past the glass barrel while it rains outside.”',
      nameZh: '苏禾', nameEn: 'He Su',
      roleZh: '独立陶艺师 · 主理人会籍', roleEn: 'Ceramicist · Host Member',
    },
  ];
  let qIdx = 0;
  let currentLang = 'zh';
  function renderQuote() {
    const item = testimonials[qIdx];
    const imgEl = $('#qgImg');
    const txtEl = $('#qgText');
    const nameEl = $('#qgName');
    const roleEl = $('#qgRole');
    const idxEl = $('#qgIndex');
    if (imgEl) imgEl.src = item.img;
    if (txtEl) txtEl.textContent = currentLang === 'zh' ? item.zh : item.en;
    if (nameEl) nameEl.textContent = currentLang === 'zh' ? item.nameZh : item.nameEn;
    if (roleEl) roleEl.textContent = currentLang === 'zh' ? item.roleZh : item.roleEn;
    if (idxEl) idxEl.textContent = `0${qIdx + 1} / 0${testimonials.length}`;
  }
  $('#qgPrev')?.addEventListener('click', () => {
    qIdx = (qIdx - 1 + testimonials.length) % testimonials.length;
    renderQuote();
  });
  $('#qgNext')?.addEventListener('click', () => {
    qIdx = (qIdx + 1) % testimonials.length;
    renderQuote();
  });

  // ---------- Membership Billing Toggle ----------
  let billingMode = 'monthly';
  const billBtns = $$('.bill-btn');
  const tierPrices = $$('.tp-num');
  billBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      billingMode = btn.dataset.billing === 'quarterly' ? 'quarterly' : 'monthly';
      billBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tierPrices.forEach((el) => {
        el.textContent = billingMode === 'quarterly' ? el.dataset.quarter : el.dataset.month;
      });
      showToast(
        currentLang === 'zh'
          ? billingMode === 'quarterly' ? '已切换至季付 85 折月均价' : '已切换至按月灵活付费'
          : billingMode === 'quarterly' ? 'Switched to quarterly (-15%)' : 'Switched to monthly billing'
      );
    });
  });

  // ---------- FAQ Accordion (Detached Chartreuse Buttons) ----------
  const faqItems = $$('.faq-item');
  function toggleFaq(item) {
    const isOpen = item.classList.contains('open');
    faqItems.forEach((other) => {
      other.classList.remove('open');
      $('.faq-box', other)?.setAttribute('aria-expanded', 'false');
      const b = $('.faq-btn', other);
      if (b) b.textContent = '+';
    });
    if (!isOpen) {
      item.classList.add('open');
      $('.faq-box', item)?.setAttribute('aria-expanded', 'true');
      const b = $('.faq-btn', item);
      if (b) b.textContent = '−';
    }
  }
  faqItems.forEach((item) => {
    $('.faq-box', item)?.addEventListener('click', () => toggleFaq(item));
    $('.faq-btn', item)?.addEventListener('click', () => toggleFaq(item));
    $('.faq-box', item)?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFaq(item);
      }
    });
  });

  // ---------- Interactive Booking Drawer ----------
  const drawer = $('#bookingDrawer');
  const drClose = $('#drClose');
  const drPassName = $('#drPassName');
  const drTotal = $('#drTotal');
  const drError = $('#drError');
  const drSuccess = $('#drSuccess');
  const drSuccessDetail = $('#drSuccessDetail');
  const drConfirm = $('#drConfirm');
  const qtyVal = $('#qtyVal');
  const drName = $('#drName');
  const drPhone = $('#drPhone');

  let bookingState = {
    passLabel: '单次热浴票',
    unitPrice: 168,
    qty: 1,
    date: '今天 · 周五',
    slot: '16:00 落日炉',
    isMembership: false,
  };

  function updateBookingTotal() {
    if (!drTotal) return;
    const total = bookingState.unitPrice * bookingState.qty;
    drTotal.textContent = `¥${total.toLocaleString('en-US')}`;
    if (qtyVal) qtyVal.textContent = String(bookingState.qty);
  }

  function openBooking({ key, label, price }) {
    const isMember = String(key || '').startsWith('tier-');
    let finalPrice = Number(price) || 168;
    if (isMember && billingMode === 'quarterly') {
      finalPrice = Math.round(finalPrice * 0.85);
    }
    bookingState.passLabel = label || '单次热浴票';
    bookingState.unitPrice = finalPrice;
    bookingState.qty = 1;
    bookingState.isMembership = isMember;

    if (drPassName) {
      drPassName.textContent = isMember && billingMode === 'quarterly'
        ? `${bookingState.passLabel}（季付 85 折月均）`
        : bookingState.passLabel;
    }
    drError?.classList.remove('show');
    drSuccess?.classList.remove('show');
    if (drConfirm) {
      drConfirm.disabled = false;
      drConfirm.style.opacity = '1';
      drConfirm.textContent = currentLang === 'zh' ? '确认预约并锁定时段' : 'Confirm & Hold Slot';
    }
    updateBookingTotal();
    drawer?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeBooking() {
    drawer?.classList.remove('open');
    document.body.style.overflow = '';
  }

  $$('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileNav?.classList.contains('open')) {
        mobileNav.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
      }
      openBooking({
        key: trigger.dataset.openBooking,
        label: trigger.dataset.passLabel,
        price: trigger.dataset.passPrice,
      });
    });
  });

  drClose?.addEventListener('click', closeBooking);
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeBooking();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) closeBooking();
  });

  // Chip pickers
  $$('#drDates .dr-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('#drDates .dr-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      bookingState.date = chip.dataset.val || chip.textContent;
    });
  });
  $$('#drSlots .dr-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('#drSlots .dr-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      bookingState.slot = chip.dataset.val || chip.textContent;
    });
  });

  $('#qtyMinus')?.addEventListener('click', () => {
    bookingState.qty = Math.max(1, bookingState.qty - 1);
    updateBookingTotal();
  });
  $('#qtyPlus')?.addEventListener('click', () => {
    bookingState.qty = Math.min(6, bookingState.qty + 1);
    updateBookingTotal();
  });

  drConfirm?.addEventListener('click', () => {
    const name = (drName?.value || '').trim();
    const phone = (drPhone?.value || '').replace(/\s|-/g, '');
    if (name.length < 1 || !/^1\d{10}$/.test(phone)) {
      drError?.classList.add('show');
      drError.textContent = currentLang === 'zh'
        ? '请填写称呼与有效的 11 位手机号以锁定时段。'
        : 'Enter your name and a valid 11-digit mobile number to hold this slot.';
      return;
    }
    drError?.classList.remove('show');
    const code = `ST-${Math.floor(1000 + Math.random() * 9000)}`;
    if (drSuccessDetail) {
      drSuccessDetail.textContent = currentLang === 'zh'
        ? `${name}，已为您预留「${bookingState.passLabel}」× ${bookingState.qty} 位，时段：${bookingState.date} ${bookingState.slot}。核验码 ${code}（演示流程，无实际扣费）。`
        : `${name}, held ${bookingState.qty} × ${bookingState.passLabel} for ${bookingState.date} ${bookingState.slot}. Code: ${code} (demo flow).`;
    }
    drSuccess?.classList.add('show');
    drConfirm.disabled = true;
    drConfirm.style.opacity = '0.55';
    drConfirm.textContent = currentLang === 'zh' ? '已锁定时段' : 'Slot Held';
    showToast(currentLang === 'zh' ? `预约成功 · 核验码 ${code}` : `Confirmed · Code ${code}`);
  });

  // ---------- Bilingual Toggle (ZH Default / EN) ----------
  const i18n = {
    zh: {
      navStory: '理念', navPasses: '场次票券', navHow: '三步循环', navMember: '常驻会籍', navFaq: '常见问题',
      ctaBookTop1: '预约今日', ctaBookTop2: '热浴席位',
      pc1Top: '4°C 紫铜冰浴', pc1Bot: 'cold plunge',
      pc2Top: '白桦明火', pc4Top: '周三与周五', pc4Band: '19:00 – 22:00', pc4Bot: '暮色夜场',
      pc5Top: '热冷三轮', pc5Bot: '90 min ritual',
      heroH1: '添柴入炉<br /><span class="em-red">跃入冰水</span><br />醒透这一刻',
      heroSub: '隐在杭州西溪湿地边缘的木柴芬兰桑拿与 4°C 紫铜冰浴俱乐部。放下手机，用 90 分钟三轮热冷循环与陌生同频者围炉对谈。',
      ctaHeroBtn: '预约单次热浴票', ctaHeroSub: '¥168 / 90 分钟含亚麻浴巾',
      heroProof: '已有 <b>2,480+</b> 位杭城跑者、建筑师与创作者在此完成首次冰浴',
      storyH2: '不需要又一场应酬<br />只需出透汗的重置',
      r1: '明火白桦蒸汽把体温推至 92°C 的真实松弛',
      r2: '90 秒 4°C 紫铜冰浴唤醒深层多巴胺与清醒',
      r3: '炉区零手机约定，与真实的人面对面围炉交谈',
      r4: '西溪沿岸天然草甸与雪松木栈道的季节光影',
      r5: '不推销私教课，按次购票或随时暂停的清爽规则',
      storyPay1: 'STOKED 蒸屿把这五件事', storyPay2: '收进一张 90 分钟热浴通行证',
      passesHeading: '选择你的这一炉节奏',
      p1Title: '单次热浴票', p1Desc: '90 分钟自由进出主桑拿房、双温冰浴槽与围炉茶歇区。', p1Price: '¥168 / 次',
      p2Title: '暮色围炉夜场', p2Desc: '周三、周五晚间专场，含松针熏香仪式与热红酒果茶。', p2Price: '¥218 / 晚',
      p3Title: '私享木桶包场', p3Desc: '最多 6 位好友独享玻璃全景桶屋与专属紫铜冷泉池。', p3Price: '¥680 / 90分钟',
      p4Title: '晨光错峰 5 次卡', p4Desc: '工作日 07:30 – 13:00 有效，3 个月内灵活核销不浪费。', p4Price: '¥590 / 5次',
      howWord1: '三步', howWord2: '入炉',
      st1H: '更衣与净身', st1T: '把手机锁进雪松柜', st1P: '领取双条厚磅亚麻浴巾、羊毛桑拿帽与草本洗沐备品，温水冲洗后赤脚走上暖木栈道。',
      st2H: '热蒸与冰浸', st2T: '15 分钟 92°C · 90 秒 4°C', st2P: '在芬兰白桦炉火前舒展呼吸，再缓慢沉入活水循环紫铜冰池，现场热疗领队全程轻声引导。',
      st3H: '复温与围炉', st3T: '在篝火边等心率回落', st3P: '披上棉麻浴袍喝一杯现煮姜枣海盐饮，让身体在安静微风里自然复温，再开启下一轮循环。',
      incTitle: '每张通行证均已含 <span>无需另带</span>',
      inc1: '双温活水冰浴池（4°C / 10°C）', inc2: '白桦与雪松原木柴火', inc3: '厚磅亚麻浴巾 × 2', inc4: '隔热羊毛桑拿帽',
      inc5: '现煮海盐电解质草本饮', inc6: '独立热水淋浴与吹风机', inc7: '户外炭火篝火歇脚席', inc8: '热疗领队呼吸引导',
      numH2: '一座越燃越暖的<br />城市户外热浴据点',
      ctaNum1: '体验首次', ctaNum2: '热冷循环',
      stat1Lbl: '累计燃炉场次', stat2Lbl: '会员周均复访',
      memH2: '把每周出汗变成固定仪式', memSub: '所有会籍无绑约年费，随时可按月冻结或顺延一次',
      billMonth: '按月付', billQuarter: '季付 85 折', perMo: '/ 月',
      t1Name: '晨光卡', t1Freq: '4 次', t1Time: '工作日 07:30–14:00', t1Guest: '85 折', t1Locker: '按次提供', tierBtn1: '开通晨光卡',
      t2Name: '全时段常驻', t2Freq: '不限次入场', t2Time: '全周 07:30–22:00', t2Guest: '每月 2 张体验券', t2Locker: '专属亚麻挂袋', tierBtn2: '加入全时段常驻',
      t3Name: '围炉主理人', t3Freq: '全时段 + 1 次包场', t3Time: '含暮色夜场优先席', t3Guest: '每月 4 位同行免票', t3Locker: '定名羊毛帽 + 独立柜', tierBtn3: '申请主理人席位',
      specFreq: '每月次数', specTime: '适用时段', specGuest: '携友折扣', specLocker: '私人储物格',
      faqHeading: '入炉前，你可能想问',
      fq1: '第一次尝试 4°C 冰浴，会太冷或不适应吗？', fa1: '不必勉强跳进最冷的一池。现场常备 10°C 过渡冷泉与 4°C 紫铜主池，热疗领队会先带你做 30 秒腹式慢呼吸，从浸到膝盖开始逐步适应。',
      fq2: '需要自己带泳衣、浴巾或拖鞋吗？', fa2: '只需携带泳衣与换洗贴身衣物。其余包括两条厚磅亚麻浴巾、羊毛桑拿帽、户外防滑拖鞋、草本洗沐备品及吹风机全部免费提供。',
      fq3: '下雨天或冬天，户外桑拿照常开炉吗？', fa3: '照常开炉。雨雪雾气正是芬兰木柴桑拿最有氛围的时刻——主屋与更衣木屋均有全覆盖雨棚，冰池水温全年恒温过滤，篝火区也设有防风篷顶。',
      fq4: '炉区可以拍照或带手机进去吗？', fa4: '为保护所有成员的松弛感与隐私，桑拿房与冰浴池区域执行零手机约定。如需留念，每周五暮色夜场前 15 分钟开放公共景观拍摄。',
      fq5: '临时有事可以改期或取消吗？', fa5: '开炉前 4 小时均可免费改期一次或全额原路退回；常驻会籍如遇出差可随时顺延有效期。',
      closeH2: '今晚就<span class="em-red">升火</span><br />来蒸一场透汗',
      closeSub: '每日 07:30 至 22:00 分时段控流，每炉最多 12 位客人，确保松弛空间。',
      ctaClose1: '预约今日', ctaClose2: '热浴席位', ctaClose3: '预订私享', ctaClose4: '木桶包场',
      footTag: '杭州西溪湿地北缘<br />每日白桦燃炉与活水冰浴',
      footAddr: '西湖区文二西路西溪北岸水杉栈道 14 号',
      footHours: '营业时间：周一至周日 07:30 – 22:00（周二早炉维护）',
      fc1: '体验票券', fc2: '俱乐部', fc3: '联系我们', fcBook: '在线预约',
      footNote: '原型演示站点 · 全部场次数据仅供体验展示',
      drHead: '预约热浴席位', drPassLbl: '已选方案', drDateLbl: '选择日期', drSlotLbl: '选择炉次时段',
      drQtyLbl: '同行人数', drNameLbl: '称呼', drPhoneLbl: '联系手机号（接收炉次码）',
      drTotalLbl: '预估合计', drConfirmBtn: '确认预约并锁定时段',
    },
    en: {
      navStory: 'Story', navPasses: 'Passes', navHow: 'Ritual', navMember: 'Membership', navFaq: 'FAQ',
      ctaBookTop1: 'Book a', ctaBookTop2: 'Session',
      pc1Top: '4°C Plunge', pc1Bot: 'cold plunge',
      pc2Top: 'Birch-Fired Heat', pc4Top: 'Wed & Fri', pc4Band: '19:00 – 22:00', pc4Bot: 'Twilight Social',
      pc5Top: '3-Round Cycle', pc5Bot: '90 min ritual',
      heroH1: 'FIRE UP<br /><span class="em-red">PLUNGE IN</span><br />FEEL ALIVE',
      heroSub: 'A wood-fired Finnish sauna and 4°C copper cold-plunge club on the edge of Hangzhou’s Xixi Wetland. Lock your phone away and spend 90 honest minutes around the stove.',
      ctaHeroBtn: 'Book Drop-In Pass', ctaHeroSub: '¥168 / 90 min incl. linen towels',
      heroProof: '<b>2,480+</b> Hangzhou runners, architects & makers took their first plunge here',
      storyH2: 'You don’t need another dinner.<br />You need a real thermal reset.',
      r1: 'Birch-fired steam pushing cabin heat to a steady 92°C',
      r2: '90 seconds in 4°C copper plunge for crisp focus',
      r3: 'Phone-free hearth where real conversations happen',
      r4: 'Cedar boardwalk light along the wetland edge',
      r5: 'No pushy upsells—drop in or pause any month',
      storyPay1: 'STOKED packs all five', storyPay2: 'into one 90-minute pass',
      passesHeading: 'Pick your heat rhythm',
      p1Title: 'Drop-In Pass', p1Desc: '90 minutes across the main stove, dual-temp plunges, and firepit tea deck.', p1Price: '¥168 / visit',
      p2Title: 'Twilight Social', p2Desc: 'Wed & Fri evening pours featuring pine steam rituals and spiced cider.', p2Price: '¥218 / night',
      p3Title: 'Private Barrel', p3Desc: 'Up to 6 friends share the glass-front barrel sauna and private plunge.', p3Price: '¥680 / 90 min',
      p4Title: 'Morning 5-Pack', p4Desc: 'Valid weekdays 07:30 – 13:00 with a generous 3-month expiry window.', p4Price: '¥590 / 5 visits',
      howWord1: 'HOW IT', howWord2: 'WORKS',
      st1H: 'Rinse & Lock', st1T: 'Phone goes in cedar locker', st1P: 'Grab two heavy linen towels, a wool sauna hat, and cedar soap before stepping barefoot onto the deck.',
      st2H: 'Heat & Plunge', st2T: '15 min 92°C · 90 sec 4°C', st2P: 'Breathe through birch steam, then ease into the filtered copper plunge while hosts calmly pace each round.',
      st3H: 'Warm & Talk', st3T: 'Let your pulse settle by fire', st3P: 'Wrap in linen with warm ginger sea-salt tonic as cool wetland air brings your heart rate gently down.',
      incTitle: 'Every pass already includes <span>nothing extra</span>',
      inc1: 'Dual cold plunges (4°C / 10°C)', inc2: 'Birch & cedar firewood', inc3: '2× heavy linen towels', inc4: 'Wool sauna hat',
      inc5: 'Electrolyte herbal tonic', inc6: 'Hot rain showers & dryers', inc7: 'Outdoor firepit lounge', inc8: 'Guided breath cues',
      numH2: 'A living outdoor<br />thermal club',
      ctaNum1: 'Try your first', ctaNum2: 'hot-cold cycle',
      stat1Lbl: 'Fired sessions', stat2Lbl: 'Avg weekly visits',
      memH2: 'Make the sweat ritual stick', memSub: 'No annual lock-in. Freeze or roll over once per month anytime.',
      billMonth: 'Monthly', billQuarter: 'Quarterly -15%', perMo: '/ mo',
      t1Name: 'Morning Light', t1Freq: '4 visits', t1Time: 'Weekdays 07:30–14:00', t1Guest: '15% off', t1Locker: 'Per visit', tierBtn1: 'Start Morning',
      t2Name: 'All-Access', t2Freq: 'Unlimited', t2Time: 'Daily 07:30–22:00', t2Guest: '2 guest passes', t2Locker: 'Personal linen bag', tierBtn2: 'Join All-Access',
      t3Name: 'Fire Host', t3Freq: 'Unlimited + 1 private', t3Time: 'Priority twilight', t3Guest: '4 guest passes', t3Locker: 'Monogram hat + locker', tierBtn3: 'Apply for Host',
      specFreq: 'Monthly visits', specTime: 'Hours', specGuest: 'Guests', specLocker: 'Storage',
      faqHeading: 'Before you step in',
      fq1: 'Is 4°C cold plunge too intense for beginners?', fa1: 'Start in the 10°C transition pool first. Our host walks you through 30 seconds of slow nasal breathing before easing down.',
      fq2: 'Do I need to bring a towel or sandals?', fa2: 'Just bring swimwear. We supply two heavy linen towels, wool sauna hat, outdoor sandals, herbal wash, and hair dryers.',
      fq3: 'Do you stay open in rain or winter?', fa3: 'Always. Mist and rain are when a wood-fired sauna shines brightest. Covered boardwalks and heated changing rooms keep it cozy.',
      fq4: 'Are phones allowed around the stove?', fa4: 'Never inside the heat or plunge deck. We open a 15-minute twilight photo window before Friday social pours.',
      fq5: 'Can I reschedule or cancel?', fa5: 'Free reschedule or full refund up to 4 hours before your fired slot.',
      closeH2: 'Stoke the <span class="em-red">fire</span><br />tonight',
      closeSub: 'Capped at 12 guests per 90-minute slot from 07:30 to 22:00 daily.',
      ctaClose1: 'Book today’s', ctaClose2: 'hot slot', ctaClose3: 'Reserve', ctaClose4: 'private barrel',
      footTag: 'Xixi Wetland edge, Hangzhou · Daily wood-fired sauna & cold plunge',
      footAddr: '14 Metasequoia Boardwalk, Xixi North Shore, Hangzhou',
      footHours: 'Open daily 07:30 – 22:00 (Tue morning maintenance)',
      fc1: 'Passes', fc2: 'Club', fc3: 'Contact', fcBook: 'Book online',
      footNote: 'Interactive concept demo · sample schedules only',
      drHead: 'Book a Thermal Slot', drPassLbl: 'Selected pass', drDateLbl: 'Choose date', drSlotLbl: 'Session time',
      drQtyLbl: 'Guests', drNameLbl: 'Your name', drPhoneLbl: 'Mobile (for gate code)',
      drTotalLbl: 'Estimated total', drConfirmBtn: 'Confirm & Hold Slot',
    },
  };

  const langToggle = $('#langToggle');
  langToggle?.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    langToggle.textContent = currentLang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    const dict = i18n[currentLang];
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k]) el.innerHTML = dict[k];
    });
    renderQuote();
  });
})();
