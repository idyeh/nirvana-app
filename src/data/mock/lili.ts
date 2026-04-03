import type {
  ProjectConfig,
  HouseLayout,
  Hotspot,
  TimelineEntry,
  PersonCard,
  NarrativeSection,
  EventEntry,
  MediaAsset,
} from '@/types';
import { jiangnanTheme } from '@/config/themes';

// ---------------------------------------------------------------------------
// Project Config
// ---------------------------------------------------------------------------

export const liliConfig: ProjectConfig = {
  slug: 'lili',
  title: '黎里陈氏故居',
  subtitle: '一条江南水巷的生活叙事',
  region: '江苏省苏州市黎里古镇',
  theme: jiangnanTheme,
  coverImage: '/placeholders/lili-cover.jpg',
  houseModelType: 'waterfront',
  enabledPages: {
    house: true,
    scroll: true,
    timeline: true,
    people: true,
    events: true,
    media: true,
    about: true,
  },
};

// ---------------------------------------------------------------------------
// House Layout — 沿河线性民居
// ---------------------------------------------------------------------------

export const liliHouse: HouseLayout = {
  id: 'lili-house',
  name: '陈氏故居',
  orientation: 'north-south',
  bounds: { width: 8, depth: 28, height: 7 },
  courtyards: [
    {
      id: 'cy-well',
      name: '天井',
      position: { x: 0, y: 0, z: 6 },
      size: { width: 4, depth: 3 },
    },
  ],
  rooms: [
    {
      id: 'rm-river-loft',
      name: '临河阁',
      type: 'gatehouse',
      position: { x: 0, y: 0, z: 16 },
      size: { width: 6, depth: 4, height: 6 },
      labels: ['临河', '吊脚楼', '入口'],
      hotspotIds: ['hs-loft-story'],
    },
    {
      id: 'rm-front-hall',
      name: '前堂',
      type: 'main-hall',
      position: { x: 0, y: 0, z: 11 },
      size: { width: 6, depth: 4, height: 5.5 },
      labels: ['会客', '待客'],
      hotspotIds: ['hs-front-artifact'],
    },
    {
      id: 'rm-courtyard',
      name: '天井',
      type: 'courtyard-edge',
      position: { x: 0, y: 0, z: 6.5 },
      size: { width: 4, depth: 3, height: 0 },
      labels: ['采光', '通风'],
    },
    {
      id: 'rm-rear-hall',
      name: '后堂',
      type: 'main-hall',
      position: { x: 0, y: 0, z: 2 },
      size: { width: 6, depth: 4, height: 5.5 },
      labels: ['起居', '家务'],
      hotspotIds: ['hs-rear-event'],
    },
    {
      id: 'rm-kitchen',
      name: '厨房',
      type: 'kitchen',
      position: { x: 4, y: 0, z: 2 },
      size: { width: 3, depth: 3, height: 4 },
      labels: ['灶台', '水缸'],
    },
    {
      id: 'rm-bedroom',
      name: '卧房',
      type: 'bedroom',
      position: { x: 0, y: 5.5, z: 2 },
      size: { width: 6, depth: 4, height: 3.5 },
      labels: ['二楼', '闺房'],
      hotspotIds: ['hs-bedroom-person'],
    },
    {
      id: 'rm-storage',
      name: '储藏室',
      type: 'storage',
      position: { x: 4, y: 0, z: -2 },
      size: { width: 3, depth: 3, height: 3.5 },
      labels: ['粮仓', '杂物'],
    },
  ],
  paths: [
    {
      id: 'path-main-axis',
      name: '纵轴通道',
      points: [
        { x: 0, y: 0, z: 18 },
        { x: 0, y: 0, z: 16 },
        { x: 0, y: 0, z: 11 },
        { x: 0, y: 0, z: 6 },
        { x: 0, y: 0, z: 2 },
        { x: 0, y: 0, z: -3 },
        { x: 0, y: 0, z: -7 },
      ],
    },
    {
      id: 'path-stairs',
      name: '楼梯',
      points: [
        { x: 2, y: 0, z: 3 },
        { x: 2, y: 1.5, z: 2.5 },
        { x: 2, y: 3, z: 2 },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Hotspots
// ---------------------------------------------------------------------------

export const liliHotspots: Hotspot[] = [
  {
    id: 'hs-loft-story',
    roomId: 'rm-river-loft',
    position: { x: 0, y: 3, z: 17 },
    title: '临河窗景',
    summary:
      '临河阁的花窗正对市河，推窗可见乌篷船往来穿梭。窗棂采用苏式冰裂纹图案，既通风透光，又别具装饰性。黄昏时分，河面波光映入室内，为空间增添一层流动的光影。',
    type: 'story',
    mediaIds: ['lili-media-photo-1'],
  },
  {
    id: 'hs-front-artifact',
    roomId: 'rm-front-hall',
    position: { x: 0, y: 2.5, z: 11 },
    title: '苏式半桌与花瓶',
    summary:
      '前堂正中靠墙处摆放一张苏作红木半桌，桌上置青花瓷瓶一对、座镜一面，是典型的江南厅堂陈设。半桌为清中期苏州工匠所制，线条简洁流畅。',
    type: 'artifact',
    mediaIds: ['lili-media-photo-2'],
  },
  {
    id: 'hs-rear-event',
    roomId: 'rm-rear-hall',
    position: { x: 1, y: 1.5, z: 2 },
    title: '端午包粽',
    summary:
      '每逢端午，陈家女眷在后堂围坐包粽。粽叶取自镇外苇塘，糯米提前浸泡一夜。老祖母手法最为娴熟，一片粽叶三下翻折便成形。包好的粽子在灶间大锅中煮上半日，满屋飘香。',
    type: 'ritual',
    linkedEntityIds: ['event-dragon-boat'],
  },
  {
    id: 'hs-bedroom-person',
    roomId: 'rm-bedroom',
    position: { x: 0, y: 4, z: 2 },
    title: '陈淑芳的闺房',
    summary:
      '二楼卧房曾是陈家小女陈淑芳的闺房。窗前摆着一架旧式缝纫机和一面铜镜。她在此度过少女时代，后来成为镇上第一位女教师。',
    type: 'person',
    linkedEntityIds: ['person-lili-daughter'],
  },
];

// ---------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------

export const liliTimeline: TimelineEntry[] = [
  {
    id: 'lili-tl-build',
    title: '陈氏故居初建',
    timeLabel: '清乾隆三十年（1765年）',
    startYear: 1765,
    endYear: 1770,
    summary:
      '陈氏先祖陈世安在黎里市河南岸购地建宅。初建时为前后两进，依河而筑，临河一面设吊脚楼式阁楼，兼作码头与商铺。',
    relatedRoomIds: ['rm-river-loft', 'rm-front-hall'],
    relatedPeopleIds: ['person-lili-founder'],
    tags: ['建宅', '临河'],
  },
  {
    id: 'lili-tl-trade',
    title: '丝绸贸易兴盛',
    timeLabel: '清嘉庆至道光年间（1800—1840年）',
    startYear: 1800,
    endYear: 1840,
    summary:
      '陈家依托黎里水运之便，经营丝绸生意。货物从临河阁码头装船，沿市河运至苏州、杭州。家业渐丰，增建后堂与二楼卧房。',
    relatedRoomIds: ['rm-river-loft', 'rm-rear-hall', 'rm-bedroom'],
    relatedPeopleIds: ['person-lili-merchant'],
    tags: ['商贸', '丝绸'],
  },
  {
    id: 'lili-tl-taiping',
    title: '太平军过境',
    timeLabel: '咸丰十年（1860年）',
    startYear: 1860,
    endYear: 1861,
    summary:
      '太平军经过黎里，镇中商铺多遭劫掠。陈家将贵重物品沉入河中暂避，宅院幸而未被焚毁，仅储藏室部分坍塌。',
    relatedRoomIds: ['rm-storage'],
    tags: ['战乱'],
  },
  {
    id: 'lili-tl-republic',
    title: '民国时期的新生活',
    timeLabel: '民国年间（1912—1949年）',
    startYear: 1912,
    endYear: 1949,
    summary:
      '陈家后人接受新式教育，在前堂增设书架与西式座钟。陈淑芳在二楼闺房自学英文，后成为黎里镇小学的第一位女教师。',
    relatedRoomIds: ['rm-front-hall', 'rm-bedroom'],
    relatedPeopleIds: ['person-lili-daughter'],
    tags: ['教育', '新式生活'],
  },
  {
    id: 'lili-tl-collective',
    title: '公社化时期',
    timeLabel: '1958—1978年',
    startYear: 1958,
    endYear: 1978,
    summary:
      '故居被分配给三户人家共同居住。前堂改为公社办公室，厨房成为集体灶台。天井中搭建了临时棚屋。',
    relatedRoomIds: ['rm-front-hall', 'rm-kitchen', 'rm-courtyard'],
    tags: ['集体化'],
  },
  {
    id: 'lili-tl-restore',
    title: '古镇保护与修缮',
    timeLabel: '2010年至今',
    startYear: 2010,
    endYear: 2024,
    summary:
      '黎里古镇启动整体保护工程。陈氏故居经过腾退与修缮，恢复了清代中期的建筑格局。临河阁重新开放，成为展示江南水乡生活的文化空间。',
    relatedRoomIds: ['rm-river-loft', 'rm-front-hall'],
    tags: ['保护', '修缮'],
  },
];

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

export const liliPeople: PersonCard[] = [
  {
    id: 'person-lili-founder',
    name: '陈世安',
    role: '宅院创建者',
    generation: '第一代',
    portrait: '/placeholders/portrait-chenshian.jpg',
    shortBio:
      '清乾隆年间黎里镇商人，以经营米粮起家。看中市河南岸地段的水运便利，购地建宅，奠定了陈氏在黎里的根基。',
    relatedRoomIds: ['rm-river-loft'],
  },
  {
    id: 'person-lili-merchant',
    name: '陈伯谦',
    role: '丝绸商人 / 第三代',
    generation: '第三代',
    portrait: '/placeholders/portrait-chenboqian.jpg',
    shortBio:
      '将家族生意从米粮转向丝绸，在苏州与杭州设有商号。嘉庆年间主持故居扩建，增设后堂与二楼卧房。为人慷慨，常资助镇中贫困学子。',
    relatedRoomIds: ['rm-rear-hall', 'rm-bedroom'],
  },
  {
    id: 'person-lili-grandmother',
    name: '沈氏',
    role: '陈伯谦之妻',
    generation: '第三代',
    portrait: '/placeholders/portrait-shenshi.jpg',
    shortBio:
      '出身吴江沈氏，嫁入陈家后主持家务。擅长苏绣与江南菜式，端午粽子与桂花糕是她的拿手绝活。镇中妇女多向她请教厨艺。',
    relatedRoomIds: ['rm-kitchen', 'rm-rear-hall'],
    relatedEventIds: ['event-dragon-boat'],
  },
  {
    id: 'person-lili-daughter',
    name: '陈淑芳',
    role: '女教师 / 第五代',
    generation: '第五代',
    portrait: '/placeholders/portrait-chenshufang.jpg',
    shortBio:
      '民国时期黎里镇第一位女教师。自幼聪慧，在闺房中自学完成中学课程。后在镇小学教授语文与算术，深受学生爱戴。',
    relatedRoomIds: ['rm-bedroom'],
  },
  {
    id: 'person-lili-modern',
    name: '陈建国',
    role: '故居修缮推动者 / 第七代',
    generation: '第七代',
    portrait: '/placeholders/portrait-chenjianguo.jpg',
    shortBio:
      '退休工程师，回到黎里后致力于推动陈氏故居的保护与修缮。收集整理了大量家族老照片与文书，为故居展陈提供了珍贵史料。',
    relatedRoomIds: ['rm-front-hall'],
  },
];

// ---------------------------------------------------------------------------
// Narrative Sections (Scroll)
// ---------------------------------------------------------------------------

export const liliNarrative: NarrativeSection[] = [
  {
    id: 'lili-narr-intro',
    chapterTitle: '水巷深处的人家',
    kicker: '引子',
    body: '黎里的街巷窄而深，脚下是光滑的石板，头顶是交错的檐角。沿市河南岸行至第三座石桥，便能看见陈氏故居的临河阁。木质吊脚楼探出水面，倒影在波光中微微晃动。从河面到屋脊，从码头到灶台，这座宅院浓缩了江南水乡两百余年的日常生活。',
    focalRoomIds: ['rm-river-loft'],
    style: 'full-bleed',
    media: [
      {
        id: 'lili-narr-media-1',
        type: 'image',
        url: '/placeholders/lili-narr-river.jpg',
        caption: '从市河望去的陈氏故居临河阁',
      },
    ],
  },
  {
    id: 'lili-narr-trade',
    chapterTitle: '临河而商：水上的生计',
    kicker: '商贸生活',
    body: '临河阁既是住所，也是商铺。底层临水一面设有活动木板，白天卸下便成为柜台。丝绸匹料从后堂搬出，在此称量、包装，再经码头装船。傍晚收市后，木板合上，阁楼恢复宁静。楼上一盏油灯亮起，陈伯谦翻开账本，记录着一天的进出。水乡的商业就是这样，依水而生，随水而动。',
    focalRoomIds: ['rm-river-loft', 'rm-front-hall'],
    focalPersonIds: ['person-lili-merchant'],
    style: 'image-right',
    media: [
      {
        id: 'lili-narr-media-2',
        type: 'image',
        url: '/placeholders/lili-narr-trade.jpg',
        caption: '临河阁底层的商铺格局复原',
      },
    ],
  },
  {
    id: 'lili-narr-women',
    chapterTitle: '闺阁与厨房：女性的空间',
    kicker: '性别与空间',
    body: '在陈氏故居中，女性的活动空间集中在二楼卧房、后堂与厨房。沈氏一生的大部分时光在灶台与天井之间度过，而她的曾孙女陈淑芳却从二楼阁楼的窗口望向了更远的世界。同一座宅院，承载了不同时代女性截然不同的生命轨迹。空间没有变，变的是生活在其中的人与她们的可能性。',
    focalRoomIds: ['rm-bedroom', 'rm-kitchen'],
    focalPersonIds: ['person-lili-grandmother', 'person-lili-daughter'],
    style: 'image-left',
    media: [
      {
        id: 'lili-narr-media-3',
        type: 'image',
        url: '/placeholders/lili-narr-bedroom.jpg',
        caption: '二楼卧房内景，窗外可见河对岸屋檐',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const liliEvents: EventEntry[] = [
  {
    id: 'event-dragon-boat',
    title: '端午裹粽与龙舟',
    category: 'festival',
    summary:
      '每年端午，陈家女眷在后堂包粽子，男丁则参加市河上的龙舟竞渡。河两岸挤满观众，鼓声震天。傍晚，一家人在天井中共食粽子，饮雄黄酒。',
    relatedRoomIds: ['rm-rear-hall', 'rm-courtyard'],
    relatedPeopleIds: ['person-lili-grandmother'],
    timeLabel: '每年端午',
  },
  {
    id: 'event-silk-shipment',
    title: '丝绸发运',
    category: 'daily-labor',
    summary:
      '每逢春秋两季，陈家从乡间收购生丝，在前堂整理分级后，从临河阁码头装船发往苏州织造坊。一次发运通常需要三五条船，场面颇为热闹。',
    relatedRoomIds: ['rm-river-loft', 'rm-front-hall'],
    relatedPeopleIds: ['person-lili-merchant'],
    timeLabel: '清嘉庆年间，春秋两季',
  },
  {
    id: 'event-lili-wedding',
    title: '陈淑芳出嫁',
    category: 'wedding',
    summary:
      '民国二十三年（1934年），陈淑芳在前堂举行婚礼。不同于旧式婚礼，她穿的是白色婚纱，新郎身着西装。这是黎里镇第一场新式婚礼，轰动全镇。',
    relatedRoomIds: ['rm-front-hall'],
    relatedPeopleIds: ['person-lili-daughter'],
    timeLabel: '民国二十三年（1934年）',
  },
];

// ---------------------------------------------------------------------------
// Media Assets
// ---------------------------------------------------------------------------

export const liliMedia: MediaAsset[] = [
  {
    id: 'lili-media-photo-1',
    type: 'image',
    url: '/placeholders/lili-photo-1.jpg',
    thumbnailUrl: '/placeholders/lili-photo-1-thumb.jpg',
    caption: '临河阁花窗与市河景色',
  },
  {
    id: 'lili-media-photo-2',
    type: 'image',
    url: '/placeholders/lili-photo-2.jpg',
    thumbnailUrl: '/placeholders/lili-photo-2-thumb.jpg',
    caption: '前堂苏作红木半桌与青花瓷瓶',
  },
  {
    id: 'lili-media-photo-3',
    type: 'image',
    url: '/placeholders/lili-photo-3.jpg',
    thumbnailUrl: '/placeholders/lili-photo-3-thumb.jpg',
    caption: '天井一角，青苔覆盖的石板地面',
  },
];
