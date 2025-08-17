// 配送冒险事件系统 - 赛博朋克配送随机事件
export interface DeliveryEvent {
  id: string;
  name: string;
  description: string;
  type: "positive" | "negative" | "neutral" | "choice";
  probability: number;
  requirements?: {
    playerLevel?: number;
    equipment?: string[];
    reputation?: number;
  };
  effects: {
    credits?: number;
    reputation?: number;
    time?: number;
    health?: number;
    experience?: number;
  };
  choices?: Array<{
    text: string;
    effects: {
      credits?: number;
      reputation?: number;
      time?: number;
      health?: number;
      experience?: number;
    };
    requirements?: {
      skill?: string;
      equipment?: string;
      credits?: number;
    };
  }>;
  icon: string;
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
}

export const DELIVERY_EVENTS: DeliveryEvent[] = [
  // 正面事件
  {
    id: "cyber_shortcut",
    name: "赛博捷径",
    description: "你发现了一条通过废弃数据管道的隐秘路径，大大缩短了配送时间",
    type: "positive",
    probability: 0.15,
    effects: {
      time: -300, // 节省5分钟
      experience: 50
    },
    icon: "⚡",
    rarity: "common"
  },

  {
    id: "grateful_customer",
    name: "感激的顾客",
    description: "顾客对你的快速配送非常满意，给了额外的小费",
    type: "positive",
    probability: 0.12,
    effects: {
      credits: 200,
      reputation: 10
    },
    icon: "💰",
    rarity: "common"
  },

  {
    id: "corporate_bonus",
    name: "企业奖金",
    description: "大型企业客户对你的专业服务印象深刻，提供了丰厚的奖金",
    type: "positive",
    probability: 0.05,
    requirements: {
      reputation: 500
    },
    effects: {
      credits: 1000,
      reputation: 25,
      experience: 100
    },
    icon: "🏢",
    rarity: "rare"
  },

  // 负面事件
  {
    id: "traffic_jam",
    name: "交通堵塞",
    description: "城市中心发生了严重的交通事故，你被困在拥堵中",
    type: "negative",
    probability: 0.18,
    effects: {
      time: 600, // 延迟10分钟
      health: -5
    },
    icon: "🚗",
    rarity: "common"
  },

  {
    id: "gang_encounter",
    name: "帮派遭遇",
    description: "你遇到了敌对帮派成员，他们要求过路费",
    type: "choice",
    probability: 0.08,
    choices: [
      {
        text: "支付过路费",
        effects: {
          credits: -300,
          time: 120
        }
      },
      {
        text: "尝试逃跑",
        effects: {
          time: 300,
          health: -10,
          experience: 30
        }
      },
      {
        text: "与他们谈判",
        effects: {
          credits: -100,
          reputation: 5,
          experience: 50
        },
        requirements: {
          skill: "negotiation"
        }
      }
    ],
    icon: "⚔️",
    rarity: "uncommon"
  },

  {
    id: "cyber_virus",
    name: "网络病毒",
    description: "你的配送设备感染了恶意软件，导航系统出现故障",
    type: "negative",
    probability: 0.06,
    effects: {
      time: 900, // 延迟15分钟
      credits: -150 // 修复费用
    },
    icon: "🦠",
    rarity: "uncommon"
  },

  // 选择事件
  {
    id: "mysterious_package",
    name: "神秘包裹",
    description: "你发现了一个无人认领的神秘包裹，里面可能有有价值的东西",
    type: "choice",
    probability: 0.04,
    choices: [
      {
        text: "打开包裹",
        effects: {
          credits: 500,
          reputation: -20, // 可能是违法的
          experience: 75
        }
      },
      {
        text: "上交给当局",
        effects: {
          reputation: 50,
          experience: 25,
          credits: 100 // 奖励
        }
      },
      {
        text: "忽略包裹",
        effects: {
          experience: 10
        }
      }
    ],
    icon: "📦",
    rarity: "rare"
  },

  {
    id: "corporate_spy",
    name: "企业间谍",
    description: "一名企业间谍接近你，想要收买你获取竞争对手的信息",
    type: "choice",
    probability: 0.03,
    requirements: {
      playerLevel: 10,
      reputation: 300
    },
    choices: [
      {
        text: "接受贿赂",
        effects: {
          credits: 2000,
          reputation: -100,
          experience: 100
        }
      },
      {
        text: "拒绝并举报",
        effects: {
          reputation: 100,
          experience: 150,
          credits: 500
        }
      },
      {
        text: "假装同意，实际是双重间谍",
        effects: {
          credits: 1500,
          reputation: 50,
          experience: 200
        },
        requirements: {
          skill: "deception"
        }
      }
    ],
    icon: "🕵️",
    rarity: "epic"
  },

  // 传说事件
  {
    id: "quantum_anomaly",
    name: "量子异常",
    description: "你遇到了罕见的量子时空异常，可能会改变配送的结果",
    type: "choice",
    probability: 0.01,
    requirements: {
      playerLevel: 20
    },
    choices: [
      {
        text: "进入异常区域",
        effects: {
          time: -1800, // 节省30分钟（时空扭曲）
          experience: 500,
          health: -20
        }
      },
      {
        text: "绕过异常区域",
        effects: {
          time: 600,
          experience: 50
        }
      },
      {
        text: "研究异常现象",
        effects: {
          experience: 300,
          credits: 1000,
          time: 300
        },
        requirements: {
          equipment: "quantum_scanner"
        }
      }
    ],
    icon: "🌌",
    rarity: "legendary"
  }
];

// 随机事件生成器
export class DeliveryEventGenerator {
  private playerLevel: number;
  private playerReputation: number;
  private playerEquipment: string[];
  private eventHistory: string[];

  constructor(playerLevel: number, playerReputation: number, playerEquipment: string[] = []) {
    this.playerLevel = playerLevel;
    this.playerReputation = playerReputation;
    this.playerEquipment = playerEquipment;
    this.eventHistory = [];
  }

  // 生成随机事件
  generateEvent(): DeliveryEvent | null {
    // 过滤符合条件的事件
    const availableEvents = DELIVERY_EVENTS.filter(event => {
      // 检查等级要求
      if (event.requirements?.playerLevel && this.playerLevel < event.requirements.playerLevel) {
        return false;
      }

      // 检查声望要求
      if (event.requirements?.reputation && this.playerReputation < event.requirements.reputation) {
        return false;
      }

      // 检查装备要求
      if (event.requirements?.equipment) {
        const hasRequiredEquipment = event.requirements.equipment.every(eq => 
          this.playerEquipment.includes(eq)
        );
        if (!hasRequiredEquipment) {
          return false;
        }
      }

      // 避免重复事件（最近5个事件）
      if (this.eventHistory.slice(-5).includes(event.id)) {
        return false;
      }

      return true;
    });

    if (availableEvents.length === 0) {
      return null;
    }

    // 根据概率和稀有度选择事件
    const totalWeight = availableEvents.reduce((sum, event) => {
      const rarityMultiplier = this.getRarityMultiplier(event.rarity);
      return sum + (event.probability * rarityMultiplier);
    }, 0);

    let random = Math.random() * totalWeight;
    
    for (const event of availableEvents) {
      const rarityMultiplier = this.getRarityMultiplier(event.rarity);
      const weight = event.probability * rarityMultiplier;
      
      if (random <= weight) {
        this.eventHistory.push(event.id);
        return event;
      }
      
      random -= weight;
    }

    return availableEvents[0]; // 备选方案
  }

  // 获取稀有度权重
  private getRarityMultiplier(rarity: string): number {
    switch (rarity) {
      case "common": return 1.0;
      case "uncommon": return 0.7;
      case "rare": return 0.4;
      case "epic": return 0.2;
      case "legendary": return 0.05;
      default: return 1.0;
    }
  }

  // 更新玩家状态
  updatePlayerStatus(level: number, reputation: number, equipment: string[]) {
    this.playerLevel = level;
    this.playerReputation = reputation;
    this.playerEquipment = equipment;
  }

  // 获取事件历史
  getEventHistory(): string[] {
    return [...this.eventHistory];
  }

  // 清除事件历史
  clearEventHistory() {
    this.eventHistory = [];
  }
}

// 事件效果计算器
export class EventEffectCalculator {
  // 计算事件效果
  static calculateEffects(
    event: DeliveryEvent, 
    choice?: number,
    playerStats?: {
      level: number;
      reputation: number;
      skills: Record<string, number>;
    }
  ) {
    let effects = { ...event.effects };

    // 如果是选择事件，使用选择的效果
    if (event.type === "choice" && choice !== undefined && event.choices) {
      const selectedChoice = event.choices[choice];
      if (selectedChoice) {
        effects = { ...selectedChoice.effects };
      }
    }

    // 根据玩家等级调整效果
    if (playerStats) {
      const levelMultiplier = 1 + (playerStats.level - 1) * 0.05;
      
      if (effects.credits) {
        effects.credits = Math.round(effects.credits * levelMultiplier);
      }
      
      if (effects.experience) {
        effects.experience = Math.round(effects.experience * levelMultiplier);
      }
    }

    return effects;
  }

  // 检查选择要求
  static canMakeChoice(
    choice: any,
    playerStats: {
      level: number;
      credits: number;
      skills: Record<string, number>;
      equipment: string[];
    }
  ): boolean {
    if (!choice.requirements) {
      return true;
    }

    // 检查技能要求
    if (choice.requirements.skill) {
      const skillLevel = playerStats.skills[choice.requirements.skill] || 0;
      if (skillLevel < 1) {
        return false;
      }
    }

    // 检查装备要求
    if (choice.requirements.equipment) {
      if (!playerStats.equipment.includes(choice.requirements.equipment)) {
        return false;
      }
    }

    // 检查信用点要求
    if (choice.requirements.credits) {
      if (playerStats.credits < choice.requirements.credits) {
        return false;
      }
    }

    return true;
  }
}

// 事件统计系统
export class EventStatistics {
  private eventCounts: Record<string, number> = {};
  private totalEvents: number = 0;

  // 记录事件
  recordEvent(eventId: string) {
    this.eventCounts[eventId] = (this.eventCounts[eventId] || 0) + 1;
    this.totalEvents++;
  }

  // 获取事件统计
  getEventStats() {
    return {
      totalEvents: this.totalEvents,
      eventCounts: { ...this.eventCounts },
      mostCommonEvent: this.getMostCommonEvent(),
      eventDistribution: this.getEventDistribution()
    };
  }

  // 获取最常见事件
  private getMostCommonEvent(): string | null {
    let maxCount = 0;
    let mostCommon = null;

    for (const [eventId, count] of Object.entries(this.eventCounts)) {
      if (count > maxCount) {
        maxCount = count;
        mostCommon = eventId;
      }
    }

    return mostCommon;
  }

  // 获取事件分布
  private getEventDistribution() {
    const distribution: Record<string, number> = {};
    
    for (const [eventId, count] of Object.entries(this.eventCounts)) {
      distribution[eventId] = count / this.totalEvents;
    }

    return distribution;
  }

  // 重置统计
  reset() {
    this.eventCounts = {};
    this.totalEvents = 0;
  }
}

// 根据事件类型获取事件
export const getEventsByType = (type: string) => {
  return DELIVERY_EVENTS.filter(event => event.type === type);
};

// 根据稀有度获取事件
export const getEventsByRarity = (rarity: string) => {
  return DELIVERY_EVENTS.filter(event => event.rarity === rarity);
};

// 获取玩家可用事件
export const getAvailableEvents = (playerLevel: number, playerReputation: number) => {
  return DELIVERY_EVENTS.filter(event => {
    if (event.requirements?.playerLevel && playerLevel < event.requirements.playerLevel) {
      return false;
    }
    if (event.requirements?.reputation && playerReputation < event.requirements.reputation) {
      return false;
    }
    return true;
  });
};