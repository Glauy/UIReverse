// QINGMO 清墨 · Full Cabino Parity Interactions (Zero window.alert)

const SUITE_IMAGES = {
  1: [
    "/src/assets/images/xiangshan_alder_cabin_hero_1797022804255.jpg",
    "/src/assets/images/shuxi_tea_living_atelier_1796933074245.jpg",
    "/src/assets/images/shuxi_stone_bath_sanctuary_1796933071566.jpg"
  ],
  2: [
    "/src/assets/images/xiangshan_loft_interior_1797022817360.jpg",
    "/src/assets/images/qingzhou_hero_skylight_1796928785077.jpg",
    "/src/assets/images/linqi_study_teahouse_1796808171800.jpg"
  ]
};

const SEASON_PRICES = {
  winter: { tingsong: 2680, guanyun: 1880 },
  spring: { tingsong: 2980, guanyun: 2180 },
  summer: { tingsong: 3180, guanyun: 2380 },
  holiday: { tingsong: 3680, guanyun: 2680 }
};

let currentLang = "zh";

function initScrollReveals() {
  const scrubSentence = document.getElementById("qm-scrub-sentence");
  const scrubWords = Array.from(document.querySelectorAll(".qm-scrub-word"));
  const trailCards = Array.from(document.querySelectorAll(".qm-trail-card"));

  const updateScrollState = () => {
    const vh = window.innerHeight || 900;

    if (scrubSentence && scrubWords.length > 0) {
      const rect = scrubSentence.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.55)));
      const litCount = Math.max(1, Math.ceil(progress * scrubWords.length));
      scrubWords.forEach((word, idx) => {
        word.classList.toggle("is-lit", idx < litCount);
      });
    }

    trailCards.forEach((card) => {
      const r = card.getBoundingClientRect();
      if (r.top < vh * 0.88) {
        card.classList.add("is-visible");
      }
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();
}

function initSuiteCarousels() {
  const dotButtons = document.querySelectorAll(".qm-dot-btn");
  dotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const suite = btn.getAttribute("data-suite");
      const idx = Number(btn.getAttribute("data-idx") || 0);
      const img = document.getElementById(`qm-suite-img-${suite}`);
      const urls = SUITE_IMAGES[suite];
      if (!img || !urls || !urls[idx]) return;

      img.style.opacity = "0.25";
      setTimeout(() => {
        img.src = urls[idx];
        img.style.opacity = "1";
      }, 160);

      btn.parentElement.querySelectorAll(".qm-dot-btn").forEach((sib) => {
        sib.classList.toggle("is-active", sib === btn);
      });
    });
  });
}

function initRateCalculator() {
  const toggleBtn = document.getElementById("qm-toggle-calc");
  const calcBox = document.getElementById("qm-calc-box");
  const suiteEl = document.getElementById("qm-calc-suite");
  const seasonEl = document.getElementById("qm-calc-season");
  const nightsEl = document.getElementById("qm-calc-nights");
  const roastEl = document.getElementById("qm-calc-roast");
  const totalEl = document.getElementById("qm-calc-total");
  const detailEl = document.getElementById("qm-calc-detail");

  if (toggleBtn && calcBox) {
    toggleBtn.addEventListener("click", () => {
      const willOpen = calcBox.hasAttribute("hidden");
      if (willOpen) {
        calcBox.removeAttribute("hidden");
        toggleBtn.textContent = currentLang === "en" ? "Hide estimator ↑" : "收起总价试算 ↑";
      } else {
        calcBox.setAttribute("hidden", "");
        toggleBtn.textContent = currentLang === "en" ? "Estimate stay total ↓" : "试算行程总价 ↓";
      }
    });
  }

  const recalc = () => {
    if (!suiteEl || !seasonEl || !nightsEl || !totalEl || !detailEl) return;
    const suite = suiteEl.value;
    const season = seasonEl.value;
    const nights = Math.max(2, Number(nightsEl.value) || 2);
    const addRoast = roastEl && roastEl.checked ? 380 : 0;
    const nightly = (SEASON_PRICES[season] && SEASON_PRICES[season][suite]) || 2680;
    const cleaning = 180;
    const total = nightly * nights + cleaning + addRoast;

    totalEl.textContent = `¥${total.toLocaleString()}`;
    const roastText = addRoast > 0 ? (currentLang === "en" ? " + ¥380 roasting" : " + ¥380 焙茶体验") : "";
    detailEl.textContent =
      currentLang === "en"
        ? `¥${nightly.toLocaleString()} × ${nights} nights + ¥180 cleaning${roastText}`
        : `¥${nightly.toLocaleString()} × ${nights} 晚 + ¥180 离店清洁${roastText}`;
  };

  [suiteEl, seasonEl, nightsEl, roastEl].forEach((el) => {
    if (el) el.addEventListener("input", recalc);
  });
  recalc();
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".qm-faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".qm-faq-item");
      const icon = btn.querySelector(".qm-faq-icon");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });
}

function initModals() {
  const bookingModal = document.getElementById("qm-booking-modal");
  const closeBookingBtn = document.getElementById("qm-close-modal");
  const bookingForm = document.getElementById("qm-booking-form");
  const bookingStatus = document.getElementById("qm-booking-status");
  const modalSuite = document.getElementById("qm-modal-suite");

  const openBooking = (suiteName) => {
    if (!bookingModal) return;
    if (modalSuite && suiteName) {
      modalSuite.value = suiteName.includes("观云") ? "观云小筑" : "听松大院";
    }
    if (bookingStatus) {
      bookingStatus.setAttribute("hidden", "");
      bookingStatus.textContent = "";
    }
    bookingModal.removeAttribute("hidden");
  };

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => openBooking(btn.getAttribute("data-open-booking")));
  });

  if (closeBookingBtn && bookingModal) {
    closeBookingBtn.addEventListener("click", () => bookingModal.setAttribute("hidden", ""));
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal) bookingModal.setAttribute("hidden", "");
    });
  }

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const suite = modalSuite ? modalSuite.value : "听松大院";
      const dates = document.getElementById("qm-modal-dates")?.value || "";
      const contact = document.getElementById("qm-modal-contact")?.value || "";
      bookingStatus.textContent =
        currentLang === "en"
          ? `Received! Request for ${suite} (${dates}) logged for ${contact}. Achen will reply within 30 minutes.`
          : `已登记您的直订意向：「${suite}」· ${dates}（联系：${contact}）。阿陈将在 30 分钟内电话/微信为您锁定院落档期。`;
      bookingStatus.removeAttribute("hidden");
    });
  }

  // Lightbox / Story modal
  const lightboxModal = document.getElementById("qm-lightbox-modal");
  const closeLightboxBtn = document.getElementById("qm-close-lightbox");
  const lightboxTitle = document.getElementById("qm-lightbox-title");
  const lightboxDesc = document.getElementById("qm-lightbox-desc");
  const openStoryBtn = document.getElementById("qm-open-story-btn");

  const openLightbox = (isStory) => {
    if (!lightboxModal) return;
    if (lightboxTitle && lightboxDesc) {
      if (isStory) {
        lightboxTitle.textContent = currentLang === "en" ? "Achen & Yanzi · Restoration Story" : "阿陈与燕子 · 两年夯土修缮手记";
        lightboxDesc.textContent =
          currentLang === "en"
            ? "Over two quiet summers in Hongcun, we worked alongside veteran Huizhou masons to restore rammed-earth walls, lime tiles, and charcoal tea hearths."
            : "2023 年春我们接手宏村竹谷尽头这两处濒临荒废的老夯土茶仓，历时二十四个月请来本地老石匠与木工，以生石灰三合土与老松木复原出两席互不打扰的独立竹院。";
      } else {
        lightboxTitle.textContent = currentLang === "en" ? "Inside and around · Gallery" : "院内与山间 · 全部实景画片";
        lightboxDesc.textContent =
          currentLang === "en"
            ? "Six film frames across morning bamboo light, pine-smoke roasting, and spring water."
            : "六张胶片实拍定格清墨竹谷的四时晨昏。";
      }
    }
    lightboxModal.removeAttribute("hidden");
  };

  document.querySelectorAll("[data-open-lightbox]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(false));
  });

  if (openStoryBtn) {
    openStoryBtn.addEventListener("click", () => openLightbox(true));
  }

  if (closeLightboxBtn && lightboxModal) {
    closeLightboxBtn.addEventListener("click", () => lightboxModal.setAttribute("hidden", ""));
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.setAttribute("hidden", "");
    });
  }
}

function initLanguageToggle() {
  const btn = document.getElementById("qm-lang-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    document.body.setAttribute("data-lang", currentLang);
    btn.textContent = currentLang === "en" ? "中文" : "EN";

    document.querySelectorAll("[data-zh]").forEach((el) => {
      const val = el.getAttribute(currentLang === "en" ? "data-en" : "data-zh");
      if (val) el.innerHTML = val;
    });
  });
}

function initClotheslineCarousel() {
  const stage = document.getElementById("qm-clothesline-stage");
  const ropePath = document.getElementById("qm-rope-path");
  const prevBtn = document.getElementById("qm-line-prev");
  const nextBtn = document.getElementById("qm-line-next");
  const cards = Array.from(document.querySelectorAll(".qm-hung-card"));
  if (!stage || cards.length === 0) return;

  const N = cards.length;
  let pos = 0;
  let targetPos = 0;
  let prevPos = 0;
  let isDragging = false;
  let startX = 0;
  let startTarget = 0;
  let dragDistance = 0;
  let wheelTimer = null;

  const restingTilts = [-0.036, 0.028, -0.022, 0.032, -0.028, 0.024, -0.03];

  const renderFrame = () => {
    const W = stage.clientWidth || 1440;
    const cardW = cards[0].offsetWidth || 204;
    const stepPx = Math.max(cardW + 28, Math.min(254, W * 0.19));
    const y0 = W < 720 ? 34 : 44;
    const yc = W < 720 ? 132 : 176;

    if (ropePath) {
      ropePath.setAttribute("d", `M 0,${y0} Q ${W / 2},${yc} ${W},${y0}`);
    }

    if (!isDragging) {
      pos += (targetPos - pos) * 0.14;
    } else {
      pos += (targetPos - pos) * 0.42;
    }

    const vel = pos - prevPos;
    prevPos = pos;

    const activeIdx = ((Math.round(targetPos) % N) + N) % N;

    cards.forEach((card, i) => {
      let d = (((i - pos) % N) + N) % N;
      if (d > N / 2) d -= N;

      const visible = Math.abs(d) <= 3.6;
      if (!visible) {
        card.style.visibility = "hidden";
        card.setAttribute("data-on", "0");
        return;
      }

      const cx = W / 2 + d * stepPx;
      const t = cx / W;
      const ropeY = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * yc + t * t * y0;
      const dydt = 2 * (1 - t) * (yc - y0) + 2 * t * (y0 - yc);
      const slopeAngle = Math.atan2(dydt, W);
      const swingAngle = Math.max(-0.2, Math.min(0.2, vel * 0.72));
      const angle = slopeAngle + restingTilts[i % restingTilts.length] + swingAngle;

      const x = cx - cardW / 2;
      const y = ropeY - 4;

      card.style.visibility = "visible";
      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angle.toFixed(4)}rad)`;
      card.style.zIndex = String(10 - Math.round(Math.abs(d)));
      card.setAttribute("data-on", i === activeIdx ? "1" : "0");
    });

    requestAnimationFrame(renderFrame);
  };

  requestAnimationFrame(renderFrame);

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      targetPos = Math.round(targetPos) - 1;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      targetPos = Math.round(targetPos) + 1;
    });
  }

  cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (dragDistance > 8) return;
      const activeIdx = ((Math.round(targetPos) % N) + N) % N;
      if (i === activeIdx) {
        const trigger = document.querySelector("[data-open-lightbox]");
        if (trigger) trigger.click();
      } else {
        let d = (((i - Math.round(targetPos)) % N) + N) % N;
        if (d > N / 2) d -= N;
        targetPos = Math.round(targetPos) + d;
      }
    });
  });

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".qm-line-nav")) return;
    isDragging = true;
    startX = e.clientX;
    startTarget = targetPos;
    dragDistance = 0;
    stage.setAttribute("data-drag", "1");
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const W = stage.clientWidth || 1440;
    const cardW = cards[0].offsetWidth || 204;
    const stepPx = Math.max(cardW + 28, Math.min(254, W * 0.19));
    const dx = e.clientX - startX;
    dragDistance = Math.max(dragDistance, Math.abs(dx));
    targetPos = startTarget - dx / stepPx;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    stage.setAttribute("data-drag", "0");
    targetPos = Math.round(targetPos);
  };

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  stage.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
      e.preventDefault();
      const W = stage.clientWidth || 1440;
      const cardW = cards[0].offsetWidth || 204;
      const stepPx = Math.max(cardW + 28, Math.min(254, W * 0.19));
      targetPos += e.deltaX / stepPx;
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        targetPos = Math.round(targetPos);
      }, 140);
    },
    { passive: false }
  );

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      targetPos = Math.round(targetPos) - 1;
    } else if (e.key === "ArrowRight") {
      targetPos = Math.round(targetPos) + 1;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveals();
  initSuiteCarousels();
  initClotheslineCarousel();
  initRateCalculator();
  initFaqAccordion();
  initModals();
  initLanguageToggle();
});
