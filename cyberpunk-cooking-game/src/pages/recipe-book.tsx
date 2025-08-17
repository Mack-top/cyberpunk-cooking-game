import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Lock, 
  Clock,
  Users,
  Coins,
  ChefHat,
  Globe,
  Utensils,
  Target,
  Sparkles,
  Zap,
  Heart
} from "lucide-react";

interface Recipe {
  id: string;
  name: string;
  originalName: string;
  description: string;
  backstory: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  cookTime: number;
  servings: number;
  price: number;
  unlocked: boolean;
  requiredLevel: number;
  requiredReputation: number;
  ingredients: Ingredient[];
  steps: string[];
  effects?: Effect[];
  rarity: "普通" | "稀有" | "史诗" | "传说" | "神话";
  tags: string[];
  region: string;
  era: string;
}

interface Ingredient {
  name: string;
  amount: string;
  cyberName: string;
  description: string;
}

interface Effect {
  name: string;
  description: string;
}

interface CuisineCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  recipes: Recipe[];
  unlocked: boolean;
  requiredLevel: number;
}

const cuisineCategories: CuisineCategory[] = [
  {
    id: "guangdong",
    name: "量子粤菜",
    description: "传统粤菜与未来科技的完美融合",
    icon: "🦐",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-600/20",
    borderColor: "border-red-500/50",
    unlocked: true,
    requiredLevel: 1,
    recipes: [
      {
        id: "cyber-dimsum",
        name: "数据流点心",
        originalName: "广式点心",
        description: "用量子蒸汽制作的精致点心，每一口都蕴含着数据的甘甜",
        backstory: "在2087年的新广州，传统茶楼已经进化为数据茶馆。这道点心使用纳米级面粉和量子蒸汽技术，保持了传统粤式点心的精髓，同时融入了现代科技的便利。每个点心都内置微型芯片，能够根据食用者的生理数据调整口味。",
        difficulty: 2,
        cookTime: 45,
        servings: 4,
        price: 280,
        unlocked: true,
        requiredLevel: 1,
        requiredReputation: 0,
        rarity: "稀有",
        tags: ["传统", "精致", "科技"],
        region: "新广州",
        era: "2087年",
        ingredients: [
          { name: "纳米面粉", amount: "200g", cyberName: "Nano-Flour X1", description: "经过分子重组的超细面粉" },
          { name: "量子虾仁", amount: "150g", cyberName: "Quantum Shrimp", description: "在量子场中培养的新鲜虾仁" },
          { name: "数据糖浆", amount: "50ml", cyberName: "Data Syrup", description: "从信息流中提取的甜味剂" }
        ],
        steps: [
          "将纳米面粉与量子水混合，形成完美的分子结构",
          "用数据处理器将虾仁打成泥状，保持量子特性",
          "在恒温培养皿中发酵30分钟",
          "使用量子蒸汽技术蒸制15分钟"
        ],
        effects: [
          { name: "数据处理增强", description: "提升数据处理能力15分钟" },
          { name: "味觉敏感", description: "增强味觉敏感度" }
        ]
      },
      {
        id: "holo-roast-duck",
        name: "全息烤鸭",
        originalName: "广式烤鸭",
        description: "使用全息投影技术烤制的鸭子，外酥内嫩，带有光影效果",
        backstory: "这道菜起源于2085年的一次意外实验。一位赛博厨师在使用全息投影设备时，意外发现光波能够完美烤制鸭肉，不仅保持了传统烤鸭的风味，还赋予了食物独特的光影特效。现在这道菜已成为高端餐厅的招牌。",
        difficulty: 4,
        cookTime: 120,
        servings: 6,
        price: 680,
        unlocked: false,
        requiredLevel: 8,
        requiredReputation: 500,
        rarity: "史诗",
        tags: ["传统", "高端", "视觉效果"],
        region: "新广州",
        era: "2085年",
        ingredients: [
          { name: "基因改良鸭", amount: "1只", cyberName: "Gene-Enhanced Duck", description: "经过基因优化的完美鸭子" },
          { name: "全息调料", amount: "100g", cyberName: "Holo-Spice Mix", description: "能产生光影效果的特殊调料" },
          { name: "光波蜂蜜", amount: "80ml", cyberName: "Photon Honey", description: "在光波中酿制的特殊蜂蜜" }
        ],
        steps: [
          "用基因扫描仪检测鸭子的完美烤制点",
          "涂抹全息调料，激活光影特效",
          "在全息烤炉中以光波烤制90分钟",
          "最后用光波蜂蜜上色，形成完美光泽"
        ],
        effects: [
          { name: "声望大师", description: "大幅提升声望获得" },
          { name: "光影大师", description: "获得特殊称号" }
        ]
      }
    ]
  },
  {
    id: "sichuan",
    name: "赛博川菜",
    description: "麻辣与电流的激情碰撞",
    icon: "🌶️",
    color: "from-red-600 to-red-800",
    bgColor: "bg-red-700/20",
    borderColor: "border-red-600/50",
    unlocked: true,
    requiredLevel: 3,
    recipes: [
      {
        id: "electric-mapo-tofu",
        name: "电流麻婆豆腐",
        originalName: "麻婆豆腐",
        description: "每一口都带有轻微电流刺激的麻婆豆腐，麻辣升级",
        backstory: "2086年，一位川菜大师在实验室意外将电流导入传统麻婆豆腐中。令人惊讶的是，微弱的电流不仅没有破坏菜品，反而增强了麻辣的感觉，创造出前所未有的味觉体验。这道菜现在是赛博川菜馆的镇店之宝。",
        difficulty: 3,
        cookTime: 35,
        servings: 3,
        price: 320,
        unlocked: true,
        requiredLevel: 3,
        requiredReputation: 100,
        rarity: "稀有",
        tags: ["麻辣", "刺激", "经典"],
        region: "新成都",
        era: "2086年",
        ingredients: [
          { name: "量子豆腐", amount: "400g", cyberName: "Quantum Tofu", description: "分子结构完美的豆腐块" },
          { name: "电流花椒", amount: "20g", cyberName: "Electric Peppercorn", description: "能产生微电流的特殊花椒" },
          { name: "纳米牛肉末", amount: "150g", cyberName: "Nano Beef Mince", description: "经过纳米处理的牛肉末" }
        ],
        steps: [
          "将量子豆腐切成标准立方体",
          "用电流花椒爆炒纳米牛肉末",
          "加入特制豆瓣酱，调节电流强度",
          "最后撒上电流花椒粉，激活味觉神经"
        ],
        effects: [
          { name: "反应增强", description: "提升反应速度20%" },
          { name: "痛觉抗性", description: "增强痛觉抗性" }
        ]
      }
    ]
  },
  {
    id: "western",
    name: "赛博西餐",
    description: "传统西餐与未来科技的优雅结合",
    icon: "🥩",
    color: "from-purple-500 to-indigo-500",
    bgColor: "bg-purple-600/20",
    borderColor: "border-purple-500/50",
    unlocked: false,
    requiredLevel: 8,
    recipes: []
  },
  {
    id: "japanese",
    name: "数字和食",
    description: "日本料理与数字技术的禅意融合",
    icon: "🍣",
    color: "from-green-400 to-teal-500",
    bgColor: "bg-green-600/20",
    borderColor: "border-green-500/50",
    unlocked: false,
    requiredLevel: 7,
    recipes: []
  }
];

interface RecipeBookProps {
  onNavigate: (screen: string, data?: any) => void;
  playerLevel?: number;
  playerReputation?: number;
}

export function RecipeBook({ onNavigate, playerLevel = 1, playerReputation = 0 }: RecipeBookProps) {
  const [selectedCategory, setSelectedCategory] = useState<CuisineCategory>(cuisineCategories[0]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [bookOpen, setBookOpen] = useState(false);

  const unlockedCategories = cuisineCategories.filter(cat => 
    cat.unlocked || playerLevel >= cat.requiredLevel
  );

  const totalRecipes = cuisineCategories.reduce((total, cat) => total + cat.recipes.length, 0);
  const unlockedRecipes = cuisineCategories.reduce((total, cat) => 
    total + cat.recipes.filter(recipe => recipe.unlocked || 
      (playerLevel >= recipe.requiredLevel && playerReputation >= recipe.requiredReputation)
    ).length, 0
  );

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "普通": return "text-gray-400";
      case "稀有": return "text-blue-400";
      case "史诗": return "text-purple-400";
      case "传说": return "text-orange-400";
      case "神话": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case "普通": return "bg-gray-600/20";
      case "稀有": return "bg-blue-600/20";
      case "史诗": return "bg-purple-600/20";
      case "传说": return "bg-orange-600/20";
      case "神话": return "bg-red-600/20";
      default: return "bg-gray-600/20";
    }
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-3 h-3 ${i < difficulty ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  if (!bookOpen) {
    return (
      <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-orange-500/5 to-red-500/5"></div>
        
        <Card className="w-[500px] h-[750px] bg-gradient-to-br from-amber-900/80 to-orange-900/80 backdrop-blur-md border-amber-500/50 relative overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-500 shadow-[0_0_50px_rgba(245,158,11,0.3)]"
              onClick={() => setBookOpen(true)}>
          
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10"></div>
          <div className="absolute top-4 left-4 right-4 bottom-4 border-2 border-amber-400/30 rounded-lg"></div>
          
          <CardContent className="h-full flex flex-col items-center justify-center p-8 relative">
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <BookOpen className="w-16 h-16 text-amber-400 mx-auto animate-pulse" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                  量子菜谱大全
                </h1>
                <p className="text-amber-300 text-lg">Quantum Recipe Codex</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-amber-200 text-sm">收录全宇宙最珍贵的料理秘籍</p>
                <p className="text-amber-300 text-xs">2087年 量子美食学院 权威出版</p>
              </div>
              
              <div className="bg-black/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-amber-300">已解锁菜谱</span>
                  <span className="text-amber-400 font-bold">{unlockedRecipes}/{totalRecipes}</span>
                </div>
                <Progress value={(unlockedRecipes / totalRecipes) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-amber-200">
                  <span>完成度</span>
                  <span>{Math.round((unlockedRecipes / totalRecipes) * 100)}%</span>
                </div>
              </div>
              
              <div className="animate-bounce">
                <p className="text-amber-300 text-sm">点击打开菜谱</p>
                <Sparkles className="w-6 h-6 text-amber-400 mx-auto mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-orange-500/5 to-red-500/5"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="flex items-center justify-between mb-6">
          <Button 
            onClick={() => setBookOpen(false)}
            className="bg-amber-600 hover:bg-amber-700"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            关闭菜谱
          </Button>
          
          <div className="flex items-center gap-4">
            <Badge className="bg-amber-600/30 text-amber-300">
              <Globe className="w-3 h-3 mr-1" />
              {unlockedCategories.length}/{cuisineCategories.length} 菜系
            </Badge>
            <Badge className="bg-green-600/30 text-green-300">
              <ChefHat className="w-3 h-3 mr-1" />
              {unlockedRecipes}/{totalRecipes} 菜谱
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-amber-400 mb-4">菜系目录</h2>
            
            <div className="space-y-2">
              {cuisineCategories.map((category) => {
                const isUnlocked = category.unlocked || playerLevel >= category.requiredLevel;
                const isSelected = selectedCategory.id === category.id;
                
                return (
                  <Card 
                    key={category.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      isUnlocked ? 'hover:scale-105' : 'opacity-50'
                    } ${isSelected ? 'ring-2 ring-amber-400' : ''} bg-black/40 backdrop-blur-md ${category.borderColor}`}
                    onClick={() => isUnlocked && setSelectedCategory(category)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{category.icon}</div>
                        <div className="flex-1">
                          <h3 className={`font-bold ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                            {category.name}
                          </h3>
                          <p className="text-xs text-gray-400">{category.description}</p>
                          {!isUnlocked && (
                            <div className="flex items-center gap-1 mt-1">
                              <Lock className="w-3 h-3 text-gray-500" />
                              <span className="text-xs text-gray-500">需要等级 {category.requiredLevel}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-amber-400">{selectedCategory.name}</h2>
            </div>

            <div className="space-y-4">
              {selectedCategory.recipes.map((recipe) => {
                const isUnlocked = recipe.unlocked || 
                  (playerLevel >= recipe.requiredLevel && playerReputation >= recipe.requiredReputation);
                const isSelected = selectedRecipe?.id === recipe.id;
                
                return (
                  <Card 
                    key={recipe.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      isUnlocked ? 'hover:scale-102' : 'opacity-60'
                    } ${isSelected ? 'ring-2 ring-amber-400' : ''} bg-black/40 backdrop-blur-md border-gray-600/50 relative overflow-hidden`}
                    onClick={() => isUnlocked && setSelectedRecipe(recipe)}
                  >
                    <div className={`absolute inset-0 ${getRarityBg(recipe.rarity)} opacity-20`}></div>
                    
                    <CardContent className="p-4 relative">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
                          🍽️
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className={`font-bold ${getRarityColor(recipe.rarity)}`}>
                              {recipe.name}
                            </h3>
                            <Badge className={`${getRarityBg(recipe.rarity)} ${getRarityColor(recipe.rarity)} border-0 text-xs`}>
                              {recipe.rarity}
                            </Badge>
                            {!isUnlocked && <Lock className="w-4 h-4 text-gray-500" />}
                          </div>
                          
                          <p className="text-sm text-gray-400 mb-2">{recipe.originalName}</p>
                          <p className="text-sm text-gray-300 mb-3">{recipe.description}</p>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{recipe.cookTime}分钟</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{recipe.servings}人份</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Coins className="w-3 h-3 text-yellow-400" />
                              <span>{recipe.price}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {getDifficultyStars(recipe.difficulty)}
                            </div>
                          </div>
                          
                          {!isUnlocked && (
                            <div className="mt-2 text-xs text-red-400">
                              需要等级 {recipe.requiredLevel} | 声望 {recipe.requiredReputation}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {selectedRecipe ? (
              <>
                <Card className="bg-black/40 backdrop-blur-md border-amber-500/30">
                  <CardHeader>
                    <CardTitle className={`${getRarityColor(selectedRecipe.rarity)} flex items-center gap-2`}>
                      <Utensils className="w-5 h-5" />
                      {selectedRecipe.name}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Badge className={`${getRarityBg(selectedRecipe.rarity)} ${getRarityColor(selectedRecipe.rarity)} border-0`}>
                        {selectedRecipe.rarity}
                      </Badge>
                      <p className="text-sm text-gray-400">{selectedRecipe.region} · {selectedRecipe.era}</p>
                    </div>
                    
                    <div className="bg-gray-800/30 rounded-lg p-3">
                      <h4 className="text-sm font-bold text-amber-400 mb-2">背景故事</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{selectedRecipe.backstory}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span>{selectedRecipe.cookTime} 分钟</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-green-400" />
                        <span>{selectedRecipe.servings} 人份</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Coins className="w-4 h-4 text-yellow-400" />
                        <span>{selectedRecipe.price} 信用点</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {getDifficultyStars(selectedRecipe.difficulty)}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black/40 backdrop-blur-md border-green-500/30">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      量子食材
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <div key={index} className="bg-gray-800/30 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-bold text-cyan-400">{ingredient.cyberName}</span>
                          <span className="text-sm text-gray-400">{ingredient.amount}</span>
                        </div>
                        <div className="text-xs text-gray-400 mb-1">{ingredient.name}</div>
                        <div className="text-xs text-gray-300">{ingredient.description}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-black/40 backdrop-blur-md border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="text-purple-400 flex items-center gap-2">
                      <Utensils className="w-5 h-5" />
                      制作工艺
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {selectedRecipe.steps.map((step, index) => (
                      <div key={index} className="bg-gray-800/30 rounded-lg p-3">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1 text-sm text-gray-300">{step}</div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {selectedRecipe.effects && selectedRecipe.effects.length > 0 && (
                  <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30">
                    <CardHeader>
                      <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        量子效果
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="space-y-2">
                      {selectedRecipe.effects.map((effect, index) => (
                        <div key={index} className="bg-cyan-900/20 rounded-lg p-2 border border-cyan-500/30">
                          <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-3 h-3 text-cyan-400" />
                            <span className="text-sm font-bold text-cyan-300">{effect.name}</span>
                          </div>
                          <p className="text-xs text-gray-300">{effect.description}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-2">
                  <Button 
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                    onClick={() => onNavigate('cooking', selectedRecipe)}
                  >
                    <ChefHat className="w-4 h-4 mr-2" />
                    开始制作
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-800"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    收藏菜谱
                  </Button>
                </div>
              </>
            ) : (
              <Card className="bg-black/40 backdrop-blur-md border-gray-500/30">
                <CardContent className="p-8 text-center">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">选择一个菜谱查看详细信息</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}