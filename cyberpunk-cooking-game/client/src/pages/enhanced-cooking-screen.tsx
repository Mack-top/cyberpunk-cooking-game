import React, { useState, useEffect } from "react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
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

import IngredientSelectionPanel from "@/widgets/ingredient-selection-panel";
import QualityPredictionPanel from "@/widgets/quality-prediction-panel";
import DetailedResultPanel from "@/widgets/detailed-result-panel";
import { CookingMiniGame } from "@/widgets/cooking-minigames";

import { INGREDIENTS, calculateIngredientSynergy, calculateFlavorBalance } from "@/data/ingredients";
import { QualitySystem } from "@/data/quality-system";
import { KITCHEN_EQUIPMENT } from "@/data/kitchen-equipment";
import { CookingSystemManager } from "@/data/cooking-system-manager";

interface EnhancedCookingScreenProps {
  onBack: () => void;
  selectedRecipe?: any;
}

import cookingData from "@/data/db/cooking_systems.json";

const EnhancedCookingScreen: React.FC<EnhancedCookingScreenProps> = ({
  onBack,
  selectedRecipe
}) => {
  // 游戏阶段管理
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

  // 系统管理
  const [systemManager] = useState(() => new CookingSystemManager({}));
  const miniGameContainerRef = React.useRef<HTMLDivElement>(null);

  // 烹饪步骤定义
  const cookingSteps = cookingData.cookingSteps.map(step => ({
    ...step,
    action: step.action as "切菜" | "调味" | "火候" | "装盘" | "搅拌",
    minigame: step.minigame as "timing" | "rhythm" | "precision" | "sequence" | "mashing"
  }));


  // 计时器效
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setCookingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // 开始烹
  const startCooking = () => {
    if (selectedIngredients.length === 0) {
      alert("请至少选择一种食材！");
      return;
    }

    setGamePhase("cooking");
    setIsTimerRunning(true);
    setCurrentStep(0);
    setStepScores([]);

    // 开始烹饪会
    if (selectedRecipe && selectedRecipe.id) {
      systemManager.startCookingSession(selectedRecipe.id, selectedIngredients);
    } else {
      console.error("Selected recipe is missing ID");
      // Fallback for debugging - use first recipe or alert
      alert("错误：未选择有效菜谱");
      return;
    }
  };

  // 开始微型游
  // 开始微型游
  const startMiniGame = () => {
    setShowMiniGame(true);
    // 延时滚动，确保 DOM 更新
    setTimeout(() => {
      miniGameContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  // 微型游戏完成
  const handleMiniGameComplete = (score: number) => {
    const newScores = [...stepScores, score];
    setStepScores(newScores);
    setShowMiniGame(false);

    if (currentStep < cookingSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // 完成所有步
      completeCooking(newScores);
    }
  };

  // 完成烹饪
  const completeCooking = (scores: number[]) => {
    setIsTimerRunning(false);

    // 计算最终结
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

  // 重新开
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

  // 格式化时
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 渲染准备阶段
  const renderPreparationPhase = () => (
    <div className="space-y-6">
      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20">
        <Button
          variant="outline"
          onClick={onBack}
          className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 font-bold px-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          返回主菜单
        </Button>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-cyan-500/70 uppercase tracking-widest font-black">Current Phase</span>
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/50 px-3 py-1 text-sm font-bold">
              <ChefHat className="w-4 h-4 mr-2" />
              物质合成预加载
            </Badge>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-yellow-500/70 uppercase tracking-widest font-black">Time Elapsed</span>
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50 px-3 py-1 text-sm font-mono font-bold">
              <Clock className="w-4 h-4 mr-2" />
              {formatTime(cookingTime)}
            </Badge>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <Tabs defaultValue="ingredients" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/60 backdrop-blur-xl border border-cyan-500/30 p-1 rounded-xl h-14">
          <TabsTrigger value="ingredients" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-cyan-600/30 data-[state=active]:text-cyan-100 transition-all rounded-lg">
            食材选择
          </TabsTrigger>
          <TabsTrigger value="prediction" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-cyan-600/30 data-[state=active]:text-cyan-100 transition-all rounded-lg">
            品质预测
          </TabsTrigger>
          <TabsTrigger value="equipment" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-cyan-600/30 data-[state=active]:text-cyan-100 transition-all rounded-lg">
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
          <Card className="bg-black/40 backdrop-blur-md border border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                厨房设备配置
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {KITCHEN_EQUIPMENT.slice(0, 6).map((equipment) => {
                  const isSelected = selectedEquipment.some(eq => eq.id === equipment.id);
                  return (
                    <div
                      key={equipment.id}
                      className={`group relative p-5 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${isSelected
                        ? 'border-cyan-400 bg-cyan-900/30 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                        : 'border-gray-700 bg-black/40 hover:border-gray-500'
                        }`}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedEquipment(prev => prev.filter(eq => eq.id !== equipment.id));
                        } else {
                          setSelectedEquipment(prev => [...prev, equipment]);
                        }
                      }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`text-4xl transition-transform group-hover:scale-110 duration-300 ${isSelected ? 'drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]' : ''}`}>
                          {equipment.icon}
                        </div>
                        {isSelected && (
                          <div className="bg-cyan-500 text-black p-1 rounded-full">
                            <Star className="w-3 h-3 fill-black" />
                          </div>
                        )}
                      </div>

                      <h4 className={`text-xl font-bold mb-2 ${isSelected ? 'text-cyan-400' : 'text-white'}`}>
                        {equipment.name}
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed min-h-[40px]">
                        {equipment.description}
                      </p>

                      <div className="flex items-center gap-2 mt-4">
                        <Badge className={`${isSelected ? 'bg-cyan-500 text-black' : 'bg-gray-800 text-gray-400'
                          } font-mono text-xs px-2 py-0.5 border-none`}>
                          效率 +{equipment.bonuses?.efficiency || 0}%
                        </Badge>
                      </div>

                      {/* 选中的微光效 */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-cyan-500/5 rounded-xl pointer-events-none overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 开始烹饪按钮 */}
      <div className="text-center pt-8">
        <Button
          size="lg"
          onClick={startCooking}
          disabled={selectedIngredients.length === 0}
          className="relative group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-12 py-8 text-2xl font-black rounded-2xl shadow-[0_0_30px_rgba(8,145,178,0.3)] hover:shadow-[0_0_50px_rgba(8,145,178,0.5)] transition-all duration-300 transform hover:scale-105"
        >
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          <div className="flex items-center gap-3">
            <Play className="w-8 h-8 fill-white" />
            <span>进入量子烹饪会话</span>
          </div>
          <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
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
            烹饪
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
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-200 ${index === currentStep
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
                      {stepScores[index]}
                    </Badge>
                  )}
                  {index === currentStep && (
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400">
                      进行
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>总进</span>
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
      <div ref={miniGameContainerRef}>
        {showMiniGame ? (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <CookingMiniGame
                type={cookingSteps[currentStep].minigame}
                difficulty={3}
                duration={30}
                stepType={cookingSteps[currentStep].action}
                onComplete={handleMiniGameComplete}
                onStart={() => { }}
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
              开始{cookingSteps[currentStep].action}
            </Button>
          </div>
        )}
      </div>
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

export default EnhancedCookingScreen;
