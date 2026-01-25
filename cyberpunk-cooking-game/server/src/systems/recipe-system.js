// 菜系系统 - 完整的菜谱数据库
const CUISINE_TYPES = {
  CHINESE: {
    name: '中华菜系',
    icon: '🥢',
    color: '#DC2626',
    subcategories: {
      CANTONESE: {
        name: '粤菜',
        description: '清淡鲜美，注重原味',
        icon: '🦐',
        region: '广东'
      },
      SICHUAN: {
        name: '川菜',
        description: '麻辣鲜香，口味浓郁',
        icon: '🌶️',
        region: '四川'
      },
      HUNAN: {
        name: '湘菜',
        description: '香辣酸甜，色泽鲜艳',
        icon: '🔥',
        region: '湖南'
      },
      NORTHEASTERN: {
        name: '东北菜',
        description: '分量足，口味重',
        icon: '🥟',
        region: '东北'
      },
      IMPERIAL: {
        name: '宫廷菜',
        description: '精工细作，典雅华贵',
        icon: '👑',
        region: '北京'
      }
    }
  },
  WESTERN: {
    name: '西餐',
    icon: '🍽️',
    color: '#7C3AED',
    subcategories: {
      AMERICAN: {
        name: '美式料理',
        description: '简单直接，分量丰富',
        icon: '🍔',
        region: '美国'
      },
      ITALIAN: {
        name: '意大利菜',
        description: '面食为主，香草丰富',
        icon: '🍝',
        region: '意大利'
      },
      FRENCH: {
        name: '法国菜',
        description: '精致优雅，技法复杂',
        icon: '🥐',
        region: '法国'
      },
      BRITISH: {
        name: '英国菜',
        description: '传统朴实，注重食材',
        icon: '☕',
        region: '英国'
      }
    }
  },
  BAKING: {
    name: '烘焙',
    icon: '🧁',
    color: '#F59E0B',
    subcategories: {
      BREAD: {
        name: '面包类',
        description: '各式面包和吐司',
        icon: '🍞',
        region: '全球'
      },
      CAKE: {
        name: '蛋糕类',
        description: '生日蛋糕和甜点',
        icon: '🎂',
        region: '全球'
      },
      PASTRY: {
        name: '酥点类',
        description: '酥脆香甜的点心',
        icon: '🥧',
        region: '全球'
      },
      COOKIE: {
        name: '饼干类',
        description: '各种口味的饼干',
        icon: '🍪',
        region: '全球'
      }
    }
  },
  JAPANESE: {
    name: '日本料理',
    icon: '🍣',
    color: '#EF4444',
    subcategories: {
      SUSHI: {
        name: '寿司类',
        description: '新鲜生鱼片配米饭',
        icon: '🍣',
        region: '日本'
      },
      RAMEN: {
        name: '拉面类',
        description: '汤面配各种配菜',
        icon: '🍜',
        region: '日本'
      },
      TEMPURA: {
        name: '天妇罗',
        description: '酥脆的油炸料理',
        icon: '🍤',
        region: '日本'
      },
      DONBURI: {
        name: '丼饭类',
        description: '盖浇饭料理',
        icon: '🍱',
        region: '日本'
      }
    }
  },
  KOREAN: {
    name: '韩国料理',
    icon: '🥘',
    color: '#10B981',
    subcategories: {
      BBQ: {
        name: '烤肉类',
        description: '韩式烤肉和泡菜',
        icon: '🥩',
        region: '韩国'
      },
      SOUP: {
        name: '汤类',
        description: '各种韩式汤品',
        icon: '🍲',
        region: '韩国'
      },
      KIMCHI: {
        name: '泡菜类',
        description: '发酵蔬菜料理',
        icon: '🥬',
        region: '韩国'
      },
      RICE: {
        name: '米饭类',
        description: '拌饭和盖饭',
        icon: '🍚',
        region: '韩国'
      }
    }
  }
};

// 详细菜谱数据
const RECIPES_DATABASE = {
  // 中华菜系 - 粤菜
  'CHINESE.CANTONESE': [
    {
      id: 'cantonese_001',
      name: '霓虹白切鸡',
      originalName: '白切鸡',
      difficulty: '中',
      cookingTime: '45分钟',
      servings: 4,
      cyberpunkTwist: '使用量子蒸汽技术保持鸡肉的完美嫩度',
      ingredients: [
        { name: '赛博改良鸡', amount: '1只', cyber: '基因优化，肉质更嫩' },
        { name: '量子生姜', amount: '50g', cyber: '分子级调味' },
        { name: '纳米葱白', amount: '3根', cyber: '香味增强' },
        { name: '等离子盐', amount: '适量', cyber: '纯度99.9%' }
      ],
      steps: [
        { step: 1, action: '切菜', instruction: '将量子生姜切片，纳米葱白切段', targetValue: 45, tolerance: 8 },
        { step: 2, action: '调味', instruction: '调制蘸料：生抽、香油、蒜蓉', targetValue: 60, tolerance: 10 },
        { step: 3, action: '火候', instruction: '水开后放入鸡肉，控制等离子火候', targetValue: 75, tolerance: 12 },
        { step: 4, action: '装盘', instruction: '切块装盘，淋上蘸料', targetValue: 85, tolerance: 15 }
      ],
      rewards: {
        credits: 180,
        exp: 25,
        reputation: 0.1
      },
      unlockLevel: 1,
      tags: ['经典', '清淡', '营养']
    },
    {
      id: 'cantonese_002',
      name: '赛博叉烧包',
      originalName: '叉烧包',
      difficulty: '高',
      cookingTime: '90分钟',
      servings: 8,
      cyberpunkTwist: '面皮使用纳米发酵技术，叉烧肉经过分子重组',
      ingredients: [
        { name: '纳米面粉', amount: '500g', cyber: '超细分子结构' },
        { name: '赛博叉烧肉', amount: '300g', cyber: '蛋白质重组' },
        { name: '量子酵母', amount: '5g', cyber: '快速发酵' },
        { name: '智能糖', amount: '30g', cyber: '甜度自适应' }
      ],
      steps: [
        { step: 1, action: '切菜', instruction: '叉烧肉切丁，准备馅料', targetValue: 50, tolerance: 10 },
        { step: 2, action: '调味', instruction: '和面，加入量子酵母发酵', targetValue: 70, tolerance: 15 },
        { step: 3, action: '火候', instruction: '包成包子，蒸制15分钟', targetValue: 80, tolerance: 8 },
        { step: 4, action: '装盘', instruction: '趁热装盘，配茶水', targetValue: 90, tolerance: 12 }
      ],
      rewards: {
        credits: 250,
        exp: 40,
        reputation: 0.2
      },
      unlockLevel: 5,
      tags: ['点心', '传统', '技巧']
    }
  ],

  // 中华菜系 - 川菜
  'CHINESE.SICHUAN': [
    {
      id: 'sichuan_001',
      name: '量子麻婆豆腐',
      originalName: '麻婆豆腐',
      difficulty: '中',
      cookingTime: '30分钟',
      servings: 3,
      cyberpunkTwist: '豆腐经过分子重构，麻椒使用纳米提取技术',
      ingredients: [
        { name: '赛博嫩豆腐', amount: '400g', cyber: '蛋白质分子优化' },
        { name: '量子牛肉末', amount: '100g', cyber: '细胞级切割' },
        { name: '纳米花椒', amount: '10g', cyber: '麻味浓缩' },
        { name: '等离子豆瓣酱', amount: '30g', cyber: '发酵增强' }
      ],
      steps: [
        { step: 1, action: '切菜', instruction: '豆腐切块，牛肉剁末', targetValue: 55, tolerance: 12 },
        { step: 2, action: '调味', instruction: '爆炒豆瓣酱出红油', targetValue: 65, tolerance: 10 },
        { step: 3, action: '火候', instruction: '下豆腐烧制，控制火候', targetValue: 85, tolerance: 8 },
        { step: 4, action: '装盘', instruction: '撒花椒粉，葱花装饰', targetValue: 80, tolerance: 15 }
      ],
      rewards: {
        credits: 200,
        exp: 30,
        reputation: 0.15
      },
      unlockLevel: 3,
      tags: ['麻辣', '经典', '下饭']
    }
  ],

  // 日本料理 - 寿司类
  'JAPANESE.SUSHI': [
    {
      id: 'sushi_001',
      name: '赛博金枪鱼寿司',
      originalName: '金枪鱼寿司',
      difficulty: '高',
      cookingTime: '60分钟',
      servings: 10,
      cyberpunkTwist: '金枪鱼经过冷冻保鲜技术，米饭使用量子调味',
      ingredients: [
        { name: '超低温金枪鱼', amount: '200g', cyber: '液氮保鲜' },
        { name: '量子寿司米', amount: '300g', cyber: '完美粘性' },
        { name: '纳米海苔', amount: '5片', cyber: '营养浓缩' },
        { name: '分子芥末', amount: '20g', cyber: '辣味可控' }
      ],
      steps: [
        { step: 1, action: '切菜', instruction: '金枪鱼切片，厚度均匀', targetValue: 90, tolerance: 5 },
        { step: 2, action: '调味', instruction: '寿司米调味，温度控制', targetValue: 75, tolerance: 10 },
        { step: 3, action: '火候', instruction: '握寿司，手法要轻', targetValue: 85, tolerance: 8 },
        { step: 4, action: '装盘', instruction: '摆盘装饰，配芥末酱油', targetValue: 95, tolerance: 10 }
      ],
      rewards: {
        credits: 300,
        exp: 50,
        reputation: 0.25
      },
      unlockLevel: 8,
      tags: ['精致', '新鲜', '技巧']
    }
  ],

  // 烘焙 - 蛋糕类
  'BAKING.CAKE': [
    {
      id: 'cake_001',
      name: '霓虹生日蛋糕',
      originalName: '奶油生日蛋糕',
      difficulty: '高',
      cookingTime: '120分钟',
      servings: 8,
      cyberpunkTwist: '蛋糕体使用分子烘焙技术，奶油添加发光元素',
      ingredients: [
        { name: '纳米面粉', amount: '200g', cyber: '超细质地' },
        { name: '量子鸡蛋', amount: '4个', cyber: '营养强化' },
        { name: '发光奶油', amount: '300ml', cyber: '食用荧光' },
        { name: '智能糖', amount: '150g', cyber: '甜度调节' }
      ],
      steps: [
        { step: 1, action: '切菜', instruction: '准备材料，预热烤箱', targetValue: 40, tolerance: 15 },
        { step: 2, action: '调味', instruction: '打发蛋白，制作蛋糕糊', targetValue: 70, tolerance: 12 },
        { step: 3, action: '火候', instruction: '烘烤蛋糕体，控制温度', targetValue: 85, tolerance: 8 },
        { step: 4, action: '装盘', instruction: '裱花装饰，插蜡烛', targetValue: 95, tolerance: 10 }
      ],
      rewards: {
        credits: 350,
        exp: 60,
        reputation: 0.3
      },
      unlockLevel: 10,
      tags: ['甜品', '庆祝', '艺术']
    }
  ]
};

// 菜谱系统类
class RecipeSystem {
  constructor() {
    this.playerRecipeBooks = new Map(); // 玩家的菜谱收集
    this.unlockedRecipes = new Map(); // 玩家解锁的菜谱
  }

  // 获取所有菜系
  getAllCuisines() {
    return CUISINE_TYPES;
  }

  // 获取指定菜系的菜谱
  getCuisineRecipes(cuisineType, subcategory) {
    const key = `${cuisineType}.${subcategory}`;
    return RECIPES_DATABASE[key] || [];
  }

  // 获取玩家的菜谱书
  getPlayerRecipeBook(playerId) {
    if (!this.playerRecipeBooks.has(playerId)) {
      this.playerRecipeBooks.set(playerId, {
        totalRecipes: 0,
        unlockedCuisines: ['CHINESE.CANTONESE'], // 默认解锁粤菜
        favoriteRecipes: [],
        masteredRecipes: [], // 已精通的菜谱
        cookingHistory: []
      });
    }
    return this.playerRecipeBooks.get(playerId);
  }

  // 解锁新菜谱
  unlockRecipe(playerId, recipeId) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    
    if (!this.unlockedRecipes.has(playerId)) {
      this.unlockedRecipes.set(playerId, new Set());
    }
    
    const playerUnlocked = this.unlockedRecipes.get(playerId);
    if (!playerUnlocked.has(recipeId)) {
      playerUnlocked.add(recipeId);
      recipeBook.totalRecipes++;
      
      return {
        success: true,
        message: `解锁了新菜谱！`,
        recipeId: recipeId
      };
    }
    
    return { success: false, message: '菜谱已解锁' };
  }

  // 检查菜谱是否解锁
  isRecipeUnlocked(playerId, recipeId) {
    if (!this.unlockedRecipes.has(playerId)) {
      return false;
    }
    return this.unlockedRecipes.get(playerId).has(recipeId);
  }

  // 获取菜谱详情
  getRecipeDetails(recipeId) {
    for (const [key, recipes] of Object.entries(RECIPES_DATABASE)) {
      const recipe = recipes.find(r => r.id === recipeId);
      if (recipe) {
        return {
          ...recipe,
          cuisineKey: key
        };
      }
    }
    return null;
  }

  // 记录烹饪历史
  recordCooking(playerId, recipeId, score) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    const recipe = this.getRecipeDetails(recipeId);
    
    if (!recipe) return { error: '菜谱不存在' };
    
    const cookingRecord = {
      recipeId: recipeId,
      recipeName: recipe.name,
      score: score,
      timestamp: new Date().toISOString(),
      attempts: 1
    };
    
    // 检查是否已经做过这道菜
    const existingRecord = recipeBook.cookingHistory.find(r => r.recipeId === recipeId);
    if (existingRecord) {
      existingRecord.attempts++;
      existingRecord.bestScore = Math.max(existingRecord.bestScore || 0, score);
      existingRecord.lastCooked = new Date().toISOString();
    } else {
      cookingRecord.bestScore = score;
      recipeBook.cookingHistory.push(cookingRecord);
    }
    
    // 检查是否达到精通标准（做过5次且最高分超过90）
    if (existingRecord && existingRecord.attempts >= 5 && existingRecord.bestScore >= 90) {
      if (!recipeBook.masteredRecipes.includes(recipeId)) {
        recipeBook.masteredRecipes.push(recipeId);
        return {
          success: true,
          mastered: true,
          message: `恭喜！您已精通 ${recipe.name}！`
        };
      }
    }
    
    return {
      success: true,
      mastered: false,
      record: cookingRecord
    };
  }

  // 添加到收藏
  addToFavorites(playerId, recipeId) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    
    if (!recipeBook.favoriteRecipes.includes(recipeId)) {
      recipeBook.favoriteRecipes.push(recipeId);
      return { success: true, message: '已添加到收藏' };
    }
    
    return { success: false, message: '已在收藏中' };
  }

  // 从收藏移除
  removeFromFavorites(playerId, recipeId) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    const index = recipeBook.favoriteRecipes.indexOf(recipeId);
    
    if (index > -1) {
      recipeBook.favoriteRecipes.splice(index, 1);
      return { success: true, message: '已从收藏移除' };
    }
    
    return { success: false, message: '不在收藏中' };
  }

  // 搜索菜谱
  searchRecipes(query, cuisineFilter = null) {
    const results = [];
    
    for (const [key, recipes] of Object.entries(RECIPES_DATABASE)) {
      if (cuisineFilter && !key.startsWith(cuisineFilter)) {
        continue;
      }
      
      recipes.forEach(recipe => {
        if (recipe.name.toLowerCase().includes(query.toLowerCase()) ||
            recipe.originalName.toLowerCase().includes(query.toLowerCase()) ||
            recipe.tags.some(tag => tag.includes(query))) {
          results.push({
            ...recipe,
            cuisineKey: key
          });
        }
      });
    }
    
    return results;
  }

  // 获取推荐菜谱
  getRecommendedRecipes(playerId, limit = 5) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    const recommendations = [];
    
    // 基于玩家等级和烹饪历史推荐
    for (const [key, recipes] of Object.entries(RECIPES_DATABASE)) {
      recipes.forEach(recipe => {
        // 简单的推荐算法
        if (!this.isRecipeUnlocked(playerId, recipe.id) && 
            recipe.unlockLevel <= this.getPlayerLevel(playerId) + 2) {
          recommendations.push({
            ...recipe,
            cuisineKey: key,
            reason: '适合您的等级'
          });
        }
      });
    }
    
    return recommendations.slice(0, limit);
  }

  // 获取玩家等级（简化版）
  getPlayerLevel(playerId) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    return Math.floor(recipeBook.totalRecipes / 5) + 1;
  }

  // 获取成就统计
  getAchievementStats(playerId) {
    const recipeBook = this.getPlayerRecipeBook(playerId);
    
    return {
      totalRecipes: recipeBook.totalRecipes,
      masteredRecipes: recipeBook.masteredRecipes.length,
      favoriteRecipes: recipeBook.favoriteRecipes.length,
      cuisinesUnlocked: recipeBook.unlockedCuisines.length,
      totalCookingAttempts: recipeBook.cookingHistory.reduce((sum, record) => sum + record.attempts, 0),
      averageScore: this.calculateAverageScore(recipeBook.cookingHistory)
    };
  }

  // 计算平均分
  calculateAverageScore(cookingHistory) {
    if (cookingHistory.length === 0) return 0;
    
    const totalScore = cookingHistory.reduce((sum, record) => sum + (record.bestScore || 0), 0);
    return Math.round(totalScore / cookingHistory.length);
  }
}

module.exports = {
  RecipeSystem,
  CUISINE_TYPES,
  RECIPES_DATABASE
};