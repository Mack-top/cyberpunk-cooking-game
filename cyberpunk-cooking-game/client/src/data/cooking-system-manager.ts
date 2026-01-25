// 烹饪系统管理- 整合所有烹饪相关系
import { Ingredient, calculateIngredientSynergy, calculateFlavorBalance, getAvailableIngredients } from './ingredients';
import { Skill, calculateSkillEffects, SKILL_TREE } from './skill-tree';
import { Equipment, calculateEquipmentBonus, checkSetBonus } from './kitchen-equipment';
import { evaluateQuality, calculateRewardMultiplier, generateQualityReport, QualityResult } from './quality-system';
import { Recipe, ENHANCED_RECIPES } from './enhanced-recipes';

// 玩家状态接
export interface PlayerState {
  level: number;
  experience: number;
  credits: number;
  reputation: number;
  skills: Skill[];
  equipment: Equipment[];
  inventory: {
    ingredients: Record<string, number>;
    materials: Record<string, number>;
  };
  statistics: {
    dishesCooked: number;
    perfectCooks: number;
    totalCookingTime: number;
    averageQuality: number;
    bestQuality: number;
  };
}

// 烹饪会话接口
export interface CookingSession {
  recipe: Recipe;
  selectedIngredients: Ingredient[];
  stepScores: number[];
  startTime: number;
  endTime?: number;
  qualityResult?: QualityResult;
  rewards?: {
    credits: number;
    experience: number;
    reputation: number;
    items?: string[];
  };
}

// 烹饪系统管理器类
export class CookingSystemManager {
  private playerState: PlayerState;
  private currentSession: CookingSession | null = null;

  constructor(initialPlayerState: PlayerState) {
    this.playerState = initialPlayerState;
  }

  // 开始烹饪会
  startCookingSession(recipeId: string, selectedIngredients: Ingredient[]): CookingSession | null {
    const recipe = ENHANCED_RECIPES.find(r => r.id === recipeId);
    if (!recipe) {
      throw new Error("菜谱不存在");
    }

    // 检查玩家等级要求
    if (this.playerState.level < recipe.unlockLevel) {
      throw new Error(`需要达到 ${recipe.unlockLevel} 级才能制作此菜谱`);
    }

    // 检查食材是否足够
    const missingIngredients = this.checkIngredientAvailability(selectedIngredients);
    if (missingIngredients.length > 0) {
      throw new Error(`缺少食材: ${missingIngredients.join(', ')}`);
    }

    // 创建烹饪会话
    this.currentSession = {
      recipe,
      selectedIngredients,
      stepScores: [],
      startTime: Date.now()
    };

    return this.currentSession;
  }

  // 记录步骤得分
  recordStepScore(stepIndex: number, score: number): void {
    if (!this.currentSession) {
      throw new Error("没有活跃的烹饪会话");
    }

    this.currentSession.stepScores[stepIndex] = score;
  }

  // 完成烹饪会话
  completeCookingSession(): CookingSession {
    if (!this.currentSession) {
      throw new Error("没有活跃的烹饪会话");
    }

    this.currentSession.endTime = Date.now();
    const cookingTime = (this.currentSession.endTime - this.currentSession.startTime) / 1000;

    // 计算品质评级
    const qualityResult = this.evaluateCookingQuality(
      this.currentSession.selectedIngredients,
      this.currentSession.stepScores,
      cookingTime,
      this.currentSession.recipe
    );

    this.currentSession.qualityResult = qualityResult;

    // 计算奖励
    const rewards = this.calculateRewards(qualityResult, this.currentSession.recipe);
    this.currentSession.rewards = rewards;

    // 应用奖励到玩家状
    this.applyRewards(rewards);

    // 更新统计数据
    this.updateStatistics(qualityResult, cookingTime);

    // 消耗食
    this.consumeIngredients(this.currentSession.selectedIngredients);

    const completedSession = this.currentSession;
    this.currentSession = null;

    return completedSession;
  }

  // 评估烹饪品质
  private evaluateCookingQuality(
    ingredients: Ingredient[],
    stepScores: number[],
    cookingTime: number,
    recipe: Recipe
  ): QualityResult {
    // 获取装盘得分（假设是最后一个步骤的得分）
    const platingScore = stepScores[stepScores.length - 1] || 0;

    // 计算目标时间（基于菜谱复杂度
    const targetTime = recipe.steps.length * 30; // 每步30

    return evaluateQuality(
      ingredients,
      stepScores,
      platingScore,
      this.playerState.skills,
      cookingTime,
      targetTime,
      recipe.category,
      false // 暂时不支持原创菜
    );
  }

  // 计算奖励
  private calculateRewards(qualityResult: QualityResult, recipe: Recipe) {
    const multiplier = calculateRewardMultiplier(qualityResult);
    
    const baseCredits = recipe.rewards.credits;
    const baseExp = recipe.rewards.exp;
    const baseReputation = recipe.rewards.reputation;

    const rewards = {
      credits: Math.round(baseCredits * multiplier),
      experience: Math.round(baseExp * multiplier),
      reputation: baseReputation * multiplier,
      items: [] as string[]
    };

    // 根据品质等级给予额外奖励
    if (qualityResult.grade === "S" || qualityResult.grade === "SS" || qualityResult.grade === "SSS") {
      rewards.items.push("稀有调料包");
    }

    if (qualityResult.grade === "SSS") {
      rewards.items.push("传说食材");
    }

    return rewards;
  }

  // 应用奖励
  private applyRewards(rewards: { credits: number; experience: number; reputation: number; items: string[] }): void {
    this.playerState.credits += rewards.credits;
    this.playerState.experience += rewards.experience;
    this.playerState.reputation += rewards.reputation;

    // 检查是否升
    this.checkLevelUp();

    // 添加物品到背
    rewards.items.forEach(item => {
      if (!this.playerState.inventory.materials[item]) {
        this.playerState.inventory.materials[item] = 0;
      }
      this.playerState.inventory.materials[item]++;
    });
  }

  // 检查升
  private checkLevelUp(): boolean {
    const expRequired = this.getExpRequiredForLevel(this.playerState.level + 1);
    if (this.playerState.experience >= expRequired) {
      this.playerState.level++;
      this.playerState.experience -= expRequired;
      return true;
    }
    return false;
  }

  // 获取升级所需经验
  private getExpRequiredForLevel(level: number): number {
    return level * 1000 + (level - 1) * 500; // 递增的经验需
  }

  // 更新统计数据
  private updateStatistics(qualityResult: QualityResult, cookingTime: number): void {
    this.playerState.statistics.dishesCooked++;
    this.playerState.statistics.totalCookingTime += cookingTime;
    
    if (qualityResult.overallScore >= 95) {
      this.playerState.statistics.perfectCooks++;
    }

    // 更新平均品质
    const totalQuality = this.playerState.statistics.averageQuality * (this.playerState.statistics.dishesCooked - 1) + qualityResult.overallScore;
    this.playerState.statistics.averageQuality = totalQuality / this.playerState.statistics.dishesCooked;

    // 更新最佳品
    if (qualityResult.overallScore > this.playerState.statistics.bestQuality) {
      this.playerState.statistics.bestQuality = qualityResult.overallScore;
    }
  }

  // 消耗食
  private consumeIngredients(ingredients: Ingredient[]): void {
    ingredients.forEach(ingredient => {
      if (this.playerState.inventory.ingredients[ingredient.id]) {
        this.playerState.inventory.ingredients[ingredient.id]--;
        if (this.playerState.inventory.ingredients[ingredient.id] <= 0) {
          delete this.playerState.inventory.ingredients[ingredient.id];
        }
      }
    });
  }

  // 检查食材可用
  private checkIngredientAvailability(ingredients: Ingredient[]): string[] {
    const missing: string[] = [];
    
    ingredients.forEach(ingredient => {
      const available = this.playerState.inventory.ingredients[ingredient.id] || 0;
      if (available < 1) {
        missing.push(ingredient.name);
      }
    });

    return missing;
  }

  // 获取当前技能加
  getCurrentSkillBonus(): { accuracy: number; speed: number; quality: number } {
    return calculateSkillEffects(this.playerState.skills);
  }

  // 获取当前设备加成
  getCurrentEquipmentBonus(): { accuracy: number; speed: number; quality: number } {
    return calculateEquipmentBonus(this.playerState.equipment);
  }

  // 获取套装加成
  getCurrentSetBonus(): Array<{ name: string; bonus: any; description: string }> {
    const ownedEquipmentIds = this.playerState.equipment.map(eq => eq.id);
    return checkSetBonus(ownedEquipmentIds);
  }

  // 获取总加
  getTotalBonus(): { accuracy: number; speed: number; quality: number } {
    const skillBonus = this.getCurrentSkillBonus();
    const equipmentBonus = this.getCurrentEquipmentBonus();
    const setBonus = this.getCurrentSetBonus().reduce((total, set) => ({
      accuracy: total.accuracy + (set.bonus.accuracy || 0),
      speed: total.speed + (set.bonus.speed || 0),
      quality: total.quality + (set.bonus.quality || 0)
    }), { accuracy: 0, speed: 0, quality: 0 });

    return {
      accuracy: skillBonus.accuracy + equipmentBonus.accuracy + setBonus.accuracy,
      speed: skillBonus.speed + equipmentBonus.speed + setBonus.speed,
      quality: skillBonus.quality + equipmentBonus.quality + setBonus.quality
    };
  }

  // 获取可用菜谱
  getAvailableRecipes(): Recipe[] {
    return ENHANCED_RECIPES.filter(recipe => recipe.unlockLevel <= this.playerState.level);
  }

  // 获取推荐菜谱
  getRecommendedRecipes(): Recipe[] {
    const available = this.getAvailableRecipes();
    const playerSkillLevel = Math.floor(this.playerState.level / 5); // 简化的技能等级计
    
    return available
      .filter(recipe => {
        const difficultyScore =
          recipe.difficulty === "简单" ? 1 :
          recipe.difficulty === "中等" ? 2 :
          recipe.difficulty === "困难" ? 3 : 4;
        return Math.abs(difficultyScore - playerSkillLevel) <= 1; // 推荐难度相近的菜谱
      })
      .sort((a, b) => b.rewards.exp - a.rewards.exp) // 按经验奖励排
      .slice(0, 5);
  }

  // 获取食材推荐
  getIngredientRecommendations(recipeId: string): Ingredient[] {
    const recipe = ENHANCED_RECIPES.find(r => r.id === recipeId);
    if (!recipe) return [];

    const availableIngredients = getAvailableIngredients(this.playerState.level);
    
    // 基于菜谱类别推荐合适的食材
    return availableIngredients
      .filter(ing => {
        // 根据菜谱类别筛选合适的食材
        if (recipe.category === "中华菜系") {
          return ing.compatibilityTags.includes("鲜味") || ing.compatibilityTags.includes("高蛋白");
        }
        if (recipe.category === "日本料理") {
          return ing.compatibilityTags.includes("清淡") || ing.compatibilityTags.includes("海鲜");
        }
        return true;
      })
      .sort((a, b) => b.nutritionValue - a.nutritionValue)
      .slice(0, 8);
  }

  // 预测烹饪结果
  predictCookingResult(recipeId: string, selectedIngredients: Ingredient[]): {
    estimatedQuality: number;
    estimatedRewards: { credits: number; experience: number; reputation: number };
    tips: string[];
  } {
    const recipe = ENHANCED_RECIPES.find(r => r.id === recipeId);
    if (!recipe) {
      return { estimatedQuality: 0, estimatedRewards: { credits: 0, experience: 0, reputation: 0 }, tips: [] };
    }

    // 简化的品质预测
    const synergy = calculateIngredientSynergy(selectedIngredients);
    const flavorBalance = calculateFlavorBalance(selectedIngredients);
    const totalBonus = this.getTotalBonus();

    const estimatedQuality = Math.min(100, 
      50 + // 基础分
      synergy.synergyScore * 10 + // 协同效应
      flavorBalance.balanceScore * 0.2 + // 风味平衡
      totalBonus.quality * 0.3 // 技能和设备加成
    );

    const estimatedRewards = {
      credits: Math.round(recipe.rewards.credits * (estimatedQuality / 100)),
      experience: Math.round(recipe.rewards.exp * (estimatedQuality / 100)),
      reputation: recipe.rewards.reputation * (estimatedQuality / 100)
    };

    const tips: string[] = [];
    
    if (synergy.synergyScore < 1) {
      tips.push("食材搭配可以更好，尝试选择更兼容的食材");
    }
    
    if (flavorBalance.balanceScore < 50) {
      tips.push("注意风味平衡，避免某种味道过于突出");
    }
    
    if (totalBonus.quality < 20) {
      tips.push("升级技能或设备可以显著提升料理品质");
    }

    if (selectedIngredients.some(ing => ing.rarity === "传说" || ing.rarity === "神话")) {
      tips.push("使用了稀有食材，有机会获得额外奖励");
    }

    return { estimatedQuality, estimatedRewards, tips };
  }

  // 获取玩家状
  getPlayerState(): PlayerState {
    return { ...this.playerState };
  }

  // 更新玩家状
  updatePlayerState(newState: Partial<PlayerState>): void {
    this.playerState = { ...this.playerState, ...newState };
  }

  // 获取当前会话
  getCurrentSession(): CookingSession | null {
    return this.currentSession;
  }

  // 生成详细报告
  generateDetailedReport(session: CookingSession): any {
    if (!session.qualityResult) return null;

    return generateQualityReport(session.qualityResult);
  }

  // 获取成就进度
  getAchievementProgress(): Array<{
    id: string;
    name: string;
    description: string;
    progress: number;
    maxProgress: number;
    completed: boolean;
    reward: string;
  }> {
    const achievements = [
      {
        id: "first_dish",
        name: "初试身手",
        description: "完成第一道料理",
        progress: Math.min(1, this.playerState.statistics.dishesCooked),
        maxProgress: 1,
        completed: this.playerState.statistics.dishesCooked >= 1,
        reward: "经验+100"
      },
      {
        id: "perfect_chef",
        name: "完美厨师",
        description: "制作10道完美品质的料理",
        progress: this.playerState.statistics.perfectCooks,
        maxProgress: 10,
        completed: this.playerState.statistics.perfectCooks >= 10,
        reward: "传说食材x1"
      },
      {
        id: "speed_demon",
        name: "速度恶魔",
        description: "总烹饪时间少于1小时完成50道料理",
        progress: this.playerState.statistics.dishesCooked >= 50 && this.playerState.statistics.totalCookingTime < 3600 ? 1 : 0,
        maxProgress: 1,
        completed: this.playerState.statistics.dishesCooked >= 50 && this.playerState.statistics.totalCookingTime < 3600,
        reward: "速度增强芯片 x1"
      },
      {
        id: "quality_master",
        name: "品质大师",
        description: "平均品质达到85",
        progress: Math.min(85, this.playerState.statistics.averageQuality),
        maxProgress: 85,
        completed: this.playerState.statistics.averageQuality >= 85,
        reward: "品质增强模块 x1"
      }
    ];

    return achievements;
  }
}

// 创建默认玩家状
export const createDefaultPlayerState = (): PlayerState => ({
  level: 1,
  experience: 0,
  credits: 1000,
  reputation: 0,
  skills: SKILL_TREE.map(skill => ({ ...skill, currentLevel: 0 })),
  equipment: [],
  inventory: {
    ingredients: {
      "cyber_beef": 5,
      "nano_chicken": 8,
      "cyber_tomato": 10,
      "nano_salt": 20,
      "cyber_noodles": 15
    },
    materials: {}
  },
  statistics: {
    dishesCooked: 0,
    perfectCooks: 0,
    totalCookingTime: 0,
    averageQuality: 0,
    bestQuality: 0
  }
});

// 导出单例实例
export const cookingSystemManager = new CookingSystemManager(createDefaultPlayerState());
