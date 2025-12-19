// 塔罗牌数据 - 78张完整牌库（22张大阿卡纳 + 56张小阿卡纳）
const tarotCards = [
    // 大阿卡纳（22张）
    {
        name: '愚人',
        type: 'major',
        number: 0,
        image: 'https://via.placeholder.com/200x350?text=The+Fool',
        meaning: '新的开始、冒险、自由、天真',
        meaning_reversed: '鲁莽、缺乏方向、过度乐观'
    },
    {
        name: '魔术师',
        type: 'major',
        number: 1,
        image: 'https://via.placeholder.com/200x350?text=The+Magician',
        meaning: '创造力、技能、意志、操纵',
        meaning_reversed: '操纵、技能不足、意志力薄弱'
    },
    {
        name: '女祭司',
        type: 'major',
        number: 2,
        image: 'https://via.placeholder.com/200x350?text=The+High+Priestess',
        meaning: '直觉、潜意识、神秘、知识',
        meaning_reversed: '隐藏、封闭、忽视直觉'
    },
    {
        name: '皇后',
        type: 'major',
        number: 3,
        image: 'https://via.placeholder.com/200x350?text=The+Empress',
        meaning: '丰饶、母性、创造、滋养',
        meaning_reversed: '依赖、过度保护、贪婪'
    },
    {
        name: '皇帝',
        type: 'major',
        number: 4,
        image: 'https://via.placeholder.com/200x350?text=The+Emperor',
        meaning: '权威、结构、控制、领导',
        meaning_reversed: '专制、刚性、缺乏灵活性'
    },
    {
        name: '教皇',
        type: 'major',
        number: 5,
        image: 'https://via.placeholder.com/200x350?text=The+Hermit',
        meaning: '传统、指导、精神、信仰',
        meaning_reversed: '僵化、教条、盲目跟随'
    },
    {
        name: '恋人',
        type: 'major',
        number: 6,
        image: 'https://via.placeholder.com/200x350?text=The+Lovers',
        meaning: '选择、关系、爱、和谐',
        meaning_reversed: '冲突、分离、错误选择'
    },
    {
        name: '战车',
        type: 'major',
        number: 7,
        image: 'https://via.placeholder.com/200x350?text=The+Chariot',
        meaning: '胜利、控制、行动、成功',
        meaning_reversed: '冲突、缺乏方向、失败'
    },
    {
        name: '力量',
        type: 'major',
        number: 8,
        image: 'https://via.placeholder.com/200x350?text=Strength',
        meaning: '勇气、意志、内在力量、耐心',
        meaning_reversed: '软弱、恐惧、缺乏控制'
    },
    {
        name: '隐者',
        type: 'major',
        number: 9,
        image: 'https://via.placeholder.com/200x350?text=The+Hermit',
        meaning: '内省、孤独、指导、智慧',
        meaning_reversed: '孤立、孤独、迷失'
    },
    {
        name: '命运之轮',
        type: 'major',
        number: 10,
        image: 'https://via.placeholder.com/200x350?text=Wheel+of+Fortune',
        meaning: '命运、转变、周期、机会',
        meaning_reversed: '停滞、坏运气、抵抗变化'
    },
    {
        name: '正义',
        type: 'major',
        number: 11,
        image: 'https://via.placeholder.com/200x350?text=Justice',
        meaning: '公平、平衡、真理、法律',
        meaning_reversed: '不公正、不平衡、欺骗'
    },
    {
        name: '倒吊人',
        type: 'major',
        number: 12,
        image: 'https://via.placeholder.com/200x350?text=The+Hanged+Man',
        meaning: '牺牲、等待、视角、智慧',
        meaning_reversed: '拖延、犹豫不决、徒劳牺牲'
    },
    {
        name: '死神',
        type: 'major',
        number: 13,
        image: 'https://via.placeholder.com/200x350?text=Death',
        meaning: '结束、转变、重生、变革',
        meaning_reversed: '抵抗变化、恐惧、停滞'
    },
    {
        name: '节制',
        type: 'major',
        number: 14,
        image: 'https://via.placeholder.com/200x350?text=Temperance',
        meaning: '平衡、和谐、耐心、融合',
        meaning_reversed: '不平衡、冲突、急躁'
    },
    {
        name: '恶魔',
        type: 'major',
        number: 15,
        image: 'https://via.placeholder.com/200x350?text=The+Devil',
        meaning: '束缚、欲望、控制、唯物主义',
        meaning_reversed: '解放、独立、克服欲望'
    },
    {
        name: '塔',
        type: 'major',
        number: 16,
        image: 'https://via.placeholder.com/200x350?text=The+Tower',
        meaning: '破坏、突然变化、觉醒、危机',
        meaning_reversed: '避免变化、延迟、灾难'
    },
    {
        name: '星星',
        type: 'major',
        number: 17,
        image: 'https://via.placeholder.com/200x350?text=The+Star',
        meaning: '希望、灵感、指引、未来',
        meaning_reversed: '绝望、缺乏信心、迷失方向'
    },
    {
        name: '月亮',
        type: 'major',
        number: 18,
        image: 'https://via.placeholder.com/200x350?text=The+Moon',
        meaning: '潜意识、幻觉、恐惧、直觉',
        meaning_reversed: '混乱、误解、焦虑'
    },
    {
        name: '太阳',
        type: 'major',
        number: 19,
        image: 'https://via.placeholder.com/200x350?text=The+Sun',
        meaning: '成功、活力、快乐、真相',
        meaning_reversed: '暂时失败、缺乏信心、不快乐'
    },
    {
        name: '审判',
        type: 'major',
        number: 20,
        image: 'https://via.placeholder.com/200x350?text=Judgement',
        meaning: '重生、觉醒、评估、决定',
        meaning_reversed: '自责、缺乏勇气、抵抗变革'
    },
    {
        name: '世界',
        type: 'major',
        number: 21,
        image: 'https://via.placeholder.com/200x350?text=The+World',
        meaning: '完成、成就、旅行、整合',
        meaning_reversed: '不完整、未完成的目标、停滞'
    },
    
    // 小阿卡纳 - 权杖牌组（14张）
    {
        name: '权杖Ace',
        type: 'minor',
        suit: 'wands',
        number: 1,
        image: 'https://via.placeholder.com/200x350?text=Ace+of+Wands',
        meaning: '创造力、新开始、热情、冒险',
        meaning_reversed: '缺乏创意、热情衰退、挫折'
    },
    {
        name: '权杖2',
        type: 'minor',
        suit: 'wands',
        number: 2,
        image: 'https://via.placeholder.com/200x350?text=Two+of+Wands',
        meaning: '规划、决策、自信、进步',
        meaning_reversed: '犹豫不决、缺乏信心、冲突'
    },
    {
        name: '权杖3',
        type: 'minor',
        suit: 'wands',
        number: 3,
        image: 'https://via.placeholder.com/200x350?text=Three+of+Wands',
        meaning: '展望、扩张、远见、成功',
        meaning_reversed: '短视、停滞、失望'
    },
    {
        name: '权杖4',
        type: 'minor',
        suit: 'wands',
        number: 4,
        image: 'https://via.placeholder.com/200x350?text=Four+of+Wands',
        meaning: '庆祝、家庭、稳定、和谐',
        meaning_reversed: '不稳定、冲突、家庭问题'
    },
    {
        name: '权杖5',
        type: 'minor',
        suit: 'wands',
        number: 5,
        image: 'https://via.placeholder.com/200x350?text=Five+of+Wands',
        meaning: '冲突、竞争、挑战、分歧',
        meaning_reversed: '和解、合作、内部冲突'
    },
    {
        name: '权杖6',
        type: 'minor',
        suit: 'wands',
        number: 6,
        image: 'https://via.placeholder.com/200x350?text=Six+of+Wands',
        meaning: '胜利、认可、成就、骄傲',
        meaning_reversed: '失败、缺乏认可、自大'
    },
    {
        name: '权杖7',
        type: 'minor',
        suit: 'wands',
        number: 7,
        image: 'https://via.placeholder.com/200x350?text=Seven+of+Wands',
        meaning: '防御、坚持、挑战、勇气',
        meaning_reversed: '放弃、屈服、撤退'
    },
    {
        name: '权杖8',
        type: 'minor',
        suit: 'wands',
        number: 8,
        image: 'https://via.placeholder.com/200x350?text=Eight+of+Wands',
        meaning: '快速行动、消息、旅行、进展',
        meaning_reversed: '延迟、阻碍、缓慢进展'
    },
    {
        name: '权杖9',
        type: 'minor',
        suit: 'wands',
        number: 9,
        image: 'https://via.placeholder.com/200x350?text=Nine+of+Wands',
        meaning: '警惕、耐心、防御、坚持',
        meaning_reversed: '忧虑、疲惫、缺乏准备'
    },
    {
        name: '权杖10',
        type: 'minor',
        suit: 'wands',
        number: 10,
        image: 'https://via.placeholder.com/200x350?text=Ten+of+Wands',
        meaning: '负担、责任、压力、完成',
        meaning_reversed: '释放、减轻负担、逃避责任'
    },
    {
        name: '权杖侍从',
        type: 'minor',
        suit: 'wands',
        number: 11,
        court: 'page',
        image: 'https://via.placeholder.com/200x350?text=Page+of+Wands',
        meaning: '创造力、探索、热情、新想法',
        meaning_reversed: '缺乏动力、不切实际、冲动'
    },
    {
        name: '权杖骑士',
        type: 'minor',
        suit: 'wands',
        number: 12,
        court: 'knight',
        image: 'https://via.placeholder.com/200x350?text=Knight+of+Wands',
        meaning: '冒险、热情、勇气、行动',
        meaning_reversed: '冲动、鲁莽、急躁'
    },
    {
        name: '权杖王后',
        type: 'minor',
        suit: 'wands',
        number: 13,
        court: 'queen',
        image: 'https://via.placeholder.com/200x350?text=Queen+of+Wands',
        meaning: '自信、热情、领导力、创造力',
        meaning_reversed: '傲慢、控制欲、脾气暴躁'
    },
    {
        name: '权杖国王',
        type: 'minor',
        suit: 'wands',
        number: 14,
        court: 'king',
        image: 'https://via.placeholder.com/200x350?text=King+of+Wands',
        meaning: '领导、权威、自信、创新',
        meaning_reversed: '独裁、傲慢、缺乏热情'
    },
    
    // 小阿卡纳 - 圣杯牌组（14张）
    {
        name: '圣杯Ace',
        type: 'minor',
        suit: 'cups',
        number: 1,
        image: 'https://via.placeholder.com/200x350?text=Ace+of+Cups',
        meaning: '爱、情感、新关系、直觉',
        meaning_reversed: '情感混乱、失望、冷漠'
    },
    {
        name: '圣杯2',
        type: 'minor',
        suit: 'cups',
        number: 2,
        image: 'https://via.placeholder.com/200x350?text=Two+of+Cups',
        meaning: '合作、关系、和谐、爱情',
        meaning_reversed: '冲突、不和谐、分离'
    },
    {
        name: '圣杯3',
        type: 'minor',
        suit: 'cups',
        number: 3,
        image: 'https://via.placeholder.com/200x350?text=Three+of+Cups',
        meaning: '庆祝、友谊、喜悦、社交',
        meaning_reversed: '孤立、社交困难、过度放纵'
    },
    {
        name: '圣杯4',
        type: 'minor',
        suit: 'cups',
        number: 4,
        image: 'https://via.placeholder.com/200x350?text=Four+of+Cups',
        meaning: '不满、思考、冷漠、机会',
        meaning_reversed: '把握机会、新视角、满意'
    },
    {
        name: '圣杯5',
        type: 'minor',
        suit: 'cups',
        number: 5,
        image: 'https://via.placeholder.com/200x350?text=Five+of+Cups',
        meaning: '悲伤、损失、失望、遗憾',
        meaning_reversed: '接受、恢复、新开始'
    },
    {
        name: '圣杯6',
        type: 'minor',
        suit: 'cups',
        number: 6,
        image: 'https://via.placeholder.com/200x350?text=Six+of+Cups',
        meaning: '怀旧、童年、友谊、礼物',
        meaning_reversed: '幼稚、不健康的依恋、旧问题'
    },
    {
        name: '圣杯7',
        type: 'minor',
        suit: 'cups',
        number: 7,
        image: 'https://via.placeholder.com/200x350?text=Seven+of+Cups',
        meaning: '选择、幻想、理想、不确定性',
        meaning_reversed: '混乱、犹豫不决、不切实际'
    },
    {
        name: '圣杯8',
        type: 'minor',
        suit: 'cups',
        number: 8,
        image: 'https://via.placeholder.com/200x350?text=Eight+of+Cups',
        meaning: '放弃、离开、寻找、成长',
        meaning_reversed: '停滞、不愿意改变、遗憾'
    },
    {
        name: '圣杯9',
        type: 'minor',
        suit: 'cups',
        number: 9,
        image: 'https://via.placeholder.com/200x350?text=Nine+of+Cups',
        meaning: '满足、幸福、愿望实现、成功',
        meaning_reversed: '不满足、失望、过度放纵'
    },
    {
        name: '圣杯10',
        type: 'minor',
        suit: 'cups',
        number: 10,
        image: 'https://via.placeholder.com/200x350?text=Ten+of+Cups',
        meaning: '家庭幸福、和谐、满足、完美',
        meaning_reversed: '家庭冲突、不和谐、失望'
    },
    {
        name: '圣杯侍从',
        type: 'minor',
        suit: 'cups',
        number: 11,
        court: 'page',
        image: 'https://via.placeholder.com/200x350?text=Page+of+Cups',
        meaning: '情感、直觉、创造力、新机会',
        meaning_reversed: '情绪不稳定、缺乏情感、幼稚'
    },
    {
        name: '圣杯骑士',
        type: 'minor',
        suit: 'cups',
        number: 12,
        court: 'knight',
        image: 'https://via.placeholder.com/200x350?text=Knight+of+Cups',
        meaning: '浪漫、敏感、追求、理想主义',
        meaning_reversed: '情绪化、不切实际、缺乏热情'
    },
    {
        name: '圣杯王后',
        type: 'minor',
        suit: 'cups',
        number: 13,
        court: 'queen',
        image: 'https://via.placeholder.com/200x350?text=Queen+of+Cups',
        meaning: '情感、直觉、同情、关怀',
        meaning_reversed: '情绪不稳定、过度敏感、依赖'
    },
    {
        name: '圣杯国王',
        type: 'minor',
        suit: 'cups',
        number: 14,
        court: 'king',
        image: 'https://via.placeholder.com/200x350?text=King+of+Cups',
        meaning: '成熟、情感平衡、智慧、领导',
        meaning_reversed: '情绪化、不公正、缺乏控制'
    },
    
    // 小阿卡纳 - 宝剑牌组（14张）
    {
        name: '宝剑Ace',
        type: 'minor',
        suit: 'swords',
        number: 1,
        image: 'https://via.placeholder.com/200x350?text=Ace+of+Swords',
        meaning: '思想、真理、沟通、新开始',
        meaning_reversed: '误解、冲突、混乱、谎言'
    },
    {
        name: '宝剑2',
        type: 'minor',
        suit: 'swords',
        number: 2,
        image: 'https://via.placeholder.com/200x350?text=Two+of+Swords',
        meaning: '决策、平衡、僵局、犹豫',
        meaning_reversed: '僵局、优柔寡断、冲突'
    },
    {
        name: '宝剑3',
        type: 'minor',
        suit: 'swords',
        number: 3,
        image: 'https://via.placeholder.com/200x350?text=Three+of+Swords',
        meaning: '痛苦、悲伤、心碎、冲突',
        meaning_reversed: '疗愈、释放、乐观'
    },
    {
        name: '宝剑4',
        type: 'minor',
        suit: 'swords',
        number: 4,
        image: 'https://via.placeholder.com/200x350?text=Four+of+Swords',
        meaning: '休息、冥想、恢复、和平',
        meaning_reversed: '休息不足、压力、不安'
    },
    {
        name: '宝剑5',
        type: 'minor',
        suit: 'swords',
        number: 5,
        image: 'https://via.placeholder.com/200x350?text=Five+of+Swords',
        meaning: '冲突、胜利、牺牲、不和谐',
        meaning_reversed: '和解、和平、接受'
    },
    {
        name: '宝剑6',
        type: 'minor',
        suit: 'swords',
        number: 6,
        image: 'https://via.placeholder.com/200x350?text=Six+of+Swords',
        meaning: '旅行、过渡、平静、前进',
        meaning_reversed: '停滞、延迟、困难'
    },
    {
        name: '宝剑7',
        type: 'minor',
        suit: 'swords',
        number: 7,
        image: 'https://via.placeholder.com/200x350?text=Seven+of+Swords',
        meaning: '策略、欺骗、秘密、操纵',
        meaning_reversed: '暴露、诚实、信任'
    },
    {
        name: '宝剑8',
        type: 'minor',
        suit: 'swords',
        number: 8,
        image: 'https://via.placeholder.com/200x350?text=Eight+of+Swords',
        meaning: '限制、恐惧、困境、自我设限',
        meaning_reversed: '解放、自由、克服恐惧'
    },
    {
        name: '宝剑9',
        type: 'minor',
        suit: 'swords',
        number: 9,
        image: 'https://via.placeholder.com/200x350?text=Nine+of+Swords',
        meaning: '忧虑、噩梦、恐惧、焦虑',
        meaning_reversed: '平静、安慰、解决问题'
    },
    {
        name: '宝剑10',
        type: 'minor',
        suit: 'swords',
        number: 10,
        image: 'https://via.placeholder.com/200x350?text=Ten+of+Swords',
        meaning: '痛苦、结束、损失、绝望',
        meaning_reversed: '新开始、恢复、希望'
    },
    {
        name: '宝剑侍从',
        type: 'minor',
        suit: 'swords',
        number: 11,
        court: 'page',
        image: 'https://via.placeholder.com/200x350?text=Page+of+Swords',
        meaning: '好奇、沟通、学习、消息',
        meaning_reversed: '流言、误解、不成熟'
    },
    {
        name: '宝剑骑士',
        type: 'minor',
        suit: 'swords',
        number: 12,
        court: 'knight',
        image: 'https://via.placeholder.com/200x350?text=Knight+of+Swords',
        meaning: '行动、勇气、挑战、沟通',
        meaning_reversed: '冲动、冲突、急躁'
    },
    {
        name: '宝剑王后',
        type: 'minor',
        suit: 'swords',
        number: 13,
        court: 'queen',
        image: 'https://via.placeholder.com/200x350?text=Queen+of+Swords',
        meaning: '智慧、诚实、清晰、独立',
        meaning_reversed: '苛刻、批判、冷漠'
    },
    {
        name: '宝剑国王',
        type: 'minor',
        suit: 'swords',
        number: 14,
        court: 'king',
        image: 'https://via.placeholder.com/200x350?text=King+of+Swords',
        meaning: '权威、逻辑、公正、智慧',
        meaning_reversed: '不公正、专制、缺乏情感'
    },
    
    // 小阿卡纳 - 星币牌组（14张）
    {
        name: '星币Ace',
        type: 'minor',
        suit: 'pentacles',
        number: 1,
        image: 'https://via.placeholder.com/200x350?text=Ace+of+Pentacles',
        meaning: '财富、新机会、物质、繁荣',
        meaning_reversed: '错失机会、财务问题、贪婪'
    },
    {
        name: '星币2',
        type: 'minor',
        suit: 'pentacles',
        number: 2,
        image: 'https://via.placeholder.com/200x350?text=Two+of+Pentacles',
        meaning: '平衡、管理、选择、变化',
        meaning_reversed: '不平衡、压力、混乱'
    },
    {
        name: '星币3',
        type: 'minor',
        suit: 'pentacles',
        number: 3,
        image: 'https://via.placeholder.com/200x350?text=Three+of+Pentacles',
        meaning: '合作、技能、团队、建造',
        meaning_reversed: '冲突、缺乏合作、技能不足'
    },
    {
        name: '星币4',
        type: 'minor',
        suit: 'pentacles',
        number: 4,
        image: 'https://via.placeholder.com/200x350?text=Four+of+Pentacles',
        meaning: '稳定、安全、积累、控制',
        meaning_reversed: '贪婪、固执、不安全'
    },
    {
        name: '星币5',
        type: 'minor',
        suit: 'pentacles',
        number: 5,
        image: 'https://via.placeholder.com/200x350?text=Five+of+Pentacles',
        meaning: '贫困、损失、困难、健康问题',
        meaning_reversed: '恢复、援助、改善'
    },
    {
        name: '星币6',
        type: 'minor',
        suit: 'pentacles',
        number: 6,
        image: 'https://via.placeholder.com/200x350?text=Six+of+Pentacles',
        meaning: '给予、慈善、分享、平衡',
        meaning_reversed: '不平等、自私、滥用'
    },
    {
        name: '星币7',
        type: 'minor',
        suit: 'pentacles',
        number: 7,
        image: 'https://via.placeholder.com/200x350?text=Seven+of+Pentacles',
        meaning: '耐心、投资、成长、评估',
        meaning_reversed: '急躁、放弃、失望'
    },
    {
        name: '星币8',
        type: 'minor',
        suit: 'pentacles',
        number: 8,
        image: 'https://via.placeholder.com/200x350?text=Eight+of+Pentacles',
        meaning: '技能、工作、专注、精益求精',
        meaning_reversed: '缺乏动力、粗心、不满'
    },
    {
        name: '星币9',
        type: 'minor',
        suit: 'pentacles',
        number: 9,
        image: 'https://via.placeholder.com/200x350?text=Nine+of+Pentacles',
        meaning: '独立、富裕、成功、自给自足',
        meaning_reversed: '依赖、浪费、缺乏满足'
    },
    {
        name: '星币10',
        type: 'minor',
        suit: 'pentacles',
        number: 10,
        image: 'https://via.placeholder.com/200x350?text=Ten+of+Pentacles',
        meaning: '财富、家庭、遗产、稳定',
        meaning_reversed: '家庭冲突、财务损失、不稳定'
    },
    {
        name: '星币侍从',
        type: 'minor',
        suit: 'pentacles',
        number: 11,
        court: 'page',
        image: 'https://via.placeholder.com/200x350?text=Page+of+Pentacles',
        meaning: '学习、机会、谨慎、实际',
        meaning_reversed: '懒惰、不切实际、浪费'
    },
    {
        name: '星币骑士',
        type: 'minor',
        suit: 'pentacles',
        number: 12,
        court: 'knight',
        image: 'https://via.placeholder.com/200x350?text=Knight+of+Pentacles',
        meaning: '可靠、勤奋、耐心、务实',
        meaning_reversed: '固执、缓慢、缺乏远见'
    },
    {
        name: '星币王后',
        type: 'minor',
        suit: 'pentacles',
        number: 13,
        court: 'queen',
        image: 'https://via.placeholder.com/200x350?text=Queen+of+Pentacles',
        meaning: '养育、富裕、务实、慷慨',
        meaning_reversed: '贪婪、过度保护、冷漠'
    },
    {
        name: '星币国王',
        type: 'minor',
        suit: 'pentacles',
        number: 14,
        court: 'king',
        image: 'https://via.placeholder.com/200x350?text=King+of+Pentacles',
        meaning: '成功、财富、权威、稳定',
        meaning_reversed: '贪婪、失败、不诚实'
    }
];

// 游戏状态
let deck = [];
let drawnCards = [];
let currentPosition = 0;
let userQuestion = '';

// 获取DOM元素
const positions = document.querySelectorAll('.tarot-position');
const pastCardContainer = document.getElementById('pastCardContainer');
const presentCardContainer = document.getElementById('presentCardContainer');
const futureCardContainer = document.getElementById('futureCardContainer');
const cardDetail = document.getElementById('cardDetail');
const detailName = document.getElementById('detailName');
const detailImage = document.getElementById('detailImage');
const detailMeaning = document.getElementById('detailMeaning');
const positionLabel = document.getElementById('positionLabel');
const orientationLabel = document.getElementById('orientationLabel');
const readingResult = document.getElementById('readingResult');
const userQuestionElement = document.getElementById('userQuestion');
const drawnCardsSummary = document.getElementById('drawnCardsSummary');
const aiReading = document.getElementById('aiReading');
const startNewReadingBtn = document.getElementById('startNewReadingBtn');
const shufflingAnimation = document.getElementById('shufflingAnimation');
const questionInput = document.getElementById('questionInput');
const drawCardBtn = document.getElementById('drawCardBtn');

// 初始化游戏
function initGame() {
    // 重置游戏状态
    resetGame();
    
    // 绑定事件监听器
    drawCardBtn.addEventListener('click', handleStartReading);
    positions.forEach((position, index) => {
        position.addEventListener('click', () => handlePositionClick(index));
    });
    startNewReadingBtn.addEventListener('click', handleRestart);
}

// 重置游戏
function resetGame() {
    deck = [...tarotCards]; // 复制塔罗牌数组
    drawnCards = [];
    currentPosition = 0;
    userQuestion = '';
    
    // 清空所有卡牌容器
    pastCardContainer.innerHTML = '';
    presentCardContainer.innerHTML = '';
    futureCardContainer.innerHTML = '';
    
    // 重置UI状态
    cardDetail.classList.add('hidden');
    readingResult.classList.add('hidden');
    
    // 重置位置状态
    positions.forEach(position => {
        position.classList.remove('cursor-pointer', 'opacity-50');
    });
}

// 处理开始解读
function handleStartReading() {
    const question = questionInput.value.trim();
    if (!question) {
        alert('请输入您想咨询的问题');
        return;
    }
    
    // 存储用户问题
    userQuestion = question;
    
    // 洗牌并显示动画
    shuffleDeck();
    showShufflingAnimation();
    
    // 隐藏问题区域，显示三牌阵
    setTimeout(() => {
        document.getElementById('questionSection').classList.add('hidden');
        document.getElementById('tarotSpread').classList.remove('hidden');
        shufflingAnimation.classList.add('hidden');
        
        // 初始化当前位置为第一个位置（过去）
        positions[currentPosition].classList.add('cursor-pointer');
    }, 3000);
}

// 洗牌函数
function shuffleDeck() {
    // Fisher-Yates 洗牌算法
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

// 显示洗牌动画
function showShufflingAnimation() {
    const shufflingContainer = document.querySelector('#shufflingAnimation .shuffling-container');
    shufflingContainer.innerHTML = '';
    
    // 创建多张卡牌用于洗牌动画
    const numCards = 15;
    for (let i = 0; i < numCards; i++) {
        const cardElement = document.createElement('div');
        cardElement.className = 'absolute card-inner card-back';
        
        // 随机初始位置和旋转
        const left = Math.random() * 70 + 15;
        const top = Math.random() * 70 + 15;
        const rotate = Math.random() * 40 - 20;
        const scale = 0.8 + Math.random() * 0.2;
        const opacity = 0.7 + Math.random() * 0.3;
        
        cardElement.style.left = `${left}%`;
        cardElement.style.top = `${top}%`;
        cardElement.style.transform = `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`;
        cardElement.style.opacity = opacity;
        cardElement.style.zIndex = i;
        
        shufflingContainer.appendChild(cardElement);
    }
    
    // 执行动画
    performShuffling();
    
    // 显示洗牌动画区域
    shufflingAnimation.classList.remove('hidden');
}

// 执行洗牌动画
function performShuffling() {
    const cards = document.querySelectorAll('#shufflingAnimation .card-inner');
    const numSteps = 30;
    const duration = 3000;
    const stepDuration = duration / numSteps;
    
    let currentStep = 0;
    
    const animateShuffle = () => {
        if (currentStep >= numSteps) {
            return;
        }
        
        cards.forEach((card, index) => {
            // 计算当前步骤的动画进度
            const progress = currentStep / numSteps;
            
            // 随着进度增加动画速度
            const speedFactor = 1 + progress * 1.5;
            
            // 随机移动和旋转
            const left = Math.random() * 70 + 15;
            const top = Math.random() * 70 + 15;
            const rotate = Math.random() * 60 - 30;
            const scale = 0.7 + Math.random() * 0.3;
            
            // 更新卡牌位置和样式
            card.style.transition = `all ${stepDuration * speedFactor}ms ease-out`;
            card.style.left = `${left}%`;
            card.style.top = `${top}%`;
            card.style.transform = `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`;
            
            // 随机改变z-index
            if (Math.random() > 0.8) {
                card.style.zIndex = Math.floor(Math.random() * cards.length);
            }
        });
        
        currentStep++;
        setTimeout(animateShuffle, stepDuration);
    };
    
    animateShuffle();
}

// 处理位置点击
function handlePositionClick(index) {
    // 检查是否可以点击该位置
    if (index !== currentPosition || drawnCards.some(card => card.positionIndex === index)) {
        return;
    }
    
    // 抽取卡牌
    const card = drawCard(index);
    
    // 创建卡牌元素
    const cardElement = createCardElement(card);
    
    // 将卡牌添加到对应位置
    let container;
    if (index === 0) container = pastCardContainer;
    else if (index === 1) container = presentCardContainer;
    else container = futureCardContainer;
    
    container.appendChild(cardElement);
    
    // 隐藏当前位置的点击效果，移动到下一个位置
    positions[index].classList.remove('cursor-pointer');
    positions[index].classList.add('opacity-50');
    
    // 显示卡牌详情
    showCardDetail(card);
    
    // 更新当前位置
    currentPosition++;
    
    // 如果还有未抽的位置，启用下一个位置
    if (currentPosition < 3) {
        positions[currentPosition].classList.add('cursor-pointer');
    } else {
        // 所有牌都抽完了，显示解读结果
        setTimeout(() => {
            showReadingResult();
        }, 1500);
    }
}

// 抽取卡牌
function drawCard(positionIndex) {
    // 随机抽取一张牌
    const randomIndex = Math.floor(Math.random() * deck.length);
    const card = deck.splice(randomIndex, 1)[0];
    
    // 随机决定是否逆位（50%概率）
    const isReversed = Math.random() > 0.5;
    
    // 添加位置和逆位信息
    const positionNames = ['past', 'present', 'future'];
    const cardWithInfo = {
        ...card,
        positionIndex,
        position: positionNames[positionIndex],
        isReversed
    };
    
    // 添加到已抽牌列表
    drawnCards.push(cardWithInfo);
    
    return cardWithInfo;
}

// 创建卡牌元素
function createCardElement(card) {
    const cardContainer = document.createElement('div');
    cardContainer.className = 'card perspective';
    
    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner preserve-3d';
    
    // 卡牌背面
    const cardBack = document.createElement('div');
    cardBack.className = 'card-front card-back backface-hidden';
    cardBack.innerHTML = '<i class="fa fa-star text-4xl text-white/80"></i>';
    
    // 卡牌正面
    const cardFront = document.createElement('div');
    cardFront.className = 'card-front backface-hidden flex flex-col';
    
    const cardImage = document.createElement('img');
    cardImage.src = card.image;
    cardImage.alt = card.name;
    cardImage.className = 'card-image';
    
    // 应用逆位效果
    if (card.isReversed) {
        cardImage.style.transform = 'rotate(180deg)';
    }
    
    cardFront.appendChild(cardImage);
    
    // 将正面和背面添加到内部容器
    cardInner.appendChild(cardBack);
    cardInner.appendChild(cardFront);
    
    // 添加到容器
    cardContainer.appendChild(cardInner);
    
    // 添加点击翻转效果
    cardContainer.addEventListener('click', () => {
        // 已经显示正面，无需翻转
        if (cardInner.classList.contains('flipped')) return;
        
        // 添加翻转动画
        cardInner.style.transform = 'rotateY(180deg)';
        cardInner.classList.add('flipped');
        
        // 显示卡牌详情
        showCardDetail(card);
    });
    
    // 延迟翻转动画
    setTimeout(() => {
        cardInner.style.transform = 'rotateY(180deg)';
        cardInner.classList.add('flipped');
    }, 500);
    
    return cardContainer;
}

// 显示卡牌详情
function showCardDetail(card) {
    detailName.textContent = card.name;
    detailImage.src = card.image;
    detailImage.alt = card.name;
    
    // 设置逆位效果
    if (card.isReversed) {
        detailImage.style.transform = 'rotate(180deg)';
        detailMeaning.textContent = card.meaning_reversed;
        orientationLabel.textContent = '逆位';
        orientationLabel.className = 'px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-300';
    } else {
        detailImage.style.transform = 'rotate(0)';
        detailMeaning.textContent = card.meaning;
        orientationLabel.textContent = '正位';
        orientationLabel.className = 'px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300';
    }
    
    // 设置位置标签
    const positionNames = {
        'past': '过去',
        'present': '现在',
        'future': '未来'
    };
    positionLabel.textContent = positionNames[card.position];
    
    // 显示详情区域
    cardDetail.classList.remove('hidden');
}

// 获取个性化解读
function getPersonalizedMeaning(card, position) {
    // 根据位置和正逆位生成不同的解读
    const positionMeanings = {
        'past': {
            '正位': `在过去，${card.name}代表着${card.meaning}的经历，这对您现在的状况有着深远的影响。`,
            '逆位': `在过去，${card.name}的逆位意味着${card.meaning_reversed}，这些经历可能给您带来了一些挑战。`
        },
        'present': {
            '正位': `现在，${card.name}出现在您的生活中，代表着${card.meaning}，这是您当前正在经历的能量。`,
            '逆位': `现在，${card.name}以逆位形式出现，暗示着${card.meaning_reversed}，这可能是您当前面临的挑战。`
        },
        'future': {
            '正位': `未来，${card.name}预示着${card.meaning}的可能性，这是您可以期待的发展方向。`,
            '逆位': `未来，${card.name}的逆位提示着${card.meaning_reversed}的可能性，需要您特别注意和准备。`
        }
    };
    
    const orientation = card.isReversed ? '逆位' : '正位';
    return positionMeanings[position][orientation];
}

// 获取综合解读
function getSynthesizedReading(cards) {
    // 按照过去、现在、未来排序
    const sortedCards = [...cards].sort((a, b) => a.positionIndex - b.positionIndex);
    
    let reading = "综合解读：\n";
    reading += "================================\n\n";
    
    // 分析整体能量
    const positiveCards = sortedCards.filter(card => !card.isReversed).length;
    const negativeCards = sortedCards.length - positiveCards;
    
    if (positiveCards >= 2) {
        reading += "整体来看，您的能量状态较为积极。过去的经历为您奠定了良好的基础，当前也处于有利的环境中，未来充满希望。\n\n";
    } else if (negativeCards >= 2) {
        reading += "当前您可能面临一些挑战和困难。这是一个重要的成长时期，需要您保持耐心和毅力，积极应对生活中的变化。\n\n";
    } else {
        reading += "您的生活处于平衡与转变之中。有积极的方面需要把握，也有需要注意的挑战。保持内心的平衡和清晰的思考至关重要。\n\n";
    }
    
    // 基于用户问题提供建议
    if (userQuestion.includes('事业') || userQuestion.includes('工作')) {
        reading += "关于您的事业：";
        reading += "塔罗牌提示您要关注当下的机会，同时从过去的经验中学习。未来可能需要您做出重要的决定或改变方向。\n\n";
    } else if (userQuestion.includes('感情') || userQuestion.includes('爱情')) {
        reading += "关于您的感情：";
        reading += "塔罗牌显示您的情感之旅正在经历转变。保持真诚和开放的心态，同时也要关注自己的需求和边界。\n\n";
    } else if (userQuestion.includes('健康')) {
        reading += "关于您的健康：";
        reading += "塔罗牌提醒您要平衡身心，关注内在和外在的健康。过去的习惯可能影响现在的状态，未来需要建立更健康的生活方式。\n\n";
    } else {
        reading += "针对您的问题：";
        reading += "塔罗牌希望您保持开放的心态，信任自己的直觉和判断。每一个挑战都是成长的机会，未来掌握在您自己手中。\n\n";
    }
    
    reading += "================================\n";
    reading += "记住，塔罗牌是一种指引工具，最终的决定权在您自己手中。保持积极的态度，相信自己的能力，您将能够创造理想的未来。";
    
    return reading;
}

// 生成AI解读
function generateAIReading() {
    const question = userQuestion || '关于你的问题';
    
    // 模拟AI解读，基于用户问题和抽到的卡牌
    let reading = `基于您的问题："${question}"，塔罗牌为您提供以下解读：\n\n`;
    
    // 按照过去、现在、未来的顺序解读每张牌
    drawnCards.forEach(card => {
        const position = card.position === 'past' ? '过去' : card.position === 'present' ? '现在' : '未来';
        const orientation = card.isReversed ? '逆位' : '正位';
        
        reading += `【${position}】- ${card.name} (${orientation})：\n`;
        reading += `${getPersonalizedMeaning(card, card.position)} \n\n`;
    });
    
    // 添加综合解读
    reading += getSynthesizedReading(drawnCards);
    
    return reading;
}

// 显示解读结果
function showReadingResult() {
    // 设置用户问题
    userQuestionElement.textContent = userQuestion;
    
    // 清空并添加卡牌摘要
    drawnCardsSummary.innerHTML = '';
    
    // 按照过去、现在、未来排序
    const sortedCards = [...drawnCards].sort((a, b) => a.positionIndex - b.positionIndex);
    
    sortedCards.forEach(card => {
        const cardSummary = document.createElement('div');
        cardSummary.className = 'glass-effect rounded-xl p-4 text-center';
        
        const positionNames = {
            'past': '过去',
            'present': '现在',
            'future': '未来'
        };
        
        cardSummary.innerHTML = `
            <div class="mb-2 text-tarot-purple-300 font-medium">${positionNames[card.position]}</div>
            <div class="text-lg font-bold mb-1">${card.name}</div>
            <div class="text-sm ${card.isReversed ? 'text-red-300' : 'text-green-300'}">${card.isReversed ? '逆位' : '正位'}</div>
        `;
        
        drawnCardsSummary.appendChild(cardSummary);
    });
    
    // 生成并设置AI解读
    const reading = generateAIReading();
    aiReading.textContent = reading;
    
    // 隐藏其他区域，显示解读结果
    document.getElementById('tarotSpread').classList.add('hidden');
    cardDetail.classList.add('hidden');
    readingResult.classList.remove('hidden');
}

// 处理重新开始
function handleRestart() {
    // 重置游戏状态
    resetGame();
    
    // 显示问题区域，隐藏其他区域
    document.getElementById('questionSection').classList.remove('hidden');
    document.getElementById('tarotSpread').classList.add('hidden');
    cardDetail.classList.add('hidden');
    readingResult.classList.add('hidden');
    
    // 清空问题输入框
    questionInput.value = '';
}

// 初始化游戏
window.addEventListener('DOMContentLoaded', initGame);