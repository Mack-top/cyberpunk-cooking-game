import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ChefHat, Flame, Timer, Zap, Star, ArrowLeft, Sparkles, Target, Award } from "lucide-react";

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
      <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono flex flex-col items-center justify-center relative overflow-hidden">
        {/* 庆祝背景效果 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
          
          {/* 飘落的星星效果 */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <Sparkles className={`w-${2 + Math.floor(Math.random() * 3)} h-${2 + Math.floor(Math.random() * 3)} text-yellow-400`} />
            </div>
          ))}
          
          {/* 光环效果 */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full animate-ping"></div>
        </div>

        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 text-gray-100 w-full max-w-lg relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.3)]">
          {/* 卡片背景渐变 */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10"></div>
          
          <CardHeader className="text-center relative">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3 mb-2">
              <div className="relative">
                <Star className="w-10 h-10 text-yellow-400 animate-spin" />
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full animate-ping"></div>
              </div>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                烹饪完成！
              </span>
            </CardTitle>
            <div className="text-sm text-gray-400">Cooking Complete!</div>
          </CardHeader>
          
          <CardContent className="text-center space-y-6 relative">
            {/* 菜品展示 */}
            <div className="relative">
              <div className="text-8xl mb-2 animate-bounce">{getStepIcon("装盘")}</div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-xl"></div>
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {mockRecipe.name}
              </h2>
              <div className="text-sm text-gray-400">赛博朋克特色料理</div>
            </div>
            
            {/* 评分展示 */}
            <div className="space-y-4">
              <div className="bg-gray-800/40 rounded-xl p-6 border border-gray-700/50">
                <p className="text-lg text-gray-300 mb-3">最终评分</p>
                <div className="relative">
                  <p className={`text-5xl font-bold ${getScoreColor(finalScore)} animate-pulse`}>
                    {finalScore}/100
                  </p>
                  {finalScore >= 90 && (
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-yellow-600/60 text-yellow-200 animate-bounce">
                        <Sparkles className="w-3 h-3 mr-1" />
                        完美!
                      </Badge>
                    </div>
                  )}
                </div>
                
                {/* 评价文字 */}
                <div className="mt-3">
                  {finalScore >= 90 && <p className="text-yellow-400 font-medium">🌟 大师级表现！</p>}
                  {finalScore >= 80 && finalScore < 90 && <p className="text-green-400 font-medium">👨‍🍳 专业厨师水准！</p>}
                  {finalScore >= 70 && finalScore < 80 && <p className="text-blue-400 font-medium">👍 表现不错！</p>}
                  {finalScore >= 60 && finalScore < 70 && <p className="text-orange-400 font-medium">📈 还有进步空间</p>}
                  {finalScore < 60 && <p className="text-red-400 font-medium">💪 继续努力！</p>}
                </div>
              </div>
              
              {/* 奖励展示 */}
              <div className="flex justify-center gap-3">
                <Badge className="bg-yellow-600/60 text-yellow-200 px-4 py-2 text-base">
                  <span className="text-lg mr-2">💰</span>
                  +{Math.round(mockRecipe.reward * (finalScore / 100))} 信用点
                </Badge>
                <Badge className="bg-purple-600/60 text-purple-200 px-4 py-2 text-base">
                  <span className="text-lg mr-2">⭐</span>
                  +{Math.round(finalScore / 10)} 经验值
                </Badge>
              </div>
              
              {/* 额外奖励 */}
              {finalScore >= 85 && (
                <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg p-4 border border-yellow-500/30">
                  <div className="flex items-center justify-center gap-2 text-yellow-300">
                    <Award className="w-5 h-5" />
                    <span className="font-medium">额外奖励解锁！</span>
                  </div>
                  <div className="text-sm text-yellow-200 mt-1">
                    获得稀有食材 × 1，解锁新菜谱线索
                  </div>
                </div>
              )}
            </div>
            
            {/* 返回按钮 */}
            <Button 
              onClick={() => window.location.href = '/'}
              className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 h-12 text-lg font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400/30 transition-all duration-300 hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回订单中心
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden" style={{
      backgroundImage: `
        radial-gradient(circle at top left, rgba(20, 83, 45, 0.3), transparent 40%), 
        radial-gradient(circle at bottom right, rgba(67, 56, 202, 0.3), transparent 40%),
        radial-gradient(circle at center, rgba(236, 72, 153, 0.1), transparent 50%),
        linear-gradient(45deg, rgba(6, 182, 212, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%)
      `
    }}>
      {/* 动态背景粒子效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce opacity-50"></div>
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-green-400 rounded-full animate-pulse opacity-30"></div>
      </div>
      
      {/* 霓虹边框效果 */}
      <div className="absolute inset-0 border border-cyan-500/20 rounded-lg shadow-[0_0_50px_rgba(6,182,212,0.1)]"></div>
      {/* 顶部信息栏 - 增强版 */}
      <header className="mb-6 relative">
        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"></div>
          <CardHeader className="relative">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ChefHat className="w-7 h-7 text-cyan-400 animate-pulse" />
                  <Sparkles className="w-3 h-3 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
                </div>
                <div>
                  <span className="text-cyan-400 text-lg font-bold">{mockRecipe.name}</span>
                  <div className="text-xs text-gray-400 mt-1">赛博朋克特色料理</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge className="bg-purple-600/60 text-purple-200 border border-purple-400/30">
                  <Star className="w-3 h-3 mr-1" />
                  难度: {mockRecipe.difficulty}
                </Badge>
                <Badge className="bg-green-600/60 text-green-200 border border-green-400/30">
                  <Award className="w-3 h-3 mr-1" />
                  +{mockRecipe.reward} 信用点
                </Badge>
              </div>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>

      {/* 步骤进度 - 增强版 */}
      <div className="mb-6 relative">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-gray-300 font-medium">烹饪进度</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-cyan-400 font-bold">{currentStep + 1} / {mockRecipe.steps.length}</span>
            <Badge className="bg-cyan-600/30 text-cyan-300 text-xs">
              {Math.round((currentStep / mockRecipe.steps.length) * 100)}%
            </Badge>
          </div>
        </div>
        <div className="relative">
          <Progress value={(currentStep / mockRecipe.steps.length) * 100} className="h-3 bg-gray-800/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full opacity-50"></div>
        </div>
        
        {/* 步骤指示器 */}
        <div className="flex justify-between mt-2">
          {mockRecipe.steps.map((step, index) => (
            <div key={step.id} className={`flex flex-col items-center ${index <= currentStep ? 'text-cyan-400' : 'text-gray-600'}`}>
              <div className={`w-2 h-2 rounded-full mb-1 ${
                index < currentStep ? 'bg-green-400' : 
                index === currentStep ? 'bg-cyan-400 animate-pulse' : 'bg-gray-600'
              }`}></div>
              <span className="text-xs">{getStepIcon(step.type)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 当前步骤 - 增强版 */}
      <main className="flex-grow relative">
        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 mb-6 relative overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)]">
          {/* 动态背景效果 */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5"></div>
          <div className={`absolute inset-0 transition-all duration-1000 ${isActive ? 'bg-red-500/10 animate-pulse' : 'bg-transparent'}`}></div>
          
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="relative">
                <span className="text-3xl drop-shadow-lg">{getStepIcon(currentStepData.type)}</span>
                {isActive && <div className="absolute -inset-2 bg-red-400/20 rounded-full animate-ping"></div>}
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {currentStepData.type}
                </span>
                <div className="text-sm text-gray-400 mt-1">第 {currentStep + 1} 步</div>
              </div>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="relative">
            <div className="bg-gray-800/30 rounded-lg p-4 mb-6 border border-gray-700/50">
              <p className="text-gray-200 text-center font-medium leading-relaxed">{currentStepData.instruction}</p>
            </div>
            
            {/* 操作区域 - 增强版 */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-gray-300 font-medium">操作精确度</span>
                </div>
                
                <div className="relative mb-3">
                  <Progress value={stepProgress} className="h-6 bg-gray-800/50" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-pink-500/30 rounded-full opacity-60"></div>
                  {isActive && <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse"></div>}
                </div>
                
                <div className="flex items-center justify-center gap-2">
                  <span className={`text-2xl font-bold transition-colors duration-300 ${
                    isActive ? 'text-red-400 animate-pulse' : 'text-cyan-400'
                  }`}>
                    {Math.round(stepProgress)}%
                  </span>
                  {stepProgress >= currentStepData.targetValue - currentStepData.tolerance && 
                   stepProgress <= currentStepData.targetValue + currentStepData.tolerance && (
                    <Badge className="bg-green-600/60 text-green-200 animate-bounce">
                      <Target className="w-3 h-3 mr-1" />
                      完美区域!
                    </Badge>
                  )}
                </div>
              </div>

              {/* 目标区域指示器 - 增强版 */}
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Target className="w-4 h-4" />
                  <span>目标精确度区域</span>
                </div>
                
                <div className="relative h-6 bg-gray-800/50 rounded-full overflow-hidden border border-gray-700/50">
                  {/* 目标区域 */}
                  <div 
                    className="absolute h-full bg-gradient-to-r from-green-500/40 to-green-400/40 rounded-full border-x-2 border-green-400/60"
                    style={{
                      left: `${Math.max(0, currentStepData.targetValue - currentStepData.tolerance)}%`,
                      width: `${currentStepData.tolerance * 2}%`
                    }}
                  />
                  
                  {/* 完美点指示器 */}
                  <div 
                    className="absolute w-1 h-full bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]"
                    style={{ left: `${currentStepData.targetValue}%` }}
                  />
                  
                  {/* 当前进度指示器 */}
                  <div 
                    className={`absolute w-2 h-full transition-all duration-100 ${
                      isActive ? 'bg-red-400 shadow-[0_0_15px_rgba(248,113,113,0.8)]' : 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.6)]'
                    }`}
                    style={{ left: `${stepProgress}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0%</span>
                  <span className="text-green-400 font-medium">
                    目标: {currentStepData.targetValue - currentStepData.tolerance}% - {currentStepData.targetValue + currentStepData.tolerance}%
                  </span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 操作按钮 - 增强版 */}
        <div className="text-center relative">
          <div className="mb-4">
            <div className="text-sm text-gray-400 mb-2">操作提示</div>
            <div className="bg-gray-800/40 rounded-lg p-3 border border-gray-700/50">
              <p className="text-cyan-300 text-sm">
                {isActive ? "⚡ 在完美时机停止操作！" : "🎯 点击开始，等待最佳时机停止"}
              </p>
            </div>
          </div>
          
          <div className="relative inline-block">
            {/* 按钮光环效果 */}
            {isActive && (
              <div className="absolute inset-0 bg-red-500/30 rounded-xl animate-ping scale-110"></div>
            )}
            
            <Button 
              size="lg"
              className={`relative w-56 h-18 text-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                isActive 
                  ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse border-2 border-red-400/50" 
                  : "bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 shadow-[0_0_25px_rgba(6,182,212,0.4)] border-2 border-cyan-400/30"
              }`}
              onClick={handleCookingAction}
            >
              <div className="flex items-center justify-center gap-3">
                {isActive ? (
                  <>
                    <Timer className="w-7 h-7 animate-spin" />
                    <div className="flex flex-col">
                      <span>立即停止！</span>
                      <span className="text-sm opacity-80">Perfect Timing</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Zap className="w-7 h-7" />
                    <div className="flex flex-col">
                      <span>开始操作</span>
                      <span className="text-sm opacity-80">Start Cooking</span>
                    </div>
                  </>
                )}
              </div>
            </Button>
          </div>
          
          {/* 操作提示动画 */}
          {!isActive && (
            <div className="mt-3 flex justify-center">
              <div className="flex items-center gap-1 text-xs text-gray-500 animate-bounce">
                <span>👆</span>
                <span>点击开始精确操作</span>
              </div>
            </div>
          )}
        </div>

        {/* 已完成步骤的结果 - 增强版 */}
        {stepResults.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-bold text-cyan-400">步骤完成情况</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {stepResults.map((score, index) => (
                <div key={index} className="bg-black/30 backdrop-blur-sm border border-gray-700/50 p-4 rounded-lg relative overflow-hidden">
                  {/* 背景渐变效果 */}
                  <div className={`absolute inset-0 opacity-20 ${
                    score >= 80 ? 'bg-gradient-to-br from-green-500 to-emerald-500' :
                    score >= 60 ? 'bg-gradient-to-br from-yellow-500 to-orange-500' :
                    'bg-gradient-to-br from-red-500 to-pink-500'
                  }`}></div>
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getStepIcon(mockRecipe.steps[index].type)}</span>
                        <span className="text-sm text-gray-300 font-medium">{mockRecipe.steps[index].type}</span>
                      </div>
                      {score >= 90 && <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />}
                    </div>
                    
                    <div className="text-center">
                      <div className={`text-xl font-bold ${getScoreColor(score)}`}>
                        {Math.round(score)}/100
                      </div>
                      
                      <div className="mt-1">
                        {score >= 90 && <Badge className="bg-yellow-600/60 text-yellow-200 text-xs">完美!</Badge>}
                        {score >= 80 && score < 90 && <Badge className="bg-green-600/60 text-green-200 text-xs">优秀</Badge>}
                        {score >= 60 && score < 80 && <Badge className="bg-orange-600/60 text-orange-200 text-xs">良好</Badge>}
                        {score < 60 && <Badge className="bg-red-600/60 text-red-200 text-xs">需改进</Badge>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 总体评价 */}
            <div className="mt-4 bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-1">当前平均分</div>
                <div className={`text-lg font-bold ${getScoreColor(stepResults.reduce((a, b) => a + b, 0) / stepResults.length)}`}>
                  {Math.round(stepResults.reduce((a, b) => a + b, 0) / stepResults.length)}/100
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}