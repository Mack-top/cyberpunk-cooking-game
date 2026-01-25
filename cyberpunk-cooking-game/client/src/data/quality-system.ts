// 品质评级系统 - 赛博朋克烹饪品质计算
import { Ingredient, calculateIngredientSynergy, calculateFlavorBalance } from './ingredients';
import { Skill, calculateSkillEffects } from './skill-tree';

export interface QualityMetrics {
  ingredientQuality: number;    // 食材品质 0-100
  techniqueScore: number;       // 技法得0-100
  presentationScore: number;    // 摆盘得分 0-100
  synergyBonus: number;        // 协同加成 0-100
  skillBonus: number;          // 技能加0-100
  timeBonus: number;           // 时间奖励 0-100
  creativityBonus: number;     // 创意加成 0-100
}

export interface QualityResult {
  overallScore: number;        // 总体评分 0-100
  grade: "F" | "D" | "C" | "B" | "A" | "S" | "SS" | "SSS";
  title: string;               // 品质称号
  description: string;         // 详细描述
  metrics: QualityMetrics;
  bonuses: string[];          // 获得的加
  penalties: string[];        // 扣分
  recommendations: string[];   // 改进建议
}

// 品质等级定义
export const QUALITY_GRADES = {
  "F": { min: 0, max: 29, title: "失败作品", color: "#8B5A5A", multiplier: 0.5 },
  "D": { min: 30, max: 49, title: "勉强及格", color: "#A0522D", multiplier: 0.7 },
  "C": { min: 50, max: 64, title: "普通水平", color: "#DAA520", multiplier: 0.9 },
  "B": { min: 65, max: 74, title: "良好品质", color: "#32CD32", multiplier: 1.1 },
  "A": { min: 75, max: 84, title: "优秀作品", color: "#1E90FF", multiplier: 1.3 },
  "S": { min: 85, max: 92, title: "大师之作", color: "#9370DB", multiplier: 1.6 },
  "SS": { min: 93, max: 97, title: "传奇品质", color: "#FF6347", multiplier: 2.0 },
  "SSS": { min: 98, max: 100, title: "神话级", color: "#FFD700", multiplier: 3.0 }
};

// 计算食材品质
export const calculateIngredientQuality = (ingredients: Ingredient[]) => {
  if (ingredients.length === 0) return 0;
  
  // 基础品质（平均营养价值）
  const avgNutrition = ingredients.reduce((sum, ing) => sum + ing.nutritionValue, 0) / ingredients.length;
  
  // 新鲜度影
  const avgFreshness = ingredients.reduce((sum, ing) => sum + ing.attributes.freshness, 0) / ingredients.length;
  
  // 稀有度加成
  const rarityScore = ingredients.reduce((sum, ing) => {
    switch (ing.rarity) {
      case "普通": return sum + 20;
      case "稀有": return sum + 40;
      case "史诗": return sum + 60;
      case "传说": return sum + 80;
      case "神话": return sum + 100;
      default: return sum;
    }
  }, 0) / ingredients.length;
  
  // 赛博增强效果
  const avgCyberEnhancement = ingredients.reduce((sum, ing) => {
    return sum + (ing.cyberEnhancements.molecularStability + 
                  ing.cyberEnhancements.quantumFlavor + 
                  ing.cyberEnhancements.nanoNutrition) / 3;
  }, 0) / ingredients.length;
  
  return Math.min(100, (avgNutrition * 0.3 + avgFreshness * 0.2 + rarityScore * 0.3 + avgCyberEnhancement * 0.2));
};

// 计算技法得分（基于微型游戏表现
export const calculateTechniqueScore = (stepScores: number[]) => {
  if (stepScores.length === 0) return 0;
  
  const avgScore = stepScores.reduce((sum, score) => sum + score, 0) / stepScores.length;
  
  // 一致性奖励（所有步骤得分相近）
  const consistency = stepScores.length > 1 ? 
    100 - (Math.max(...stepScores) - Math.min(...stepScores)) : 100;
  
  // 完美步骤奖励
  const perfectSteps = stepScores.filter(score => score >= 95).length;
  const perfectBonus = (perfectSteps / stepScores.length) * 20;
  
  return Math.min(100, avgScore * 0.7 + consistency * 0.2 + perfectBonus * 0.1);
};

// 计算摆盘得分
export const calculatePresentationScore = (platingScore: number, creativity: number = 0) => {
  // 基础摆盘分数
  const baseScore = platingScore;
  
  // 创意加成
  const creativityBonus = creativity * 0.3;
  
  // 艺术性评估（随机因素，模拟评委主观判断）
  const artisticScore = Math.random() * 20 + 80; // 80-100的随机艺术分
  
  return Math.min(100, baseScore * 0.6 + creativityBonus + artisticScore * 0.1);
};

// 计算技能加
export const calculateSkillBonus = (learnedSkills: Skill[], recipeType: string) => {
  const skillEffects = calculateSkillEffects(learnedSkills);
  
  // 基础技能加
  let bonus = skillEffects.accuracy * 0.3 + skillEffects.quality * 0.5 + skillEffects.speed * 0.2;
  
  // 特殊技能效
  learnedSkills.forEach(skill => {
    if (skill.currentLevel > 0 && skill.effects.specialEffect) {
      switch (skill.id) {
        case "molecular_gastronomy":
          if (recipeType.includes("分子")) bonus += 15;
          break;
        case "cyber_fusion_cooking":
          if (recipeType.includes("融合")) bonus += 12;
          break;
        case "neural_taste_prediction":
          bonus += 10; // 通用加成
          break;
        case "holographic_presentation":
          bonus += 8; // 摆盘加成
          break;
      }
    }
  });
  
  return Math.min(100, bonus);
};

// 计算时间奖励
export const calculateTimeBonus = (actualTime: number, targetTime: number) => {
  if (actualTime <= targetTime * 0.8) {
    // 超快完成
    return 100;
  } else if (actualTime <= targetTime) {
    // 正常时间内完
    return 80 + (targetTime - actualTime) / (targetTime * 0.2) * 20;
  } else if (actualTime <= targetTime * 1.5) {
    // 超时但可接受
    return Math.max(0, 80 - (actualTime - targetTime) / (targetTime * 0.5) * 80);
  } else {
    // 严重超时
    return 0;
  }
};

// 计算创意加成
export const calculateCreativityBonus = (
  ingredients: Ingredient[], 
  isOriginalRecipe: boolean = false,
  unusualCombinations: number = 0
) => {
  let creativity = 0;
  
  // 原创菜谱奖励
  if (isOriginalRecipe) {
    creativity += 30;
  }
  
  // 稀有食材使
  const rareIngredients = ingredients.filter(ing => 
    ing.rarity === "史诗" || ing.rarity === "传说" || ing.rarity === "神话"
  ).length;
  creativity += rareIngredients * 10;
  
  // 不寻常的搭配
  creativity += unusualCombinations * 5;
  
  // 食材多样
  const categories = new Set(ingredients.map(ing => ing.category));
  creativity += categories.size * 3;
  
  return Math.min(100, creativity);
};

// 主要品质评估函数
export const evaluateQuality = (
  ingredients: Ingredient[],
  stepScores: number[],
  platingScore: number,
  learnedSkills: Skill[],
  actualTime: number,
  targetTime: number,
  recipeType: string = "",
  isOriginalRecipe: boolean = false
): QualityResult => {
  
  // 计算各项指标
  const ingredientQuality = calculateIngredientQuality(ingredients);
  const techniqueScore = calculateTechniqueScore(stepScores);
  const presentationScore = calculatePresentationScore(platingScore);
  const skillBonus = calculateSkillBonus(learnedSkills, recipeType);
  const timeBonus = calculateTimeBonus(actualTime, targetTime);
  const creativityBonus = calculateCreativityBonus(ingredients, isOriginalRecipe);
  
  // 计算协同效应
  const synergy = calculateIngredientSynergy(ingredients);
  const synergyBonus = Math.min(100, synergy.synergyScore * 10);
  
  // 风味平衡
  const flavorBalance = calculateFlavorBalance(ingredients);
  const balanceBonus = flavorBalance.balanceScore * 0.2;
  
  const metrics: QualityMetrics = {
    ingredientQuality,
    techniqueScore,
    presentationScore,
    synergyBonus,
    skillBonus,
    timeBonus,
    creativityBonus
  };
  
  // 计算总分（加权平均）
  const baseScore = (
    ingredientQuality * 0.25 +
    techniqueScore * 0.30 +
    presentationScore * 0.20 +
    synergyBonus * 0.15 +
    skillBonus * 0.10
  );
  
  // 应用时间和创意奖
  const bonusMultiplier = 1 + (timeBonus + creativityBonus + balanceBonus) / 300;
  const overallScore = Math.min(100, baseScore * bonusMultiplier);
  
  // 确定等级
  const grade = Object.keys(QUALITY_GRADES).find(g => {
    const gradeInfo = QUALITY_GRADES[g as keyof typeof QUALITY_GRADES];
    return overallScore >= gradeInfo.min && overallScore <= gradeInfo.max;
  }) as keyof typeof QUALITY_GRADES || "F";
  
  const gradeInfo = QUALITY_GRADES[grade];
  
  // 生成加成和扣分项
  const bonuses: string[] = [];
  const penalties: string[] = [];
  const recommendations: string[] = [];
  
  // 分析各项指标并给出反
  if (ingredientQuality >= 80) bonuses.push("优质食材加成");
  else if (ingredientQuality < 50) {
    penalties.push("食材品质不足");
    recommendations.push("使用更高品质的食材");
  }
  
  if (techniqueScore >= 90) bonuses.push("完美技巧");
  else if (techniqueScore < 60) {
    penalties.push("技法需要改进");
    recommendations.push("多练习微型游戏提升技法");
  }
  
  if (synergyBonus >= 50) bonuses.push("食材协同效应");
  else if (synergyBonus < 20) {
    penalties.push("食材搭配不当");
    recommendations.push("选择更兼容的食材组合");
  }
  
  if (timeBonus >= 80) bonuses.push("时间控制优秀");
  else if (timeBonus < 40) {
    penalties.push("时间控制不佳");
    recommendations.push("提升操作速度和效率");
  }
  
  if (skillBonus >= 30) bonuses.push("技能加成显著");
  else {
    recommendations.push("学习更多烹饪技巧");
  }
  
  if (creativityBonus >= 40) bonuses.push("创意十足");
  else if (creativityBonus < 10) {
    recommendations.push("尝试更有创意的食材搭配");
  }
  
  // 生成描述
  let description = `这道菜的整体品质达到${gradeInfo.title}水准。`;
  
  if (overallScore >= 90) {
    description += "无论是食材选择、烹饪技法还是摆盘艺术都堪称完美，是真正的大师级作品。";
  } else if (overallScore >= 75) {
    description += "展现了扎实的烹饪功底和良好的食材搭配能力，是一道优秀的料理。";
  } else if (overallScore >= 60) {
    description += "基本达到了可接受的水准，但在某些方面还有提升空间。";
  } else {
    description += "还需要在多个方面进行改进，继续努力提升烹饪技艺。";
  }
  
  return {
    overallScore,
    grade,
    title: gradeInfo.title,
    description,
    metrics,
    bonuses,
    penalties,
    recommendations
  };
};

// 获取品质等级信息
export const getGradeInfo = (grade: keyof typeof QUALITY_GRADES) => {
  return QUALITY_GRADES[grade];
};

// 计算奖励倍率
export const calculateRewardMultiplier = (qualityResult: QualityResult) => {
  const gradeInfo = QUALITY_GRADES[qualityResult.grade];
  
  // 基础倍率
  let multiplier = gradeInfo.multiplier;
  
  // 完美分数额外奖励
  if (qualityResult.overallScore === 100) {
    multiplier *= 1.5;
  }
  
  // 特殊加成
  if (qualityResult.bonuses.includes("完美技巧")) {
    multiplier *= 1.1;
  }
  
  if (qualityResult.bonuses.includes("创意十足")) {
    multiplier *= 1.05;
  }
  
  return multiplier;
};

// 生成品质报告
export const generateQualityReport = (qualityResult: QualityResult) => {
  const report = {
    summary: {
      grade: qualityResult.grade,
      score: qualityResult.overallScore,
      title: qualityResult.title
    },
    breakdown: {
      ingredients: qualityResult.metrics.ingredientQuality,
      technique: qualityResult.metrics.techniqueScore,
      presentation: qualityResult.metrics.presentationScore,
      synergy: qualityResult.metrics.synergyBonus,
      skills: qualityResult.metrics.skillBonus,
      timing: qualityResult.metrics.timeBonus,
      creativity: qualityResult.metrics.creativityBonus
    },
    feedback: {
      strengths: qualityResult.bonuses,
      weaknesses: qualityResult.penalties,
      suggestions: qualityResult.recommendations
    },
    rewards: {
      multiplier: calculateRewardMultiplier(qualityResult),
      bonusCredits: Math.round(qualityResult.overallScore * 10),
      bonusExp: Math.round(qualityResult.overallScore * 5)
    }
  };
  
  return report;
};

// 兼容旧调用方式的适配
// 现有页面以类的方式使用品质系统：new QualitySystem().calculateQualityScore(...)
// 这里包装为类，内部复evaluateQuality 函数，确保不修改既有页面逻辑即可运行
export class QualitySystem {
  calculateQualityScore(
    ingredients: Ingredient[],
    _equipment: any[],
    stats: { averageScore: number; cookingTime: number; stepScores: number[] }
  ): QualityResult {
    const platingScore = Math.round(
      Math.min(100, Math.max(0, stats.averageScore))
    );
    const learnedSkills: Skill[] = [];
    const actualTime = stats.cookingTime;
    const targetTime = 60;
    return evaluateQuality(
      ingredients,
      stats.stepScores,
      platingScore,
      learnedSkills,
      actualTime,
      targetTime
    );
  }
}
