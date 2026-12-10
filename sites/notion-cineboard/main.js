// ============================================================================
// CineBoard 帧迹制片台 — Interactive Film Production Workspace
// ============================================================================

const HERO_PAGES = {
  shotlist: {
    crumb: '《仲夏短片》制片总库 / 分镜脚本与机位表',
    badge: '已同步 18 名剧组成员',
    title: '第 07 场 · 午后玻璃天台双人对白分镜镜号表',
    callout: '🎬 <strong>制片提示</strong>：已完成 ARRI Alexa 35 测试定焦，建议 15:30 顺光开拍以匹配 5 号窗景反光。',
    img: '/src/assets/images/cineboard_film_crew_set_1796931444877.jpg',
    tasks: [
      { text: '确认 35mm / 50mm 定焦组与手持云台配重校准', done: true },
      { text: '核对主演第 2 幕亚麻衬衫与咖啡杯连戏道具', done: false },
      { text: '签发摄影组下午茶歇与夜场发电机静音备案', done: false },
    ],
  },
  wardrobe: {
    crumb: '美术与造型工位 / 人物定妆与布料色卡板',
    badge: '美术指导已锁定 V4',
    title: '女主角陈夏 · 日常松弛亚麻肌理与器物陈设 Moodboard',
    callout: '🎨 <strong>色彩校准</strong>：已自动关联 DaVinci 胶片模拟 LUT，暖陶土色布料在高光下不过曝。',
    img: '/src/assets/images/cineboard_wardrobe_moodboard_1796931426021.jpg',
    tasks: [
      { text: '完成 4 套亚麻与粗棉日常服样衣试妆拍立得归档', done: true },
      { text: '确认手工柴烧粗陶杯 3 件备用破损替换件', done: true },
      { text: '同步场地实拍窗框日光色温（5400K）至服化组', done: false },
    ],
  },
  callsheet: {
    crumb: '制片统筹组 / 明日通告单与档期台账',
    badge: '全组已查收回执',
    title: 'Day 03 · 上海外滩洋房实景转场与器材调度通告单',
    callout: '📅 <strong>通告预警</strong>：明日 17:45 日落余晖窗口仅 22 分钟，优先安排天台外景抢拍。',
    img: '/src/assets/images/cineboard_film_crew_set_1796931444877.jpg',
    tasks: [
      { text: '向 18 位演职员一键推送 07:30 集合班车定位', done: true },
      { text: '核验外景产权方夜间撤场静默时段许可书', done: true },
      { text: '结清昨日录音器材增补租金与场工餐补报销', done: false },
    ],
  },
};

const CONTEXT_SOURCES = {
  script: {
    tag: 'CONNECTED · SCRIPT BREAKDOWN SYNC',
    title: '剧本改稿一句，所有场次道具单与预算表实时同步',
    desc: '编剧在主文档修订第 12 场台词并加入「雨伞」后，帧迹自动把雨具标注进美术道具表、通知服装组备好防水风衣，并重新核算次日统筹时间。',
    metric: '跨组通告校对时间缩减：68% · 零漏场风险',
  },
  frameio: {
    tag: 'CONNECTED · FRAME.IO & ON-SET DAILIES',
    title: '现场监视器截图直连分镜笔记与后期剪辑时间码',
    desc: '场记在片场标注「NG 第 3 条表情最优」后，画面帧时间码瞬间挂载在对应分镜卡下，夜里剪辑师打开粗剪工程即可直接命中导演最满意一条。',
    metric: '每日样片回看筛选提效：2.4 小时 / 天',
  },
  resolve: {
    tag: 'CONNECTED · DAVINCI LUT PIPELINE',
    title: '摄影、美术与后期共用同一份实景色彩与曝光母版',
    desc: '定妆色卡与实景窗框测光读数全部沉淀至本片设计规格页，确保前期的布料挑选、片场监看灰度与最终调色风格 100% 一以贯之。',
    metric: '调色返工轮次由 4 轮降至 1 轮',
  },
  schedule: {
    tag: 'CONNECTED · CALL SHEET & TALENT HUB',
    title: '演员档期碰撞预警自动避开无效转场',
    desc: '排期表直接联动演员合约日期与外景地可租窗口；当某天预报大雨时，拖拽一行通告即可整套切换棚拍备选方案与器材单。',
    metric: '全组 18 名演职员档期零冲突',
  },
};

const TEAM_SPACES = {
  directing: {
    name: '导演分镜组 · 16 份页面',
    pages: ['🎬 分镜镜号与焦段矩阵', '📝 导演讲戏核心情绪卡', '🎥 运动轨迹与调度平面图', '✅ 每日 Pass 条目精选'],
    rows: [
      ['S07 天台午后对白长镜头走位', '林导演 / 摄影指导', '已过会', 'moss', 'ARRI 35mm T1.8'],
      ['S11 夜间出租车后座摇拍调度', '副导演组', '踩点中', 'amber', '车载吸盘架测试'],
      ['全片 42 组粗剪节奏板拼接预览', '剪辑指导', '待定剪', 'terra', '24fps 2.39:1'],
    ],
  },
  art: {
    name: '美术服装组 · 28 份清单',
    pages: ['👗 主角三幕服装色板', '🏺 重点陈设与连戏道具', '📍 实景家具摆放复原图', '📦 杀青返还清单'],
    rows: [
      ['女主亚麻套装 3 件备件做旧处理', '服装师 / 小周', '已定妆', 'moss', '自然光定色通过'],
      ['上海洋房书房茶几与手冲道具', '现场道具组', '备齐中', 'amber', '14 件清点入箱'],
      ['美术陈设超预算部分置换审核', '美术指导', '待批复', 'terra', '¥2,400 差额说明'],
    ],
  },
  camera: {
    name: '摄影灯光组 · 12 份参数单',
    pages: ['💡 主场景窗外柔光布光图', '🎞️ 自定义片场 LUT 参数库', '🔋 轨道车与移动电源配置'],
    rows: [
      ['4KW 镝灯穿窗模拟下午三点斜射', '灯光师 / 陈哥', '测试过', 'moss', '5600K 加半档 CTO'],
      ['低机位穿梭轨道车转弯半径实测', '机械组', '调试中', 'amber', '3.2m 铝合金曲轨'],
      ['无线跟焦图传备用电池租期延长', '摄影助理', '待确认', 'terra', '增补 2 天档期'],
    ],
  },
  prod: {
    name: '制片统筹组 · 通告总控台',
    pages: ['📅 每日分时段 Call Sheet', '🚗 演职员班车与餐宿表', '📑 外景场地授权与保险单'],
    rows: [
      ['Day 03 全组 18 人电子通告签收', '执行制片', '100% 已读', 'moss', '明早 07:30 发车'],
      ['外滩洋房夜间拍摄隔音审批', '外联制片', '办理中', 'amber', '居委会加急核准'],
      ['片尾字幕与音乐版权授权清零', '后期制片', '排期中', 'terra', '5 首独立曲目'],
    ],
  },
};

const state = {
  lang: 'zh',
  heroPage: 'shotlist',
  activeTeam: 'directing',
};

function renderHeroPage() {
  const page = HERO_PAGES[state.heroPage];
  document.getElementById('hero-crumb').textContent = page.crumb;
  document.getElementById('hero-badge').textContent = page.badge;
  document.getElementById('hero-title').textContent = page.title;
  document.getElementById('hero-callout').innerHTML = page.callout;
  document.getElementById('hero-photo').src = page.img;

  document.querySelectorAll('[data-hero-page]').forEach((b) => {
    b.classList.toggle('is-active', b.getAttribute('data-hero-page') === state.heroPage);
  });

  const tasksEl = document.getElementById('hero-tasks');
  tasksEl.innerHTML = page.tasks
    .map(
      (t, idx) => `
      <label class="cb-task ${t.done ? 'is-done' : ''}">
        <input type="checkbox" data-task-idx="${idx}" ${t.done ? 'checked' : ''} />
        <span>${t.text}</span>
      </label>`
    )
    .join('');
}

function renderTeamSpace(teamKey) {
  const t = TEAM_SPACES[teamKey];
  document.getElementById('team-side-name').textContent = t.name;
  document.getElementById('team-pages').innerHTML = t.pages.map((p) => `<li>${p}</li>`).join('');
  document.getElementById('team-rows').innerHTML = t.rows
    .map(
      ([title, owner, status, tone, spec]) => `
      <tr>
        <td><strong>${title}</strong></td>
        <td style="color:var(--cb-ink-muted)">${owner}</td>
        <td><span class="cb-tag cb-tag--${tone}">${status}</span></td>
        <td style="font-family:var(--cb-font-mono);font-size:0.78rem;color:var(--cb-ink-muted)">${spec}</td>
      </tr>`
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeroPage();
  renderTeamSpace(state.activeTeam);

  document.querySelectorAll('[data-hero-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroPage = btn.getAttribute('data-hero-page') || 'shotlist';
      renderHeroPage();
    });
  });

  document.getElementById('hero-tasks')?.addEventListener('change', (e) => {
    if (e.target.matches('[data-task-idx]')) {
      const idx = Number(e.target.getAttribute('data-task-idx'));
      HERO_PAGES[state.heroPage].tasks[idx].done = e.target.checked;
      renderHeroPage();
    }
  });

  document.querySelectorAll('[data-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-src');
      const data = CONTEXT_SOURCES[key];
      if (!data) return;
      document.querySelectorAll('[data-src]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.getElementById('bridge-tag').textContent = data.tag;
      document.getElementById('bridge-title').textContent = data.title;
      document.getElementById('bridge-desc').textContent = data.desc;
      document.getElementById('bridge-metric').textContent = data.metric;
    });
  });

  document.querySelectorAll('[data-team]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTeam = btn.getAttribute('data-team') || 'directing';
      document.querySelectorAll('[data-team]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderTeamSpace(state.activeTeam);
    });
  });

  const modal = document.getElementById('demo-modal-backdrop');
  document.querySelectorAll('[data-open-demo]').forEach((el) => {
    el.addEventListener('click', () => modal?.classList.add('is-open'));
  });
  document.getElementById('close-modal-btn')?.addEventListener('click', () => modal?.classList.remove('is-open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('is-open');
  });

  document.getElementById('demo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('demo-email')?.value.trim() || '';
    const msg = document.getElementById('demo-msg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (msg) msg.textContent = '请输入有效的常用工作邮箱。';
      return;
    }
    if (msg) msg.textContent = '✓ 已为您创建「仲夏剧组」试用模板包并发送至邮箱！';
  });

  const i18nCopy = {
    zh: {
      heroH1: '为影视剧组与内容团队<br />打造的统一制片大脑。',
      heroSub: '帧迹把散落的分镜脚本、定妆色板、摄影通告与后期调色单，汇流成全组与 AI 助手都能实时调取的活工作台。',
      nav1: '片场中枢',
      nav2: '跨工具串联',
      nav3: '分部门工作区',
    },
    en: {
      heroH1: 'One shared production desk<br />for modern film crews.',
      heroSub: 'CineBoard connects your shot lists, wardrobe boards, call sheets, and post notes into one living workspace for every crew member.',
      nav1: 'Workspace',
      nav2: 'Sync Hub',
      nav3: 'Crew Teams',
    },
  };

  document.getElementById('lang-toggle')?.addEventListener('click', (e) => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    e.target.textContent = state.lang === 'zh' ? 'EN' : '中文';
    const d = i18nCopy[state.lang];
    document.getElementById('hero-h1').innerHTML = d.heroH1;
    document.getElementById('hero-sub').textContent = d.heroSub;
    document.querySelector('[data-nav="1"]').textContent = d.nav1;
    document.querySelector('[data-nav="2"]').textContent = d.nav2;
    document.querySelector('[data-nav="3"]').textContent = d.nav3;
  });
});
