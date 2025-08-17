// 游戏核心数据系统
// 物品品质等级
const ITEM_QUALITY = {
  COMMON: { name: '普通', color: '#9CA3AF', multiplier: 1.0, prefix: '' },
  UNCOMMON: { name: '优良', color: '#10B981', multiplier: 1.5, prefix: '改良' },
  RARE: { name: '稀有', color: '#3B82F6', multiplier: 2.0, prefix: '精制' },
  EPIC: { name: '史诗', color: '#8B5CF6', multiplier: 3.0, prefix: '传奇' },
  LEGENDARY: { name: '传说', color: '#F59E0B', multiplier: 5.0, prefix: '神话' },
  MYTHIC: { name: '神话', color: '#EF4444', multiplier: 8.0, prefix: '至尊' }
};

// 怪物类型定义
const MONSTER_TYPES = {
  STREET_GANG: {
    name: '街头帮派',
    baseHp: 100,
    baseAttack: 25,
    baseDefense: 10,
    dropTable: ['credits', 'street_parts', 'gang_intel'],
    variants: [
      { name: '小混混', level: 1, multiplier: 1.0 },
      { name: '帮派成员', level: 3, multiplier: 1.5 },
      { name: '帮派头目', level: 5, multiplier: 2.5 }
    ]
  },
  CYBER_BEAST: {
    name: '赛博野兽',
    baseHp: 150,
    baseAttack: 35,
    baseDefense: 20,
    dropTable: ['bio_materials', 'cyber_cores', 'rare_meat'],
    variants: [
      { name: '变异鼠', level: 2, multiplier: 1.2 },
      { name: '赛博狼', level: 4, multiplier: 2.0 },
      { name: '机械龙', level: 8, multiplier: 4.0 }
    ]
  },
  AI_SECURITY: {
    name: 'AI安保',
    baseHp: 200,
    baseAttack: 40,
    baseDefense: 30,
    dropTable: ['tech_chips', 'security_codes', 'ai_cores'],
    variants: [
      { name: '巡逻机器人', level: 3, multiplier: 1.8 },
      { name: '战斗无人机', level: 6, multiplier: 3.0 },
      { name: 'AI守护者', level: 10, multiplier: 5.0 }
    ]
  }
};

// 物品类型定义
const ITEM_TYPES = {
  // 烹饪工具
  COOKING_TOOLS: {
    category: '烹饪工具',
    items: {
      plasma_stove: {
        name: '等离子炉灶',
        basePrice: 500,
        baseStats: { cookingSpeed: 10, efficiency: 15 },
        description: '使用等离子技术的高效炉灶'
      },
      quantum_knife: {
        name: '量子切刀',
        basePrice: 300,
        baseStats: { precision: 20, speed: 10 },
        description: '分子级别的精确切割工具'
      },
      nano_seasoner: {
        name: '纳米调味器',
        basePrice: 800,
        baseStats: { flavorBoost: 25, consistency: 20 },
        description: '纳米级调味控制系统'
      }
    }
  },
  
  // 载具配件
  VEHICLE_PARTS: {
    category: '载具配件',
    items: {
      hover_engine: {
        name: '悬浮引擎',
        basePrice: 1200,
        baseStats: { speed: 30, stability: 15 },
        description: '反重力悬浮推进系统'
      },
      thermal_box: {
        name: '保温箱',
        basePrice: 400,
        baseStats: { preservation: 25, capacity: 10 },
        description: '智能温控保鲜系统'
      },
      stealth_module: {
        name: '隐形模块',
        basePrice: 2000,
        baseStats: { stealth: 40, energyCost: -10 },
        description: '光学迷彩隐身装置'
      }
    }
  },
  
  // 战斗装备
  COMBAT_GEAR: {
    category: '战斗装备',
    items: {
      plasma_pistol: {
        name: '等离子手枪',
        basePrice: 800,
        baseStats: { attack: 35, accuracy: 20 },
        description: '紧凑型等离子武器'
      },
      cyber_armor: {
        name: '赛博护甲',
        basePrice: 1500,
        baseStats: { defense: 40, mobility: -5 },
        description: '轻量化防护装甲'
      },
      neural_shield: {
        name: '神经盾牌',
        basePrice: 1000,
        baseStats: { hackResist: 50, mentalDefense: 30 },
        description: '防护黑客入侵的神经屏障'
      }
    }
  },
  
  // 消耗品
  CONSUMABLES: {
    category: '消耗品',
    items: {
      energy_drink: {
        name: '能量饮料',
        basePrice: 50,
        baseStats: { energyRestore: 20 },
        description: '快速恢复体力的合成饮料'
      },
      health_stim: {
        name: '治疗针剂',
        basePrice: 100,
        baseStats: { healthRestore: 50 },
        description: '纳米医疗修复针剂'
      },
      hack_chip: {
        name: '黑客芯片',
        basePrice: 200,
        baseStats: { hackPower: 30 },
        description: '临时提升黑客能力的芯片'
      }
    }
  }
};

// 材料掉落表
const DROP_MATERIALS = {
  credits: { name: '信用点', baseValue: 10, rarity: 0.8 },
  street_parts: { name: '街头零件', baseValue: 25, rarity: 0.6 },
  gang_intel: { name: '帮派情报', baseValue: 100, rarity: 0.2 },
  bio_materials: { name: '生物材料', baseValue: 40, rarity: 0.5 },
  cyber_cores: { name: '赛博核心', baseValue: 150, rarity: 0.3 },
  rare_meat: { name: '稀有肉类', baseValue: 80, rarity: 0.4 },
  tech_chips: { name: '科技芯片', baseValue: 200, rarity: 0.3 },
  security_codes: { name: '安全代码', baseValue: 300, rarity: 0.1 },
  ai_cores: { name: 'AI核心', baseValue: 500, rarity: 0.05 }
};

// 经济系统配置
const ECONOMY_CONFIG = {
  // 基础价格波动
  priceFluctuation: {
    min: 0.8,  // 最低80%
    max: 1.3   // 最高130%
  },
  
  // 品质价格倍数
  qualityPriceMultiplier: {
    COMMON: 1.0,
    UNCOMMON: 1.8,
    RARE: 3.5,
    EPIC: 7.0,
    LEGENDARY: 15.0,
    MYTHIC: 30.0
  },
  
  // 商店类型
  shopTypes: {
    COOKING_SHOP: {
      name: '赛博厨具店',
      categories: ['COOKING_TOOLS', 'CONSUMABLES'],
      markup: 1.2  // 20%加价
    },
    VEHICLE_SHOP: {
      name: '悬浮车改装店',
      categories: ['VEHICLE_PARTS'],
      markup: 1.3  // 30%加价
    },
    BLACK_MARKET: {
      name: '黑市',
      categories: ['COMBAT_GEAR', 'CONSUMABLES'],
      markup: 1.5  // 50%加价，但有稀有物品
    },
    GENERAL_STORE: {
      name: '综合商店',
      categories: ['CONSUMABLES'],
      markup: 1.1  // 10%加价
    }
  }
};

// 生成随机物品
function generateRandomItem(itemKey, category, quality = null) {
  const itemData = ITEM_TYPES[category].items[itemKey];
  const selectedQuality = quality || getRandomQuality();
  const qualityData = ITEM_QUALITY[selectedQuality];
  
  // 计算属性
  const stats = {};
  for (const [stat, value] of Object.entries(itemData.baseStats)) {
    stats[stat] = Math.round(value * qualityData.multiplier);
  }
  
  // 计算价格
  const basePrice = itemData.basePrice;
  const qualityMultiplier = ECONOMY_CONFIG.qualityPriceMultiplier[selectedQuality];
  const fluctuation = Math.random() * (ECONOMY_CONFIG.priceFluctuation.max - ECONOMY_CONFIG.priceFluctuation.min) + ECONOMY_CONFIG.priceFluctuation.min;
  const finalPrice = Math.round(basePrice * qualityMultiplier * fluctuation);
  
  return {
    id: `${itemKey}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: `${qualityData.prefix}${itemData.name}`,
    category: ITEM_TYPES[category].category,
    quality: selectedQuality,
    qualityData: qualityData,
    stats: stats,
    price: finalPrice,
    description: itemData.description,
    baseItem: itemKey
  };
}

// 随机品质生成
function getRandomQuality() {
  const rand = Math.random();
  if (rand < 0.50) return 'COMMON';      // 50%
  if (rand < 0.75) return 'UNCOMMON';    // 25%
  if (rand < 0.90) return 'RARE';        // 15%
  if (rand < 0.97) return 'EPIC';        // 7%
  if (rand < 0.995) return 'LEGENDARY';  // 2.5%
  return 'MYTHIC';                       // 0.5%
}

// 生成怪物
function generateMonster(type, level = null) {
  const monsterType = MONSTER_TYPES[type];
  const variant = level ? 
    monsterType.variants.find(v => v.level === level) || monsterType.variants[0] :
    monsterType.variants[Math.floor(Math.random() * monsterType.variants.length)];
  
  return {
    id: `monster_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: variant.name,
    type: type,
    level: variant.level,
    hp: Math.round(monsterType.baseHp * variant.multiplier),
    maxHp: Math.round(monsterType.baseHp * variant.multiplier),
    attack: Math.round(monsterType.baseAttack * variant.multiplier),
    defense: Math.round(monsterType.baseDefense * variant.multiplier),
    dropTable: monsterType.dropTable,
    rewards: {
      exp: variant.level * 10,
      credits: Math.round(variant.level * 25 * variant.multiplier)
    }
  };
}

// 计算掉落物品
function calculateDrops(monster) {
  const drops = [];
  
  // 必定掉落信用点
  drops.push({
    type: 'credits',
    amount: monster.rewards.credits + Math.floor(Math.random() * monster.rewards.credits * 0.5)
  });
  
  // 随机掉落材料
  monster.dropTable.forEach(materialKey => {
    const material = DROP_MATERIALS[materialKey];
    if (Math.random() < material.rarity) {
      drops.push({
        type: 'material',
        item: materialKey,
        name: material.name,
        value: material.baseValue,
        amount: Math.floor(Math.random() * 3) + 1
      });
    }
  });
  
  // 小概率掉落装备
  if (Math.random() < 0.1) { // 10%概率掉落装备
    const categories = Object.keys(ITEM_TYPES);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const items = Object.keys(ITEM_TYPES[randomCategory].items);
    const randomItem = items[Math.floor(Math.random() * items.length)];
    
    drops.push({
      type: 'equipment',
      item: generateRandomItem(randomItem, randomCategory)
    });
  }
  
  return drops;
}

module.exports = {
  ITEM_QUALITY,
  MONSTER_TYPES,
  ITEM_TYPES,
  DROP_MATERIALS,
  ECONOMY_CONFIG,
  generateRandomItem,
  generateMonster,
  calculateDrops,
  getRandomQuality
};