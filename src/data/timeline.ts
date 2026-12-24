export interface TimelineEntry {
  id: string
  season: string
  seasonEn: string
  year: string
  episodes: string
  title: string
  arcs: string[]
  image: string
  imageAlt: string
  synopsis: string
  spoiler: string
  characters: string[]
  accent: string
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 's1',
    season: '第一季',
    seasonEn: 'Season 01',
    year: '2016 · 04 — 09',
    episodes: '第 1 — 25 话',
    title: '从零开始，坠落异世界',
    arcs: ['第一章 王都的一日', '第二章 宅邸的一周', '第三章 再访王都'],
    image: 'timeline/s1.webp',
    imageAlt: '第一季 · 蕾姆站在光芒之中',
    synopsis:
      '从便利店回家的少年菜月昴，在一瞬间被召唤到陌生的异世界。他遇见了银发半精灵少女艾米莉亚，也遇见了一连串无法解释的死亡与恶意。没有力量的少年，只能用自己的方式，守护想守护的人。',
    spoiler:
      '昴发现自己拥有「死亡回归」。在一次次轮回中，他化解了罗兹瓦尔宅邸的诅咒，击败魔女教「怠惰」大罪司教培提其乌斯，并在白鲸讨伐战中与同伴夺回被夺走的一切。',
    characters: ['菜月昴', '艾米莉亚', '蕾姆', '拉姆', '贝阿特丽丝', '罗兹瓦尔', '莱因哈鲁特'],
    accent: '#7dc9ff',
  },
  {
    id: 's2',
    season: '第二季',
    seasonEn: 'Season 02',
    year: '2020 · 07 — 2021 · 03',
    episodes: '第 26 — 50 话',
    title: '圣域、魔女的茶会，与雪后的春天',
    arcs: ['第四章 圣域与强欲的魔女'],
    image: 'timeline/s2.webp',
    imageAlt: '第二季 · 强欲魔女艾姬多娜',
    synopsis:
      '为了帮助艾米莉亚面对王选、唤醒沉睡的同伴，昴与伙伴们来到被大结界封闭的「圣域」。在那里，一场不该存在的茶会正等着他——而自称「强欲」的魔女，向他递出了温柔的邀请。',
    spoiler:
      '昴在艾姬多娜的试炼中直面父母与过去，与贝阿特丽丝缔结契约；蕾姆被「暴食」夺走记忆与名字而陷入沉睡；罗兹瓦尔四百年的执念被拉姆斩断，圣域在风雪之后迎来真正的解放。',
    characters: ['菜月昴', '艾米莉亚', '贝阿特丽丝', '拉姆', '罗兹瓦尔', '艾姬多娜', '奥托', '加菲尔'],
    accent: '#b49cff',
  },
  {
    id: 's3',
    season: '第三季',
    seasonEn: 'Season 03',
    year: '2024 · 10 — 2025',
    episodes: '第 51 — 66 话',
    title: '水之都市，群星尚未看见的未来',
    arcs: ['第五章 星之未见未来'],
    image: 'timeline/s3.webp',
    imageAlt: '第三季 · 艾米莉亚凝聚冰晶',
    synopsis:
      '王选候补者们收到邀请，齐聚水门都市普利斯特拉。宏伟的都市之下暗流涌动，魔女教的阴影与某个古老的阴谋，正将所有人卷入一场前所未有的都市攻防战。',
    spoiler:
      '「强欲」雷格鲁斯与「暴食」兄弟现身普利斯特拉。昴、尤里乌斯与里卡多迎战暴食；威尔海姆与亡妻特蕾西亚诀别；艾米莉亚则面对被称为「色欲」的恶意，以及自己未曾知晓的过去。',
    characters: ['菜月昴', '艾米莉亚', '尤里乌斯', '安娜斯塔西娅', '威尔海姆', '雷格鲁斯'],
    accent: '#5ec8d8',
  },
  {
    id: 's4',
    season: '第四季',
    seasonEn: 'Season 04',
    year: '2026 —',
    episodes: '第 67 — 85 话',
    title: '砂之尽头，贤者之塔的试炼',
    arcs: ['第六章 普莱阿德斯监视塔'],
    image: 'timeline/s4.webp',
    imageAlt: '第四季 · 艾米莉亚与星辉',
    synopsis:
      '为了找回被「暴食」夺走的名字与记忆，昴与同伴们穿越险峻的奥古利亚沙丘，前往矗立在尽头的贤者之塔——普莱阿德斯监视塔。等待他们的，是六层试炼、两位大罪司教，以及一位沉睡的神龙。',
    spoiler:
      '塔中，艾米莉亚面对记忆与身世之谜，与嫉妒魔女莎缇拉的名字狭路相逢；暴食的路伊占据雷德之躯，神龙沃尔卡尼卡苏醒。在五重危机的夹击下，昴以「死亡回归」为赌注，与每一位同伴并肩走到最后。',
    characters: ['菜月昴', '艾米莉亚', '贝阿特丽丝', '拉姆', '尤里乌斯', '蕾姆', '夏乌拉'],
    accent: '#d4af6a',
  },
]
