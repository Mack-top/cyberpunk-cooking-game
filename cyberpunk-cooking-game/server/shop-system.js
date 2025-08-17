const { ITEM_TYPES, ECONOMY_CONFIG, generateRandomItem, getRandomQuality } = require('./game-data');

// 商店系统
class ShopSystem {
  constructor() {
    this.shops = new Map();
    this.playerInventories = new Map();
    this.initializeShops();
  }

  // 初始化商店
  initializeShops() {
    Object.entries(ECONOMY_CONFIG.shopTypes).forEach(([shopId, shopConfig]) => {
      this.shops.set(shopId, {
        id: shopId,
        name: shopConfig.name,
        categories: shopConfig.categories,
        markup: shopConfig.markup,
        inventory: this.generateShopInventory(shopConfig),
        lastRefresh: new Date().toISOString(),
        refreshInterval: 3600000 // 1小时刷新一次
      });
    });
  }

  // 生成商店库存
  generateShopInventory(shopConfig) {
    const inventory = [];
    
    shopConfig.categories.forEach(category => {
      const categoryItems = ITEM_TYPES[category].items;
      
      Object.keys(categoryItems).forEach(itemKey => {
        // 每个物品生成1-3个不同品质的版本
        const itemCount = Math.floor(Math.random() * 3) + 1;
        
        for (let i = 0; i < itemCount; i++) {
          const item = generateRandomItem(itemKey, category);
          // 应用商店加价
          item.price = Math.round(item.price * shopConfig.markup);
          item.stock = Math.floor(Math.random() * 5) + 1; // 1-5个库存
          inventory.push(item);
        }
      });
    });
    
    return inventory;
  }

  // 获取商店信息
  getShop(shopId) {
    const shop = this.shops.get(shopId);
    if (!shop) return null;
    
    // 检查是否需要刷新库存
    const now = new Date();
    const lastRefresh = new Date(shop.lastRefresh);
    if (now - lastRefresh > shop.refreshInterval) {
      this.refreshShopInventory(shopId);
    }
    
    return shop;
  }

  // 刷新商店库存
  refreshShopInventory(shopId) {
    const shop = this.shops.get(shopId);
    if (!shop) return;
    
    const shopConfig = ECONOMY_CONFIG.shopTypes[shopId];
    shop.inventory = this.generateShopInventory(shopConfig);
    shop.lastRefresh = new Date().toISOString();
  }

  // 购买物品
  buyItem(playerId, shopId, itemId, quantity = 1) {
    const shop = this.shops.get(shopId);
    if (!shop) return { error: '商店不存在' };
    
    const item = shop.inventory.find(i => i.id === itemId);
    if (!item) return { error: '物品不存在' };
    
    if (item.stock < quantity) return { error: '库存不足' };
    
    const totalPrice = item.price * quantity;
    const playerInventory = this.getPlayerInventory(playerId);
    
    // 检查玩家金钱（这里简化处理，实际应该从玩家数据中获取）
    // if (playerData.credits < totalPrice) return { error: '信用点不足' };
    
    // 减少商店库存
    item.stock -= quantity;
    if (item.stock <= 0) {
      shop.inventory = shop.inventory.filter(i => i.id !== itemId);
    }
    
    // 添加到玩家库存
    const existingItem = playerInventory.find(i => i.baseItem === item.baseItem && i.quality === item.quality);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      playerInventory.push({
        ...item,
        quantity: quantity,
        purchasePrice: item.price,
        purchaseDate: new Date().toISOString()
      });
    }
    
    return {
      success: true,
      item: item,
      quantity: quantity,
      totalPrice: totalPrice,
      message: `成功购买了 ${item.name} x${quantity}`
    };
  }

  // 出售物品
  sellItem(playerId, itemId, quantity = 1) {
    const playerInventory = this.getPlayerInventory(playerId);
    const item = playerInventory.find(i => i.id === itemId);
    
    if (!item) return { error: '物品不存在' };
    if (item.quantity < quantity) return { error: '数量不足' };
    
    // 计算出售价格（通常是购买价格的60-80%）
    const sellPrice = Math.round(item.price * 0.7 * quantity);
    
    // 减少物品数量
    item.quantity -= quantity;
    if (item.quantity <= 0) {
      const index = playerInventory.indexOf(item);
      playerInventory.splice(index, 1);
    }
    
    return {
      success: true,
      item: item,
      quantity: quantity,
      sellPrice: sellPrice,
      message: `成功出售了 ${item.name} x${quantity}，获得 ${sellPrice} 信用点`
    };
  }

  // 获取玩家库存
  getPlayerInventory(playerId) {
    if (!this.playerInventories.has(playerId)) {
      this.playerInventories.set(playerId, []);
    }
    return this.playerInventories.get(playerId);
  }

  // 使用物品
  useItem(playerId, itemId, quantity = 1) {
    const playerInventory = this.getPlayerInventory(playerId);
    const item = playerInventory.find(i => i.id === itemId);
    
    if (!item) return { error: '物品不存在' };
    if (item.quantity < quantity) return { error: '数量不足' };
    
    // 检查物品是否可以使用
    if (item.category !== '消耗品') {
      return { error: '该物品无法使用' };
    }
    
    // 应用物品效果
    const effects = this.applyItemEffects(item, quantity);
    
    // 减少物品数量
    item.quantity -= quantity;
    if (item.quantity <= 0) {
      const index = playerInventory.indexOf(item);
      playerInventory.splice(index, 1);
    }
    
    return {
      success: true,
      item: item,
      quantity: quantity,
      effects: effects,
      message: `使用了 ${item.name} x${quantity}`
    };
  }

  // 应用物品效果
  applyItemEffects(item, quantity) {
    const effects = {};
    
    Object.entries(item.stats).forEach(([stat, value]) => {
      effects[stat] = value * quantity;
    });
    
    return effects;
  }

  // 装备物品
  equipItem(playerId, itemId) {
    const playerInventory = this.getPlayerInventory(playerId);
    const item = playerInventory.find(i => i.id === itemId);
    
    if (!item) return { error: '物品不存在' };
    
    // 检查物品是否可以装备
    if (item.category === '消耗品') {
      return { error: '消耗品无法装备' };
    }
    
    // 卸下同类型的装备
    const equippedItems = playerInventory.filter(i => i.equipped && i.category === item.category);
    equippedItems.forEach(equippedItem => {
      equippedItem.equipped = false;
    });
    
    // 装备新物品
    item.equipped = true;
    
    return {
      success: true,
      item: item,
      message: `装备了 ${item.name}`,
      unequippedItems: equippedItems
    };
  }

  // 卸下装备
  unequipItem(playerId, itemId) {
    const playerInventory = this.getPlayerInventory(playerId);
    const item = playerInventory.find(i => i.id === itemId);
    
    if (!item) return { error: '物品不存在' };
    if (!item.equipped) return { error: '物品未装备' };
    
    item.equipped = false;
    
    return {
      success: true,
      item: item,
      message: `卸下了 ${item.name}`
    };
  }

  // 获取玩家装备的物品
  getEquippedItems(playerId) {
    const playerInventory = this.getPlayerInventory(playerId);
    return playerInventory.filter(item => item.equipped);
  }

  // 计算玩家总属性
  calculatePlayerStats(playerId) {
    const equippedItems = this.getEquippedItems(playerId);
    const totalStats = {};
    
    equippedItems.forEach(item => {
      Object.entries(item.stats).forEach(([stat, value]) => {
        totalStats[stat] = (totalStats[stat] || 0) + value;
      });
    });
    
    return totalStats;
  }

  // 获取所有商店列表
  getAllShops() {
    const shopList = [];
    this.shops.forEach((shop, shopId) => {
      shopList.push({
        id: shopId,
        name: shop.name,
        categories: shop.categories,
        itemCount: shop.inventory.length
      });
    });
    return shopList;
  }

  // 搜索物品
  searchItems(query, shopId = null) {
    const results = [];
    
    if (shopId) {
      const shop = this.shops.get(shopId);
      if (shop) {
        shop.inventory.forEach(item => {
          if (item.name.toLowerCase().includes(query.toLowerCase()) ||
              item.description.toLowerCase().includes(query.toLowerCase())) {
            results.push({ ...item, shopId: shopId, shopName: shop.name });
          }
        });
      }
    } else {
      // 搜索所有商店
      this.shops.forEach((shop, id) => {
        shop.inventory.forEach(item => {
          if (item.name.toLowerCase().includes(query.toLowerCase()) ||
              item.description.toLowerCase().includes(query.toLowerCase())) {
            results.push({ ...item, shopId: id, shopName: shop.name });
          }
        });
      });
    }
    
    return results;
  }
}

module.exports = ShopSystem;