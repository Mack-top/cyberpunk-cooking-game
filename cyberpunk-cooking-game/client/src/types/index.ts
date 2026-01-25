// 游戏核心类型定义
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
  duration: number; // 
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

export interface Player {
  id: string;
  name: string;
  level: number;
  experience: number;
  reputation: number;
  credits: number;
  skills: PlayerSkill[];
  inventory: InventoryItem[];
  unlockedRecipes: string[];
  achievements: Achievement[];
}

export interface PlayerSkill {
  id: string;
  name: string;
  level: number;
  experience: number;
  maxLevel: number;
  description: string;
  effects: SkillEffect[];
}

export interface SkillEffect {
  type: 'cooking_speed' | 'quality_bonus' | 'ingredient_efficiency' | 'reputation_gain';
  value: number;
  description: string;
}

export interface InventoryItem {
  id: string;
  type: 'ingredient' | 'equipment' | 'consumable';
  quantity: number;
  item: Ingredient | Equipment | Consumable;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'knife' | 'pan' | 'oven' | 'blender' | 'special';
  quality: '普通' | '精良' | '稀有' | '史诗' | '传说';
  durability: number;
  maxDurability: number;
  effects: EquipmentEffect[];
  unlockLevel: number;
  cost: number;
}

export interface EquipmentEffect {
  type: 'cooking_speed' | 'quality_bonus' | 'durability_bonus';
  value: number;
  description: string;
}

export interface Consumable {
  id: string;
  name: string;
  description: string;
  effect: string;
  duration: number;
  cost: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockDate?: Date;
  reward?: AchievementReward;
}

export interface AchievementReward {
  type: 'credits' | 'experience' | 'reputation' | 'item';
  value: number;
  itemId?: string;
}

export interface GameState {
  currentScreen: ScreenType;
  player: Player;
  selectedRecipe: Recipe | null;
  gameSettings: GameSettings;
  notifications: Notification[];
}

export type ScreenType =
  | 'main-menu'
  | 'game'
  | 'cooking'
  | 'recipe-selection'
  | 'equipment'
  | 'skills'
  | 'recipe'
  | 'advanced'
  | 'delivery'
  | 'delivery-adventure'
  | 'world-map'
  | 'leaderboard'
  | 'recipe-book'
  | 'faction-system'
  | 'ai-system'
  | 'multiplayer'
  | 'combat-escort'
  | 'challenge-center';

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  sfxVolume: number;
  musicVolume: number;
  language: 'zh-CN' | 'en-US';
  theme: 'light' | 'dark' | 'cyberpunk';
  autoSave: boolean;
  difficulty: 'easy' | 'normal' | 'hard' | 'nightmare';
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: NotificationAction;
}

export interface NotificationAction {
  label: string;
  onClick: () => void;
}

// ingredients.ts 导入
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

// 导航相关类型
export interface NavigationProps {
  onNavigate: (screen: ScreenType, data?: Recipe) => void;
  onBack: () => void;
}

export interface ScreenProps extends NavigationProps {
  player?: Player;
  recipe?: Recipe;
  extraData?: Record<string, unknown>;
}

export const GAME_CONSTANTS = {
  MAX_LEVEL: 100, // 最高等级
  MAX_EXPERIENCE: 1000000, // 最高经验值
  MAX_REPUTATION: 10000, // 最高声望
  TARGET_FPS: 60, // 目标帧率
  AUTO_SAVE_INTERVAL: 60000, // 自动保存间隔(ms)
};

export const DIFFICULTY_MULTIPLIERS = {
  easy: 0.8,
  normal: 1.0,
  hard: 1.3,
  nightmare: 2.0,
};

export const RARITY_MULTIPLIERS: Record<string, number> = {
  '普通': 1.0,
  '稀有': 1.5,
  '史诗': 2.5,
  '传说': 4.0,
  '神话': 8.0,
};
