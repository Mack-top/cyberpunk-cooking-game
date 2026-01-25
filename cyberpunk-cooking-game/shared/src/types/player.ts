// 玩家相关类型定义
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

export interface PlayerStats {
  name: string;
  title: string;
  faction: string;
  guild: string;
  guild_rank: string;
  reputation: number;
  total_distance: number;
  perfect_deliveries: number;
  combat_victories: number;
  playtime_hours: number;
  deliveries_completed: number;
  rare_items_found: number;
  secrets_discovered: number;
  achievements_unlocked: number;
  mentor_points: number;
  student_count: number;
  legendary_status: boolean;
}

export interface PlayerData {
  level: number;
  exp: number;
  maxExp: number;
  quantumCoins: number;
  awakeningLevel: number;
  neuralCapacity: number;
  dataIntegrity: number;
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
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockDate: string;
  reward?: {
    type: 'credits' | 'experience' | 'reputation' | 'item';
    value: number;
    itemId?: string;
  };
} 