// 厨具系统 - 赛博朋克风格厨房设备
export interface KitchenEquipment {
  id: string;
  name: string;
  type: "刀具" | "锅具" | "烤具" | "调料器" | "智能设备" | "特殊工具";
  rarity: "普通" | "稀有" | "史诗" | "传说";
  level: number;
  maxLevel: number;
  description: string;
  cyberpunkFeature: string;
  effects: {
    accuracy: number;      // 精确度加成
    speed: number;         // 速度加成
    quality: number;       // 品质加成
    specialBonus?: string; // 特殊加成
  };
  upgradeRequirements: {
    credits: number;
    materials: Array<{
      name: string;
      amount: number;
    }>;
  };
  unlockLevel: number;
  price: number;
  durability: number;
  maxDurability: number;
}

export const KITCHEN_EQUIPMENT: KitchenEquipment[] = [
  // 刀具系列
  {
    id: "cyber_chef_knife",
    name: "赛博主厨刀",
    type: "刀具",
    rarity: "稀有",
    level: 1,
    maxLevel: 10,
    description: "采用纳米碳纤维刀身，永不钝化，切割精度达到分子级别",
    cyberpunkFeature: "智能切割引导系统，实时显示最佳切割路径",
    effects: {
      accuracy: 15,
      speed: 10,
      quality: 8,
      specialBonus: "切菜步骤精确度+20%"
    },
    upgradeRequirements: {
      credits: 500,
      materials: [
        { name: "纳米碳纤维", amount: 2 },
        { name: "智能芯片", amount: 1 }
      ]
    },
    unlockLevel: 3,
    price: 1200,
    durability: 100,
    maxDurability: 100
  },

  {
    id: "quantum_santoku",
    name: "量子三德刀",
    type: "刀具",
    rarity: "史诗",
    level: 1,
    maxLevel: 15,
    description: "运用量子技术制造，可以同时处理多种食材",
    cyberpunkFeature: "量子叠加切割，一刀多用，效率翻倍",
    effects: {
      accuracy: 25,
      speed: 20,
      quality: 15,
      specialBonus: "可同时处理3种不同食材"
    },
    upgradeRequirements: {
      credits: 1500,
      materials: [
        { name: "量子处理器", amount: 1 },
        { name: "等离子钢材", amount: 3 }
      ]
    },
    unlockLevel: 8,
    price: 3500,
    durability: 150,
    maxDurability: 150
  },

  // 锅具系列
  {
    id: "plasma_wok",
    name: "等离子炒锅",
    type: "锅具",
    rarity: "稀有",
    level: 1,
    maxLevel: 12,
    description: "使用等离子加热技术，温度控制精确到0.1度",
    cyberpunkFeature: "智能温控系统，自动调节火候，防止烧焦",
    effects: {
      accuracy: 20,
      speed: 15,
      quality: 12,
      specialBonus: "火候步骤容错率+30%"
    },
    upgradeRequirements: {
      credits: 800,
      materials: [
        { name: "等离子发生器", amount: 1 },
        { name: "智能温控器", amount: 2 }
      ]
    },
    unlockLevel: 5,
    price: 2000,
    durability: 120,
    maxDurability: 120
  },

  {
    id: "molecular_pressure_cooker",
    name: "分子压力锅",
    type: "锅具",
    rarity: "史诗",
    level: 1,
    maxLevel: 20,
    description: "分子级别的压力控制，可以改变食材的分子结构",
    cyberpunkFeature: "分子重组技术，创造全新口感和营养结构",
    effects: {
      accuracy: 30,
      speed: 25,
      quality: 20,
      specialBonus: "解锁特殊分子料理技法"
    },
    upgradeRequirements: {
      credits: 2500,
      materials: [
        { name: "分子操控器", amount: 1 },
        { name: "高压合金", amount: 4 }
      ]
    },
    unlockLevel: 12,
    price: 6000,
    durability: 200,
    maxDurability: 200
  },

  // 调料器系列
  {
    id: "nano_spice_dispenser",
    name: "纳米调料分配器",
    type: "调料器",
    rarity: "稀有",
    level: 1,
    maxLevel: 8,
    description: "精确到纳米级的调料分配，确保每一粒调料都恰到好处",
    cyberpunkFeature: "AI味觉分析系统，自动调配最佳口味比例",
    effects: {
      accuracy: 25,
      speed: 8,
      quality: 18,
      specialBonus: "调味步骤精确度+35%"
    },
    upgradeRequirements: {
      credits: 600,
      materials: [
        { name: "纳米分配器", amount: 2 },
        { name: "味觉传感器", amount: 1 }
      ]
    },
    unlockLevel: 4,
    price: 1500,
    durability: 80,
    maxDurability: 80
  },

  // 智能设备系列
  {
    id: "holographic_recipe_projector",
    name: "全息菜谱投影仪",
    type: "智能设备",
    rarity: "史诗",
    level: 1,
    maxLevel: 10,
    description: "投影3D烹饪指导，实时显示每个步骤的最佳操作方式",
    cyberpunkFeature: "AR增强现实指导，手把手教学模式",
    effects: {
      accuracy: 20,
      speed: 30,
      quality: 15,
      specialBonus: "所有步骤容错率+25%"
    },
    upgradeRequirements: {
      credits: 2000,
      materials: [
        { name: "全息投影器", amount: 1 },
        { name: "AR处理芯片", amount: 2 }
      ]
    },
    unlockLevel: 10,
    price: 4500,
    durability: 100,
    maxDurability: 100
  },

  {
    id: "ai_sous_chef_assistant",
    name: "AI副厨助手",
    type: "智能设备",
    rarity: "传说",
    level: 1,
    maxLevel: 25,
    description: "终极烹饪助手，拥有世界顶级厨师的所有技能和经验",
    cyberpunkFeature: "集成全球美食数据库，实时学习和优化烹饪技巧",
    effects: {
      accuracy: 40,
      speed: 35,
      quality: 30,
      specialBonus: "解锁所有高级烹饪技法，失败率-50%"
    },
    upgradeRequirements: {
      credits: 5000,
      materials: [
        { name: "超级AI芯片", amount: 1 },
        { name: "量子存储器", amount: 3 },
        { name: "神经网络模块", amount: 2 }
      ]
    },
    unlockLevel: 20,
    price: 15000,
    durability: 300,
    maxDurability: 300
  },

  // 特殊工具系列
  {
    id: "time_dilation_timer",
    name: "时间膨胀计时器",
    type: "特殊工具",
    rarity: "传说",
    level: 1,
    maxLevel: 15,
    description: "操控时间流速，在关键时刻放慢时间，提高操作精确度",
    cyberpunkFeature: "局部时空扭曲技术，关键时刻时间减速50%",
    effects: {
      accuracy: 50,
      speed: -10,
      quality: 25,
      specialBonus: "紧急时刻自动触发时间减速"
    },
    upgradeRequirements: {
      credits: 8000,
      materials: [
        { name: "时空晶体", amount: 1 },
        { name: "量子稳定器", amount: 2 }
      ]
    },
    unlockLevel: 25,
    price: 20000,
    durability: 50,
    maxDurability: 50
  }
];

// 升级材料数据
export interface UpgradeMaterial {
  id: string;
  name: string;
  description: string;
  rarity: "普通" | "稀有" | "史诗" | "传说";
  sources: string[];
  price: number;
}

export const UPGRADE_MATERIALS: UpgradeMaterial[] = [
  {
    id: "nano_carbon_fiber",
    name: "纳米碳纤维",
    description: "超强韧性的纳米材料，用于制造高级刀具",
    rarity: "稀有",
    sources: ["科技商店", "完成高难度菜谱", "每日任务奖励"],
    price: 200
  },
  {
    id: "smart_chip",
    name: "智能芯片",
    description: "集成AI功能的微型芯片，提升设备智能化程度",
    rarity: "稀有",
    sources: ["黑市", "击败Boss", "特殊事件"],
    price: 300
  },
  {
    id: "quantum_processor",
    name: "量子处理器",
    description: "运用量子计算技术的超级处理器",
    rarity: "史诗",
    sources: ["企业渗透副本", "传说级菜谱奖励"],
    price: 800
  },
  {
    id: "plasma_steel",
    name: "等离子钢材",
    description: "经过等离子处理的超级合金",
    rarity: "史诗",
    sources: ["工业区探索", "Boss战奖励"],
    price: 500
  },
  {
    id: "spacetime_crystal",
    name: "时空晶体",
    description: "传说中能够操控时空的神秘晶体",
    rarity: "传说",
    sources: ["终极Boss", "传说级成就"],
    price: 5000
  }
];

// 厨具套装系统
export interface EquipmentSet {
  id: string;
  name: string;
  description: string;
  equipmentIds: string[];
  setBonuses: Array<{
    requiredPieces: number;
    bonus: string;
    effects: {
      accuracy?: number;
      speed?: number;
      quality?: number;
      specialBonus?: string;
    };
  }>;
}

export const EQUIPMENT_SETS: EquipmentSet[] = [
  {
    id: "cyber_chef_master_set",
    name: "赛博主厨大师套装",
    description: "专业厨师的终极装备组合",
    equipmentIds: ["cyber_chef_knife", "plasma_wok", "nano_spice_dispenser"],
    setBonuses: [
      {
        requiredPieces: 2,
        bonus: "烹饪速度+20%",
        effects: { speed: 20 }
      },
      {
        requiredPieces: 3,
        bonus: "所有菜谱品质+1级，解锁特殊烹饪动画",
        effects: { quality: 25, specialBonus: "品质等级提升" }
      }
    ]
  },
  {
    id: "quantum_master_set",
    name: "量子料理大师套装",
    description: "掌控分子级烹饪的终极套装",
    equipmentIds: ["quantum_santoku", "molecular_pressure_cooker", "ai_sous_chef_assistant"],
    setBonuses: [
      {
        requiredPieces: 2,
        bonus: "解锁量子烹饪技法",
        effects: { accuracy: 30, specialBonus: "量子技法解锁" }
      },
      {
        requiredPieces: 3,
        bonus: "成为传说级厨师，所有属性+50%",
        effects: { accuracy: 50, speed: 50, quality: 50, specialBonus: "传说厨师称号" }
      }
    ]
  }
];

// 工具函数
export const getEquipmentByType = (type: string) => {
  return KITCHEN_EQUIPMENT.filter(equipment => equipment.type === type);
};

export const getEquipmentByRarity = (rarity: string) => {
  return KITCHEN_EQUIPMENT.filter(equipment => equipment.rarity === rarity);
};

export const calculateTotalEffects = (equippedItems: KitchenEquipment[]) => {
  return equippedItems.reduce((total, item) => ({
    accuracy: total.accuracy + item.effects.accuracy,
    speed: total.speed + item.effects.speed,
    quality: total.quality + item.effects.quality
  }), { accuracy: 0, speed: 0, quality: 0 });
};

export const checkSetBonuses = (equippedItems: KitchenEquipment[]) => {
  const activeBonuses: any[] = [];
  
  EQUIPMENT_SETS.forEach(set => {
    const equippedFromSet = equippedItems.filter(item => 
      set.equipmentIds.includes(item.id)
    ).length;
    
    set.setBonuses.forEach(bonus => {
      if (equippedFromSet >= bonus.requiredPieces) {
        activeBonuses.push({
          setName: set.name,
          bonus: bonus.bonus,
          effects: bonus.effects
        });
      }
    });
  });
  
  return activeBonuses;
};