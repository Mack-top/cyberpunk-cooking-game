// 菜谱相关类型定义
export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: Ingredient[];
  steps: CookingStep[];
  difficulty: '简单' | '中等' | '困难' | '专家';
  cookingTime: number; // 分钟
  servings: number;
  nutritionInfo: NutritionInfo;
  cyberEnhancements: CyberEnhancement[];
  unlockLevel: number;
  reputation: number;
  icon: string;
}

export interface CookingStep {
  id: string;
  order: number;
  description: string;
  duration: number; // 秒
  requiredEquipment?: string[];
  tips: string[];
  critical: boolean; // 是否关键步骤
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins: VitaminInfo[];
}

export interface VitaminInfo {
  name: string;
  amount: number;
  unit: string;
}

export interface CyberEnhancement {
  id: string;
  name: string;
  description: string;
  effect: string;
  cost: number;
  unlockLevel: number;
}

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
    freshness: number;
    texture: number;
    aroma: number;
  };
  flavorProfile: {
    sweet: number;
    sour: number;
    salty: number;
    bitter: number;
    umami: number;
    spicy: number;
  };
  compatibilityTags: string[];
  cyberEnhancements: {
    molecularStability: number;
    quantumFlavor: number;
    nanoNutrition: number;
  };
  cookingEffects: string[];
  icon: string;
} 