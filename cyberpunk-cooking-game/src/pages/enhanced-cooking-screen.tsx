import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ChefHat, 
  Clock, 
  Star, 
  Zap, 
  Trophy, 
  Target,
  Flame,
  Scissors,
  Droplets,
  Thermometer,
  Utensils,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";

import IngredientSelectionPanel from "@/components/ingredient-selection-panel";
import QualityPredictionPanel from "@/components/quality-prediction-panel";
import DetailedResultPanel from "@/components/detailed-result-panel";
import { CookingMiniGame } from "@/components/cooking-minigames";

import { INGREDIENTS, calculateIngredientSynergy, calculateFlavorBalance } from "@/data/ingredients";
import { QualitySystem } from "@/data/quality-system";
import { KITCHEN_EQUIPMENT } from "@/data/kitchen-equipment";
import { CookingSystemManager } from "@/data/cooking-system-manager";

interface EnhancedCookingScreenProps {
  onBack: () => void;
  selectedRecipe?: any;
}

export const EnhancedCookingScreen: React.FC<EnhancedCookingScreenProps> = ({ 
  onBack, 
  selectedRecipe 
}) => {
  // 游戏状态管理
  const [gamePhase, setGamePhase] = useState<"preparation" | "cooking" | "result">("preparation");
  const [selectedIngredients, setSelectedIngredients] = useState<any[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [stepScores, setStepScores] = useState<number[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [cookingTime, setCookingTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showMiniGame, setShowMiniGame] = useState(false);
  const [finalResult, setFinalResult] = useState<any>(null);

  // 系统管理器
  const [systemManager] = useState(() => new CookingSystemManager({}));

  // 烹饪步骤定义
  const cookingSteps = [
    {
      step: 1,
      action: "切菜" as const,
      instruction: "将食材切成均匀的小块，保持一致的大小",
      targetValue: 80,
      tolerance: 10,
      minigame: "timing" as const,
      icon: "🔪",
      name: "精确切割"
    },
    {
      step: 2,
      action: "调味" as const,
      instruction: "按照配方添加调料，注意调料的比例和顺序",
      targetValue: 75,
      tolerance: 15,
      minigame: "rhythm" as const,
      icon: "🧂",
      name: "节拍调味"
    },
    {
      step: 3,
      action: "火候" as const,
      instruction: "控制火候，保持适当的温度进行烹饪",
      targetValue: 85,
      tolerance: 8,
      minigame: "precision" as const,
      icon: "🔥",
      name: "温度控制"
    },
    {
      step: 4,
      action: "装盘" as const,
      instruction: "精心摆盘，展现菜品的美感和层次",
      targetValue: 90,
      tolerance: 12,
      minigame: "sequence" as const,
      icon: "🍽️",
      name: "艺术摆盘"
    }
  ];

  // 计时器效果
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setCookingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // 开始烹饪
  const startCooking = () => {
    if (selectedIngredients.length === 0) {
      alert("请至少选择一种食材！");
      return;
    }

    setGamePhase("cooking");
    setIsTimerRunning(true);
    setCurrentStep(0);
    setStepScores([]);
    
    // 开始烹饪会话
    systemManager.startCookingSession();
  };

  // 开始微型游戏
  const startMiniGame = () => {
    setShowMiniGame(true);
  };

  // 微型游戏完成
  const handleMiniGameComplete = (score: number) => {
    const newScores = [...stepScores, score];
    setStepScores(newScores);
    setShowMiniGame(false);

    if (currentStep < cookingSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // 完成所有步骤
      completeCooking(newScores);
    }
  };

  // 完成烹饪
  const completeCooking = (scores: number[]) => {
    setIsTimerRunning(false);
    
    // 计算最终结果
    const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const timeBonus = Math.max(0, 100 - cookingTime); // 时间奖励
    const finalScore = Math.round((avgScore + timeBonus * 0.1) * 0.95);
    
    // 计算品质等级
    const qualitySystem = new QualitySystem();
    const qualityData = qualitySystem.calculateQualityScore(
      selectedIngredients,
      selectedEquipment,
      { averageScore: avgScore, cookingTime, stepScores: scores }
    );

    const result = {
      score: finalScore,
      quality: qualityData,
      ingredients: selectedIngredients,
      equipment: selectedEquipment,
      cookingTime,
      stepScores: scores,
      synergy: calculateIngredientSynergy(selectedIngredients),
      flavorBalance: calculateFlavorBalance(selectedIngredients)
    };

    setFinalResult(result);
    setTotalScore(finalScore);
    setGamePhase("result");

    // 完成烹饪会话
    systemManager.completeCookingSession();
  };

  // 重新开始
  const resetCooking = () => {
    setGamePhase("preparation");
    setSelectedIngredients([]);
    setSelectedEquipment([]);
    setCurrentStep(0);
    setStepScores([]);
    setTotalScore(0);
    setCookingTime(0);
    setIsTimerRunning(false);
    setShowMiniGame(false);
    setFinalResult(null);
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 渲染准备阶段
  const renderPreparationPhase = () => (
    <div className="space-y-6">
      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回菜单
        </Button>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-cyan-500/30 text-cyan-400">
            <ChefHat className="w-4 h-4 mr-1" />
            准备阶段
          </Badge>
          <Badge variant="outline" className="border-yellow-500/30 text-yellow-400">
            <Clock className="w-4 h-4 mr-1" />
            {formatTime(cookingTime)}
          </Badge>
        </div>
      </div>

      {/* 主要内容区域 */}
      <Tabs defaultValue="ingredients" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800/50">
          <TabsTrigger value="ingredients" className="data-[state=active]:bg-cyan-500/20">
            食材选择
          </TabsTrigger>
          <TabsTrigger value="prediction" className="data-[state=active]:bg-cyan-500/20">
            品质预测
          </TabsTrigger>
          <TabsTrigger value="equipment" className="data-[state=active]:bg-cyan-500/20">
            设备配置
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ingredients" className="space-y-4">
          <IngredientSelectionPanel
            selectedIngredients={selectedIngredients}
            onIngredientsChange={setSelectedIngredients}
            availableIngredients={INGREDIENTS}
          />
        </TabsContent>

        <TabsContent value="prediction" className="space-y-4">
          <QualityPredictionPanel
            selectedIngredients={selectedIngredients}
            selectedEquipment={selectedEquipment}
          />
        </TabsContent>

        <TabsContent value="equipment" className="space-y-4">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-cyan-400">厨房设备</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {KITCHEN_EQUIPMENT.slice(0, 6).map((equipment) => (
                  <div
                    key={equipment.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      selectedEquipment.some(eq => eq.id === equipment.id)
                        ? 'border-cyan-500 bg-cyan-500/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                    onClick={() => {
                      if (selectedEquipment.some(eq => eq.id === equipment.id)) {
                        setSelectedEquipment(prev => prev.filter(eq => eq.id !== equipment.id));
                      } else {
                        setSelectedEquipment(prev => [...prev, equipment]);
                      }
                    }}
                  >
                    <div className="text-2xl mb-2">{equipment.icon}</div>
                    <h4 className="font-semibold text-white">{equipment.name}</h4>
                    <p className="text-sm text-gray-400 mt-1">{equipment.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        效率 +{equipment.bonuses?.efficiency || 0}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 开始烹饪按钮 */}
      <div className="text-center">
        <Button
          size="lg"
          onClick={startCooking}
          disabled={selectedIngredients.length === 0}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-bold"
        >
          <Play className="w-6 h-6 mr-2" />
          开始烹饪
        </Button>
      </div>
    </div>
  );

  // 渲染烹饪阶段
  const renderCookingPhase = () => (
    <div className="space-y-6">
      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-orange-500/30 text-orange-400">
            <Flame className="w-4 h-4 mr-1" />
            烹饪中
          </Badge>
          <Badge variant="outline" className="border-yellow-500/30 text-yellow-400">
            <Clock className="w-4 h-4 mr-1" />
            {formatTime(cookingTime)}
          </Badge>
        </div>
        
        <Button
          variant="outline"
          onClick={() => setIsTimerRunning(!isTimerRunning)}
          className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
        >
          {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
      </div>

      {/* 步骤进度 */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-orange-400">烹饪步骤</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cookingSteps.map((step, index) => (
              <div
                key={step.step}
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-200 ${
                  index === currentStep
                    ? 'border-orange-500 bg-orange-500/10'
                    : index < currentStep
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-gray-600'
                }`}
              >
                <div className="text-2xl">{step.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{step.name}</h4>
                  <p className="text-sm text-gray-400">{step.instruction}</p>
                </div>
                <div className="text-right">
                  {index < stepScores.length && (
                    <Badge variant="outline" className="border-green-500/30 text-green-400">
                      {stepScores[index]}分
                    </Badge>
                  )}
                  {index === currentStep && (
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400">
                      进行中
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>总进度</span>
              <span>{currentStep + 1} / {cookingSteps.length}</span>
            </div>
            <Progress 
              value={(currentStep / cookingSteps.length) * 100} 
              className="h-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* 微型游戏区域 */}
      {showMiniGame ? (
        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-6">
            <CookingMiniGame
              type={cookingSteps[currentStep].minigame}
              difficulty={3}
              duration={30}
              stepType={cookingSteps[currentStep].action}
              onComplete={handleMiniGameComplete}
              onStart={() => {}}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="text-center">
          <Button
            size="lg"
            onClick={startMiniGame}
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 text-lg font-bold"
          >
            <Target className="w-6 h-6 mr-2" />
            开始 {cookingSteps[currentStep].name}
          </Button>
        </div>
      )}
    </div>
  );

  // 渲染结果阶段
  const renderResultPhase = () => (
    <div className="space-y-6">
      {finalResult && (
        <DetailedResultPanel
          result={finalResult}
          onRestart={resetCooking}
          onBack={onBack}
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-6xl mx-auto">
        {gamePhase === "preparation" && renderPreparationPhase()}
        {gamePhase === "cooking" && renderCookingPhase()}
        {gamePhase === "result" && renderResultPhase()}
      </div>
    </div>
  );
};