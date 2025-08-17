// 食材系统 - 赛博朋克烹饪食材数据库
export interface Ingredient {
  id: string;
  name: string;
  cyberName: string;
  category: "蛋白质" | "碳水化合物" | "蔬菜" | "调料" | "特殊食材";
  rarity: "普通" | "稀有" | "史诗" | "传说" | "神话";
  nutritionValue: number;
  basePrice: number;
  description: string;
  attributes: {
    freshness: number;      // 新鲜度 0-100
    texture: number;        // 口感 0-100
    aroma: number;          // 香味 0-100
  };
  flavorProfile: {
    sweet: number;          // 甜味 0-10
    sour: number;           // 酸味 0-10
    salty: number;          // 咸味 0-10
    bitter: number;         // 苦味 0-10
    umami: number;          // 鲜味 0-10
    spicy: number;          // 辣味 0-10
  };
  compatibilityTags: string[];
  cyberEnhancements: {
    molecularStability: number;  // 分子稳定性 0-10
    quantumFlavor: number;       // 量子风味 0-10
    nanoNutrition: number;       // 纳米营养 0-10
  };
  cookingEffects: string[];
  icon: string;
}

export const INGREDIENTS: Ingredient[] = [
  // 蛋白质类
  {
    id: "cyber_beef",
    name: "赛博牛肉",
    cyberName: "Cyber Beef α-7",
    category: "蛋白质",
    rarity: "稀有",
    nutritionValue: 85,
    basePrice: 120,
    description: "经过基因改造的高蛋白牛肉，富含纳米营养素",
    attributes: { freshness: 95, texture: 88, aroma: 92 },
    flavorProfile: { sweet: 2, sour: 1, salty: 3, bitter: 1, umami: 8, spicy: 0 },
    compatibilityTags: ["高蛋白", "鲜味", "肉类"],
    cyberEnhancements: { molecularStability: 7, quantumFlavor: 6, nanoNutrition: 8 },
    cookingEffects: ["增加蛋白质含量", "提升鲜味"],
    icon: "🥩"
  },

  {
    id: "nano_chicken",
    name: "纳米鸡肉",
    cyberName: "Nano Chicken β-3",
    category: "蛋白质",
    rarity: "普通",
    nutritionValue: 75,
    basePrice: 80,
    description: "注入纳米技术的鸡肉，口感更加嫩滑",
    attributes: { freshness: 90, texture: 85, aroma: 80 },
    flavorProfile: { sweet: 3, sour: 1, salty: 2, bitter: 0, umami: 6, spicy: 0 },
    compatibilityTags: ["嫩滑", "清淡", "易消化"],
    cyberEnhancements: { molecularStability: 5, quantumFlavor: 4, nanoNutrition: 6 },
    cookingEffects: ["提升口感", "易于烹饪"],
    icon: "🍗"
  },

  // 蔬菜类
  {
    id: "cyber_tomato",
    name: "赛博番茄",
    cyberName: "Cyber Tomato γ-2",
    category: "蔬菜",
    rarity: "普通",
    nutritionValue: 60,
    basePrice: 30,
    description: "基因优化的番茄，酸甜平衡完美",
    attributes: { freshness: 88, texture: 75, aroma: 85 },
    flavorProfile: { sweet: 6, sour: 5, salty: 1, bitter: 0, umami: 3, spicy: 0 },
    compatibilityTags: ["酸甜", "多汁", "维生素"],
    cyberEnhancements: { molecularStability: 4, quantumFlavor: 5, nanoNutrition: 5 },
    cookingEffects: ["增加酸味", "提供维生素"],
    icon: "🍅"
  },

  {
    id: "quantum_mushroom",
    name: "量子蘑菇",
    cyberName: "Quantum Mushroom Ω",
    category: "蔬菜",
    rarity: "传说",
    nutritionValue: 95,
    basePrice: 500,
    description: "存在于量子态的神秘蘑菇，具有独特的鲜味",
    attributes: { freshness: 100, texture: 95, aroma: 98 },
    flavorProfile: { sweet: 2, sour: 1, salty: 2, bitter: 3, umami: 9, spicy: 0 },
    compatibilityTags: ["量子", "鲜味", "稀有"],
    cyberEnhancements: { molecularStability: 10, quantumFlavor: 10, nanoNutrition: 9 },
    cookingEffects: ["极大提升鲜味", "量子风味增强"],
    icon: "🍄"
  },

  // 调料类
  {
    id: "nano_salt",
    name: "纳米盐",
    cyberName: "Nano Salt Crystal",
    category: "调料",
    rarity: "普通",
    nutritionValue: 20,
    basePrice: 15,
    description: "纳米级别的精制盐，溶解性极佳",
    attributes: { freshness: 100, texture: 90, aroma: 30 },
    flavorProfile: { sweet: 0, sour: 0, salty: 10, bitter: 0, umami: 1, spicy: 0 },
    compatibilityTags: ["调味", "溶解性", "基础"],
    cyberEnhancements: { molecularStability: 8, quantumFlavor: 3, nanoNutrition: 2 },
    cookingEffects: ["增强咸味", "提升其他味道"],
    icon: "🧂"
  },

  // 碳水化合物类
  {
    id: "cyber_noodles",
    name: "赛博面条",
    cyberName: "Cyber Noodles δ-5",
    category: "碳水化合物",
    rarity: "普通",
    nutritionValue: 70,
    basePrice: 40,
    description: "高科技制作的面条，口感Q弹有嚼劲",
    attributes: { freshness: 85, texture: 92, aroma: 60 },
    flavorProfile: { sweet: 2, sour: 0, salty: 1, bitter: 0, umami: 2, spicy: 0 },
    compatibilityTags: ["Q弹", "主食", "碳水"],
    cyberEnhancements: { molecularStability: 6, quantumFlavor: 3, nanoNutrition: 4 },
    cookingEffects: ["提供能量", "增加饱腹感"],
    icon: "🍜"
  }
];

// 食材协同效应计算
export const calculateIngredientSynergy = (ingredients: Ingredient[]) => {
  if (ingredients.length < 2) {
    return {
      synergyScore: 0,
      positiveEffects: [],
      conflicts: [],
      recommendations: []
    };
  }

  let synergyScore = 0;
  const positiveEffects: string[] = [];
  const conflicts: string[] = [];
  const recommendations: string[] = [];

  // 检查食材兼容性
  for (let i = 0; i < ingredients.length; i++) {
    for (let j = i + 1; j < ingredients.length; j++) {
      const ing1 = ingredients[i];
      const ing2 = ingredients[j];

      // 检查兼容标签
      const commonTags = ing1.compatibilityTags.filter(tag => 
        ing2.compatibilityTags.includes(tag)
      );

      if (commonTags.length > 0) {
        synergyScore += commonTags.length * 0.2;
        positiveEffects.push(`${ing1.name}与${ing2.name}具有${commonTags.join('、')}的共同特性`);
      }

      // 检查风味平衡
      const flavorDiff = Math.abs(
        (ing1.flavorProfile.sweet + ing1.flavorProfile.sour) - 
        (ing2.flavorProfile.sweet + ing2.flavorProfile.sour)
      );

      if (flavorDiff < 3) {
        synergyScore += 0.3;
        positiveEffects.push(`${ing1.name}与${ing2.name}风味平衡良好`);
      } else if (flavorDiff > 7) {
        conflicts.push(`${ing1.name}与${ing2.name}风味冲突较大`);
      }
    }
  }

  // 稀有度加成
  const rareCount = ingredients.filter(ing => 
    ing.rarity === "史诗" || ing.rarity === "传说" || ing.rarity === "神话"
  ).length;
  
  if (rareCount > 0) {
    synergyScore += rareCount * 0.5;
    positiveEffects.push(`使用了${rareCount}种稀有食材，品质提升`);
  }

  return {
    synergyScore: Math.min(10, synergyScore),
    positiveEffects,
    conflicts,
    recommendations
  };
};

// 风味平衡计算
export const calculateFlavorBalance = (ingredients: Ingredient[]) => {
  if (ingredients.length === 0) {
    return {
      flavorProfile: { sweet: 0, sour: 0, salty: 0, bitter: 0, umami: 0, spicy: 0 },
      balanceScore: 0,
      dominantFlavors: [],
      suggestions: []
    };
  }

  // 计算总风味
  const totalFlavor = ingredients.reduce((total, ing) => ({
    sweet: total.sweet + ing.flavorProfile.sweet,
    sour: total.sour + ing.flavorProfile.sour,
    salty: total.salty + ing.flavorProfile.salty,
    bitter: total.bitter + ing.flavorProfile.bitter,
    umami: total.umami + ing.flavorProfile.umami,
    spicy: total.spicy + ing.flavorProfile.spicy
  }), { sweet: 0, sour: 0, salty: 0, bitter: 0, umami: 0, spicy: 0 });

  // 计算平均值
  const avgFlavor = Object.fromEntries(
    Object.entries(totalFlavor).map(([key, value]) => [key, value / ingredients.length])
  );

  // 计算平衡度（标准差的倒数）
  const flavorValues = Object.values(avgFlavor);
  const mean = flavorValues.reduce((sum, val) => sum + val, 0) / flavorValues.length;
  const variance = flavorValues.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / flavorValues.length;
  const balanceScore = Math.max(0, 100 - Math.sqrt(variance) * 10);

  // 找出主导风味
  const dominantFlavors = Object.entries(avgFlavor)
    .filter(([_, value]) => value > mean + 1)
    .map(([flavor, _]) => flavor);

  const suggestions: string[] = [];
  if (balanceScore < 50) {
    suggestions.push("风味不够平衡，考虑调整食材搭配");
  }
  if (dominantFlavors.length > 2) {
    suggestions.push("风味过于复杂，建议减少某些味道强烈的食材");
  }

  return {
    flavorProfile: avgFlavor,
    balanceScore,
    dominantFlavors,
    suggestions
  };
};

// 获取可用食材（根据玩家等级）
export const getAvailableIngredients = (playerLevel: number): Ingredient[] => {
  return INGREDIENTS.filter(ingredient => {
    // 根据稀有度和玩家等级过滤
    switch (ingredient.rarity) {
      case "普通": return true;
      case "稀有": return playerLevel >= 5;
      case "史诗": return playerLevel >= 10;
      case "传说": return playerLevel >= 20;
      case "神话": return playerLevel >= 30;
      default: return true;
    }
  });
};

// 根据类别获取食材
export const getIngredientsByCategory = (category: string): Ingredient[] => {
  return INGREDIENTS.filter(ing => ing.category === category);
};

// 根据稀有度获取食材
export const getIngredientsByRarity = (rarity: string): Ingredient[] => {
  return INGREDIENTS.filter(ing => ing.rarity === rarity);
};

// 食材搜索
export const searchIngredients = (query: string): Ingredient[] => {
  const lowerQuery = query.toLowerCase();
  return INGREDIENTS.filter(ing => 
    ing.name.toLowerCase().includes(lowerQuery) ||
    ing.cyberName.toLowerCase().includes(lowerQuery) ||
    ing.description.toLowerCase().includes(lowerQuery) ||
    ing.compatibilityTags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};