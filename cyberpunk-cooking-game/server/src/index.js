const express = require('express');
const cors = require('cors');
const path = require('path');
const CombatSystem = require('./systems/combat-system');
const ShopSystem = require('./systems/shop-system');
const { RecipeSystem } = require('./systems/recipe-system');
const { WorldSystem } = require('./systems/world-system');
const { ITEM_QUALITY, MONSTER_TYPES, generateRandomItem, generateMonster } = require('./systems/game-data');
const { AdvancedSystemsManager } = require('./systems/advanced-systems');

const app = express();
const PORT = 9001; // 游戏专用后端端口，固定为9001

// 启动服务器函数
const startServer = () => {
  // 创建HTTP服务器实例
  const server = require('http').createServer(app);
  
  // 尝试启动服务器
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ 端口 ${PORT} 已被占用，无法启动服务器`);
      console.error(`请使用 start-game.ps1 脚本启动游戏，它会自动杀死占用端口的进程`);
      process.exit(1);
    } else {
      console.error(`❌ 启动服务器时发生错误:`, err);
      process.exit(1);
    }
  });
  
  server.listen(PORT, () => {
    console.log(`🎮 《赛博食谱：夜城送餐人》游戏服务器启动成功！`);
    console.log(`🚀 服务器地址: http://localhost:${PORT}`);
    console.log(`🎯 API文档: http://localhost:${PORT}/health`);
    console.log(`⚡ 前端地址: http://localhost:8001`);
    
    // 启动高级系统的定时任务
    console.log(`🎊 启动节日活动检测系统...`);
    advancedSystems.checkFestivalActivation();
    
    // 每小时检查一次节日活动
    setInterval(() => {
      advancedSystems.checkFestivalActivation();
    }, 60 * 60 * 1000);
    
    // 每天清理一次过期数据
    setInterval(() => {
      console.log(`🧹 清理过期数据...`);
      advancedSystems.cleanupExpiredData();
    }, 24 * 60 * 60 * 1000);
    
    console.log(`💬 夜城聊天室系统已启动`);
    console.log(`💰 充值系统已启动`);
    console.log(`🎯 活动系统已启动`);
    console.log(`⚔️ 人物技能系统已启动`);
    console.log(`🏪 黑市系统已启动`);
    console.log(`📈 动态价格系统已启动`);
  });
  
  return server;
};

// 初始化游戏系统
const combatSystem = new CombatSystem();
const shopSystem = new ShopSystem();
const recipeSystem = new RecipeSystem();
const worldSystem = new WorldSystem();
const advancedSystems = new AdvancedSystemsManager();

// 中间件
app.use(cors());
app.use(express.json());

// 游戏数据存储 (简化版，实际项目中应使用数据库)
let gameData = {
  players: {},
  orders: [
    {
      id: "ORD-001",
      dish: "霓虹拉面",
      customer: "赛博公司员工",
      reward: 150,
      difficulty: "中",
      timeLimit: "25分钟",
      district: "夜城中心区",
      status: "available"
    },
    {
      id: "ORD-002", 
      dish: "量子寿司",
      customer: "黑客小队",
      reward: 200,
      difficulty: "高",
      timeLimit: "30分钟",
      district: "地下城",
      status: "available"
    },
    {
      id: "ORD-003",
      dish: "合成汉堡",
      customer: "街头帮派",
      reward: 100,
      difficulty: "低", 
      timeLimit: "15分钟",
      district: "工业区",
      status: "available"
    }
  ],
  recipes: {
    "霓虹拉面": {
      id: "neon-ramen",
      name: "霓虹拉面",
      difficulty: "中",
      reward: 150,
      steps: [
        { id: "1", type: "切菜", instruction: "将赛博蔬菜切成均匀薄片", targetValue: 50, tolerance: 10 },
        { id: "2", type: "调味", instruction: "添加恰到好处的量子调料", targetValue: 75, tolerance: 15 },
        { id: "3", type: "火候", instruction: "控制等离子火焰的温度", targetValue: 80, tolerance: 8 },
        { id: "4", type: "装盘", instruction: "以完美的螺旋形状摆盘", targetValue: 90, tolerance: 12 }
      ]
    }
  }
};

// API 路由

// 获取玩家数据
app.get('/api/player/:playerId', (req, res) => {
  const { playerId } = req.params;
  
  if (!gameData.players[playerId]) {
    gameData.players[playerId] = {
      id: playerId,
      nickname: `夜城送餐员#${Math.floor(Math.random() * 9999)}`,
      level: Math.floor(Math.random() * 20) + 1,
      credits: Math.floor(Math.random() * 5000) + 1000,
      energy: Math.floor(Math.random() * 30) + 70,
      reputation: (Math.random() * 2 + 3).toFixed(1)
    };
  }
  
  res.json(gameData.players[playerId]);
});

// 获取可用订单
app.get('/api/orders', (req, res) => {
  const availableOrders = gameData.orders.filter(order => order.status === 'available');
  res.json(availableOrders);
});

// 接受订单
app.post('/api/orders/:orderId/accept', (req, res) => {
  const { orderId } = req.params;
  const { playerId } = req.body;
  
  const order = gameData.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: '订单不存在' });
  }
  
  if (order.status !== 'available') {
    return res.status(400).json({ error: '订单已被接受' });
  }
  
  order.status = 'accepted';
  order.playerId = playerId;
  order.acceptedAt = new Date().toISOString();
  
  res.json({ message: '订单接受成功', order });
});

// 获取食谱信息
app.get('/api/recipe/:dishName', (req, res) => {
  const { dishName } = req.params;
  const recipe = gameData.recipes[dishName];
  
  if (!recipe) {
    return res.status(404).json({ error: '食谱不存在' });
  }
  
  res.json(recipe);
});

// 提交烹饪结果
app.post('/api/cooking/complete', (req, res) => {
  const { playerId, orderId, score, stepResults } = req.body;
  
  const order = gameData.orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: '订单不存在' });
  }
  
  // 计算奖励
  const baseReward = order.reward;
  const finalReward = Math.round(baseReward * (score / 100));
  
  // 更新玩家数据
  if (gameData.players[playerId]) {
    gameData.players[playerId].credits += finalReward;
    gameData.players[playerId].energy = Math.max(0, gameData.players[playerId].energy - 10);
  }
  
  // 更新订单状态
  order.status = 'completed';
  order.completedAt = new Date().toISOString();
  order.finalScore = score;
  order.finalReward = finalReward;
  
  res.json({
    message: '烹饪完成',
    score,
    reward: finalReward,
    player: gameData.players[playerId]
  });
});

// 获取厨房状态
app.get('/api/kitchen/status', (req, res) => {
  res.json({
    equipment: {
      "等离子炉灶": Math.floor(Math.random() * 20) + 80,
      "量子冰箱": Math.floor(Math.random() * 30) + 70,
      "智能切菜机": Math.floor(Math.random() * 10) + 90
    },
    ingredients: {
      "合成蛋白质": "充足",
      "赛博蔬菜": Math.random() > 0.5 ? "充足" : "中等",
      "量子调料": Math.random() > 0.3 ? "中等" : "不足",
      "纳米面条": "充足"
    }
  });
});

// ==================== 战斗系统 API ====================

// 生成随机遭遇
app.get('/api/encounter/random/:playerId', (req, res) => {
  const { playerId } = req.params;
  const playerLevel = parseInt(req.query.level) || 1;
  
  const encounter = combatSystem.generateRandomEncounter(playerLevel);
  res.json(encounter);
});

// 开始战斗
app.post('/api/combat/start', (req, res) => {
  const { playerId, monsterType, level } = req.body;
  
  try {
    const battle = combatSystem.startBattle(playerId, monsterType, level);
    res.json({ success: true, battle });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 玩家攻击
app.post('/api/combat/:battleId/attack', (req, res) => {
  const { battleId } = req.params;
  const { attackType = 'normal' } = req.body;
  
  const result = combatSystem.playerAttack(battleId, attackType);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 使用物品
app.post('/api/combat/:battleId/use-item', (req, res) => {
  const { battleId } = req.params;
  const { itemId } = req.body;
  
  const result = combatSystem.useItem(battleId, itemId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 逃跑
app.post('/api/combat/:battleId/flee', (req, res) => {
  const { battleId } = req.params;
  
  const result = combatSystem.flee(battleId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 获取战斗状态
app.get('/api/combat/:battleId', (req, res) => {
  const { battleId } = req.params;
  const battle = combatSystem.getBattle(battleId);
  
  if (!battle) {
    return res.status(404).json({ error: '战斗不存在' });
  }
  
  res.json(battle);
});

// 结束战斗
app.delete('/api/combat/:battleId', (req, res) => {
  const { battleId } = req.params;
  combatSystem.endBattle(battleId);
  res.json({ success: true, message: '战斗已结束' });
});

// ==================== 商店系统 API ====================

// 获取所有商店
app.get('/api/shops', (req, res) => {
  const shops = shopSystem.getAllShops();
  res.json(shops);
});

// 获取商店详情
app.get('/api/shops/:shopId', (req, res) => {
  const { shopId } = req.params;
  const shop = shopSystem.getShop(shopId);
  
  if (!shop) {
    return res.status(404).json({ error: '商店不存在' });
  }
  
  res.json(shop);
});

// 购买物品
app.post('/api/shops/:shopId/buy', (req, res) => {
  const { shopId } = req.params;
  const { playerId, itemId, quantity = 1 } = req.body;
  
  const result = shopSystem.buyItem(playerId, shopId, itemId, quantity);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 出售物品
app.post('/api/shops/sell', (req, res) => {
  const { playerId, itemId, quantity = 1 } = req.body;
  
  const result = shopSystem.sellItem(playerId, itemId, quantity);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 搜索物品
app.get('/api/shops/search', (req, res) => {
  const { query, shopId } = req.query;
  
  if (!query) {
    return res.status(400).json({ error: '搜索关键词不能为空' });
  }
  
  const results = shopSystem.searchItems(query, shopId);
  res.json(results);
});

// ==================== 库存系统 API ====================

// 获取玩家库存
app.get('/api/inventory/:playerId', (req, res) => {
  const { playerId } = req.params;
  const inventory = shopSystem.getPlayerInventory(playerId);
  res.json(inventory);
});

// 使用物品
app.post('/api/inventory/:playerId/use', (req, res) => {
  const { playerId } = req.params;
  const { itemId, quantity = 1 } = req.body;
  
  const result = shopSystem.useItem(playerId, itemId, quantity);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 装备物品
app.post('/api/inventory/:playerId/equip', (req, res) => {
  const { playerId } = req.params;
  const { itemId } = req.body;
  
  const result = shopSystem.equipItem(playerId, itemId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 卸下装备
app.post('/api/inventory/:playerId/unequip', (req, res) => {
  const { playerId } = req.params;
  const { itemId } = req.body;
  
  const result = shopSystem.unequipItem(playerId, itemId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 获取装备的物品
app.get('/api/inventory/:playerId/equipped', (req, res) => {
  const { playerId } = req.params;
  const equippedItems = shopSystem.getEquippedItems(playerId);
  res.json(equippedItems);
});

// 获取玩家总属性
app.get('/api/player/:playerId/stats', (req, res) => {
  const { playerId } = req.params;
  const stats = shopSystem.calculatePlayerStats(playerId);
  res.json(stats);
});

// ==================== 菜谱系统 API ====================

// 获取所有菜系
app.get('/api/recipes/cuisines', (req, res) => {
  const cuisines = recipeSystem.getAllCuisines();
  res.json(cuisines);
});

// 获取指定菜系的菜谱
app.get('/api/recipes/cuisine/:cuisineId', (req, res) => {
  const { cuisineId } = req.params;
  const { subcategory, page = 0, limit = 10 } = req.query;
  
  const recipes = recipeSystem.getRecipesByCuisine(cuisineId, subcategory, parseInt(page), parseInt(limit));
  res.json(recipes);
});

// 获取单个菜谱详情
app.get('/api/recipes/:recipeId', (req, res) => {
  const { recipeId } = req.params;
  const recipe = recipeSystem.getRecipe(recipeId);
  
  if (!recipe) {
    return res.status(404).json({ error: '菜谱不存在' });
  }
  
  res.json(recipe);
});

// 搜索菜谱
app.get('/api/recipes/search', (req, res) => {
  const { query, cuisine, difficulty } = req.query;
  
  if (!query) {
    return res.status(400).json({ error: '搜索关键词不能为空' });
  }
  
  const results = recipeSystem.searchRecipes(query, { cuisine, difficulty });
  res.json(results);
});

// 收藏菜谱
app.post('/api/recipes/:recipeId/favorite', (req, res) => {
  const { recipeId } = req.params;
  const { playerId } = req.body;
  
  const result = recipeSystem.toggleFavorite(playerId, recipeId);
  res.json(result);
});

// 获取玩家收藏的菜谱
app.get('/api/recipes/favorites/:playerId', (req, res) => {
  const { playerId } = req.params;
  const favorites = recipeSystem.getFavoriteRecipes(playerId);
  res.json(favorites);
});

// ==================== 世界系统 API ====================

// 获取世界地图
app.get('/api/world/map', (req, res) => {
  const worldMap = worldSystem.getWorldMap();
  res.json(worldMap);
});

// 获取玩家位置
app.get('/api/world/player/:playerId/location', (req, res) => {
  const { playerId } = req.params;
  const location = worldSystem.getPlayerLocation(playerId);
  res.json({ playerId, location });
});

// 移动玩家
app.post('/api/world/player/:playerId/move', (req, res) => {
  const { playerId } = req.params;
  const { locationId } = req.body;
  
  const result = worldSystem.movePlayer(playerId, locationId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 获取区域NPC
app.get('/api/world/area/:locationId/npcs', (req, res) => {
  const { locationId } = req.params;
  const npcs = worldSystem.getAreaNPCs(locationId);
  res.json(npcs);
});

// 与NPC对话
app.post('/api/world/npc/:npcId/talk', (req, res) => {
  const { npcId } = req.params;
  const { playerId, dialogueType } = req.body;
  
  const result = worldSystem.talkToNPC(playerId, npcId, dialogueType);
  if (result.error) {
    return res.status(404).json(result);
  }
  
  res.json(result);
});

// 接受任务
app.post('/api/world/quest/:questId/accept', (req, res) => {
  const { questId } = req.params;
  const { playerId } = req.body;
  
  const result = worldSystem.acceptQuest(playerId, questId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 获取玩家任务
app.get('/api/world/player/:playerId/quests', (req, res) => {
  const { playerId } = req.params;
  const quests = worldSystem.activeQuests.get(playerId) || new Map();
  const questArray = Array.from(quests.values());
  res.json(questArray);
});

// 创建副本实例
app.post('/api/world/dungeon/:dungeonId/create', (req, res) => {
  const { dungeonId } = req.params;
  const { playerId } = req.body;
  
  const result = worldSystem.createDungeonInstance(playerId, dungeonId);
  if (result.error) {
    return res.status(400).json(result);
  }
  
  res.json(result);
});

// 获取副本状态
app.get('/api/world/dungeon/instance/:instanceId', (req, res) => {
  const { instanceId } = req.params;
  const instance = worldSystem.getDungeonInstance(instanceId);
  
  if (!instance) {
    return res.status(404).json({ error: '副本实例不存在' });
  }
  
  res.json(instance);
});

// 生成区域怪物
app.get('/api/world/area/:locationId/monsters', (req, res) => {
  const { locationId } = req.params;
  const { playerLevel = 1 } = req.query;
  
  const monsters = worldSystem.generateAreaMonsters(locationId, parseInt(playerLevel));
  res.json(monsters);
});

// ==================== 高级系统 API ====================

// 充值系统
app.get('/api/recharge/packages', (req, res) => {
  const packages = advancedSystems.getRechargePackages();
  res.json(packages);
});

app.post('/api/recharge/purchase', (req, res) => {
  const { playerId, packageId } = req.body;
  const result = advancedSystems.purchasePackage(playerId, packageId);
  res.json(result);
});

// 活动系统
app.get('/api/events/active', (req, res) => {
  const events = advancedSystems.getActiveEvents();
  res.json(events);
});

app.post('/api/events/:eventId/participate', (req, res) => {
  const { eventId } = req.params;
  const { playerId } = req.body;
  const result = advancedSystems.participateInEvent(playerId, eventId);
  res.json(result);
});

// 人物系统
app.get('/api/character/:playerId', (req, res) => {
  const { playerId } = req.params;
  const character = advancedSystems.getPlayerCharacter(playerId);
  res.json(character);
});

app.post('/api/character/:playerId/allocate-points', (req, res) => {
  const { playerId } = req.params;
  const { attribute, points } = req.body;
  const result = advancedSystems.allocateAttributePoints(playerId, attribute, points);
  res.json(result);
});

app.post('/api/character/:playerId/learn-talent', (req, res) => {
  const { playerId } = req.params;
  const { talentId } = req.body;
  const result = advancedSystems.learnTalent(playerId, talentId);
  res.json(result);
});

// 技能系统
app.get('/api/skills/:playerId', (req, res) => {
  const { playerId } = req.params;
  const skills = advancedSystems.getPlayerSkills(playerId);
  res.json(skills);
});

app.post('/api/skills/:playerId/upgrade', (req, res) => {
  const { playerId } = req.params;
  const { skillId } = req.body;
  const result = advancedSystems.upgradeSkill(playerId, skillId);
  res.json(result);
});

// 黑市系统
app.get('/api/black-market/inventory', (req, res) => {
  const { playerId } = req.query;
  const inventory = advancedSystems.getBlackMarketInventory(playerId);
  res.json(inventory);
});

app.post('/api/black-market/purchase', (req, res) => {
  const { playerId, itemId, quantity = 1 } = req.body;
  const result = advancedSystems.purchaseBlackMarketItem(playerId, itemId, quantity);
  res.json(result);
});

// 动态价格系统
app.get('/api/prices/:itemId', (req, res) => {
  const { itemId } = req.params;
  const price = advancedSystems.getCurrentPrice(itemId);
  res.json({ itemId, price });
});

app.get('/api/prices/:itemId/history', (req, res) => {
  const { itemId } = req.params;
  const history = advancedSystems.getPriceHistory(itemId);
  res.json({ itemId, history });
});

// 聊天系统
app.get('/api/chat/channels', (req, res) => {
  const channels = advancedSystems.getChatChannels();
  res.json(channels);
});

app.get('/api/chat/:channelId/messages', (req, res) => {
  const { channelId } = req.params;
  const { limit = 50 } = req.query;
  const messages = advancedSystems.getChannelMessages(channelId, parseInt(limit));
  res.json(messages);
});

app.post('/api/chat/send', (req, res) => {
  const { channelId, senderId, senderType, senderName, message } = req.body;
  const result = advancedSystems.sendMessage(channelId, senderId, senderType, senderName, message);
  res.json(result);
});

// 玩家统计
app.get('/api/player/:playerId/stats', (req, res) => {
  const { playerId } = req.params;
  const stats = advancedSystems.getPlayerStats(playerId);
  res.json(stats);
});

// ==================== 游戏数据 API ====================

// 获取物品品质信息
app.get('/api/game-data/qualities', (req, res) => {
  res.json(ITEM_QUALITY);
});

// 获取怪物类型信息
app.get('/api/game-data/monsters', (req, res) => {
  res.json(MONSTER_TYPES);
});

// 生成随机物品（测试用）
app.get('/api/game-data/random-item', (req, res) => {
  const { category, quality } = req.query;
  
  if (!category) {
    return res.status(400).json({ error: '需要指定物品类别' });
  }
  
  try {
    const itemKeys = Object.keys(require('./game-data').ITEM_TYPES[category].items);
    const randomKey = itemKeys[Math.floor(Math.random() * itemKeys.length)];
    const item = generateRandomItem(randomKey, category, quality);
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: '无效的物品类别' });
  }
});

// 生成随机怪物（测试用）
app.get('/api/game-data/random-monster', (req, res) => {
  const { type, level } = req.query;
  
  if (!type) {
    return res.status(400).json({ error: '需要指定怪物类型' });
  }
  
  try {
    const monster = generateMonster(type, level ? parseInt(level) : null);
    res.json(monster);
  } catch (error) {
    res.status(400).json({ error: '无效的怪物类型' });
  }
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: '赛博食谱：夜城送餐人 - 游戏服务器',
    port: PORT,
    timestamp: new Date().toISOString(),
    systems: {
      combat: '战斗系统已加载',
      shop: '商店系统已加载',
      inventory: '库存系统已加载',
      recipe: '菜谱系统已加载',
      world: '世界系统已加载',
      dungeon: '副本系统已加载',
      npc: 'NPC系统已加载',
      quest: '任务系统已加载',
      recharge: '充值系统已加载',
      events: '活动系统已加载',
      character: '人物系统已加载',
      skills: '技能系统已加载',
      blackMarket: '黑市系统已加载',
      dynamicPricing: '动态价格系统已加载',
      chat: '夜城聊天室已加载',
      festival: '节日活动系统已加载'
    },
    features: {
      worldMap: '4个主要区域',
      dungeons: '2个副本',
      npcs: '4个NPC角色',
      quests: '2个任务链',
      monsters: '3种怪物类型',
      items: '4个物品分类',
      recipes: '5个菜系分类',
      rechargePackages: '6个充值套餐',
      events: '3个活动类型',
      chatChannels: '4个聊天频道',
      festivals: '8个节日活动',
      skills: '4个技能分支',
      talents: '12个天赋选择'
    }
  });
});

// 启动服务器
const server = startServer();

module.exports = app;