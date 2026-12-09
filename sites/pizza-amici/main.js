/* ==========================================================================
   KELO Mobile Sauna Fleet — Interactive Mechanics Engine
   Preserves Pizza Amici's signature UX mechanics:
   1. Momentum-physics hover impulse (entry angle torque + velocity kick)
   2. Draggable velocity-reactive staggered photo marquee
   3. Tilted fleet carousel + rolling vertical digit counter + elastic spec drawer
   4. Shuffleable stacked polaroid card deck inside drawer
   5. Interactive 7-card fanned flick review deck with live drag interpolation
   6. Bilingual CN/EN switcher + booking form inline feedback
   ========================================================================== */

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const I18N = {
  en: {
    "top.sessions": "1,200+ Lake & Festival Firings",
    "top.since": "On the Road Since 2019",
    "top.capacity": "12–60 Guests / Hour",
    "nav.fleet": "Sauna Fleet",
    "nav.steps": "How It Works",
    "nav.reviews": "Camp Stories",
    "nav.contrast": "Heat & Ice",
    "nav.book": "Book a Unit",
    "nav.menu": "Menu",
    "hero.title": 'Wheely good<br /><span class="italic text-[#c0deee]">wood-fired</span> steam',
    "hero.cardTag": "Mobile Sauna Trailer",
    "hero.cardPrice": "From €480 / day",
    "hero.cardDesc":
      "Authentic birch-fired cedar saunas and hammered copper cold plunges towed directly to your lakefront, festival meadow, or team offsite. Ready to steam in 45 minutes.",
    "hero.stat1Label": "Throughput",
    "hero.stat1Val": "60 guests/hr",
    "hero.stat2Label": "Setup Power",
    "hero.stat2Val": "Off-grid wood",
    "hero.cta": "Check Fleet Dates",
    "marquee.kicker": "[ Drag or flick the reel ]",
    "marquee.title": 'Built to roll into <span class="italic">wild</span> places',
    "fleet.kicker": "[ Click any rig for dimensions & stacked deck ]",
    "fleet.title": 'Our mobile <span class="italic text-[#f2ede9]">sauna</span> fleet',
    "steps.title": 'How the <span class="italic text-[#e3af04]">ritual</span> rolls',
    "step.1.tag": "Step 01",
    "step.1.title": "Site & Date Check",
    "step.1.desc":
      "Share your guest count, lakefront or festival access, and desired steam hours for an instant rig match.",
    "step.2.tag": "Step 02",
    "step.2.title": "72h Birch Seasoning",
    "step.2.desc":
      "We pack kiln-dried silver birch logs, basalt stone trays, and essential pine/eucalyptus infusions before roll-out.",
    "step.3.tag": "Step 03",
    "step.3.title": "45-Min Hitch & Level",
    "step.3.desc":
      "Our crew arrives 90 minutes early, levels the trailer on gravel, grass, or boardwalk, and fires the stove to 90°C.",
    "step.4.tag": "Step 04",
    "step.4.title": "Steam & Ice Cycles",
    "step.4.desc":
      "Dedicated sauna hosts tend the embers, pour botanical steam rounds, and refresh the copper cold plunges nonstop.",
    "ribbon.1": "On the road since 2019",
    "ribbon.2": "Best Wellness Camp · Solstice Fest",
    "ribbon.3": "1,200+ Lakeside & Festival Sessions",
    "reviews.hand": "Steam-tested in rain, snow & festival dust",
    "reviews.title": 'What <span class="italic">camp hosts</span> say',
    "reviews.hint": "Drag horizontally or click a side card to flick",
    "reviews.prev": "← Prev Card",
    "reviews.next": "Next Card →",
    "split.saunaTitle": "Wood-Fired Sauna Rigs",
    "split.saunaDesc":
      "Kiln-dried red cedar benches, cast-iron Harvia stoves packed with 120kg of olivine stones, and guided herbal Aufguss steam sessions.",
    "split.plungeTitle": "Copper Cold-Plunge Decks",
    "split.plungeDesc":
      "Dual-tub cedar-clad copper plunges with continuous UV filtration, ice replenishment, and heated robe benches for effortless contrast therapy.",
    "split.inspect": "Inspect Units",
    "book.kicker": "[ Transparent flat rate · zero hidden tow fees ]",
    "book.title": 'Reserve a <span class="italic">mobile sauna</span> for your camp',
    "book.desc":
      "Backed by 42 certified sauna hosts, fire-marshal inspected chimneys, and full off-grid operation anywhere a trailer can park.",
    "book.locPh": "Event / Lakefront Location",
    "book.emailPh": "Organizer Email",
    "book.submit": "Request Fleet Availability",
    "book.done": "Request logged! Our dispatch lead will reply with rig availability within 4 hours.",
    "footer.tag":
      "Mobile wood-fired sauna & cold-plunge fleet built for wild lakes, boutique festivals, and restorative retreats.",
    "footer.col1": "Fleet",
    "footer.col2": "Ritual",
    "footer.col3": "Dispatch Yard",
    "footer.l1": "Kelo Barrel S",
    "footer.l2": "Nordic Glass M",
    "footer.l3": "Solstice Festival Coach",
    "footer.cert": "42 Certified Aufguss Masters · Fire & Safety Inspected",
    "drawer.kicker": "Rig Specification",
    "drawer.shuffle": "Shuffle Deck ↻",
    "drawer.capLabel": "Capacity / hr",
    "drawer.sizeLabel": "Footprint",
    "drawer.fuelLabel": "Heating / Power",
    "drawer.certLabel": "Safety",
    "drawer.bookBtn": "Book This Sauna Unit",
  },
  zh: {
    "top.sessions": "1,200+ 场湖畔与音乐节热蒸",
    "top.since": "自 2019 年起移动巡游",
    "top.capacity": "单车每小时容纳 12–60 人次",
    "nav.fleet": "桑拿车队",
    "nav.steps": "驻车流程",
    "nav.reviews": "营地口碑",
    "nav.contrast": "冷热双境",
    "nav.book": "预约拖车",
    "nav.menu": "菜单",
    "hero.title": '开进荒野的<br /><span class="italic text-[#c0deee]">柴烧</span>移动蒸汽',
    "hero.cardTag": "柴烧移动桑拿拖车",
    "hero.cardPrice": "€480 / 天起",
    "hero.cardDesc":
      "手工红雪松木柴桑拿舱与紫铜冷浸浴池直抵湖岸、草地音乐节或团队山野营地，驻车 45 分钟即达 90°C 澎湃蒸汽。",
    "hero.stat1Label": "吞吐能力",
    "hero.stat1Val": "60 人次/时",
    "hero.stat2Label": "能源方式",
    "hero.stat2Val": "纯白桦干柴离网",
    "hero.cta": "查询车队档期",
    "marquee.kicker": "[ 按住左右拖拽甩动相片带 ]",
    "marquee.title": '驶向每一处<span class="italic">荒野与湖畔</span>',
    "fleet.kicker": "[ 点击任意拖车查看尺寸与叠卡相册 ]",
    "fleet.title": '我们的移动<span class="italic text-[#f2ede9]">桑拿</span>车队',
    "steps.title": '四步开启<span class="italic text-[#e3af04]">冷热循环</span>',
    "step.1.tag": "步骤 01",
    "step.1.title": "场地与人数评估",
    "step.1.desc": "告知营地路况、预计参与人数与热蒸时段，快速匹配最合适的桑拿拖车组合。",
    "step.2.tag": "步骤 02",
    "step.2.title": "72 小时白桦干柴整备",
    "step.2.desc": "出发前备齐窑干银桦木、火山玄武岩蓄热石与松针/桉树天然草本蒸汽液。",
    "step.3.tag": "步骤 03",
    "step.3.title": "45 分钟驻车调平点火",
    "step.3.desc": "团队提前 90 分钟抵达，在碎石、草地或木栈道稳妥调平车体并引火升温至 90°C。",
    "step.4.tag": "步骤 04",
    "step.4.title": "专人司炉与冰浴循环",
    "step.4.desc": "持证桑拿师全程看火、泼洒草本蒸汽轮次，并实时维护 4°C 紫铜冰浴循环。",
    "ribbon.1": "自 2019 年起全境巡游",
    "ribbon.2": "夏至音乐节最佳疗愈营地",
    "ribbon.3": "累计 1,200+ 场安全点火",
    "reviews.hand": "历经风雪、夏雨与音乐节尘土考验",
    "reviews.title": '听听<span class="italic">营地主理人</span>怎么说',
    "reviews.hint": "横向拖拽牌堆或点击左右卡片切换",
    "reviews.prev": "← 上一张",
    "reviews.next": "下一张 →",
    "split.saunaTitle": "纯柴烧红雪松桑拿舱",
    "split.saunaDesc": "双层红雪松长凳搭配 120 公斤橄榄石铸铁炉，带来柔和湿润、毫无闷感的北欧传统热蒸。",
    "split.plungeTitle": "紫铜冷水冰浴甲板",
    "split.plungeDesc": "双槽紫铜冷浸池配紫外线循环过滤与恒温补冰，让冷热交替体验干净、丝滑、零排队。",
    "split.inspect": "查看车型",
    "book.kicker": "[ 透明一口价 · 无隐藏拖车费 ]",
    "book.title": '为你的活动预约<span class="italic">移动桑拿车队</span>',
    "book.desc": "42 位持证桑拿师随行保障，全车通过消防烟囱安全核验，不依赖外接高压电即可离网运行。",
    "book.locPh": "活动城市 / 湖畔营地名称",
    "book.emailPh": "主办方联系邮箱",
    "book.submit": "提交档期查询",
    "book.done": "档期申请已登记，调度团队将在 4 小时内回信确认可用拖车！",
    "footer.tag": "专为湖畔营地、户外音乐节与企业静修打造的柴烧移动桑拿与冷浸车队。",
    "footer.col1": "主力车型",
    "footer.col2": "体验结构",
    "footer.col3": "调度车场",
    "footer.l1": "Kelo Barrel S 桶型舱",
    "footer.l2": "Nordic Glass M 全景舱",
    "footer.l3": "Solstice 大型音乐节双联车",
    "footer.cert": "42 名认证桑拿师 · 消防与拖挂安全双检通过",
    "drawer.kicker": "拖车工程规格",
    "drawer.shuffle": "洗牌切换照片 ↻",
    "drawer.capLabel": "每小时接待量",
    "drawer.sizeLabel": "占地尺寸",
    "drawer.fuelLabel": "供热 / 能源",
    "drawer.certLabel": "安全核验",
    "drawer.bookBtn": "预订这台桑拿拖车",
  },
};

let currentLang = localStorage.getItem("kelo_lang") === "zh" ? "zh" : "en";
const t = (key) => I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;

// --------------------------------------------------------------------------
// Fleet & Review Datasets
// --------------------------------------------------------------------------
const IMAGES = {
  hero: "/src/assets/images/sauna_lakeside_hero_1796782047626.jpg",
  barrel: "/src/assets/images/sauna_glass_barrel_1796782049403.jpg",
  plunge: "/src/assets/images/sauna_cold_plunge_1796782050671.jpg",
  steam: "/src/assets/images/sauna_birch_steam_1796782049613.jpg",
  festival: "/src/assets/images/sauna_festival_twilight_1796782050329.jpg",
};

const FLEET = [
  {
    id: "kelo-barrel-s",
    name: "Kelo Barrel S",
    capEn: "16 guests/hr",
    capZh: "16 人次/时",
    size: "4.2 × 2.1m",
    fuelEn: "Birch Logs (Off-grid)",
    fuelZh: "纯白桦干柴（完全离网）",
    certEn: "Fire & Road Certified",
    certZh: "消防及道路牵引双认证",
    descEn: "Compact panoramic barrel trailer engineered for tight forest trails and intimate lakeside cabins.",
    descZh: "紧凑型全景木桶拖车，专为林间窄道与私密湖畔木屋营地设计。",
    photos: [IMAGES.barrel, IMAGES.steam, IMAGES.hero],
  },
  {
    id: "nordic-glass-m",
    name: "Nordic Glass M",
    capEn: "28 guests/hr",
    capZh: "28 人次/时",
    size: "5.4 × 2.3m",
    fuelEn: "Birch + 230V Light",
    fuelZh: "白桦木柴 + 230V 照明",
    certEn: "Fire & Road Certified",
    certZh: "消防及道路牵引双认证",
    descEn: "Two-tier cedar cabin with tempered floor-to-ceiling lake glass and twin cast-iron stone beds.",
    descZh: "双层红雪松木屋配全景钢化观景玻璃，双倍玄武岩蓄热石床升温迅猛。",
    photos: [IMAGES.hero, IMAGES.steam, IMAGES.plunge],
  },
  {
    id: "glacier-plunge-rig",
    name: "Glacier Plunge Rig",
    capEn: "40 dips/hr",
    capZh: "40 人次/时",
    size: "4.8 × 2.2m",
    fuelEn: "Standard 16A Plug",
    fuelZh: "家用 16A 标准插座",
    certEn: "UV Hygiene Inspected",
    certZh: "UV 活水循环卫生认证",
    descEn: "Dual hammered-copper cold plunge deck maintaining a crisp 4°C flow beside any sauna trailer.",
    descZh: "双槽锤纹紫铜冰浴甲板，持续维持 4°C 清冽水温，与桑拿拖车无缝拼接。",
    photos: [IMAGES.plunge, IMAGES.festival, IMAGES.barrel],
  },
  {
    id: "tundra-double-l",
    name: "Tundra Double L",
    capEn: "44 guests/hr",
    capZh: "44 人次/时",
    size: "6.5 × 2.4m",
    fuelEn: "Twin Birch Stoves",
    fuelZh: "双联柴烧铸铁炉",
    certEn: "Festival Marshal Approved",
    certZh: "大型活动消防合规核准",
    descEn: "Mirror-bench corporate retreat rig with built-in changing vestibule and dry towel warming rack.",
    descZh: "对坐式企业静修主力拖车，自带更衣玄关与暖巾架，适合 50 人以上团队活动。",
    photos: [IMAGES.steam, IMAGES.festival, IMAGES.hero],
  },
  {
    id: "solstice-coach",
    name: "Solstice Festival Coach",
    capEn: "60 guests/hr",
    capZh: "60 人次/时",
    size: "7.8 × 3.2m",
    fuelEn: "Twin Stove + Chiller",
    fuelZh: "双联柴炉 + 冷浴机组",
    certEn: "Full Festival Certified",
    certZh: "万人音乐节驻场资质",
    descEn: "Flagship dual-trailer wellness village combining a 20-seat cedar sauna and double copper plunge deck.",
    descZh: "旗舰双车联动营地组合，集成 20 席木屋桑拿与双人紫铜冷浸甲板，轻松扛住音乐节高峰。",
    photos: [IMAGES.festival, IMAGES.plunge, IMAGES.steam],
  },
];

const REVIEWS = [
  {
    quoteEn: "Three trailers turned a rainy autumn company offsite into the best afternoon our 140 engineers have ever had.",
    quoteZh: "三台拖车把一场阴雨连绵的秋季团建，变成了公司 140 位工程师最难忘的湖畔热蒸下午。",
    author: "Soren — Northwind Studio",
    tag: "Corporate Retreat",
  },
  {
    quoteEn: "Zero queues all weekend at Solstice Fest. The copper cold plunge beside 90°C cedar steam saved everyone's legs.",
    quoteZh: "夏至音乐节整个周末完全不用排长队！90°C 雪松热蒸配紫铜冰浴简直是所有人的续命神器。",
    author: "Maya — Solstice Production",
    tag: "3-Day Festival",
  },
  {
    quoteEn: "They parked on a narrow fjord gravel pier, leveled in 30 minutes, and ran spotless Aufguss rounds until midnight.",
    quoteZh: "拖车稳稳停在狭窄的峡湾碎石码头，30 分钟调平点火，一路优雅加香热蒸到午夜。",
    author: "Henrik — Fjord Camp Collective",
    tag: "Lakeside Camp",
  },
  {
    quoteEn: "Clients kept asking if the barrel sauna belonged permanently to our boutique hotel. Pure craftsmanship.",
    quoteZh: "住客一直在问那台全景木桶桑拿是不是酒店永久设施——木工和热蒸氛围太有质感了。",
    author: "Clara — Villa Berg",
    tag: "Boutique Stay",
  },
  {
    quoteEn: "No noisy generators—just crackling silver birch, pine steam, and icy water under string lights.",
    quoteZh: "没有任何轰鸣的柴油发电机，只有白桦木柴哔剥作响、松枝蒸汽与串灯下的冰湖。",
    author: "Jonas — Trail Runners Club",
    tag: "Winter Run Club",
  },
  {
    quoteEn: "Safety paperwork, chimney clearances, and drainage were handled proactively before we even asked.",
    quoteZh: "消防间距、烟囱检验和排水方案在我们开口询问前就已经全部备妥，省心到极点。",
    author: "Nadia — Nordic Design Week",
    tag: "City Pop-Up",
  },
  {
    quoteEn: "Booking Kelo for our wedding morning swim made forty half-asleep guests jump straight into a 6°C lake.",
    quoteZh: "婚礼清晨请来了 Kelo 桑拿车，原本睡眼惺忪的四十几位宾客热蒸完齐刷刷跳进了 6°C 湖水。",
    author: "Lukas & Freja",
    tag: "Private Celebration",
  },
];

// --------------------------------------------------------------------------
// 1. Momentum-Physics Hover Impulse
// --------------------------------------------------------------------------
function initMomentumHover() {
  if (REDUCED_MOTION || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let mx = 0, my = 0, vx = 0, vy = 0;
  let rafPending = false;
  window.addEventListener(
    "mousemove",
    (e) => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        vx = e.clientX - mx;
        vy = e.clientY - my;
        mx = e.clientX;
        my = e.clientY;
        rafPending = false;
      });
    },
    { passive: true }
  );

  document.querySelectorAll("[data-momentum-card]").forEach((wrap) => {
    const target = wrap.querySelector("[data-momentum-target]");
    if (!target) return;

    let animId = null;
    wrap.addEventListener("mouseenter", (e) => {
      if (animId) cancelAnimationFrame(animId);
      const rect = target.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const torque = (dx * vy - dy * vx) / dist;

      let px = Math.max(-18, Math.min(18, vx * 0.7));
      let py = Math.max(-18, Math.min(18, vy * 0.7));
      let rot = Math.max(-6, Math.min(6, torque * 0.25));
      let svx = px * 0.45, svy = py * 0.45, srot = rot * 0.45;

      function springBack() {
        svx = (svx + -px * 0.14) * 0.76;
        svy = (svy + -py * 0.14) * 0.76;
        srot = (srot + -rot * 0.14) * 0.76;
        px += svx;
        py += svy;
        rot += srot;
        target.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        if (Math.abs(px) > 0.08 || Math.abs(py) > 0.08 || Math.abs(svx) > 0.05) {
          animId = requestAnimationFrame(springBack);
        } else {
          target.style.transform = "";
        }
      }
      animId = requestAnimationFrame(springBack);
    });
  });
}

// --------------------------------------------------------------------------
// 2. Draggable Velocity-Reactive Staggered Photo Marquee
// --------------------------------------------------------------------------
function initDraggableMarquee() {
  const wrap = document.getElementById("draggable-marquee");
  const track = document.getElementById("draggable-marquee-track");
  const dirLabel = document.getElementById("marquee-dir-label");
  if (!wrap || !track) return;

  const photos = [
    { src: IMAGES.hero, cap: "Lake Saimaa · 06:30" },
    { src: IMAGES.barrel, cap: "Birch Clearing · Barrel S" },
    { src: IMAGES.plunge, cap: "Copper Plunge · 4°C" },
    { src: IMAGES.steam, cap: "120kg Basalt Stones" },
    { src: IMAGES.festival, cap: "Solstice Camp · 22:00" },
    { src: IMAGES.barrel, cap: "Timber Trail Setup" },
    { src: IMAGES.plunge, cap: "Morning Ice Reset" },
    { src: IMAGES.steam, cap: "Pine Aufguss Pour" },
  ];

  const allItems = [...photos, ...photos];
  track.innerHTML = allItems
    .map((item, idx) => {
      const tilt = ((idx % 5) - 2) * 1.4;
      const offset = idx % 2 === 1 ? "translate-y-8" : "translate-y-0";
      return `
        <div class="draggable-marquee-item ${offset} shrink-0 w-[230px] sm:w-[270px]" style="transform: rotate(${tilt}deg)">
          <div class="overflow-hidden rounded-[12px] border-2 border-[#0f2c56] bg-white p-2 shadow-[0_12px_26px_rgba(15,44,86,0.14)]">
            <div class="aspect-[4/3] overflow-hidden rounded-[8px]">
              <img src="${item.src}" alt="${item.cap}" draggable="false" class="h-full w-full object-cover" />
            </div>
            <p class="mt-2 px-1 font-hand text-lg text-[#0f2c56]">${item.cap}</p>
          </div>
        </div>
      `;
    })
    .join("");

  let x = 0;
  let velocity = -0.85;
  const baseSpeed = -0.85;
  let dragging = false;
  let lastClientX = 0;
  let dragDelta = 0;

  const setDir = (v) => {
    if (dirLabel) dirLabel.textContent = v < 0 ? "← DRIFTING" : "DRIFTING →";
  };

  wrap.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastClientX = e.clientX;
    dragDelta = 0;
    wrap.classList.add("is-grabbing");
    wrap.setPointerCapture(e.pointerId);
  });

  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastClientX;
    lastClientX = e.clientX;
    dragDelta = dx;
    x += dx;
    velocity = Math.max(-18, Math.min(18, dx * 0.9));
    setDir(velocity);
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove("is-grabbing");
    if (Math.abs(dragDelta) < 1) velocity = baseSpeed;
  };

  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);

  function tick() {
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0) {
      if (!dragging && !REDUCED_MOTION) {
        const targetVel = velocity < 0 ? -Math.abs(baseSpeed) : Math.abs(baseSpeed);
        velocity += (targetVel - velocity) * 0.035;
        x += velocity;
      }
      if (x <= -halfWidth) x += halfWidth;
      if (x > 0) x -= halfWidth;
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// --------------------------------------------------------------------------
// 3. Fleet Carousel + Rolling Counter + Elastic Spec Drawer + Stacked Deck
// --------------------------------------------------------------------------
let activeFleetIndex = 0;
let openDrawerRigId = null;

function updateRollingDigit(slot, nextVal, direction) {
  const current = slot.querySelector(".rolling-digit-inner");
  if (!current || current.textContent === String(nextVal)) return;

  const next = document.createElement("span");
  next.className = `rolling-digit-inner ${direction === "next" ? "from-bottom" : "from-top"}`;
  next.textContent = String(nextVal);
  slot.appendChild(next);
  next.offsetHeight; // force reflow

  current.classList.add(direction === "next" ? "to-top" : "to-bottom");
  next.classList.remove("from-bottom", "from-top");

  setTimeout(() => {
    current.remove();
  }, 320);
}

function renderFleetCards() {
  const track = document.getElementById("fleet-track");
  const totalEl = document.getElementById("fleet-total");
  if (!track) return;
  if (totalEl) totalEl.textContent = String(FLEET.length);

  track.innerHTML = FLEET.map((rig, i) => {
    const tilt = ((i % 3) - 1) * 1.4;
    const cap = currentLang === "zh" ? rig.capZh : rig.capEn;
    const fuel = currentLang === "zh" ? rig.fuelZh : rig.fuelEn;
    const desc = currentLang === "zh" ? rig.descZh : rig.descEn;
    return `
      <article
        class="fleet-card p-4"
        style="transform: rotate(${tilt}deg)"
        data-rig-id="${rig.id}"
      >
        <div class="aspect-[4/3] overflow-hidden rounded-[10px] border border-[#0f2c56]/25">
          <img src="${rig.photos[0]}" alt="${rig.name}" class="h-full w-full object-cover" loading="lazy" />
        </div>
        <div class="mt-4">
          <h3 class="font-display text-2xl font-bold">${rig.name}</h3>
          <p class="mt-1 text-xs leading-relaxed opacity-75">${desc}</p>
          <div class="mt-4 grid grid-cols-2 gap-2 border-t border-[#0f2c56]/15 pt-3 font-mono-spec text-[11px]">
            <div>
              <span class="block text-[9px] uppercase opacity-55">${t("drawer.capLabel")}</span>
              <strong>${cap}</strong>
            </div>
            <div>
              <span class="block text-[9px] uppercase opacity-55">${t("drawer.sizeLabel")}</span>
              <strong>${rig.size}</strong>
            </div>
          </div>
          <div class="mt-3 flex items-center justify-between font-mono-spec text-[11px] font-bold text-[#c72531]">
            <span>${fuel}</span>
            <span>→</span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  track.querySelectorAll("[data-rig-id]").forEach((card) => {
    card.addEventListener("click", () => openRigDrawer(card.getAttribute("data-rig-id")));
  });
}

let deckOrder = [];
function renderStackedDeck(photos) {
  const deckEl = document.getElementById("stacked-deck");
  if (!deckEl) return;
  if (!deckOrder.length || deckOrder.length !== photos.length) {
    deckOrder = photos.map((_, i) => i);
  }

  deckEl.innerHTML = "";
  deckOrder.forEach((photoIdx, stackPos) => {
    const card = document.createElement("div");
    card.className = "stacked-card";
    const rot = stackPos === 0 ? 4 : stackPos === 1 ? -4 : (stackPos - 1) * 3;
    const tx = stackPos * 6;
    const ty = stackPos * 4;
    card.style.zIndex = String(photos.length - stackPos);
    card.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
    card.innerHTML = `<img src="${photos[photoIdx]}" alt="Sauna rig detail" draggable="false" class="h-full w-full object-cover" />`;

    if (stackPos === 0) {
      let startX = 0;
      card.addEventListener("pointerdown", (e) => {
        startX = e.clientX;
        card.setPointerCapture(e.pointerId);
      });
      card.addEventListener("pointerup", (e) => {
        if (Math.abs(e.clientX - startX) > 30) {
          shuffleDeck(photos);
        }
      });
    }
    deckEl.appendChild(card);
  });
}

function shuffleDeck(photos) {
  if (deckOrder.length < 2) return;
  const top = deckOrder.shift();
  deckOrder.push(top);
  renderStackedDeck(photos);
}

function openRigDrawer(rigId) {
  const rig = FLEET.find((r) => r.id === rigId);
  const drawer = document.getElementById("fleet-drawer");
  if (!rig || !drawer) return;
  openDrawerRigId = rigId;
  deckOrder = rig.photos.map((_, i) => i);

  document.getElementById("drawer-title").textContent = rig.name;
  document.getElementById("drawer-desc").textContent = currentLang === "zh" ? rig.descZh : rig.descEn;
  document.getElementById("drawer-cap").textContent = currentLang === "zh" ? rig.capZh : rig.capEn;
  document.getElementById("drawer-size").textContent = rig.size;
  document.getElementById("drawer-fuel").textContent = currentLang === "zh" ? rig.fuelZh : rig.fuelEn;
  document.getElementById("drawer-cert").textContent = currentLang === "zh" ? rig.certZh : rig.certEn;

  renderStackedDeck(rig.photos);
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}

function initFleetControls() {
  const track = document.getElementById("fleet-track");
  const slot = document.getElementById("fleet-digit-slot");
  const prevBtn = document.getElementById("fleet-prev");
  const nextBtn = document.getElementById("fleet-next");

  const goTo = (nextIdx, dir) => {
    activeFleetIndex = Math.max(0, Math.min(FLEET.length - 1, nextIdx));
    const cards = track?.querySelectorAll(".fleet-card");
    const target = cards?.[activeFleetIndex];
    if (target) {
      target.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", inline: "start", block: "nearest" });
    }
    if (slot) updateRollingDigit(slot, activeFleetIndex + 1, dir);
  };

  prevBtn?.addEventListener("click", () => goTo(activeFleetIndex - 1, "prev"));
  nextBtn?.addEventListener("click", () => goTo(activeFleetIndex + 1, "next"));

  const drawer = document.getElementById("fleet-drawer");
  const closeDrawer = () => {
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
    openDrawerRigId = null;
  };
  document.getElementById("fleet-drawer-close")?.addEventListener("click", closeDrawer);
  document.getElementById("fleet-drawer-backdrop")?.addEventListener("click", closeDrawer);
  document.getElementById("drawer-book-link")?.addEventListener("click", closeDrawer);
  document.getElementById("shuffle-deck-btn")?.addEventListener("click", () => {
    const rig = FLEET.find((r) => r.id === openDrawerRigId);
    if (rig) shuffleDeck(rig.photos);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });
}

// --------------------------------------------------------------------------
// 4. Interactive 7-Card Fanned Flick Review Deck
// --------------------------------------------------------------------------
let flickIndex = 0;

function initFlickDeck() {
  const stage = document.getElementById("flick-deck");
  if (!stage) return;

  function cardPose(index, active) {
    let diff = index - active;
    const n = REVIEWS.length;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;

    switch (diff) {
      case 0:
        return { x: 0, y: 0, rot: 0, s: 1, o: 1, z: 5 };
      case 1:
        return { x: 26, y: 2, rot: 9, s: 0.9, o: 1, z: 4 };
      case -1:
        return { x: -26, y: 2, rot: -9, s: 0.9, o: 1, z: 4 };
      case 2:
        return { x: 46, y: 6, rot: 15, s: 0.8, o: 1, z: 3 };
      case -2:
        return { x: -46, y: 6, rot: -15, s: 0.8, o: 1, z: 3 };
      default: {
        const dir = diff > 0 ? 1 : -1;
        return { x: 56 * dir, y: 8, rot: 20 * dir, s: 0.65, o: 0, z: 2 };
      }
    }
  }

  function renderCards() {
    stage.innerHTML = REVIEWS.map((rev, idx) => {
      const quote = currentLang === "zh" ? rev.quoteZh : rev.quoteEn;
      return `
        <article class="flick-card with-transition" data-flick-idx="${idx}">
          <div>
            <span class="inline-block rounded-full border border-[#0f2c56] bg-[#c0deee] px-3 py-1 font-mono-spec text-[10px] font-bold uppercase">
              ${rev.tag}
            </span>
            <p class="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">“${quote}”</p>
          </div>
          <p class="mt-6 border-t border-[#0f2c56]/15 pt-3 font-mono-spec text-xs font-semibold">${rev.author}</p>
        </article>
      `;
    }).join("");

    applyPose(true);
    stage.querySelectorAll(".flick-card").forEach((el) => {
      el.addEventListener("click", () => {
        if (wasDragged) return;
        const idx = Number(el.getAttribute("data-flick-idx"));
        if (idx !== flickIndex) {
          flickIndex = idx;
          applyPose(true);
        }
      });
    });
  }

  function applyPose(animate, dragRatio = 0) {
    const els = Array.from(stage.querySelectorAll(".flick-card"));
    const n = REVIEWS.length;
    const nextIdx = (flickIndex + (dragRatio > 0 ? -1 : 1) + n) % n;
    const blend = Math.min(1, Math.abs(dragRatio));

    els.forEach((el, idx) => {
      el.classList.toggle("with-transition", animate);
      const a = cardPose(idx, flickIndex);
      const b = cardPose(idx, nextIdx);
      const lerp = (k) => a[k] + (b[k] - a[k]) * blend;
      const x = dragRatio === 0 ? a.x : lerp("x");
      const y = dragRatio === 0 ? a.y : lerp("y");
      const rot = dragRatio === 0 ? a.rot : lerp("rot");
      const s = dragRatio === 0 ? a.s : lerp("s");
      const o = dragRatio === 0 ? a.o : lerp("o");

      el.style.zIndex = String(a.z);
      el.style.opacity = String(o);
      el.style.transform = `translate3d(${x.toFixed(1)}%, ${y.toFixed(1)}%, 0) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    });
  }

  let dragging = false;
  let startX = 0;
  let currentRatio = 0;
  let wasDragged = false;

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    wasDragged = false;
    startX = e.clientX;
    currentRatio = 0;
    stage.classList.add("is-dragging");
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) wasDragged = true;
    const width = Math.max(stage.getBoundingClientRect().width * 0.42, 160);
    currentRatio = Math.max(-1, Math.min(1, dx / width));
    applyPose(false, currentRatio);
  });

  const endFlick = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    const n = REVIEWS.length;
    if (currentRatio > 0.18) {
      flickIndex = (flickIndex - 1 + n) % n;
    } else if (currentRatio < -0.18) {
      flickIndex = (flickIndex + 1) % n;
    }
    applyPose(true, 0);
    setTimeout(() => {
      wasDragged = false;
    }, 50);
  };

  stage.addEventListener("pointerup", endFlick);
  stage.addEventListener("pointercancel", endFlick);

  document.getElementById("flick-prev")?.addEventListener("click", () => {
    flickIndex = (flickIndex - 1 + REVIEWS.length) % REVIEWS.length;
    applyPose(true);
  });
  document.getElementById("flick-next")?.addEventListener("click", () => {
    flickIndex = (flickIndex + 1) % REVIEWS.length;
    applyPose(true);
  });

  renderCards();
  return renderCards;
}

// --------------------------------------------------------------------------
// 5. Bilingual Switcher, Mobile Menu & Booking Form
// --------------------------------------------------------------------------
function applyTranslations(rerenderFlick) {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });

  const label = currentLang === "zh" ? "EN" : "中文";
  const btnD = document.getElementById("lang-toggle");
  const btnM = document.getElementById("lang-toggle-mobile");
  if (btnD) btnD.textContent = label;
  if (btnM) btnM.textContent = label;

  renderFleetCards();
  if (openDrawerRigId) openRigDrawer(openDrawerRigId);
  if (typeof rerenderFlick === "function") rerenderFlick();
}

document.addEventListener("DOMContentLoaded", () => {
  initMomentumHover();
  initDraggableMarquee();
  renderFleetCards();
  initFleetControls();
  const rerenderFlick = initFlickDeck();

  applyTranslations(rerenderFlick);

  const toggleLang = () => {
    currentLang = currentLang === "en" ? "zh" : "en";
    localStorage.setItem("kelo_lang", currentLang);
    applyTranslations(rerenderFlick);
  };
  document.getElementById("lang-toggle")?.addEventListener("click", toggleLang);
  document.getElementById("lang-toggle-mobile")?.addEventListener("click", toggleLang);

  // Mobile nav
  const navBtn = document.getElementById("mobile-nav-btn");
  const navPanel = document.getElementById("mobile-nav-panel");
  navBtn?.addEventListener("click", () => {
    navPanel?.classList.toggle("hidden");
  });
  navPanel?.querySelectorAll("[data-mobile-link]").forEach((el) => {
    el.addEventListener("click", () => navPanel.classList.add("hidden"));
  });

  // Booking form inline confirm
  const bookForm = document.getElementById("booking-form");
  const bookStatus = document.getElementById("booking-status");
  bookForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (bookStatus) {
      bookStatus.textContent = t("book.done");
      bookStatus.classList.remove("hidden");
    }
    bookForm.reset();
  });
});
