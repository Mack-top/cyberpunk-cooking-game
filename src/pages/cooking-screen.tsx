import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ChefHat, Flame, Timer, Zap, Star, ArrowLeft } from "lucide-react";
import { LiveFloatingWindow } from "@/components/live-hud/LiveFloatingWindow"; // Import HUD
import { InteractiveTaskBar } from "@/components/live-hud/InteractiveTaskBar"; // Import HUD

interface Recipe {
  id: string;
  name: string;
  difficulty: "低" | "中" | "高";
  steps: CookingStep[];
  reward: number;
}

interface CookingStep {
  id: string;
  type: "切菜" | "调味" | "火候" | "装盘";
  instruction: string;
  targetValue: number;
  tolerance: number;
}

const mockRecipe: Recipe = {
  id: "neon-ramen",
  name: "霓虹拉面",
  difficulty: "中",
  reward: 150,
  steps: [
    { id: "1", type: "切菜", instruction: "将赛博蔬菜切成均匀薄片", targetValue: 50, tolerance: 10 },
    { id: "2", type: "调味", instruction: "添加恰到好处的量子调料", targetValue: 75, tolerance: 15 },
    { id: "3", type: "火候", instruction: "控制等离子火焰的温度", targetValue: 80, tolerance: 8 },
    { id: "4", type: "装盘", instruction: "以完美的螺旋形状摆盘", targetValue: 90, tolerance: 12 }
  ]
};

export function CookingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [stepResults, setStepResults] = useState<number[]>([]);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const currentStepData = mockRecipe.steps[currentStep];

  // 模拟烹饪操作的核心逻辑
  const handleCookingAction = () => {
    if (!isActive) {
      setIsActive(true);
      // 模拟一个需要精确时机的操作
      const interval = setInterval(() => {
        setStepProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
    } else {
      // 玩家停止操作，计算得分
      const target = currentStepData.targetValue;
      const tolerance = currentStepData.tolerance;
      const accuracy = Math.abs(stepProgress - target);
      const score = Math.max(0, 100 - (accuracy / tolerance) * 100);

      setStepResults([...stepResults, score]);
      setIsActive(false);

      if (currentStep < mockRecipe.steps.length - 1) {
        setTimeout(() => {
          setCurrentStep(currentStep + 1);
          setStepProgress(0);
        }, 1000);
      } else {
        // 游戏完成
        const avgScore = [...stepResults, score].reduce((a, b) => a + b, 0) / mockRecipe.steps.length;
        setFinalScore(Math.round(avgScore));
        setGameCompleted(true);
      }
    }
  };

  const getStepIcon = (type: string) => {
    switch (type) {
      case "切菜": return "🔪";
      case "调味": return "🧂";
      case "火候": return "🔥";
      case "装盘": return "🍽️";
      default: return "👨‍🍳";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  if (gameCompleted) {
    return (
      <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono flex flex-col items-center justify-center">
        <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 text-gray-100 w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-cyan-400 flex items-center justify-center gap-2">
              <Star className="w-8 h-8" />
              烹饪完成！
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-6xl">{getStepIcon("装盘")}</div>
            <h2 className="text-xl font-bold">{mockRecipe.name}</h2>
            <div className="space-y-2">
              <p className="text-lg">最终评分</p>
              <p className={`text-4xl font-bold ${getScoreColor(finalScore)}`}>{finalScore}/100</p>
            </div>
            <div className="flex justify-center">
              <Badge className="bg-yellow-600/50 text-yellow-300">
                +{Math.round(mockRecipe.reward * (finalScore / 100))} 信用点
              </Badge>
            </div>
            <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回订单中心
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono" style={{
      backgroundImage: `radial-gradient(circle at top left, rgba(20, 83, 45, 0.2), transparent 30%), 
                        radial-gradient(circle at bottom right, rgba(67, 56, 202, 0.2), transparent 30%)`
    }}>
      {/* 顶部信息栏 */}
      <header className="mb-6">
        <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-cyan-400" />
                <span className="text-cyan-400">{mockRecipe.name}</span>
              </div>
              <Badge className="bg-purple-600/50 text-purple-300">
                难度: {mockRecipe.difficulty}
              </Badge>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>

      {/* 步骤进度 */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">步骤进度</span>
          <span className="text-sm text-cyan-400">{currentStep + 1} / {mockRecipe.steps.length}</span>
        </div>
        <Progress value={(currentStep / mockRecipe.steps.length) * 100} className="h-2" />
      </div>

      {/* 当前步骤 */}
      <main className="flex-grow">
        <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <span className="text-2xl">{getStepIcon(currentStepData.type)}</span>
              <span>{currentStepData.type}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">{currentStepData.instruction}</p>

            {/* 操作区域 */}
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-2">精确度</div>
                <Progress value={stepProgress} className="h-4 mb-2" />
                <div className="text-lg font-bold text-cyan-400">{Math.round(stepProgress)}%</div>
              </div>

              {/* 目标区域指示器 */}
              <div className="relative h-4 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-green-500/30 rounded-full"
                  style={{
                    left: `${Math.max(0, currentStepData.targetValue - currentStepData.tolerance)}%`,
                    width: `${currentStepData.tolerance * 2}%`
                  }}
                />
                <div
                  className="absolute w-1 h-full bg-green-400"
                  style={{ left: `${currentStepData.targetValue}%` }}
                />
              </div>
              <p className="text-xs text-center text-gray-400">
                目标区域: {currentStepData.targetValue - currentStepData.tolerance}% - {currentStepData.targetValue + currentStepData.tolerance}%
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 操作按钮 */}
        <div className="text-center">
          <Button
            size="lg"
            className={`w-48 h-16 text-lg font-bold ${isActive
              ? "bg-red-600 hover:bg-red-700 animate-pulse"
              : "bg-cyan-600 hover:bg-cyan-700"
              }`}
            onClick={handleCookingAction}
            data-testid="cooking-action-btn"
          >
            {isActive ? (
              <>
                <Timer className="w-6 h-6 mr-2" />
                停止！
              </>
            ) : (
              <>
                <Zap className="w-6 h-6 mr-2" />
                开始操作
              </>
            )}
          </Button>
        </div>

        {/* 已完成步骤的结果 */}
        {stepResults.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-2 text-cyan-400">步骤结果</h3>
            <div className="grid grid-cols-2 gap-2">
              {stepResults.map((score, index) => (
                <div key={index} className="bg-black/20 p-2 rounded text-center">
                  <div className="text-sm text-gray-400">{mockRecipe.steps[index].type}</div>
                  <div className={`font-bold ${getScoreColor(score)}`}>{Math.round(score)}/100</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Live HUD Overlays - Properly Layered */}
      <div className="absolute top-24 right-4 z-50 pointer-events-none">
        <LiveFloatingWindow
          streamerName="CodeBuddy_Live"
          viewerCount={1250}
          likeCount={856}
          className="pointer-events-auto" // Enable interactions for chat input
        />
      </div>

      <div className="absolute top-24 left-4 z-50 pointer-events-none">
        <InteractiveTaskBar
          taskName={`完成: ${mockRecipe.name}`}
          totalSteps={mockRecipe.steps.length}
          currentSteps={currentStep}
          rewardText={`${mockRecipe.reward} 信用点`}
          className="pointer-events-auto"
        />
      </div>

    </div>
  );
}