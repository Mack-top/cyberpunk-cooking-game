// 高级游戏系统 - 商店、充值、活动、人物、技能、任务、节日、黑市、聊天室
const { generateRandomItem, ITEM_QUALITY, ECONOMY_CONFIG } = require('./game-data');

// 充值系统配置
const RECHARGE_PACKAGES = {
  STARTER_PACK: {
    id: 'starter_pack',
    name: '新手礼包',
    price: 6.00,
    currency: 'CNY',
    rewards: {
      credits: 1000,
      premium_currency: 100,
      items: ['starter_cooking_set', 'energy_drink_x5'],
      vip_days: 7
    },
    firstTimeBonusMultiplier: 2.0,
    icon: '🎁'
  },
  MONTHLY_CARD: {
    id: 'monthly_card',
    name: '月卡特权',
    price: 30.00,
    currency: 'CNY',
    rewards: {
      credits: 5000,
      premium_currency: 500,
      dailyRewards: {
        credits: 200,
        premium_currency: 20,
        energy: 50
      },
      vip_days: 30
    },
    icon: '💎'
  },
  PREMIUM_PACK: {
    id: 'premium_pack',
    name: '豪华礼包',
    price: 98.00,
    currency: 'CNY',
    rewards: {
      credits: 20000,
      premium_currency: 2000,
      items: ['legendary_cooking_tool', 'rare_ingredient_box_x10'],
      vip_days: 30,
      exclusive_skin: 'cyber_chef_outfit'
    },
    icon: '👑'
  }
};

// 活动系统配置
const EVENTS = {
  COOKING_FESTIVAL: {
    id: 'cooking_festival',
    name: '赛博美食节',
    description: '全城最盛大的烹饪庆典！',
    type: 'LIMITED_TIME',
    startDate: '2024-12-20T00:00:00Z',
    endDate: '2024-12-27T23:59:59Z',
    rewards: {
      participation: { credits: 500, exp: 100 },
      daily_login: { premium_currency: 50, rare_ingredients: 3 },
      completion: { exclusive_title: '美食节冠军', legendary_recipe: 'festival_special' }
    },
    activities: [
      {
        name: '每日烹饪挑战',
        description: '完成指定菜品制作',
        requirements: { daily_dishes: 3 },
        rewards: { credits: 300, festival_tokens: 10 }
      },
      {
        name: '食材收集大赛',
        description: '收集稀有食材',
        requirements: { rare_ingredients: 20 },
        rewards: { premium_currency: 200, exclusive_ingredient: 'festival_spice' }
      }
    ],
    shop: {
      festival_tokens: {
        'exclusive_chef_hat': { cost: 100, type: 'cosmetic' },
        'legendary_recipe_box': { cost: 200, type: 'consumable' },
        'festival_decoration': { cost: 50, type: 'decoration' }
      }
    }
  },
  
  DOUBLE_EXP_WEEKEND: {
    id: 'double_exp_weekend',
    name: '双倍经验周末',
    description: '周末烹饪经验翻倍！',
    type: 'RECURRING',
    schedule: 'WEEKLY_WEEKEND',
    multipliers: {
      cooking_exp: 2.0,
      combat_exp: 1.5,
      quest_exp: 2.0
    },
    icon: '⚡'
  }
};

// 人物系统配置
const CHARACTER_SYSTEM = {
  ATTRIBUTES: {
    COOKING_SKILL: {
      name: '烹饪技艺',
      description: '影响菜品质量和烹饪速度',
      maxLevel: 100,
      effects: {
        cooking_speed: 0.02,  // 每级+2%速度
        dish_quality: 0.01,   // 每级+1%品质
        rare_ingredient_chance: 0.005  // 每级+0.5%稀有食材获取率
      }
    },
    COMBAT_PROWESS: {
      name: '战斗能力',
      description: '影响战斗伤害和防御',
      maxLevel: 100,
      effects: {
        attack_power: 0.03,   // 每级+3%攻击力
        defense: 0.02,        // 每级+2%防御力
        critical_chance: 0.001 // 每级+0.1%暴击率
      }
    },
    BUSINESS_ACUMEN: {
      name: '商业头脑',
      description: '影响交易和收益',
      maxLevel: 100,
      effects: {
        shop_discount: 0.002,  // 每级-0.2%购买价格
        sell_bonus: 0.003,     // 每级+0.3%出售价格
        quest_reward: 0.01     // 每级+1%任务奖励
      }
    },
    STREET_REPUTATION: {
      name: '街头声望',
      description: '影响NPC态度和特殊任务',
      maxLevel: 100,
      effects: {
        npc_favor: 0.01,       // 每级+1%NPC好感
        special_quest_chance: 0.005,  // 每级+0.5%特殊任务概率
        black_market_access: 0.01     // 每级+1%黑市商品解锁率
      }
    }
  },
  
  TALENT_TREES: {
    MASTER_CHEF: {
      name: '料理大师',
      description: '专精烹饪艺术的天赋树',
      talents: {
        perfect_timing: {
          name: '完美时机',
          description: '烹饪时机判断更精准',
          maxRank: 5,
          effect: 'cooking_tolerance_increase'
        },
        ingredient_mastery: {
          name: '食材精通',
          description: '更好地利用食材特性',
          maxRank: 3,
          effect: 'ingredient_efficiency_bonus'
        },
        signature_dish: {
          name: '招牌菜',
          description: '解锁专属招牌菜谱',
          maxRank: 1,
          effect: 'unlock_signature_recipes'
        }
      }
    },
    STREET_WARRIOR: {
      name: '街头战士',
      description: '专精战斗技巧的天赋树',
      talents: {
        combat_reflexes: {
          name: '战斗反射',
          description: '提升闪避和反击能力',
          maxRank: 5,
          effect: 'dodge_chance_increase'
        },
        weapon_mastery: {
          name: '武器精通',
          description: '提升武器伤害',
          maxRank: 3,
          effect: 'weapon_damage_bonus'
        },
        berserker_rage: {
          name: '狂战士之怒',
          description: '低血量时伤害大幅提升',
          maxRank: 1,
          effect: 'low_hp_damage_boost'
        }
      }
    }
  }
};

// 技能系统配置
const SKILL_SYSTEM = {
  COOKING_SKILLS: {
    knife_work: {
      name: '刀工技艺',
      description: '提升切菜精度和速度',
      maxLevel: 50,
      learningCost: (level) => level * 100,
      effects: {
        cutting_precision: 0.02,
        cutting_speed: 0.015
      }
    },
    heat_control: {
      name: '火候掌控',
      description: '精确控制烹饪温度',
      maxLevel: 50,
      learningCost: (level) => level * 120,
      effects: {
        temperature_tolerance: 0.03,
        cooking_consistency: 0.01
      }
    },
    seasoning_mastery: {
      name: '调味精通',
      description: '完美平衡各种调料',
      maxLevel: 50,
      learningCost: (level) => level * 150,
      effects: {
        flavor_enhancement: 0.025,
        seasoning_efficiency: 0.02
      }
    }
  },
  
  COMBAT_SKILLS: {
    melee_combat: {
      name: '近战格斗',
      description: '提升近战武器使用技巧',
      maxLevel: 50,
      learningCost: (level) => level * 80,
      effects: {
        melee_damage: 0.04,
        melee_accuracy: 0.02
      }
    },
    ranged_combat: {
      name: '远程射击',
      description: '提升远程武器精度',
      maxLevel: 50,
      learningCost: (level) => level * 100,
      effects: {
        ranged_damage: 0.035,
        critical_chance: 0.001
      }
    }
  }
};

// 黑市系统配置
const BLACK_MARKET = {
  ACCESS_REQUIREMENTS: {
    min_street_reputation: 20,
    min_completed_quests: 5,
    special_items_required: ['black_market_invitation']
  },
  
  VENDORS: {
    shadow_dealer: {
      name: '暗影商人',
      description: '专门交易违禁物品的神秘商人',
      avatar: '🕴️',
      reputation_required: 20,
      inventory_refresh: '6_HOURS',
      markup: 1.8,  // 80%加价
      specialties: ['illegal_weapons', 'banned_ingredients', 'corporate_secrets']
    },
    
    tech_smuggler: {
      name: '科技走私者',
      description: '贩卖最新科技装备的走私犯',
      avatar: '🤖',
      reputation_required: 35,
      inventory_refresh: '12_HOURS',
      markup: 2.2,  // 120%加价
      specialties: ['prototype_tech', 'military_grade_equipment', 'ai_cores']
    },
    
    info_broker: {
      name: '情报贩子',
      description: '出售各种机密信息',
      avatar: '🕵️',
      reputation_required: 50,
      inventory_refresh: '24_HOURS',
      markup: 3.0,  // 200%加价
      specialties: ['corporate_intel', 'npc_secrets', 'hidden_quest_locations']
    }
  },
  
  SPECIAL_ITEMS: {
    prototype_plasma_rifle: {
      name: '原型等离子步枪',
      rarity: 'MYTHIC',
      base_price: 50000,
      availability: 0.05,  // 5%概率出现
      effects: { attack: 200, energy_cost: 50 }
    },
    
    corporate_access_card: {
      name: '企业通行证',
      rarity: 'LEGENDARY',
      base_price: 25000,
      availability: 0.1,
      effects: { unlock_corporate_areas: true }
    },
    
    banned_ingredient_kit: {
      name: '禁用食材套装',
      rarity: 'EPIC',
      base_price: 15000,
      availability: 0.2,
      effects: { unlock_forbidden_recipes: 5 }
    }
  }
};

// 动态价格系统
const DYNAMIC_PRICING = {
  FACTORS: {
    supply_demand: {
      weight: 0.4,
      calculation: (item, market_data) => {
        const demand = market_data.recent_purchases || 0;
        const supply = market_data.available_stock || 100;
        return Math.max(0.5, Math.min(2.0, demand / supply));
      }
    },
    
    seasonal_events: {
      weight: 0.3,
      calculation: (item, current_events) => {
        let multiplier = 1.0;
        current_events.forEach(event => {
          if (event.affects_items && event.affects_items.includes(item.category)) {
            multiplier *= event.price_multiplier || 1.0;
          }
        });
        return multiplier;
      }
    },
    
    player_reputation: {
      weight: 0.2,
      calculation: (item, player_data) => {
        const reputation = player_data.street_reputation || 0;
        return Math.max(0.8, 1.0 - (reputation * 0.002)); // 声望越高价格越低
      }
    },
    
    random_fluctuation: {
      weight: 0.1,
      calculation: () => {
        return 0.9 + Math.random() * 0.2; // 90%-110%随机波动
      }
    }
  },
  
  UPDATE_FREQUENCY: '1_HOUR',
  PRICE_HISTORY_DAYS: 30
};

// 夜城聊天室系统
const CHAT_SYSTEM = {
  CHANNELS: {
    GENERAL: {
      id: 'general',
      name: '夜城广场',
      description: '所有人都可以在这里聊天',
      max_participants: 1000,
      message_retention_days: 7,
      allowed_speakers: ['PLAYER', 'NPC', 'MONSTER']
    },
    
    TRADE: {
      id: 'trade',
      name: '交易频道',
      description: '物品交易和商业讨论',
      max_participants: 500,
      message_retention_days: 3,
      allowed_speakers: ['PLAYER', 'NPC']
    },
    
    COMBAT: {
      id: 'combat',
      name: '战斗报告',
      description: '战斗结果和挑战信息',
      max_participants: 200,
      message_retention_days: 1,
      allowed_speakers: ['PLAYER', 'MONSTER', 'SYSTEM']
    },
    
    COOKING: {
      id: 'cooking',
      name: '料理交流',
      description: '烹饪技巧和食谱分享',
      max_participants: 300,
      message_retention_days: 7,
      allowed_speakers: ['PLAYER', 'NPC']
    }
  },
  
  MESSAGE_TYPES: {
    PLAYER_CHAT: {
      format: '[{timestamp}] {player_name}: {message}',
      color: '#00FFFF'
    },
    
    NPC_ANNOUNCEMENT: {
      format: '[{timestamp}] 📢 {npc_name}: {message}',
      color: '#FFD700'
    },
    
    MONSTER_ROAR: {
      format: '[{timestamp}] 👹 {monster_name}: {roar_message}',
      color: '#FF4444'
    },
    
    SYSTEM_NOTIFICATION: {
      format: '[{timestamp}] 🔔 系统: {message}',
      color: '#888888'
    },
    
    TRADE_OFFER: {
      format: '[{timestamp}] 💰 {player_name}: 出售 {item_name} - {price}信用点',
      color: '#00FF00'
    }
  },
  
  AUTO_MESSAGES: {
    NPC_RANDOM_CHATS: [
      { npc: 'master_chef', messages: ['今天的食材特别新鲜！', '有人想学习新的烹饪技巧吗？', '刚刚发现了一个古老的食谱...'] },
      { npc: 'master_hacker', messages: ['企业的防火墙又升级了...', '有人需要破解服务吗？', '小心，最近安保很严...'] },
      { npc: 'food_critic', messages: ['刚刚品尝了一道令人失望的菜...', '真正的美食艺术正在消失', '谁能做出让我惊艳的料理？'] }
    ],
    
    MONSTER_ACTIVITIES: [
      { monster: 'cyber_wolf', messages: ['嗷呜~~~', '闻到了美食的香味...', '*在废墟中游荡*'] },
      { monster: 'patrol_robot', messages: ['扫描中...未发现威胁', '巡逻路线正常', '检测到异常活动'] },
      { monster: 'mutant_rat', messages: ['吱吱吱...', '*在垃圾堆中翻找*', '发现了闪亮的东西！'] }
    ]
  }
};

// 节日活动系统
const FESTIVAL_SYSTEM = {
  ANNUAL_FESTIVALS: {
    CYBER_NEW_YEAR: {
      id: 'cyber_new_year',
      name: '赛博新年',
      date: '01-01',
      duration_days: 7,
      description: '庆祝新的一年到来！',
      special_rewards: {
        login_bonus: { credits: 2024, premium_currency: 100 },
        special_recipes: ['new_year_dumplings', 'fortune_cookies'],
        exclusive_decorations: ['neon_fireworks', 'holographic_dragon']
      },
      activities: [
        {
          name: '新年愿望',
          description: '许下新年愿望获得祝福',
          rewards: { luck_boost: 0.2, duration_hours: 24 }
        }
      ]
    },
    
    VALENTINES_COOKING: {
      id: 'valentines_cooking',
      name: '情人节料理',
      date: '02-14',
      duration_days: 3,
      description: '用爱心制作浪漫料理',
      special_rewards: {
        couple_recipes: ['romantic_dinner_set', 'chocolate_heart_cake'],
        pink_themed_items: ['pink_chef_hat', 'heart_shaped_pan']
      }
    },
    
    HALLOWEEN_HORROR: {
      id: 'halloween_horror',
      name: '万圣节惊魂',
      date: '10-31',
      duration_days: 5,
      description: '制作恐怖主题料理',
      special_rewards: {
        horror_recipes: ['zombie_brain_soup', 'vampire_blood_cocktail'],
        spooky_decorations: ['ghost_lights', 'pumpkin_hologram']
      },
      special_monsters: ['halloween_ghost', 'cyber_pumpkin']
    },
    
    CHRISTMAS_FEAST: {
      id: 'christmas_feast',
      name: '圣诞盛宴',
      date: '12-25',
      duration_days: 10,
      description: '准备盛大的圣诞大餐',
      special_rewards: {
        christmas_recipes: ['cyber_turkey', 'holographic_pudding'],
        festive_items: ['santa_chef_outfit', 'christmas_tree_decoration']
      }
    }
  },
  
  WEEKLY_EVENTS: {
    MONDAY_MADNESS: {
      name: '疯狂星期一',
      description: '所有商店8折优惠',
      effects: { shop_discount: 0.2 }
    },
    
    WARRIOR_WEDNESDAY: {
      name: '战士星期三',
      description: '战斗经验翻倍',
      effects: { combat_exp_multiplier: 2.0 }
    },
    
    FOODIE_FRIDAY: {
      name: '美食星期五',
      description: '烹饪经验翻倍，稀有食材掉率提升',
      effects: { cooking_exp_multiplier: 2.0, rare_ingredient_chance: 1.5 }
    }
  }
};

// 高级系统管理类
class AdvancedSystemsManager {
  constructor() {
    this.playerCharacters = new Map();
    this.activeEvents = new Map();
    this.chatHistory = new Map();
    this.priceHistory = new Map();
    this.blackMarketInventory = new Map();
    this.festivalSchedule = new Map();
    
    this.initializeSystems();
  }

  initializeSystems() {
    // 初始化聊天室
    Object.keys(CHAT_SYSTEM.CHANNELS).forEach(channelId => {
      this.chatHistory.set(channelId, []);
    });
    
    // 启动自动消息系统
    this.startAutoMessages();
    
    // 启动价格更新系统
    this.startPriceUpdates();
    
    // 检查节日活动
    this.checkFestivalActivation();
  }

  // 人物系统方法
  getPlayerCharacter(playerId) {
    if (!this.playerCharacters.has(playerId)) {
      this.playerCharacters.set(playerId, {
        attributes: {
          COOKING_SKILL: { level: 1, exp: 0 },
          COMBAT_PROWESS: { level: 1, exp: 0 },
          BUSINESS_ACUMEN: { level: 1, exp: 0 },
          STREET_REPUTATION: { level: 1, exp: 0 }
        },
        talents: {},
        skills: {},
        vip_status: {
          is_vip: false,
          vip_level: 0,
          vip_expires: null
        }
      });
    }
    return this.playerCharacters.get(playerId);
  }

  upgradeAttribute(playerId, attributeId, expGained) {
    const character = this.getPlayerCharacter(playerId);
    const attribute = character.attributes[attributeId];
    
    if (!attribute) return { error: '属性不存在' };
    
    attribute.exp += expGained;
    const expRequired = this.calculateExpRequired(attribute.level);
    
    if (attribute.exp >= expRequired) {
      attribute.level++;
      attribute.exp -= expRequired;
      
      return {
        success: true,
        levelUp: true,
        newLevel: attribute.level,
        message: `${CHARACTER_SYSTEM.ATTRIBUTES[attributeId].name} 提升到 ${attribute.level} 级！`
      };
    }
    
    return { success: true, levelUp: false };
  }

  calculateExpRequired(level) {
    return Math.floor(100 * Math.pow(1.2, level - 1));
  }

  // 充值系统方法
  processRecharge(playerId, packageId) {
    const rechargePackage = RECHARGE_PACKAGES[packageId];
    if (!rechargePackage) return { error: '充值包不存在' };
    
    const character = this.getPlayerCharacter(playerId);
    const isFirstTime = !character.recharge_history || !character.recharge_history[packageId];
    
    let rewards = { ...rechargePackage.rewards };

    // 首充双倍
    if (isFirstTime && rechargePackage.firstTimeBonusMultiplier) {
      rewards.credits *= rechargePackage.firstTimeBonusMultiplier;
      rewards.premium_currency *= rechargePackage.firstTimeBonusMultiplier;
    }
    
    // 记录充值历史
    if (!character.recharge_history) character.recharge_history = {};
    character.recharge_history[packageId] = (character.recharge_history[packageId] || 0) + 1;
    
    // VIP状态更新
    if (rewards.vip_days) {
      const currentTime = new Date();
      const vipExpires = character.vip_status.vip_expires ? 
        new Date(character.vip_status.vip_expires) : currentTime;
      
      vipExpires.setDate(vipExpires.getDate() + rewards.vip_days);
      character.vip_status.is_vip = true;
      character.vip_status.vip_expires = vipExpires.toISOString();
    }
    
    return {
      success: true,
      rewards: rewards,
      isFirstTime: isFirstTime,
      message: `成功购买 ${rechargePackage.name}！`
    };
  }

  // 聊天系统方法
  sendMessage(channelId, senderId, senderType, message) {
    const channel = CHAT_SYSTEM.CHANNELS[channelId];
    if (!channel) return { error: '频道不存在' };
    
    if (!channel.allowed_speakers.includes(senderType)) {
      return { error: '该类型用户不能在此频道发言' };
    }
    
    const chatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      channelId: channelId,
      senderId: senderId,
      senderType: senderType,
      message: message,
      timestamp: new Date().toISOString()
    };
    
    const history = this.chatHistory.get(channelId);
    history.push(chatMessage);
    
    // 保持消息数量限制
    const maxMessages = 1000;
    if (history.length > maxMessages) {
      history.splice(0, history.length - maxMessages);
    }
    
    return { success: true, message: chatMessage };
  }

  getChatHistory(channelId, limit = 50) {
    const history = this.chatHistory.get(channelId) || [];
    return history.slice(-limit);
  }

  startAutoMessages() {
    // NPC随机聊天
    setInterval(() => {
      CHAT_SYSTEM.AUTO_MESSAGES.NPC_RANDOM_CHATS.forEach(npcChat => {
        if (Math.random() < 0.1) { // 10%概率发言
          const randomMessage = npcChat.messages[Math.floor(Math.random() * npcChat.messages.length)];
          this.sendMessage('general', npcChat.npc, 'NPC', randomMessage);
        }
      });
    }, 300000); // 5分钟检查一次
    
    // 怪物活动
    setInterval(() => {
      CHAT_SYSTEM.AUTO_MESSAGES.MONSTER_ACTIVITIES.forEach(monsterActivity => {
        if (Math.random() < 0.05) { // 5%概率活动
          const randomMessage = monsterActivity.messages[Math.floor(Math.random() * monsterActivity.messages.length)];
          this.sendMessage('combat', monsterActivity.monster, 'MONSTER', randomMessage);
        }
      });
    }, 600000); // 10分钟检查一次
  }

  // 动态价格系统方法
  calculateDynamicPrice(item, playerId, marketData = {}) {
    let finalMultiplier = 1.0;
    
    Object.entries(DYNAMIC_PRICING.FACTORS).forEach(([factorName, factor]) => {
      let factorValue = 1.0;
      
      switch (factorName) {
        case 'supply_demand':
          factorValue = factor.calculation(item, marketData);
          break;
        case 'seasonal_events':
          const activeEvents = Array.from(this.activeEvents.values());
          factorValue = factor.calculation(item, activeEvents);
          break;
        case 'player_reputation':
          const character = this.getPlayerCharacter(playerId);
          factorValue = factor.calculation(item, character);
          break;
        case 'random_fluctuation':
          factorValue = factor.calculation();
          break;
      }
      
      finalMultiplier += (factorValue - 1.0) * factor.weight;
    });
    
    return Math.round(item.basePrice * Math.max(0.3, Math.min(3.0, finalMultiplier)));
  }

  startPriceUpdates() {
    setInterval(() => {
      // 更新价格历史
      const timestamp = new Date().toISOString();
      // 这里可以添加价格更新逻辑
    }, 3600000); // 1小时更新一次
  }

  // 黑市系统方法
  getBlackMarketAccess(playerId) {
    const character = this.getPlayerCharacter(playerId);
    const reputation = character.attributes.STREET_REPUTATION.level;
    
    if (reputation < BLACK_MARKET.ACCESS_REQUIREMENTS.min_street_reputation) {
      return { 
        hasAccess: false, 
        reason: `需要街头声望等级 ${BLACK_MARKET.ACCESS_REQUIREMENTS.min_street_reputation}` 
      };
    }
    
    return { hasAccess: true };
  }

  getBlackMarketInventory(vendorId) {
    const vendor = BLACK_MARKET.VENDORS[vendorId];
    if (!vendor) return { error: '黑市商人不存在' };
    
    // 生成或获取库存
    if (!this.blackMarketInventory.has(vendorId)) {
      this.generateBlackMarketInventory(vendorId);
    }
    
    return this.blackMarketInventory.get(vendorId);
  }

  generateBlackMarketInventory(vendorId) {
    const vendor = BLACK_MARKET.VENDORS[vendorId];
    const inventory = [];
    
    // 生成特殊物品
    Object.entries(BLACK_MARKET.SPECIAL_ITEMS).forEach(([itemId, itemData]) => {
      if (Math.random() < itemData.availability) {
        inventory.push({
          ...itemData,
          id: itemId,
          price: Math.round(itemData.base_price * vendor.markup)
        });
      }
    });
    
    this.blackMarketInventory.set(vendorId, {
      vendor: vendor,
      inventory: inventory,
      lastRefresh: new Date().toISOString()
    });
  }

  // 节日活动系统方法
  checkFestivalActivation() {
    const today = new Date();
    const currentDate = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    Object.entries(FESTIVAL_SYSTEM.ANNUAL_FESTIVALS).forEach(([festivalId, festival]) => {
      if (festival.date === currentDate) {
        this.activateFestival(festivalId);
      }
    });
    
    // 检查周活动
    const dayOfWeek = today.getDay();
    const weeklyEvents = Object.entries(FESTIVAL_SYSTEM.WEEKLY_EVENTS);
    
    weeklyEvents.forEach(([eventId, event]) => {
      if (this.shouldActivateWeeklyEvent(eventId, dayOfWeek)) {
        this.activateEvent(eventId, event);
      }
    });
  }

  activateFestival(festivalId) {
    const festival = FESTIVAL_SYSTEM.ANNUAL_FESTIVALS[festivalId];
    if (!festival) return;
    
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + festival.duration_days);
    
    this.activeEvents.set(festivalId, {
      ...festival,
      startTime: new Date().toISOString(),
      endTime: endDate.toISOString(),
      participants: new Set()
    });
    
    // 发送系统消息
    this.sendMessage('general', 'system', 'SYSTEM', `🎉 ${festival.name} 开始了！活动将持续 ${festival.duration_days} 天！`);
  }

  shouldActivateWeeklyEvent(eventId, dayOfWeek) {
    switch (eventId) {
      case 'MONDAY_MADNESS': return dayOfWeek === 1;
      case 'WARRIOR_WEDNESDAY': return dayOfWeek === 3;
      case 'FOODIE_FRIDAY': return dayOfWeek === 5;
      default: return false;
    }
  }

  activateEvent(eventId, event) {
    this.activeEvents.set(eventId, {
      ...event,
      id: eventId,
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24小时后结束
    });
  }

  // 获取当前活跃的活动
  getActiveEvents() {
    const now = new Date();
    const activeEvents = [];
    
    this.activeEvents.forEach((event, eventId) => {
      const endTime = new Date(event.endTime);
      if (now < endTime) {
        activeEvents.push(event);
      } else {
        this.activeEvents.delete(eventId);
      }
    });
    
    return activeEvents;
  }

  // 玩家参与活动
  participateInEvent(playerId, eventId) {
    const event = this.activeEvents.get(eventId);
    if (!event) return { error: '活动不存在或已结束' };
    
    if (!event.participants) event.participants = new Set();
    event.participants.add(playerId);
    
    return {
      success: true,
      message: `成功参与活动: ${event.name}`,
      event: event
    };
  }

  // 清理过期数据
  cleanupExpiredData() {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // 清理聊天记录
    this.chatHistory.forEach((messages, channelId) => {
      const channel = CHAT_SYSTEM.CHANNELS[channelId];
      if (channel) {
        const retentionDays = channel.message_retention_days;
        const cutoffDate = new Date(now.getTime() - retentionDays * 24 * 60 * 60 * 1000);
        
        const filteredMessages = messages.filter(msg => 
          new Date(msg.timestamp) > cutoffDate
        );
        
        this.chatHistory.set(channelId, filteredMessages);
      }
    });
    
    // 清理价格历史
    this.priceHistory.forEach((history, itemId) => {
      const filteredHistory = history.filter(record => 
        new Date(record.timestamp) > oneWeekAgo
      );
      this.priceHistory.set(itemId, filteredHistory);
    });
  }

  // 获取玩家统计信息
  getPlayerStats(playerId) {
    const character = this.getPlayerCharacter(playerId);
    
    return {
      character: character,
      totalMessages: this.getTotalPlayerMessages(playerId),
      activeEvents: this.getPlayerActiveEvents(playerId),
      vipStatus: character.vip_status,
      rechargeHistory: character.recharge_history || {}
    };
  }

  getTotalPlayerMessages(playerId) {
    let totalMessages = 0;
    this.chatHistory.forEach(messages => {
      totalMessages += messages.filter(msg => 
        msg.senderId === playerId && msg.senderType === 'PLAYER'
      ).length;
    });
    return totalMessages;
  }

  getPlayerActiveEvents(playerId) {
    const activeEvents = [];
    this.activeEvents.forEach(event => {
      if (event.participants && event.participants.has(playerId)) {
        activeEvents.push(event);
      }
    });
    return activeEvents;
  }
}

module.exports = {
  AdvancedSystemsManager,
  RECHARGE_PACKAGES,
  EVENTS,
  CHARACTER_SYSTEM,
  SKILL_SYSTEM,
  BLACK_MARKET,
  DYNAMIC_PRICING,
  CHAT_SYSTEM,
  FESTIVAL_SYSTEM
};
