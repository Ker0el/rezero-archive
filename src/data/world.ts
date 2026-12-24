export interface WorldDocket {
  id: string
  no: string
  title: string
  en: string
  tag: string
  text: string
  detail: string[]
  image: string
  imageAlt: string
}

export const WORLD_INTRO = {
  title: '在龙之庇护下，人类与亚人共存的王国。',
  body: '四百年前，神龙、贤者与剑圣并肩，将嫉妒的魔女封印。此后，初代国王与神龙缔结盟约，露格尼卡王国由此而立。如今王座空悬，龙历石选出的五位少女正踏上通往王座的道路——而在魔法与玛那交织的日常之下，命运的齿轮早已悄然转动。',
  image: 'scenes/world-forest.webp',
  imageAlt: '露格尼卡王国边境的森林与自由天空',
  caption: '露格尼卡王国 · 边境的森林',
  credit: '官方视觉 · 第 4 期',
}

export const WORLD_DOCKETS: WorldDocket[] = [
  {
    id: 'kingdom',
    no: '01',
    title: '露格尼卡王国',
    en: 'Kingdom of Lugunica',
    tag: '王权 · 龙历',
    text: '位于世界西方的四大国之一，以「龙历」纪年。王室血脉与神龙的庇护共同维系着王国的秩序，而半精灵等亚人，仍承受着根深蒂固的歧视。',
    detail: [
      '王都露格尼卡依山而建，王城高踞其上，贵族街区与平民街巷泾渭分明。王国以龙历纪年，每一代的更迭都与神龙的契约紧密相连。',
      '在光鲜的都城之外，边境伯的领地、被森林包围的村落、以及传说中的禁地，共同构成了这个王国辽阔而危险的版图。',
    ],
    image: 'scenes/kv-gold.webp',
    imageAlt: '灯火中相视而笑的同伴们',
  },
  {
    id: 'selection',
    no: '02',
    title: '王选',
    en: 'The Royal Selection',
    tag: '五位候补 · 王座',
    text: '先代国王驾崩后，龙历石显现出五位「龙之巫女」候补。她们各怀信念，在王都展开权力与理想的角逐——而神龙的威光，只追随最终胜出之人。',
    detail: [
      '艾米莉亚、菲鲁特、库珥修、安娜斯塔西娅、普莉希拉。五位少女的身份、出身与政见截然不同，却同样被龙历石选中。',
      '王选不仅是权力的争夺，更是对「国家应当走向何方」的回答。每一位候补者背后，都站着愿意为她献出一切的骑士与同伴。',
    ],
    image: 'scenes/kv-group.webp',
    imageAlt: '王选候补者们在黄昏下的集结',
  },
  {
    id: 'witches',
    no: '03',
    title: '七大罪魔女',
    en: 'The Witches of Sin',
    tag: '罪 · 茶会',
    text: '嫉妒、强欲、暴食、怠惰、愤怒、色欲、傲慢。四百年前，她们的名字曾让世界颤抖。如今魔女教以她们的名义暗中活动，大罪司教们散布灾厄。',
    detail: [
      '魔女教的大罪司教各自继承一个罪名，行为癫狂而不可预测。培提其乌斯的「怠惰」、雷格鲁斯的「强欲」、莱伊与罗伊的「暴食」——他们一次次挡在昴的面前。',
      '而在梦与记忆的深处，真正的魔女们的茶会仍在继续。她们并非传说中纯粹的恶，却各自怀抱着足以扭曲世界的执念。',
    ],
    image: 'scenes/kv-witches.webp',
    imageAlt: '菜月昴与魔女们的身影在碎裂的记忆中交错',
  },
  {
    id: 'magic',
    no: '04',
    title: '魔法与契约',
    en: 'Mana & Covenant',
    tag: '六属性 · 精灵术 · 神龙',
    text: '玛那存在于大气与血中，经由「门」引导，化为火、水、风、地、阴、阳六属性魔法。精灵术师则与精灵缔结契约，借由他们的力量施展更古老的魔法。',
    detail: [
      '每个人的体内都有名为「门」的器官，魔力的多寡与门的大小决定了术者的上限。过度抽取玛那，会让门不堪重负。',
      '比魔法更古老的，是精灵与人的契约。而守护王国的神龙沃尔卡尼卡，是凌驾于四大精灵之上的传说存在——历代国王与龙缔结契约，王选亦是「龙的考验」。',
    ],
    image: 'timeline/s3.webp',
    imageAlt: '艾米莉亚手中的冰晶魔法',
  },
]
