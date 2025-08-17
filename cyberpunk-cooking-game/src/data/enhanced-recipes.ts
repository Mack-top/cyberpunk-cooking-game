// 增强版菜谱数据库 - 赛博朋克风格料理
export interface Recipe {
  id: string;
  name: string;
  originalName: string;
  difficulty: "低" | "中" | "高" | "传说";
  cookingTime: string;
  servings: number;
  cyberpunkTwist: string;
  category: string;
  subcategory: string;
  ingredients: Array<{
    name: string;
    amount: string;
    cyber: string;
  }>;
  steps: Array<{
    step: number;
    action: "切菜" | "调味" | "火候" | "装盘" | "混合" | "发酵";
    instruction: string;
    targetValue: number;
    tolerance: number;
  }>;
  rewards: {
    credits: number;
    exp: number;
    reputation: number;
  };
  unlockLevel: number;
  tags: string[];
  rarity: "普通" | "稀有" | "史诗" | "传说";
  specialEffects?: string[];
}

export const ENHANCED_RECIPES: Recipe[] = [
  // 中华菜系 - 川菜
  {
    id: "cyber_mapo_tofu",
    name: "量子麻婆豆腐",
    originalName: "麻婆豆腐",
    difficulty: "中",
    cookingTime: "25分钟",
    servings: 4,
    cyberpunkTwist: "豆腐经过分子重构，麻椒使用纳米提取技术，辣味可调节",
    category: "中华菜系",
    subcategory: "川菜",
    ingredients: [
      { name: "赛博嫩豆腐", amount: "400g", cyber: "蛋白质分子优化，口感更嫩滑" },
      { name: "量子牛肉末", amount: "150g", cyber: "细胞级切割，营养密度提升200%" },
      { name: "纳米花椒", amount: "15g", cyber: "麻味浓缩，可精确控制辣度" },
      { name: "等离子豆瓣酱", amount: "40g", cyber: "发酵增强，香味更浓郁" },
      { name: "智能葱花", amount: "20g", cyber: "香味自动释放系统" }
    ],
    steps: [
      { step: 1, action: "切菜", instruction: "将赛博豆腐切成均匀方块，牛肉剁成细末", targetValue: 55, tolerance: 12 },
      { step: 2, action: "调味", instruction: "爆炒豆瓣酱出红油，香味四溢", targetValue: 65, tolerance: 10 },
      { step: 3, action: "火候", instruction: "下豆腐烧制，控制等离子火候", targetValue: 85, tolerance: 8 },
      { step: 4, action: "装盘", instruction: "撒纳米花椒粉，智能葱花装饰", targetValue: 80, tolerance: 15 }
    ],
    rewards: { credits: 220, exp: 35, reputation: 0.2 },
    unlockLevel: 3,
    tags: ["麻辣", "经典", "下饭", "川菜"],
    rarity: "稀有",
    specialEffects: ["辣味可调节", "营养增强"]
  },

  // 日本料理 - 拉面类
  {
    id: "neon_ramen_deluxe",
    name: "霓虹拉面豪华版",
    originalName: "豚骨拉面",
    difficulty: "高",
    cookingTime: "45分钟",
    servings: 2,
    cyberpunkTwist: "面条使用纳米小麦制作，汤底经过24小时分子熬制",
    category: "日本料理",
    subcategory: "拉面类",
    ingredients: [
      { name: "纳米拉面", amount: "200g", cyber: "Q弹度提升300%，营养全面" },
      { name: "赛博叉烧肉", amount: "150g", cyber: "蛋白质重组，入口即化" },
      { name: "量子鸡蛋", amount: "2个", cyber: "营养强化，蛋黄呈金黄色" },
      { name: "等离子海苔", amount: "4片", cyber: "海洋精华浓缩" },
      { name: "智能笋干", amount: "50g", cyber: "口感自动调节" }
    ],
    steps: [
      { step: 1, action: "切菜", instruction: "叉烧肉切片，笋干切丝，准备配菜", targetValue: 60, tolerance: 10 },
      { step: 2, action: "火候", instruction: "煮制纳米拉面，控制最佳口感", targetValue: 80, tolerance: 8 },
      { step: 3, action: "调味", instruction: "调制汤底，平衡各种香料", targetValue: 75, tolerance: 12 },
      { step: 4, action: "装盘", instruction: "精美摆盘，营造视觉冲击", targetValue: 90, tolerance: 10 }
    ],
    rewards: { credits: 350, exp: 50, reputation: 0.3 },
    unlockLevel: 6,
    tags: ["拉面", "豪华", "日式", "暖胃"],
    rarity: "史诗",
    specialEffects: ["恢复体力", "提升心情"]
  },

  // 西餐 - 意大利菜
  {
    id: "cyber_carbonara",
    name: "赛博卡邦尼面",
    originalName: "意式培根蛋面",
    difficulty: "中",
    cookingTime: "20分钟",
    servings: 2,
    cyberpunkTwist: "使用分子料理技术，蛋液与面条完美融合",
    category: "西餐",
    subcategory: "意大利菜",
    ingredients: [
      { name: "量子意面", amount: "200g", cyber: "完美弹性，不易断裂" },
      { name: "赛博培根", amount: "100g", cyber: "烟熏味增强，脂肪含量优化" },
      { name: "纳米鸡蛋", amount: "3个", cyber: "蛋白质纯度99.9%" },
      { name: "智能帕玛森奶酪", amount: "80g", cyber: "香味可控制释放" },
      { name: "等离子黑胡椒", amount: "适量", cyber: "辛辣度精确调节" }
    ],
    steps: [
      { step: 1, action: "切菜", instruction: "培根切丁，准备蛋液混合物", targetValue: 50, tolerance: 15 },
      { step: 2, action: "火候", instruction: "煎制培根至金黄，释放香味", targetValue: 70, tolerance: 10 },
      { step: 3, action: "混合", instruction: "蛋液与热面条快速混合", targetValue: 85, tolerance: 8 },
      { step: 4, action: "装盘", instruction: "撒奶酪和黑胡椒，完美收尾", targetValue: 75, tolerance: 12 }
    ],
    rewards: { credits: 280, exp: 40, reputation: 0.25 },
    unlockLevel: 4,
    tags: ["意式", "奶香", "经典", "快手"],
    rarity: "稀有"
  },

  // 烘焙 - 甜品类
  {
    id: "hologram_tiramisu",
    name: "全息提拉米苏",
    originalName: "提拉米苏",
    difficulty: "高",
    cookingTime: "60分钟",
    servings: 6,
    cyberpunkTwist: "使用全息投影技术展示制作过程，口感层次丰富",
    category: "烘焙",
    subcategory: "甜品类",
    ingredients: [
      { name: "量子马斯卡彭奶酪", amount: "250g", cyber: "口感丝滑，甜度可调" },
      { name: "赛博咖啡", amount: "200ml", cyber: "咖啡因含量优化，提神不伤身" },
      { name: "纳米手指饼干", amount: "200g", cyber: "吸水性完美，不易碎裂" },
      { name: "智能可可粉", amount: "30g", cyber: "苦甜度自动平衡" },
      { name: "等离子鸡蛋", amount: "4个", cyber: "蛋白分离技术" }
    ],
    steps: [
      { step: 1, action: "混合", instruction: "制作奶酪糊，打发至完美状态", targetValue: 80, tolerance: 10 },
      { step: 2, action: "调味", instruction: "调制咖啡液，浸润手指饼干", targetValue: 70, tolerance: 12 },
      { step: 3, action: "装盘", instruction: "分层装盒，营造视觉层次", targetValue: 90, tolerance: 8 },
      { step: 4, action: "发酵", instruction: "冷藏发酵，等待完美融合", targetValue: 85, tolerance: 15 }
    ],
    rewards: { credits: 400, exp: 60, reputation: 0.4 },
    unlockLevel: 8,
    tags: ["甜品", "意式", "精致", "冷藏"],
    rarity: "史诗",
    specialEffects: ["提升心情", "增加魅力值"]
  },

  // 韩国料理 - 烤肉类
  {
    id: "cyber_bulgogi",
    name: "赛博韩式烤肉",
    originalName: "韩式烤牛肉",
    difficulty: "中",
    cookingTime: "35分钟",
    servings: 4,
    cyberpunkTwist: "使用等离子烤制技术，肉质更加鲜嫩",
    category: "韩国料理",
    subcategory: "烤肉类",
    ingredients: [
      { name: "量子牛肉片", amount: "300g", cyber: "纹理优化，口感极佳" },
      { name: "赛博梨汁", amount: "100ml", cyber: "天然嫩肉剂，营养丰富" },
      { name: "纳米蒜蓉", amount: "30g", cyber: "香味浓缩，不辣口" },
      { name: "智能生抽", amount: "50ml", cyber: "咸度自动调节" },
      { name: "等离子芝麻油", amount: "20ml", cyber: "香味持久不散" }
    ],
    steps: [
      { step: 1, action: "切菜", instruction: "牛肉切薄片，蒜蓉切碎", targetValue: 65, tolerance: 10 },
      { step: 2, action: "调味", instruction: "调制腌料，腌制牛肉片", targetValue: 75, tolerance: 12 },
      { step: 3, action: "火候", instruction: "等离子烤制，控制火候", targetValue: 85, tolerance: 8 },
      { step: 4, action: "装盘", instruction: "配生菜包肉，韩式摆盘", targetValue: 80, tolerance: 15 }
    ],
    rewards: { credits: 320, exp: 45, reputation: 0.3 },
    unlockLevel: 5,
    tags: ["韩式", "烤肉", "下饭", "香辣"],
    rarity: "稀有"
  },

  // 传说级菜谱
  {
    id: "legendary_cyber_feast",
    name: "传说赛博盛宴",
    originalName: "满汉全席",
    difficulty: "传说",
    cookingTime: "120分钟",
    servings: 12,
    cyberpunkTwist: "融合全球料理精华，使用最先进的分子料理技术",
    category: "融合料理",
    subcategory: "传说级",
    ingredients: [
      { name: "传说级食材包", amount: "1套", cyber: "包含12种顶级赛博食材" },
      { name: "量子调料大全", amount: "1套", cyber: "全球香料的分子重组版本" },
      { name: "纳米厨具套装", amount: "1套", cyber: "精确控制每一个制作细节" },
      { name: "全息投影系统", amount: "1套", cyber: "实时展示制作过程" }
    ],
    steps: [
      { step: 1, action: "切菜", instruction: "精确处理12种不同食材", targetValue: 95, tolerance: 5 },
      { step: 2, action: "调味", instruction: "调配12种不同风味的调料", targetValue: 90, tolerance: 8 },
      { step: 3, action: "火候", instruction: "同时控制多种烹饪方式", targetValue: 95, tolerance: 5 },
      { step: 4, action: "装盘", instruction: "艺术级摆盘，视觉盛宴", targetValue: 98, tolerance: 3 }
    ],
    rewards: { credits: 2000, exp: 200, reputation: 1.0 },
    unlockLevel: 20,
    tags: ["传说", "盛宴", "艺术", "终极"],
    rarity: "传说",
    specialEffects: ["全属性提升", "声望大增", "解锁特殊称号"]
  }
];

// 菜谱分类
export const RECIPE_CATEGORIES = {
  "中华菜系": {
    name: "中华菜系",
    icon: "🥢",
    color: "#DC2626",
    subcategories: ["川菜", "粤菜", "湘菜", "鲁菜", "苏菜"]
  },
  "日本料理": {
    name: "日本料理",
    icon: "🍣",
    color: "#EF4444",
    subcategories: ["寿司类", "拉面类", "天妇罗", "丼饭类"]
  },
  "西餐": {
    name: "西餐",
    icon: "🍽️",
    color: "#7C3AED",
    subcategories: ["意大利菜", "法国菜", "美式料理", "德国菜"]
  },
  "烘焙": {
    name: "烘焙",
    icon: "🧁",
    color: "#F59E0B",
    subcategories: ["甜品类", "面包类", "蛋糕类", "饼干类"]
  },
  "韩国料理": {
    name: "韩国料理",
    icon: "🥘",
    color: "#10B981",
    subcategories: ["烤肉类", "汤类", "泡菜类", "米饭类"]
  },
  "融合料理": {
    name: "融合料理",
    icon: "🌟",
    color: "#8B5CF6",
    subcategories: ["传说级", "创新菜", "分子料理"]
  }
};

// 根据难度获取菜谱
export const getRecipesByDifficulty = (difficulty: string) => {
  return ENHANCED_RECIPES.filter(recipe => recipe.difficulty === difficulty);
};

// 根据分类获取菜谱
export const getRecipesByCategory = (category: string, subcategory?: string) => {
  let filtered = ENHANCED_RECIPES.filter(recipe => recipe.category === category);
  if (subcategory) {
    filtered = filtered.filter(recipe => recipe.subcategory === subcategory);
  }
  return filtered;
};

// 根据稀有度获取菜谱
export const getRecipesByRarity = (rarity: string) => {
  return ENHANCED_RECIPES.filter(recipe => recipe.rarity === rarity);
};

// 搜索菜谱
export const searchRecipes = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return ENHANCED_RECIPES.filter(recipe => 
    recipe.name.toLowerCase().includes(lowerQuery) ||
    recipe.originalName.toLowerCase().includes(lowerQuery) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
    recipe.cyberpunkTwist.toLowerCase().includes(lowerQuery)
  );
};