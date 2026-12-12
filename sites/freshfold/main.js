(function () {
  var lang = 'zh';
  var langBtn = document.getElementById('rj-lang-btn');

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    var nodes = document.querySelectorAll('[data-zh][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var val = nodes[i].getAttribute(lang === 'zh' ? 'data-zh' : 'data-en');
      if (val) nodes[i].innerHTML = val;
    }
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(lang === 'zh' ? 'en' : 'zh');
    });
  }

  var filterBtns = document.querySelectorAll('.rj-ledger-filter');
  var ledgerRows = document.querySelectorAll('.rj-ledger-row');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-cat');
      filterBtns.forEach(function (b) { b.classList.remove('rj-btn--cobalt'); });
      btn.classList.add('rj-btn--cobalt');
      ledgerRows.forEach(function (row) {
        row.style.display = cat === 'all' || row.getAttribute('data-cat') === cat ? 'flex' : 'none';
      });
    });
  });

  document.querySelectorAll('.rj-faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.rj-faq-item');
      var isOpen = item && item.classList.contains('is-open');
      document.querySelectorAll('.rj-faq-item').forEach(function (el) { el.classList.remove('is-open'); });
      if (item && !isOpen) item.classList.add('is-open');
    });
  });

  var backdrop = document.getElementById('rj-modal-backdrop');
  var closeBtn = document.getElementById('rj-modal-close');
  var form = document.getElementById('rj-pickup-form');
  var msg = document.getElementById('rj-pickup-msg');
  var planSel = document.getElementById('rj-pickup-plan');

  document.querySelectorAll('[data-open-pickup]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-open-pickup');
      if (planSel && target) planSel.value = target;
      if (backdrop) backdrop.classList.add('is-open');
      if (msg) msg.textContent = '';
    });
  });

  if (closeBtn && backdrop) {
    closeBtn.addEventListener('click', function () { backdrop.classList.remove('is-open'); });
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) backdrop.classList.remove('is-open');
    });
  }

  var reelBtn = document.getElementById('rj-open-reel');
  var reelBackdrop = document.getElementById('rj-reel-backdrop');
  var reelClose = document.getElementById('rj-reel-close');
  if (reelBtn && reelBackdrop) {
    reelBtn.addEventListener('click', function () {
      reelBackdrop.classList.add('is-open');
    });
  }
  if (reelClose && reelBackdrop) {
    reelClose.addEventListener('click', function () { reelBackdrop.classList.remove('is-open'); });
    reelBackdrop.addEventListener('click', function (e) {
      if (e.target === reelBackdrop) reelBackdrop.classList.remove('is-open');
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var addr = document.getElementById('rj-pickup-addr').value.trim();
      var phone = document.getElementById('rj-pickup-phone').value.trim();
      if (!addr || !phone) {
        msg.textContent = lang === 'zh' ? '请填写取袋地址与手机号以安排专车收取。' : 'Enter address and phone to dispatch pickup.';
        return;
      }
      msg.textContent =
        lang === 'zh'
          ? '已安排预约！专人将在选定时段携独立抗菌袋上门封签取件，48 小时内蓬松送回。'
          : 'Pickup scheduled! Driver arrives in your 2h window with isolated sealed canvas bags.';
    });
  }
})();
