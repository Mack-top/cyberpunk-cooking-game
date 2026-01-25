import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/shared/ui/button";
import { Progress } from "@/shared/ui/progress";
import { Badge } from "@/shared/ui/badge";
import {
  Scissors,
  Droplets,
  Thermometer,
  Utensils,
  Target,
  Zap,
  Timer,
  Music,
  MousePointer,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { EnhancedCuttingGame } from "./enhanced-cutting-game";

interface MiniGameProps {
  type: "timing" | "rhythm" | "precision" | "sequence";
  difficulty: number;
  duration: number;
  onComplete: (score: number) => void;
  onStart: () => void;
  stepType: string;
}

// 精确时机游戏（切菜）
const TimingGame: React.FC<MiniGameProps> = ({ difficulty, duration, onComplete, onStart, stepType }) => {
  // 根据步骤类型设置合适的时间
  const getStepDuration = (stepType: string) => {
    switch (stepType) {
      case 'cutting': return 30; // 切菜30
      case 'seasoning': return 45; // 调味45
      case 'cooking': return 60; // 火0
      case 'plating': return 30; // 装盘30
      default: return 30;
    }
  };

  const actualDuration = getStepDuration(stepType);
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [targetZone, setTargetZone] = useState({ start: 45, end: 55 });
  const [speed, setSpeed] = useState(1);
  const [hits, setHits] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(actualDuration);
  const [slashEffects, setSlashEffects] = useState<Array<{ id: number, x: number, y: number, angle: number }>>([]);
  const [vegetables, setVegetables] = useState<Array<{ id: number, x: number, y: number, cut: boolean, type: string }>>([]);

  useEffect(() => {
    // 根据难度调整参数
    const zoneSize = Math.max(5, 15 - difficulty * 2);
    const gameSpeed = 0.5 + difficulty * 0.3;
    setTargetZone({
      start: 50 - zoneSize / 2,
      end: 50 + zoneSize / 2
    });
    setSpeed(gameSpeed);
  }, [difficulty]);

  // 倒计时逻辑
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + speed;
        if (newProgress >= 100) {
          return 0; // 重置进度
        }
        return newProgress;
      });
    }, 50);


    // 检查是否提前完成
    if (hits >= 15) { // 设定完成阈值
      setIsActive(false);
      onComplete(100); // 提前完成满分
    }

    const timer = setTimeout(() => {
      // 时间到，计算分数
      setIsActive(false);
      const finalScore = Math.round((hits / Math.max(totalAttempts, 1)) * 100);
      onComplete(Math.min(finalScore, 100));
    }, timeLeft * 1000); // 使用实际剩余时间

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [isActive, speed, duration, hits, totalAttempts, onComplete]);

  const handleClick = () => {
    if (!isActive) {
      setIsActive(true);
      onStart();
      return;
    }

    setTotalAttempts(prev => prev + 1);

    setTotalAttempts(prev => prev + 1);

    // 计算完美区域范围
    const zoneWidth = targetZone.end - targetZone.start;
    const perfectStart = targetZone.start + zoneWidth * 0.4;
    const perfectEnd = targetZone.end - zoneWidth * 0.4;

    if (progress >= perfectStart && progress <= perfectEnd) {
      // 完美命中
      setHits(prev => prev + 3); // 完美算3次
      // 加速效果：增加进度或直接减少剩余时间
      setTimeLeft(prev => Math.max(0, prev - 2)); // 减少2秒等待
      // 如果需要更明显的“加速进入下一阶段”，可以在这里处理
    } else if (progress >= targetZone.start && progress <= targetZone.end) {
      // 普通命中
      setHits(prev => prev + 1);
    }
  };

  const accuracy = totalAttempts > 0 ? Math.round((hits / totalAttempts) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Scissors className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold text-cyan-400">精确切割</h3>
        </div>
        <p className="text-gray-400 mb-2">在指示器进入绿色区域时点击，黄色区域完美加速</p>
        <div className="text-2xl font-mono text-yellow-400 font-bold mb-4">
          ⏱️ {timeLeft}s
        </div>
      </div>

      {/* 进度条和目标区域 */}
      <div className="relative">
        <div className="h-12 bg-gray-800 rounded-xl overflow-hidden relative border-2 border-gray-700">
          {/* 目标区域 (绿色 - 成功) */}
          <div
            className="absolute h-full bg-green-500/30 border-x-2 border-green-500/50"
            style={{
              left: `${targetZone.start}%`,
              width: `${targetZone.end - targetZone.start}%`
            }}
          />

          {/* 完美区域 (黄色 - 完美) - 位于目标区域中心 */}
          <div
            className="absolute h-full bg-yellow-400/40 border-x-2 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]"
            style={{
              left: `${targetZone.start + (targetZone.end - targetZone.start) * 0.4}%`,
              width: `${(targetZone.end - targetZone.start) * 0.2}%`
            }}
          />

          {/* 进度指示器 */}
          <div
            className="absolute w-1 h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-10"
            style={{ left: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between text-xs font-bold mt-2">
          <span className="text-gray-500">0%</span>
          <div className="flex gap-4">
            <span className="text-green-500">成功区域 (+1)</span>
            <span className="text-yellow-400">🔥 完美 (+3 & 加速)</span>
          </div>
          <span className="text-gray-500">100%</span>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="text-lg font-bold text-cyan-400">{hits}</div>
          <div className="text-xs text-gray-400">成功次数</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="text-lg font-bold text-yellow-400">{totalAttempts}</div>
          <div className="text-xs text-gray-400">总尝试</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="text-lg font-bold text-green-400">{accuracy}%</div>
          <div className="text-xs text-gray-400">准确率</div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="text-center">
        <Button
          size="lg"
          onClick={handleClick}
          className={`w-48 h-16 text-xl font-bold transition-all duration-200 ${isActive
            ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 animate-pulse"
            : "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
            }`}
        >
          {isActive ? (
            <div className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              <span>精确切割</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Scissors className="w-6 h-6" />
              <span>开始切割</span>
            </div>
          )}
        </Button>
      </div>
    </div>
  );
};

// 节拍游戏（调味）
const RhythmGame: React.FC<MiniGameProps> = ({ difficulty, duration, onComplete, onStart, stepType }) => {
  // 根据步骤类型设置合适的时间
  const getStepDuration = (stepType: string) => {
    switch (stepType) {
      case 'cutting': return 30; // 切菜30
      case 'seasoning': return 45; // 调味45
      case 'cooking': return 60; // 火0
      case 'plating': return 30; // 装盘30
      default: return 45;
    }
  };

  const actualDuration = getStepDuration(stepType);
  const [beats, setBeats] = useState<Array<{ id: number; time: number; hit: boolean }>>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [score, setScore] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [bpm] = useState(60 + difficulty * 20); // 根据难度调整节拍速度

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => prev + 100);
    }, 100);

    // 生成节拍
    const beatInterval = setInterval(() => {
      setBeats(prev => [...prev, {
        id: Date.now(),
        time: currentTime + 3000, // 3秒后到达
        hit: false
      }]);
    }, (60 / bpm) * 1000);

    const timer = setTimeout(() => {
      setIsActive(false);
      clearInterval(beatInterval);
      onComplete(Math.round((score / Math.max(beats.length, 1)) * 100));
    }, actualDuration * 1000);

    return () => {
      clearInterval(interval);
      clearInterval(beatInterval);
      clearTimeout(timer);
    };
  }, [isActive, currentTime, bpm, duration, score, beats.length, onComplete]);

  const handleBeatHit = () => {
    if (!isActive) {
      setIsActive(true);
      onStart();
      return;
    }

    // 检查是否有节拍在击打区域内
    const hitZone = 100; // 允许的误差范
    const targetTime = currentTime;

    setBeats(prev => prev.map(beat => {
      if (!beat.hit && Math.abs(beat.time - targetTime) <= hitZone) {
        setScore(s => s + 1);
        return { ...beat, hit: true };
      }
      return beat;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Droplets className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl font-bold text-yellow-400">节拍调味</h3>
        </div>
        <p className="text-gray-400 mb-4">跟随节拍添加调料，掌握完美的调味时机</p>
      </div>

      {/* 节拍轨道 */}
      <div className="relative h-24 bg-gray-800/50 rounded-lg overflow-hidden">
        {/* 击打*/}
        <div className="absolute left-1/2 top-0 w-1 h-full bg-yellow-400 shadow-glow z-10" />

        {/* 节拍*/}
        {beats.map(beat => {
          const position = ((currentTime - beat.time + 3000) / 3000) * 100;
          if (position < -10 || position > 110) return null;

          return (
            <div
              key={beat.id}
              className={`absolute w-6 h-6 rounded-full top-1/2 transform -translate-y-1/2 transition-all duration-100 ${beat.hit
                ? 'bg-green-400 scale-125'
                : 'bg-yellow-400 animate-pulse'
                }`}
              style={{ left: `${position}%` }}
            />
          );
        })}

        {/* 击打区域指示 */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-yellow-400/50 rounded-full" />
      </div>

      {/* 节拍指示*/}
      <div className="text-center">
        <div className="text-2xl font-bold text-yellow-400 mb-2">
          BPM: {bpm}
        </div>
        <div className="text-lg text-gray-300">
          得分: {score} / {beats.length}
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="text-center">
        <Button
          size="lg"
          onClick={handleBeatHit}
          className={`w-48 h-16 text-xl font-bold transition-all duration-200 ${isActive
            ? "bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700"
            : "bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700"
            }`}
        >
          {isActive ? (
            <div className="flex items-center gap-2">
              <Music className="w-6 h-6" />
              <span>跟随节拍</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Droplets className="w-6 h-6" />
              <span>开始调</span>
            </div>
          )}
        </Button>
      </div>
    </div>
  );
};

// 精确控制游戏（火候）
const PrecisionGame: React.FC<MiniGameProps> = ({ difficulty, duration, onComplete, onStart, stepType }) => {
  // 根据步骤类型设置合适的时间
  const getStepDuration = (stepType: string) => {
    switch (stepType) {
      case 'cutting': return 30; // 切菜30
      case 'seasoning': return 45; // 调味45
      case 'cooking': return 60; // 火0
      case 'plating': return 30; // 装盘30
      default: return 60;
    }
  };

  const actualDuration = getStepDuration(stepType);
  const [temperature, setTemperature] = useState(50);
  const [targetTemp, setTargetTemp] = useState(75);
  const [isActive, setIsActive] = useState(false);
  const [stability, setStability] = useState(100);
  const [timeInZone, setTimeInZone] = useState(0);

  const tolerance = Math.max(3, 10 - difficulty);
  const requiredTime = actualDuration * 0.7; // 需要在目标区域保持70%的时

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      // 温度自然波动
      setTemperature(prev => {
        const fluctuation = (Math.random() - 0.5) * (difficulty + 1);
        return Math.max(0, Math.min(100, prev + fluctuation));
      });

      // 检查是否在目标区域
      if (Math.abs(temperature - targetTemp) <= tolerance) {
        setTimeInZone(prev => prev + 0.1);
      }

      // 计算稳定
      setStability(prev => {
        const inZone = Math.abs(temperature - targetTemp) <= tolerance;
        return Math.max(0, Math.min(100, prev + (inZone ? 1 : -2)));
      });
    }, 100);

    const timer = setTimeout(() => {
      setIsActive(false);
      const finalScore = Math.round((timeInZone / requiredTime) * 100);
      onComplete(Math.min(100, finalScore));
    }, actualDuration * 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [isActive, temperature, targetTemp, tolerance, duration, requiredTime, timeInZone, difficulty, onComplete]);

  const adjustTemperature = (delta: number) => {
    if (!isActive) {
      setIsActive(true);
      onStart();
      return;
    }

    setTemperature(prev => Math.max(0, Math.min(100, prev + delta)));
  };

  const isInZone = Math.abs(temperature - targetTemp) <= tolerance;
  const progress = (timeInZone / requiredTime) * 100;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Thermometer className="w-6 h-6 text-red-400" />
          <h3 className="text-xl font-bold text-red-400">温度控制</h3>
        </div>
        <p className="text-gray-400 mb-4">保持温度在目标范围内，维持稳定的火</p>
      </div>

      {/* 温度*/}
      <div className="relative">
        <div className="h-64 w-12 bg-gray-800 rounded-full mx-auto relative overflow-hidden">
          {/* 目标区域 */}
          <div
            className="absolute w-full bg-green-500/40 border-y-2 border-green-400"
            style={{
              bottom: `${targetTemp - tolerance}%`,
              height: `${tolerance * 2}%`
            }}
          />

          {/* 当前温度 */}
          <div
            className={`absolute w-full transition-all duration-300 ${isInZone ? 'bg-green-400' : 'bg-red-400'
              }`}
            style={{
              bottom: '0%',
              height: `${temperature}%`
            }}
          />

          {/* 目标*/}
          <div
            className="absolute w-full h-1 bg-yellow-400"
            style={{ bottom: `${targetTemp}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>0°</span>
          <span className="text-yellow-400">目标: {targetTemp}°</span>
          <span>100°</span>
        </div>
      </div>

      {/* 状态显*/}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className={`text-lg font-bold ${isInZone ? 'text-green-400' : 'text-red-400'}`}>
            {Math.round(temperature)}°
          </div>
          <div className="text-xs text-gray-400">当前温度</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="text-lg font-bold text-blue-400">{Math.round(stability)}%</div>
          <div className="text-xs text-gray-400">稳定</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="text-lg font-bold text-yellow-400">{Math.round(progress)}%</div>
          <div className="text-xs text-gray-400">完成</div>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex justify-center gap-4">
        <Button
          size="lg"
          onClick={() => adjustTemperature(5)}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 w-24 h-16"
        >
          <div className="flex flex-col items-center">
            <ArrowUp className="w-6 h-6" />
            <span className="text-sm">升温</span>
          </div>
        </Button>

        <Button
          size="lg"
          onClick={() => adjustTemperature(-5)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 w-24 h-16"
        >
          <div className="flex flex-col items-center">
            <ArrowDown className="w-6 h-6" />
            <span className="text-sm">降温</span>
          </div>
        </Button>
      </div>

      {!isActive && (
        <div className="text-center">
          <p className="text-sm text-gray-400">点击升温或降温按钮开始控制火</p>
        </div>
      )}
    </div>
  );
};

// 序列游戏（装盘）
const SequenceGame: React.FC<MiniGameProps> = ({ difficulty, duration, onComplete, onStart, stepType }) => {
  // 根据步骤类型设置合适的时间
  const getStepDuration = (stepType: string) => {
    switch (stepType) {
      case 'cutting': return 30; // 切菜30
      case 'seasoning': return 45; // 调味45
      case 'cooking': return 60; // 火0
      case 'plating': return 30; // 装盘30
      default: return 30;
    }
  };

  const actualDuration = getStepDuration(stepType);
  const [sequence, setSequence] = useState<string[]>([]);
  const [playerInput, setPlayerInput] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [showSequence, setShowSequence] = useState(false);
  const [score, setScore] = useState(0);

  const directions = ['up', 'down', 'left', 'right'];
  const sequenceLength = 3 + difficulty;

  useEffect(() => {
    // 生成随机序列
    const newSequence = Array.from({ length: sequenceLength }, () =>
      directions[Math.floor(Math.random() * directions.length)]
    );
    setSequence(newSequence);
  }, [difficulty, sequenceLength]);

  const startGame = () => {
    setIsActive(true);
    setShowSequence(true);
    onStart();

    // 显示序列
    setTimeout(() => {
      setShowSequence(false);
    }, 2000 + difficulty * 500);

    // 游戏超时
    setTimeout(() => {
      if (isActive) {
        const finalScore = Math.round((score / sequenceLength) * 100);
        onComplete(finalScore);
        setIsActive(false);
      }
    }, actualDuration * 1000);
  };

  const handleDirectionClick = (direction: string) => {
    if (!isActive || showSequence) return;

    const newInput = [...playerInput, direction];
    setPlayerInput(newInput);

    if (newInput[currentStep] === sequence[currentStep]) {
      setScore(prev => prev + 1);
      setCurrentStep(prev => prev + 1);

      if (newInput.length === sequence.length) {
        // 完成序列
        const finalScore = Math.round((score + 1) / sequenceLength * 100);
        onComplete(finalScore);
        setIsActive(false);
      }
    } else {
      // 错误输入
      const finalScore = Math.round((score / sequenceLength) * 100);
      onComplete(finalScore);
      setIsActive(false);
    }
  };

  const getDirectionIcon = (direction: string) => {
    switch (direction) {
      case 'up': return <ArrowUp className="w-8 h-8" />;
      case 'down': return <ArrowDown className="w-8 h-8" />;
      case 'left': return <ArrowLeft className="w-8 h-8" />;
      case 'right': return <ArrowRight className="w-8 h-8" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Utensils className="w-6 h-6 text-purple-400" />
          <h3 className="text-xl font-bold text-purple-400">艺术摆盘</h3>
        </div>
        <p className="text-gray-400 mb-4">记住摆盘顺序，按照正确的方向完成装盘</p>
      </div>

      {/* 序列显示 */}
      <div className="bg-gray-800/50 rounded-lg p-6">
        <div className="text-center mb-4">
          <h4 className="text-lg font-semibold text-purple-400">
            {showSequence ? '记住这个序列' : '按照记忆的顺序操作'}
          </h4>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          {sequence.map((direction, index) => (
            <div
              key={index}
              className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${showSequence
                ? 'border-purple-400 bg-purple-400/20 text-purple-400'
                : index < currentStep
                  ? 'border-green-400 bg-green-400/20 text-green-400'
                  : index === currentStep
                    ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400 animate-pulse'
                    : 'border-gray-600 bg-gray-600/20 text-gray-600'
                }`}
            >
              {showSequence || index < currentStep ? getDirectionIcon(direction) : '?'}
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-gray-400">
          进度: {currentStep} / {sequenceLength}
        </div>
      </div>

      {/* 方向按钮 */}
      {!showSequence && isActive && (
        <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
          <div></div>
          <Button
            size="lg"
            onClick={() => handleDirectionClick('up')}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 h-16"
          >
            <ArrowUp className="w-8 h-8" />
          </Button>
          <div></div>

          <Button
            size="lg"
            onClick={() => handleDirectionClick('left')}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 h-16"
          >
            <ArrowLeft className="w-8 h-8" />
          </Button>
          <div></div>
          <Button
            size="lg"
            onClick={() => handleDirectionClick('right')}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 h-16"
          >
            <ArrowRight className="w-8 h-8" />
          </Button>

          <div></div>
          <Button
            size="lg"
            onClick={() => handleDirectionClick('down')}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 h-16"
          >
            <ArrowDown className="w-8 h-8" />
          </Button>
          <div></div>
        </div>
      )}

      {/* 开始按*/}
      {!isActive && (
        <div className="text-center">
          <Button
            size="lg"
            onClick={startGame}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 w-48 h-16 text-xl font-bold"
          >
            <div className="flex items-center gap-2">
              <Utensils className="w-6 h-6" />
              <span>开始摆</span>
            </div>
          </Button>
        </div>
      )}
    </div>
  );
};

// 主要的微型游戏组
export const CookingMiniGame: React.FC<MiniGameProps> = (props) => {
  switch (props.type) {
    case "timing":
      return <TimingGame {...props} />;
    case "rhythm":
      return <RhythmGame {...props} />;
    case "precision":
      return <PrecisionGame {...props} />;
    case "sequence":
      return <SequenceGame {...props} />;
    default:
      return <TimingGame {...props} />;
  }
};
