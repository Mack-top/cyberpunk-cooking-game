import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Gem, 
  Coins, 
  Crown, 
  Star, 
  Calendar,
  Trophy,
  Shield,
  Sword,
  Heart,
  Users,
  Gift,
  Zap
} from "lucide-react";

// 游戏数据模型
const ULTRA_COMPLEX_DATA = {
  rechargeSystem: {
    packages: [
      {
        id: "basic",
        name: "基础充值包",
        price: 30,
        credits: 3000,
        gems: 300,
        vip_level: 1,
        vip_days: 30,
        discount: 0,
        bonus_items: [
          {name: "经验加成卡", quantity: 5, rarity: "普通"},
          {name: "随机装备箱", quantity: 1, rarity: "稀有"}
        ],
        special_effects: ["每日登录奖励+10%"],
        popularity: 65,
        sales_count: 12500
      },
      {
        id: "premium",
        name: "高级充值包",
        price: 98,
        credits: 10000,
        gems: 1200,
        vip_level: 2,
        vip_days: 30,
        discount: 15,
        bonus_items: [
          {name: "经验加成卡", quantity: 10, rarity: "普通"},
          {name: "随机装备箱", quantity: 3, rarity: "稀有"},
          {name: "角色皮肤碎片", quantity: 50, rarity: "史诗"}
        ],
        special_effects: ["每日登录奖励+20%", "装备掉落率+5%"],
        popularity: 78,
        sales_count: 8700
      },
      {
        id: "deluxe",
        name: "豪华充值包",
        price: 198,
        credits: 22000,
        gems: 3000,
        vip_level: 3,
        vip_days: 30,
        discount: 25,
        bonus_items: [
          {name: "经验加成卡", quantity: 20, rarity: "普通"},
          {name: "随机装备箱", quantity: 5, rarity: "稀有"},
          {name: "角色皮肤碎片", quantity: 150, rarity: "史诗"},
          {name: "限定武器", quantity: 1, rarity: "传说"}
        ],
        special_effects: ["每日登录奖励+30%", "装备掉落率+10%", "战斗经验+15%"],
        popularity: 92,
        sales_count: 5300
      }
    ],
    vip_privileges: {
      "1": ["每日签到奖励+10%", "商城折扣5%", "VIP专属聊天频道"],
      "2": ["每日签到奖励+20%", "商城折扣10%", "VIP专属聊天频道", "每日免费抽奖次数+1"],
      "3": ["每日签到奖励+30%", "商城折扣15%", "VIP专属聊天频道", "每日免费抽奖次数+2", "专属头像框"],
      "4": ["每日签到奖励+40%", "商城折扣20%", "VIP专属聊天频道", "每日免费抽奖次数+3", "专属头像框", "专属称号"],
      "5": ["每日签到奖励+50%", "商城折扣25%", "VIP专属聊天频道", "每日免费抽奖次数+5", "专属头像框", "专属称号", "专属坐骑"]
    },
    user_recharge_history: [
      {date: "2025-08-01", amount: 30, package: "基础充值包"},
      {date: "2025-07-15", amount: 98, package: "高级充值包"},
      {date: "2025-06-20", amount: 198, package: "豪华充值包"}
    ],
    monthly_card: {
      price: 30,
      daily_gems: 100,
      total_gems: 3000,
      bonus_items: [{name: "月卡专属头像框", quantity: 1, rarity: "稀有"}],
      active: true,
      days_remaining: 18
    }
  },
  eventSystem: {
    current_events: [
      {
        id: "summer_festival",
        name: "赛博夏日祭",
        description: "参与夏日祭活动，收集特殊材料制作限定料理，获取丰厚奖励！",
        start_date: "2025-08-01T00:00:00Z",
        end_date: "2025-08-15T23:59:59Z",
        progress: 75,
        rewards: [
          {name: "夏日限定头像框", rarity: "稀有", claimed: true},
          {name: "夏日特调饮料配方", rarity: "史诗", claimed: false},
          {name: "赛博沙滩椅装饰", rarity: "传说", claimed: false}
        ],
        tasks: [
          {name: "收集阳光果", progress: 45, target: 50, reward: "阳光徽章"},
          {name: "制作夏日特饮", progress: 8, target: 10, reward: "饮料大师称号"},
          {name: "参与沙滩排球", progress: 3, target: 5, reward: "沙滩排球装饰"}
        ]
      },
      {
        id: "tech_revolution",
        name: "科技革命",
        description: "探索最新科技，升级你的烹饪设备，解锁未来料理！",
        start_date: "2025-07-20T00:00:00Z",
        end_date: "2025-08-20T23:59:59Z",
        progress: 40,
        rewards: [
          {name: "量子烹饪手套", rarity: "史诗", claimed: false},
          {name: "纳米调味瓶", rarity: "稀有", claimed: true},
          {name: "全息菜谱投影仪", rarity: "传说", claimed: false}
        ],
        tasks: [
          {name: "收集科技碎片", progress: 120, target: 200, reward: "科技徽章"},
          {name: "升级烹饪站", progress: 2, target: 3, reward: "科技厨师称号"},
          {name: "制作未来料理", progress: 5, target: 15, reward: "未来主义装饰"}
        ]
      }
    ],
    upcoming_events: [
      {
        id: "cyber_halloween",
        name: "赛博万圣节",
        description: "在霓虹灯下的万圣节，制作特殊的恐怖料理，参与城市狂欢！",
        start_date: "2025-10-25T00:00:00Z",
        end_date: "2025-11-02T23:59:59Z"
      },
      {
        id: "winter_nexus",
        name: "冬日联结",
        description: "在数字雪花中庆祝冬季，制作温暖的特色料理，共享虚拟壁炉！",
        start_date: "2025-12-15T00:00:00Z",
        end_date: "2025-12-31T23:59:59Z"
      }
    ],
    past_events: [
      {
        id: "digital_spring",
        name: "数字春节",
        description: "庆祝虚拟世界的新生，制作象征重生的料理！",
        start_date: "2025-03-01T00:00:00Z",
        end_date: "2025-03-15T23:59:59Z",
        completed: true,
        rewards_claimed: ["春日头像框", "数字花园装饰", "新生配方集"]
      }
    ],
    daily_tasks: [
      {name: "完成3次配送", progress: 2, target: 3, reward: "经验值×100"},
      {name: "制作5道主菜", progress: 5, target: 5, reward: "金币×500", completed: true},
      {name: "使用稀有食材", progress: 1, target: 3, reward: "稀有食材箱×1"}
    ],
    weekly_tasks: [
      {name: "完成15次配送", progress: 8, target: 15, reward: "经验值×500"},
      {name: "制作3道传说料理", progress: 1, target: 3, reward: "传说食材×1"},
      {name: "获得5星评价10次", progress: 7, target: 10, reward: "高级厨具箱×1"}
    ]
  },
  characterSystem: {
    basic_info: {
      name: "霓虹刀客",
      level: 42,
      experience: 78500,
      next_level_exp: 85000,
      credits: 156800,
      gems: 2340,
      energy: 85,
      max_energy: 100,
      reputation: 4250,
      cooking_rank: "大师级厨师",
      title: "量子美食家",
      creation_date: "2025-01-15T08:30:00Z",
      play_time: "320小时35分钟"
    },
    attributes: {
      strength: 65,
      dexterity: 80,
      constitution: 55,
      intelligence: 90,
      wisdom: 75,
      charisma: 60,
      luck: 45,
      cooking_skill: 95,
      tech_aptitude: 85,
      business_sense: 70
    },
    appearance: {
      gender: "非二元性别",
      height: 178,
      body_type: "修长",
      skin_tone: "橄榄色",
      hair_style: "赛博朋克莫霍克",
      hair_color: "霓虹蓝",
      eye_color: "紫色义眼",
      facial_features: "面部轻微机械改造",
      notable_features: "左臂全机械义肢",
      current_outfit: "高科技厨师服"
    },
    biography: {
      background: "曾是一名街头美食小贩，在一次意外中失去左臂，后被知名餐厅老板发掘，安装了高科技义肢，开始了专业厨师生涯。",
      personality: "创新、固执、追求完美，对食材有着近乎偏执的热爱。",
      goals: "开设自己的未来主义餐厅，融合传统烹饪与高科技手法。",
      relationships: ["与城市AI'厨神'有特殊联系", "食材供应商'暗影'是童年好友", "与竞争对手'钢铁主厨'有宿怨"]
    }
  },
  skillSystem: {
    active_skills: [
      {
        id: "quantum_slice",
        name: "量子切片",
        level: 5,
        max_level: 10,
        type: "烹饪技巧",
        description: "使用量子刀具，以微观精度切割食材，完美保留食材的分子结构。",
        cooldown: 30,
        energy_cost: 15,
        effects: ["切割精度+50%", "食材新鲜度保持时间+30%"],
        synergies: ["分子料理", "精准手法"],
        upgrade_materials: ["量子刀刃碎片", "纳米磨刀石"]
      },
      {
        id: "neural_taste",
        name: "神经味觉",
        level: 8,
        max_level: 10,
        type: "感官增强",
        description: "激活味蕾神经接口，精确感知食材的味道分子组成，创造完美的味道平衡。",
        cooldown: 60,
        energy_cost: 25,
        effects: ["调味精准度+75%", "顾客满意度+20%"],
        synergies: ["分子料理", "创意烹饪"],
        upgrade_materials: ["神经增强器", "味觉校准芯片"]
      },
      {
        id: "flash_cook",
        name: "闪电烹饪",
        level: 3,
        max_level: 5,
        type: "时间操控",
        description: "短暂加速时间流，大幅提高烹饪速度，但会消耗大量能量。",
        cooldown: 300,
        energy_cost: 50,
        effects: ["烹饪速度+200%", "持续15秒"],
        synergies: ["高效厨房", "时间管理"],
        upgrade_materials: ["时间碎片", "能量电池"]
      }
    ],
    passive_skills: [
      {
        id: "ingredient_memory",
        name: "食材记忆",
        level: 7,
        max_level: 10,
        description: "大脑植入芯片记录每种接触过的食材特性，提高食材利用效率。",
        effects: ["食材利用率+35%", "稀有食材发现几率+15%"],
        synergies: ["资源管理", "食材学专家"]
      },
      {
        id: "cyber_efficiency",
        name: "赛博效率",
        level: 10,
        max_level: 10,
        description: "机械义肢优化，提高所有烹饪动作的效率和精准度。",
        effects: ["烹饪速度+25%", "失误率-40%", "能量消耗-15%"],
        synergies: ["机械专精", "高效厨房"]
      }
    ],
    skill_trees: [
      {
        name: "分子料理",
        level: 8,
        max_level: 10,
        progress: 80,
        unlocked_skills: ["量子切片", "分子重构", "态相转换"],
        next_unlock: "原子调味"
      },
      {
        name: "未来主义烹饪",
        level: 6,
        max_level: 10,
        progress: 60,
        unlocked_skills: ["全息投影菜品", "感官增强料理"],
        next_unlock: "记忆触发美食"
      },
      {
        name: "传统技艺",
        level: 9,
        max_level: 10,
        progress: 90,
        unlocked_skills: ["完美刀工", "火候掌控", "食材平衡"],
        next_unlock: "灵魂料理"
      }
    ],
    skill_points: 5,
    total_skills_unlocked: 24,
    mastery_level: "创新大师"
  },
  equipmentSystem: {
    equipped_items: {
      head: {
        id: "neuro_chef_headset",
        name: "神经厨师头显",
        rarity: "史诗",
        level: 45,
        stats: {
          perception: +15,
          taste_sensitivity: +25,
          recipe_memory: +30
        },
        effects: ["菜谱记忆容量+200", "味道分析精度+35%"],
        durability: 87,
        max_durability: 100,
        appearance: "一款贴合头部的轻量级装置，带有全息投影显示屏和味觉神经接口"
      },
      body: {
        id: "quantum_chef_coat",
        name: "量子厨师外套",
        rarity: "传说",
        level: 50,
        stats: {
          heat_resistance: +40,
          cold_resistance: +40,
          energy_efficiency: +20
        },
        effects: ["温度调节自适应", "污渍自清洁", "能量消耗-15%"],
        durability: 92,
        max_durability: 100,
        appearance: "深蓝色外套，带有发光的量子纤维纹路，可以根据环境调整温度和硬度"
      },
      hands: {
        id: "precision_cyber_gloves",
        name: "精准赛博手套",
        rarity: "稀有",
        level: 42,
        stats: {
          dexterity: +30,
          cutting_precision: +25,
          heat_control: +15
        },
        effects: ["切割精度+30%", "触觉反馈增强", "微量调味控制"],
        durability: 65,
        max_durability: 100,
        appearance: "贴合手部的黑色手套，指尖有特殊传感器，可以精确控制力度和温度"
      },
      legs: {
        id: "mobility_chef_pants",
        name: "机动厨师裤",
        rarity: "稀有",
        level: 40,
        stats: {
          movement_speed: +20,
          stamina: +15,
          carrying_capacity: +25
        },
        effects: ["移动噪音降低", "口袋空间扩展", "疲劳恢复+10%"],
        durability: 78,
        max_durability: 100,
        appearance: "黑色轻量化厨师裤，带有多个功能口袋和肌肉辅助系统"
      },
      feet: {
        id: "anti_slip_boots",
        name: "防滑厨师靴",
        rarity: "普通",
        level: 38,
        stats: {
          stability: +30,
          comfort: +25,
          movement_speed: +10
        },
        effects: ["完全防滑", "长时间站立疲劳减轻", "静音移动"],
        durability: 60,
        max_durability: 100,
        appearance: "黑色厨师靴，鞋底有特殊防滑纹路，内部有减震和支撑系统"
      },
      accessory1: {
        id: "time_management_watch",
        name: "时间管理手表",
        rarity: "史诗",
        level: 45,
        stats: {
          time_awareness: +35,
          multitasking: +20,
          precision: +15
        },
        effects: ["烹饪计时精确到毫秒", "多任务提醒系统", "时间扭曲（冷却中）"],
        durability: 90,
        max_durability: 100,
        appearance: "金属表带手表，表面是全息投影显示屏，可显示多个时区和多个计时器"
      },
      accessory2: {
        id: "flavor_analyzer_pendant",
        name: "风味分析吊坠",
        rarity: "稀有",
        level: 42,
        stats: {
          taste_analysis: +30,
          ingredient_compatibility: +25,
          creativity: +15
        },
        effects: ["食材相性分析", "味道平衡建议", "创意灵感生成"],
        durability: 85,
        max_durability: 100,
        appearance: "一个小巧的金属吊坠，内置微型分析仪，可以扫描和分析食材的分子组成"
      }
    },
    inventory: [
      {
        id: "molecular_knife",
        name: "分子料理刀",
        type: "工具",
        rarity: "史诗",
        level: 44,
        stats: {
          cutting_precision: +40,
          molecular_stability: +30,
          energy_efficiency: +15
        },
        effects: ["分子级切割", "保持食材分子结构完整", "切割厚度可精确到微米"],
        durability: 95,
        max_durability: 100
      },
      {
        id: "thermal_control_gloves",
        name: "热控手套",
        type: "手部装备",
        rarity: "稀有",
        level: 40,
        stats: {
          heat_resistance: +50,
          temperature_control: +35,
          dexterity: +10
        },
        effects: ["精确温度控制", "热能回收利用", "防烫伤保护"],
        durability: 80,
        max_durability: 100
      }
    ]
  },
  socialSystem: {
    friends: [
      {
        id: "cyber_samurai",
        name: "赛博武士",
        level: 50,
        cooking_rank: "传奇厨师",
        online_status: "在线",
        friendship_level: 8,
        last_interaction: "2025-08-15T18:30:00Z",
        gifts_sent: 12,
        gifts_received: 15,
        favorite_dish: "量子寿司",
        notes: "最早的游戏好友，经常一起参加烹饪比赛"
      },
      {
        id: "neon_witch",
        name: "霓虹女巫",
        level: 45,
        cooking_rank: "大师级厨师",
        online_status: "离线",
        friendship_level: 6,
        last_interaction: "2025-08-10T22:15:00Z",
        gifts_sent: 8,
        gifts_received: 7,
        favorite_dish: "魔法蘑菇汤",
        notes: "擅长制作奇特的饮品，有时会提供稀有食材"
      },
      {
        id: "data_ghost",
        name: "数据幽灵",
        level: 60,
        cooking_rank: "传说厨神",
        online_status: "隐身",
        friendship_level: 10,
        last_interaction: "2025-08-16T03:45:00Z",
        gifts_sent: 25,
        gifts_received: 28,
        favorite_dish: "数字化分子料理",
        notes: "神秘的顶级玩家，偶尔会分享稀有配方"
      }
    ],
    guild: {
      id: "quantum_cuisine",
      name: "量子美食家",
      level: 15,
      members: 48,
      max_members: 50,
      leader: "data_ghost",
      officers: ["cyber_samurai", "霓虹刀客"],
      founded_date: "2025-03-01T00:00:00Z",
      description: "致力于探索分子料理与未来烹饪技术的顶尖厨师公会",
      emblem: "量子纠缠的厨刀",
      banner_color: "#00FFAA",
      weekly_contribution: 1250,
      total_contribution: 28500,
      rank: 3,
      territory: "新赛博区中心餐厅",
      buffs: ["食材新鲜度+20%", "烹饪经验+15%", "稀有食材发现率+10%"]
    },
    messages: [
      {
        from: "cyber_samurai",
        timestamp: "2025-08-16T19:30:00Z",
        content: "嘿，明天的公会挑战赛准备好了吗？我们需要准备一道分子料理。",
        read: true
      },
      {
        from: "neon_witch",
        timestamp: "2025-08-15T14:22:00Z",
        content: "我找到了一些稀有的赛博辣椒，要不要交换一些？",
        read: true
      },
      {
        from: "guild_system",
        timestamp: "2025-08-16T08:00:00Z",
        content: "公会每周贡献已重置。本周目标：筹集50000信用点用于升级公会厨房。",
        read: false
      }
    ],
    reputation: {
      "新赛博区": {
        level: "受尊敬",
        points: 8500,
        next_level: 10000,
        special_access: ["高级食材市场", "赛博区烹饪大赛参赛资格"],
        quests_completed: 35
      },
      "旧城区": {
        level: "知名",
        points: 5200,
        next_level: 7500,
        special_access: ["传统食材批发市场"],
        quests_completed: 22
      },
      "地下城": {
        level: "中立",
        points: 2100,
        next_level: 5000,
        special_access: [],
        quests_completed: 8
      }
    }
  },
  guildSystem: {
    guild_info: {
      id: "quantum_cuisine",
      name: "量子美食家",
      level: 15,
      exp: 28500,
      next_level_exp: 30000,
      founded: "2025-03-01T00:00:00Z",
      motto: "用科技重新定义美食",
      description: "我们是一群热爱未来烹饪技术的厨师，致力于将量子物理学原理应用到烹饪中，创造前所未有的味觉体验。",
      emblem: {
        background: "深蓝色量子场",
        foreground: "金色纠缠厨刀",
        border: "霓虹蓝光环",
        special_effect: "量子波动"
      },
      colors: {
        primary: "#00FFAA",
        secondary: "#0088FF",
        accent: "#FF00AA"
      }
    },
    members: {
      total: 48,
      max: 50,
      online: 12,
      roles: {
        leader: {
          id: "data_ghost",
          name: "数据幽灵",
          joined: "2025-03-01T00:00:00Z",
          contribution: 85000,
          last_active: "2025-08-16T03:45:00Z"
        },
        officers: [
          {
            id: "cyber_samurai",
            name: "赛博武士",
            joined: "2025-03-02T00:00:00Z",
            contribution: 75000,
            last_active: "2025-08-16T19:30:00Z",
            responsibilities: ["招募", "活动组织"]
          },
          {
            id: "player",
            name: "霓虹刀客",
            joined: "2025-03-05T00:00:00Z",
            contribution: 68000,
            last_active: "2025-08-17T10:15:00Z",
            responsibilities: ["食材管理", "技术研发"]
          }
        ],
        elites: [
          {
            id: "neon_witch",
            name: "霓虹女巫",
            joined: "2025-03-10T00:00:00Z",
            contribution: 52000,
            last_active: "2025-08-10T22:15:00Z"
          },
          {
            id: "chrome_chef",
            name: "铬合金厨师",
            joined: "2025-03-15T00:00:00Z",
            contribution: 48000,
            last_active: "2025-08-16T15:20:00Z"
          }
        ]
      }
    }
  },
  achievementSystem: {
    categories: [
      {
        id: "combat",
        name: "战斗成就",
        icon: "⚔️",
        achievements: [
          {
            id: "first_kill",
            name: "初次击杀",
            description: "击败第一个敌人",
            rarity: "普通",
            progress: 1,
            max_progress: 1,
            completed: true,
            reward: {experience: 100, title: "新手战士"},
            unlock_date: "2025-06-20T10:30:00Z"
          },
          {
            id: "combo_master",
            name: "连击大师",
            description: "达成100连击",
            rarity: "史诗",
            progress: 156,
            max_progress: 100,
            completed: true,
            reward: {experience: 5000, title: "连击大师", item: "连击徽章"},
            unlock_date: "2025-07-15T14:20:00Z"
          },
          {
            id: "legendary_slayer",
            name: "传说杀手",
            description: "击败100个传说级敌人",
            rarity: "传说",
            progress: 67,
            max_progress: 100,
            completed: false,
            reward: {experience: 50000, title: "传说杀手", item: "传说武器"}
          }
        ]
      },
      {
        id: "cooking",
        name: "烹饪成就",
        icon: "🍳",
        achievements: [
          {
            id: "master_chef",
            name: "料理大师",
            description: "制作1000道料理",
            rarity: "史诗",
            progress: 1247,
            max_progress: 1000,
            completed: true,
            reward: {experience: 10000, title: "料理大师"},
            unlock_date: "2025-08-01T09:15:00Z"
          },
          {
            id: "quantum_cuisine",
            name: "量子美食家",
            description: "制作第一道量子料理",
            rarity: "传说",
            progress: 1,
            max_progress: 1,
            completed: true,
            reward: {experience: 25000, title: "量子美食家", item: "量子厨具"},
            unlock_date: "2025-08-10T16:45:00Z"
          }
        ]
      }
    ],
    statistics: {
      total_achievements: 156,
      completed_achievements: 89,
      completion_rate: 57.1,
      achievement_points: 12450,
      rare_achievements: 23,
      legendary_achievements: 8,
      mythic_achievements: 2
    },
    recent_unlocks: [
      {name: "量子美食家", date: "2025-08-10", rarity: "传说"},
      {name: "连击大师", date: "2025-07-15", rarity: "史诗"},
      {name: "探索者", date: "2025-07-08", rarity: "稀有"}
    ]
  }
};

// 主组件
const AdvancedSystemsComplete = () => {
  const [activeTab, setActiveTab] = useState("recharge");
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [playerData, setPlayerData] = useState(ULTRA_COMPLEX_DATA);

  // 充值处理函数
  const handleRecharge = (packageId: number) => {
    const package_info = ULTRA_COMPLEX_DATA.rechargeSystem.packages.find(p => p.id === packageId);
    if (package_info) {
      // 模拟充值成功
      console.log(`充值成功: ${package_info.name} - ¥${package_info.price}`);
      // 这里可以添加实际的支付逻辑
    }
  };

  // 渲染充值系统
  const renderRechargeSystem = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ULTRA_COMPLEX_DATA.rechargeSystem.packages.map((pkg) => (
          <Card key={pkg.id} className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
            {pkg.discount > 0 && (
              <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                -{pkg.discount}%
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-cyan-300 flex items-center gap-2">
                <Gem className="w-5 h-5" />
                {pkg.name}
              </CardTitle>
              <CardDescription className="text-gray-400">
                VIP{pkg.vip_level} · {pkg.vip_days}天
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">¥{pkg.price}</div>
                <div className="text-sm text-gray-400">
                  {pkg.credits.toLocaleString()} 信用点 + {pkg.gems} 宝石
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-cyan-300">奖励物品:</h4>
                {pkg.bonus_items.map((item, index) => (
                  <div key={index} className="flex justify-between text-xs">
                    <span className="text-gray-300">{item.name} x{item.quantity}</span>
                    <Badge variant="outline" className={`text-xs ${
                      item.rarity === '传说' ? 'border-orange-500 text-orange-400' :
                      item.rarity === '史诗' ? 'border-purple-500 text-purple-400' :
                      item.rarity === '稀有' ? 'border-blue-500 text-blue-400' :
                      'border-gray-500 text-gray-400'
                    }`}>
                      {item.rarity}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-cyan-300">特殊效果:</h4>
                {pkg.special_effects.map((effect, index) => (
                  <div key={index} className="text-xs text-green-400 flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {effect}
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-xs text-gray-400">
                <span>热度: {pkg.popularity}%</span>
                <span>销量: {pkg.sales_count.toLocaleString()}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                onClick={() => handleRecharge(pkg.id)}
              >
                <Coins className="w-4 h-4 mr-2" />
                立即充值
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* VIP特权展示 */}
      <Card className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-yellow-400 flex items-center gap-2">
            <Crown className="w-5 h-5" />
            VIP特权系统
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Object.entries(ULTRA_COMPLEX_DATA.rechargeSystem.vip_privileges).map(([level, privileges]) => (
              <div key={level} className="text-center">
                <div className="text-lg font-bold text-yellow-400 mb-2">VIP {level}</div>
                <div className="space-y-1">
                  {privileges.map((privilege, index) => (
                    <div key={index} className="text-xs text-gray-300 bg-gray-800/50 px-2 py-1 rounded">
                      {privilege}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // 渲染成就系统
  const renderAchievementSystem = () => (
    <div className="space-y-6">
      {/* 成就概览 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 成就统计 */}
        <Card className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">成就统计</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 flex items-center justify-center">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-cyan-600 text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center">
                  {playerData.achievementSystem.level}
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <h3 className="text-xl font-bold text-cyan-300">成就大师</h3>
                <p className="text-sm text-gray-400">等级 {playerData.achievementSystem.level}</p>
              </div>
              
              <div className="w-full mt-4 space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>成就点数</span>
                  <span>{playerData.achievementSystem.points}/{playerData.achievementSystem.next_level_points}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-amber-500 h-2 rounded-full" 
                    style={{ width: `${(playerData.achievementSystem.points / playerData.achievementSystem.next_level_points) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-400">
                  {playerData.achievementSystem.completed}
                </div>
                <div className="text-xs text-gray-400">已完成</div>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-cyan-300">
                  {playerData.achievementSystem.total - playerData.achievementSystem.completed}
                </div>
                <div className="text-xs text-gray-400">未完成</div>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-green-400">
                  {playerData.achievementSystem.points}
                </div>
                <div className="text-xs text-gray-400">成就点数</div>
              </div>
              <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">
                  {Math.round((playerData.achievementSystem.completed / playerData.achievementSystem.total) * 100)}%
                </div>
                <div className="text-xs text-gray-400">完成率</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-cyan-300">成就奖励:</h4>
              <div className="space-y-1">
                {playerData.achievementSystem.rewards.map((reward, index) => (
                  <div key={index} className="flex justify-between text-xs">
                    <span className="text-gray-300">{reward.name}</span>
                    <span className="text-green-400">+{reward.value}{reward.type === 'percent' ? '%' : ''}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 最近解锁 */}
        <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">最近解锁</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {playerData.achievementSystem.recent_unlocks.map((achievement, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-3 rounded-lg bg-gray-800/50 border border-gray-700/50"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    achievement.rarity === '传说' ? 'bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/50' :
                    achievement.rarity === '史诗' ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50' :
                    achievement.rarity === '稀有' ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/50' :
                    'bg-gradient-to-br from-gray-600/20 to-gray-500/20 border border-gray-600/50'
                  }`}>
                    <Trophy className="w-6 h-6 text-gray-300" />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className={`font-medium ${
                          achievement.rarity === '传说' ? 'text-orange-400' :
                          achievement.rarity === '史诗' ? 'text-purple-400' :
                          achievement.rarity === '稀有' ? 'text-blue-400' :
                          'text-gray-300'
                        }`}>
                          {achievement.name}
                        </h4>
                        <p className="text-xs text-gray-400">{achievement.description}</p>
                      </div>
                      <div className="text-xs text-gray-500">{achievement.unlock_date}</div>
                    </div>
                    
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={`${
                          achievement.rarity === '传说' ? 'border-orange-500/50 text-orange-400' :
                          achievement.rarity === '史诗' ? 'border-purple-500/50 text-purple-400' :
                          achievement.rarity === '稀有' ? 'border-blue-500/50 text-blue-400' :
                          'border-gray-500/50 text-gray-400'
                        }`}>
                          {achievement.rarity}
                        </Badge>
                        <div className="text-xs text-green-400">+{achievement.points} 点</div>
                      </div>
                      <Button size="sm" variant="ghost" className="h-7 text-xs">
                        <Share2 className="w-3.5 h-3.5 mr-1" />
                        分享
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              {playerData.achievementSystem.recent_unlocks.length === 0 && (
                <div className="text-center text-gray-400 py-10">
                  暂无最近解锁的成就
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* 成就分类 */}
      <div className="space-y-4">
        <Tabs defaultValue="all">
          <TabsList className="bg-gray-800/50">
            <TabsTrigger value="all" className="data-[state=active]:bg-cyan-600">全部</TabsTrigger>
            <TabsTrigger value="cooking" className="data-[state=active]:bg-cyan-600">烹饪</TabsTrigger>
            <TabsTrigger value="combat" className="data-[state=active]:bg-cyan-600">战斗</TabsTrigger>
            <TabsTrigger value="exploration" className="data-[state=active]:bg-cyan-600">探索</TabsTrigger>
            <TabsTrigger value="social" className="data-[state=active]:bg-cyan-600">社交</TabsTrigger>
            <TabsTrigger value="collection" className="data-[state=active]:bg-cyan-600">收集</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {playerData.achievementSystem.achievements.map((achievement, index) => (
                <Card 
                  key={index} 
                  className={`bg-gradient-to-br from-gray-900 to-gray-800 ${
                    achievement.completed ? 
                      achievement.rarity === '传说' ? 'border-orange-500/30' :
                      achievement.rarity === '史诗' ? 'border-purple-500/30' :
                      achievement.rarity === '稀有' ? 'border-blue-500/30' :
                      'border-gray-600/30'
                    : 'border-gray-700/30 opacity-70'
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className={`text-sm ${
                        achievement.completed ? 
                          achievement.rarity === '传说' ? 'text-orange-400' :
                          achievement.rarity === '史诗' ? 'text-purple-400' :
                          achievement.rarity === '稀有' ? 'text-blue-400' :
                          'text-gray-300'
                        : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </CardTitle>
                      <Badge className={`${
                        achievement.completed ?
                          achievement.rarity === '传说' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' :
                          achievement.rarity === '史诗' ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' :
                          achievement.rarity === '稀有' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                          'bg-gray-500/20 text-gray-400 border-gray-500/50'
                        : 'bg-gray-700/20 text-gray-500 border-gray-700/50'
                      }`}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                    <CardDescription className={achievement.completed ? "text-gray-400" : "text-gray-500"}>
                      {achievement.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 py-2">
                    {/* 进度条 */}
                    {achievement.progress !== undefined && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>进度</span>
                          <span>{achievement.progress}/{achievement.target}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full ${
                              achievement.completed ? 'bg-green-500' : 'bg-gray-600'
                            }`}
                            style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {/* 奖励 */}
                    <div className="flex justify-between text-xs">
                      <span className={achievement.completed ? "text-gray-400" : "text-gray-500"}>奖励:</span>
                      <span className={achievement.completed ? "text-green-400" : "text-gray-500"}>
                        +{achievement.points} 成就点数
                      </span>
                    </div>
                    
                    {/* 解锁日期 */}
                    {achievement.completed && achievement.unlock_date && (
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">解锁日期:</span>
                        <span className="text-gray-400">{achievement.unlock_date}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="cooking" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {playerData.achievementSystem.achievements
                .filter(a => a.category === 'cooking')
                .map((achievement, index) => (
                  <Card 
                    key={index} 
                    className={`bg-gradient-to-br from-gray-900 to-gray-800 ${
                      achievement.completed ? 
                        achievement.rarity === '传说' ? 'border-orange-500/30' :
                        achievement.rarity === '史诗' ? 'border-purple-500/30' :
                        achievement.rarity === '稀有' ? 'border-blue-500/30' :
                        'border-gray-600/30'
                      : 'border-gray-700/30 opacity-70'
                    }`}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <CardTitle className={`text-sm ${
                          achievement.completed ? 
                            achievement.rarity === '传说' ? 'text-orange-400' :
                            achievement.rarity === '史诗' ? 'text-purple-400' :
                            achievement.rarity === '稀有' ? 'text-blue-400' :
                            'text-gray-300'
                          : 'text-gray-500'
                        }`}>
                          {achievement.name}
                        </CardTitle>
                        <Badge className={`${
                          achievement.completed ?
                            achievement.rarity === '传说' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' :
                            achievement.rarity === '史诗' ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' :
                            achievement.rarity === '稀有' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                            'bg-gray-500/20 text-gray-400 border-gray-500/50'
                          : 'bg-gray-700/20 text-gray-500 border-gray-700/50'
                        }`}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <CardDescription className={achievement.completed ? "text-gray-400" : "text-gray-500"}>
                        {achievement.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 py-2">
                      {/* 进度条 */}
                      {achievement.progress !== undefined && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-gray-400">
                            <span>进度</span>
                            <span>{achievement.progress}/{achievement.target}</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full ${
                                achievement.completed ? 'bg-green-500' : 'bg-gray-600'
                              }`}
                              style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                      
                      {/* 奖励 */}
                      <div className="flex justify-between text-xs">
                        <span className={achievement.completed ? "text-gray-400" : "text-gray-500"}>奖励:</span>
                        <span className={achievement.completed ? "text-green-400" : "text-gray-500"}>
                          +{achievement.points} 成就点数
                        </span>
                      </div>
                    </CardContent>
                  </Card>
              ))}
            </div>
          </TabsContent>
          
          {/* 其他分类标签内容结构类似，此处省略 */}
        </Tabs>
      </div>
      
      {/* 成就排行榜 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">成就排行榜</h2>
      <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
        <CardHeader>
          <CardTitle className="text-cyan-300">全球排名</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {playerData.achievementSystem.leaderboard.map((entry, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-3 rounded-lg ${
                  entry.is_player ? 'bg-cyan-900/20 border border-cyan-500/30' :
                  index === 0 ? 'bg-yellow-500/10 border border-yellow-500/30' :
                  index === 1 ? 'bg-gray-400/10 border border-gray-400/30' :
                  index === 2 ? 'bg-amber-600/10 border border-amber-600/30' :
                  'bg-gray-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-500 text-black' :
                    index === 1 ? 'bg-gray-400 text-black' :
                    index === 2 ? 'bg-amber-600 text-black' :
                    entry.is_player ? 'bg-cyan-600 text-white' :
                    'bg-gray-700 text-gray-300'
                  }`}>
                    {entry.rank}
                  </div>
                  <div>
                    <div className="font-medium text-gray-200">{entry.name}</div>
                    <div className="text-xs text-gray-400">等级 {entry.level}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-cyan-300">{entry.points} 点</div>
                  <div className="text-xs text-gray-400">{entry.completion_rate}% 完成率</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // 渲染社交系统
  const renderSocialSystem = () => (
    <div className="space-y-6">
      {/* 好友列表 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 好友列表 */}
        <Card className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-cyan-300">好友列表</CardTitle>
              <Button size="sm" variant="outline" className="h-8 gap-1">
                <UserPlus className="w-3.5 h-3.5" />
                <span className="text-xs">添加</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="max-h-[400px] overflow-y-auto">
              {playerData.socialSystem.friends.map((friend) => (
                <div 
                  key={friend.id} 
                  className="flex items-center justify-between p-3 border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center overflow-hidden">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-gray-900 ${
                        friend.online ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                    </div>
                    
                    <div>
                      <div className="font-medium text-gray-200">{friend.name}</div>
                      <div className="text-xs text-gray-400">
                        {friend.online ? `在线 · ${friend.current_activity}` : '离线'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Gift className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              {playerData.socialSystem.friends.length === 0 && (
                <div className="text-center text-gray-400 py-10">
                  暂无好友
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between py-3">
            <div className="text-xs text-gray-400">
              {playerData.socialSystem.friends.filter(f => f.online).length}/{playerData.socialSystem.friends.length} 在线
            </div>
            <Button size="sm" variant="ghost" className="h-7 text-xs">
              管理好友
            </Button>
          </CardFooter>
        </Card>
        
        {/* 社交动态 */}
        <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">社交动态</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="max-h-[400px] overflow-y-auto">
              {playerData.socialSystem.activity_feed.map((activity, index) => (
                <div 
                  key={index} 
                  className="p-4 border-b border-gray-800"
                >
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center overflow-hidden flex-shrink-0">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="space-y-2 w-full">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-medium text-gray-200">{activity.user}</span>
                          <span className="text-gray-400"> {activity.action} </span>
                          {activity.target && (
                            <span className="text-cyan-300">{activity.target}</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{activity.time}</div>
                      </div>
                      
                      {activity.content && (
                        <p className="text-sm text-gray-300">{activity.content}</p>
                      )}
                      
                      {activity.image && (
                        <div className="rounded-lg overflow-hidden bg-gray-800 h-40 flex items-center justify-center">
                          <ImageIcon className="w-10 h-10 text-gray-600" />
                        </div>
                      )}
                      
                      {activity.achievement && (
                        <div className="bg-gray-800/50 rounded-lg p-3 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                            <Trophy className="w-4 h-4 text-yellow-400" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-yellow-400">{activity.achievement}</div>
                            <div className="text-xs text-gray-400">{activity.achievement_desc}</div>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4 pt-1">
                        <Button variant="ghost" size="sm" className="h-8 gap-1.5">
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span className="text-xs">{activity.likes}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span className="text-xs">{activity.comments}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 gap-1.5">
                          <Share2 className="w-3.5 h-3.5" />
                          <span className="text-xs">分享</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="py-3">
            <div className="w-full">
              <div className="flex gap-2 items-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center overflow-hidden">
                  <User className="w-5 h-5 text-white" />
                </div>
                <Input placeholder="分享你的烹饪心得..." className="bg-gray-800/50" />
                <Button size="icon" className="h-8 w-8 bg-cyan-600 hover:bg-cyan-700">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardFooter>
        </Card>
      </div>
      
      {/* 公会系统 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">公会系统</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 公会信息 */}
        <Card className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">公会信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {playerData.socialSystem.guild ? (
              <div className="space-y-4">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-2">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-cyan-300">{playerData.socialSystem.guild.name}</h3>
                  <div className="text-sm text-gray-400">等级 {playerData.socialSystem.guild.level}</div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>公会经验</span>
                    <span>{playerData.socialSystem.guild.exp}/{playerData.socialSystem.guild.exp_next}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" 
                      style={{ width: `${(playerData.socialSystem.guild.exp / playerData.socialSystem.guild.exp_next) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-gray-800/50 rounded-lg">
                    <div className="text-sm text-gray-400">成员数</div>
                    <div className="text-lg font-medium text-cyan-300">{playerData.socialSystem.guild.member_count}/{playerData.socialSystem.guild.member_limit}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-800/50 rounded-lg">
                    <div className="text-sm text-gray-400">每周贡献</div>
                    <div className="text-lg font-medium text-cyan-300">{playerData.socialSystem.guild.weekly_contribution}</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-cyan-300">公会技能:</h4>
                  {playerData.socialSystem.guild.buffs.map((buff, index) => (
                    <div key={index} className="flex justify-between text-xs">
                      <span className="text-gray-300">{buff.name}</span>
                      <span className="text-green-400">+{buff.value}%</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-2">
                  <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
                    公会大厅
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-lg bg-gray-800 flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-gray-600" />
                </div>
                <div className="space-y-1">
                  <p className="text-gray-400">你还没有加入公会</p>
                  <p className="text-xs text-gray-500">加入公会获得额外属性加成和专属任务</p>
                </div>
                <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
                  寻找公会
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* 公会任务 */}
        <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">公会任务</CardTitle>
          </CardHeader>
          <CardContent>
            {playerData.socialSystem.guild ? (
              <div className="space-y-4">
                {/* 每周目标 */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-cyan-300">每周目标</h3>
                  <div className="space-y-3">
                    {playerData.socialSystem.guild.weekly_tasks.map((task, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between">
                          <div className="text-sm text-gray-300">{task.name}</div>
                          <div className="text-sm text-gray-400">{task.progress}/{task.target}</div>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                            style={{ width: `${(task.progress / task.target) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-500">奖励: {task.reward}</span>
                          <span className="text-gray-500">剩余时间: {task.time_left}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* 公会活动 */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-cyan-300">公会活动</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {playerData.socialSystem.guild.events.map((event, index) => (
                      <Card key={index} className="bg-gray-800/50 border-gray-700/50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm text-cyan-300">{event.name}</CardTitle>
                          <CardDescription className="text-xs text-gray-400">
                            {event.time}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pb-2">
                          <p className="text-xs text-gray-300">{event.description}</p>
                        </CardContent>
                        <CardFooter className="pt-0">
                          <Button size="sm" className="w-full text-xs h-7 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
                            参与活动
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
                
                {/* 公会排行榜 */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-cyan-300">贡献排行榜</h3>
                  <div className="space-y-2">
                    {playerData.socialSystem.guild.contribution_ranking.map((member, index) => (
                      <div 
                        key={index} 
                        className={`flex items-center justify-between p-2 rounded-lg ${
                          index === 0 ? 'bg-yellow-500/10 border border-yellow-500/30' :
                          index === 1 ? 'bg-gray-400/10 border border-gray-400/30' :
                          index === 2 ? 'bg-amber-600/10 border border-amber-600/30' :
                          'bg-gray-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            index === 0 ? 'bg-yellow-500 text-black' :
                            index === 1 ? 'bg-gray-400 text-black' :
                            index === 2 ? 'bg-amber-600 text-black' :
                            'bg-gray-700 text-gray-300'
                          }`}>
                            {index + 1}
                          </div>
                          <div className="text-sm text-gray-300">{member.name}</div>
                        </div>
                        <div className="text-sm font-medium text-cyan-300">{member.contribution}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-20">
                加入公会后查看公会任务
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* 交易系统 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">交易系统</h2>
      <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-cyan-300">交易市场</CardTitle>
            <div className="flex items-center gap-2">
              <div className="text-sm text-yellow-400 flex items-center gap-1">
                <Coins className="w-4 h-4" />
                {playerData.socialSystem.trading.balance.toLocaleString()} 金币
              </div>
              <Button size="sm" variant="outline" className="h-8">
                发布交易
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <Button variant="outline" className="rounded-full text-xs h-7 px-3 bg-cyan-600/20 border-cyan-500/30 text-cyan-300">
                全部
              </Button>
              <Button variant="outline" className="rounded-full text-xs h-7 px-3">
                食材
              </Button>
              <Button variant="outline" className="rounded-full text-xs h-7 px-3">
                装备
              </Button>
              <Button variant="outline" className="rounded-full text-xs h-7 px-3">
                配方
              </Button>
              <Button variant="outline" className="rounded-full text-xs h-7 px-3">
                材料
              </Button>
              <Button variant="outline" className="rounded-full text-xs h-7 px-3">
                消耗品
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-gray-400 border-b border-gray-800">
                    <th className="text-left py-2 px-4">物品</th>
                    <th className="text-center py-2 px-4">数量</th>
                    <th className="text-center py-2 px-4">单价</th>
                    <th className="text-center py-2 px-4">卖家</th>
                    <th className="text-center py-2 px-4">剩余时间</th>
                    <th className="text-right py-2 px-4">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {playerData.socialSystem.trading.market_listings.map((listing, index) => (
                    <tr key={index} className="border-b border-gray-800 hover:bg-gray-800/30">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            listing.rarity === '传说' ? 'bg-orange-500/20 border border-orange-500/50' :
                            listing.rarity === '史诗' ? 'bg-purple-500/20 border border-purple-500/50' :
                            listing.rarity === '稀有' ? 'bg-blue-500/20 border border-blue-500/50' :
                            'bg-gray-700/50 border border-gray-600/50'
                          }`}>
                            <Package className="w-4 h-4 text-gray-300" />
                          </div>
                          <div>
                            <div className={`text-sm font-medium ${
                              listing.rarity === '传说' ? 'text-orange-400' :
                              listing.rarity === '史诗' ? 'text-purple-400' :
                              listing.rarity === '稀有' ? 'text-blue-400' :
                              'text-gray-300'
                            }`}>
                              {listing.item_name}
                            </div>
                            <div className="text-xs text-gray-500">{listing.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center text-sm text-gray-300">{listing.quantity}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="text-sm font-medium text-yellow-400">{listing.price.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">金币/个</div>
                      </td>
                      <td className="py-3 px-4 text-center text-sm text-gray-300">{listing.seller}</td>
                      <td className="py-3 px-4 text-center text-sm text-gray-300">{listing.time_left}</td>
                      <td className="py-3 px-4 text-right">
                        <Button size="sm" className="h-7 text-xs bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
                          购买
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="flex justify-between items-center pt-2">
              <div className="text-xs text-gray-400">显示 1-10 / 共 {playerData.socialSystem.trading.total_listings} 条</div>
              <div className="flex gap-1">
                <Button variant="outline" size="icon" className="h-7 w-7">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-7 w-7 bg-cyan-600/20 border-cyan-500/30 text-cyan-300">
                  1
                </Button>
                <Button variant="outline" size="icon" className="h-7 w-7">
                  2
                </Button>
                <Button variant="outline" size="icon" className="h-7 w-7">
                  3
                </Button>
                <Button variant="outline" size="icon" className="h-7 w-7">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // 渲染装备系统
  const renderEquipmentSystem = () => (
    <div className="space-y-6">
      {/* 装备栏 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 角色装备预览 */}
        <Card className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">装备预览</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-6">
              <div className="relative w-40 h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
                <User className="w-20 h-20 text-gray-600" />
                
                {/* 装备插槽标记 */}
                <div className="absolute top-0 left-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.head ? (
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/50"></div>
                  ) : (
                    <Crown className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute top-0 right-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.accessory ? (
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/50"></div>
                  ) : (
                    <Gem className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute top-1/4 left-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.chest ? (
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50"></div>
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute top-1/2 left-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.hands ? (
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/50"></div>
                  ) : (
                    <Hand className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute bottom-0 left-1/4 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.legs ? (
                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  ) : (
                    <Footprints className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute top-1/4 right-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.weapon ? (
                    <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  ) : (
                    <Sword className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                
                <div className="absolute top-1/2 right-0 w-10 h-10 m-2 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                  {playerData.equipmentSystem.equipped.tool ? (
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/50"></div>
                  ) : (
                    <Utensils className="w-5 h-5 text-gray-600" />
                  )}
                </div>
              </div>
              
              {/* 装备属性加成 */}
              <div className="w-full space-y-2">
                <h4 className="text-sm font-semibold text-cyan-300">装备属性加成:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(playerData.equipmentSystem.total_bonuses).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs">
                      <span className="text-gray-300 capitalize">
                        {key === 'str' ? '力量' : 
                         key === 'dex' ? '敏捷' : 
                         key === 'con' ? '体质' : 
                         key === 'int' ? '智力' : 
                         key === 'cooking_speed' ? '烹饪速度' : 
                         key === 'crit_chance' ? '暴击率' : 
                         key === 'defense' ? '防御' : key}
                      </span>
                      <span className={`font-medium ${value > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {value > 0 ? '+' : ''}{value}{key.includes('speed') || key.includes('chance') ? '%' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="w-full">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>装备评分</span>
                  <span>{playerData.equipmentSystem.gear_score}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                    style={{ width: `${Math.min((playerData.equipmentSystem.gear_score / 1000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 已装备物品 */}
        <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">已装备物品</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(playerData.equipmentSystem.equipped).map(([slot, item]) => (
                item && (
                  <div key={slot} className="flex items-center justify-between p-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        item.rarity === '传说' ? 'bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/50' :
                        item.rarity === '史诗' ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50' :
                        item.rarity === '稀有' ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/50' :
                        'bg-gradient-to-br from-gray-600/20 to-gray-500/20 border border-gray-600/50'
                      }`}>
                        {slot === 'head' ? <Crown className="w-5 h-5 text-gray-300" /> :
                         slot === 'chest' ? <ShieldCheck className="w-5 h-5 text-gray-300" /> :
                         slot === 'hands' ? <Hand className="w-5 h-5 text-gray-300" /> :
                         slot === 'legs' ? <Footprints className="w-5 h-5 text-gray-300" /> :
                         slot === 'weapon' ? <Sword className="w-5 h-5 text-gray-300" /> :
                         slot === 'tool' ? <Utensils className="w-5 h-5 text-gray-300" /> :
                         slot === 'accessory' ? <Gem className="w-5 h-5 text-gray-300" /> :
                         <Box className="w-5 h-5 text-gray-300" />}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${
                            item.rarity === '传说' ? 'text-orange-400' :
                            item.rarity === '史诗' ? 'text-purple-400' :
                            item.rarity === '稀有' ? 'text-blue-400' :
                            'text-gray-300'
                          }`}>
                            {item.name}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            Lv.{item.level}
                          </Badge>
                        </div>
                        <div className="text-xs text-gray-400">
                          {slot === 'head' ? '头部' :
                           slot === 'chest' ? '胸甲' :
                           slot === 'hands' ? '手套' :
                           slot === 'legs' ? '腿甲' :
                           slot === 'weapon' ? '武器' :
                           slot === 'tool' ? '工具' :
                           slot === 'accessory' ? '饰品' : slot}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive">
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )
              ))}
              
              {Object.values(playerData.equipmentSystem.equipped).filter(Boolean).length === 0 && (
                <div className="text-center text-gray-400 py-10">
                  没有装备任何物品
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* 背包 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">背包</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {playerData.equipmentSystem.inventory.map((item) => (
          <Card key={item.id} className={`bg-gradient-to-br from-gray-900 to-gray-800 border ${
            item.rarity === '传说' ? 'border-orange-500/30' :
            item.rarity === '史诗' ? 'border-purple-500/30' :
            item.rarity === '稀有' ? 'border-blue-500/30' :
            'border-gray-600/30'
          }`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className={`text-sm ${
                  item.rarity === '传说' ? 'text-orange-400' :
                  item.rarity === '史诗' ? 'text-purple-400' :
                  item.rarity === '稀有' ? 'text-blue-400' :
                  'text-gray-300'
                }`}>
                  {item.name}
                </CardTitle>
                <Badge className={`${
                  item.rarity === '传说' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' :
                  item.rarity === '史诗' ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' :
                  item.rarity === '稀有' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                  'bg-gray-500/20 text-gray-400 border-gray-500/50'
                }`}>
                  {item.rarity}
                </Badge>
              </div>
              <CardDescription className="text-gray-400">
                {item.type} · Lv.{item.level}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 py-2">
              <p className="text-xs text-gray-300">{item.description}</p>
              
              {/* 物品属性 */}
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-cyan-300">属性:</h4>
                {Object.entries(item.stats).map(([key, value]) => (
                  value !== 0 && (
                    <div key={key} className="flex justify-between text-xs">
                      <span className="text-gray-400 capitalize">
                        {key === 'str' ? '力量' : 
                         key === 'dex' ? '敏捷' : 
                         key === 'con' ? '体质' : 
                         key === 'int' ? '智力' : 
                         key === 'cooking_speed' ? '烹饪速度' : 
                         key === 'crit_chance' ? '暴击率' : 
                         key === 'defense' ? '防御' : key}
                      </span>
                      <span className={`${value > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {value > 0 ? '+' : ''}{value}{key.includes('speed') || key.includes('chance') ? '%' : ''}
                      </span>
                    </div>
                  )
                ))}
              </div>
              
              {/* 特殊效果 */}
              {item.special_effects && item.special_effects.length > 0 && (
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-cyan-300">特殊效果:</h4>
                  {item.special_effects.map((effect, index) => (
                    <div key={index} className="text-xs text-green-400 flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {effect}
                    </div>
                  ))}
                </div>
              )}
              
              {/* 耐久度 */}
              {item.durability && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>耐久度</span>
                    <span>{item.durability.current}/{item.durability.max}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${
                        item.durability.current / item.durability.max > 0.6 ? 'bg-green-500' :
                        item.durability.current / item.durability.max > 0.3 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(item.durability.current / item.durability.max) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="pt-0">
              <Button 
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                size="sm"
              >
                装备
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {/* 装备强化 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">装备强化</h2>
      <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-cyan-300">选择装备</h3>
              <div className="grid grid-cols-2 gap-2">
                {playerData.equipmentSystem.inventory.slice(0, 4).map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-2 rounded-lg border cursor-pointer ${
                      item.rarity === '传说' ? 'border-orange-500/30 hover:border-orange-500/60' :
                      item.rarity === '史诗' ? 'border-purple-500/30 hover:border-purple-500/60' :
                      item.rarity === '稀有' ? 'border-blue-500/30 hover:border-blue-500/60' :
                      'border-gray-600/30 hover:border-gray-600/60'
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-300">{item.name}</div>
                    <div className="text-xs text-gray-400">Lv.{item.level}</div>
                  </div>
                ))}
              </div>
              
              <h3 className="text-lg font-semibold text-cyan-300 mt-4">选择材料</h3>
              <div className="grid grid-cols-2 gap-2">
                {playerData.equipmentSystem.enhancement_materials.map((material) => (
                  <div 
                    key={material.id} 
                    className="p-2 rounded-lg border border-gray-600/30 hover:border-gray-600/60 cursor-pointer"
                  >
                    <div className="flex justify-between">
                      <div className="text-sm font-medium text-gray-300">{material.name}</div>
                      <div className="text-xs text-gray-400">x{material.quantity}</div>
                    </div>
                    <div className="text-xs text-gray-400">成功率 +{material.success_rate}%</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4 flex flex-col">
              <h3 className="text-lg font-semibold text-cyan-300">强化预览</h3>
              <Card className="flex-grow bg-gray-800/50 border-gray-700/50">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                  <div className="text-center text-gray-400 mb-4">
                    请选择要强化的装备
                  </div>
                  
                  <div className="w-full space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">当前强化等级:</span>
                      <span className="text-cyan-300">+0</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">成功率:</span>
                      <span className="text-yellow-400">0%</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">花费:</span>
                      <span className="text-green-400">0 金币</span>
                    </div>
                  </div>
                  
                  <Button className="mt-6 w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700" disabled>
                    开始强化
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // 渲染角色系统
  const renderCharacterSystem = () => (
    <div className="space-y-6">
      {/* 角色基本信息 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 角色卡片 */}
        <Card className="md:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardContent className="p-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center overflow-hidden border-4 border-gray-800">
                  <User className="w-16 h-16 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center">
                  {playerData.characterSystem.level}
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-cyan-300">{playerData.characterSystem.name}</h3>
                <p className="text-sm text-gray-400">{playerData.characterSystem.title}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="text-center">
                  <div className="text-xs text-gray-400">声望</div>
                  <div className="text-sm font-medium text-yellow-400">{playerData.characterSystem.reputation}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-400">战力</div>
                  <div className="text-sm font-medium text-red-400">{playerData.characterSystem.combat_power}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-400">烹饪</div>
                  <div className="text-sm font-medium text-green-400">{playerData.characterSystem.cooking_level}</div>
                </div>
              </div>
              
              {/* 经验条 */}
              <div className="w-full space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>经验值</span>
                  <span>{playerData.characterSystem.exp}/{playerData.characterSystem.exp_next}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" 
                    style={{ width: `${(playerData.characterSystem.exp / playerData.characterSystem.exp_next) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 属性面板 */}
        <Card className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-cyan-300">角色属性</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(playerData.characterSystem.attributes).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-300 capitalize">
                      {key === 'str' ? '力量' : 
                       key === 'dex' ? '敏捷' : 
                       key === 'con' ? '体质' : 
                       key === 'int' ? '智力' : 
                       key === 'wis' ? '感知' : 
                       key === 'cha' ? '魅力' : key}
                    </span>
                    <span className="text-sm font-medium text-cyan-300">{value.current}/{value.max}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        key === 'str' ? 'bg-red-500' : 
                        key === 'dex' ? 'bg-green-500' : 
                        key === 'con' ? 'bg-yellow-500' : 
                        key === 'int' ? 'bg-blue-500' : 
                        key === 'wis' ? 'bg-purple-500' : 
                        'bg-pink-500'
                      }`}
                      style={{ width: `${(value.current / value.max) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4">
              {Object.entries(playerData.characterSystem.secondary_attributes).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-sm text-gray-300 capitalize">
                    {key === 'health' ? '生命值' : 
                     key === 'energy' ? '能量' : 
                     key === 'defense' ? '防御' : 
                     key === 'crit_chance' ? '暴击率' : 
                     key === 'crit_damage' ? '暴击伤害' : 
                     key === 'cooking_speed' ? '烹饪速度' : key}
                  </span>
                  <span className="text-sm font-medium text-cyan-300">
                    {key.includes('crit') || key.includes('speed') ? `${value}%` : value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* 技能系统 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">技能系统</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {playerData.skillSystem.skills.map((skill) => (
          <Card key={skill.id} className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="text-cyan-300">{skill.name}</CardTitle>
                <Badge className={`${
                  skill.rarity === '传说' ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' :
                  skill.rarity === '史诗' ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' :
                  skill.rarity === '稀有' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                  'bg-gray-500/20 text-gray-400 border-gray-500/50'
                }`}>
                  {skill.rarity}
                </Badge>
              </div>
              <CardDescription className="text-gray-400">
                等级 {skill.level}/{skill.max_level}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-300">{skill.description}</p>
              
              {/* 技能等级进度条 */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>熟练度</span>
                  <span>{skill.exp}/{skill.exp_next}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1.5">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full" 
                    style={{ width: `${(skill.exp / skill.exp_next) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              {/* 技能效果 */}
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-cyan-300">技能效果:</h4>
                {skill.effects.map((effect, index) => (
                  <div key={index} className="text-xs text-gray-300 flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-cyan-400"></div>
                    {effect}
                  </div>
                ))}
              </div>
              
              {/* 技能冷却 */}
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">冷却时间: {skill.cooldown}秒</span>
                <span className="text-gray-400">消耗: {skill.cost_type} {skill.cost_value}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                disabled={skill.level >= skill.max_level}
              >
                {skill.level >= skill.max_level ? "已满级" : "升级技能"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {/* 天赋树 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">天赋树</h2>
      <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-cyan-300">烹饪天赋</CardTitle>
            <div className="text-sm text-cyan-300">
              可用点数: <span className="font-bold">{playerData.characterSystem.talent_points}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {playerData.characterSystem.talent_trees.cooking.map((talent, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg border ${
                  talent.unlocked 
                    ? 'bg-cyan-900/20 border-cyan-500/50' 
                    : 'bg-gray-800/50 border-gray-700/50 opacity-70'
                }`}
              >
                <div className="flex flex-col items-center text-center space-y-2">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    talent.unlocked 
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500' 
                      : 'bg-gray-700'
                  }`}>
                    <span className="text-white font-bold">{talent.level}</span>
                  </div>
                  
                  <h4 className={`font-medium ${talent.unlocked ? 'text-cyan-300' : 'text-gray-400'}`}>
                    {talent.name}
                  </h4>
                  
                  <p className="text-xs text-gray-400">{talent.description}</p>
                  
                  <Button 
                    size="sm" 
                    variant={talent.unlocked ? "outline" : "default"}
                    disabled={talent.unlocked || talent.required_level > playerData.characterSystem.level}
                    className={talent.unlocked ? "border-cyan-500/50 text-cyan-300" : ""}
                  >
                    {talent.unlocked ? "已解锁" : `解锁 (${talent.cost}点)`}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // 渲染活动系统
  const renderEventSystem = () => (
    <div className="space-y-6">
      {/* 当前活动 */}
      <h2 className="text-2xl font-bold text-cyan-300 mb-4">当前活动</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ULTRA_COMPLEX_DATA.eventSystem.current_events.map((event) => (
          <Card key={event.id} className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-300">{event.name}</CardTitle>
              <CardDescription className="text-gray-400">
                {new Date(event.start_date).toLocaleDateString()} - {new Date(event.end_date).toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">{event.description}</p>
              
              {/* 进度条 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>活动进度</span>
                  <span>{event.progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" 
                    style={{ width: `${event.progress}%` }}
                  ></div>
                </div>
              </div>
              
              {/* 奖励 */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-cyan-300">奖励:</h4>
                {event.rewards.map((reward, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className={`text-sm ${
                      reward.rarity === '传说' ? 'text-orange-400' :
                      reward.rarity === '史诗' ? 'text-purple-400' :
                      reward.rarity === '稀有' ? 'text-blue-400' :
                      'text-gray-400'
                    }`}>
                      {reward.name} ({reward.rarity})
                    </span>
                    <Badge variant={reward.claimed ? "secondary" : "outline"}>
                      {reward.claimed ? "已领取" : "未领取"}
                    </Badge>
                  </div>
                ))}
              </div>
              
              {/* 任务 */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-cyan-300">任务:</h4>
                {event.tasks.map((task, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-300">{task.name}</span>
                      <span className="text-gray-400">{task.progress}/{task.target}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-1.5 rounded-full" 
                        style={{ width: `${(task.progress / task.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
                <Calendar className="w-4 h-4 mr-2" />
                参与活动
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {/* 每日任务 */}
      <h2 className="text-2xl font-bold text-cyan-300 mt-6 mb-4">每日任务</h2>
      <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-cyan-500/30">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {ULTRA_COMPLEX_DATA.eventSystem.daily_tasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    task.completed ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                  }`}>
                    {task.completed ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-200">{task.name}</div>
                    <div className="text-xs text-gray-400">奖励: {task.reward}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-xs text-gray-400">{task.progress}/{task.target}</div>
                  <Button size="sm" variant={task.completed ? "secondary" : "default"} disabled={task.completed}>
                    {task.completed ? "已完成" : "去完成"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-cyan-300 mb-2">
            高级系统中心
          </h1>
          <p className="text-gray-400">
            管理你的游戏进度、装备、社交和成就
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-800/50">
            <TabsTrigger value="recharge" className="data-[state=active]:bg-cyan-600">
              充值系统
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-cyan-600">
              活动中心
            </TabsTrigger>
            <TabsTrigger value="character" className="data-[state=active]:bg-cyan-600">
              角色面板
            </TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-cyan-600">
              装备管理
            </TabsTrigger>
            <TabsTrigger value="social" className="data-[state=active]:bg-cyan-600">
              社交系统
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-cyan-600">
              成就系统
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recharge" className="mt-6">
            {renderRechargeSystem()}
          </TabsContent>

          <TabsContent value="events" className="mt-6">
            {renderEventSystem()}
          </TabsContent>

          <TabsContent value="character" className="mt-6">
            {renderCharacterSystem()}
          </TabsContent>

          <TabsContent value="equipment" className="mt-6">
            {renderEquipmentSystem()}
          </TabsContent>

          <TabsContent value="social" className="mt-6">
            {renderSocialSystem()}
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            {renderAchievementSystem()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export { AdvancedSystemsComplete };