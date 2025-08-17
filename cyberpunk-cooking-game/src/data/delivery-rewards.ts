// 配送奖励系统 - 赛博朋克配送奖励机制
export interface DeliveryReward {
  credits: number;
  experience: number;
  reputation: number;
  items?: Array<{
    id: string;
    name: string;
    quantity: number;
    rarity: string;
  }>;
  achievements?: string[];
}

export interface DeliveryPerformance {
  timeScore: number;        // 时间得分 (0-100)
  qualityScore: number;     // 质量得分 (0-100)
  safetyScore: number;      // 安全得分 (0-100)
  customerSatisfaction: number; // 客户满意度 (0-100)
  difficultyMultiplier: number; // 难度倍数
  distanceBonus: number;    // 距离奖励
  weatherPenalty: number;   // 天气惩罚
  eventBonus: number;       // 事件奖励
}

export class DeliveryRewardCalculator {
  private baseCredits: number;
  private baseExperience: number;
  private baseReputation: number;

  constructor(baseCredits = 100, baseExperience = 50, baseReputation = 5) {
    this.baseCredits = baseCredits;
    this.baseExperience = baseExperience;
    this.baseReputation = baseReputation;
  }

  // 计算配送奖励
  calculateReward(performance: DeliveryPerformance, playerLevel: number = 1): DeliveryReward {
    // 基础分数计算
    const overallScore = (
      performance.timeScore * 0.3 +
      performance.qualityScore * 0.25 +
      performance.safetyScore * 0.2 +
      performance.customerSatisfaction * 0.25
    );

    // 等级调整系数
    const levelMultiplier = 1 + (playerLevel - 1) * 0.1;

    // 计算信用点奖励
    let credits = this.baseCredits * (overallScore / 100) * performance.difficultyMultiplier * levelMultiplier;
    credits += performance.distanceBonus;
    credits -= performance.weatherPenalty;
    credits += performance.eventBonus;
    credits = Math.max(10, Math.round(credits)); // 最低10信用点

    // 计算经验奖励
    let experience = this.baseExperience * (overallScore / 100) * performance.difficultyMultiplier * levelMultiplier;
    experience = Math.max(5, Math.round(experience)); // 最低5经验

    // 计算声望奖励
    let reputation = this.baseReputation * (overallScore / 100);
    if (overallScore >= 90) reputation *= 2; // 优秀表现双倍声望
    reputation = Math.max(1, Math.round(reputation)); // 最低1声望

    // 物品奖励（基于表现）
    const items = this.generateItemRewards(overallScore, performance.difficultyMultiplier);

    // 成就检查
    const achievements = this.checkAchievements(performance, overallScore);

    return {
      credits,
      experience,
      reputation,
      items,
      achievements
    };
  }

  // 生成物品奖励
  private generateItemRewards(overallScore: number, difficultyMultiplier: number): Array<{id: string, name: string, quantity: number, rarity: string}> {
    const items = [];
    
    // 基于分数和难度决定奖励概率
    const rewardChance = (overallScore / 100) * difficultyMultiplier;
    
    if (Math.random() < rewardChance * 0.3) {
      // 燃料补给
      items.push({
        id: "quantum_fuel",
        name: "量子燃料",
        quantity: Math.floor(Math.random() * 3) + 1,
        rarity: "common"
      });
    }

    if (Math.random() < rewardChance * 0.2) {
      // 维修工具
      items.push({
        id: "repair_kit",
        name: "维修工具包",
        quantity: 1,
        rarity: "uncommon"
      });
    }

    if (overallScore >= 85 && Math.random() < 0.15) {
      // 高分奖励：升级组件
      items.push({
        id: "upgrade_component",
        name: "载具升级组件",
        quantity: 1,
        rarity: "rare"
      });
    }

    if (overallScore >= 95 && Math.random() < 0.05) {
      // 完美表现：稀有装备
      items.push({
        id: "legendary_equipment",
        name: "传说装备碎片",
        quantity: 1,
        rarity: "legendary"
      });
    }

    return items;
  }

  // 检查成就
  private checkAchievements(performance: DeliveryPerformance, overallScore: number): string[] {
    const achievements = [];

    if (performance.timeScore >= 95) {
      achievements.push("speed_demon");
    }

    if (performance.safetyScore >= 98) {
      achievements.push("safety_first");
    }

    if (overallScore >= 95) {
      achievements.push("perfect_delivery");
    }

    if (performance.customerSatisfaction >= 100) {
      achievements.push("customer_favorite");
    }

    return achievements;
  }

  // 计算连击奖励
  calculateStreakBonus(streakCount: number): number {
    if (streakCount < 5) return 1.0;
    if (streakCount < 10) return 1.2;
    if (streakCount < 20) return 1.5;
    if (streakCount < 50) return 2.0;
    return 3.0; // 50连击以上
  }

  // 计算时间奖励
  calculateTimeBonus(completionTime: number, timeLimit: number): number {
    const timeRatio = completionTime / timeLimit;
    
    if (timeRatio <= 0.5) return 100; // 一半时间内完成
    if (timeRatio <= 0.7) return 80;  // 70%时间内完成
    if (timeRatio <= 0.9) return 50;  // 90%时间内完成
    if (timeRatio <= 1.0) return 20;  // 时间内完成
    return 0; // 超时
  }

  // 计算距离奖励
  calculateDistanceBonus(distance: number): number {
    // 每公里10信用点基础奖励
    return Math.round(distance * 10);
  }

  // 计算天气惩罚
  calculateWeatherPenalty(weatherCondition: string): number {
    switch (weatherCondition) {
      case "晴朗": return 0;
      case "多云": return 5;
      case "小雨": return 15;
      case "大雨": return 30;
      case "雾霾": return 25;
      case "量子风暴": return 50;
      default: return 0;
    }
  }
}

// 奖励等级系统
export class RewardTierSystem {
  private static tiers = [
    { name: "青铜", minScore: 0, multiplier: 1.0, color: "#CD7F32" },
    { name: "白银", minScore: 60, multiplier: 1.2, color: "#C0C0C0" },
    { name: "黄金", minScore: 75, multiplier: 1.5, color: "#FFD700" },
    { name: "铂金", minScore: 85, multiplier: 2.0, color: "#E5E4E2" },
    { name: "钻石", minScore: 95, multiplier: 3.0, color: "#B9F2FF" },
    { name: "传说", minScore: 98, multiplier: 5.0, color: "#FF6347" }
  ];

  static getTier(score: number) {
    for (let i = this.tiers.length - 1; i >= 0; i--) {
      if (score >= this.tiers[i].minScore) {
        return this.tiers[i];
      }
    }
    return this.tiers[0];
  }

  static getAllTiers() {
    return [...this.tiers];
  }
}

// 每日奖励系统
export class DailyRewardSystem {
  private static dailyRewards = [
    { day: 1, credits: 100, experience: 50, items: [] },
    { day: 2, credits: 150, experience: 75, items: [{ id: "fuel", name: "燃料", quantity: 2 }] },
    { day: 3, credits: 200, experience: 100, items: [] },
    { day: 4, credits: 250, experience: 125, items: [{ id: "repair_kit", name: "维修包", quantity: 1 }] },
    { day: 5, credits: 300, experience: 150, items: [] },
    { day: 6, credits: 400, experience: 200, items: [{ id: "upgrade_part", name: "升级零件", quantity: 1 }] },
    { day: 7, credits: 500, experience: 300, items: [{ id: "rare_equipment", name: "稀有装备", quantity: 1 }] }
  ];

  static getDailyReward(consecutiveDays: number): any {
    const dayIndex = ((consecutiveDays - 1) % 7);
    return this.dailyRewards[dayIndex];
  }

  static getWeeklyBonus(weekCount: number): any {
    return {
      credits: 1000 * weekCount,
      experience: 500 * weekCount,
      items: [
        { id: "legendary_box", name: "传说宝箱", quantity: 1 }
      ]
    };
  }
}

// 成就奖励系统
export class AchievementRewardSystem {
  private static achievements = {
    "speed_demon": {
      name: "速度恶魔",
      description: "在规定时间的50%内完成配送",
      reward: { credits: 500, experience: 200, reputation: 25 },
      icon: "⚡"
    },
    "safety_first": {
      name: "安全第一",
      description: "保持98%以上的安全评分",
      reward: { credits: 300, experience: 150, reputation: 20 },
      icon: "🛡️"
    },
    "perfect_delivery": {
      name: "完美配送",
      description: "获得95%以上的综合评分",
      reward: { credits: 800, experience: 400, reputation: 50 },
      icon: "⭐"
    },
    "customer_favorite": {
      name: "客户最爱",
      description: "获得100%客户满意度",
      reward: { credits: 600, experience: 300, reputation: 40 },
      icon: "❤️"
    },
    "streak_master": {
      name: "连击大师",
      description: "连续完成50次配送",
      reward: { credits: 2000, experience: 1000, reputation: 100 },
      icon: "🔥"
    },
    "weather_warrior": {
      name: "天气战士",
      description: "在恶劣天气中完成10次配送",
      reward: { credits: 1000, experience: 500, reputation: 75 },
      icon: "🌪️"
    }
  };

  static getAchievement(achievementId: string) {
    return this.achievements[achievementId as keyof typeof this.achievements];
  }

  static getAllAchievements() {
    return { ...this.achievements };
  }
}

// 排行榜奖励系统
export class LeaderboardRewardSystem {
  private static weeklyRewards = [
    { rank: 1, credits: 5000, experience: 2000, reputation: 200, title: "配送之王" },
    { rank: 2, credits: 3000, experience: 1500, reputation: 150, title: "配送大师" },
    { rank: 3, credits: 2000, experience: 1000, reputation: 100, title: "配送专家" },
    { rank: 10, credits: 1000, experience: 500, reputation: 50, title: "优秀配送员" },
    { rank: 50, credits: 500, experience: 250, reputation: 25, title: "熟练配送员" }
  ];

  static getWeeklyReward(rank: number) {
    for (const reward of this.weeklyRewards) {
      if (rank <= reward.rank) {
        return reward;
      }
    }
    return null;
  }

  static getMonthlyReward(rank: number) {
    const weeklyReward = this.getWeeklyReward(rank);
    if (weeklyReward) {
      return {
        ...weeklyReward,
        credits: weeklyReward.credits * 4,
        experience: weeklyReward.experience * 4,
        reputation: weeklyReward.reputation * 4,
        title: `月度${weeklyReward.title}`
      };
    }
    return null;
  }
}

// 特殊事件奖励系统
export class SpecialEventRewardSystem {
  private static eventMultipliers = {
    "double_credits": { credits: 2.0, experience: 1.0, reputation: 1.0 },
    "double_exp": { credits: 1.0, experience: 2.0, reputation: 1.0 },
    "triple_rewards": { credits: 3.0, experience: 3.0, reputation: 3.0 },
    "reputation_boost": { credits: 1.0, experience: 1.0, reputation: 2.5 },
    "lucky_day": { credits: 1.5, experience: 1.5, reputation: 1.5 }
  };

  static applyEventMultiplier(reward: DeliveryReward, eventType: string): DeliveryReward {
    const multiplier = this.eventMultipliers[eventType as keyof typeof this.eventMultipliers];
    if (!multiplier) return reward;

    return {
      ...reward,
      credits: Math.round(reward.credits * multiplier.credits),
      experience: Math.round(reward.experience * multiplier.experience),
      reputation: Math.round(reward.reputation * multiplier.reputation)
    };
  }

  static getActiveEvents(): string[] {
    // 模拟活动检查逻辑
    const now = new Date();
    const events = [];

    // 周末双倍信用点
    if (now.getDay() === 0 || now.getDay() === 6) {
      events.push("double_credits");
    }

    // 每月第一周双倍经验
    if (now.getDate() <= 7) {
      events.push("double_exp");
    }

    // 随机幸运日（5%概率）
    if (Math.random() < 0.05) {
      events.push("lucky_day");
    }

    return events;
  }
}

// 导出所有系统
export {
  DeliveryRewardCalculator,
  RewardTierSystem,
  DailyRewardSystem,
  AchievementRewardSystem,
  LeaderboardRewardSystem,
  SpecialEventRewardSystem
};