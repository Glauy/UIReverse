(function () {
  // Interactive Program Card Selection
  const pastelCards = document.querySelectorAll('.pastel-card');
  const focusBanner = document.getElementById('trackFocusBanner');
  const modalTrackInput = document.getElementById('bpTrackInput');

  function selectTrack(trackLabel) {
    if (focusBanner) {
      focusBanner.innerHTML = `当前选定路径：<strong>${trackLabel}</strong>`;
    }
    if (modalTrackInput) {
      modalTrackInput.value = trackLabel;
    }
  }

  pastelCards.forEach((card) => {
    card.addEventListener('click', () => {
      pastelCards.forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
      const label = card.getAttribute('data-track');
      if (label) selectTrack(label);
    });
  });

  // Step Pills Photo Swap
  const stepPills = document.querySelectorAll('.tilted-pill');
  const stepImg = document.getElementById('stepShowcaseImg');
  stepPills.forEach((pill) => {
    const activate = () => {
      stepPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const src = pill.getAttribute('data-img');
      if (src && stepImg) stepImg.src = src;
    };
    pill.addEventListener('click', activate);
    pill.addEventListener('focus', activate);
  });

  // Modal Triggers (Top, Hero, Level tiles, Hybrid schedule, Plan cards, Closing CTA)
  const modal = document.getElementById('bpModal');
  const form = document.getElementById('bpForm');
  const statusEl = document.getElementById('bpFormStatus');

  function openTrialModal(prefill) {
    if (prefill && modalTrackInput) {
      modalTrackInput.value = prefill;
    }
    if (statusEl) statusEl.textContent = '';
    modal?.classList.add('is-open');
    modal?.setAttribute('aria-hidden', 'false');
  }

  function closeTrialModal() {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('topTrialBtn')?.addEventListener('click', () => openTrialModal());
  document.getElementById('heroTrialBtn')?.addEventListener('click', () => openTrialModal());
  document.getElementById('limeScheduleBtn')?.addEventListener('click', () => openTrialModal('周末馆内导览 & 安福路工坊试听'));
  document.getElementById('closingTrialBtn')?.addEventListener('click', () => openTrialModal());
  document.getElementById('bpCloseBtn')?.addEventListener('click', closeTrialModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeTrialModal();
  });

  document.querySelectorAll('.level-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      openTrialModal(tile.getAttribute('data-level') || '');
    });
  });

  document.querySelectorAll('.plan-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openTrialModal(btn.getAttribute('data-plan') || '');
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (statusEl) {
      statusEl.textContent = '✓ 已登记试听观察席位（单号 SY-2026-108）。班主任将于两小时内确认本周六美术馆入口集合牌号。';
    }
  });

  // Bilingual ZH / EN toggle
  const I18N = {
    zh: {
      nav_home: '首页',
      nav_programs: '兴趣路径',
      nav_mentors: '带队导师',
      nav_plans: '月度方案',
      nav_faq: '家长问答',
      nav_cta: '预约首次伴学',
      hero_pill: '• 面向 7–16 岁 · 馆内实景伴学 & 工坊装帧',
      hero_line1: '跟着好奇心走近',
      hero_line2: '真实的',
      hero_accent: '博物现场',
      cta_free: '预约免费试听观察课',
      cta_browse: '浏览四大路径',
      pick_pre: '选一条',
      pick_accent: '兴趣路径',
      btn_all_prog: '查看对应阶段'
    },
    en: {
      nav_home: 'Home',
      nav_programs: 'Tracks',
      nav_mentors: 'Mentors',
      nav_plans: 'Plans',
      nav_faq: 'FAQ',
      nav_cta: 'Book Trial',
      hero_pill: '• Ages 7–16 · Museums & Bindery Studio',
      hero_line1: 'Field Walks Built',
      hero_line2: 'for Curious',
      hero_accent: 'Minds',
      cta_free: 'Try a Free Gallery Walk',
      cta_browse: 'Browse Tracks',
      pick_pre: 'Pick a',
      pick_accent: 'pathway',
      btn_all_prog: 'Match Age Tier'
    }
  };

  let cur = 'zh';
  document.getElementById('bpLangBtn')?.addEventListener('click', () => {
    cur = cur === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = cur === 'zh' ? 'zh-CN' : 'en';
    const d = I18N[cur];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && d[k]) el.textContent = d[k];
    });
  });
})();
