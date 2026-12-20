document.addEventListener('DOMContentLoaded', () => {
  // Language toggle (ZH / EN)
  const langBtn = document.getElementById('xt-lang-btn');
  let currentLang = 'zh';

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
      document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

      document.querySelectorAll('[data-zh]').forEach((el) => {
        const zh = el.getAttribute('data-zh');
        const en = el.getAttribute('data-en');
        if (currentLang === 'zh' && zh) {
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = zh;
          } else {
            el.innerHTML = zh;
          }
        } else if (currentLang === 'en' && en) {
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = en;
          } else {
            el.innerHTML = en;
          }
        }
      });
    });
  }

  // Interactive space-type chips
  const chips = document.querySelectorAll('.xt-chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // Quote form submission simulation
  const form = document.getElementById('xt-quote-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert(currentLang === 'zh' ? '勘测预约已收到！我们的微景造景师将在 2 小时内与您联系。' : 'Consultation request received! Our scaping expert will contact you shortly.');
    });
  }
});
