/* ==========================================================================
   JIAOCHANG Fermentary — Interactive Experience Engine
   Implements all preserved signature mechanics:
   1. 13-slot diagonal endless carousel + flickering brass cellar lantern
   2. Scroll-centered staggered craft spotlight ((01)-(05))
   3. 21-spore interactive pop-away dot playground
   4. Pinned horizontal rotating-spine batch archive + spring cursor badge
   5. Curtain-reveal fixed cellar footer + mouse-reactive fanned photo stack
   6. Auto-inverting header + mobile staggered drawer + CN/EN i18n
   ========================================================================== */

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --------------------------------------------------------------------------
// 1. Bilingual Dictionary (EN / 中文)
// --------------------------------------------------------------------------
const I18N = {
  en: {
    "brand.mark": "jiaochang",
    "nav.crafts": "Crafts",
    "nav.culture": "Culture",
    "nav.archive": "Micro-Batches",
    "nav.stockists": "Stockists",
    "nav.cta": "Reserve Tasting",
    "hero.leftWord": "living",
    "hero.rightWord": "& time",
    "meta.craft": "Fermentation as a craft",
    "meta.origin": "from cedar barrel to table",
    "craft.01": 'Wild-Starter <span class="craft-accent font-editorial italic">Koji</span>',
    "craft.02": 'Barrel Mi<span class="craft-accent font-editorial italic">s</span>o',
    "craft.03": 'Botanical <span class="craft-accent font-editorial italic">Vinegars</span>',
    "craft.04": '<span class="font-editorial italic">Smoked</span> Chili <span class="craft-accent">Oils</span>',
    "craft.05": 'Cellar <span class="craft-accent font-editorial italic">Tastings</span>',
    "culture.kicker": "[ Our Culture ]",
    "culture.body":
      'A small-batch fermentary with one patient conviction: letting wild spores and <span class="font-editorial font-semibold italic">living seasons</span> do the unhurried work.<br /><span class="text-[#2b190f]/45">By marrying heirloom grains with <span class="font-editorial">cedar-aged</span> patience in every jar, we turn everyday pantry rituals into quiet <span class="font-editorial underline">alchemy</span>.</span>',
    "culture.link": "Inspect seasonal batches",
    "culture.hint": "Hover or tap the orange spores",
    "cursor.badge": "Inspect Batch →",
    "stockists.kicker": "[ Found on tables & shelves at ]",
    "cta.headline":
      '<span class="font-bold">Let\'s</span> ferment <span class="font-editorial italic">something</span><br />worth <span class="font-editorial italic text-[#fe3d06]">waiting</span>',
    "cta.subcta":
      'Your next pantry ritual starts <span class="font-editorial italic underline">brewing</span> here',
    "newsletter.pitch":
      '<span class="font-bold">Get weekly cellar dispatches</span><br />and small-batch unbarrelings',
    "newsletter.label": "Your email",
    "newsletter.done": "You're on the cellar ledger — check your inbox.",
    "footer.wholesale": "Wholesale & Chef Allocations",
    "footer.joinCopy":
      "Get first access to seasonal barrel releases, kitchen notes, and private cellar tastings.",
    "footer.joinBtn": "Join the cellar",
    "footer.rights": "© 2026 JIAOCHANG Fermentary",
    "footer.notes": "Cellar Notes",
    "footer.ledger": "Batch Ledger",
    "modal.kicker": "[ Join the cellar ]",
    "modal.title": 'Let\'s <span class="font-editorial italic">cultivate</span> together.',
    "modal.desc":
      "Leave your email for Friday cellar tastings, chef sample kits, and seasonal unbarrelings.",
    "modal.done": "Logged in the cellar book — we'll write before Friday's unbarreling.",
    "lantern.label": "Cellar Temp",
  },
  zh: {
    "brand.mark": "酵场 jiaochang",
    "nav.crafts": "发酵工艺",
    "nav.culture": "风味哲学",
    "nav.archive": "微批次档案",
    "nav.stockists": "合作餐厅",
    "nav.cta": "预约品鉴",
    "hero.leftWord": "活菌",
    "hero.rightWord": "与时间",
    "meta.craft": "以时间为酿的手工发酵",
    "meta.origin": "从杉木桶到日常餐桌",
    "craft.01": '野生菌种 <span class="craft-accent font-editorial italic">米麹</span>',
    "craft.02": '杉桶陈 <span class="craft-accent font-editorial italic">味</span>噌',
    "craft.03": '植物草本 <span class="craft-accent font-editorial italic">野醋</span>',
    "craft.04": '<span class="font-editorial italic">烟熏</span> 辣椒 <span class="craft-accent">风味油</span>',
    "craft.05": '地窖 <span class="craft-accent font-editorial italic">品鉴会</span>',
    "culture.kicker": "[ 发酵风味哲学 ]",
    "culture.body":
      '一座相信慢工与耐心的风味实验室：只用野生孢子与<span class="font-editorial font-semibold italic">四季流转</span>本身去完成风味。<br /><span class="text-[#2b190f]/45">将古老谷物与<span class="font-editorial">杉木桶陈</span>封入每只玻璃罐，把日常调味变成静默的厨房<span class="font-editorial underline">炼金术</span>。</span>',
    "culture.link": "翻阅当季微批次档案",
    "culture.hint": "鼠标掠过或轻触橙色菌群气泡",
    "cursor.badge": "查看风味笔记 →",
    "stockists.kicker": "[ 已入驻这些主厨餐桌与买手店 ]",
    "cta.headline":
      '<span class="font-bold">一起</span> 酿出值得<span class="font-editorial italic">慢等</span>的<br />风味<span class="font-editorial italic text-[#fe3d06]">时间</span>',
    "cta.subcta":
      '你的下一场餐桌仪式从这里开始 <span class="font-editorial italic underline">发酵</span>',
    "newsletter.pitch":
      '<span class="font-bold">订阅每周地窖开桶简报</span><br />第一时间获取限量微批次消息',
    "newsletter.label": "你的邮箱",
    "newsletter.done": "已登记至地窖名录，请留意每周五开桶来信。",
    "footer.wholesale": "餐饮主厨定制与批发电邮",
    "footer.joinCopy": "抢先获得新季开桶批次、实验室发酵笔记与地下品鉴会席位。",
    "footer.joinBtn": "加入地窖名录",
    "footer.rights": "© 2026 酵场 JIAOCHANG Fermentary",
    "footer.notes": "地窖手记",
    "footer.ledger": "批次台账",
    "modal.kicker": "[ 加入地窖名录 ]",
    "modal.title": '一起<span class="font-editorial italic">静待风味</span>。',
    "modal.desc": "留下邮箱，获取周五地窖品鉴席位、主厨试味盒与季节限量批次通知。",
    "modal.done": "已记入地窖手账——我们将在下次开桶前与您联系。",
    "lantern.label": "地窖恒温",
  },
};

let currentLang = localStorage.getItem("jc_lang") === "zh" ? "zh" : "en";

function t(key) {
  return I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
}

// --------------------------------------------------------------------------
// 2. Micro-Batch Archive & Hero Artifact Data
// --------------------------------------------------------------------------
const BATCHES = [
  {
    id: "yuzu-koji",
    labelEn: "Preserved Yuzu Koji",
    labelZh: "盐渍柚子米麹",
    metaEn: "Batch #018 · 90 Days · Bright Citrus Umami",
    metaZh: "批次 #018 · 熟成 90 天 · 柑橘鲜香",
    image: "/src/assets/images/ferment_jar_amber_1796781204150.jpg",
    pos: "50% 45%",
  },
  {
    id: "black-garlic-miso",
    labelEn: "Black Garlic Miso",
    labelZh: "黑蒜陈酿味噌",
    metaEn: "Batch #024 · 14 Months · Molasses & Charred Allium",
    metaZh: "批次 #024 · 陈酿 14 个月 · 黑糖焦香",
    image: "/src/assets/images/ferment_miso_blackgarlic_1796781217111.jpg",
    pos: "50% 50%",
  },
  {
    id: "persimmon-shoyu",
    labelEn: "Persimmon Botanical Shoyu",
    labelZh: "山柿草本酱油",
    metaEn: "Batch #011 · Oak Cask · Star Anise & Orchard Tannin",
    metaZh: "批次 #011 · 橡木桶陈 · 八角与柿单宁",
    image: "/src/assets/images/ferment_shoyu_bottle_1796781205289.jpg",
    pos: "50% 42%",
  },
  {
    id: "heirloom-koji",
    labelEn: "Cedar Tray Rice Koji",
    labelZh: "杉盘手鞠米麹",
    metaEn: "Batch #039 · 48 Hours · Sweet Chestnut Aroma",
    metaZh: "批次 #039 · 培养 48 小时 · 栗子甜香",
    image: "/src/assets/images/ferment_koji_cedar_1796781204776.jpg",
    pos: "50% 50%",
  },
  {
    id: "hibiscus-shrub",
    labelEn: "Hibiscus Ginger Shrub",
    labelZh: "洛神野姜果醋",
    metaEn: "Batch #015 · Live Mother · Sharp Floral Spice",
    metaZh: "批次 #015 · 活醋母发酵 · 花香辛辣",
    image: "/src/assets/images/ferment_hibiscus_shrub_1796781217685.jpg",
    pos: "50% 48%",
  },
  {
    id: "barley-crock",
    labelEn: "Roasted Barley Crock",
    labelZh: "焦香大麦陶缸酱",
    metaEn: "Batch #007 · Stoneware · Cacao Nib & Smoke",
    metaZh: "批次 #007 · 粗陶封缸 · 可可碎与木烟感",
    image: "/src/assets/images/ferment_crock_stoneware_1796781203721.jpg",
    pos: "50% 48%",
  },
  {
    id: "smoked-chili-tare",
    labelEn: "Smoked Chili Tare",
    labelZh: "烟熏辣油秘汁",
    metaEn: "Batch #041 · Cedar #9 · Crisp Seed & Heat",
    metaZh: "批次 #041 · 9 号杉桶 · 酥香微辣",
    image: "/src/assets/images/ferment_cellar_tasting_1796781205749.jpg",
    pos: "50% 55%",
  },
  {
    id: "kiln-reserve",
    labelEn: "Cellar Lantern Reserve",
    labelZh: "恒温窑灯典藏批",
    metaEn: "Batch #003 · 24 Months · Warm Amber Elixir",
    metaZh: "批次 #003 · 24 个月 · 琥珀陈酿原汁",
    image: "/src/assets/images/ferment_kiln_lantern_1796781262843.jpg",
    pos: "50% 50%",
  },
];

const HERO_RING_SIZE = 13;
const HERO_SOURCES = [
  { src: "/src/assets/images/ferment_jar_amber_1796781204150.jpg", w: 310, h: 390 },
  { src: "/src/assets/images/ferment_crock_stoneware_1796781203721.jpg", w: 295, h: 390 },
  { src: "/src/assets/images/ferment_shoyu_bottle_1796781205289.jpg", w: 280, h: 400 },
  { src: "/src/assets/images/ferment_koji_cedar_1796781204776.jpg", w: 320, h: 360 },
  { src: "/src/assets/images/ferment_kiln_lantern_1796781262843.jpg", w: 315, h: 315, isLantern: true },
  { src: "/src/assets/images/ferment_miso_blackgarlic_1796781217111.jpg", w: 300, h: 390 },
  { src: "/src/assets/images/ferment_hibiscus_shrub_1796781217685.jpg", w: 285, h: 405 },
  { src: "/src/assets/images/ferment_cellar_tasting_1796781205749.jpg", w: 320, h: 380 },
];

// --------------------------------------------------------------------------
// 3. Hero Diagonal Endless Collage Carousel + Flickering Lantern
// --------------------------------------------------------------------------
function initHeroCollage() {
  const canvas = document.getElementById("hero-collage-canvas");
  if (!canvas) return;

  const cards = [];
  let lanternEl = null;
  let tempReading = 27.4;

  for (let i = 0; i < HERO_RING_SIZE; i++) {
    const asset = HERO_SOURCES[i % HERO_SOURCES.length];
    const el = document.createElement("div");
    el.className = "hero-artifact-card" + (asset.isLantern ? " is-lantern" : "");
    el.style.width = `${asset.w}px`;
    el.style.height = `${asset.h}px`;

    const img = document.createElement("img");
    img.src = asset.src;
    img.alt = asset.isLantern ? "Fermentation cellar brass thermometer lantern" : "Fermentary artifact";
    img.loading = "eager";
    el.appendChild(img);

    if (asset.isLantern) {
      const readout = document.createElement("div");
      readout.className = "hero-lantern-readout";
      readout.innerHTML = `<span class="flex items-center gap-1.5"><span class="hero-lantern-dot"></span><span data-i18n="lantern.label">${t("lantern.label")}</span></span><strong id="lantern-temp-val">${tempReading.toFixed(1)}°C</strong>`;
      el.appendChild(readout);
      el.addEventListener("click", () => {
        tempReading = 26.8 + Math.random() * 1.4;
        const span = document.getElementById("lantern-temp-val");
        if (span) span.textContent = `${tempReading.toFixed(1)}°C`;
        el.classList.add("is-flicker-off");
        setTimeout(() => el.classList.remove("is-flicker-off"), 120);
      });
      lanternEl = el;
    } else {
      el.addEventListener("click", () => {
        document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    canvas.appendChild(el);
    cards.push({ el, k: -6 + i, w: asset.w, h: asset.h });
  }

  // Flicker logic matching Studio Loop irregular tungsten blink
  if (lanternEl && !REDUCED_MOTION) {
    const scheduleFlicker = () => {
      const wait = 1800 + Math.random() * 2400;
      setTimeout(() => {
        const bursts = Math.random() < 0.6 ? 1 : 2;
        let count = 0;
        const blink = () => {
          lanternEl.classList.add("is-flicker-off");
          setTimeout(() => {
            lanternEl.classList.remove("is-flicker-off");
            count++;
            if (count < bursts) {
              setTimeout(blink, 90 + Math.random() * 90);
            } else {
              scheduleFlicker();
            }
          }, 80 + Math.random() * 90);
        };
        blink();
      }, wait);
    };
    scheduleFlicker();
  }

  // Cubic-bezier(0.5, 0, 0, 1) approximator
  function easeCollageStep(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  let progressT = 0;
  let isVisible = true;

  function layoutCards() {
    const rect = canvas.getBoundingClientRect();
    const vw = rect.width || window.innerWidth;
    const vh = rect.height || window.innerHeight;
    const scale = Math.min(1.15, Math.max(0.52, Math.min(vw / 1440, vh / 840)));
    const ox = vw / 2;
    const oy = vh / 2;

    for (const card of cards) {
      const tPos = card.k - progressT;
      const x = ox + 285 * scale * tPos - card.w * 0.5 * scale;
      const y = oy + 195 * scale * tPos - card.h * 0.5 * scale;
      const rot = 15 * tPos;
      card.el.style.zIndex = String(100 + card.k);
      card.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    }
  }

  layoutCards();
  window.addEventListener("resize", layoutCards);

  if (!REDUCED_MOTION) {
    const STEP_MS = 1050;
    const REST_MS = 320;
    const CYCLE_MS = STEP_MS + REST_MS;
    let cycleStart = performance.now();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    function tick(now) {
      if (isVisible) {
        const elapsed = now - cycleStart;
        if (elapsed >= CYCLE_MS) {
          cycleStart = now - (elapsed % CYCLE_MS);
          progressT = 0;
          for (const card of cards) {
            card.k -= 1;
            if (card.k < -6) card.k += HERO_RING_SIZE;
          }
        } else if (elapsed < STEP_MS) {
          progressT = easeCollageStep(elapsed / STEP_MS);
        } else {
          progressT = 1;
        }
        layoutCards();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
}

// --------------------------------------------------------------------------
// 4. Scroll-Centered Crafts Spotlight ((01)-(05))
// --------------------------------------------------------------------------
function initCraftSpotlight() {
  const rows = Array.from(document.querySelectorAll("[data-craft-row]"));
  if (!rows.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          rows.forEach((r) => r.classList.remove("is-lit"));
          entry.target.classList.add("is-lit");
        }
      }
    },
    { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
  );

  rows.forEach((row) => observer.observe(row));
}

// --------------------------------------------------------------------------
// 5. Interactive 21-Spore Pop-Away Dot Playground
// --------------------------------------------------------------------------
function initSporePlayground() {
  const svg = document.getElementById("spore-field-svg");
  if (!svg) return;

  const coords = [
    { cx: 120.98, cy: 120.75 }, { cx: 173.25, cy: 116.58 }, { cx: 121.97, cy: 394.7 },
    { cx: 174.24, cy: 395.69 }, { cx: 177.2, cy: 256.63 }, { cx: 178.19, cy: 336.51 },
    { cx: 380.91, cy: 247.74 }, { cx: 380.36, cy: 342.43 }, { cx: 582.54, cy: 346.37 },
    { cx: 582, cy: 245.09 }, { cx: 582.77, cy: 475.52 }, { cx: 635.8, cy: 476.56 },
    { cx: 646.64, cy: 399.63 }, { cx: 642.7, cy: 194.5 }, { cx: 583.48, cy: 189.4 },
    { cx: 786.69, cy: 293.12 }, { cx: 484.9, cy: 406.53 }, { cx: 477.01, cy: 177.73 },
    { cx: 279.77, cy: 183.87 }, { cx: 269.9, cy: 408.51 }, { cx: 117.04, cy: 259.59 },
  ];

  const NS = "http://www.w3.org/2000/svg";
  const dots = [];

  coords.forEach(({ cx, cy }) => {
    const g = document.createElementNS(NS, "g");
    const hit = document.createElementNS(NS, "circle");
    hit.setAttribute("cx", String(cx));
    hit.setAttribute("cy", String(cy));
    hit.setAttribute("r", "24");
    hit.setAttribute("class", "spore-hit");

    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", String(cx));
    dot.setAttribute("cy", String(cy));
    dot.setAttribute("r", "10.09");
    dot.setAttribute("class", REDUCED_MOTION ? "spore-dot" : "spore-dot is-hidden-initial");

    let timer = null;
    const pop = () => {
      if (timer) clearTimeout(timer);
      dot.classList.add("is-popped");
    };
    const rebound = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        dot.classList.remove("is-popped");
      }, 500);
    };

    g.addEventListener("pointerenter", pop);
    g.addEventListener("pointerleave", rebound);
    g.addEventListener("pointerdown", () => {
      pop();
      rebound();
    });

    g.appendChild(hit);
    g.appendChild(dot);
    svg.appendChild(g);
    dots.push(dot);
  });

  if (!REDUCED_MOTION) {
    let revealed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!revealed && entry.isIntersecting) {
          revealed = true;
          dots.forEach((dot, idx) => {
            setTimeout(() => {
              dot.classList.remove("is-hidden-initial");
            }, idx * 70);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(svg);
  }
}

// --------------------------------------------------------------------------
// 6. Pinned Horizontal Rotating-Spine Batch Archive + Spring Cursor Badge
// --------------------------------------------------------------------------
let recalcGalleryLayout = () => {};

function formatSplitTitle(label) {
  const parts = label.trim().split(" ");
  if (parts.length < 2) return label;
  const last = parts.pop();
  return `${parts.join(" ")} <span class="font-editorial italic">${last}</span>`;
}

function initBatchArchive() {
  const desktopSection = document.getElementById("archive-desktop");
  const track = document.getElementById("archive-track");
  const mobileSection = document.getElementById("archive-mobile");
  const cursorBadge = document.getElementById("cursor-tasting-badge");

  if (!desktopSection || !track || !mobileSection) return;

  // Render desktop spines + media frames
  function renderBatches() {
    track.innerHTML = "";
    mobileSection.innerHTML = "";

    BATCHES.forEach((batch, index) => {
      const label = currentLang === "zh" ? batch.labelZh : batch.labelEn;
      const meta = currentLang === "zh" ? batch.metaZh : batch.metaEn;

      // Desktop column
      const col = document.createElement("div");
      col.className = "archive-project" + (index === 0 ? " is-on" : "");
      col.innerHTML = `
        <button type="button" class="archive-spine-btn">${formatSplitTitle(label)}</button>
        <div class="archive-media-wrap" data-batch-hover>
          <img src="${batch.image}" alt="${label}" style="object-position:${batch.pos}" loading="eager" />
          <div class="archive-meta-caption">
            <p class="text-xs uppercase tracking-[0.12em] text-[#bfbef5]">${meta}</p>
          </div>
        </div>
      `;
      track.appendChild(col);

      // Mobile accordion card
      const mCard = document.createElement("div");
      mCard.className = "archive-mobile-item py-5" + (index === 0 ? " is-on" : "");
      mCard.innerHTML = `
        <button type="button" class="archive-mobile-label flex w-full items-center justify-between text-left text-[24px] tracking-tight">
          <span>${formatSplitTitle(label)}</span>
          <span class="text-xs font-bold uppercase tracking-widest opacity-45">(0${index + 1})</span>
        </button>
        <div class="archive-mobile-media mt-4 overflow-hidden rounded-[9px] bg-[#2c180f]">
          <div class="relative aspect-[5/7] w-full">
            <img src="${batch.image}" alt="${label}" class="h-full w-full object-cover" style="object-position:${batch.pos}" loading="lazy" />
            <div class="archive-meta-caption">
              <p class="text-xs uppercase tracking-[0.1em] text-[#bfbef5]">${meta}</p>
            </div>
          </div>
        </div>
      `;
      mCard.querySelector("button").addEventListener("click", () => {
        mobileSection.querySelectorAll(".archive-mobile-item").forEach((el) => el.classList.remove("is-on"));
        mCard.classList.add("is-on");
      });
      mobileSection.appendChild(mCard);
    });

    attachDesktopScroll();
    attachCursorBadge();
  }

  let maxShift = 0;

  function attachDesktopScroll() {
    const cols = Array.from(track.querySelectorAll(".archive-project"));
    if (!cols.length) return;

    const measure = () => {
      const currentActive = Math.max(
        cols.findIndex((c) => c.classList.contains("is-on")),
        0
      );
      cols.forEach((c) => c.classList.remove("is-on"));
      cols[cols.length - 1].classList.add("is-on");
      const last = cols[cols.length - 1];
      maxShift = Math.max(last.offsetLeft + last.offsetWidth - (document.documentElement.clientWidth - 32), 0);
      cols.forEach((c) => c.classList.remove("is-on"));
      cols[currentActive].classList.add("is-on");

      const totalPinHeight = Math.max(window.innerHeight * 4.2, maxShift * 2.2 + window.innerHeight);
      desktopSection.style.height = `${totalPinHeight}px`;
    };

    measure();
    recalcGalleryLayout = measure;

    // Click spine jumps scroll smoothly to that project's progress point
    cols.forEach((col, idx) => {
      const btn = col.querySelector(".archive-spine-btn");
      btn?.addEventListener("click", () => {
        const rect = desktopSection.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const scrollable = Math.max(desktopSection.offsetHeight - window.innerHeight, 1);
        const targetScroll = sectionTop + (idx / Math.max(cols.length - 1, 1)) * scrollable;
        window.scrollTo({ top: targetScroll, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      });
    });

    const onScroll = () => {
      if (window.innerWidth < 1024) return;
      const rect = desktopSection.getBoundingClientRect();
      const scrollable = Math.max(desktopSection.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const activeIdx = Math.min(cols.length - 1, Math.round(progress * (cols.length - 1)));

      cols.forEach((c, idx) => c.classList.toggle("is-on", idx === activeIdx));
      track.style.transform = `translate3d(${(-maxShift * progress).toFixed(1)}px, 0, 0)`;
    };

    window.removeEventListener("scroll", window.__jcArchiveScroll);
    window.__jcArchiveScroll = onScroll;
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Floating Spring-Physics Cursor Badge (Studio Loop 87528 exact spring feel)
  function attachCursorBadge() {
    if (!cursorBadge || REDUCED_MOTION || window.matchMedia("(pointer: coarse)").matches) return;
    let badgeVisible = false;
    const target = { x: 0, y: 0 };
    const state = { x: 0, y: 0, vx: 0, vy: 0 };

    track.querySelectorAll("[data-batch-hover]").forEach((el) => {
      el.addEventListener("pointerenter", (e) => {
        badgeVisible = true;
        target.x = e.clientX + 14;
        target.y = e.clientY + 14;
        state.x = target.x;
        state.y = target.y;
        state.vx = 0;
        state.vy = 0;
        cursorBadge.classList.add("is-visible");
      });
      el.addEventListener("pointerleave", () => {
        badgeVisible = false;
        cursorBadge.classList.remove("is-visible");
      });
    });

    if (!window.__jcCursorBound) {
      window.__jcCursorBound = true;
      window.addEventListener(
        "mousemove",
        (e) => {
          if (!badgeVisible) return;
          target.x = e.clientX + 14;
          target.y = e.clientY + 14;
        },
        { passive: true }
      );

      function stepBadge() {
        if (badgeVisible) {
          state.vx = (state.vx + (target.x - state.x) * 0.26) * 0.6;
          state.vy = (state.vy + (target.y - state.y) * 0.26) * 0.6;
          state.x += state.vx;
          state.y += state.vy;
          const rot = Math.max(-35, Math.min(35, (state.vx + state.vy) * 1.1));
          cursorBadge.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        }
        requestAnimationFrame(stepBadge);
      }
      requestAnimationFrame(stepBadge);
    }
  }

  renderBatches();
  window.addEventListener("resize", () => recalcGalleryLayout());

  return renderBatches;
}

// --------------------------------------------------------------------------
// 7. Curtain-Reveal Footer + Mouse-Reactive Fanned Photo Stack
// --------------------------------------------------------------------------
function initCurtainFooter() {
  const main = document.querySelector("main");
  const footer = document.getElementById("footer");
  const inner = document.getElementById("footer-inner");
  const stage = document.getElementById("footer-photo-stage");
  if (!main || !footer || !inner || !stage) return;

  const updateCurtain = () => {
    if (window.innerWidth < 1024) {
      main.style.marginBottom = "";
      inner.style.transform = "";
      inner.style.opacity = "";
      return;
    }

    const fh = footer.getBoundingClientRect().height;
    main.style.marginBottom = `${fh}px`;

    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const startReveal = maxScroll - fh;
    const progress = Math.min(1, Math.max(0, (window.scrollY - startReveal) / Math.max(fh, 1)));
    const translateY = (1 - progress) * 110;
    const opacity = Math.min(1, 0.25 + progress * 0.95);

    inner.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
    inner.style.opacity = opacity.toFixed(3);
  };

  updateCurtain();
  window.addEventListener("scroll", updateCurtain, { passive: true });
  window.addEventListener("resize", updateCurtain);

  // Physics-reacting fanned polaroid stack
  if (!REDUCED_MOTION) {
    const cardEls = Array.from(stage.querySelectorAll("[data-footer-card]"));
    const baseRotations = [-12, 6, -3, 12, -6];
    const physics = cardEls.map((_, idx) => ({
      x: 0,
      y: 0,
      r: baseRotations[idx],
      tx: 0,
      ty: 0,
      tr: baseRotations[idx],
      vx: 0,
      vy: 0,
      vr: 0,
    }));

    footer.addEventListener("mousemove", (e) => {
      const rect = footer.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      physics.forEach((p, i) => {
        const factor = (i - 2) * 14;
        p.tx = nx * (36 + Math.abs(factor));
        p.ty = ny * 26;
        p.tr = baseRotations[i] + nx * (i % 2 === 0 ? 9 : -9);
      });
    });

    footer.addEventListener("mouseleave", () => {
      physics.forEach((p, i) => {
        p.tx = 0;
        p.ty = 0;
        p.tr = baseRotations[i];
      });
    });

    function tickStack() {
      physics.forEach((p, i) => {
        p.vx = (p.vx + (p.tx - p.x) * 0.038) * 0.82;
        p.vy = (p.vy + (p.ty - p.y) * 0.038) * 0.82;
        p.vr = (p.vr + (p.tr - p.r) * 0.038) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        cardEls[i].style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${p.r.toFixed(2)}deg)`;
      });
      requestAnimationFrame(tickStack);
    }
    requestAnimationFrame(tickStack);
  }
}

// --------------------------------------------------------------------------
// 8. Header Auto-Inversion, Mobile Drawer, Forms & Modal
// --------------------------------------------------------------------------
function initHeaderAndChrome() {
  const header = document.getElementById("site-header");
  const invertSections = Array.from(document.querySelectorAll("[data-header-invert='true']"));

  const checkInversion = () => {
    if (!header) return;
    const probeY = 36;
    const inverted = invertSections.some((sec) => {
      const r = sec.getBoundingClientRect();
      return r.top <= probeY && r.bottom > probeY;
    });
    header.classList.toggle("is-inverted", inverted);
  };

  checkInversion();
  window.addEventListener("scroll", checkInversion, { passive: true });
  window.addEventListener("resize", checkInversion);

  // Mobile staggered drawer
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const toggleDrawer = (force) => {
    if (!drawer || !menuBtn) return;
    const open = typeof force === "boolean" ? force : !drawer.classList.contains("is-open");
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn?.addEventListener("click", () => toggleDrawer());
  drawer?.querySelectorAll("[data-drawer-link]").forEach((el) => {
    el.addEventListener("click", () => toggleDrawer(false));
  });

  // Modal open/close
  const modal = document.getElementById("cellar-modal");
  const backdrop = document.getElementById("cellar-modal-backdrop");
  const closeBtn = document.getElementById("modal-close-btn");

  const setModal = (open) => {
    if (!modal) return;
    modal.classList.toggle("is-open", open);
    modal.setAttribute("aria-hidden", String(!open));
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => setModal(true));
  });
  backdrop?.addEventListener("click", () => setModal(false));
  closeBtn?.addEventListener("click", () => setModal(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setModal(false);
  });

  // Newsletter & Modal inline feedback
  const ctaForm = document.getElementById("cta-newsletter-form");
  const ctaStatus = document.getElementById("cta-newsletter-status");
  ctaForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (ctaStatus) {
      ctaStatus.textContent = t("newsletter.done");
      ctaStatus.classList.remove("hidden");
    }
    ctaForm.reset();
  });

  const modalForm = document.getElementById("modal-form");
  const modalStatus = document.getElementById("modal-status");
  modalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (modalStatus) {
      modalStatus.textContent = t("modal.done");
      modalStatus.classList.remove("hidden");
    }
    modalForm.reset();
  });
}

// --------------------------------------------------------------------------
// 9. Bilingual Application & Init
// --------------------------------------------------------------------------
function applyTranslations(rerenderGallery) {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  const toggleLabel = currentLang === "zh" ? "EN" : "中文";
  const btnD = document.getElementById("lang-toggle-desktop");
  const btnM = document.getElementById("lang-toggle-mobile");
  if (btnD) btnD.textContent = toggleLabel;
  if (btnM) btnM.textContent = toggleLabel;

  if (typeof rerenderGallery === "function") {
    rerenderGallery();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroCollage();
  initCraftSpotlight();
  initSporePlayground();
  const rerenderGallery = initBatchArchive();
  initCurtainFooter();
  initHeaderAndChrome();

  applyTranslations(rerenderGallery);

  const toggleLang = () => {
    currentLang = currentLang === "en" ? "zh" : "en";
    localStorage.setItem("jc_lang", currentLang);
    applyTranslations(rerenderGallery);
  };

  document.getElementById("lang-toggle-desktop")?.addEventListener("click", toggleLang);
  document.getElementById("lang-toggle-mobile")?.addEventListener("click", toggleLang);
});
