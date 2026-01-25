import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Input } from "@/shared/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import {
  ChefHat,
  Search,
  Star,
  Clock,
  Users,
  Sparkles,
  Award,
  Filter,
  ArrowRight,
  Zap
} from "lucide-react";
import { ENHANCED_RECIPES, RECIPE_CATEGORIES, searchRecipes, getRecipesByCategory, getRecipesByRarity } from "@/data/enhanced-recipes";
import type { Recipe } from "@/data/enhanced-recipes";

interface RecipeSelectionProps {
  onSelectRecipe?: (recipe: any) => void;
  onBack?: () => void;
}

export function RecipeSelection({ onSelectRecipe, onBack }: RecipeSelectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>(ENHANCED_RECIPES);
  const [selectedRarity, setSelectedRarity] = useState("全部");
  const [selectedDifficulty, setSelectedDifficulty] = useState("全部");

  // 过滤菜谱
  useEffect(() => {
    let recipes = ENHANCED_RECIPES;

    // 搜索过滤
    if (searchQuery) {
      recipes = searchRecipes(searchQuery);
    }

    // 分类过滤
    if (selectedCategory !== "全部") {
      recipes = recipes.filter(recipe => recipe.category === selectedCategory);
    }

    // 稀有度过滤
    if (selectedRarity !== "全部") {
      recipes = recipes.filter(recipe => recipe.rarity === selectedRarity);
    }

    // 难度过滤
    if (selectedDifficulty !== "全部") {
      recipes = recipes.filter(recipe => recipe.difficulty === selectedDifficulty);
    }

    setFilteredRecipes(recipes);
  }, [searchQuery, selectedCategory, selectedRarity, selectedDifficulty]);

  // 获取稀有度颜色
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "普通": return "text-gray-400 bg-gray-600/30";
      case "稀有": return "text-blue-400 bg-blue-600/30";
      case "史诗": return "text-purple-400 bg-purple-600/30";
      case "传说": return "text-yellow-400 bg-yellow-600/30";
      default: return "text-gray-400 bg-gray-600/30";
    }
  };

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "简单": return "text-green-400 bg-green-600/30";
      case "中等": return "text-yellow-400 bg-yellow-600/30";
      case "困难": return "text-red-400 bg-red-600/30";
      case "传说": return "text-purple-400 bg-purple-600/30";
      default: return "text-gray-400 bg-gray-600/30";
    }
  };

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce opacity-50"></div>
      </div>

      <header className="mb-8 relative flex items-center gap-4">
        {onBack && (
          <Button
            variant="outline"
            onClick={onBack}
            className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 h-14 px-6 flex items-center gap-2 bg-black/40 backdrop-blur-md"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            <span className="font-bold">返回</span>
          </Button>
        )}
        <Card className="flex-1 bg-black/40 backdrop-blur-md border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-2xl">
              <div className="relative">
                <ChefHat className="w-8 h-8 text-cyan-400 animate-pulse" />
                <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
              </div>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                烹饪算法档案库
              </span>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>

      {/* 搜索和过滤栏 */}
      <div className="mb-6 space-y-4">
        {/* 搜索*/}
        <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索菜谱名称、标签或特色..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800/50 border-gray-600/50 text-gray-100 placeholder-gray-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* 过滤*/}
        <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-gray-300 font-medium">筛选条</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 稀有度筛*/}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">稀有度</label>
                <select
                  value={selectedRarity}
                  onChange={(e) => setSelectedRarity(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded px-3 py-2 text-sm text-gray-100"
                >
                  <option value="全部">全部稀有度</option>
                  <option value="普通">普通</option>
                  <option value="稀有">稀有</option>
                  <option value="史诗">史诗</option>
                  <option value="传说">传说</option>
                </select>
              </div>

              {/* 难度筛选*/}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">难度</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-600/50 rounded px-3 py-2 text-sm text-gray-100"
                >
                  <option value="全部">全部难度</option>
                  <option value="简单">简单</option>
                  <option value="普通">普通</option>
                  <option value="困难">困难</option>
                  <option value="传说">传说</option>
                </select>
              </div>

              {/* 结果统计 */}
              <div className="flex items-end">
                <div className="bg-cyan-600/20 rounded px-3 py-2 border border-cyan-500/30">
                  <div className="text-xs text-gray-400">找到菜谱</div>
                  <div className="text-lg font-bold text-cyan-400">{filteredRecipes.length}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 分类标签 */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
        <TabsList className="bg-black/30 border border-gray-700/50 p-1">
          <TabsTrigger value="全部" className="data-[state=active]:bg-cyan-600/50 data-[state=active]:text-cyan-100">
            全部
          </TabsTrigger>
          {Object.entries(RECIPE_CATEGORIES).map(([key, category]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="data-[state=active]:bg-cyan-600/50 data-[state=active]:text-cyan-100"
            >
              <span className="mr-1">{category.icon}</span>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* 菜谱网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card
            key={recipe.id}
            className="bg-black/40 backdrop-blur-md border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] group cursor-pointer relative overflow-hidden"
          >
            {/* 稀有度光环 */}
            <div className={`absolute inset-0 opacity-10 ${recipe.rarity === "传说" ? "bg-gradient-to-br from-yellow-400 to-orange-400" :
              recipe.rarity === "史诗" ? "bg-gradient-to-br from-purple-400 to-pink-400" :
                recipe.rarity === "稀有" ? "bg-gradient-to-br from-blue-400 to-cyan-400" :
                  "bg-gradient-to-br from-gray-400 to-gray-500"
              }`}></div>

            <CardHeader className="relative">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <CardTitle className="text-lg font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {recipe.name}
                  </CardTitle>
                  <div className="text-sm text-gray-400 mt-1">{recipe.originalName}</div>
                </div>

                {/* 稀有度徽章 */}
                <Badge className={`${getRarityColor(recipe.rarity)} border-0 font-bold`}>
                  {recipe.rarity === "传说" && <Sparkles className="w-3 h-3 mr-1" />}
                  {recipe.rarity === "史诗" && <Award className="w-3 h-3 mr-1" />}
                  {recipe.rarity === "稀有" && <Star className="w-3 h-3 mr-1" />}
                  {recipe.rarity}
                </Badge>
              </div>

              {/* 基本信息 */}
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {recipe.cookingTime}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {recipe.servings}人份
                </div>
              </div>
            </CardHeader>

            <CardContent className="relative">
              {/* 赛博朋克特色 */}
              <div className="bg-gray-800/40 rounded-lg p-3 mb-4 border border-gray-700/50">
                <div className="text-xs text-cyan-400 mb-1 flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  赛博特色
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{recipe.cyberpunkTwist}</p>
              </div>

              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-4">
                {recipe.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} className="bg-purple-600/30 text-purple-300 text-xs border-0">
                    {tag}
                  </Badge>
                ))}
                {recipe.tags.length > 3 && (
                  <Badge className="bg-gray-600/30 text-gray-400 text-xs border-0">
                    +{recipe.tags.length - 3}
                  </Badge>
                )}
              </div>

              {/* 底部信息 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge className={`${getDifficultyColor(recipe.difficulty)} border-0 text-xs`}>
                    难度: {recipe.difficulty}
                  </Badge>
                  <Badge className="bg-green-600/30 text-green-300 border-0 text-xs">
                    +{recipe.rewards.credits} 信用
                  </Badge>
                </div>

                <Button
                  size="sm"
                  className="bg-cyan-600/80 hover:bg-cyan-600 text-cyan-100 border border-cyan-400/30 transition-all duration-300 group-hover:scale-105"
                  onClick={() => onSelectRecipe && onSelectRecipe(recipe)}
                >
                  开始制作
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              {/* 特殊效果提示 */}
              {recipe.specialEffects && recipe.specialEffects.length > 0 && (
                <div className="mt-3 bg-yellow-600/20 rounded-lg p-2 border border-yellow-500/30">
                  <div className="text-xs text-yellow-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    特殊效果: {recipe.specialEffects.join(", ")}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 无结果提示 */}
      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-400 mb-2">未找到匹配的菜谱</h3>
          <p className="text-gray-500">尝试调整搜索条件或筛选器</p>
        </div>
      )}
    </div>
  );
}
