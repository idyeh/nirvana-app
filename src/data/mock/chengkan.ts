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
import { huizhouTheme } from '@/config/themes';

// ---------------------------------------------------------------------------
// Project Config
// ---------------------------------------------------------------------------

export const chengkanConfig: ProjectConfig = {
  slug: 'chengkan',
  title: '呈坎罗氏宅院',
  subtitle: '一座徽州古村落的空间记忆',
  region: '安徽省黄山市呈坎村',
  theme: huizhouTheme,
  coverImage: '/placeholders/chengkan-cover.jpg',
  houseModelType: 'courtyard',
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
// House Layout — 两进两天井徽州合院
// ---------------------------------------------------------------------------

export const chengkanHouse: HouseLayout = {
  id: 'chengkan-house',
  name: '罗氏宅院',
  orientation: 'north-south',
  bounds: { width: 18, depth: 32, height: 8 },
  courtyards: [
    {
      id: 'cy-front',
      name: '前院',
      position: { x: 0, y: 0, z: 16 },
      size: { width: 10, depth: 6 },
    },
    {
      id: 'cy-rear',
      name: '后院',
      position: { x: 0, y: 0, z: -2 },
      size: { width: 10, depth: 5 },
    },
  ],
  rooms: [
    {
      id: 'rm-gate',
      name: '门厅',
      type: 'gatehouse',
      position: { x: 0, y: 0, z: 22 },
      size: { width: 10, depth: 4, height: 5 },
      labels: ['入口', '照壁'],
      hotspotIds: ['hs-gate-story'],
    },
    {
      id: 'rm-front-yard',
      name: '前院',
      type: 'courtyard-edge',
      position: { x: 0, y: 0, z: 16 },
      size: { width: 10, depth: 6, height: 0 },
      labels: ['天井', '采光'],
    },
    {
      id: 'rm-main-hall',
      name: '正厅',
      type: 'main-hall',
      position: { x: 0, y: 0, z: 10 },
      size: { width: 10, depth: 5, height: 6 },
      labels: ['中堂', '祭祀'],
      hotspotIds: ['hs-hall-artifact', 'hs-hall-ritual'],
    },
    {
      id: 'rm-east-wing',
      name: '东厢房',
      type: 'side-room',
      position: { x: 7, y: 0, z: 10 },
      size: { width: 4, depth: 5, height: 5 },
      labels: ['起居'],
      hotspotIds: ['hs-east-person'],
    },
    {
      id: 'rm-west-wing',
      name: '西厢房',
      type: 'side-room',
      position: { x: -7, y: 0, z: 10 },
      size: { width: 4, depth: 5, height: 5 },
      labels: ['客房'],
    },
    {
      id: 'rm-rear-yard',
      name: '后院',
      type: 'courtyard-edge',
      position: { x: 0, y: 0, z: -2 },
      size: { width: 10, depth: 5, height: 0 },
      labels: ['后天井'],
    },
    {
      id: 'rm-inner-hall',
      name: '内堂',
      type: 'main-hall',
      position: { x: 0, y: 0, z: -8 },
      size: { width: 10, depth: 4, height: 5.5 },
      labels: ['私密空间', '家族议事'],
      hotspotIds: ['hs-inner-event'],
    },
    {
      id: 'rm-kitchen',
      name: '灶间',
      type: 'kitchen',
      position: { x: -7, y: 0, z: -8 },
      size: { width: 4, depth: 4, height: 4 },
      labels: ['灶台', '烟囱'],
      hotspotIds: ['hs-kitchen-audio'],
    },
    {
      id: 'rm-study',
      name: '书房',
      type: 'study',
      position: { x: 7, y: 0, z: -8 },
      size: { width: 4, depth: 4, height: 5 },
      labels: ['藏书', '文房四宝'],
    },
  ],
  paths: [
    {
      id: 'path-main',
      name: '中轴线',
      points: [
        { x: 0, y: 0, z: 24 },
        { x: 0, y: 0, z: 22 },
        { x: 0, y: 0, z: 16 },
        { x: 0, y: 0, z: 10 },
        { x: 0, y: 0, z: -2 },
        { x: 0, y: 0, z: -8 },
      ],
    },
    {
      id: 'path-east',
      name: '东廊',
      points: [
        { x: 5, y: 0, z: 16 },
        { x: 7, y: 0, z: 10 },
        { x: 7, y: 0, z: -2 },
        { x: 7, y: 0, z: -8 },
      ],
    },
    {
      id: 'path-west',
      name: '西廊',
      points: [
        { x: -5, y: 0, z: 16 },
        { x: -7, y: 0, z: 10 },
        { x: -7, y: 0, z: -2 },
        { x: -7, y: 0, z: -8 },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Hotspots
// ---------------------------------------------------------------------------

export const chengkanHotspots: Hotspot[] = [
  {
    id: 'hs-gate-story',
    roomId: 'rm-gate',
    position: { x: 0, y: 2.5, z: 22 },
    title: '门楼砖雕',
    summary:
      '门楼上方保留着精美的砖雕"五福捧寿"图案，雕刻于清嘉庆年间，是徽州砖雕艺术的典型代表。每一块砖雕历经二百余年风雨，纹路依然清晰可辨。',
    type: 'story',
    mediaIds: ['media-photo-1'],
  },
  {
    id: 'hs-hall-artifact',
    roomId: 'rm-main-hall',
    position: { x: 0, y: 3, z: 10 },
    title: '中堂匾额',
    summary:
      '正厅悬挂的"敦本堂"匾额为罗氏第六代先祖罗文渊所题，表达了家族崇尚儒学、敦厚根本的治家理念。匾额以金粉楷书书写，庄重典雅。',
    type: 'artifact',
    linkedEntityIds: ['person-patriarch'],
    mediaIds: ['media-photo-2'],
  },
  {
    id: 'hs-hall-ritual',
    roomId: 'rm-main-hall',
    position: { x: 2, y: 1, z: 9 },
    title: '祭祖仪式',
    summary:
      '每年冬至与清明，罗氏族人在正厅举行隆重的祭祖仪式。供桌上摆放三牲五果，全族长幼依次叩拜，由族长宣读祭文，追思先祖功德。',
    type: 'ritual',
    linkedEntityIds: ['event-ancestor-worship'],
    mediaIds: ['media-audio-1'],
  },
  {
    id: 'hs-east-person',
    roomId: 'rm-east-wing',
    position: { x: 7, y: 1.5, z: 10 },
    title: '罗振华的卧房',
    summary:
      '东厢房曾是罗氏第八代传人罗振华的起居之所。墙上至今留有他手书的对联，案头摆放的笔墨纸砚见证了一位乡绅的日常生活。',
    type: 'person',
    linkedEntityIds: ['person-grandson'],
  },
  {
    id: 'hs-inner-event',
    roomId: 'rm-inner-hall',
    position: { x: 0, y: 2, z: -8 },
    title: '家族分房议事',
    summary:
      '清道光年间，罗氏家族在内堂举行了一次重要的分房议事。族长罗敬斋主持，将家业分为东、西两支，各有田产、屋舍，并立下分家文书。',
    type: 'event',
    linkedEntityIds: ['event-division', 'person-patriarch'],
  },
  {
    id: 'hs-kitchen-audio',
    roomId: 'rm-kitchen',
    position: { x: -7, y: 1, z: -8 },
    title: '灶间声景',
    summary:
      '清晨五时，灶间便开始忙碌。柴火噼啪作响，铁锅翻炒的声音伴随着蒸汽升腾。这段音频还原了徽州传统灶间的日常声景。',
    type: 'audio',
    mediaIds: ['media-audio-2'],
  },
];

// ---------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------

export const chengkanTimeline: TimelineEntry[] = [
  {
    id: 'tl-founding',
    title: '罗氏始迁呈坎',
    timeLabel: '明万历年间（约1600年）',
    startYear: 1600,
    endYear: 1610,
    summary:
      '罗氏先祖罗廷辉自江西婺源迁居呈坎，择地于村东南角建宅。初建时仅有三间正屋，一方小院，后逐步扩建。',
    relatedRoomIds: ['rm-main-hall'],
    relatedPeopleIds: ['person-founder'],
    tags: ['建宅', '迁徙'],
  },
  {
    id: 'tl-expansion',
    title: '宅院首次扩建',
    timeLabel: '清康熙二十年（1681年）',
    startYear: 1681,
    endYear: 1685,
    summary:
      '第三代传人罗守正经商致富，在原有基础上增建前院、门厅与东西厢房，形成两进合院格局。门楼采用当地青石与灰砖，工艺精湛。',
    relatedRoomIds: ['rm-gate', 'rm-front-yard', 'rm-east-wing', 'rm-west-wing'],
    relatedPeopleIds: ['person-merchant'],
    tags: ['扩建', '徽商'],
  },
  {
    id: 'tl-peak',
    title: '家族鼎盛时期',
    timeLabel: '清嘉庆至道光年间（1796—1850年）',
    startYear: 1796,
    endYear: 1850,
    summary:
      '罗氏家族在盐业与茶叶贸易中积累巨额财富，族中子弟多有功名。宅院增建内堂、书房、灶间，并添置精美木雕与砖雕装饰。',
    relatedRoomIds: ['rm-inner-hall', 'rm-study', 'rm-kitchen'],
    relatedPeopleIds: ['person-patriarch', 'person-wife'],
    tags: ['鼎盛', '科举', '商贸'],
  },
  {
    id: 'tl-division',
    title: '家族分房',
    timeLabel: '清道光二十六年（1846年）',
    startYear: 1846,
    endYear: 1846,
    summary:
      '族长罗敬斋主持分房议事，将家业分为东、西两支。东支得正厅与东厢房，西支得内堂与西厢房，前后院为公共区域。',
    relatedRoomIds: ['rm-inner-hall', 'rm-east-wing', 'rm-west-wing'],
    relatedPeopleIds: ['person-patriarch'],
    tags: ['分家', '家族'],
  },
  {
    id: 'tl-taiping',
    title: '太平天国战乱',
    timeLabel: '咸丰至同治年间（1853—1864年）',
    startYear: 1853,
    endYear: 1864,
    summary:
      '太平军经过徽州，呈坎村遭受战火。罗氏宅院西厢房屋顶被毁，后院围墙倒塌。战后由罗振华主持修缮，基本恢复原貌。',
    relatedRoomIds: ['rm-west-wing', 'rm-rear-yard'],
    relatedPeopleIds: ['person-grandson'],
    tags: ['战乱', '修缮'],
  },
  {
    id: 'tl-republic',
    title: '民国时期的变迁',
    timeLabel: '民国年间（1912—1949年）',
    startYear: 1912,
    endYear: 1949,
    summary:
      '新式教育兴起，罗氏后人离开呈坎赴外求学。宅院逐渐冷清，书房一度改为私塾。抗战期间，宅院曾短暂收留避难村民。',
    relatedRoomIds: ['rm-study'],
    relatedPeopleIds: ['person-modern-son'],
    tags: ['教育', '民国'],
  },
  {
    id: 'tl-collective',
    title: '集体化时期',
    timeLabel: '1950年代—1970年代',
    startYear: 1950,
    endYear: 1978,
    summary:
      '土地改革后，宅院被分配给多户村民居住。正厅曾用作生产队仓库，灶间成为集体食堂。部分木雕构件在运动中遭到破坏。',
    relatedRoomIds: ['rm-main-hall', 'rm-kitchen'],
    tags: ['集体化', '变迁'],
  },
  {
    id: 'tl-restoration',
    title: '文物保护与修缮',
    timeLabel: '2003年至今',
    startYear: 2003,
    endYear: 2024,
    summary:
      '呈坎村被列为全国重点文物保护单位。罗氏宅院经过系统修缮，恢复了清中期的建筑面貌。如今作为徽州民居博物馆对外开放。',
    relatedRoomIds: ['rm-gate', 'rm-main-hall', 'rm-inner-hall'],
    tags: ['保护', '修缮', '博物馆'],
  },
];

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

export const chengkanPeople: PersonCard[] = [
  {
    id: 'person-founder',
    name: '罗廷辉',
    role: '始迁祖',
    generation: '第一代',
    portrait: '/placeholders/portrait-luotinghui.jpg',
    shortBio:
      '罗氏迁居呈坎的始祖。明万历年间自婺源迁来，以耕读传家为训，奠定了罗氏在呈坎扎根的基础。',
    relatedRoomIds: ['rm-main-hall'],
  },
  {
    id: 'person-merchant',
    name: '罗守正',
    role: '徽商 / 第三代家主',
    generation: '第三代',
    portrait: '/placeholders/portrait-luoshouzheng.jpg',
    shortBio:
      '少年随父学商，后独立经营盐业与木材生意，积累殷实家财。康熙年间主持宅院大规模扩建，奠定了今日所见的两进合院格局。',
    relatedRoomIds: ['rm-gate', 'rm-east-wing'],
    relatedEventIds: ['event-expansion'],
  },
  {
    id: 'person-patriarch',
    name: '罗敬斋',
    role: '族长 / 第六代家主',
    generation: '第六代',
    portrait: '/placeholders/portrait-luojingzhai.jpg',
    shortBio:
      '嘉庆年间举人，一生致力于家族事务与乡里公益。主持修建祠堂、兴办义学，并题写"敦本堂"匾额。晚年主持分房议事。',
    relatedRoomIds: ['rm-main-hall', 'rm-inner-hall'],
    relatedEventIds: ['event-ancestor-worship', 'event-division'],
  },
  {
    id: 'person-wife',
    name: '程氏',
    role: '罗敬斋之妻',
    generation: '第六代',
    portrait: '/placeholders/portrait-chengshi.jpg',
    shortBio:
      '出身歙县程氏望族，知书达理。嫁入罗家后主持中馈，操持家务数十年。善于纺织刺绣，其绣品曾在府城展览中获赞。',
    relatedRoomIds: ['rm-kitchen', 'rm-east-wing'],
  },
  {
    id: 'person-grandson',
    name: '罗振华',
    role: '第八代传人',
    generation: '第八代',
    portrait: '/placeholders/portrait-luozhenhua.jpg',
    shortBio:
      '同治年间生人，曾赴杭州求学，通晓新学与旧学。太平天国战后主持宅院修缮工作，留下详细的修缮日记。晚年致力于整理家谱。',
    relatedRoomIds: ['rm-east-wing', 'rm-study'],
    relatedEventIds: ['event-repair'],
  },
  {
    id: 'person-modern-son',
    name: '罗承志',
    role: '第十代后人',
    generation: '第十代',
    portrait: '/placeholders/portrait-luochengzhi.jpg',
    shortBio:
      '民国时期赴上海求学，就读于圣约翰大学。后投身教育事业，曾在家乡创办新式小学。晚年回忆录中详细记述了宅院旧事。',
    relatedRoomIds: ['rm-study'],
  },
];

// ---------------------------------------------------------------------------
// Narrative Sections (Scroll)
// ---------------------------------------------------------------------------

export const chengkanNarrative: NarrativeSection[] = [
  {
    id: 'narr-intro',
    chapterTitle: '白墙黛瓦间的记忆',
    kicker: '引子',
    body: '推开厚重的木门，穿过幽深的门廊，光线从天井倾泻而下，将白墙映出温润的光泽。呈坎罗氏宅院静静矗立在皖南山水之间，四百年来见证了一个家族的兴衰荣辱。这不仅是一组建筑——它是凝固的家族记忆，是空间化的宗族伦理，是徽州文化最生动的载体。',
    focalRoomIds: ['rm-gate', 'rm-front-yard'],
    style: 'full-bleed',
    media: [
      {
        id: 'narr-media-1',
        type: 'image',
        url: '/placeholders/narr-gate-overview.jpg',
        caption: '从村道望去的罗氏宅院门楼',
      },
    ],
  },
  {
    id: 'narr-hall',
    chapterTitle: '正厅：一个家族的精神中心',
    kicker: '空间叙事',
    body: '正厅是整座宅院的核心。高悬的"敦本堂"匾额下，供桌上常年摆放着祖先牌位。每逢岁时节庆，正厅便从日常的起居空间转化为神圣的仪式场所。梁枋上的木雕描绘着"渔樵耕读"的理想生活，寄托着家族对后代的期望。天井投射下来的光柱恰好照亮堂前，仿佛天地之间的一道联结。',
    focalRoomIds: ['rm-main-hall'],
    focalPersonIds: ['person-patriarch'],
    style: 'image-left',
    media: [
      {
        id: 'narr-media-2',
        type: 'image',
        url: '/placeholders/narr-main-hall.jpg',
        caption: '正厅内景，天井光线照亮匾额',
      },
    ],
  },
  {
    id: 'narr-daily',
    chapterTitle: '灶间与天井：日常生活的节奏',
    kicker: '生活场景',
    body: '如果说正厅属于仪式与礼法，灶间和天井则属于日常与烟火。清晨，灶间的柴火最先点燃，蒸笼里是当天的米粿与咸菜。天井边，女眷们浣洗衣物、晾晒腌菜。孩子们在院中追逐嬉戏，老人坐在廊下闭目养神。这些琐碎而温暖的场景，构成了宅院最本真的生命力。',
    focalRoomIds: ['rm-kitchen', 'rm-rear-yard'],
    focalPersonIds: ['person-wife'],
    style: 'image-right',
    media: [
      {
        id: 'narr-media-3',
        type: 'image',
        url: '/placeholders/narr-kitchen.jpg',
        caption: '灶间一角，保留着传统的柴火灶台',
      },
    ],
  },
  {
    id: 'narr-change',
    chapterTitle: '四百年的回响',
    kicker: '尾声',
    body: '从明代的草创到清代的鼎盛，从战乱中的损毁到当代的修复，罗氏宅院经历了中国乡村社会的所有重大转折。如今，当游客穿行于修缮一新的廊道间，脚下的青石板依然是两百年前的旧物。时间在这里并非线性流逝，而是层层叠叠地沉积在每一块砖石、每一根梁柱之中。这座宅院提醒我们：建筑不只是遮风挡雨的容器，更是承载记忆与意义的文化空间。',
    focalRoomIds: ['rm-gate', 'rm-main-hall', 'rm-inner-hall'],
    style: 'text-led',
  },
];

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const chengkanEvents: EventEntry[] = [
  {
    id: 'event-ancestor-worship',
    title: '冬至祭祖大典',
    category: 'ancestor-worship',
    summary:
      '每年冬至，罗氏族人齐聚正厅，举行隆重的祭祖仪式。供桌上摆放猪头、鸡、鱼"三牲"及时令水果，族长诵读祭文，全族叩拜。仪式结束后共聚家宴。',
    relatedRoomIds: ['rm-main-hall'],
    relatedPeopleIds: ['person-patriarch'],
    timeLabel: '每年冬至',
  },
  {
    id: 'event-wedding',
    title: '罗振华迎亲',
    category: 'wedding',
    summary:
      '同治十年（1871年），罗振华迎娶绩溪胡氏女。花轿从绩溪出发，经过两日路程抵达呈坎。迎亲队伍从门厅进入，新娘在正厅拜堂，宴席设在前院。',
    relatedRoomIds: ['rm-gate', 'rm-main-hall', 'rm-front-yard'],
    relatedPeopleIds: ['person-grandson'],
    timeLabel: '同治十年（1871年）',
  },
  {
    id: 'event-division',
    title: '道光年间分房议事',
    category: 'other',
    summary:
      '道光二十六年，族长罗敬斋召集族中长辈在内堂商议分家事宜。经过三日讨论，最终将家业分为东、西两支，并立下字据，由族中公证。',
    relatedRoomIds: ['rm-inner-hall'],
    relatedPeopleIds: ['person-patriarch'],
    timeLabel: '道光二十六年（1846年）',
  },
  {
    id: 'event-repair',
    title: '战后修缮',
    category: 'construction',
    summary:
      '太平天国战后，罗振华主持了宅院的全面修缮。更换了西厢房的屋顶椽木，重砌后院围墙，并对正厅木雕进行了修补。整个工程历时两年。',
    relatedRoomIds: ['rm-west-wing', 'rm-rear-yard', 'rm-main-hall'],
    relatedPeopleIds: ['person-grandson'],
    timeLabel: '同治四年至六年（1865—1867年）',
  },
  {
    id: 'event-expansion',
    title: '康熙年间宅院扩建',
    category: 'construction',
    summary:
      '罗守正经商致富后，聘请歙县名匠主持宅院扩建。新建门厅一座、前院天井一方、东西厢房各一间。门楼砖雕与正厅木雕均出自同一工匠之手。',
    relatedRoomIds: ['rm-gate', 'rm-front-yard', 'rm-east-wing', 'rm-west-wing'],
    relatedPeopleIds: ['person-merchant'],
    timeLabel: '康熙二十年（1681年）',
  },
];

// ---------------------------------------------------------------------------
// Media Assets
// ---------------------------------------------------------------------------

export const chengkanMedia: MediaAsset[] = [
  {
    id: 'media-photo-1',
    type: 'image',
    url: '/placeholders/photo-1.jpg',
    thumbnailUrl: '/placeholders/photo-1-thumb.jpg',
    caption: '门楼砖雕"五福捧寿"细部',
  },
  {
    id: 'media-photo-2',
    type: 'image',
    url: '/placeholders/photo-2.jpg',
    thumbnailUrl: '/placeholders/photo-2-thumb.jpg',
    caption: '"敦本堂"匾额全景',
  },
  {
    id: 'media-photo-3',
    type: 'image',
    url: '/placeholders/photo-3.jpg',
    thumbnailUrl: '/placeholders/photo-3-thumb.jpg',
    caption: '前院天井俯瞰',
  },
  {
    id: 'media-photo-4',
    type: 'image',
    url: '/placeholders/photo-4.jpg',
    thumbnailUrl: '/placeholders/photo-4-thumb.jpg',
    caption: '正厅梁枋木雕"渔樵耕读"',
  },
  {
    id: 'media-audio-1',
    type: 'audio',
    url: '/placeholders/audio-ritual.mp3',
    caption: '祭祖仪式诵读祭文录音',
    transcript: '维岁次丙寅，冬至之期，罗氏阖族谨以三牲庶馐……',
  },
  {
    id: 'media-audio-2',
    type: 'audio',
    url: '/placeholders/audio-kitchen.mp3',
    caption: '灶间晨间声景采集',
    transcript: '柴火噼啪声、铁锅翻炒声、蒸汽声、远处鸡鸣',
  },
];
