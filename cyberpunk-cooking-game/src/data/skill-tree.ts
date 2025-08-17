// 技能树系统 - 赛博厨师技能发展
export interface Skill {
  id: string;
  name: string;
  description: string;
  cyberpunkTwist: string;
  category: "基础技能" | "专精技能" | "大师技能" | "传说技能";
  tier: number;
  maxLevel: number;
  currentLevel: number;
  prerequisites: string[];
  effects: {
    accuracy?: number;
    speed?: number;
    quality?: number;
    specialEffect?: string;
  };
  levelUpCost: {
    exp: number;
    credits: number;
    materials?: Array<{
      name: string;
      amount: number;
    }>;
  };
  icon: string;
  unlockLevel: number;
}

export const SKILL_TREE: Skill[] = [
  // 基础技能 - 第1层
  {
    id: "basic_knife_skills",
    name: "基础刀工",
    description: "掌握基本的切菜技巧，提高切菜精确度",
    cyberpunkTwist: "通过神经接口学习，肌肉记忆直接写入大脑",
    category: "基础技能",
    tier: 1,
    maxLevel: 5,
    currentLevel: 0,
    prerequisites: [],
    effects: {
      accuracy: 5,
      specialEffect: "切菜步骤精确度+10%"
    },
    levelUpCost: {
      exp: 100,
      credits: 200
    },
    icon: "🔪",
    unlockLevel: 1
  },

  {
    id: "heat_control",
    name: "火候控制",
    description: "学会精确控制烹饪温度和时间",
    cyberpunkTwist: "植入温度感应芯片，实时监控食材温度变化",
    category: "基础技能",
    tier: 1,
    maxLevel: 5,
    currentLevel: 0,
    prerequisites: [],
    effects: {
      accuracy: 8,
      specialEffect: "火候步骤容错率+15%"
    },
    levelUpCost: {
      exp: 120,
      credits: 250
    },
    icon: "🔥",
    unlockLevel: 1
  },

  {
    id: "seasoning_mastery",
    name: "调味精通",
    description: "掌握各种调料的搭配和用量",
    cyberpunkTwist: "味觉增强器植入，可以精确感知每种调料的分子结构",
    category: "基础技能",
    tier: 1,
    maxLevel: 5,
    currentLevel: 0,
    prerequisites: [],
    effects: {
      quality: 10,
      specialEffect: "调味步骤品质+20%"
    },
    levelUpCost: {
      exp: 110,
      credits: 220
    },
    icon: "🧂",
    unlockLevel: 1
  },

  // 专精技能 - 第2层
  {
    id: "molecular_gastronomy",
    name: "分子料理学",
    description: "掌握分子级别的烹饪技术",
    cyberpunkTwist: "使用纳米机器人重组食材分子结构",
    category: "专精技能",
    tier: 2,
    maxLevel: 8,
    currentLevel: 0,
    prerequisites: ["basic_knife_skills", "seasoning_mastery"],
    effects: {
      quality: 15,
      accuracy: 10,
      specialEffect: "解锁分子料理技法，品质+1级"
    },
    levelUpCost: {
      exp: 300,
      credits: 800,
      materials: [
        { name: "分子操控器", amount: 1 }
      ]
    },
    icon: "⚛️",
    unlockLevel: 5
  },

  {
    id: "quantum_timing",
    name: "量子计时",
    description: "掌握时间的精确控制，在关键时刻放慢时间",
    cyberpunkTwist: "植入时间感知芯片，可以感知微秒级的时间变化",
    category: "专精技能",
    tier: 2,
    maxLevel: 6,
    currentLevel: 0,
    prerequisites: ["heat_control"],
    effects: {
      accuracy: 20,
      speed: 5,
      specialEffect: "紧急时刻自动触发慢动作模式"
    },
    levelUpCost: {
      exp: 400,
      credits: 1000,
      materials: [
        { name: "时间晶体碎片", amount: 2 }
      ]
    },
    icon: "⏰",
    unlockLevel: 6
  },

  {
    id: "cyber_fusion_cooking",
    name: "赛博融合烹饪",
    description: "融合不同菜系的精华，创造独特口味",
    cyberpunkTwist: "AI辅助分析全球菜系数据，找到最佳融合方案",
    category: "专精技能",
    tier: 2,
    maxLevel: 7,
    currentLevel: 0,
    prerequisites: ["basic_knife_skills", "heat_control", "seasoning_mastery"],
    effects: {
      quality: 12,
      speed: 8,
      specialEffect: "可以混合不同菜系特色，创造融合菜谱"
    },
    levelUpCost: {
      exp: 350,
      credits: 900,
      materials: [
        { name: "文化数据芯片", amount: 3 }
      ]
    },
    icon: "🌐",
    unlockLevel: 7
  },

  // 大师技能 - 第3层
  {
    id: "neural_taste_prediction",
    name: "神经味觉预测",
    description: "通过神经网络预测食客的口味偏好",
    cyberpunkTwist: "连接城市数据网络，分析每个客户的味觉基因和偏好历史",
    category: "大师技能",
    tier: 3,
    maxLevel: 10,
    currentLevel: 0,
    prerequisites: ["molecular_gastronomy", "cyber_fusion_cooking"],
    effects: {
      quality: 25,
      accuracy: 15,
      specialEffect: "根据客户偏好自动调整菜谱，满意度+50%"
    },
    levelUpCost: {
      exp: 800,
      credits: 2500,
      materials: [
        { name: "神经网络芯片", amount: 1 },
        { name: "味觉数据库", amount: 1 }
      ]
    },
    icon: "🧠",
    unlockLevel: 12
  },

  {
    id: "holographic_presentation",
    name: "全息摆盘艺术",
    description: "使用全息技术创造视觉震撼的摆盘效果",
    cyberpunkTwist: "食物与全息投影完美融合，创造超现实的用餐体验",
    category: "大师技能",
    tier: 3,
    maxLevel: 8,
    currentLevel: 0,
    prerequisites: ["quantum_timing", "cyber_fusion_cooking"],
    effects: {
      quality: 30,
      specialEffect: "装盘步骤品质翻倍，解锁全息摆盘特效"
    },
    levelUpCost: {
      exp: 700,
      credits: 2000,
      materials: [
        { name: "全息投影器", amount: 1 },
        { name: "艺术程序模块", amount: 2 }
      ]
    },
    icon: "✨",
    unlockLevel: 10
  },

  {
    id: "time_dilation_mastery",
    name: "时间膨胀掌控",
    description: "完全掌控时间流速，在烹饪中创造时间奇迹",
    cyberpunkTwist: "植入时空操控器，可以在局部区域改变时间流速",
    category: "大师技能",
    tier: 3,
    maxLevel: 12,
    currentLevel: 0,
    prerequisites: ["quantum_timing", "molecular_gastronomy"],
    effects: {
      accuracy: 40,
      speed: 20,
      specialEffect: "可以暂停时间进行完美操作，失败率-80%"
    },
    levelUpCost: {
      exp: 1000,
      credits: 3000,
      materials: [
        { name: "时空稳定器", amount: 1 },
        { name: "量子处理器", amount: 2 }
      ]
    },
    icon: "⏳",
    unlockLevel: 15
  },

  // 传说技能 - 第4层
  {
    id: "reality_cooking",
    name: "现实烹饪术",
    description: "超越物理法则的终极烹饪技术",
    cyberpunkTwist: "操控现实的基本法则，让不可能的烹饪成为可能",
    category: "传说技能",
    tier: 4,
    maxLevel: 20,
    currentLevel: 0,
    prerequisites: ["neural_taste_prediction", "holographic_presentation", "time_dilation_mastery"],
    effects: {
      accuracy: 100,
      speed: 50,
      quality: 100,
      specialEffect: "解锁传说级菜谱，可以创造违反物理法则的料理"
    },
    levelUpCost: {
      exp: 5000,
      credits: 10000,
      materials: [
        { name: "现实操控核心", amount: 1 },
        { name: "传说级数据晶体", amount: 3 },
        { name: "神级厨师认证", amount: 1 }
      ]
    },
    icon: "🌟",
    unlockLevel: 25
  },

  {
    id: "dimensional_cuisine",
    name: "次元料理学",
    description: "从其他维度获取食材和烹饪灵感",
    cyberpunkTwist: "打开通往其他维度的传送门，获取超越想象的食材",
    category: "传说技能",
    tier: 4,
    maxLevel: 15,
    currentLevel: 0,
    prerequisites: ["reality_cooking"],
    effects: {
      quality: 200,
      specialEffect: "解锁次元食材，可以制作改变现实的料理"
    },
    levelUpCost: {
      exp: 8000,
      credits: 20000,
      materials: [
        { name: "次元门钥匙", amount: 1 },
        { name: "虚空精华", amount: 5 }
      ]
    },
    icon: "🌌",
    unlockLevel: 30
  }
];

// 技能分类
export const SKILL_CATEGORIES = {
  "基础技能": {
    name: "基础技能",
    color: "#10B981",
    description: "每个厨师都必须掌握的基本技能"
  },
  "专精技能": {
    name: "专精技能",
    color: "#3B82F6",
    description: "专业厨师的进阶技能"
  },
  "大师技能": {
    name: "大师技能",
    color: "#8B5CF6",
    description: "大师级厨师的高级技能"
  },
  "传说技能": {
    name: "传说技能",
    color: "#F59E0B",
    description: "传说中的终极烹饪技能"
  }
};

// 技能效果计算
export const calculateSkillEffects = (learnedSkills: Skill[]) => {
  return learnedSkills.reduce((total, skill) => {
    const levelMultiplier = skill.currentLevel;
    return {
      accuracy: total.accuracy + (skill.effects.accuracy || 0) * levelMultiplier,
      speed: total.speed + (skill.effects.speed || 0) * levelMultiplier,
      quality: total.quality + (skill.effects.quality || 0) * levelMultiplier
    };
  }, { accuracy: 0, speed: 0, quality: 0 });
};

// 检查技能是否可以学习
export const canLearnSkill = (skill: Skill, learnedSkills: Skill[], playerLevel: number) => {
  // 检查玩家等级
  if (playerLevel < skill.unlockLevel) {
    return { canLearn: false, reason: `需要达到 ${skill.unlockLevel} 级` };
  }

  // 检查前置技能
  for (const prerequisiteId of skill.prerequisites) {
    const prerequisite = learnedSkills.find(s => s.id === prerequisiteId);
    if (!prerequisite || prerequisite.currentLevel === 0) {
      const prerequisiteName = SKILL_TREE.find(s => s.id === prerequisiteId)?.name || prerequisiteId;
      return { canLearn: false, reason: `需要先学习: ${prerequisiteName}` };
    }
  }

  return { canLearn: true, reason: "" };
};

// 获取技能树布局数据（用于可视化）
export const getSkillTreeLayout = () => {
  const layout: { [tier: number]: Skill[] } = {};
  
  SKILL_TREE.forEach(skill => {
    if (!layout[skill.tier]) {
      layout[skill.tier] = [];
    }
    layout[skill.tier].push(skill);
  });
  
  return layout;
};

// 计算技能升级总成本
export const calculateUpgradeCost = (skill: Skill, targetLevel: number) => {
  let totalExp = 0;
  let totalCredits = 0;
  
  for (let level = skill.currentLevel + 1; level <= targetLevel; level++) {
    totalExp += skill.levelUpCost.exp * level;
    totalCredits += skill.levelUpCost.credits * level;
  }
  
  return { exp: totalExp, credits: totalCredits };
};

// 获取推荐学习路径
export const getRecommendedSkillPath = (playerLevel: number, playstyle: "速度" | "精确" | "品质" | "平衡") => {
  const recommendations: string[] = [];
  
  switch (playstyle) {
    case "速度":
      recommendations.push("heat_control", "quantum_timing", "time_dilation_mastery");
      break;
    case "精确":
      recommendations.push("basic_knife_skills", "quantum_timing", "neural_taste_prediction");
      break;
    case "品质":
      recommendations.push("seasoning_mastery", "molecular_gastronomy", "holographic_presentation");
      break;
    case "平衡":
      recommendations.push("basic_knife_skills", "heat_control", "seasoning_mastery", "cyber_fusion_cooking");
      break;
  }
  
  return recommendations.filter(skillId => {
    const skill = SKILL_TREE.find(s => s.id === skillId);
    return skill && skill.unlockLevel <= playerLevel;
  });
};