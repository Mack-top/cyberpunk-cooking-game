import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  Beaker, 
  Zap, 
  Star, 
  Plus, 
  Minus, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Lightbulb
} from "lucide-react";
import { INGREDIENTS, calculateIngredientSynergy, calculateFlavorBalance } from "@/data/ingredients";
import { cookingSystemManager } from "@/data/cooking-system-manager";

interface IngredientSelectionPanelProps {
  selectedIngredients: any[];
  onIngredientsChange: (ingredients: any[]) => void;
  availableIngredients: any[];
}

export default function IngredientSelectionPanel({
  selectedIngredients,
  onIngredientsChange,
  availableIngredients
}: IngredientSelectionPanelProps) {
  const [synergyData, setSynergyData] = useState<any>(null);
  const [flavorBalance, setFlavorBalance] = useState<any>(null);
  const [prediction, setPrediction] = useState<any>(null);

  useEffect(() => {
    if (selectedIngredients.length > 0) {
      // 计算协同效应
      const synergy = calculateIngredientSynergy(selectedIngredients);
      setSynergyData(synergy);

      // 计算风味平衡
      const balance = calculateFlavorBalance(selectedIngredients);
      setFlavorBalance(balance);

    } else {
      setSynergyData(null);
      setFlavorBalance(null);
      setPrediction(null);
    }
  }, [selectedIngredients]);

  const addIngredient = (ingredient: any) => {
    if (selectedIngredients.length < 6 && !selectedIngredients.find(ing => ing.id === ingredient.id)) {
      onIngredientsChange([...selectedIngredients, ingredient]);
    }
  };

  const removeIngredient = (ingredientId: string) => {
    onIngredientsChange(selectedIngredients.filter(ing => ing.id !== ingredientId));
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "普通": return "bg-gray-500";
      case "稀有": return "bg-blue-500";
      case "史诗": return "bg-purple-500";
      case "传说": return "bg-orange-500";
      case "神话": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getQualityColor = (score: number) => {
    if (score >= 90) return "text-yellow-400";
    if (score >= 75) return "text-purple-400";
    if (score >= 60) return "text-blue-400";
    if (score >= 45) return "text-green-400";
    return "text-gray-400";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* 可用食材列表 */}
      <Card className="bg-gray-900/50 border-cyan-500/30">
        <CardHeader>
          <CardTitle className="text-cyan-400 flex items-center gap-2">
            <Beaker className="w-5 h-5" />
            可用食材
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 max-h-96 overflow-y-auto">
          {availableIngredients.map((ingredient) => (
            <div
              key={ingredient.id}
              className="p-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-cyan-500/50 transition-all cursor-pointer"
              onClick={() => addIngredient(ingredient)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white">{ingredient.name}</span>
                <Badge className={`${getRarityColor(ingredient.rarity)} text-white text-xs`}>
                  {ingredient.rarity}
                </Badge>
              </div>
              
              <div className="text-sm text-gray-400 mb-2">
                {ingredient.description}
              </div>
              
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400" />
                  <span className="text-gray-300">{ingredient.nutritionValue}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-blue-400" />
                  <span className="text-gray-300">{ingredient.attributes.freshness}%</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mt-2">
                {ingredient.compatibilityTags.slice(0, 3).map((tag: string) => (
                  <Badge key={tag} variant="outline" className="text-xs border-gray-600 text-gray-400">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 已选食材和分析 */}
      <Card className="bg-gray-900/50 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-purple-400 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            已选食材 ({selectedIngredients.length}/6)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 已选食材列表 */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {selectedIngredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="flex items-center justify-between p-2 bg-gray-800/50 rounded border border-gray-700"
              >
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm">{ingredient.name}</span>
                  <Badge className={`${getRarityColor(ingredient.rarity)} text-white text-xs`}>
                    {ingredient.rarity}
                  </Badge>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => removeIngredient(ingredient.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                >
                  <Minus className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          <Separator className="bg-gray-700" />

          {/* 协同效应分析 */}
          {synergyData && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-purple-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                协同效应分析
              </h4>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">协同得分</span>
                  <span className={`text-sm font-medium ${getQualityColor(synergyData.synergyScore * 10)}`}>
                    {(synergyData.synergyScore * 10).toFixed(1)}
                  </span>
                </div>
                <Progress 
                  value={synergyData.synergyScore * 10} 
                  className="h-2 bg-gray-700"
                />
              </div>

              {synergyData.positiveEffects.length > 0 && (
                <div>
                  <div className="text-xs text-green-400 mb-1">正面效果:</div>
                  {synergyData.positiveEffects.slice(0, 2).map((effect: string, index: number) => (
                    <div key={index} className="text-xs text-gray-300 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      {effect}
                    </div>
                  ))}
                </div>
              )}

              {synergyData.conflicts.length > 0 && (
                <div>
                  <div className="text-xs text-red-400 mb-1">冲突警告:</div>
                  {synergyData.conflicts.slice(0, 2).map((conflict: string, index: number) => (
                    <div key={index} className="text-xs text-gray-300 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-red-400" />
                      {conflict}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 风味平衡 */}
          {flavorBalance && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-blue-400">风味平衡</h4>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(flavorBalance.flavorProfile).map(([flavor, value]) => (
                  <div key={flavor} className="flex justify-between">
                    <span className="text-gray-400">{flavor}</span>
                    <span className="text-white">{(value as number).toFixed(1)}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">平衡度</span>
                <span className={`text-sm font-medium ${getQualityColor(flavorBalance.balanceScore)}`}>
                  {flavorBalance.balanceScore.toFixed(1)}%
                </span>
              </div>
              <Progress 
                value={flavorBalance.balanceScore} 
                className="h-2 bg-gray-700"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* 预测结果和建议 */}
      <Card className="bg-gray-900/50 border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-yellow-400 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            AI 预测分析
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {prediction ? (
            <>
              {/* 品质预测 */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-yellow-400">预期品质</h4>
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getQualityColor(prediction.estimatedQuality)}`}>
                    {prediction.estimatedQuality.toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-400">分</div>
                </div>
                <Progress 
                  value={prediction.estimatedQuality} 
                  className="h-3 bg-gray-700"
                />
              </div>

              <Separator className="bg-gray-700" />

              {/* 奖励预测 */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-green-400">预期奖励</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">信用点</span>
                    <span className="text-green-400">+{prediction.estimatedRewards.credits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">经验值</span>
                    <span className="text-blue-400">+{prediction.estimatedRewards.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">声望</span>
                    <span className="text-purple-400">+{prediction.estimatedRewards.reputation.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <Separator className="bg-gray-700" />

              {/* AI建议 */}
              {prediction.tips.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-cyan-400">AI 建议</h4>
                  <div className="space-y-1">
                    {prediction.tips.map((tip: string, index: number) => (
                      <div key={index} className="text-xs text-gray-300 flex items-start gap-2">
                        <Lightbulb className="w-3 h-3 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-center text-gray-400 py-4">
                <p className="text-sm">选择食材后在主界面开始烹饪</p>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400 py-8">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm">选择食材后查看AI预测</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}