// 游戏常量定义
export const GAME_CONSTANTS = {
  // 玩家相关
  MAX_LEVEL: 100,
  MAX_EXPERIENCE: 1000000,
  MAX_REPUTATION: 10000,
  MAX_CREDITS: 999999999,
  
  // 技能相关
  MAX_SKILL_LEVEL: 50,
  SKILL_EXP_MULTIPLIER: 1.5,
  
  // 装备相关
  MAX_DURABILITY: 1000,
  REPAIR_COST_MULTIPLIER: 0.1,
  
  // 菜谱相关
  MAX_COOKING_TIME: 180, // 分钟
  MAX_SERVINGS: 20,
  MAX_INGREDIENTS: 50,
  MAX_STEPS: 30,
  
  // 性能相关
  TARGET_FPS: 60,
  MAX_MEMORY_USAGE: 200, // MB
  MAX_RENDER_TIME: 16, // ms
  MAX_NETWORK_LATENCY: 100, // ms
} as const;

export const DIFFICULTY_MULTIPLIERS = {
  easy: 0.8,
  normal: 1.0,
  hard: 1.3,
  nightmare: 2.0,
} as const;

export const RARITY_MULTIPLIERS = {
  普通: 1.0,
  稀有: 1.5,
  史诗: 2.5,
  传说: 4.0,
  神话: 8.0,
} as const;

export const CATEGORY_BONUSES = {
  蛋白质: { health: 1.2, energy: 1.1 },
  碳水化合物: { energy: 1.3, stamina: 1.2 },
  蔬菜: { health: 1.1, immunity: 1.3 },
  调料: { flavor: 1.5, satisfaction: 1.2 },
  特殊食材: { all: 1.4 },
} as const;

export const AUDIO_EVENTS = {
  COOKING_START: 'cooking_start',
  COOKING_SUCCESS: 'cooking_success',
  COOKING_FAIL: 'cooking_fail',
  INGREDIENT_ADD: 'ingredient_add',
  EQUIPMENT_USE: 'equipment_use',
  LEVEL_UP: 'level_up',
  ACHIEVEMENT: 'achievement',
  ERROR: 'error',
} as const;

export const VISUAL_EFFECTS = {
  PARTICLE_BURST: 'particle_burst',
  GLOW_EFFECT: 'glow_effect',
  SHAKE: 'shake',
  FADE_IN: 'fade_in',
  FADE_OUT: 'fade_out',
  SCALE_UP: 'scale_up',
  SCALE_DOWN: 'scale_down',
} as const; 