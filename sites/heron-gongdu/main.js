/* GONGDU · 工度 — Interactive Floor-Plan CAD Auditor, Budget Ledger & Escrow State */
(() => {
  const ISSUES = [
    {
      id: 'sideboard',
      code: 'FLAG-01',
      layer: 'mep',
      title: '餐边柜背板遮挡电源插座',
      detail: '原开发商 300mm 常规电位落入 400mm 深定制餐边柜正后方，后期咖啡机与烧水壶只能拉插线板。',
      fixNote: '点位上移至台面 +1050mm 并增设轨道插',
      saved: 1200,
    },
    {
      id: 'kitchen',
      code: 'FLAG-02',
      layer: 'millwork',
      title: '冰箱紧贴平开厨房门导致撞角',
      detail: '600mm 双开门冰箱紧靠平开门套，实测门扇最大开启角度仅 62°，端菜进出极为别扭。',
      fixNote: '改吊轨长虹玻璃口袋推拉门 + 预留 50mm 散热缝',
      saved: 3800,
    },
    {
      id: 'bath',
      code: 'FLAG-03',
      layer: 'millwork',
      title: '主卫门正对主卧床头中轴',
      detail: '夜间起夜灯光与潮气直吹枕边，门扇内开占用过道并放大冲水噪音。',
      fixNote: '封堵东侧门洞并改南侧隐形平开门 + 双层隔音棉',
      saved: 2400,
    },
    {
      id: 'panel',
      code: 'FLAG-04',
      layer: 'mep',
      title: '弱电箱闷在鞋柜密闭隔层',
      detail: '光猫与主路由长期高温降频，全屋信号衰减明显，后期重拉六类网线需重新开槽补漆。',
      fixNote: '鞋柜改百叶散热门 + 提前预埋至客厅电视墙 AP 点位',
      saved: 1600,
    },
    {
      id: 'outlets',
      code: 'FLAG-05',
      layer: 'mep',
      title: '基础报价漏报客餐厅 44 个点位',
      detail: '低价套餐仅含 24 个全屋电位，一旦入住需要扫地机、投影、电动窗帘便会现场按个加价。',
      fixNote: '一次性锁死 68 个实需电位并写入闭口主合同',
      saved: 9400,
    },
  ];

  const PHASES = [
    {
      title: '审图签核锁定闭口价',
      desc: '工程师携激光测距仪免费上门复尺，72 小时内交付《红线冲突图》与工程量清单，你逐项签核后才放首期款。',
      days: 'DAY 01–07',
      pay: '30% 首期款托管',
      checks: [
        ['承重墙 / 配重墙实测核验报告', '100% 签核'],
        ['厨房冰箱与卫浴门扇开启弧度模拟', '无碰撞'],
        ['全屋水电实需点位锁死清单', '0 漏项'],
        ['主辅材品牌型号与色号封样单', '假一赔十'],
      ],
    },
    {
      title: '水电隐蔽压测与VR存档',
      desc: '所有开槽、强弱电分管、冷热水管均按横平竖直与安全间距施工，封槽前完成 0.8 MPa 打压测试与全景视频建档，扫码随时查墙内走线。',
      days: 'DAY 08–22',
      pay: '30% 水电验收后释放',
      checks: [
        ['冷热水管保压测试 (30 分钟掉压 ≤0.05 MPa)', '0.8 MPa'],
        ['强弱电交叉处锡箔屏蔽防干扰', '间距 ≥300mm'],
        ['卫生间刚柔双层防水涂刷闭水试验', '48 小时'],
        ['全屋水电管线高清 VR 竣工档案', '终身可查'],
      ],
    },
    {
      title: '木瓦油漆毫米级公差复检',
      desc: '先做全屋激光水平找平再进定制木作与瓷砖铺贴，杜绝柜体斜缝打厚胶与踢脚线起翘；每道腻子砂纸打磨均配备强光手电测平。',
      days: 'DAY 23–60',
      pay: '30% 木瓦验收后释放',
      checks: [
        ['全屋阴阳角垂直度激光实测', '±2.0 mm'],
        ['瓷砖墙面空鼓率与 45° 海棠角拼缝', '≤ 3% 空鼓'],
        ['墙面漆两底两面自然光斜射无波浪', '无流坠'],
        ['定制白橡木柜门与墙体阴影缝对齐', '≤ 1.5 mm'],
      ],
    },
    {
      title: '空气复检与 10% 尾款托管',
      desc: '硬装完工保洁后先委托第三方 CMA 检测甲醛与 TVOC，业主实际入住满 30 天确认五金顺滑、无渗水异味后，再签字释放最后 10% 尾款。',
      days: '入住 +30 天',
      pay: '10% 尾款确认释放',
      checks: [
        ['第三方 CMA 室内空气达标报告', '≤0.08 mg/m³'],
        ['全屋插座相位极性与漏电保护跳闸测试', '逐个核验'],
        ['厨卫台盆与地漏快速排水防反味检测', '无积水'],
        ['10 年隐蔽工程纸质 + 电子质保卡', '正式生效'],
      ],
    },
  ];

  const TIERS = {
    lite: {
      name: '精简翻新',
      short: 'L',
      rate: 1280,
      items: [
        ['CT-01', '拆除保护与垃圾清运', '成品入户门保护 · 老旧厨卫墙地砖敲除', 110],
        ['CT-02', '隐蔽水电局部升级', '原管路打压核验 + 厨卫新增 36 个高密电位', 220],
        ['CT-03', '防水瓦工与找平', '东方雨虹双层防水 · 标砖正铺与勾缝', 310],
        ['CT-04', '轻质木作与吊顶', '石膏板平顶与窗帘盒 · 标准成品门套', 290],
        ['CT-05', '环保墙漆涂装', '立邦底面漆两底两面 · 全屋基础找平', 240],
        ['CT-06', '开荒保洁与监理', '58 节点验收打卡 · 电子 VR 档案', 110],
      ],
    },
    std: {
      name: '标准整装',
      short: 'S',
      rate: 1680,
      items: [
        ['CT-01', '拆除保护与垃圾清运', '全屋墙体拆改 · 电梯轿厢及公区全包保护', 130],
        ['CT-02', '全屋水电重新布线', '伟星热水管 + 阻燃电线 · 锁死 68 个实需点位', 290],
        ['CT-03', '闭水防水与海棠角铺贴', '墙刚地柔防水 48h · 全瓷砖 45° 海棠角收口', 380],
        ['CT-04', '定制木作与长虹口袋门', 'ENF 级多层板通顶柜 · 吊轨零地槛推拉门', 470],
        ['CT-05', '微弧石膏与净味艺术漆', '无主灯平顶与内嵌踢脚线 · 全屋冲筋找平', 290],
        ['CT-06', 'CMA 检测与托管监理', '第三方空气检测 + 4 期资金共管节点验收', 120],
      ],
    },
    oak: {
      name: '实木高定',
      short: 'O',
      rate: 2380,
      items: [
        ['CT-01', '全拆改与结构加固', '老房空鼓全铲至红砖 · 门洞水平钢构校准', 170],
        ['CT-02', '全屋水电与智能预埋', '全铜暗装阀体 · 六类万兆网线与循环热水', 390],
        ['CT-03', '大板岩板与砂岩铺贴', '薄贴法无缝对纹 · 1mm 极窄环氧彩砂美缝', 520],
        ['CT-04', '北美白橡木定制木作', '天然木皮拼花 · 墙体 ≤1.5mm 阴影缝收口', 760],
        ['CT-05', '天然石灰基微水泥墙面', '进口哑光石灰基批刮 · 耐擦洗防潮工艺', 380],
        ['CT-06', '专案驻场监理与软装复尺', '全程专属工程师驻场 · 10 年隐蔽双倍质保', 160],
      ],
    },
  };

  const I18N_EN = {
    navAudit: 'Audit CAD',
    navFlow: 'Escrow',
    navArchive: 'Craft',
    navBudget: 'Budget',
    navBook: 'Book',
    snapBtn: 'Saved',
    topCta: 'Free Audit',
    heroKicker: 'AUDIT BEFORE YOU DEMOLISH · ZERO HIDDEN EXTRAS',
    heroTitle: 'Catch every renovation<br /><mark>clash on paper</mark><br />before the first wall falls.',
    heroLead: 'Upload your apartment plan and GONGDU flags blocked outlets, colliding doors, and under-quoted electrical points in red—locking a fixed-price contract with 4-stage escrow.',
    heroCta1: 'Open Floor-Plan Auditor →',
    heroCta2: 'Estimate Fixed Budget',
    g1: 'Contract overruns >3% absorbed',
    g2: 'Laser-verified build checkpoints',
    g3: 'Standard fixed-price baseline',
    g4: 'Hidden MEP digital warranty',
    sec1Stamp: 'LIVE FLOOR-PLAN AUDIT · 108㎡ CAD INTERACTIVE CLASH CHECK',
    audH2: 'Click red flags to fix<br />the plan and lock savings.',
    audLead: 'Real 108㎡ apartment remodel draft: toggle CAD layers to isolate clashes and approve fixes to watch doors, sockets, and savings update live.',
    sec2Stamp: 'ESCROW WORKFLOW · 4-STAGE SIGNED ACCEPTANCE',
    loopH2: 'We flag → You sign → We build → Node verified.',
    loopLead: 'Funds remain locked in joint bank escrow and only release after each laser-tolerance inspection sheet is signed.',
    sec3Stamp: 'SITE ARCHIVE · TOLERANCE DETAILS & COMPLETED SPACES',
    archH2: 'Invisible tolerances,<br />measured in plain sight.',
    sec4Stamp: 'FIXED-PRICE LEDGER · LIVE PER-SQM CALCULATOR',
    tbH2: 'Book a free laser measure.<br />Redline report in 72 hours.',
  };

  const state = {
    lang: 'zh',
    layer: 'all',
    activeIssue: 'sideboard',
    fixed: new Set(),
    phase: 0,
    area: 108,
    tier: 'std',
    snapshots: [],
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Save original ZH copy for clean toggle back
  const zhOriginals = {};
  $$('[data-i18n]').forEach((el) => {
    zhOriginals[el.dataset.i18n] = el.innerHTML;
  });

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function formatRMB(n) {
    return '¥' + Math.round(n).toLocaleString('zh-CN');
  }

  function calcSaved() {
    return ISSUES.filter((i) => state.fixed.has(i.id)).reduce((s, i) => s + i.saved, 0);
  }

  // ── Crosshair CAD Guides (Only active inside hero & floorplan stage) ──
  const crossX = $('#crossX');
  const crossY = $('#crossY');
  const hudCoord = $('#hudCoord');
  document.addEventListener('pointermove', (e) => {
    if (window.innerWidth <= 1040) return;
    const inHero = e.target.closest && e.target.closest('.hero-sec, .plan-stage');
    if (inHero) {
      document.body.classList.add('cad-hover');
      crossX.style.top = e.clientY + 'px';
      crossY.style.left = e.clientX + 'px';
      const xm = String(Math.round((e.clientX / window.innerWidth) * 12600)).padStart(5, '0');
      const ym = String(Math.round((e.clientY / window.innerHeight) * 8600)).padStart(5, '0');
      hudCoord.textContent = `X ${xm} · Y ${ym} mm`;
    } else {
      document.body.classList.remove('cad-hover');
    }
  });

  // ── Render Floor-Plan Issue Queue & SVG Geometry ──
  function renderAuditor() {
    const saved = calcSaved();
    const fixedCount = state.fixed.size;
    const remain = ISSUES.length - fixedCount;

    $('#savedTotal').textContent = formatRMB(saved);
    $('#queueStat').textContent = `${fixedCount} / ${ISSUES.length} 已拦截`;
    $('#hudFlagCount').textContent = remain === 0 ? '全部纠错完成' : `${remain} 处待纠错`;
    $('#hudDot').classList.toggle('clean', remain === 0);

    const badge = $('#planStatusBadge');
    badge.textContent = remain === 0 ? '✓ 全部 5 处已修正' : `${remain} 处待纠错`;
    badge.classList.toggle('all-clear', remain === 0);

    $('#heroPinTitle').textContent = remain === 0 ? '已拦截全部 5 处冲突' : `检出 ${remain} 处高发施工冲突`;
    $('#heroPinSub').textContent = remain === 0 ? `预计已省返工费 ${formatRMB(saved)} →` : '点击进入 108㎡ 户型图逐项拦截 →';

    // Update SVG dynamic layers
    $$('.cad-layer').forEach((g) => {
      const grp = g.dataset.group;
      g.classList.toggle('dimmed', state.layer !== 'all' && state.layer !== grp);
    });

    const toggleEl = (id, show) => {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? '' : 'none';
    };
    toggleEl('kitchenDoorOriginal', !state.fixed.has('kitchen'));
    toggleEl('kitchenDoorFixed', state.fixed.has('kitchen'));
    toggleEl('bathDoorOriginal', !state.fixed.has('bath'));
    toggleEl('bathDoorFixed', state.fixed.has('bath'));
    toggleEl('socketOriginal', !state.fixed.has('sideboard'));
    toggleEl('socketFixed', state.fixed.has('sideboard'));
    toggleEl('panelOriginal', !state.fixed.has('panel'));
    toggleEl('panelFixed', state.fixed.has('panel'));
    toggleEl('outletsFixed', state.fixed.has('outlets'));

    ISSUES.forEach((item) => {
      const isFixed = state.fixed.has(item.id);
      const ring = document.getElementById(`ring-${item.id}`);
      if (ring) ring.classList.toggle('fixed', isFixed);

      const pin = document.querySelector(`.fp-pin[data-id="${item.id}"]`);
      if (pin) {
        pin.classList.toggle('active', state.activeIssue === item.id);
        const circle = pin.querySelector('circle.outer');
        if (circle) circle.setAttribute('fill', isFixed ? '#2C5E48' : '#E0462B');
      }
    });

    const cur = ISSUES.find((i) => i.id === state.activeIssue) || ISSUES[0];
    $('#planActiveCaption').textContent = state.fixed.has(cur.id)
      ? `已修正：${cur.title} — ${cur.fixNote}`
      : `当前节点：${cur.code.replace('FLAG-', '')} ${cur.title} — ${cur.fixNote}`;

    // Render Right Issue List
    const list = $('#issueList');
    list.innerHTML = ISSUES.map((item) => {
      const isFixed = state.fixed.has(item.id);
      const isActive = state.activeIssue === item.id;
      const isDim = state.layer !== 'all' && state.layer !== item.layer;
      return `
        <article class="issue-card ${isActive ? 'active' : ''} ${isFixed ? 'fixed' : ''} ${isDim ? 'dimmed' : ''}" data-id="${item.id}">
          <div class="issue-card-top">
            <span class="i-code">${item.code} · ${isFixed ? '已签核修正' : '冲突警示'}</span>
            <span class="i-tag">${item.layer === 'mep' ? '水电图层' : '木作门扇'}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.detail}</p>
          <div class="issue-fix-row">
            <span class="i-save">避坑估算 ${formatRMB(item.saved)}</span>
            <button type="button" class="fix-btn ${isFixed ? 'done' : ''}" data-fix="${item.id}">
              ${isFixed ? '已采纳 · 撤销' : '采纳纠错'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    list.querySelectorAll('.issue-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fix]')) return;
        state.activeIssue = card.dataset.id;
        renderAuditor();
      });
    });

    list.querySelectorAll('[data-fix]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.fix;
        state.activeIssue = id;
        if (state.fixed.has(id)) {
          state.fixed.delete(id);
          showToast('已恢复该处原图方案');
        } else {
          state.fixed.add(id);
          showToast('纠错方案已同步至施工图与预算单');
        }
        renderAuditor();
        renderBudgetAndTitleBlock();
      });
    });
  }

  $$('.fp-pin').forEach((pin) => {
    const activate = () => {
      state.activeIssue = pin.dataset.id;
      renderAuditor();
    };
    pin.addEventListener('click', activate);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  $$('.layer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.layer = btn.dataset.layer;
      $$('.layer-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderAuditor();
    });
  });

  $('#approveAllBtn').addEventListener('click', () => {
    ISSUES.forEach((i) => state.fixed.add(i.id));
    renderAuditor();
    renderBudgetAndTitleBlock();
    showToast('全部 5 处高发冲突已拦截，预计省 ¥18,400');
  });

  $('#resetPlanBtn').addEventListener('click', () => {
    state.fixed.clear();
    renderAuditor();
    renderBudgetAndTitleBlock();
    showToast('已还原 108㎡ 开发商原图');
  });

  // ── Dark 4-Stage Acceptance Loop ──
  function renderPhase() {
    const p = PHASES[state.phase];
    $$('.phase-tab').forEach((t, idx) => t.classList.toggle('active', idx === state.phase));
    $('#phaseDetail').innerHTML = `
      <div class="pd-left">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="pd-metrics">
          <div><strong>${p.days}</strong><span>参考工期节点</span></div>
          <div><strong>${p.pay}</strong><span>资金释放条件</span></div>
        </div>
      </div>
      <ul class="pd-checks">
        ${p.checks.map(([label, metric]) => `<li><span>${label}</span><code>${metric}</code></li>`).join('')}
      </ul>
    `;
  }

  $$('.phase-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.phase = Number(tab.dataset.phase);
      renderPhase();
    });
  });

  // ── Site Archive Filter ──
  $$('.arch-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      $$('.arch-tab').forEach((b) => b.classList.toggle('active', b === btn));
      $$('.arch-item').forEach((item) => {
        item.classList.toggle('is-hidden', cat !== 'all' && item.dataset.cat !== cat);
      });
    });
  });

  // ── Interactive Budget Ledger & Title-Block Sync ──
  function renderBudgetAndTitleBlock() {
    const tier = TIERS[state.tier];
    const total = tier.rate * state.area;
    const saved = calcSaved();
    const city = $('#cfgCity').value;

    $('#areaVal').textContent = state.area;
    $('#areaSlider').value = state.area;
    $$('.preset-chip').forEach((c) => c.classList.toggle('active', Number(c.dataset.area) === state.area));
    $$('.tier-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === state.tier));

    $('#budgetLedger').innerHTML = tier.items.map(([code, name, spec, rate]) => `
      <div class="b-row">
        <span class="b-code">${code}</span>
        <strong class="b-name">${name}</strong>
        <span class="b-spec">${spec}</span>
        <span class="b-amt">${formatRMB(rate * state.area)}</span>
      </div>
    `).join('');

    $('#budgetTotal').textContent = formatRMB(total);
    $('#budgetSavedNote').textContent = saved > 0
      ? `已联动审图台：拦截 ${state.fixed.size} 处冲突，预计省下隐性返工费 ${formatRMB(saved)}`
      : '提示：在上方「户型审图台」采纳纠错后，可同步计算本单避坑节省金额';

    // Sync Title-Block cells
    $('#stSheet').textContent = `GD-${city}-${state.area}-${tier.short}`;
    $('#stMeta').textContent = `${state.area}㎡ · ${tier.name}`;
    const stAudit = $('#stAudit');
    stAudit.textContent = `${state.fixed.size} / ${ISSUES.length} 已纠错`;
    stAudit.className = state.fixed.size === ISSUES.length ? 'saved' : 'warn';
    $('#stSaved').textContent = formatRMB(saved);
    $('#stPrice').textContent = formatRMB(total);
  }

  $('#areaSlider').addEventListener('input', (e) => {
    state.area = Number(e.target.value);
    renderBudgetAndTitleBlock();
  });

  $$('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.area = Number(chip.dataset.area);
      renderBudgetAndTitleBlock();
    });
  });

  $$('.tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tier = btn.dataset.tier;
      renderBudgetAndTitleBlock();
    });
  });

  $('#cfgCity').addEventListener('change', renderBudgetAndTitleBlock);

  // ── FAQ Accordion ──
  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });

  // ── Title-Block Booking & Snapshot Drawer ──
  function renderDrawer() {
    $('#snapCount').textContent = state.snapshots.length;
    const container = $('#snapList');
    if (state.snapshots.length === 0) {
      container.innerHTML = '<div class="empty-state">暂未保存预审快照。<br />在底部图签栏点击「生成预审单」即可记录对比方案。</div>';
      return;
    }
    container.innerHTML = state.snapshots.map((s, idx) => `
      <div class="snap-card">
        <div class="snap-top"><span>${s.code}</span><span>${s.schedule}</span></div>
        <strong>${s.estate} · ${s.area}㎡ ${s.tierName}</strong>
        <p>${s.cond} ｜ 估算总价 ${formatRMB(s.total)} ｜ 已拦截增项 ${formatRMB(s.saved)}</p>
        <button type="button" class="snap-rm" data-rm="${idx}">移除记录</button>
      </div>
    `).join('');

    container.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.snapshots.splice(Number(btn.dataset.rm), 1);
        renderDrawer();
      });
    });
  }

  $('#bookSubmitBtn').addEventListener('click', () => {
    const tier = TIERS[state.tier];
    const total = tier.rate * state.area;
    const saved = calcSaved();
    const estate = ($('#cfgEstate').value || '').trim() || '未命名住宅';
    const cond = $('#cfgType').value;
    const schedule = $('#cfgSeason').value;
    const code = `${$('#stSheet').textContent}-${String(state.snapshots.length + 1).padStart(2, '0')}`;

    state.snapshots.unshift({
      code,
      estate,
      area: state.area,
      tierName: tier.name,
      cond,
      schedule,
      total,
      saved,
    });
    renderDrawer();

    const receipt = $('#bookReceipt');
    receipt.innerHTML = `✓ 预审单 <strong>${code}</strong> 已生成并写入右上角「对比单」。<br />驻点工程师将在 24 小时内发送免费激光复尺时段确认（无骚扰回访）。`;
    receipt.classList.add('show');
    showToast(`预审单 ${code} 已保存`);
  });

  const openDrawer = () => {
    $('#snapDrawer').classList.add('open');
    $('#snapDrawer').setAttribute('aria-hidden', 'false');
  };
  const closeDrawer = () => {
    $('#snapDrawer').classList.remove('open');
    $('#snapDrawer').setAttribute('aria-hidden', 'true');
  };

  $('#openSnapBtn').addEventListener('click', openDrawer);
  $('#closeSnapBtn').addEventListener('click', closeDrawer);
  $('#snapDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'snapDrawer') closeDrawer();
  });
  $('#jumpBookBtn').addEventListener('click', () => {
    document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  });

  // ── Bilingual ZH/EN Toggle ──
  $('#langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = state.lang === 'en' && I18N_EN[k] ? I18N_EN[k] : zhOriginals[k];
    });
    $('#langToggle').textContent = state.lang === 'en' ? '中 / EN' : 'EN / 中';
    showToast(state.lang === 'en' ? 'Switched UI headlines to EN' : '已切换为中文界面');
  });

  // Initial Paint
  renderAuditor();
  renderPhase();
  renderBudgetAndTitleBlock();
  renderDrawer();
})();
