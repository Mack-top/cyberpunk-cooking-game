// 厨房设备系统 - 赛博朋克厨房装备
export interface Equipment {
  id: string;
  name: string;
  cyberName: string;
  category: "刀具" | "锅具" | "调料器" | "加工设备" | "智能设备" | "特殊装备";
  rarity: "普通" | "稀有" | "史诗" | "传说" | "神话";
  level: number;
  maxLevel: number;
  basePrice: number;
  upgradeCost: number;
  effects: {
    accuracyBonus: number;      // 精确度加成
    speedBonus: number;         // 速度加成
    qualityBonus: number;       // 品质加成
    specialEffect?: string;     // 特殊效果
  };
  requirements: {
    playerLevel: number;
    prerequisiteEquipment?: string[];
    materials?: Array<{
      name: string;
      amount: number;
    }>;
  };
  durability: {
    current: number;
    max: number;
    repairCost: number;
  };
  cyberEnhancements: {
    aiAssistance: number;       // AI辅助等级
    quantumStability: number;   // 量子稳定性
    nanoTechnology: number;     // 纳米技术等级
  };
  description: string;
  icon: string;
  visualEffects: string[];     // 视觉特效
}

export const KITCHEN_EQUIPMENT: Equipment[] = [
  // 刀具类
  {
    id: "basic_cyber_knife",
    name: "基础赛博刀",
    cyberName: "Cyber Blade α-1",
    category: "刀具",
    rarity: "普通",
    level: 1,
    maxLevel: 10,
    basePrice: 500,
    upgradeCost: 100,
    effects: {
      accuracyBonus: 5,
      speedBonus: 3,
      qualityBonus: 2
    },
    requirements: {
      playerLevel: 1
    },
    durability: {
      current: 100,
      max: 100,
      repairCost: 50
    },
    cyberEnhancements: {
      aiAssistance: 1,
      quantumStability: 2,
      nanoTechnology: 1
    },
    description: "入门级的赛博刀具，配备基础的AI辅助切割系统",
    icon: "🔪",
    visualEffects: ["蓝色光刃", "切割轨迹"]
  },

  {
    id: "quantum_precision_blade",
    name: "量子精密刀",
    cyberName: "Quantum Precision Blade Ω",
    category: "刀具",
    rarity: "传说",
    level: 1,
    maxLevel: 20,
    basePrice: 5000,
    upgradeCost: 800,
    effects: {
      accuracyBonus: 25,
      speedBonus: 15,
      qualityBonus: 20,
      specialEffect: "量子切割：切菜步骤自动达到完美精度"
    },
    requirements: {
      playerLevel: 15,
      prerequisiteEquipment: ["basic_cyber_knife"],
      materials: [
        { name: "量子晶体", amount: 3 },
        { name: "纳米钢材", amount: 5 }
      ]
    },
    durability: {
      current: 200,
      max: 200,
      repairCost: 300
    },
    cyberEnhancements: {
      aiAssistance: 8,
      quantumStability: 9,
      nanoTechnology: 7
    },
    description: "使用量子技术的顶级刀具，能够在分子层面进行精确切割",
    icon: "⚔️",
    visualEffects: ["量子光环", "分子切割效果", "时空扭曲"]
  },

  // 锅具类
  {
    id: "nano_cooking_pot",
    name: "纳米烹饪锅",
    cyberName: "Nano Cooking Vessel β-3",
    category: "锅具",
    rarity: "稀有",
    level: 1,
    maxLevel: 15,
    basePrice: 1200,
    upgradeCost: 200,
    effects: {
      accuracyBonus: 8,
      speedBonus: 12,
      qualityBonus: 15,
      specialEffect: "温度自动调节：火候步骤容错率+50%"
    },
    requirements: {
      playerLevel: 5
    },
    durability: {
      current: 150,
      max: 150,
      repairCost: 120
    },
    cyberEnhancements: {
      aiAssistance: 4,
      quantumStability: 5,
      nanoTechnology: 6
    },
    description: "配备纳米温控系统的智能烹饪锅，能够精确控制温度",
    icon: "🍲",
    visualEffects: ["温度显示", "纳米粒子", "热量可视化"]
  },

  // 调料器类
  {
    id: "precision_seasoner",
    name: "精密调料器",
    cyberName: "Precision Seasoning Unit",
    category: "调料器",
    rarity: "史诗",
    level: 1,
    maxLevel: 12,
    basePrice: 2500,
    upgradeCost: 400,
    effects: {
      accuracyBonus: 20,
      speedBonus: 8,
      qualityBonus: 18,
      specialEffect: "分子调味：调味步骤品质+30%"
    },
    requirements: {
      playerLevel: 10,
      materials: [
        { name: "精密传感器", amount: 2 },
        { name: "调料数据库", amount: 1 }
      ]
    },
    durability: {
      current: 120,
      max: 120,
      repairCost: 200
    },
    cyberEnhancements: {
      aiAssistance: 7,
      quantumStability: 6,
      nanoTechnology: 8
    },
    description: "能够在分子层面精确控制调料分配的高科技设备",
    icon: "🧂",
    visualEffects: ["分子流", "调料光谱", "精度指示器"]
  },

  // 智能设备类
  {
    id: "ai_cooking_assistant",
    name: "AI烹饪助手",
    cyberName: "AI Culinary Assistant v3.0",
    category: "智能设备",
    rarity: "史诗",
    level: 1,
    maxLevel: 25,
    basePrice: 8000,
    upgradeCost: 1000,
    effects: {
      accuracyBonus: 15,
      speedBonus: 20,
      qualityBonus: 25,
      specialEffect: "智能预测：提前显示最佳操作时机"
    },
    requirements: {
      playerLevel: 12,
      materials: [
        { name: "AI核心芯片", amount: 1 },
        { name: "学习数据库", amount: 3 }
      ]
    },
    durability: {
      current: 300,
      max: 300,
      repairCost: 500
    },
    cyberEnhancements: {
      aiAssistance: 10,
      quantumStability: 7,
      nanoTechnology: 6
    },
    description: "配备先进AI的烹饪助手，能够实时分析和指导烹饪过程",
    icon: "🤖",
    visualEffects: ["全息投影", "数据流", "AI界面", "预测轨迹"]
  },

  // 特殊装备类
  {
    id: "reality_distortion_cooker",
    name: "现实扭曲烹饪器",
    cyberName: "Reality Distortion Culinary Device",
    category: "特殊装备",
    rarity: "神话",
    level: 1,
    maxLevel: 50,
    basePrice: 50000,
    upgradeCost: 5000,
    effects: {
      accuracyBonus: 50,
      speedBonus: 40,
      qualityBonus: 60,
      specialEffect: "现实操控：可以违反物理法则进行烹饪"
    },
    requirements: {
      playerLevel: 30,
      prerequisiteEquipment: ["quantum_precision_blade", "ai_cooking_assistant"],
      materials: [
        { name: "现实碎片", amount: 1 },
        { name: "虚空精华", amount: 5 },
        { name: "时空稳定器", amount: 3 }
      ]
    },
    durability: {
      current: 1000,
      max: 1000,
      repairCost: 2000
    },
    cyberEnhancements: {
      aiAssistance: 15,
      quantumStability: 15,
      nanoTechnology: 15
    },
    description: "传说中的终极烹饪设备，能够操控现实本身来创造完美料理",
    icon: "✨",
    visualEffects: ["现实扭曲", "时空裂缝", "维度光芒", "物理法则破碎"]
  }
];

// 设备升级材料
export const UPGRADE_MATERIALS = {
  "量子晶体": { price: 1000, rarity: "传说", description: "蕴含量子能量的神秘晶体" },
  "纳米钢材": { price: 500, rarity: "史诗", description: "纳米技术强化的超级钢材" },
  "精密传感器": { price: 800, rarity: "稀有", description: "能够检测分子级变化的传感器" },
  "调料数据库": { price: 1200, rarity: "史诗", description: "包含全宇宙调料信息的数据库" },
  "AI核心芯片": { price: 3000, rarity: "传说", description: "高级人工智能的核心处理器" },
  "学习数据库": { price: 600, rarity: "稀有", description: "包含大量烹饪经验的学习数据" },
  "现实碎片": { price: 10000, rarity: "神话", description: "现实本身的碎片，极其稀有" },
  "时空稳定器": { price: 2000, rarity: "传说", description: "维持时空稳定的高科技装置" }
};

// 计算设备总加成
export const calculateEquipmentBonus = (equippedItems: Equipment[]) => {
  return equippedItems.reduce((total, equipment) => {
    const levelMultiplier = 1 + (equipment.level - 1) * 0.1;
    const durabilityMultiplier = equipment.durability.current / equipment.durability.max;
    
    return {
      accuracy: total.accuracy + equipment.effects.accuracyBonus * levelMultiplier * durabilityMultiplier,
      speed: total.speed + equipment.effects.speedBonus * levelMultiplier * durabilityMultiplier,
      quality: total.quality + equipment.effects.qualityBonus * levelMultiplier * durabilityMultiplier
    };
  }, { accuracy: 0, speed: 0, quality: 0 });
};

// 设备升级函数
export const upgradeEquipment = (equipment: Equipment, playerCredits: number, playerMaterials: Record<string, number>) => {
  if (equipment.level >= equipment.maxLevel) {
    return { success: false, message: "设备已达到最高等级" };
  }
  
  const upgradeCost = equipment.upgradeCost * equipment.level;
  
  if (playerCredits < upgradeCost) {
    return { success: false, message: "信用点不足" };
  }
  
  // 检查材料需求
  if (equipment.requirements.materials) {
    for (const material of equipment.requirements.materials) {
      if (!playerMaterials[material.name] || playerMaterials[material.name] < material.amount) {
        return { success: false, message: `缺少材料: ${material.name}` };
      }
    }
  }
  
  // 执行升级
  const upgradedEquipment = {
    ...equipment,
    level: equipment.level + 1,
    effects: {
      ...equipment.effects,
      accuracyBonus: equipment.effects.accuracyBonus * 1.1,
      speedBonus: equipment.effects.speedBonus * 1.1,
      qualityBonus: equipment.effects.qualityBonus * 1.1
    }
  };
  
  return { 
    success: true, 
    equipment: upgradedEquipment, 
    cost: upgradeCost,
    message: "升级成功！" 
  };
};

// 设备维修函数
export const repairEquipment = (equipment: Equipment, playerCredits: number) => {
  if (equipment.durability.current >= equipment.durability.max) {
    return { success: false, message: "设备无需维修" };
  }
  
  const repairCost = equipment.durability.repairCost;
  
  if (playerCredits < repairCost) {
    return { success: false, message: "信用点不足" };
  }
  
  const repairedEquipment = {
    ...equipment,
    durability: {
      ...equipment.durability,
      current: equipment.durability.max
    }
  };
  
  return {
    success: true,
    equipment: repairedEquipment,
    cost: repairCost,
    message: "维修完成！"
  };
};

// 根据分类获取设备
export const getEquipmentByCategory = (category: string) => {
  return KITCHEN_EQUIPMENT.filter(eq => eq.category === category);
};

// 根据稀有度获取设备
export const getEquipmentByRarity = (rarity: string) => {
  return KITCHEN_EQUIPMENT.filter(eq => eq.rarity === rarity);
};

// 根据等级获取可用设备
export const getAvailableEquipment = (playerLevel: number) => {
  return KITCHEN_EQUIPMENT.filter(eq => eq.requirements.playerLevel <= playerLevel);
};

// 检查设备购买条件
export const canPurchaseEquipment = (
  equipment: Equipment, 
  playerLevel: number, 
  playerCredits: number,
  ownedEquipment: string[],
  playerMaterials: Record<string, number>
) => {
  // 检查等级要求
  if (playerLevel < equipment.requirements.playerLevel) {
    return { canPurchase: false, reason: `需要达到 ${equipment.requirements.playerLevel} 级` };
  }
  
  // 检查信用点
  if (playerCredits < equipment.basePrice) {
    return { canPurchase: false, reason: "信用点不足" };
  }
  
  // 检查前置设备
  if (equipment.requirements.prerequisiteEquipment) {
    for (const prereq of equipment.requirements.prerequisiteEquipment) {
      if (!ownedEquipment.includes(prereq)) {
        const prereqEquipment = KITCHEN_EQUIPMENT.find(eq => eq.id === prereq);
        return { 
          canPurchase: false, 
          reason: `需要先购买: ${prereqEquipment?.name || prereq}` 
        };
      }
    }
  }
  
  // 检查材料需求
  if (equipment.requirements.materials) {
    for (const material of equipment.requirements.materials) {
      if (!playerMaterials[material.name] || playerMaterials[material.name] < material.amount) {
        return { 
          canPurchase: false, 
          reason: `缺少材料: ${material.name} x${material.amount}` 
        };
      }
    }
  }
  
  return { canPurchase: true, reason: "" };
};

// 设备效果描述
export const getEquipmentEffectDescription = (equipment: Equipment) => {
  const effects = [];
  
  if (equipment.effects.accuracyBonus > 0) {
    effects.push(`精确度 +${equipment.effects.accuracyBonus}%`);
  }
  
  if (equipment.effects.speedBonus > 0) {
    effects.push(`速度 +${equipment.effects.speedBonus}%`);
  }
  
  if (equipment.effects.qualityBonus > 0) {
    effects.push(`品质 +${equipment.effects.qualityBonus}%`);
  }
  
  if (equipment.effects.specialEffect) {
    effects.push(`特殊效果: ${equipment.effects.specialEffect}`);
  }
  
  return effects;
};

// 推荐设备升级
export const recommendEquipmentUpgrades = (
  ownedEquipment: Equipment[], 
  playerLevel: number, 
  playerCredits: number
) => {
  const recommendations = ownedEquipment
    .filter(eq => eq.level < eq.maxLevel && eq.level < playerLevel)
    .map(eq => {
      const upgradeCost = eq.upgradeCost * eq.level;
      const costEfficiency = (eq.effects.accuracyBonus + eq.effects.speedBonus + eq.effects.qualityBonus) / upgradeCost;
      
      return {
        equipment: eq,
        priority: costEfficiency,
        affordable: playerCredits >= upgradeCost
      };
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3);
  
  return recommendations;
};

// 设备套装效果
export const EQUIPMENT_SETS = {
  "基础厨师套装": {
    items: ["basic_cyber_knife", "nano_cooking_pot"],
    bonus: { accuracy: 10, speed: 5, quality: 8 },
    description: "基础厨师的标准配置"
  },
  "专业厨师套装": {
    items: ["quantum_precision_blade", "precision_seasoner", "ai_cooking_assistant"],
    bonus: { accuracy: 25, speed: 20, quality: 30 },
    description: "专业厨师的高级装备组合"
  },
  "传说大师套装": {
    items: ["quantum_precision_blade", "precision_seasoner", "ai_cooking_assistant", "reality_distortion_cooker"],
    bonus: { accuracy: 50, speed: 40, quality: 60 },
    description: "传说级大师的终极装备"
  }
};

// 检查套装效果
export const checkSetBonus = (ownedEquipment: string[]) => {
  const activeSets = [];
  
  for (const [setName, setData] of Object.entries(EQUIPMENT_SETS)) {
    const hasAllItems = setData.items.every(item => ownedEquipment.includes(item));
    if (hasAllItems) {
      activeSets.push({
        name: setName,
        bonus: setData.bonus,
        description: setData.description
      });
    }
  }
  
  return activeSets;
};