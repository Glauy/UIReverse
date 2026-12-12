(function () {
  var lang = 'zh';
  var langBtn = document.getElementById('by-lang-btn');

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

  // Word-by-word scroll reveal for About narrative
  var words = document.querySelectorAll('.by-scrub-word');
  function updateScrub() {
    var quote = document.getElementById('by-scrub-quote');
    if (!quote || !words.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach(function (w) { w.classList.add('is-lit'); });
      return;
    }
    var rect = quote.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    var litCount = Math.floor(progress * words.length);
    for (var i = 0; i < words.length; i++) {
      if (i <= litCount) words[i].classList.add('is-lit');
      else words[i].classList.remove('is-lit');
    }
  }
  window.addEventListener('scroll', updateScrub, { passive: true });
  updateScrub();

  // Unit angle pills switcher
  var angleBtns = document.querySelectorAll('.by-angle-btn');
  angleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.by-unit-card');
      if (!card) return;
      var img = card.querySelector('.by-unit-media img');
      var src = btn.getAttribute('data-img');
      if (img && src) img.src = src;
      card.querySelectorAll('.by-angle-btn').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  });

  // Dark Gallery thumbnail switcher
  var galleryMain = document.getElementById('by-gallery-main');
  var galleryCaption = document.getElementById('by-gallery-caption');
  var thumbs = document.querySelectorAll('.by-thumb-btn');
  thumbs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.getAttribute('data-src');
      var capZh = btn.getAttribute('data-cap-zh');
      var capEn = btn.getAttribute('data-cap-en');
      if (galleryMain && src) galleryMain.src = src;
      if (galleryCaption) {
        galleryCaption.setAttribute('data-zh', capZh || '');
        galleryCaption.setAttribute('data-en', capEn || '');
        galleryCaption.textContent = lang === 'zh' ? capZh : capEn;
      }
      thumbs.forEach(function (t) { t.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  });

  // Seasonal Rate & Direct Stay Estimator
  var basePrice = 1680;
  var nights = 2;
  var unitAdd = 0;
  var seasonCards = document.querySelectorAll('.by-season-card');
  var nightsInput = document.getElementById('by-nights-input');
  var nightsLabel = document.getElementById('by-nights-val');
  var estTotal = document.getElementById('by-est-total');
  var unitBtns = document.querySelectorAll('.by-seg-btn');

  function calcTotal() {
    var raw = (basePrice + unitAdd) * nights;
    var discount = nights >= 3 ? 0.9 : 1;
    var total = Math.round(raw * discount);
    if (nightsLabel) nightsLabel.textContent = String(nights);
    if (estTotal) estTotal.textContent = '¥' + total.toLocaleString('en-US');
  }

  seasonCards.forEach(function (card) {
    card.addEventListener('click', function () {
      seasonCards.forEach(function (c) { c.classList.remove('is-selected'); });
      card.classList.add('is-selected');
      basePrice = parseInt(card.getAttribute('data-rate') || '1680', 10);
      calcTotal();
    });
  });

  unitBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      unitBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      unitAdd = parseInt(btn.getAttribute('data-add') || '0', 10);
      calcTotal();
    });
  });

  if (nightsInput) {
    nightsInput.addEventListener('input', function () {
      nights = parseInt(nightsInput.value || '2', 10);
      calcTotal();
    });
  }
  calcTotal();

  // Borderless FAQ accordion
  document.querySelectorAll('.by-faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.by-faq-item');
      var wasOpen = item && item.classList.contains('is-open');
      document.querySelectorAll('.by-faq-item').forEach(function (el) { el.classList.remove('is-open'); });
      if (item && !wasOpen) item.classList.add('is-open');
    });
  });

  // Booking Dialog Modal
  var backdrop = document.getElementById('by-modal-backdrop');
  var closeBtn = document.getElementById('by-modal-close');
  var form = document.getElementById('by-booking-form');
  var msg = document.getElementById('by-booking-msg');
  var unitSelect = document.getElementById('by-unit-select');

  document.querySelectorAll('[data-open-booking]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var target = trigger.getAttribute('data-open-booking');
      if (unitSelect && target) unitSelect.value = target;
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

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var contact = document.getElementById('by-contact-input').value.trim();
      if (!contact) {
        msg.textContent = lang === 'zh' ? '请留下手机号或微信，主理人将在 2 小时内回复档期。' : 'Please enter phone or WeChat so our host can confirm dates.';
        return;
      }
      msg.textContent = lang === 'zh' ? '已收到直订意向！威海营地管家将在 2 小时内与您核对潮汐房态。' : 'Request received. Our Weihai cliff host will confirm availability within 2 hours.';
    });
  }
})();
