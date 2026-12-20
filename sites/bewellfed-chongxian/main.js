(function () {
  let lang = 'zh';
  let basketCount = 0;

  // S2: Interactive 3-Card Double-Bordered Step Switcher
  const STEP_MEDIA = [
    {
      img: '/src/assets/images/chongxian_turkey_pack_1797079143917.jpg',
      zh: '<strong>01 选定周配食谱：</strong> 填写品种与敏感肉源后，系统自动匹配每顿克重分装包。',
      en: '<strong>01 Tailored Weekly Rations:</strong> Exact calorie grams sized per dog or cat weight & gut profile.'
    },
    {
      img: '/src/assets/images/chongxian_hero_prep_1797079124342.jpg',
      zh: '<strong>02 78°C 巴氏慢烹：</strong> 清晨厨房现切原肉真空慢煮，留存天然牛磺酸与不饱和脂肪酸。',
      en: '<strong>02 78°C Kitchen Sous-Vide:</strong> Hand-diced whole cuts sealed fresh without high-heat extrusion.'
    },
    {
      img: '/src/assets/images/chongxian_salmon_bowl_1797079125248.jpg',
      zh: '<strong>03 温水 45 秒即食：</strong> 拆袋直接倒入爱宠餐盘，肉块纤维与鲜蔬菜色彩清晰可见。',
      en: '<strong>03 Ready In 45 Seconds:</strong> Tear open a single pouch, warm in tap water, and serve clean.'
    }
  ];

  const kitchenLeadImg = document.getElementById('kitchenLeadImg');
  const stepCap = document.getElementById('stepCaption');

  document.querySelectorAll('.cx-step-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.getAttribute('data-step'));
      const item = STEP_MEDIA[idx] || STEP_MEDIA[0];
      if (kitchenLeadImg) kitchenLeadImg.src = item.img;
      if (stepCap) stepCap.innerHTML = lang === 'en' ? item.en : item.zh;
    });
  });

  // S3 & S4: Traits Filter -> Weekly SKU Bowls
  const menuTabs = Array.from(document.querySelectorAll('.cx-tab-btn'));
  const skuCards = Array.from(document.querySelectorAll('.cx-sku-card'));
  const traitBtns = Array.from(document.querySelectorAll('.cx-trait-btn'));

  function applyFilter(cat) {
    menuTabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-cat') === cat));
    skuCards.forEach((card) => {
      const cardCat = card.getAttribute('data-cat');
      const show = cat === 'all' || cardCat === cat;
      card.style.display = show ? 'flex' : 'none';
    });
  }

  menuTabs.forEach((tab) => tab.addEventListener('click', () => applyFilter(tab.getAttribute('data-cat') || 'all')));
  traitBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      traitBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  // Video Story Modal (Zero window.open)
  const storyModal = document.getElementById('storyModal');
  document.getElementById('openVideoStory')?.addEventListener('click', () => {
    storyModal?.classList.add('is-open');
    storyModal?.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('videoStoryBtn')?.addEventListener('click', () => {
    storyModal?.classList.add('is-open');
    storyModal?.setAttribute('aria-hidden', 'false');
  });
  document.getElementById('closeStoryModal')?.addEventListener('click', () => {
    storyModal?.classList.remove('is-open');
    storyModal?.setAttribute('aria-hidden', 'true');
  });
  storyModal?.addEventListener('click', (e) => {
    if (e.target === storyModal) {
      storyModal.classList.remove('is-open');
      storyModal.setAttribute('aria-hidden', 'true');
    }
  });

  // Add to Trial Basket + Plan Toast
  const toast = document.getElementById('basketToast');
  const toastText = document.getElementById('toastText');

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove('is-hidden');
  }

  document.querySelectorAll('.cx-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      basketCount += 1;
      const dish = btn.getAttribute('data-dish') || '鲜食包';
      showToast(
        lang === 'en'
          ? `Added "${dish}" to Weekly Box (${basketCount} pouches)`
          : `已将「${dish}」加入本周试吃盒（共 ${basketCount} 袋）`
      );
    });
  });

  document.querySelectorAll('.cx-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || '';
      showToast(
        lang === 'en'
          ? `Selected Plan: ${plan} — Cold-chain slot reserved ✓`
          : `已锁定方案：${plan} · 冷链周配档期已预留 ✓`
      );
    });
  });

  document.getElementById('toastClear')?.addEventListener('click', () => {
    basketCount = 0;
    toast?.classList.add('is-hidden');
  });

  // S7: City Cold-Chain Pin Selector
  const DISPATCH = {
    hz: {
      zh: '<strong>杭州主城冷链圈：</strong> 当日 16:00 前下单，当晚滨江厨房慢煮冷却装箱，次日早 07:30–10:30 冷链专车配冰板免邮送达。',
      en: '<strong>Hangzhou Core Zone:</strong> Order before 16:00 for same-evening slow cook & 07:30–10:30 insulated arrival.'
    },
    sh: {
      zh: '<strong>上海徐汇与外环内专线：</strong> 当晚 20:00 前成单入箱干冰固冷，次日上午 08:30–12:00 顺丰冷链专线签收。',
      en: '<strong>Shanghai Direct Dispatch:</strong> Orders cut off 20:00 for 08:30–12:00 chilled next-morning delivery.'
    },
    sz: {
      zh: '<strong>苏州园区 / 无锡新区：</strong> 每周二、五双班冷运干线直发，EPP 双层保温箱稳定锁鲜 36 小时。',
      en: '<strong>Suzhou & Wuxi Corridor:</strong> Bi-weekly Tuesday & Friday dispatches sealed at 0–4°C across 36h.'
    },
    nj: {
      zh: '<strong>南京河西冷运圈：</strong> 每日发车次日午后送达，随箱配测温芯片及环保循环铝箔内胆。',
      en: '<strong>Nanjing Express Zone:</strong> Next-afternoon insulated arrival verified by inline thermal strip.'
    },
    nb: {
      zh: '<strong>宁波鄞州生鲜圈：</strong> 滨江厨房夜间 22:00 発车直送，次日早上 10:00 前完成住宅代收冷投。',
      en: '<strong>Ningbo Morning Drop:</strong> 22:00 central dispatch completing doorstep delivery before 10:00.'
    },
    more: {
      zh: '<strong>华中 / 华南卫星冷链点扩建中：</strong> 广州、深圳与武汉试配送站即将于下季度开启预约。',
      en: '<strong>Expanding Hubs:</strong> Guangzhou, Shenzhen, and Wuhan refrigerated spokes opening next quarter.'
    }
  };

  const pinPills = Array.from(document.querySelectorAll('.cx-pin-pill'));
  const dispatchInfo = document.getElementById('dispatchInfo');

  pinPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pinPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const code = pill.getAttribute('data-city') || 'hz';
      if (dispatchInfo && DISPATCH[code]) {
        dispatchInfo.innerHTML = lang === 'en' ? DISPATCH[code].en : DISPATCH[code].zh;
      }
    });
  });

  // S8: FAQ Accordion
  document.querySelectorAll('.cx-faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.cx-faq-item');
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.cx-faq-item').forEach((el) => {
        el.classList.remove('is-open');
        const icon = el.querySelector('.cx-faq-q span:last-child');
        if (icon) icon.textContent = '+';
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        const icon = item.querySelector('.cx-faq-q span:last-child');
        if (icon) icon.textContent = '−';
      }
    });
  });

  // ZH / EN Toggle
  const DICT = {
    zh: {
      navMenu: '鲜食餐单', navStory: '科学配方', navSteps: '制作流程', navFaq: '营养答疑',
      brandName: '宠鲜集', addrL1: '杭州滨江中央低温厨房', addrL2: '长三角 0–4°C 恒温冷链次晨达',
      headCta: '选购餐单', heroBadge: '持证兽医营养师联合监制',
      h1L1: '人类食用级食材，', h1L2: '看得见真肉鲜营养',
      heroDesc: '全谷物零填料、无人工诱食剂、当日低温巴氏慢烹直出。由农大背景宠物营养团队按犬猫每日代谢能量配比，冷链冰袋直达门前。',
      heroCta: '浏览本周鲜食餐单', heroSecondary: '对比周配方案 →',
      t1: '整块原切鲜肉', t2: '0 防腐剂 0 诱食剂', t3: '78°C 锁鲜慢烹',
      stepsBadge: '三步完成科学鲜食订阅', stepsTitle: '从体况建模到开袋即食，从未如此省心',
      st0Title: '选定每日鲜食套餐', st0Desc: '浏览每周轮换餐单，按犬猫年龄、绝育体重与过敏原挑出最适主食碗。',
      st1Title: '当日现烹氮气分袋', st1Desc: '清晨后厨 78°C 巴氏慢煮，分顿独立真空锁汁不经挤压膨胀，冰袋装车。',
      st2Title: '45 秒温水回温光盘', st2Desc: '每袋按餐定量拆袋即享，免洗砧板免称克重，玻璃胃也能安心每日光盘。',
      farmsBadge: '全原料批次可溯源供应链',
      lifeBadge: '按毛孩子生命阶段适配', lifeTitle: '无论挑嘴还是玻璃胃，都有专属鲜食解法',
      lifeDesc: '点击下方任意养宠饮食目标，下方餐单即时过滤并高亮匹配配方：',
      menuBadge: '本周现烹发车', menuTitle: '探索本周鲜食餐单',
      tabAll: '全部鲜食 (4)', tabSensitive: '单一蛋白低敏', tabLean: '高蛋白轻量减脂',
      d0Title: '冰鲜三文鱼美毛餐', d1Title: '慢煮散养火鸡控卡餐', d2Title: '草原草饲牛霖活力餐', d3Title: '清润鲜鸭梨泥低敏餐',
      plansBadge: '灵活按周订餐', plansTitle: '透明按周计价，可随时暂停或微调口味',
      p0Name: '拌粮试吃尝鲜装', p1Name: '全鲜食均衡周配箱', p2Name: '肠胃/体重处方定制', popularTag: '最受欢迎',
      revBadge: '2,400+ 位铲屎官真实晒单', revTitle: '毛孩碗底一干二净的真实回馈',
      stMetric1: '每周稳定复购的犬猫家庭', stMetric2: '首周试吃光盘与便态改善率', stMetric3: '自建低温厨房零召回品控记录',
      zoneHeading: '冷链覆盖区域', delBadge: '自建城市低温冷链专送', delTitle: '今日现烹入箱，明早鲜达门前',
      delDesc: '宠鲜集只在自有恒温厨房当日清晨烹制，经真空急速冷却后配备食品级固冰直接发往您所在的社区网点，全程拒绝高温膨化与冻库久存。',
      recTitle: '科学喂养笔记', vetTitle: '拿不准克重或过敏源？',
      vetDesc: '把犬猫近期体检报告、年龄体重发给我们，注册动物营养师免费为您核算每日热量并指定试吃体验包。',
      vetCta: '直接预约营养师搭配'
    },
    en: {
      navMenu: 'Menu', navStory: 'Nutrition', navSteps: 'How it works', navFaq: 'FAQ',
      brandName: 'Chongxian', addrL1: 'Hangzhou Central Kitchen', addrL2: '0–4°C Chilled Next-Morning Delivery',
      headCta: 'Our Menu', heroBadge: 'Vet-Nutritionist Formulated',
      h1L1: 'Human-grade kitchens,', h1L2: 'real pet vitality',
      heroDesc: 'Zero synthetic attractants, whole-muscle cuts gently sous-vide cooked at 78°C and shipped insulated cold-chain directly to pet parents across East China.',
      heroCta: 'Explore Weekly Bowls', heroSecondary: 'Compare Weekly Plans →',
      t1: 'Whole Muscle Cuts', t2: 'Zero Preservatives', t3: '78°C Sous-Vide',
      stepsBadge: 'Simple Process', stepsTitle: 'How it works',
      st0Title: 'Choose your meals', st0Desc: 'Pick single-protein bowls tailored to weight, coat sensitivity, and daily activity.',
      st1Title: 'We cook & deliver', st1Desc: 'Chefs prepare each meal fresh daily via 78°C sous-vide and insulated ice packs.',
      st2Title: 'Heat & enjoy', st2Desc: 'Pre-weighed pouches arrive ready in 45 seconds—zero weighing, zero messy prep.',
      farmsBadge: 'Sourced from farms we trust',
      lifeBadge: 'Built for your pet', lifeTitle: 'Healthy meal delivery for any lifestyle',
      lifeDesc: 'Tap your pet’s feeding goal below to filter our fresh weekly bowl lineup cleanly:',
      menuBadge: 'Cooked Fresh Weekly', menuTitle: 'Explore our menu',
      tabAll: 'All Bowls (4)', tabSensitive: 'Single-Protein Low-Allergy', tabLean: 'Lean Weight Care',
      d0Title: 'Atlantic Salmon & Pumpkin Bowl', d1Title: 'Free-Range Turkey Trim Bowl', d2Title: 'Grass-Fed Beef & Quinoa Bowl', d3Title: 'Cooling Duck & Crisp Pear Bowl',
      plansBadge: 'Flexible Weekly Plans', plansTitle: 'Clear weekly billing—skip or pause anytime',
      p0Name: '7-Day Topper Intro Box', p1Name: 'Complete Balanced Weekly Box', p2Name: 'Sensitive / Trim Vet Plan', popularTag: 'Most Popular',
      revBadge: 'What our customers say', revTitle: 'Real people, real results',
      stMetric1: 'Active weekly subscriber households', stMetric2: 'Clean-bowl & stool quality score', stMetric3: 'Zero-recall central kitchen track record',
      zoneHeading: "We're in your area", delBadge: 'Fresh to your door', delTitle: 'We deliver fresh. We promise.',
      delDesc: 'We cook exclusively inside our own cold-chain facility every morning and dispatch overnight insulated never frozen.',
      recTitle: 'Nutritionist Notes', vetTitle: 'Need exact calorie grams?',
      vetDesc: 'Share your pet’s weight or lab panel with our resident veterinary nutritionists for a complimentary meal map.',
      vetCta: 'Consult Our Nutritionists'
    }
  };

  document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中文';
    const d = DICT[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && d[k]) el.textContent = d[k];
    });
    const activeCity = document.querySelector('.cx-pin-pill.is-active')?.getAttribute('data-city') || 'hz';
    if (dispatchInfo && DISPATCH[activeCity]) {
      dispatchInfo.innerHTML = lang === 'en' ? DISPATCH[activeCity].en : DISPATCH[activeCity].zh;
    }
  });
})();
