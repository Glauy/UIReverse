const TOPICS = [
  {
    id: 'curling',
    color: 'turquoise',
    subtitle: { zh: '叶片语言', en: 'LEAF SIGNAL' },
    title: {
      zh: 'Curling / 别人家龟背竹油亮挺拔，我这盆怎么卷成蛋卷？',
      en: 'Curling / Why is everyone’s Monstera flat while mine rolls like a scroll?',
    },
    prompt: {
      zh: '深吸一口气，先别急着浇水！摸摸看现在最明显的状态是哪一种？',
      en: 'Before grabbing the watering can, touch the soil & inspect the pattern:',
    },
    image: '/src/assets/images/petal_curled_monstera_1796785749377.jpg',
    choices: [
      {
        label: { zh: '盆土硬邦邦发白，叶子垂头丧气向下卷。', en: 'Soil pulls from pot edge; leaves droop & curl inward.' },
        answerTitle: { zh: '它只是渴到“闭嘴省水”，没到诀别那一步。', en: 'It is just conserving vapor — not saying goodbye.' },
        highlight: {
          zh: '龟背竹卷叶 70% 是为了减少蒸腾面积的自保机制，而不是不可逆的坏死。',
          en: 'Leaf curling reduces surface evaporation by half — it is a smart defense, not permanent failure.',
        },
        steps: {
          zh: [
            '把整盆放进装了 5cm 深温水的脸盆里「坐盆浸水」20 分钟，直到土表微湿。',
            '搬离空调或暖气出风口 1.5 米以上，给叶背轻轻喷一次细雾。',
            '通常第 2 天清晨叶柄就会悄悄挺直回来。',
          ],
          en: [
            'Bottom-water the pot in a 5cm tray for 20 minutes until moisture wicks upward.',
            'Move 1.5m away from AC/heater drafts where dry air strips leaf humidity.',
            'Expect petioles to rebound gently by tomorrow morning.',
          ],
        },
      },
      {
        label: { zh: '土明明还是湿润黏手的，叶尖却又软又往下裹。', en: 'Soil is damp & heavy, yet new leaves curl soft.' },
        answerTitle: { zh: '水不是太少，是根系正在积水里憋气。', en: 'Too much care: the roots are struggling to breathe.' },
        highlight: {
          zh: '积水闷根导致的缺氧，表面看起来会和缺水一模一样，千万不要再补浇水！',
          en: 'Suffocated roots cannot pull moisture, mimicking drought symptoms — pause watering right away.',
        },
        steps: {
          zh: [
            '立刻停水 7 天，用一次性竹筷在盆土边缘轻戳 5–6 个透气孔。',
            '脱掉没有底孔的套盆装饰壳，把底托积水彻底倒掉。',
            '放在明亮散射光且有微风流通的窗边加速基质挥发。',
          ],
          en: [
            'Pause watering for 7 days and gently aerate edge soil with a chopstick.',
            'Remove non-draining cachepots so bottom oxygen reaches the root ball.',
            'Place beside bright filtered light with gentle cross-breeze.',
          ],
        },
      },
      {
        label: { zh: '靠近玻璃窗那侧叶片向内发脆卷曲，甚至有淡黄斑。', en: 'Window-facing leaves curl crispy with pale spots.' },
        answerTitle: { zh: '它只是被午后阳光晒到躲闪了。', en: 'Afternoon window glare gave it mild sun stress.' },
        highlight: {
          zh: '室内玻璃会聚热，夏天正午的西晒能把叶片表面烤出 40℃ 高温。',
          en: 'Window glass traps infrared heat; stepping back 60cm makes all the difference.',
        },
        steps: {
          zh: [
            '把花盆往房间内部挪退 60–80 厘米，或者拉上一层薄纱帘。',
            '保留轻度晒斑叶片继续光合作用，无需急着全剪掉。',
          ],
          en: [
            'Slide the pot 60–80cm deeper into the room or filter rays with sheer linen.',
            'Leave mildly tanned foliage attached — it still photosynthesizes energy.',
          ],
        },
      },
      {
        label: { zh: '我根本不敢碰它，每天看着就心烦又内疚。', en: 'Honestly I feel guilty just looking at it now.' },
        answerTitle: { zh: '植物不记仇，它只对“接下来的环境”做反应。', en: 'Plants hold zero grudges against yesterday’s routine.' },
        highlight: {
          zh: '每一片旧叶都在帮你试错校准房间的微气候，慢下来也是一起生活的一部分。',
          en: 'Every finicky leaf simply maps the microclimate of your room alongside you.',
        },
        steps: {
          zh: [
            '剪掉已经彻底枯黄的一片老叶，给新芽让出视野和空间。',
            '用纸胶带在盆身贴个「只看指节干湿才浇水」小纸条，把焦虑放回土里。',
          ],
          en: [
            'Snip just the single fully spent leaf cleanly to clear fresh sightlines.',
            'Stick a note on the rim: "Water only when top two knuckles feel dry."',
          ],
        },
      },
    ],
  },
  {
    id: 'roots',
    color: 'blue',
    subtitle: { zh: '根系侦探', en: 'SOIL & GNATS' },
    title: {
      zh: 'Soil / 盆土表面长白毛又有小黑飞，我是不是养废了？',
      en: 'Soil / White fuzz on soil & tiny gnats — is the pot doomed?',
    },
    prompt: {
      zh: '拿着放大镜凑近花盆三秒钟，主要出现了哪位不速之客？',
      en: 'Inspect the topsoil calmly for three seconds:',
    },
    image: '/src/assets/images/petal_root_detective_1796785749696.jpg',
    choices: [
      {
        label: { zh: '土表像铺了一层薄棉花糖，甚至有一点点水垢硬壳。', en: 'Fluffy cotton-like fuzz or chalky salt crust on topsoil.' },
        answerTitle: { zh: '那是腐殖土常见的腐生菌，大多只是潮湿信号灯。', en: 'Saprophytic fungus — an ordinary humidity whistle, rarely fatal.' },
        highlight: {
          zh: '90% 的白色表土菌丝并不会啃食活根，它只在提醒你：这里空气太静止了。',
          en: 'Surface saprophytic mold rarely harms live roots; it mostly signals stagnant indoor air.',
        },
        steps: {
          zh: [
            '用小勺子把发霉的前 1 厘米表土刮走丢弃，换上干燥粗颗粒麦饭石铺面。',
            '以后每次浇水拉长间隔，并打开窗缝让桌边空气流动起来。',
          ],
          en: [
            'Skim off the top 1cm damp soil layer and top-dress with dry pumice grit.',
            'Widen watering intervals and crack a nearby window for airflow.',
          ],
        },
      },
      {
        label: { zh: '一碰花盆就起飞三五只芝麻大的小黑飞，绕着屏幕乱转。', en: 'Tiny black fungus gnats hovering whenever I nudge the pot.' },
        answerTitle: { zh: '只是尖眼蕈蚊来产卵了，断掉表土湿润期就能清零。', en: 'Harmless fungus gnats — drying the top layer breaks their cycle.' },
        highlight: {
          zh: '小黑飞既不咬人也几乎不伤老健根，关键在于破坏潮湿表土产卵床。',
          en: 'Breaking the top 3cm damp breeding layer clears adults & larvae peacefully.',
        },
        steps: {
          zh: [
            '盆边插一张小黄板拦截成虫，改用「底盘吸水法」保持表土 3cm 干燥。',
            '有条件可在下次浇水时掺一点点苏云金杆菌（Gnatrol）液。',
          ],
          en: [
            'Place one yellow sticky stake nearby and switch exclusively to bottom watering.',
            'Optional: one dose of BTi drops clears larvae organically in a week.',
          ],
        },
      },
      {
        label: { zh: '闻起来有轻微臭鸡蛋味或酸酵味，根系发黑一捏就烂。', en: 'Sour swamp smell & dark mushy roots when checked.' },
        answerTitle: { zh: '这是真烂根信号，但现在动个小手术依然来得及。', en: 'True root rot — a calm clean trim can still rescue the crown.' },
        highlight: {
          zh: '只要茎基部还是坚硬绿色的，剪干净腐烂黑须就能重新诱发白色新根。',
          en: 'As long as the main stem collar feels firm, trimming rotted fibers lets fresh white roots sprout.',
        },
        steps: {
          zh: [
            '冲洗掉旧泥巴，用酒精消毒过的剪刀把空心、黑滑的烂根彻底剪掉。',
            '换透气的「泥炭 + 35% 粗珍珠岩」新土，头一周别浇透水，仅微潮定根。',
          ],
          en: [
            'Rinse old mire off and snip all mushy dark roots with clean shears.',
            'Repot into airy 35% perlite mix and hold heavy soaking for 5 days.',
          ],
        },
      },
      {
        label: { zh: '底下根系从排水孔钻出来绕圈了。', en: 'Healthy pale roots poking boldly out bottom drainage holes.' },
        answerTitle: { zh: '恭喜你，它是彻底长爆盆、长健康了！', en: 'Celebration alert: it simply outgrew its home!' },
        highlight: {
          zh: '从底孔探头的洁白毛细根是植物写给你的最高评分单。',
          en: 'Firm pale roots escaping downward mean your care rhythm succeeded.',
        },
        steps: {
          zh: [
            '等春秋季室温舒适时，准备一个「直径比现在只大 2–4cm」的新盆搬家即可。',
          ],
          en: [
            'Move up only 2–4cm in pot diameter this spring so extra soil does not stay boggy.',
          ],
        },
      },
    ],
  },
  {
    id: 'light',
    color: 'pink',
    subtitle: { zh: '光影戏剧', en: 'LIGHT & SUNBURN' },
    title: {
      zh: 'Drama / 多肉被补光灯照到化水摊平，到底该晒还是躲？',
      en: 'Drama / My succulent flattened or scorched under a grow lamp — help!',
    },
    prompt: {
      zh: '植物对光线的抱怨总是特别直白，它现在演到哪一幕了？',
      en: 'Which lighting plot twist is happening on your windowsill?',
    },
    image: '/src/assets/images/petal_sun_dramaqueen_1796785750250.jpg',
    choices: [
      {
        label: { zh: '底下老叶变成半透明果冻，一碰就掉。', en: 'Lower leaves turned translucent & drop on touch.' },
        answerTitle: { zh: '这是高热高湿里的「闷热化水」。', en: 'Over-hydration inside warm stale air caused translucentedema.' },
        highlight: {
          zh: '夏秋换季或开补光灯却不开风扇，温差积热会在夜间把细胞胀破。',
          en: 'Heat + wet soil without airflow ruptures plump succulent cells overnight.',
        },
        steps: {
          zh: [
            '赶紧摘除已经化水的透明叶片防止感染茎干，关掉近距离暖光灯 3 天。',
            '放桌面小风扇低速吹拂半天，土壤完全干透 10 天后再沿着盆边喂一勺水。',
          ],
          en: [
            'Clear away translucent petals cleanly and raise or rest the lamp for 3 days.',
            'Run a soft desk breeze and pause watering until soil stays bone-dry.',
          ],
        },
      },
      {
        label: { zh: '脖子越伸越长，叶子稀疏像一棵小青菜。', en: 'Stem stretching tall with wide gaps — looking like bok choy.' },
        answerTitle: { zh: '它在拼命踮脚寻找亮光（徒长）。', en: 'Etiolation: stretching bravely toward brighter photons.' },
        highlight: {
          zh: '全光谱台灯隔着 50 厘米其实照度衰减了 80%，拉近到 15–20cm 才真有用。',
          en: 'LED intensity drops fast with distance — 15 to 20cm above foliage hits sweet spot.',
        },
        steps: {
          zh: [
            '逐步拉近灯距至 18cm，每天定时照明 6 小时，让顶芽重新紧凑如莲座。',
          ],
          en: [
            'Lower the LED gradually to 18cm on a 6-hour timer so new crown growth compacts.',
          ],
        },
      },
      {
        label: { zh: '突然从阴凉客厅端到大太阳下，第二天晒出红褐焦疤。', en: 'Moved straight to bright patio and overnight brown patches appeared.' },
        answerTitle: { zh: '没抹防晒霜直接裸晒都会蜕皮，植物也需要驯化。', en: 'It needed a 10-day shade-to-sun transition!' },
        highlight: {
          zh: '叶绿素还没来得及生成花青素护盾，切忌让植物经历断崖式光强跳变。',
          en: 'Pigments build up like natural sunscreen when sun hours grow gradually.',
        },
        steps: {
          zh: [
            '先退回早晚柔和日光下适应一周，再每天增加 45 分钟正午日照。',
          ],
          en: [
            'Step back to gentle morning light this week, adding 45 minutes daily.',
          ],
        },
      },
      {
        label: { zh: '北向小房间几乎没直射光，我是不是注定养不活植物？', en: 'My north-facing apartment barely gets direct sun — am I cursed?' },
        answerTitle: { zh: '当然不是，林下阴生植物天生讨厌烈日。', en: 'Never! Rainforest floor species genuinely love soft shade.' },
        highlight: {
          zh: '白掌、蔓绿绒、铁线蕨和万年青在你的北窗下反而活得最从容优雅。',
          en: 'Philodendrons, ZZ plants, and Peace Lilies actually thrive in calm north rooms.',
        },
        steps: {
          zh: [
            '挑选耐阴系观叶邻居，把浇水频率降到两周一次，你们会非常合拍。',
          ],
          en: [
            'Pick deep-forest understory species and cut watering down to fortnightly rhythms.',
          ],
        },
      },
    ],
  },
  {
    id: 'winter',
    color: 'purple',
    subtitle: { zh: '季节休眠', en: 'WINTER SLEEP' },
    title: {
      zh: 'Dormancy / 降温后整棵树哗啦啦掉叶，是在冬眠还是快死了？',
      en: 'Dormancy / Dropping half its leaves in cold autumn — sleeping or dying?',
    },
    prompt: {
      zh: '用指甲轻轻刮一下离根部 5 厘米的树皮角落看一眼颜色：',
      en: 'Do a quick 1-second fingernail scratch near the woody lower trunk:',
    },
    svgDoodle: 'winter',
    choices: [
      {
        label: { zh: '树皮刮开一丝里面还是翠绿湿润的！', en: 'Scratch reveals bright fresh green & moist layer beneath!' },
        answerTitle: { zh: '放心吧，它正在关灯盖被子进入低温节电模式。', en: 'Exhale — it is alive and simply switching to low-power sleep.' },
        highlight: {
          zh: '表皮下保持鲜绿意味着形成层完好无损，落叶只是为了减少冬季散热消耗。',
          en: 'Living green cambium beneath brown bark guarantees buds will wake come spring.',
        },
        steps: {
          zh: [
            '室温低于 12℃ 时立刻停止任何肥料与频繁浇水，等到三月底暖意回归再轻剪发芽。',
          ],
          en: [
            'Stop all fertilizer below 12°C, cut watering sharply, and wait for spring buds.',
          ],
        },
      },
      {
        label: { zh: '小枝干轻折一下清脆断开，里面呈灰白干枯状。', en: 'Twigs snap crisp like dry crackers with pale corky core.' },
        answerTitle: { zh: '最末梢冻伤了，但往主干下面找往往还有救。', en: 'Tip dieback occurred — trace downward to find live green wood.' },
        highlight: {
          zh: '每一厘米向上回剪直到看到横截面透绿点，就能精准止损。',
          en: 'Trimming back in 2cm steps until fresh green pith appears seals clean recovery.',
        },
        steps: {
          zh: [
            '逐段向下修剪干枯细枝直到看见微绿切面，远离门窗夜风缝隙。',
          ],
          en: [
            'Snip dead tips back incrementally to green tissue and shield from night window chill.',
          ],
        },
      },
    ],
  },
  {
    id: 'shock',
    color: 'turquoise',
    subtitle: { zh: '缓苗适应', en: 'REPOT SHOCK' },
    title: {
      zh: 'Repotting / 刚兴冲冲换了新花盆，第二天反而蔫成咸菜！',
      en: 'Repotting / Transplanted into a gorgeous pot and now it sulks badly!',
    },
    prompt: {
      zh: '你是不是也手痒把原来的土球彻底抖得一根不剩了？',
      en: 'Did you gently tease the rootball or shake off every speck of soil?',
    },
    svgDoodle: 'shock',
    choices: [
      {
        label: { zh: '是啊…顺便还洗了个热水澡加施肥。', en: 'Yes... I washed all roots bare and added liquid fertilizer.' },
        answerTitle: { zh: '它的百万根吸水毛细根刚才全吓呆了，需要一周静音休养。', en: 'Microscopic feeder hairs are bruised — treat it like a calm ICU recovery.' },
        highlight: {
          zh: '换盆期间绝不可施肥！裸露伤口吸收高浓度矿盐会直接产生渗透压烧根。',
          en: 'Never fertilize fresh repots — raw root micro-wounds suffer osmotic salt burn.',
        },
        steps: {
          zh: [
            '用清水轻轻漫灌冲洗掉残留肥料一次，放在温暖半阴角落，套透明塑料袋保湿 4 天（留顶部透气孔）。',
          ],
          en: [
            'Flush excess salts gently with plain water, shelter in soft shade, and tent lightly for 4 days.',
          ],
        },
      },
      {
        label: { zh: '保留了大半护心原土，只是换了个大盆显得有点空。', en: 'Kept core rootball intact; only new rim looks slightly loose.' },
        answerTitle: { zh: '轻微“认床期”，5–7 天就会恢复如初。', en: 'Mild bed-adjustment nerves — back to normal within a week.' },
        highlight: {
          zh: '护心土保留了原本共生的根际微生物群落，这是最高明的换盆习惯。',
          en: 'Keeping core soil preserves friendly mycorrhizal fungi — gold-standard repotting.',
        },
        steps: {
          zh: [
            '沿盆边轻拍压实防止中空风干，头一星期避免晒太阳。',
          ],
          en: [
            'Tamp perimeter air pockets gently and hold strong sun for five quiet days.',
          ],
        },
      },
    ],
  },
  {
    id: 'pacing',
    color: 'blue',
    subtitle: { zh: '共居节奏', en: 'HUMAN PACE' },
    title: {
      zh: 'Pacing / 总觉得自己连一盆绿萝都照顾不好，是我不够细心吗？',
      en: 'Pacing / Am I simply cursed with a black thumb if a Pothos drops leaves?',
    },
    prompt: {
      zh: '先放下园艺博主完美滤镜，选一句今天最想听见的话：',
      en: 'Set down unrealistic Instagram perfection — what feels truest today?',
    },
    svgDoodle: 'pacing',
    choices: [
      {
        label: { zh: '我经常一忙起来忘记浇水，一闲下来又连浇三次。', en: 'Busy weeks starve it, lonely weekends drown it.' },
        answerTitle: { zh: '你需要的不是更勤奋，而是给忙碌挑选“耐旱室友”。', en: 'You do not need discipline — just match plants to your real calendar.' },
        highlight: {
          zh: '虎尾兰、金钱树、量天尺演化了上万年专门应对干湿剧烈交替——这叫生态适配，不叫懒。',
          en: 'Snake plants & ZZ rhizomes evolved for erratic rain — choosing them is ecological wisdom.',
        },
        steps: {
          zh: [
            '把每天都需要喷雾的娇气蕨类送给有闲暇的朋友，留三盆一个月见一次面的硬汉绿植。',
          ],
          en: [
            'Gift high-humidity ferns freely and keep drought-loving companions that fit your schedule.',
          ],
        },
      },
      {
        label: { zh: '花死掉的时候，我会莫名联想到自己工作生活也很失控。', en: 'Losing a leaf feels weirdly heavy when life already feels frayed.' },
        answerTitle: {
          zh: '自然界本就有新陈代谢，掉下黄叶正是新芽在底下顶出来的空间。',
          en: 'Turnover belongs to every living studio — lower leaves drop to fund fresh shoots.',
        },
        highlight: {
          zh: '允许两片老叶安静落幕，就像允许自己某一周只拿及格分。',
          en: 'Letting two old leaves turn amber is no more tragic than pacing yourself calmly this week.',
        },
        steps: {
          zh: [
            '泡一杯热茶看 3 分钟叶片脉络上的光线，今天不买新花也不自责。',
          ],
          en: [
            'Watch daylight slide across one leaf vein for three unhurried minutes today.',
          ],
        },
      },
    ],
  },
];

const UI_TEXT = {
  zh: {
    'nav.hub': '← 返回总览',
    'nav.wall': '症状墙壁',
    'nav.saved': '已存手帐',
    'hero.title': '植愈手帐',
    'hero.lede': '别慌，叶子只是在用慢动作说话——挑一张符合此刻焦虑的卡片开始拆解。',
    'topics.heading': '探索植物信号主题',
    'flow.backWall': '← 回到所有植物手帐',
    'answer.save': '夹进我的阳台手帐簿',
    'answer.otherChoice': '换个症状分支',
    'answer.allTopics': '回到首页卡片墙',
    'saved.title': '我收藏的植物急救处方',
    'footer.copy': '© 2026 植愈手帐 PETAL CLINIC ZINE',
    'footer.sub': '参考 MURALOFTHOUGHTS.ORG 温暖纸本卡片交互重构 · 慢慢养花，不必自责',
    'footer.hub': '返回展示总览',
    'footer.report': '查看中文逆向分析报告 ↗',
  },
  en: {
    'nav.hub': '← Index',
    'nav.wall': 'Symptom Wall',
    'nav.saved': 'Saved Notes',
    'hero.title': 'Petal Clinic Zine',
    'hero.lede': 'Leaves speak in slow motion — pick the worry closest to your windowsill to troubleshoot gently.',
    'topics.heading': 'Browse Botanical Signals',
    'flow.backWall': '← Back to Mural Wall',
    'answer.save': 'Bookmark into Field Notebook',
    'answer.otherChoice': 'Try Another Symptom',
    'answer.allTopics': 'All Topic Cards',
    'saved.title': 'Saved Care Prescriptions',
    'footer.copy': '© 2026 PETAL CLINIC ZINE',
    'footer.sub': 'Recreated from MURALOFTHOUGHTS.ORG gentle paper workbook flow',
    'footer.hub': 'Archive Hub',
    'footer.report': 'UI Dissection Report ↗',
  },
};

const SVG_DOODLES = {
  winter: `<svg viewBox="0 0 240 180" class="h-full w-full tint-purple" fill="none"><rect width="240" height="180" fill="#e5e8f8"/><path d="M120 140V65M120 98L84 72M120 85L154 62" stroke="#121212" stroke-width="4" stroke-linecap="round"/><rect x="86" y="138" width="68" height="28" rx="4" fill="#ffffff" stroke="#121212" stroke-width="4"/><circle cx="62" cy="52" r="10" fill="#ffffff" stroke="#121212" stroke-width="3"/><text x="155" y="102" font-family="sans-serif" font-weight="700" font-size="16" fill="#121212">Zzz</text></svg>`,
  shock: `<svg viewBox="0 0 240 180" class="h-full w-full tint-turquoise" fill="none"><rect width="240" height="180" fill="#ecfdfd"/><path d="M76 125L84 156H156L164 125H76Z" fill="#ffffff" stroke="#121212" stroke-width="4"/><path d="M120 125C120 92 94 74 96 52C98 40 112 42 120 64C128 42 142 40 144 52C146 74 120 92 120 125Z" fill="#a7f3d0" stroke="#121212" stroke-width="4"/><circle cx="110" cy="140" r="2.5" fill="#121212"/><circle cx="130" cy="140" r="2.5" fill="#121212"/><path d="M114 148Q120 143 126 148" stroke="#121212" stroke-width="3" stroke-linecap="round"/></svg>`,
  pacing: `<svg viewBox="0 0 240 180" class="h-full w-full tint-blue" fill="none"><rect width="240" height="180" fill="#e1f5fd"/><rect x="86" y="104" width="68" height="52" rx="8" fill="#ffffff" stroke="#121212" stroke-width="4"/><path d="M154 114C172 114 172 142 154 142" stroke="#121212" stroke-width="4"/><path d="M102 92Q108 76 102 64M124 88Q130 70 124 56" stroke="#121212" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="130" r="3" fill="#121212"/><circle cx="128" cy="130" r="3" fill="#121212"/><path d="M116 138Q121 143 126 138" stroke="#121212" stroke-width="2.5" stroke-linecap="round"/></svg>`,
};

let lang = 'zh';
let activeTopic = TOPICS[0];
let activeChoiceIdx = 0;
let savedNotes = JSON.parse(localStorage.getItem('petal_clinic_saved') || '[]');

function renderVisualHtml(topic) {
  if (topic.image) {
    return `<img src="${topic.image}" alt="${topic.title[lang]}" referrerpolicy="no-referrer" class="h-full w-full object-cover" />`;
  }
  return SVG_DOODLES[topic.svgDoodle];
}

function showView(viewId) {
  ['view-home', 'view-question', 'view-answer', 'view-saved'].forEach((id) => {
    document.getElementById(id).classList.toggle('hidden', id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTopicWall() {
  const grid = document.getElementById('topic-cards-grid');
  grid.innerHTML = TOPICS.map(
    (topic) => `
      <button type="button" data-topic="${topic.id}" class="zine-card tint-${topic.color}">
        <div class="aspect-[4/3] w-full overflow-hidden border-b-4 border-[#121212] bg-white/60">
          ${renderVisualHtml(topic)}
        </div>
        <div class="p-4">
          <span class="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#555]">${topic.subtitle[lang]}</span>
          <h3 class="mt-1 text-base font-bold leading-snug text-[#121212]">${topic.title[lang]}</h3>
        </div>
      </button>
    `
  ).join('');

  grid.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTopic = TOPICS.find((t) => t.id === btn.getAttribute('data-topic')) || TOPICS[0];
      renderQuestionStage();
      showView('view-question');
    });
  });
}

function renderQuestionStage() {
  document.getElementById('q-visual-wrap').innerHTML = renderVisualHtml(activeTopic);
  document.getElementById('q-title').textContent = activeTopic.title[lang];
  document.getElementById('q-prompt').textContent = activeTopic.prompt[lang];

  const paletteCycle = ['turquoise', 'blue', 'purple', 'pink'];
  const grid = document.getElementById('q-choices-grid');
  grid.innerHTML = activeTopic.choices
    .map(
      (c, i) => `
      <button type="button" data-choice="${i}" class="choice-pill tint-${paletteCycle[i % paletteCycle.length]}">
        ${c.label[lang]}
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('[data-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeChoiceIdx = Number(btn.getAttribute('data-choice'));
      renderAnswerStage();
      showView('view-answer');
    });
  });
}

function renderAnswerStage() {
  const choice = activeTopic.choices[activeChoiceIdx];
  document.getElementById('a-header-visual').innerHTML = renderVisualHtml(activeTopic);
  document.getElementById('a-title').textContent = choice.answerTitle[lang];
  document.getElementById('save-feedback').textContent = '';

  const tintClass = `tint-${activeTopic.color}`;
  const stepLines = choice.steps[lang]
    .map(
      (s, i) => `
      <div class="rounded-xl border-2 border-[#121212] bg-white p-4">
        <span class="text-xs font-bold text-[#666]">STEP 0${i + 1}</span>
        <p class="mt-1 text-[15px] leading-relaxed">${s}</p>
      </div>
    `
    )
    .join('');

  document.getElementById('a-body').innerHTML = `
    <p><span class="highlighter ${tintClass}">${choice.highlight[lang]}</span></p>
    <div class="space-y-3 pt-2">${stepLines}</div>
  `;
}

function renderSavedStage() {
  document.getElementById('saved-count').textContent = String(savedNotes.length);
  const list = document.getElementById('saved-list');
  if (savedNotes.length === 0) {
    list.innerHTML = `<div class="rounded-xl border-4 border-[#121212] bg-white p-8 text-center text-sm text-[#555]">${
      lang === 'zh' ? '手帐夹尚空，先去点选任意植物症状卡片即可保存处方。' : 'No bookmarked care cards yet.'
    }</div>`;
    return;
  }
  list.innerHTML = savedNotes
    .map(
      (item, idx) => `
      <div class="zine-card tint-${item.color} !cursor-default p-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase text-[#555]">${item.subtitle[lang]}</span>
            <h3 class="mt-1 text-lg font-bold">${item.answerTitle[lang]}</h3>
            <p class="mt-2 text-sm text-[#333]">${item.highlight[lang]}</p>
          </div>
          <button type="button" data-del="${idx}" class="shrink-0 rounded-full border-2 border-[#121212] bg-white px-3 py-1 text-xs font-semibold hover:bg-[#f5e5f3]">
            ${lang === 'zh' ? '移出' : 'Remove'}
          </button>
        </div>
      </div>
    `
    )
    .join('');

  list.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      savedNotes.splice(Number(b.getAttribute('data-del')), 1);
      localStorage.setItem('petal_clinic_saved', JSON.stringify(savedNotes));
      renderSavedStage();
    });
  });
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (UI_TEXT[lang][k]) el.textContent = UI_TEXT[lang][k];
  });
  renderTopicWall();
  if (!document.getElementById('view-question').classList.contains('hidden')) renderQuestionStage();
  if (!document.getElementById('view-answer').classList.contains('hidden')) renderAnswerStage();
  if (!document.getElementById('view-saved').classList.contains('hidden')) renderSavedStage();
}

function init() {
  renderTopicWall();
  document.getElementById('saved-count').textContent = String(savedNotes.length);

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  document.getElementById('nav-home-btn').addEventListener('click', () => showView('view-home'));
  document.getElementById('nav-saved-btn').addEventListener('click', () => {
    renderSavedStage();
    showView('view-saved');
  });
  document.querySelectorAll('.back-home-trigger').forEach((btn) =>
    btn.addEventListener('click', () => showView('view-home'))
  );
  document.getElementById('rechoose-btn').addEventListener('click', () => {
    renderQuestionStage();
    showView('view-question');
  });
  document.getElementById('save-note-btn').addEventListener('click', () => {
    const choice = activeTopic.choices[activeChoiceIdx];
    const key = `${activeTopic.id}-${activeChoiceIdx}`;
    if (!savedNotes.some((n) => n.key === key)) {
      savedNotes.unshift({
        key,
        color: activeTopic.color,
        subtitle: activeTopic.subtitle,
        answerTitle: choice.answerTitle,
        highlight: choice.highlight,
      });
      localStorage.setItem('petal_clinic_saved', JSON.stringify(savedNotes));
      document.getElementById('saved-count').textContent = String(savedNotes.length);
    }
    document.getElementById('save-feedback').textContent =
      lang === 'zh' ? '✓ 已写入你的阳台植物急救手帐簿' : '✓ Saved to your plant field notebook';
  });
}

init();
