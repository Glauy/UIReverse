/* MOZHI 墨枢 — Interactive Heritage OS Workspace & Context Bridge */

(function () {
  'use strict';

  var currentLang = 'zh';

  var I18N = {
    zh: {
      brandName: 'MOZHI 墨枢',
      navProduct: '档案中枢',
      navContext: '上下文汇流',
      navTeams: '修缮团队库',
      navDemo: '预约文保示范',
      navCta: '创建修缮空间',
      heroH1: '为修缮工程与专业团队\n打造的共享大脑。',
      heroSub: '墨枢把散落的点云测绘、大木作图纸、颜料化验单与工地日志，转化为团队与智能助手可直接调取的统一工程上下文。',
      heroCta1: '免费创建工程空间',
      heroCta2: '预约院所实地演示',
      s2Title: '全部工程语境，汇聚一处。',
      s2Sub: '再也不必在数十个网盘群聊与测绘 U 盘中翻找去年的节点剖面图。',
      p1Title: '谁看都能接手的清晰谱系',
      p1Desc: '所有构件病害、修缮工艺方案与历次审批纪要，都在同一条结构树上瞬间检索。',
      p2Title: '一次测绘，全周期沿用',
      p2Desc: '拒绝在图纸设计、木作加工与监理验收之间重复抄录相同台账与尺寸数据。',
      p3Title: '关联病害主动浮现',
      p3Desc: '当屋面渗漏报告、椽条含水率警报与壁画起甲记录同时指向北殿檐口，系统自动关联提示。',
      s3Title: '顶尖修缮机构已经在这样协作。',
      s3Sub: '点选不同专业工坊视图，实时体验墨枢双栏工程台账与档案切换。',
      s4Title: '加入新一代建筑遗存协作方式。',
      quoteText: '“我们塑造工具，\n而后工具亦塑造我们。”',
      quoteAuthor: '—— 赫伯特·马歇尔·麦克卢汉 · 媒介理论',
      modalTitle: '预约墨枢（MOZHI）文保院所实地部署演示',
      modalConfirm: '提交院所试用申请',
      modalDone: '已收到院所申请，遗产数字化顾问将在 1 个工作日内联系配置专属测绘空间。',
    },
    en: {
      brandName: 'MOZHI OS',
      navProduct: 'Workspace',
      navContext: 'Context Hub',
      navTeams: 'Teamspaces',
      navDemo: 'Request Demo',
      navCta: 'Get MOZHI free',
      heroH1: 'A shared brain for your\nrestoration team & agents.',
      heroSub: 'MOZHI turns fragmented LiDAR scans, joinery drawings, pigment assays, and field logs into structured context everyone—and every assistant—can act on.',
      heroCta1: 'Create restoration hub',
      heroCta2: 'Request institute demo',
      s2Title: 'All your survey context, in one place.',
      s2Sub: 'Stop digging across chat threads and external drives for last season’s timber elevation profile.',
      p1Title: 'Know what every artisan knows',
      p1Desc: 'Never wonder where a mortar mix test or bracket dimension was logged—every note stays indexed.',
      p2Title: 'Measure once across trades',
      p2Desc: 'Eliminate duplicate transcription between structural survey, carpentry millwork, and conservation sign-off.',
      p3Title: 'Catch correlated structural clues',
      p3Desc: 'When roof moisture alerts and plaster flaking point to the same northern eave, MOZHI links the evidence.',
      s3Title: 'The sharpest conservation teams already work this way.',
      s3Sub: 'Switch between active trade teamspaces to inspect live sidebars, metadata tags, and ledgers.',
      s4Title: 'Join the new standard of heritage care.',
      quoteText: '“We shape our tools,\nand thereafter our tools shape us.”',
      quoteAuthor: '— Marshall McLuhan',
      modalTitle: 'Schedule a MOZHI Heritage Institute Demo',
      modalConfirm: 'Request Trial Deployment',
      modalDone: 'Request logged. Our digital preservation engineer will reach out within one business day.',
    },
  };

  var HERO_PAGES = {
    dougong: {
      breadcrumb: '应县木塔北立面修缮组 / 核心档案 / 斗拱测绘日志',
      title: '二层明层平座斗拱节点病害测绘录',
      tags: [
        {text: '大木作勘察', cls: 'mz-tag--amber'},
        {text: '已复核 · Ra 0.2mm 点云', cls: 'mz-tag--moss'},
        {text: '含水率超限预警', cls: 'mz-tag--terra'},
      ],
      callout:
        '📍 结构判断摘要：经三维激光点云比对 2019 年基线数据，西北角柱头泥道栱存在 4.2mm 沉降偏移，建议先进行临时钢木协同支撑再拆解槽口清腐。',
      photo: '/src/assets/images/mozhi_timber_dougong_1796929643553.jpg',
      tasks: [
        {text: '完成华栱与令栱榫卯间隙高精度毫米标定（34 处）', done: true},
        {text: '核对老松木试件与新补配落叶松含水率平衡（目标 <= 13.5%）', done: false},
        {text: '关联《2026 防腐防虫硼酸盐浸泡审批单》归档', done: false},
      ],
    },
    pigment: {
      breadcrumb: '石窟壁画保护实验室 / 颜料光谱 / 矿物质层析库',
      title: '青金石与朱砂地仗层剥落修复配方单',
      tags: [
        {text: '彩画化学组', cls: 'mz-tag--amber'},
        {text: 'XRF 原位无损检测', cls: 'mz-tag--moss'},
      ],
      callout:
        '🧪 实验室结论：取样区 04 号蓝色颜料确认为天然青金石混合微量氯铜矿，采用 1.2% 改性明胶水溶液渗透加固，严禁使用强碱性清洗溶剂。',
      photo: '/src/assets/images/mozhi_mural_conservation_1796929642845.jpg',
      tasks: [
        {text: '录入第 12–18 窟温湿度自动传感日曲线', done: true},
        {text: '生成文保委员会评审用高清比对图谱 PDF', done: true},
        {text: '提交下月微量胶结剂冷链采购清单', done: false},
      ],
    },
    ledger: {
      breadcrumb: '修缮工程总控台 / 跨工种台账 / 本季度关键工序',
      title: '古建修缮各专业工期与验收总台账',
      tags: [
        {text: '跨工种协同', cls: 'mz-tag--moss'},
        {text: '已减少 91% 冗余文档核对', cls: 'mz-tag--amber'},
      ],
      callout:
        '📐 统一语义索引：无论设计院 CAD、工地监理手机照片还是木作师手稿，上传后均按「构件唯一编码」自动绑定到对应修缮节点，随时一键审计回溯。',
      photo: '/src/assets/images/mozhi_timber_dougong_1796929643553.jpg',
      tasks: [
        {text: '核签第 3 阶段屋面瓦作防渗闭水试验报告', done: true},
        {text: '同步监理签字影印件至省级文保存档接口', done: false},
        {text: '生成本季度工料消耗决算对比表', done: false},
      ],
    },
  };

  var BRIDGE_SOURCES = {
    lidar: {
      title: 'Leica 三维激光点云扫描仪 → 构件形变基线层',
      summary: '自动提取毫米级梁架挠度与柱网倾角，直接写入斗拱页面数学属性，无需人工重绘 CAD 对比表。',
      saved: '-91% 人工截面抄录耗时',
    },
    carpentry: {
      title: '大木作师徒手绘图稿 → 传统营造法式映射层',
      summary: '识别墨斗尺规拍照草图并按《营造法式》材分制自动标注零件名称与备料尺寸。',
      saved: '-78% 口头传话误差',
    },
    xrf: {
      title: '便携式 XRF 光谱检测 → 颜料成分安全警戒线',
      summary: '一旦检测到含铅或不稳定矿物质，所有关联壁画修缮卡片即刻点亮材料禁用提醒。',
      saved: '100% 材料配方溯源可查',
    },
    compliance: {
      title: '国家级文保审批归档表 → 监理验收一键导出',
      summary: '工地每日进展打卡直接映射为标准《文物保护工程竣工档案》目录格式，结束返工整理。',
      saved: '省去 42 小时竣工编目工时',
    },
  };

  var TEAMSPACES = {
    timber: {
      name: '应县木塔结构监测组 · Timber OS',
      pages: ['明层柱网倾角监测', '斗拱材分加工单', '木作防虫巡检表'],
      rows: [
        ['西北转角铺作补强', '大木作组 · 陈师傅', '施工中', 'mz-tag--amber', '今日 14:20'],
        ['二层暗层斜撑载荷复测', '结构监测 · 李工', '已验收', 'mz-tag--moss', '昨日 18:05'],
        ['北檐口防雨临时篷布', '应急防护 · 王组长', '待复核', 'mz-tag--terra', '12月08日'],
      ],
    },
    mural: {
      name: '敦煌石窟壁画实验室 · Mural OS',
      pages: ['第 17 窟起甲加固记录', '矿物颜料 XRF 谱库', '微环境温湿度警报'],
      rows: [
        ['东壁供养人像起甲注胶', '修复一室 · 沈老师', '已验收', 'mz-tag--moss', '今日 11:40'],
        ['青金石研磨细度标定', '化学组 · 周博士', '进行中', 'mz-tag--amber', '昨日 16:30'],
        ['窟内 CO2 峰值通风联动', '设备运维 · 张工', '需处理', 'mz-tag--terra', '今日 09:15'],
      ],
    },
    garden: {
      name: '苏州古典园林叠山组 · Garden OS',
      pages: ['太湖石力学重心测算', '水系驳岸防渗清淤', '古树名木复壮台账'],
      rows: [
        ['主峰太湖石底基灌浆', '叠山作 · 陆匠师', '进行中', 'mz-tag--amber', '今日 15:10'],
        ['曲桥木栈道防滑桐油', '木石作 · 赵工', '已验收', 'mz-tag--moss', '12月07日'],
        ['假山溶洞暗排水疏通', '水工组 · 徐师傅', '已验收', 'mz-tag--moss', '12月05日'],
      ],
    },
    editorial: {
      name: '古建数字化出版编辑部 · Archive OS',
      pages: ['《营造测绘集刊》校对', '高精摄影底片图录', '开源建筑数字图书馆'],
      rows: [
        ['第五卷斗拱线图矢量化', '制图编辑 · 林晓', '终校中', 'mz-tag--amber', '今日 13:00'],
        ['山西彩塑正射影像校色', '影像组 · 高敏', '已定稿', 'mz-tag--moss', '昨日 20:45'],
        ['双语建筑术语表同行评审', '学术编委 · 钱教授', '评审中', 'mz-tag--amber', '12月06日'],
      ],
    },
  };

  function renderHeroPage(key) {
    var data = HERO_PAGES[key];
    if (!data) return;
    document.querySelectorAll('[data-hero-page]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-hero-page') === key);
    });
    var crumb = document.getElementById('hero-os-crumb');
    var title = document.getElementById('hero-os-title');
    var tagsWrap = document.getElementById('hero-os-tags');
    var callout = document.getElementById('hero-os-callout');
    var photo = document.getElementById('hero-os-photo');
    var list = document.getElementById('hero-os-tasks');

    if (crumb) crumb.textContent = data.breadcrumb;
    if (title) title.textContent = data.title;
    if (tagsWrap) {
      tagsWrap.innerHTML = data.tags
        .map(function (t) {
          return '<span class="mz-tag ' + t.cls + '">' + t.text + '</span>';
        })
        .join('');
    }
    if (callout) callout.textContent = data.callout;
    if (photo) photo.src = data.photo;
    if (list) {
      list.innerHTML = data.tasks
        .map(function (t) {
          return (
            '<label class="mz-os-check-item"><input type="checkbox" ' +
            (t.done ? 'checked' : '') +
            ' /><span>' +
            t.text +
            '</span></label>'
          );
        })
        .join('');
    }
  }

  function renderBridge(key) {
    var data = BRIDGE_SOURCES[key];
    if (!data) return;
    document.querySelectorAll('[data-source]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-source') === key);
    });
    var box = document.getElementById('bridge-result');
    if (box) {
      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">' +
        '<span class="mz-tag mz-tag--moss">' +
        data.saved +
        '</span>' +
        '<span style="font-family:var(--mz-font-mono);font-size:0.74rem;color:var(--mz-ink-subtle)">MOZHI CONTEXT SYNC</span></div>' +
        '<h4 style="margin:0 0 8px;font-size:1.05rem">' +
        data.title +
        '</h4><p style="margin:0;font-size:0.9rem;color:var(--mz-ink-muted);line-height:1.65">' +
        data.summary +
        '</p>';
    }
  }

  function renderTeamspace(key) {
    var data = TEAMSPACES[key];
    if (!data) return;
    document.querySelectorAll('[data-team]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-team') === key);
    });
    var sidebar = document.getElementById('team-os-sidebar');
    var table = document.getElementById('team-os-table');
    var header = document.getElementById('team-os-header');
    if (header) header.textContent = data.name;
    if (sidebar) {
      sidebar.innerHTML = data.pages
        .map(function (p, i) {
          return (
            '<div class="mz-os-page-btn ' +
            (i === 0 ? 'is-active' : '') +
            '" style="cursor:default">📄 ' +
            p +
            '</div>'
          );
        })
        .join('');
    }
    if (table) {
      table.innerHTML = data.rows
        .map(function (r) {
          return (
            '<tr><td style="font-weight:600">' +
            r[0] +
            '</td><td style="color:var(--mz-ink-muted)">' +
            r[1] +
            '</td><td><span class="mz-tag ' +
            r[3] +
            '">' +
            r[2] +
            '</span></td><td style="font-family:var(--mz-font-mono);font-size:0.76rem;color:var(--mz-ink-subtle)">' +
            r[4] +
            '</td></tr>'
          );
        })
        .join('');
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = String(dict[key]).replace(/\n/g, '<br>');
    });
    var toggle = document.getElementById('lang-toggle');
    if (toggle) toggle.textContent = lang === 'zh' ? 'EN' : '中文';
  }

  document.querySelectorAll('[data-hero-page]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderHeroPage(btn.getAttribute('data-hero-page'));
    });
  });

  document.querySelectorAll('[data-source]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderBridge(btn.getAttribute('data-source'));
    });
  });

  document.querySelectorAll('[data-team]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderTeamspace(btn.getAttribute('data-team'));
    });
  });

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  var modal = document.getElementById('demo-modal');
  document.querySelectorAll('[data-open-demo]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (modal) modal.classList.add('is-open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (modal) modal.classList.remove('is-open');
    });
  });

  var form = document.getElementById('demo-form');
  var fb = document.getElementById('demo-feedback');
  if (form && fb) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      fb.textContent = I18N[currentLang].modalDone;
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal) modal.classList.remove('is-open');
  });

  renderHeroPage('dougong');
  renderBridge('lidar');
  renderTeamspace('timber');
  applyLang('zh');
})();
