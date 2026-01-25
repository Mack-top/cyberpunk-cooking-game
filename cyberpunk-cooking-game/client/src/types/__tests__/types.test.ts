import { 
  Recipe, 
  Player, 
  GameState, 
  ScreenType,
  validateRecipe,
  validatePlayerData,
  GAME_CONSTANTS,
  DIFFICULTY_MULTIPLIERS,
  RARITY_MULTIPLIERS
} from '../index';

describe('Recipe Type', () => {
  const validRecipe: Recipe = {
    id: 'recipe-1',
    name: '赛博拉面',
    description: '未来科技拉面',
    ingredients: [],
    steps: [],
    difficulty: '简单',
    cookingTime: 30,
    servings: 2,
    nutritionInfo: {
      calories: 500,
      protein: 20,
      carbs: 60,
      fat: 15,
      fiber: 5,
      vitamins: []
    },
    cyberEnhancements: [],
    unlockLevel: 1,
    reputation: 100,
    icon: '🍜'
  };

  it('should have all required properties', () => {
    expect(validRecipe.id).toBeDefined();
    expect(validRecipe.name).toBeDefined();
    expect(validRecipe.description).toBeDefined();
    expect(validRecipe.difficulty).toBeDefined();
    expect(validRecipe.cookingTime).toBeDefined();
    expect(validRecipe.servings).toBeDefined();
  });

  it('should validate recipe correctly', () => {
    const result = validateRecipe(validRecipe);
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should detect invalid recipe with missing name', () => {
    const invalidRecipe = { ...validRecipe, name: '' };
    const result = validateRecipe(invalidRecipe);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('菜谱名称不能为空');
  });

  it('should detect invalid recipe with no ingredients', () => {
    const invalidRecipe = { ...validRecipe, ingredients: [] };
    const result = validateRecipe(invalidRecipe);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('菜谱必须包含至少一种食材');
  });
});

describe('Player Type', () => {
  const validPlayer: Player = {
    id: 'player-1',
    name: '夜城传说',
    level: 42,
    experience: 8750,
    reputation: 9847,
    credits: 156789,
    skills: [],
    inventory: [],
    unlockedRecipes: [],
    achievements: []
  };

  it('should have all required properties', () => {
    expect(validPlayer.id).toBeDefined();
    expect(validPlayer.name).toBeDefined();
    expect(validPlayer.level).toBeDefined();
    expect(validPlayer.experience).toBeDefined();
    expect(validPlayer.reputation).toBeDefined();
    expect(validPlayer.credits).toBeDefined();
  });

  it('should validate player data correctly', () => {
    const result = validatePlayerData(validPlayer);
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should detect invalid player with missing name', () => {
    const invalidPlayer = { ...validPlayer, name: '' };
    const result = validatePlayerData(invalidPlayer);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('玩家名称不能为空');
  });

  it('should detect invalid player with negative level', () => {
    const invalidPlayer = { ...validPlayer, level: -1 };
    const result = validatePlayerData(invalidPlayer);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('玩家等级必须大于0');
  });
});

describe('Game Constants', () => {
  it('should have valid game constants', () => {
    expect(GAME_CONSTANTS.MAX_LEVEL).toBe(100);
    expect(GAME_CONSTANTS.MAX_EXPERIENCE).toBe(1000000);
    expect(GAME_CONSTANTS.MAX_REPUTATION).toBe(10000);
    expect(GAME_CONSTANTS.TARGET_FPS).toBe(60);
  });

  it('should have valid difficulty multipliers', () => {
    expect(DIFFICULTY_MULTIPLIERS.easy).toBe(0.8);
    expect(DIFFICULTY_MULTIPLIERS.normal).toBe(1.0);
    expect(DIFFICULTY_MULTIPLIERS.hard).toBe(1.3);
    expect(DIFFICULTY_MULTIPLIERS.nightmare).toBe(2.0);
  });

  it('should have valid rarity multipliers', () => {
    expect(RARITY_MULTIPLIERS['普通']).toBe(1.0);
    expect(RARITY_MULTIPLIERS['稀有']).toBe(1.5);
    expect(RARITY_MULTIPLIERS.史诗).toBe(2.5);
    expect(RARITY_MULTIPLIERS.传说).toBe(4.0);
    expect(RARITY_MULTIPLIERS.神话).toBe(8.0);
  });
});

describe('ScreenType', () => {
  it('should include all valid screen types', () => {
    const validScreens: ScreenType[] = [
      'main-menu',
      'game',
      'cooking',
      'enhanced-cooking',
      'recipe-selection',
      'equipment',
      'skills',
      'recipe',
      'advanced',
      'delivery',
      'delivery-adventure',
      'world-map',
      'leaderboard',
      'recipe-book',
      'faction-system'
    ];

    validScreens.forEach(screen => {
      expect(screen).toBeDefined();
    });
  });
}); 
