const DISCIPLINES = {
  kitchen: {
    titleZh: '定制餐厨 · 烟火与器物的尺度',
    titleEn: 'Bespoke Kitchens · Measured for Ritual',
    copyZh: '以北美白橡木隐形竖格栅搭配亚光洞石中岛台面，隐藏式滑轨电器柜使备餐动线干净利落，在清晨光线中保持静谧有序的材质呼吸。',
    copyEn: 'Warm slatted white oak islands paired with honed travertine slabs and concealed appliance larders tailored for daily culinary calm.',
    img: '/src/assets/images/shuxi_timber_kitchen_hero_1796933073780.jpg',
    swatches: [
      { nameZh: '烟熏白橡木 · 亚光木蜡油', nameEn: 'Smoked White Oak', color: '#c49d71', noteZh: '含水率稳定在 8.5%，保留直纹触感，接缝控制 1.5mm。', noteEn: 'Kiln-stabilized 8.5% moisture quarter-sawn oak with 1.5mm shadow reveals.' },
      { nameZh: '罗马米黄洞石 · 哑光酸洗', nameEn: 'Honed Roman Travertine', color: '#dfd6c3', noteZh: '30mm 整板倒角水磨边，防油渗纳米封孔处理。', noteEn: '30mm solid slab with chamfered bullnose edge and matte mineral seal.' },
      { nameZh: '手擦熟铜青铜拉丝件', nameEn: 'Aged Bronze Hardware', color: '#473624', noteZh: '随日照与手温自然氧化包浆，配定制阻尼铰链。', noteEn: 'Hand-patinated architectural bronze developing subtle living luster over years.' },
    ],
  },
  bath: {
    titleZh: '石材卫浴 · 晨雾中的水石禅境',
    titleEn: 'Stone Bathrooms · Quiet Morning Sanctuary',
    copyZh: '整块天然石灰岩掏空一体台盆悬浮于实木托架，隔断引入竖向实木格栅透光不透影，让日常洗漱回归沉静与自然光影。',
    copyEn: 'Monolithic carved limestone basins resting on floating timber ledges behind slatted daylight privacy screens.',
    img: '/src/assets/images/shuxi_stone_bath_sanctuary_1796933071566.jpg',
    swatches: [
      { nameZh: '整石雕刻石灰岩盆', nameEn: 'Monolithic Limestone', color: '#cfc4b1', noteZh: '整料 CNC 掏槽后手工精修转角，无拼缝渗漏隐患。', noteEn: 'Carved from a single quarry block with hand-honed inner radius.' },
      { nameZh: '防潮柚木格栅屏风', nameEn: 'Teak Privacy Louvers', color: '#b48759', noteZh: '高油脂缅甸柚木配合暗藏不锈钢穿心杆防变形。', noteEn: 'Moisture-resistant slatted Burmese teak with concealed steel tension rods.' },
      { nameZh: '暗装微水泥墙面', nameEn: 'Mineral Microcement', color: '#ece6da', noteZh: '全屋无踢脚线一体收口，湿区抗水汽零接缝。', noteEn: 'Seamless matte lime-mineral plaster rated for high-humidity wet zones.' },
    ],
  },
  interior: {
    titleZh: '茶室与起居 · 院落光线的留白延展',
    titleEn: 'Tea & Living Interiors · Framed Courtyard Light',
    copyZh: '低矮黑胡桃木框布艺榻配合和纸障子推拉门，滤过正午强光为柔和漫射影，为城市住宅保留一方可静坐品茗的院落厅堂。',
    copyEn: 'Low walnut daybeds, woven linen upholstery, and paper-diffused sliding screens that soften afternoon glare into quiet shadow play.',
    img: '/src/assets/images/shuxi_tea_living_atelier_1796933074245.jpg',
    swatches: [
      { nameZh: '黑胡桃隼卯框架', nameEn: 'Mortised Walnut Frame', color: '#5b3f2b', noteZh: '传统明榫加暗销结构，全件可拆装随居家迁徙。', noteEn: 'Joinery-first solid walnut construction with zero exposed fasteners.' },
      { nameZh: '原色亚麻高支织物', nameEn: 'Unbleached Belgian Linen', color: '#d8cfb9', noteZh: '480g 重磅原麻可拆洗坐垫套，透气亲肤。', noteEn: '480gsm heavy woven raw linen removable covers.' },
      { nameZh: '桑皮和纸夹绢移门', nameEn: 'Mulberry Shoji Lattice', color: '#f5efe0', noteZh: '双层防撕夹丝和纸，透光率 68% 柔化庭院枝影。', noteEn: 'Laminated mulberry fiber screens diffusing harsh glare at 68% transmittance.' },
    ],
  },
};

let lang = 'zh';
let activeDisc = 'kitchen';
let activeSwatchIdx = 0;
let apptMode = 'showroom';

function renderExplorer() {
  const data = DISCIPLINES[activeDisc];
  if (!data) return;
  document.getElementById('sx-exp-img').src = data.img;
  document.getElementById('sx-exp-title').textContent = lang === 'zh' ? data.titleZh : data.titleEn;
  document.getElementById('sx-exp-copy').textContent = lang === 'zh' ? data.copyZh : data.copyEn;

  const row = document.getElementById('sx-swatch-row');
  row.innerHTML = data.swatches
    .map(
      (s, i) => `
      <button type="button" class="sx-swatch-btn ${i === activeSwatchIdx ? 'is-active' : ''}" data-sw="${i}">
        <span class="sx-swatch-dot" style="background:${s.color}"></span>
        <span>${lang === 'zh' ? s.nameZh : s.nameEn}</span>
      </button>
    `
    )
    .join('');

  const cur = data.swatches[activeSwatchIdx] || data.swatches[0];
  document.getElementById('sx-material-note').textContent = lang === 'zh' ? cur.noteZh : cur.noteEn;

  row.querySelectorAll('.sx-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSwatchIdx = Number(btn.dataset.sw);
      renderExplorer();
    });
  });
}

document.querySelectorAll('.sx-disc-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sx-disc-tab').forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeDisc = tab.dataset.disc || 'kitchen';
    activeSwatchIdx = 0;
    renderExplorer();
  });
});

document.querySelectorAll('.sx-appt-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sx-appt-tab').forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    apptMode = tab.dataset.mode || 'showroom';
    const submitBtn = document.getElementById('sx-appt-submit');
    const addrWrap = document.getElementById('sx-extra-field');
    if (apptMode === 'magazine') {
      submitBtn.textContent = lang === 'zh' ? '免费寄送 2026 季刊样册' : 'Request 2026 Print Magazine';
      addrWrap.style.display = 'grid';
    } else {
      submitBtn.textContent = lang === 'zh' ? '预约杭州展厅 1 对 1 到访' : 'Book Private Showroom Visit';
      addrWrap.style.display = 'none';
    }
  });
});

document.getElementById('sx-appt-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('sx-appt-status');
  status.textContent =
    apptMode === 'magazine'
      ? lang === 'zh'
        ? '《疏溪居志 · Vol.08》纸质版将在 48 小时内寄出，附赠 4 枚实木与洞石实物样片。'
        : 'Your print lookbook & material sample envelope will ship within 48 hours.'
      : lang === 'zh'
        ? '已为您预留杭州西溪展厅 1 对 1 主案设计师接待时段，确认函已发送至您的邮箱。'
        : 'Private Hangzhou showroom session reserved — our lead architect will confirm by email.';
});

document.getElementById('sx-lang-btn')?.addEventListener('click', (e) => {
  lang = lang === 'zh' ? 'en' : 'zh';
  e.currentTarget.textContent = lang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
    el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  });
  renderExplorer();
});

renderExplorer();
