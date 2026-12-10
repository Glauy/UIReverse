const SKUS = [
  {
    id: 'whole-peeled',
    cat: 'pantry',
    color: '#e34226',
    code: 'YW-01',
    titleZh: '云滇整颗去皮番茄',
    titleEn: 'Whole Peeled Yunnan Heirloom',
    descZh: '元谋高山沙壤日晒鲜采，蒸汽瞬间去皮原汁浸泡，适合慢炖浓汤与手工披萨底酱。',
    descEn: 'Sun-ripened Yuanmou heirloom tomatoes steam-peeled whole in rich natural juice.',
    brix: '12° Brix · 无加糖盐',
    formats: ['400g 马口铁易拉罐', '800g 西餐主厨罐', '#10 餐饮 3kg 大罐'],
  },
  {
    id: 'marinara',
    cat: 'sauce',
    color: '#4c5520',
    code: 'YW-02',
    titleZh: '罗勒蒜香慢熬意面底酱',
    titleEn: 'Roasted Garlic & Basil Marinara',
    descZh: '冷榨特级初榨橄榄油爆香独头紫蒜，配鲜剪甜罗勒整锅微沸熬制 45 分钟。',
    descEn: 'Slow-simmered crushed tomatoes with roasted purple garlic and sweet basil.',
    brix: '15° Brix · 热灌无菌',
    formats: ['280g 琥珀玻璃瓶', '680g 家庭共享瓶', '2.5kg 联名软袋装'],
  },
  {
    id: 'pizza-sauce',
    cat: 'foodservice',
    color: '#bf1e1b',
    code: 'YW-03',
    titleZh: '窑烤纳波利披萨原生原浆',
    titleEn: 'Wood-Fired Style Pizza Base',
    descZh: '生冷榨过滤碎果肉搭配岩盐与牛至叶，450°C 石窑高温烘烤不焦苦不出水。',
    descEn: 'Cold-milled coarse tomato pulp seasoned lightly for 450°C wood-fired ovens.',
    brix: '14° Brix · 零浓缩回兑',
    formats: ['#10 餐饮 3kg 大罐', '5kg 烘焙中央厨房袋'],
  },
  {
    id: 'triple-paste',
    cat: 'pantry',
    color: '#64462b',
    code: 'YW-04',
    titleZh: '三倍浓缩日晒番茄膏',
    titleEn: 'Triple-Concentrated Tomato Paste',
    descZh: '每 6.2 公斤鲜果仅得 1 公斤丝滑膏体，自带焦糖梅纳风味，赋予高汤厚重醇鲜。',
    descEn: 'Vacuum-concentrated 3x heritage paste packed with deep umami and caramelized notes.',
    brix: '28–30° Brix',
    formats: ['170g 铝管挤压装', '400g 马口铁罐', '#10 餐饮 3kg 大罐'],
  },
  {
    id: 'crushed-coarse',
    cat: 'foodservice',
    color: '#f8583a',
    code: 'YW-05',
    titleZh: '粗粒压榨带籽番茄浆',
    titleEn: 'Crushed Coarse Tomato Pulp',
    descZh: '保留饱满果粒咬感与清甜果汁比例，专为酸汤肥牛、罗宋汤与小馆烩菜定制。',
    descEn: 'Chunky crushed tomatoes balancing bright acidity and silky tomato juice.',
    brix: '11° Brix · 现摘压榨',
    formats: ['400g 马口铁罐', '#10 餐饮 3kg 大罐', '10kg 冷链无菌袋'],
  },
  {
    id: 'amber-ketchup',
    cat: 'sauce',
    color: '#9e714c',
    code: 'YW-06',
    titleZh: '古法苹果醋琥珀沙司',
    titleEn: 'Orchard Vinegar Heritage Ketchup',
    descZh: '拒绝高果糖浆，采用烟台发酵苹果醋与八角丁香微辛慢收的成人味蕾番茄沙司。',
    descEn: 'Small-batch spiced ketchup sweetened with raw cane sugar and fermented apple cider vinegar.',
    brix: '26° Brix · 零防腐剂',
    formats: ['280g 玻璃瓶', '500g 餐饮挤压瓶'],
  },
  {
    id: 'litsea-salsa',
    cat: 'sauce',
    color: '#2d472c',
    code: 'YW-07',
    titleZh: '山野木姜子炭烤莎莎酱',
    titleEn: 'Charred Chili & Litsea Salsa',
    descZh: '炭火炙烤二荆条与元谋番茄，点睛加入滇西山胡椒木姜子精油，酸辣鲜冽爽口。',
    descEn: 'Fire-roasted highland chilies and Yunnan litsea oil layered into chunky tomato salsa.',
    brix: '13° Brix · 地方联名款',
    formats: ['240g 玻璃罐', '2kg 餐酒馆蘸料桶'],
  },
  {
    id: 'clear-juice',
    cat: 'pantry',
    color: '#3a430c',
    code: 'YW-08',
    titleZh: '冷榨高原早安番茄清饮',
    titleEn: 'Cold-Pressed Highland Tomato Juice',
    descZh: '采摘后 6 小时内瞬时巴氏轻杀菌，微添海盐与西芹籽，呈清透红宝石质感。',
    descEn: 'Pressed within 6 hours of harvest with a whisper of sea salt and celery seed.',
    brix: '8° Brix · 直饮纯果',
    formats: ['250ml 铝罐 12 听箱', '750ml 调酒吧玻璃瓶'],
  },
];

let currentLang = 'zh';
let activeCat = 'all';
let selectedSku = SKUS[0];

const skuGrid = document.getElementById('sku-grid');
const modal = document.getElementById('sku-modal');
const modalTitle = document.getElementById('modal-sku-title');
const modalDesc = document.getElementById('modal-sku-desc');
const modalBrix = document.getElementById('modal-sku-brix');
const modalPacks = document.getElementById('modal-pack-pills');
const modalConfirm = document.getElementById('modal-sample-status');
const langBtn = document.getElementById('yw-lang-toggle');

function renderSkus() {
  if (!skuGrid) return;
  const list = activeCat === 'all' ? SKUS : SKUS.filter((item) => item.cat === activeCat);
  skuGrid.innerHTML = list
    .map(
      (item) => `
      <button type="button" class="yw-sku-card" data-sku="${item.id}">
        <div class="yw-tin-illustration">
          <div class="yw-tin-can">
            <div class="yw-tin-lid"></div>
            <div class="yw-tin-band" style="background:${item.color}">${item.code}</div>
            <div style="font-size:0.6rem;font-weight:700;text-align:center;color:#47321f;">YUNWEI</div>
          </div>
        </div>
        <div>
          <h3 class="yw-sku-title">${currentLang === 'zh' ? item.titleZh : item.titleEn}</h3>
          <p class="yw-sku-desc">${currentLang === 'zh' ? item.descZh : item.descEn}</p>
        </div>
        <div class="yw-sku-meta">
          <span>${item.brix}</span>
          <span>${currentLang === 'zh' ? '查看规格 & 试样 →' : 'Specs & Sample →'}</span>
        </div>
      </button>
    `
    )
    .join('');

  skuGrid.querySelectorAll('[data-sku]').forEach((btn) => {
    btn.addEventListener('click', () => openSkuModal(btn.dataset.sku));
  });
}

function openSkuModal(skuId) {
  const item = SKUS.find((s) => s.id === skuId);
  if (!item || !modal) return;
  selectedSku = item;
  modalTitle.textContent = currentLang === 'zh' ? item.titleZh : item.titleEn;
  modalDesc.textContent = currentLang === 'zh' ? item.descZh : item.descEn;
  modalBrix.textContent = `${item.code} · ${item.brix}`;
  modalConfirm.textContent = '';

  modalPacks.innerHTML = item.formats
    .map(
      (fmt, idx) =>
        `<button type="button" class="yw-pack-pill ${idx === 0 ? 'is-selected' : ''}" data-fmt="${fmt}">${fmt}</button>`
    )
    .join('');

  modalPacks.querySelectorAll('.yw-pack-pill').forEach((p) => {
    p.addEventListener('click', () => {
      modalPacks.querySelectorAll('.yw-pack-pill').forEach((x) => x.classList.remove('is-selected'));
      p.classList.add('is-selected');
    });
  });

  modal.hidden = false;
}

document.getElementById('close-sku-modal')?.addEventListener('click', () => {
  if (modal) modal.hidden = true;
});

modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});

document.getElementById('request-sample-btn')?.addEventListener('click', () => {
  const activeFmt = modalPacks.querySelector('.is-selected')?.dataset.fmt || selectedSku.formats[0];
  modalConfirm.textContent =
    currentLang === 'zh'
      ? `已将「${selectedSku.titleZh}（${activeFmt}）」列入试样清单，配方工程师将在 24 小时内回电。`
      : `Added ${selectedSku.titleEn} (${activeFmt}) to your sample dispatch box.`;
});

document.querySelectorAll('.yw-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.yw-tab').forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeCat = tab.dataset.cat || 'all';
    renderSkus();
  });
});

document.querySelectorAll('.yw-faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.yw-faq-item');
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.yw-faq-item').forEach((row) => row.classList.remove('is-open'));
    if (!isOpen) item.classList.add('is-open');
  });
});

document.getElementById('yw-inquiry-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const statusEl = document.getElementById('yw-inquiry-status');
  if (statusEl) {
    statusEl.textContent =
      currentLang === 'zh'
        ? '已收到您的联名/代工需求，苏州无菌罐装工坊配方经理将于当日与您联系。'
        : 'Thank you — our Suzhou canning formulation lead will respond today.';
  }
});

langBtn?.addEventListener('click', () => {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
  document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
    el.textContent = currentLang === 'zh' ? el.dataset.zh : el.dataset.en;
  });
  renderSkus();
});

renderSkus();
