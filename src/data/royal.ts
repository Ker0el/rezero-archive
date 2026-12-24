export interface CampMember {
  name: string
  role: string
  art?: string
  sealed?: boolean
}

export interface Camp {
  id: string
  numeral: string
  name: string
  en: string
  candidate: string
  candidateEn: string
  title: string
  proposal: string
  summary: string
  accent: string
  art: string
  emblem: 'snow' | 'wing' | 'lion' | 'scales' | 'sun'
  members: CampMember[]
}

export const ROYAL_INTRO = {
  kicker: 'Royal Selection',
  title: ['王座空悬，', '五位少女，', '五种未来。'],
  body: '先代国王驾崩，龙历石选出五位少女作为王位继承人。她们的身份、信念与手段截然不同，却同样被命运推上了同一座舞台。谁将得到神龙的认可，成为露格尼卡下一任君主？',
  note: '横向滚动 · 查阅五份王选档案',
}

export const CAMPS: Camp[] = [
  {
    id: 'emilia',
    numeral: 'I',
    name: '艾米莉亚阵营',
    en: 'Emilia Camp',
    candidate: '艾米莉亚',
    candidateEn: 'Emilia',
    title: '「冰之巫女」· 半精灵',
    proposal: '让半精灵、亚人与人类，都能并肩笑出来的国家。',
    summary: '由边境伯罗兹瓦尔提供领地与财力支持，阵营成员几乎都来自罗兹瓦尔宅邸。候选者艾米莉亚本人，是王国中倍受歧视的半精灵。',
    accent: '#b49cff',
    art: 'royal/emilia.webp',
    emblem: 'snow',
    members: [
      { name: '菜月昴', role: '自称骑士' },
      { name: '帕克', role: '火之大精灵' },
      { name: '蕾姆', role: '宅邸女仆' },
      { name: '拉姆', role: '宅邸女仆长' },
      { name: '贝阿特丽丝', role: '禁书库管理员' },
      { name: '罗兹瓦尔·L·梅札斯', role: '后援 · 边境伯' },
    ],
  },
  {
    id: 'felt',
    numeral: 'II',
    name: '菲鲁特阵营',
    en: 'Felt Camp',
    candidate: '菲鲁特',
    candidateEn: 'Felt',
    title: '「疾风的盗贼」· 王都贫民窟出身',
    proposal: '先让饿肚子的人吃饱饭——其他的以后再说！',
    summary: '被贫民窟的盗贼团养大的金发少女，身手矫健、性格直率。她的阵营人数最少，却拥有王国最强的骑士作为后盾。',
    accent: '#f2c46b',
    art: 'royal/felt.webp',
    emblem: 'wing',
    members: [
      { name: '莱因哈鲁特·范·阿斯特雷亚', role: '剑圣 · 近卫骑士', art: 'royal/reinhard.webp' },
    ],
  },
  {
    id: 'crusch',
    numeral: 'III',
    name: '库珥修阵营',
    en: 'Crusch Camp',
    candidate: '库珥修·卡尔斯滕',
    candidateEn: 'Crusch Karsten',
    title: '「剑圣之家的公爵千金」· 卡尔斯滕公爵家当家',
    proposal: '与龙切断盟约，让露格尼卡成为真正独立的人类之国。',
    summary: '卡尔斯滕公爵家的年轻当家，以「剑」与「治愈」为家族信条。她冷静果断，是王选中最具政治手腕的候补者之一。',
    accent: '#6fd3a0',
    art: 'royal/crusch.webp',
    emblem: 'lion',
    members: [
      { name: '菲利克斯·阿盖尔', role: '蓝之骑士 · 治愈骑士', art: 'royal/ferris.webp' },
      { name: '威尔海姆·范·阿斯特雷亚', role: '剑鬼 · 前代剑圣', art: 'royal/wilhelm.webp' },
    ],
  },
  {
    id: 'anastasia',
    numeral: 'IV',
    name: '安娜斯塔西娅阵营',
    en: 'Anastasia Camp',
    candidate: '安娜斯塔西娅·合辛',
    candidateEn: 'Anastasia Hoshin',
    title: '「卡拉拉基的商人之星」· 合辛商会会长',
    proposal: '以贸易与财富，把露格尼卡变成谁都想来做生意的地方。',
    summary: '来自商业都市卡拉拉基的年轻会长，出身贫寒，凭借头脑与胆识建立起庞大的商会。她的阵营拥有最优秀的骑士与最忠诚的佣兵团。',
    accent: '#5ec8d8',
    art: 'royal/anastasia.webp',
    emblem: 'scales',
    members: [
      { name: '尤里乌斯·尤克利乌斯', role: '最优秀的骑士', art: 'royal/julius.webp' },
      { name: '咪咪 / 赫塔罗 / 蒂比', role: '犬人族佣兵' },
      { name: '里卡多·威尔金', role: '佣兵团团长' },
    ],
  },
  {
    id: 'priscilla',
    numeral: 'V',
    name: '普莉希拉阵营',
    en: 'Priscilla Camp',
    candidate: '普莉希拉·巴里埃尔',
    candidateEn: 'Priscilla Barielle',
    title: '「太阳的公主」· 巴里埃尔男爵家当主',
    proposal: '世界本就该围着本公主转——这有什么好讨论的？',
    summary: '自称「太阳的公主」，傲慢、任性，却拥有与之相称的惊人实力与气运。她的阵营只有一名独臂骑士，却从不妨碍她自信满满地走向王座。',
    accent: '#e85a72',
    art: 'royal/priscilla.webp',
    emblem: 'sun',
    members: [
      { name: '阿尔', role: '独臂骑士', art: 'royal/al.webp' },
    ],
  },
]
