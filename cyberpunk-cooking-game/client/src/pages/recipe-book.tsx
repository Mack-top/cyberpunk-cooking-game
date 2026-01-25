import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import {
  BookOpen,
  ChevronLeft,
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

import recipesData from '../data/db/recipes.json';

interface Recipe {
  id: string;
  name: string;
  originalName: string;
  description: string;
  backstory: string;
  difficulty: number;
  cookTime: number;
  servings: number;
  price: number;
  unlocked: boolean;
  requiredLevel: number;
  requiredReputation: number;
  ingredients: any[];
  steps: string[];
  effects?: any[];
  rarity: string;
  tags: string[];
  region: string;
  era: string;
  categoryId: string;
}

interface CuisineCategory {
  id: string;
  name: string;
  description: string;
  unlocked?: boolean;
  requiredLevel?: number;
  icon?: string;
  color?: string;
  bgColor?: string;
  borderColor?: string;
  recipes: Recipe[]; // Add recipes array to category
}

const cuisineCategories: CuisineCategory[] = recipesData.categories.map((cat: any) => ({
  ...cat,
  unlocked: cat.unlocked !== undefined ? cat.unlocked : true, // Default to true if not specified
  requiredLevel: cat.requiredLevel !== undefined ? cat.requiredLevel : 1, // Default to 1 if not specified
  icon: cat.icon || "🍲",
  color: cat.color || "from-amber-500 to-orange-500",
  bgColor: cat.bgColor || "bg-amber-700/20",
  borderColor: cat.borderColor || "border-amber-500/50",
  recipes: [] // Initialize empty, will be populated below
}));

// Pre-process recipes and assign them to categories
const allRecipes: Recipe[] = recipesData.recipes.map((r: any) => ({
  ...r,
  categoryId: r.categoryId || recipesData.categories[0].id // Default to first category if not specified
}));

// Populate recipes into their respective categories
cuisineCategories.forEach(category => {
  category.recipes = allRecipes.filter(recipe => recipe.categoryId === category.id);
});


import { useUser } from '../contexts/UserContext';

interface RecipeBookProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function RecipeBook({ onNavigate }: RecipeBookProps) {
  const { gameStats } = useUser();
  const playerLevel = gameStats.level;
  const playerReputation = gameStats.reputation?.quantum_chefs || 0;
  const unlockedRecipeIds = gameStats.unlockedRecipes || [];

  const [selectedCategory, setSelectedCategory] = useState<CuisineCategory>(cuisineCategories[0]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [bookOpen, setBookOpen] = useState(false);

  const unlockedCategories = cuisineCategories.filter(cat =>
    cat.unlocked || playerLevel >= (cat.requiredLevel || 1)
  );

  const totalRecipes = cuisineCategories.reduce((total, cat) => total + cat.recipes.length, 0);
  const unlockedRecipes = cuisineCategories.reduce((total, cat) =>
    total + cat.recipes.filter(recipe => recipe.unlocked ||
      unlockedRecipeIds.includes(recipe.id) ||
      (playerLevel >= (recipe.requiredLevel || 1) && playerReputation >= (recipe.requiredReputation || 0))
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

        <Card className="w-full max-w-[500px] h-[80vh] max-h-[750px] bg-gradient-to-br from-amber-900/80 to-orange-900/80 backdrop-blur-md border-amber-500/50 relative overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-500 shadow-[0_0_50px_rgba(245,158,11,0.3)] mx-4"
          onClick={() => setBookOpen(true)}>

          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10"></div>
          <div className="absolute top-4 left-4 right-4 bottom-4 border-2 border-amber-400/30 rounded-lg"></div>

          <CardContent className="h-full flex flex-col items-center justify-center p-8 relative">
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <BookOpen className="w-16 h-16 text-amber-400 mx-auto animate-pulse" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                  烹饪算法档案库
                </h1>
                <p className="text-amber-300 text-lg">Cooking Algorithm Archive</p>
              </div>

              <div className="space-y-2">
                <p className="text-amber-200 text-sm">解密并存储跨维度的合成能量料理配方</p>
                <p className="text-amber-300 text-xs">2087量子美食学院 权威出版</p>
              </div>

              <div className="bg-black/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-amber-300">已解锁菜</span>
                  <span className="text-amber-400 font-bold">{unlockedRecipes}/{totalRecipes}</span>
                </div>
                <Progress value={(unlockedRecipes / totalRecipes) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-amber-200">
                  <span>完成</span>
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

      <div className="max-w-7xl mx-auto relative pt-16 px-4">
        {/* 返回按钮 - 绝对定位在左上角 */}
        <div className="absolute top-2 left-4 z-10 block">
          <Button
            onClick={() => onNavigate('main-menu')}
            variant="outline"
            className="bg-black/50 border-amber-500/50 text-amber-400 hover:bg-amber-900/50"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            返回菜单
          </Button>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4 ml-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-amber-400 mb-4">菜系目录</h2>

            <div className="space-y-2">
              {cuisineCategories.map((category) => {
                const isUnlocked = category.unlocked || playerLevel >= category.requiredLevel;
                const isSelected = selectedCategory.id === category.id;

                return (
                  <Card
                    key={category.id}
                    className={`cursor-pointer transition-all duration-300 ${isUnlocked ? 'hover:scale-105' : 'opacity-50'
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
                              <span className="text-xs text-gray-500">需要等{category.requiredLevel}</span>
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
                    className={`cursor-pointer transition-all duration-300 ${isUnlocked ? 'hover:scale-102' : 'opacity-60'
                      } ${isSelected ? 'ring-2 ring-amber-400' : ''} bg-black/40 backdrop-blur-md border-gray-600/50 relative overflow-hidden`}
                    onClick={() => isUnlocked && setSelectedRecipe(recipe)}
                  >
                    <div className={`absolute inset-0 ${getRarityBg(recipe.rarity)} opacity-20`}></div>

                    <CardContent className="p-4 relative">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
                          🍽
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
                              需要等{recipe.requiredLevel} | 声望 {recipe.requiredReputation}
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
                        <span>{selectedRecipe.price} 信用</span>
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
                    开始制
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
                  <p className="text-gray-400">选择一个菜谱查看详细信</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
