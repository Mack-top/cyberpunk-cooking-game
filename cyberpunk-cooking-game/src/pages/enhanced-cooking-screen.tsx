import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  ChefHat, 
  Flame, 
  Timer, 
  Zap, 
  Star, 
  ArrowLeft, 
  Sparkles, 
  Target, 
  Award,
  Scissors,
  Droplets,
  Thermometer,
  Utensils
} from "lucide-react";

// 增强的烹饪步骤类型
interface CookingStep {
  id: string;
  type: "切菜" | "调味" | "火候" | "装盘";
  instruction: string;
  gameType: "timing" | "rhythm" | "precision" | "sequence";
  targetValue: number;
  tolerance: number;
  duration: number;
  difficulty: number;
}

interface Recipe {
  id: string;
  name: string;
  difficulty: "低" | "中" | "高";
  steps: CookingStep[];
  reward: number;
  description: string;
  cookingTime: number;
}

// 增强的示例菜谱
const enhancedRecipe: Recipe = {
  id: "cyber-noodles",
  name: "赛博拉面 2.0",
  difficulty: "中",
  reward: 200,
  description: "融合量子技术的未来主义拉面，每一口都是科技与美味的完美结合",
  cookingTime: 180,
  steps: [
    { 
      id: "1", 
      type: "切菜", 
      instruction: "精确切割赛博蔬菜，保持均匀厚度", 
      gameType: "timing",
      targetValue: 50, 
      tolerance: 8,
      duration: 15,
      difficulty: 2
    },
    { 
      id: "2", 
      type: "调味", 
      instruction: "按节拍添加量子调料，掌握完美比例", 
      gameType: "rhythm",
      targetValue: 75, 
      tolerance: 12,
      duration: 12,
      difficulty: 3
    },
    { 
      id: "3", 
      type: "火候", 
      instruction: "控制等离子火焰温度，保持恒定热量", 
      gameType: "precision",
      targetValue: 80, 
      tolerance: 6,
      duration: 20,
      difficulty: 4
    },
    { 
      id: "4", 
      type: "装盘", 
      instruction: "按照全息模板完成艺术摆盘", 
      gameType: "sequence",
      targetValue: 90, 
      tolerance: 10,
      duration: 18,
      difficulty: 3
    }
  ]
};

// 粒子效果组件
const ParticleEffect: React.FC<{ isActive: boolean; type: string }> = ({ isActive, type }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isActive) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      life: number;
    }> = [];

    // 根据烹饪类型创建不同的粒子效果
    const getParticleConfig = (type: string) => {
      switch (type) {
        case "切菜":
          return { colors: ['#00ffff', '#ffffff'], count: 15, speed: 2 };
        case "调味":
          return { colors: ['#ff6b6b', '#ffd93d'], count: 20, speed: 1.5 };
        case "火候":
          return { colors: ['#ff4757', '#ff6348'], count: 25, speed: 3 };
        case "装盘":
          return { colors: ['#a55eea', '#26de81'], count: 18, speed: 1 };
        default:
          return { colors: ['#00ffff', '#ff00ff'], count: 10, speed: 2 };
      }
    };

    const config = getParticleConfig(type);

    // 创建粒子
    for (let i = 0; i < config.count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * config.speed,
        vy: (Math.random() - 0.5) * config.speed,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        color: config.colors[Math.floor(Math.random() * config.colors.length)],
        life: Math.random() * 100 + 50
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        particle.opacity = Math.max(0, particle.life / 100);

        // 边界反弹
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // 绘制粒子
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 移除生命周期结束的粒子
        if (particle.life <= 0) {
          particles.splice(index, 1);
          // 添加新粒子保持数量
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * config.speed,
            vy: (Math.random() - 0.5) * config.speed,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.8 + 0.2,
            color: config.colors[Math.floor(Math.random() * config.colors.length)],
            life: Math.random() * 100 + 50
          });
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isActive, type]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

import { CookingMiniGame } from "@/components/cooking-minigames";

// 增强的烹饪界面组件
export function EnhancedCookingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepResults, setStepResults] = useState<number[]>([]);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [cookingTime, setCookingTime] = useState(0);
  const [showParticles, setShowParticles] = useState(false);
  const [currentMiniGame, setCurrentMiniGame] = useState<string | null>(null);
  const [achievements, setAchievements] = useState<string[]>([]);

  const currentStepData = enhancedRecipe.steps[currentStep];

  // 计时器效果
  useEffect(() => {
    if (!gameCompleted) {
      const timer = setInterval(() => {
        setCookingTime(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameCompleted]);

  // 处理微型游戏完成
  const handleMiniGameComplete = (score: number) => {
    const newResults = [...stepResults, score];
    setStepResults(newResults);
    setCurrentMiniGame(null);
    setShowParticles(false);

    // 检查成就
    const newAchievements = [...achievements];
    if (score >= 95) {
      newAchievements.push(`${currentStepData.type}大师`);
    }
    if (score === 100) {
      newAchievements.push("完美执行");
    }
    setAchievements(newAchievements);

    // 进入下一步或完成游戏
    if (currentStep < enhancedRecipe.steps.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 2000);
    } else {
      // 计算最终分数
      const avgScore = newResults.reduce((a, b) => a + b, 0) / newResults.length;
      const timeBonus = Math.max(0, (enhancedRecipe.cookingTime - cookingTime) / enhancedRecipe.cookingTime * 20);
      const finalScoreValue = Math.round(avgScore + timeBonus);
      
      setFinalScore(finalScoreValue);
      setGameCompleted(true);
    }
  };

  // 开始微型游戏
  const handleStartMiniGame = () => {
    setCurrentMiniGame(currentStepData.gameType);
    setShowParticles(true);
  };

  // 获取步骤图标
  const getStepIcon = (type: string) => {
    switch (type) {
      case "切菜": return <Scissors className="w-6 h-6" />;
      case "调味": return <Droplets className="w-6 h-6" />;
      case "火候": return <Thermometer className="w-6 h-6" />;
      case "装盘": return <Utensils className="w-6 h-6" />;
      default: return <ChefHat className="w-6 h-6" />;
    }
  };

  // 获取步骤颜色主题
  const getStepTheme = (type: string) => {
    switch (type) {
      case "切菜": return {
        primary: "from-cyan-500 to-blue-500",
        secondary: "border-cyan-500/30",
        accent: "text-cyan-400",
        bg: "bg-cyan-500/10"
      };
      case "调味": return {
        primary: "from-yellow-500 to-orange-500",
        secondary: "border-yellow-500/30",
        accent: "text-yellow-400",
        bg: "bg-yellow-500/10"
      };
      case "火候": return {
        primary: "from-red-500 to-pink-500",
        secondary: "border-red-500/30",
        accent: "text-red-400",
        bg: "bg-red-500/10"
      };
      case "装盘": return {
        primary: "from-purple-500 to-indigo-500",
        secondary: "border-purple-500/30",
        accent: "text-purple-400",
        bg: "bg-purple-500/10"
      };
      default: return {
        primary: "from-gray-500 to-gray-600",
        secondary: "border-gray-500/30",
        accent: "text-gray-400",
        bg: "bg-gray-500/10"
      };
    }
  };

  const theme = getStepTheme(currentStepData?.type || "");

  // 格式化时间显示
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 获取评分颜色
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-400";
    if (score >= 80) return "text-blue-400";
    if (score >= 70) return "text-yellow-400";
    if (score >= 60) return "text-orange-400";
    return "text-red-400";
  };

  // 游戏完成界面
  if (gameCompleted) {
    return (
      <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono flex flex-col items-center justify-center relative overflow-hidden">
        {/* 庆祝背景效果 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
          
          {/* 飘落的星星效果 */}
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              <Sparkles className={`w-${2 + Math.floor(Math.random() * 4)} h-${2 + Math.floor(Math.random() * 4)} text-yellow-400`} />
            </div>
          ))}
        </div>

        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 text-gray-100 w-full max-w-2xl relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10"></div>
          
          <CardHeader className="text-center relative">
            <CardTitle className="text-4xl font-bold flex items-center justify-center gap-4 mb-4">
              <div className="relative">
                <Star className="w-12 h-12 text-yellow-400 animate-spin" />
                <div className="absolute inset-0 bg-yellow-400/30 rounded-full animate-ping"></div>
              </div>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                烹饪大师！
              </span>
            </CardTitle>
            <div className="text-lg text-gray-400">Enhanced Cooking Complete!</div>
          </CardHeader>
          
          <CardContent className="text-center space-y-8 relative">
            {/* 菜品展示 */}
            <div className="relative">
              <div className="text-9xl mb-4 animate-bounce">🍜</div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-2xl"></div>
            </div>
            
            <div className="space-y-3">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {enhancedRecipe.name}
              </h2>
              <div className="text-gray-400">{enhancedRecipe.description}</div>
            </div>
            
            {/* 评分展示 */}
            <div className="space-y-6">
              <div className="bg-gray-800/40 rounded-xl p-8 border border-gray-700/50">
                <p className="text-xl text-gray-300 mb-4">最终评分</p>
                <div className="relative">
                  <p className={`text-6xl font-bold ${getScoreColor(finalScore)} animate-pulse`}>
                    {finalScore}/100
                  </p>
                  {finalScore >= 95 && (
                    <div className="absolute -top-4 -right-4">
                      <Badge className="bg-yellow-600/60 text-yellow-200 animate-bounce text-lg px-4 py-2">
                        <Sparkles className="w-4 h-4 mr-2" />
                        传奇级!
                      </Badge>
                    </div>
                  )}
                </div>
                
                {/* 评价文字 */}
                <div className="mt-4">
                  {finalScore >= 95 && <p className="text-yellow-400 font-bold text-lg">🌟 传奇厨神级表现！</p>}
                  {finalScore >= 90 && finalScore < 95 && <p className="text-green-400 font-bold text-lg">👨‍🍳 大师级厨师！</p>}
                  {finalScore >= 80 && finalScore < 90 && <p className="text-blue-400 font-bold text-lg">👍 专业厨师水准！</p>}
                  {finalScore >= 70 && finalScore < 80 && <p className="text-yellow-400 font-bold text-lg">📈 表现优秀！</p>}
                  {finalScore >= 60 && finalScore < 70 && <p className="text-orange-400 font-bold text-lg">💪 还有进步空间</p>}
                  {finalScore < 60 && <p className="text-red-400 font-bold text-lg">🔥 继续努力！</p>}
                </div>
              </div>

              {/* 步骤详细得分 */}
              <div className="bg-gray-800/40 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-lg font-semibold text-cyan-400 mb-4">各步骤表现</h3>
                <div className="grid grid-cols-2 gap-4">
                  {stepResults.map((score, index) => (
                    <div key={index} className="bg-gray-700/30 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        {getStepIcon(enhancedRecipe.steps[index].type)}
                        <span className="text-sm font-medium">{enhancedRecipe.steps[index].type}</span>
                      </div>
                      <div className={`text-xl font-bold ${getScoreColor(score)}`}>
                        {Math.round(score)}/100
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 成就展示 */}
              {achievements.length > 0 && (
                <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-xl p-6 border border-yellow-500/30">
                  <div className="flex items-center justify-center gap-2 text-yellow-300 mb-4">
                    <Award className="w-6 h-6" />
                    <span className="font-bold text-lg">解锁成就！</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {achievements.map((achievement, index) => (
                      <Badge key={index} className="bg-yellow-600/60 text-yellow-200 px-3 py-1">
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* 奖励展示 */}
              <div className="flex justify-center gap-4">
                <Badge className="bg-yellow-600/60 text-yellow-200 px-6 py-3 text-lg">
                  <span className="text-2xl mr-2">💰</span>
                  +{Math.round(enhancedRecipe.reward * (finalScore / 100))} 信用点
                </Badge>
                <Badge className="bg-purple-600/60 text-purple-200 px-6 py-3 text-lg">
                  <span className="text-2xl mr-2">⭐</span>
                  +{Math.round(finalScore / 5)} 经验值
                </Badge>
              </div>
              
              {/* 时间奖励 */}
              <div className="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
                <div className="flex items-center justify-center gap-2 text-cyan-300">
                  <Timer className="w-5 h-5" />
                  <span>完成时间: {formatTime(cookingTime)}</span>
                </div>
                {cookingTime < enhancedRecipe.cookingTime && (
                  <div className="text-green-400 text-sm mt-1">
                    🚀 速度奖励: +{Math.round((enhancedRecipe.cookingTime - cookingTime) / enhancedRecipe.cookingTime * 20)} 分
                  </div>
                )}
              </div>
            </div>
            
            {/* 返回按钮 */}
            <Button 
              onClick={() => window.location.href = '/'}
              className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 h-14 text-xl font-bold shadow-2xl border border-cyan-400/30 transition-all duration-300 hover:scale-105"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              返回主菜单
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen relative overflow-hidden">
      {/* 动态背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.1),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.1),transparent_70%)]"></div>
      </div>

      {/* 网格背景 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        {/* 顶部信息栏 */}
        <header className="mb-6">
          <Card className={`bg-black/40 backdrop-blur-md border ${theme.secondary} shadow-2xl relative overflow-hidden`}>
            <div className={`absolute inset-0 bg-gradient-to-r ${theme.primary} opacity-5`}></div>
            <ParticleEffect isActive={showParticles} type={currentStepData?.type || ""} />
            
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${theme.primary} shadow-lg`}>
                      <ChefHat className="w-8 h-8 text-white" />
                    </div>
                    <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
                  </div>
                  
                  <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {enhancedRecipe.name}
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">{enhancedRecipe.description}</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <Badge className="bg-purple-600/60 text-purple-200 border border-purple-400/30">
                      <Star className="w-3 h-3 mr-1" />
                      {enhancedRecipe.difficulty}
                    </Badge>
                    <Badge className="bg-green-600/60 text-green-200 border border-green-400/30">
                      <Award className="w-3 h-3 mr-1" />
                      +{enhancedRecipe.reward}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Timer className="w-4 h-4" />
                    <span>{formatTime(cookingTime)}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </header>

        {/* 步骤进度指示器 */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              <span className="text-lg font-semibold text-white">烹饪进度</span>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">步骤</div>
              <div className="text-lg font-bold text-cyan-400">
                {currentStep + 1} / {enhancedRecipe.steps.length}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <Progress 
              value={(currentStep / enhancedRecipe.steps.length) * 100} 
              className="h-4 bg-gray-800/50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full"></div>
          </div>
          
          {/* 步骤节点 */}
          <div className="flex justify-between mt-3">
            {enhancedRecipe.steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`
                  w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300
                  ${index < currentStep ? 'bg-green-500 border-green-400 text-white' : 
                    index === currentStep ? `bg-gradient-to-r ${theme.primary} border-cyan-400 text-white shadow-lg` : 
                    'bg-gray-700 border-gray-600 text-gray-400'}
                `}>
                  {index < currentStep ? (
                    <Sparkles className="w-5 h-5" />
                  ) : (
                    getStepIcon(step.type)
                  )}
                </div>
                
                <div className="mt-2 text-center">
                  <div className="text-xs text-gray-400">{step.type}</div>
                  <div className="text-xs text-gray-500">难度 {step.difficulty}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 当前步骤游戏区域 */}
        {!gameCompleted && (
          <main className="mb-6">
            <Card className={`bg-black/40 backdrop-blur-md border ${theme.secondary} shadow-2xl relative overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${theme.primary} opacity-5`}></div>
              <ParticleEffect isActive={showParticles} type={currentStepData?.type || ""} />
              
              <CardHeader className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-r ${theme.primary} shadow-lg`}>
                      {getStepIcon(currentStepData.type)}
                    </div>
                    
                    <div>
                      <h2 className={`text-2xl font-bold ${theme.accent}`}>
                        {currentStepData.type}
                      </h2>
                      <p className="text-gray-400 mt-1">{currentStepData.instruction}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-gray-400">难度等级</div>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < currentStepData.difficulty 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-600'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="relative">
                {currentMiniGame ? (
                  <CookingMiniGame
                    type={currentStepData.gameType}
                    difficulty={currentStepData.difficulty}
                    duration={currentStepData.duration}
                    stepType={currentStepData.type}
                    onComplete={handleMiniGameComplete}
                    onStart={() => setShowParticles(true)}
                  />
                ) : (
                  <div className="text-center space-y-6">
                    <div className={`${theme.bg} rounded-xl p-8 border ${theme.secondary}`}>
                      <div className="text-6xl mb-4">
                        {currentStepData.type === "切菜" && "🔪"}
                        {currentStepData.type === "调味" && "🧂"}
                        {currentStepData.type === "火候" && "🔥"}
                        {currentStepData.type === "装盘" && "🍽️"}
                      </div>
                      
                      <h3 className={`text-xl font-bold ${theme.accent} mb-2`}>
                        准备开始 {currentStepData.type}
                      </h3>
                      
                      <p className="text-gray-300 mb-4">
                        {currentStepData.instruction}
                      </p>
                      
                      <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="text-gray-400">游戏类型</div>
                          <div className="font-semibold text-white capitalize">
                            {currentStepData.gameType === "timing" && "精确时机"}
                            {currentStepData.gameType === "rhythm" && "节拍控制"}
                            {currentStepData.gameType === "precision" && "精确控制"}
                            {currentStepData.gameType === "sequence" && "序列记忆"}
                          </div>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="text-gray-400">时间限制</div>
                          <div className="font-semibold text-white">{currentStepData.duration}秒</div>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="text-gray-400">目标分数</div>
                          <div className="font-semibold text-white">{currentStepData.targetValue}+</div>
                        </div>
                      </div>
                      
                      <Button
                        size="lg"
                        onClick={handleStartMiniGame}
                        className={`bg-gradient-to-r ${theme.primary} hover:scale-105 transition-all duration-300 w-64 h-16 text-xl font-bold shadow-2xl`}
                      >
                        <div className="flex items-center gap-3">
                          <Zap className="w-6 h-6" />
                          <span>开始 {currentStepData.type}</span>
                        </div>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        )}

        {/* 已完成步骤的结果展示 */}
        {stepResults.length > 0 && !gameCompleted && (
          <div className="mb-6">
            <Card className="bg-black/40 backdrop-blur-md border-gray-700/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-cyan-400">
                  <Award className="w-5 h-5" />
                  已完成步骤
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stepResults.map((score, index) => {
                    const step = enhancedRecipe.steps[index];
                    const stepTheme = getStepTheme(step.type);
                    
                    return (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4 relative overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-r ${stepTheme.primary} opacity-5`}></div>
                        
                        <div className="relative flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${stepTheme.primary}`}>
                              {getStepIcon(step.type)}
                            </div>
                            <div>
                              <div className="font-semibold text-white">{step.type}</div>
                              <div className="text-xs text-gray-400">{step.gameType}</div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className={`text-2xl font-bold ${getScoreColor(score)}`}>
                              {Math.round(score)}
                            </div>
                            <div className="text-xs text-gray-400">/ 100</div>
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <Progress value={score} className="h-2" />
                        </div>
                        
                        <div className="mt-2 text-center">
                          {score >= 95 && <Badge className="bg-yellow-600/60 text-yellow-200 text-xs">完美!</Badge>}
                          {score >= 85 && score < 95 && <Badge className="bg-green-600/60 text-green-200 text-xs">优秀</Badge>}
                          {score >= 70 && score < 85 && <Badge className="bg-blue-600/60 text-blue-200 text-xs">良好</Badge>}
                          {score >= 60 && score < 70 && <Badge className="bg-orange-600/60 text-orange-200 text-xs">及格</Badge>}
                          {score < 60 && <Badge className="bg-red-600/60 text-red-200 text-xs">需改进</Badge>}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* 当前平均分 */}
                <div className="mt-6 text-center">
                  <div className="bg-gray-800/50 rounded-lg p-4 inline-block">
                    <div className="text-sm text-gray-400 mb-1">当前平均分</div>
                    <div className={`text-3xl font-bold ${getScoreColor(stepResults.reduce((a, b) => a + b, 0) / stepResults.length)}`}>
                      {Math.round(stepResults.reduce((a, b) => a + b, 0) / stepResults.length)}/100
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 底部控制栏 */}
        {!gameCompleted && (
          <footer className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => window.location.href = '/'}
              className="border-gray-600 text-gray-400 hover:text-white hover:border-gray-400"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回菜单
            </Button>
            
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <Timer className="w-4 h-4" />
                <span>{formatTime(cookingTime)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Target className="w-4 h-4" />
                <span>目标时间: {formatTime(enhancedRecipe.cookingTime)}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-cyan-400 border-cyan-500/50">
                步骤 {currentStep + 1}/{enhancedRecipe.steps.length}
              </Badge>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
