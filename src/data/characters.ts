export interface Character {
  id: string
  no: string
  name: string
  en: string
  cv: string
  quote: string
  kanji: string
  accent: string
  art: string
  face: string | null
  sealed?: boolean
  summary: string
  facts: { label: string; value: string }[]
  bio: string[]
  abilities: { name: string; desc: string }[]
  knownFor: string
}

export const CHARACTERS: Character[] = [
  {
    id: 'subaru',
    no: '01',
    name: '菜月昴',
    en: 'Subaru Natsuki',
    cv: '小林裕介',
    quote: '就算被全世界嘲笑是笨蛋——我也要把你救出来。',
    kanji: '从零',
    accent: '#f6a13c',
    art: 'chars/subaru.webp',
    face: 'chars/face-subaru.webp',
    summary: '没有魔力、没有加护，却拥有唯一不可言说的能力的普通高中生。',
    facts: [
      { label: '身份', value: '自称骑士 · 高中生' },
      { label: '阵营', value: '艾米莉亚阵营' },
      { label: '出身', value: '现代日本' },
      { label: '能力', value: '「死亡回归」' },
    ],
    bio: [
      '从便利店回家的路上，被突如其来的召唤抛进露格尼卡王都的普通高中生。没有魔力、没有加护，也没有任何主角应有的天赋，只有一张停不下来的嘴和一颗不肯放手的心。',
      '他被卷入王选的风暴，成为艾米莉亚阵营唯一的「骑士」——自称的。支撑他一次次站起来的，是只有他自己知道的、无法对任何人说出口的能力：「死亡回归」。',
    ],
    abilities: [
      { name: '死亡回归', desc: '死亡之后，时间会倒回至某个「存档点」，唯有他保留全部记忆。无法向他人言说，否则将触发可怕的惩罚。' },
      { name: '不可视之神意', desc: '以影子之手形态发动的权能，能够隔空触碰远处的物体，代价是对精神的侵蚀。' },
    ],
    knownFor: '以凡人之躯反复赴死，将同伴一次次从绝望的结局中带回。',
  },
  {
    id: 'emilia',
    no: '02',
    name: '艾米莉亚',
    en: 'Emilia',
    cv: '高桥李依',
    quote: '没关系的。就算从零开始——我们也可以一起走下去。',
    kanji: '银发',
    accent: '#b49cff',
    art: 'chars/emilia.webp',
    face: 'chars/face-emilia.webp',
    summary: '银发紫瞳的半精灵少女，王选候补者之一，与火之大精灵帕克缔结契约。',
    facts: [
      { label: '身份', value: '半精灵 · 王选候补者' },
      { label: '阵营', value: '艾米莉亚阵营' },
      { label: '契约', value: '火之大精灵 帕克' },
      { label: '能力', value: '冰属性精灵术' },
    ],
    bio: [
      '银发紫瞳的半精灵少女，与曾毁灭世界的「嫉妒魔女」有着相同的外貌，因此自幼背负着偏见与恐惧。她住在罗兹瓦尔宅邸旁的村落，与火之大精灵帕克缔结契约，在王选中以「冰之巫女」的身份登场。',
      '善良、认真、有些天然，却比任何人都更认真地想要成为「被大家需要的人」。她记不清自己幼时的记忆，也不知道自己为何会被龙历石选中——但她的脚步从未因此停下。',
    ],
    abilities: [
      { name: '精灵术', desc: '借由与帕克的契约操纵冰与热，是王国中极为罕见的高位精灵术士。' },
      { name: '冰之魔法', desc: '以冰晶构筑攻击与防御，在普利斯特拉攻防战中甚至施展出超越常理的大范围魔法。' },
    ],
    knownFor: '以温柔与倔强凝聚起整个阵营，在一次次试炼中直面自己的过去。',
  },
  {
    id: 'pack',
    no: '03',
    name: '帕克',
    en: 'Pack',
    cv: '内山夕实',
    quote: '莉亚就交给爸爸来守护吧。',
    kanji: '精灵',
    accent: '#9fc6e8',
    art: 'chars/pack.webp',
    face: 'chars/face-pack.webp',
    summary: '寄宿在辉水晶中的火之大精灵，自称艾米莉亚的「父亲」。',
    facts: [
      { label: '身份', value: '火之大精灵（四大精灵之一）' },
      { label: '契约者', value: '艾米莉亚' },
      { label: '形态', value: '小猫 / 终焉之兽' },
      { label: '能力', value: '火与冰的精灵术' },
    ],
    bio: [
      '寄宿在辉水晶中的火之大精灵，也是四大精灵之一。平时以灰色小猫的姿态待在艾米莉亚身边，自称是她的「父亲」，爱吃甜食、说话轻佻，却把她的安危放在一切之前。',
      '他与艾米莉亚的契约中藏着一条不能违抗的规则。当契约被解除，他会取回作为「终焉之兽」的本来面目——那是足以冻结世界的、温柔而残酷的力量。',
    ],
    abilities: [
      { name: '大精灵之力', desc: '同时操纵冰与火的高位精灵术，在夜间与寒冷环境中尤为强大。' },
      { name: '终焉之兽', desc: '解除契约限制后的真正姿态，被世界畏惧的四大精灵之力。' },
    ],
    knownFor: '以一副小猫模样，守护着银发少女的每一个清晨。',
  },
  {
    id: 'rem',
    no: '04',
    name: '蕾姆',
    en: 'Rem',
    cv: '水濑祈',
    quote: '从零开始吧——不，是从负数开始。',
    kanji: '鬼族',
    accent: '#7dc9ff',
    art: 'chars/rem.webp',
    face: 'chars/face-rem.webp',
    summary: '罗兹瓦尔宅邸的女仆，鬼族双胞胎中的妹妹，家务万能、战斗果决。',
    facts: [
      { label: '身份', value: '女仆 · 鬼族' },
      { label: '阵营', value: '罗兹瓦尔宅邸' },
      { label: '武器', value: '流星锤' },
      { label: '能力', value: '鬼化 · 水属性魔法' },
    ],
    bio: [
      '罗兹瓦尔宅邸的女仆，鬼族双胞胎中的妹妹。蓝色短发遮住右眼，家务万能、战斗果断，挥舞着流星锤守护宅邸。她曾深陷于对姐姐的憧憬与自卑，却在与昴的相处中第一次找到了属于自己的道路。',
      '在王都的那一夜，她成为昴「从零开始」的理由；而在之后的岁月里，她又以另一种方式，成为所有人拼尽全力想要唤回的名字。',
    ],
    abilities: [
      { name: '鬼化', desc: '解放鬼族之血，大幅提升身体能力与恢复力，是宅邸最强的战力之一。' },
      { name: '水属性魔法', desc: '擅长治愈与支援，也能以冰锥般的形态进行攻击。' },
    ],
    knownFor: '「从零开始」的约定，与那把名为流星锤的忠诚。',
  },
  {
    id: 'ram',
    no: '05',
    name: '拉姆',
    en: 'Ram',
    cv: '村川梨衣',
    quote: '哼，也就只有这种程度而已。……不过，做得不错。',
    kanji: '神童',
    accent: '#ff8fb1',
    art: 'chars/ram.webp',
    face: 'chars/face-ram.webp',
    summary: '罗兹瓦尔宅邸的女仆长，曾被称为「神童」的鬼族姐姐。',
    facts: [
      { label: '身份', value: '女仆长 · 鬼族' },
      { label: '阵营', value: '罗兹瓦尔宅邸' },
      { label: '能力', value: '风属性魔法' },
      { label: '特征', value: '断角' },
    ],
    bio: [
      '罗兹瓦尔宅邸的女仆长，鬼族双胞胎中的姐姐。曾经是被称作「神童」的天才，却在幼时失去唯一的角，魔力大减。',
      '她骄傲、毒舌、毫不客气，却对妹妹蕾姆、对宅邸的每一个人怀有笨拙的温柔。即使不再拥有当年的力量，风属性魔法的造诣，依然配得上「神童」之名。',
    ],
    abilities: [
      { name: '风属性魔法', desc: '以风刃与风压进行远程攻击，即便失去角也能精准地控制魔力。' },
      { name: '神童之才', desc: '与生俱来的魔法天赋，对魔力的理解远超常人。' },
    ],
    knownFor: '毒舌之下不动声色的守护，与风雪中斩断执念的那一击。',
  },
  {
    id: 'beatrice',
    no: '06',
    name: '贝阿特丽丝',
    en: 'Beatrice',
    cv: '新井里美',
    quote: '……笨蛋。既然来了，就陪贝蒂待一会儿吧。',
    kanji: '书库',
    accent: '#f2c879',
    art: 'chars/beatrice.webp',
    face: 'chars/face-beatrice.webp',
    summary: '罗兹瓦尔宅邸禁书库的管理员，活了四百余年的人工精灵。',
    facts: [
      { label: '身份', value: '禁书库管理员 · 人工精灵' },
      { label: '阵营', value: '罗兹瓦尔宅邸' },
      { label: '属性', value: '阴属性' },
      { label: '契约者', value: '菜月昴' },
    ],
    bio: [
      '罗兹瓦尔宅邸禁书库的管理员，活了四百余年的人工精灵。金色双钻卷发、贵族口吻，总是用「贝蒂」称呼自己，把「无聊」挂在嘴边。',
      '她守着一屋子无人问津的魔导书，等待着一个能带她走出书库的人——直到那个自称「超级厉害」的少年推开门，用最笨拙的方式闯进了她漫长的孤独。',
    ],
    abilities: [
      { name: '阴属性魔法', desc: '精通阴属性位阶魔法，能够干涉空间、封印与各种禁忌术式。' },
      { name: '书库权限', desc: '作为禁书库的管理者，知晓其中无数禁术与秘密，也知晓「那个人」留下的约定。' },
    ],
    knownFor: '四百年的等待，与一句「陪贝蒂待一会儿吧」的温柔。',
  },
  {
    id: 'roswaal',
    no: '07',
    name: '罗兹瓦尔·L·梅札斯',
    en: 'Roswaal L. Mathers',
    cv: '子安武人',
    quote: '这一切——都是为了实现我的愿望。',
    kanji: '边境',
    accent: '#a56bff',
    art: 'chars/roswaal.webp',
    face: 'chars/face-roswaal.webp',
    summary: '梅札斯边境伯兼宫廷魔导士，艾米莉亚阵营背后最深不可测的后援。',
    facts: [
      { label: '身份', value: '梅札斯边境伯 · 宫廷魔导士' },
      { label: '阵营', value: '艾米莉亚阵营' },
      { label: '属性', value: '全属性魔法' },
      { label: '特征', value: '异色瞳 · 小丑妆容' },
    ],
    bio: [
      '统治罗兹瓦尔领地的边境伯，同时也是王国屈指可数的宫廷魔导士。左蓝右黄的异色瞳，脸上画着小丑般的妆容，说话总是拖着奇异的腔调。',
      '他是艾米莉亚阵营背后最有力的支持者，却深藏着延续四百年、跨越转生与血脉的执念。他所做的一切，都是为了那个只属于自己的、遥远的愿望。',
    ],
    abilities: [
      { name: '全属性魔法', desc: '火、水、风、地、阴、阳皆可驾驭，是王国最顶尖的魔导士之一。' },
      { name: '魔导书', desc: '继承自先祖的知识与执念，记录着一场跨越数百年的布局。' },
    ],
    knownFor: '以优雅的小丑腔调，导演着一场横跨四百年的棋局。',
  },
  {
    id: 'reinhard',
    no: '08',
    name: '莱因哈鲁特',
    en: 'Reinhard van Astrea',
    cv: '中村悠一',
    quote: '因为，我是剑圣。',
    kanji: '剑圣',
    accent: '#e66a6a',
    art: 'chars/reinhard.webp',
    face: 'chars/face-reinhard.webp',
    summary: '阿斯特雷亚家现任剑圣，王国近卫骑士团中最强的男人。',
    facts: [
      { label: '身份', value: '剑圣 · 近卫骑士' },
      { label: '阵营', value: '菲鲁特阵营' },
      { label: '家族', value: '阿斯特雷亚家' },
      { label: '能力', value: '剑圣的加护 · 诸多加护' },
    ],
    bio: [
      '阿斯特雷亚家现任「剑圣」，王国近卫骑士团中最强的男人。红发、蓝瞳、笑容明亮，却拥有近乎作弊的「加护」——剑圣的加护，以及数十种说不清的祝福。',
      '他救了贫民窟的少女菲鲁特，成为她王选之路上最坚实的盾。这个男人，几乎就是「最强」二字的具象化；而他本人，却始终在寻找「最强」之外的东西。',
    ],
    abilities: [
      { name: '剑圣的加护', desc: '被龙剑雷德认可之人，剑术登峰造极，足以斩开一切灾厄。' },
      { name: '百般加护', desc: '从剑术到烹饪、从跑步到游泳，似乎什么都能得到世界的祝福。' },
    ],
    knownFor: '站在「最强」顶点的红发骑士，与不假思索的温柔。',
  },
  {
    id: 'satella',
    no: '09',
    name: '莎缇拉',
    en: 'Satella',
    cv: '高桥李依',
    quote: '——我爱你。',
    kanji: '魔女',
    accent: '#9b4dff',
    art: '',
    face: null,
    sealed: true,
    summary: '四百年前吞噬半个世界的「嫉妒魔女」，其名被王国列为禁忌。',
    facts: [
      { label: '身份', value: '嫉妒的魔女' },
      { label: '状态', value: '被封印 · 真容成谜' },
      { label: '外貌', value: '与艾米莉亚极为相似' },
      { label: '权能', value: '影之魔法 · 赋予「死亡回归」' },
    ],
    bio: [
      '四百年前将半个世界吞噬的「嫉妒魔女」，名字被王国列为禁忌，只能以「嫉妒的魔女」相称。她与艾米莉亚拥有同样的银发紫瞳，也是「死亡回归」能力的赋予者。',
      '被神龙、贤者与剑圣联手封印后，她的影子仍在徘徊，注视着那个从零开始的少年。她的真容与真名，至今仍是未解的谜。',
    ],
    abilities: [
      { name: '嫉妒的权能', desc: '难以名状的强大力量，足以令神龙、贤者与剑圣三人联手才得以封印。' },
      { name: '影之魔法', desc: '吞噬一切的黑色阴影，能够跨越封印与时空，触碰到被选中的人。' },
    ],
    knownFor: '被世界恐惧、被历史抹去的名字，与一句无人能解的低语。',
  },
]

export const characterById = (id: string) => CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0]
