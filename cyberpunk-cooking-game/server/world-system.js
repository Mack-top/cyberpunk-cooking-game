// 世界系统 - 地图、副本、NPC管理
const { generateRandomItem, generateMonster, ITEM_QUALITY } = require('./game-data');

// 世界地图配置
const WORLD_MAP = {
  NIGHT_CITY_CENTER: {
    id: 'night_city_center',
    name: '夜城中心区',
    description: '霓虹闪烁的商业中心，高楼林立',
    level: '1-5',
    background: 'neon_cityscape',
    areas: {
      CORPORATE_PLAZA: {
        name: '企业广场',
        description: '大型企业总部聚集地',
        npcs: ['corporate_chef', 'business_client', 'security_guard'],
        monsters: ['STREET_GANG'],
        shops: ['GENERAL_STORE', 'COOKING_SHOP'],
        dungeons: ['corporate_infiltration']
      },
      FOOD_DISTRICT: {
        name: '美食街区',
        description: '各种餐厅和小吃摊的聚集地',
        npcs: ['master_chef', 'food_critic', 'hungry_customer'],
        monsters: ['CYBER_BEAST'],
        shops: ['COOKING_SHOP', 'BLACK_MARKET'],
        dungeons: ['underground_kitchen']
      }
    }
  },
  
  UNDERGROUND_CITY: {
    id: 'underground_city',
    name: '地下城',
    description: '黑客和反叛者的聚集地',
    level: '3-8',
    background: 'dark_tunnels',
    areas: {
      HACKER_DEN: {
        name: '黑客巢穴',
        description: '充满电子设备的地下基地',
        npcs: ['master_hacker', 'info_broker', 'tech_merchant'],
        monsters: ['AI_SECURITY'],
        shops: ['BLACK_MARKET'],
        dungeons: ['data_fortress']
      },
      ABANDONED_SUBWAY: {
        name: '废弃地铁',
        description: '老旧的地铁隧道，现在是怪物的巢穴',
        npcs: ['tunnel_rat', 'scavenger'],
        monsters: ['CYBER_BEAST', 'STREET_GANG'],
        shops: [],
        dungeons: ['beast_lair']
      }
    }
  },
  
  INDUSTRIAL_ZONE: {
    id: 'industrial_zone',
    name: '工业区',
    description: '重工业和制造业的中心',
    level: '5-12',
    background: 'factory_smoke',
    areas: {
      FACTORY_COMPLEX: {
        name: '工厂综合体',
        description: '自动化工厂和机器人生产线',
        npcs: ['factory_foreman', 'robot_technician', 'union_leader'],
        monsters: ['AI_SECURITY', 'CYBER_BEAST'],
        shops: ['VEHICLE_SHOP'],
        dungeons: ['automated_factory']
      },
      SCRAPYARD: {
        name: '废料场',
        description: '废弃机械和零件的堆积地',
        npcs: ['scrap_dealer', 'parts_collector'],
        monsters: ['CYBER_BEAST'],
        shops: ['VEHICLE_SHOP', 'BLACK_MARKET'],
        dungeons: ['scrap_maze']
      }
    }
  },
  
  CYBER_WILDERNESS: {
    id: 'cyber_wilderness',
    name: '赛博荒野',
    description: '城市外的危险荒地，充满变异生物',
    level: '8-15',
    background: 'wasteland',
    areas: {
      MUTANT_FOREST: {
        name: '变异森林',
        description: '被辐射污染的森林，生物发生变异',
        npcs: ['wasteland_survivor', 'mutant_researcher'],
        monsters: ['CYBER_BEAST'],
        shops: [],
        dungeons: ['mutant_hive']
      },
      ABANDONED_LAB: {
        name: '废弃实验室',
        description: '被遗弃的生物实验设施',
        npcs: ['mad_scientist', 'lab_security'],
        monsters: ['AI_SECURITY', 'CYBER_BEAST'],
        shops: [],
        dungeons: ['bio_lab_complex']
      }
    }
  }
};

// 副本系统配置
const DUNGEONS = {
  corporate_infiltration: {
    id: 'corporate_infiltration',
    name: '企业渗透',
    description: '潜入大型企业总部，窃取机密配方',
    difficulty: 'NORMAL',
    level: '3-5',
    maxPlayers: 1,
    estimatedTime: '15分钟',
    stages: [
      {
        id: 'lobby_infiltration',
        name: '大厅渗透',
        description: '避开安保，进入大楼',
        monsters: [
          { type: 'AI_SECURITY', variant: 'patrol_robot', count: 2 }
        ],
        objectives: ['避开巡逻机器人', '黑入安全系统'],
        rewards: { exp: 50, credits: 200 }
      },
      {
        id: 'server_room',
        name: '服务器机房',
        description: '入侵核心服务器',
        monsters: [
          { type: 'AI_SECURITY', variant: 'security_drone', count: 3 }
        ],
        objectives: ['下载配方数据', '清除入侵痕迹'],
        rewards: { exp: 75, credits: 300 }
      },
      {
        id: 'boss_office',
        name: '总裁办公室',
        description: '面对企业安保主管',
        boss: {
          id: 'corporate_security_chief',
          name: '企业安保主管',
          type: 'AI_SECURITY',
          level: 8,
          hp: 500,
          attack: 60,
          defense: 40,
          specialAbilities: ['电磁脉冲', '安保召唤', '防护屏障'],
          dropTable: ['legendary_recipe', 'corporate_keycard', 'security_codes']
        },
        objectives: ['击败安保主管', '获取终极配方'],
        rewards: { exp: 150, credits: 800, guaranteed_drops: ['rare_cooking_tool'] }
      }
    ]
  },
  
  underground_kitchen: {
    id: 'underground_kitchen',
    name: '地下厨房',
    description: '探索传说中的地下美食王国',
    difficulty: 'HARD',
    level: '5-8',
    maxPlayers: 1,
    estimatedTime: '20分钟',
    stages: [
      {
        id: 'entrance_hall',
        name: '入口大厅',
        description: '古老厨房的入口',
        monsters: [
          { type: 'CYBER_BEAST', variant: 'kitchen_rat', count: 5 }
        ],
        objectives: ['清理厨房害虫', '点燃古老炉灶'],
        rewards: { exp: 60, credits: 250 }
      },
      {
        id: 'spice_vault',
        name: '香料宝库',
        description: '储存珍贵香料的密室',
        monsters: [
          { type: 'CYBER_BEAST', variant: 'spice_guardian', count: 1 }
        ],
        objectives: ['击败香料守护者', '收集稀有香料'],
        rewards: { exp: 100, credits: 400, guaranteed_drops: ['rare_spices'] }
      },
      {
        id: 'master_kitchen',
        name: '大师厨房',
        description: '传说厨神的专属厨房',
        boss: {
          id: 'cyber_chef_master',
          name: '赛博厨神',
          type: 'STREET_GANG',
          level: 12,
          hp: 800,
          attack: 80,
          defense: 50,
          specialAbilities: ['火焰风暴', '毒素喷射', '厨具飞刀'],
          dropTable: ['legendary_recipe_book', 'master_chef_hat', 'quantum_ingredients']
        },
        objectives: ['挑战赛博厨神', '获得传说食谱'],
        rewards: { exp: 250, credits: 1200, guaranteed_drops: ['legendary_cooking_tool'] }
      }
    ]
  }
};

// NPC系统配置
const NPCS = {
  // 商人类NPC
  master_chef: {
    id: 'master_chef',
    name: '料理大师·陈',
    type: 'MERCHANT',
    description: '经验丰富的老厨师，掌握古老的烹饪秘技',
    avatar: '👨‍🍳',
    location: 'FOOD_DISTRICT',
    services: ['recipe_teaching', 'cooking_tips', 'ingredient_trading'],
    dialogue: {
      greeting: '欢迎来到我的厨房，年轻的送餐员！想学习真正的烹饪艺术吗？',
      shop: '这些是我珍藏的食材和工具，每一样都有它的故事。',
      quest: '我需要你帮我收集一些稀有食材，你愿意帮忙吗？',
      farewell: '记住，烹饪不仅是技术，更是艺术！'
    },
    quests: ['rare_ingredient_hunt', 'cooking_competition'],
    shop_items: ['rare_spices', 'cooking_tools', 'recipe_fragments']
  },
  
  master_hacker: {
    id: 'master_hacker',
    name: '幽灵·零',
    type: 'QUEST_GIVER',
    description: '神秘的顶级黑客，掌握城市的所有秘密',
    avatar: '🕴️',
    location: 'HACKER_DEN',
    services: ['information_trading', 'system_hacking', 'security_bypass'],
    dialogue: {
      greeting: '又一个想要真相的人...信息是有代价的，你准备好了吗？',
      shop: '这些数据芯片包含了你想象不到的秘密。',
      quest: '企业们隐藏了太多秘密，帮我揭露真相吧。',
      farewell: '记住，在这个世界里，信息就是力量。'
    },
    quests: ['corporate_secrets', 'data_heist', 'system_infiltration'],
    shop_items: ['hack_tools', 'security_codes', 'corporate_intel']
  },
  
  food_critic: {
    id: 'food_critic',
    name: '美食评论家·王',
    type: 'EVALUATOR',
    description: '严苛的美食评论家，一句话能决定餐厅的命运',
    avatar: '🧐',
    location: 'FOOD_DISTRICT',
    services: ['dish_evaluation', 'restaurant_review', 'cooking_challenge'],
    dialogue: {
      greeting: '哦，又一个想要证明自己的厨师？让我看看你的作品吧。',
      evaluation: '嗯...这道菜还算不错，但距离完美还有很长的路要走。',
      challenge: '如果你真的有信心，接受我的挑战吧！',
      farewell: '继续努力吧，也许有一天你能做出真正令我惊艳的料理。'
    },
    evaluation_criteria: {
      taste: { weight: 0.4, description: '味道的层次和平衡' },
      presentation: { weight: 0.3, description: '摆盘的美观和创意' },
      technique: { weight: 0.2, description: '烹饪技法的运用' },
      innovation: { weight: 0.1, description: '创新和独特性' }
    }
  },
  
  // Boss级NPC
  corporate_security_chief: {
    id: 'corporate_security_chief',
    name: '安保主管·史密斯',
    type: 'BOSS',
    description: '冷酷无情的企业安保主管，身体高度机械化',
    avatar: '🤖',
    location: 'CORPORATE_PLAZA',
    combat_stats: {
      level: 8,
      hp: 500,
      attack: 60,
      defense: 40,
      speed: 25
    },
    special_abilities: [
      {
        name: '电磁脉冲',
        description: '释放强力电磁脉冲，麻痹敌人',
        damage: 80,
        effect: 'stun',
        cooldown: 3
      },
      {
        name: '安保召唤',
        description: '召唤安保机器人协助战斗',
        effect: 'summon_minions',
        cooldown: 5
      }
    ],
    dialogue: {
      encounter: '入侵者！你已经触犯了企业的核心利益，准备接受制裁！',
      combat: '我的系统检测到你的威胁等级正在上升...',
      defeat: '不可能...我的防护系统怎么会失效...',
      victory: '又一个不自量力的入侵者被清除了。'
    }
  }
};

// 任务系统
const QUESTS = {
  rare_ingredient_hunt: {
    id: 'rare_ingredient_hunt',
    name: '稀有食材狩猎',
    description: '为料理大师收集稀有的赛博食材',
    giver: 'master_chef',
    type: 'COLLECTION',
    level: 3,
    objectives: [
      { type: 'collect', target: 'quantum_mushroom', amount: 5, description: '收集5个量子蘑菇' },
      { type: 'collect', target: 'cyber_beef', amount: 3, description: '收集3块赛博牛肉' },
      { type: 'defeat', target: 'mutant_boar', amount: 1, description: '击败1只变异野猪' }
    ],
    rewards: {
      exp: 200,
      credits: 500,
      items: ['master_recipe_fragment', 'cooking_skill_book'],
      reputation: { faction: 'chefs_guild', amount: 50 }
    },
    dialogue: {
      accept: '太好了！这些食材对我的新菜谱至关重要。',
      progress: '进展如何？那些食材可不容易找到。',
      complete: '完美！有了这些食材，我就能完成传说中的料理了！'
    }
  },
  
  corporate_secrets: {
    id: 'corporate_secrets',
    name: '企业机密',
    description: '潜入企业总部，窃取机密文件',
    giver: 'master_hacker',
    type: 'INFILTRATION',
    level: 5,
    objectives: [
      { type: 'infiltrate', target: 'corporate_plaza', description: '潜入企业广场' },
      { type: 'hack', target: 'security_system', description: '黑入安全系统' },
      { type: 'steal', target: 'secret_documents', amount: 3, description: '窃取3份机密文件' }
    ],
    rewards: {
      exp: 300,
      credits: 800,
      items: ['hacking_tool_upgrade', 'corporate_access_card'],
      reputation: { faction: 'underground_network', amount: 75 }
    },
    failure_consequences: {
      reputation: { faction: 'corporate_alliance', amount: -100 },
      wanted_level: 2
    }
  }
};

// 世界系统类
class WorldSystem {
  constructor() {
    this.playerLocations = new Map();
    this.activeQuests = new Map();
    this.npcStates = new Map();
    this.dungeonInstances = new Map();
  }

  // 获取世界地图
  getWorldMap() {
    return WORLD_MAP;
  }

  // 获取玩家当前位置
  getPlayerLocation(playerId) {
    return this.playerLocations.get(playerId) || 'night_city_center.corporate_plaza';
  }

  // 移动玩家到新位置
  movePlayer(playerId, locationId) {
    const [regionId, areaId] = locationId.split('.');
    const region = WORLD_MAP[regionId.toUpperCase()];
    
    if (!region || !region.areas[areaId.toUpperCase()]) {
      return { error: '无效的位置' };
    }

    this.playerLocations.set(playerId, locationId);
    
    return {
      success: true,
      location: {
        region: region.name,
        area: region.areas[areaId.toUpperCase()].name,
        description: region.areas[areaId.toUpperCase()].description
      }
    };
  }

  // 获取当前区域的NPC
  getAreaNPCs(locationId) {
    const [regionId, areaId] = locationId.split('.');
    const region = WORLD_MAP[regionId.toUpperCase()];
    
    if (!region || !region.areas[areaId.toUpperCase()]) {
      return [];
    }

    const area = region.areas[areaId.toUpperCase()];
    return area.npcs.map(npcId => NPCS[npcId]).filter(npc => npc);
  }

  // 与NPC对话
  talkToNPC(playerId, npcId, dialogueType = 'greeting') {
    const npc = NPCS[npcId];
    if (!npc) {
      return { error: 'NPC不存在' };
    }

    const dialogue = npc.dialogue[dialogueType] || npc.dialogue.greeting;
    
    return {
      npc: {
        name: npc.name,
        avatar: npc.avatar,
        type: npc.type
      },
      dialogue: dialogue,
      services: npc.services,
      availableQuests: npc.quests || []
    };
  }

  // 接受任务
  acceptQuest(playerId, questId) {
    const quest = QUESTS[questId];
    if (!quest) {
      return { error: '任务不存在' };
    }

    if (!this.activeQuests.has(playerId)) {
      this.activeQuests.set(playerId, new Map());
    }

    const playerQuests = this.activeQuests.get(playerId);
    if (playerQuests.has(questId)) {
      return { error: '任务已接受' };
    }

    playerQuests.set(questId, {
      ...quest,
      status: 'active',
      progress: quest.objectives.map(obj => ({ ...obj, completed: 0 })),
      acceptedAt: new Date().toISOString()
    });

    return {
      success: true,
      message: `接受任务: ${quest.name}`,
      quest: quest
    };
  }

  // 创建副本实例
  createDungeonInstance(playerId, dungeonId) {
    const dungeon = DUNGEONS[dungeonId];
    if (!dungeon) {
      return { error: '副本不存在' };
    }

    const instanceId = `${dungeonId}_${playerId}_${Date.now()}`;
    
    this.dungeonInstances.set(instanceId, {
      ...dungeon,
      instanceId: instanceId,
      playerId: playerId,
      currentStage: 0,
      status: 'active',
      createdAt: new Date().toISOString()
    });

    return {
      success: true,
      instanceId: instanceId,
      dungeon: {
        name: dungeon.name,
        description: dungeon.description,
        difficulty: dungeon.difficulty,
        estimatedTime: dungeon.estimatedTime
      }
    };
  }

  // 获取副本状态
  getDungeonInstance(instanceId) {
    return this.dungeonInstances.get(instanceId);
  }

  // 生成区域怪物
  generateAreaMonsters(locationId, playerLevel) {
    const [regionId, areaId] = locationId.split('.');
    const region = WORLD_MAP[regionId.toUpperCase()];
    
    if (!region || !region.areas[areaId.toUpperCase()]) {
      return [];
    }

    const area = region.areas[areaId.toUpperCase()];
    const monsters = [];

    area.monsters.forEach(monsterType => {
      // 根据玩家等级生成适当的怪物
      const monster = generateMonster(monsterType, Math.min(playerLevel + Math.floor(Math.random() * 3), 15));
      monsters.push(monster);
    });

    return monsters;
  }
}

module.exports = {
  WorldSystem,
  WORLD_MAP,
  DUNGEONS,
  NPCS,
  QUESTS
};