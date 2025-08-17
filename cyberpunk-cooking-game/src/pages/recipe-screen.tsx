import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, ChefHat, Clock, Star, Filter, ArrowLeft, ArrowRight } from "lucide-react";

// 菜谱类型定义
interface Recipe {
  id: string;
  name: string;
  difficulty: string;
  prepTime: string;
  cookTime: string;
  rating: number;
  ingredients: string[];
  steps: string[];
  image: string;
  cuisine: string;
  tags: string[];
}

// 模拟菜谱数据
const MOCK_RECIPES: Recipe[] = [
  {
    id: "1",
    name: "霓虹拉面",
    difficulty: "中等",
    prepTime: "15分钟",
    cookTime: "25分钟",
    rating: 4.8,
    ingredients: [
      "合成蛋白质 200g",
      "赛博蔬菜 150g",
      "量子调料 5g",
      "纳米面条 300g",
      "生物发光酱汁 50ml"
    ],
    steps: [
      "将纳米面条在等离子炉中煮8分钟至弹性适中",
      "同时，在另一个锅中用中火炒合成蛋白质至金黄色",
      "加入切好的赛博蔬菜翻炒3分钟",
      "加入量子调料和少量水，煮沸后转小火煮5分钟",
      "将煮好的面条沥干，放入碗中",
      "将炒好的配料浇在面条上",
      "最后淋上生物发光酱汁，即可食用"
    ],
    image: "/placeholder.svg?height=300&width=400",
    cuisine: "赛博日式",
    tags: ["热门", "主食", "发光食品"]
  },
  {
    id: "2",
    name: "量子寿司",
    difficulty: "高级",
    prepTime: "30分钟",
    cookTime: "15分钟",
    rating: 4.9,
    ingredients: [
      "纳米米饭 300g",
      "合成鱼片 200g",
      "量子海苔 5片",
      "分子酱油 30ml",
      "生物芥末 15g"
    ],
    steps: [
      "将纳米米饭煮熟，加入少量分子醋调味",
      "将合成鱼片切成薄片",
      "在量子海苔上铺一层米饭",
      "放上合成鱼片和少量生物芥末",
      "卷起海苔，用锋利的纳米刀切成小段",
      "蘸取分子酱油食用"
    ],
    image: "/placeholder.svg?height=300&width=400",
    cuisine: "赛博日式",
    tags: ["高级", "冷食", "蛋白质"]
  },
  {
    id: "3",
    name: "合成汉堡",
    difficulty: "简单",
    prepTime: "10分钟",
    cookTime: "15分钟",
    rating: 4.5,
    ingredients: [
      "培养肉饼 150g",
      "纳米面包 2片",
      "合成奶酪 30g",
      "生物生菜 20g",
      "分子番茄酱 15ml",
      "量子洋葱 30g"
    ],
    steps: [
      "将培养肉饼在等离子炉上煎至两面金黄",
      "在肉饼上放一片合成奶酪，让其融化",
      "将纳米面包在烤箱中加热1分钟",
      "在底部面包上依次放上生物生菜、肉饼和量子洋葱",
      "淋上分子番茄酱",
      "盖上顶部面包，即可食用"
    ],
    image: "/placeholder.svg?height=300&width=400",
    cuisine: "赛博西式",
    tags: ["快餐", "主食", "热门"]
  },
  {
    id: "4",
    name: "全息投影蛋糕",
    difficulty: "高级",
    prepTime: "45分钟",
    cookTime: "30分钟",
    rating: 5.0,
    ingredients: [
      "纳米面粉 250g",
      "合成鸡蛋 3个",
      "量子糖 100g",
      "生物黄油 120g",
      "全息果冻 200g",
      "发光奶油 150g"
    ],
    steps: [
      "将生物黄油和量子糖混合至蓬松",
      "加入合成鸡蛋，继续搅拌",
      "慢慢加入纳米面粉，搅拌均匀",
      "将面糊倒入模具中，放入等离子烤箱中烤30分钟",
      "蛋糕冷却后，涂上发光奶油",
      "最后装饰上全息果冻，使用特殊投影器激活全息效果"
    ],
    image: "/placeholder.svg?height=300&width=400",
    cuisine: "赛博甜点",
    tags: ["甜点", "高级", "发光食品"]
  }
];

// 菜谱筛选器组件
const RecipeFilters = () => {
  return (
    <div className="bg-gray-900 p-4 rounded-lg mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">筛选条件</h3>
        <Button variant="ghost" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          重置
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-sm text-gray-400 block mb-1">难度</label>
          <select className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-white">
            <option value="">全部难度</option>
            <option value="简单">简单</option>
            <option value="中等">中等</option>
            <option value="高级">高级</option>
          </select>
        </div>
        
        <div>
          <label className="text-sm text-gray-400 block mb-1">菜系</label>
          <select className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-white">
            <option value="">全部菜系</option>
            <option value="赛博日式">赛博日式</option>
            <option value="赛博西式">赛博西式</option>
            <option value="赛博中式">赛博中式</option>
            <option value="赛博甜点">赛博甜点</option>
          </select>
        </div>
        
        <div>
          <label className="text-sm text-gray-400 block mb-1">标签</label>
          <select className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-white">
            <option value="">全部标签</option>
            <option value="热门">热门</option>
            <option value="主食">主食</option>
            <option value="发光食品">发光食品</option>
            <option value="蛋白质">蛋白质</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// 菜谱卡片组件
const RecipeCard = ({ recipe }: { recipe: Recipe }) => {
  return (
    <Card className="overflow-hidden bg-gray-900 border-gray-800 hover:border-cyan-500 transition-all">
      <div className="aspect-video w-full overflow-hidden bg-gray-800">
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold text-white">{recipe.name}</CardTitle>
          <Badge variant={
            recipe.difficulty === "简单" ? "success" : 
            recipe.difficulty === "中等" ? "warning" : "destructive"
          }>
            {recipe.difficulty}
          </Badge>
        </div>
        <CardDescription className="text-gray-400">
          {recipe.cuisine}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 pb-2">
        <div className="flex items-center text-sm text-gray-400 mb-2">
          <Clock className="h-4 w-4 mr-1" />
          <span>{recipe.prepTime} + {recipe.cookTime}</span>
          <div className="ml-auto flex items-center">
            <Star className="h-4 w-4 text-yellow-500 mr-1" />
            <span>{recipe.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {recipe.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="bg-gray-800 text-gray-300">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-2">
        <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
          <ChefHat className="h-4 w-4 mr-2" />
          查看详情
        </Button>
      </CardFooter>
    </Card>
  );
};

// 菜谱详情组件
const RecipeDetail = ({ recipe }: { recipe: Recipe }) => {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="aspect-video w-full overflow-hidden bg-gray-800">
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">{recipe.name}</h2>
          <Badge variant={
            recipe.difficulty === "简单" ? "success" : 
            recipe.difficulty === "中等" ? "warning" : "destructive"
          } className="text-sm">
            {recipe.difficulty}
          </Badge>
        </div>
        
        <div className="flex items-center text-gray-400 mb-6">
          <div className="flex items-center mr-4">
            <Clock className="h-4 w-4 mr-1" />
            <span>准备: {recipe.prepTime}</span>
          </div>
          <div className="flex items-center mr-4">
            <Clock className="h-4 w-4 mr-1" />
            <span>烹饪: {recipe.cookTime}</span>
          </div>
          <div className="flex items-center ml-auto">
            <Star className="h-4 w-4 text-yellow-500 mr-1" />
            <span>{recipe.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">食材</h3>
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-center text-gray-300">
                <span className="h-2 w-2 rounded-full bg-cyan-500 mr-2"></span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">烹饪步骤</h3>
          <ol className="space-y-4">
            {recipe.steps.map((step, index) => (
              <li key={index} className="flex text-gray-300">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-cyan-900 text-cyan-300 flex items-center justify-center mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        
        <div className="mt-8 flex justify-between">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            上一个
          </Button>
          <Button variant="outline">
            下一个
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

// 主菜谱界面组件
export function RecipeScreen({ onNavigate }: { onNavigate: (screen: 'game' | 'cooking' | 'recipe' | 'advanced' | 'delivery') => void }) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("搜索:", searchQuery);
    // 实际应用中这里会过滤菜谱
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-cyan-400">赛博食谱大全</h1>
          
          <form onSubmit={handleSearch} className="relative w-1/3">
            <Input
              type="text"
              placeholder="搜索菜谱..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-800 border-gray-700 pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </form>
        </div>
        
        <Tabs defaultValue="browse" className="mb-8">
          <TabsList className="bg-gray-800">
            <TabsTrigger value="browse" className="data-[state=active]:bg-cyan-900">浏览菜谱</TabsTrigger>
            <TabsTrigger value="favorites" className="data-[state=active]:bg-cyan-900">我的收藏</TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-cyan-900">烹饪历史</TabsTrigger>
          </TabsList>
          
          <TabsContent value="browse">
            {selectedRecipe ? (
              <div>
                <Button 
                  variant="ghost" 
                  onClick={() => setSelectedRecipe(null)}
                  className="mb-4"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  返回菜谱列表
                </Button>
                <RecipeDetail recipe={selectedRecipe} />
              </div>
            ) : (
              <>
                <RecipeFilters />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_RECIPES.map((recipe) => (
                    <div key={recipe.id} onClick={() => setSelectedRecipe(recipe)} className="cursor-pointer">
                      <RecipeCard recipe={recipe} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </TabsContent>
          
          <TabsContent value="favorites">
            <div className="bg-gray-900 p-8 rounded-lg text-center">
              <ChefHat className="h-16 w-16 mx-auto text-gray-700 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">还没有收藏菜谱</h3>
              <p className="text-gray-400 mb-4">浏览菜谱并点击收藏按钮来保存您喜欢的菜谱</p>
              <Button onClick={() => {}} className="bg-cyan-600 hover:bg-cyan-700">
                浏览菜谱
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="history">
            <div className="bg-gray-900 p-8 rounded-lg text-center">
              <Clock className="h-16 w-16 mx-auto text-gray-700 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">还没有烹饪历史</h3>
              <p className="text-gray-400 mb-4">开始烹饪后，您的历史记录将显示在这里</p>
              <Button onClick={() => onNavigate('cooking')} className="bg-cyan-600 hover:bg-cyan-700">
                开始烹饪
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}