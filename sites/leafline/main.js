(function () {
  var lang = 'zh';
  var langBtn = document.getElementById('xt-lang-btn');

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

  var selectedSpace = '办公空间';
  var spaceChips = document.querySelectorAll('.xt-space-chip');
  spaceChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      spaceChips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      selectedSpace = chip.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en') || chip.textContent;
    });
  });

  var planField = document.getElementById('xt-quote-note');
  document.querySelectorAll('[data-pick-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var plan = btn.getAttribute('data-pick-plan');
      if (planField && plan) {
        planField.value = (lang === 'zh' ? '意向维保方案：' : 'Selected Plan: ') + plan;
      }
      var target = document.getElementById('quote');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  var quoteForm = document.getElementById('xt-quote-form');
  var quoteMsg = document.getElementById('xt-quote-msg');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('xt-q-name').value.trim();
      var contact = document.getElementById('xt-q-contact').value.trim();
      if (!name || !contact) {
        quoteMsg.textContent = lang === 'zh' ? '请填写联系人与手机号/邮箱以便预约测光。' : 'Please fill in your name and contact info.';
        return;
      }
      quoteMsg.textContent =
        lang === 'zh'
          ? '已收到（' + selectedSpace + '）测光预约！水景顾问将在 1 个工作日内联系确认档期。'
          : 'Site survey booked for ' + selectedSpace + '. A scaper will respond within 1 business day.';
    });
  }

  document.querySelectorAll('.xt-faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.xt-faq-item');
      var isOpen = item && item.classList.contains('is-open');
      document.querySelectorAll('.xt-faq-item').forEach(function (el) { el.classList.remove('is-open'); });
      if (item && !isOpen) item.classList.add('is-open');
    });
  });

  var newsForm = document.getElementById('xt-news-form');
  var newsMsg = document.getElementById('xt-news-msg');
  if (newsForm) {
    newsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('xt-news-email').value.trim();
      if (!email || email.indexOf('@') === -1) {
        newsMsg.textContent = lang === 'zh' ? '请输入有效邮箱地址。' : 'Enter a valid email address.';
        return;
      }
      newsMsg.textContent = lang === 'zh' ? '订阅成功：将发送季度溪流造景样缸图册。' : 'Subscribed to our seasonal aquascape lookbook.';
    });
  }
})();
