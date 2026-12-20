document.addEventListener('DOMContentLoaded', () => {
  // Language toggle (ZH / EN)
  const langBtn = document.getElementById('qs-lang-btn');
  let currentLang = 'zh';

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
      document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

      document.querySelectorAll('[data-zh]').forEach((el) => {
        const zh = el.getAttribute('data-zh');
        const en = el.getAttribute('data-en');
        if (currentLang === 'zh' && zh) el.innerHTML = zh;
        else if (currentLang === 'en' && en) el.innerHTML = en;
      });
    });
  }

  // Story scroll opacity scrub
  const storySpans = document.querySelectorAll('.qs-story-text span');
  window.addEventListener('scroll', () => {
    storySpans.forEach((span) => {
      const rect = span.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
        span.classList.add('active');
      }
    });
  });

  // Dark gallery thumbnail switcher
  const mainImg = document.getElementById('qs-main-gallery-img');
  const thumbs = document.querySelectorAll('.qs-thumb');
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
      const src = thumb.getAttribute('data-src');
      if (mainImg && src) {
        mainImg.src = src;
      }
    });
  });

  // Unit image angle switchers
  document.querySelectorAll('.qs-angle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.qs-unit-card');
      parent.querySelectorAll('.qs-angle-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const src = btn.getAttribute('data-src');
      const img = parent.querySelector('.qs-unit-img');
      if (img && src) {
        img.src = src;
      }
    });
  });

  // Estimator calculation
  const seasonCards = document.querySelectorAll('.qs-season-card');
  const nightsRange = document.getElementById('qs-nights-range');
  const nightsVal = document.getElementById('qs-nights-val');
  const totalPrice = document.getElementById('qs-total-price');

  let baseRate = 1280;
  seasonCards.forEach((card) => {
    card.addEventListener('click', () => {
      seasonCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      baseRate = parseInt(card.getAttribute('data-rate') || '1280', 10);
      updatePrice();
    });
  });

  if (nightsRange && nightsVal && totalPrice) {
    nightsRange.addEventListener('input', () => {
      nightsVal.textContent = nightsRange.value;
      updatePrice();
    });
  }

  function updatePrice() {
    if (!nightsRange || !totalPrice) return;
    const nights = parseInt(nightsRange.value, 10);
    const multiplier = nights >= 3 ? 0.9 : 1.0;
    const total = Math.round(baseRate * nights * multiplier);
    totalPrice.textContent = '¥' + total.toLocaleString();
  }
});
