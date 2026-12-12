(function () {
  const html = document.documentElement;
  const langBtn = document.getElementById('hd-lang-toggle');
  let isEn = false;

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      isEn = !isEn;
      langBtn.textContent = isEn ? '中文' : 'EN';
      html.lang = isEn ? 'en' : 'zh-CN';
      document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
        const val = el.getAttribute(isEn ? 'data-en' : 'data-zh');
        if (!val) return;
        if (el.tagName === 'INPUT') {
          el.setAttribute('placeholder', val);
        } else {
          el.innerHTML = val;
        }
      });
    });
  }

  // Navbar dropdown toggle
  const dd = document.getElementById('hd-programs-dd');
  if (dd) {
    const btn = dd.querySelector('.hd-dropdown-btn');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      dd.classList.remove('is-open');
      btn?.setAttribute('aria-expanded', 'false');
    });
  }

  // Step 01 Embedded Confidential Intake Checklist
  const intakeList = document.getElementById('hd-intake-list');
  const intakeNote = document.getElementById('hd-intake-note');
  if (intakeList && intakeNote) {
    intakeList.querySelectorAll('.hd-assay-row').forEach((row) => {
      row.addEventListener('click', () => {
        intakeList.querySelectorAll('.hd-assay-row').forEach((r) => r.classList.remove('is-active'));
        row.classList.add('is-active');
        const note = row.getAttribute(isEn ? 'data-note-en' : 'data-note-zh');
        if (note) intakeNote.textContent = note;
      });
    });
  }

  // S6: 4 Simultaneous Animated Balance-Sheet Progress Bars
  const HOUSEHOLD_CASES = {
    tech: {
      id: 'AUDIT ID · HD-2026-0419',
      name: '林先生夫妇 · 34 岁上海（高管期权集中 / 保单重叠）',
      delta: '每年减少冗余保费与基金申赎损耗约 ¥46,000',
      score: '+34 PTS',
      bars: [
        { w: '90%', txt: '90 / 100 · 11.5 MO' },
        { w: '94%', txt: '94 / 100 · NO OVERLAP' },
        { w: '86%', txt: '86 / 100 · -1.6% YR' },
        { w: '89%', txt: '89 / 100 · BALANCED' }
      ]
    },
    doctor: {
      id: 'AUDIT ID · HD-2026-0703',
      name: '顾医生家庭 · 42 岁杭州（置换二套首付 / 父母养老）',
      delta: '保留 10 个月现金安全垫的同时压低负债月供比至 24%',
      score: '+39 PTS',
      bars: [
        { w: '92%', txt: '92 / 100 · 10.2 MO' },
        { w: '88%', txt: '88 / 100 · COVERED' },
        { w: '93%', txt: '93 / 100 · TAX-OPT' },
        { w: '91%', txt: '91 / 100 · LOW-DRIFT' }
      ]
    }
  };

  document.querySelectorAll('.hd-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.hd-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const key = tab.getAttribute('data-case');
      const c = HOUSEHOLD_CASES[key];
      if (!c) return;
      document.getElementById('hd-report-id').textContent = c.id;
      document.getElementById('hd-report-name').textContent = c.name;
      document.getElementById('hd-report-delta').textContent = c.delta;
      document.getElementById('hd-report-score').textContent = c.score;
      c.bars.forEach((b, idx) => {
        const fill = document.getElementById('hd-bar-f' + (idx + 1));
        const val = document.getElementById('hd-bar-v' + (idx + 1));
        if (fill) fill.style.width = b.w;
        if (val) val.textContent = b.txt;
      });
    });
  });

  // S6 Bottom Inline Two-Minute Quiz Matcher
  const quizBtns = document.getElementById('hd-quiz-btns');
  const quizResult = document.getElementById('hd-quiz-result');
  if (quizBtns && quizResult) {
    quizBtns.querySelectorAll('.hd-quiz-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizBtns.querySelectorAll('.hd-quiz-chip').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        quizResult.textContent = btn.getAttribute('data-rec') || '';
      });
    });
  }

  // S7 Interactive 3-Slide Testimonial Switcher
  const SLIDES = [
    {
      tag: 'CASE 01 / 03 · 上海徐汇',
      img: '/src/assets/images/hengdu_atelier_hero_1797026816972.jpg',
      quote: '“之前两口子加起来买了七家公司的理财、基金和分红险，行情一震荡就睡不好。在衡度把账面合并理清之后，单每年少交的冗余保费和申购费就远超咨询费本身。”',
      author: '林先生夫妇（34 岁科技行业 · 90 天配置重塑客户）',
      m1: '¥4.6 万',
      l1: '年均压降隐性费率支出',
      m2: '11.5 个月',
      l2: '高流动家庭备用金水位'
    },
    {
      tag: 'CASE 02 / 03 · 杭州西湖',
      img: '/src/assets/images/hengdu_partner_portrait_1797026817497.jpg',
      quote: '“医生工作连轴转，根本没时间研究银行理财底层到底买了什么。衡度的季度复盘表只花我们二十分钟对账，父母大病医疗险也趁机一次配踏实了。”',
      author: '顾医生夫妇（42 岁医疗行业 · 年度家庭顾问）',
      m1: '-38%',
      l1: '多余保费预算削减比例',
      m2: '24%',
      l2: '稳健降压后的房贷月供比'
    },
    {
      tag: 'CASE 03 / 03 · 北京海淀',
      img: '/src/assets/images/hengdu_coast_cta_1797026819181.jpg',
      quote: '“原本还在犹豫要不要咬牙提前还光所有房贷，陈老师用压测表跑完才发现留足现金缓冲反而是当下最稳的选择，彻底打消了心里的焦躁感。”',
      author: '沈先生（39 岁法律合伙人 · 单次体检加购全案）',
      m1: '60+ 因子',
      l1: '全资产脱敏完成量化扫描',
      m2: '+41%',
      l2: '极端场景现金抗跌缓冲'
    }
  ];

  let slideIdx = 0;
  function renderSlide(nextIdx) {
    slideIdx = (nextIdx + SLIDES.length) % SLIDES.length;
    const s = SLIDES[slideIdx];
    document.getElementById('hd-slide-tag').textContent = s.tag;
    document.getElementById('hd-slide-img').src = s.img;
    document.getElementById('hd-slide-quote').textContent = s.quote;
    document.getElementById('hd-slide-author').textContent = s.author;
    document.getElementById('hd-slide-m1').textContent = s.m1;
    document.getElementById('hd-slide-l1').textContent = s.l1;
    document.getElementById('hd-slide-m2').textContent = s.m2;
    document.getElementById('hd-slide-l2').textContent = s.l2;
  }

  document.getElementById('hd-prev-slide')?.addEventListener('click', () => renderSlide(slideIdx - 1));
  document.getElementById('hd-next-slide')?.addEventListener('click', () => renderSlide(slideIdx + 1));

  // S10 FAQ Accordion
  document.querySelectorAll('#hd-faq-list .hd-faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.hd-faq-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('#hd-faq-list .hd-faq-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.hd-faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Footer Request Form Validation
  const form = document.getElementById('footer-form');
  const input = document.getElementById('hd-contact-input');
  const msg = document.getElementById('hd-form-msg');
  if (form && input && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (val.length < 5) {
        msg.textContent = isEn
          ? 'Please enter a valid contact (WeChat ID, phone, or email).'
          : '请输入至少 5 位有效微信号、手机或邮箱以便合伙人助理与您核对预约。';
        input.focus();
        return;
      }
      msg.textContent = isEn
        ? `Confirmed for ${val}. Partner desk will send NDA & intake steps within 2 hours.`
        : `已收到「${val}」的体检沟通请求，合伙人助理将在两小时内发送保密协议与脱敏清单。`;
      input.value = '';
    });
  }
})();
