import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Star, 
  Zap, 
  Award, 
  Target, 
  Clock,
  Brain,
  Cpu,
  Sparkles
} from "lucide-react";

interface QualityPredictionPanelProps {
  stepScores: number[];
  currentStep: number;
  totalSteps: number;
  timeElapsed: number;
  targetTime: number;
  playerBonus: any;
}

export default function QualityPredictionPanel({
  stepScores,
  currentStep,
  totalSteps,
  timeElapsed,
  targetTime,
  playerBonus
}: QualityPredictionPanelProps) {
  const [currentQuality, setCurrentQuality] = useState(0);
  const [projectedQuality, setProjectedQuality] = useState(0);
  const [qualityTrend, setQualityTrend] = useState<'up' | 'down' | 'stable'>('stable');

  useEffect(() => {
    // 计算当前品质
    if (stepScores.length > 0) {
      const avgScore = stepScores.reduce((sum, score) => sum + score, 0) / stepScores.length;
      const timeBonus = calculateTimeBonus(timeElapsed, targetTime);
      const bonusMultiplier = 1 + (playerBonus?.quality || 0) / 100;
      
      const quality = Math.min(100, (avgScore * 0.7 + timeBonus * 0.3) * bonusMultiplier);
      setCurrentQuality(quality);

      // 预测最终品质
      const remainingSteps = totalSteps - currentStep;
      const projectedAvg = remainingSteps > 0 ? 
        (avgScore * stepScores.length + 75 * remainingSteps) / totalSteps : avgScore;
      
      const projectedFinal = Math.min(100, (projectedAvg * 0.7 + timeBonus * 0.3) * bonusMultiplier);
      setProjectedQuality(projectedFinal);

      // 计算趋势
      if (stepScores.length >= 2) {
        const recent = stepScores.slice(-2);
        if (recent[1] > recent[0] + 5) setQualityTrend('up');
        else if (recent[1] < recent[0] - 5) setQualityTrend('down');
        else setQualityTrend('stable');
      }
    }
  }, [stepScores, currentStep, totalSteps, timeElapsed, targetTime, playerBonus]);

  const calculateTimeBonus = (elapsed: number, target: number) => {
    if (elapsed <= target * 0.8) return 100;
    if (elapsed <= target) return 80 + (target - elapsed) / (target * 0.2) * 20;
    if (elapsed <= target * 1.5) return Math.max(0, 80 - (elapsed - target) / (target * 0.5) * 80);
    return 0;
  };

  const getQualityGrade = (score: number) => {
    if (score >= 98) return { grade: "SSS", color: "text-yellow-400", bg: "bg-yellow-500/20" };
    if (score >= 93) return { grade: "SS", color: "text-orange-400", bg: "bg-orange-500/20" };
    if (score >= 85) return { grade: "S", color: "text-purple-400", bg: "bg-purple-500/20" };
    if (score >= 75) return { grade: "A", color: "text-blue-400", bg: "bg-blue-500/20" };
    if (score >= 65) return { grade: "B", color: "text-green-400", bg: "bg-green-500/20" };
    if (score >= 50) return { grade: "C", color: "text-yellow-600", bg: "bg-yellow-600/20" };
    if (score >= 30) return { grade: "D", color: "text-orange-600", bg: "bg-orange-600/20" };
    return { grade: "F", color: "text-red-400", bg: "bg-red-500/20" };
  };

  const currentGrade = getQualityGrade(currentQuality);
  const projectedGrade = getQualityGrade(projectedQuality);
  const timeBonus = calculateTimeBonus(timeElapsed, targetTime);

  const getTrendIcon = () => {
    switch (qualityTrend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
      default: return <Target className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <Card className="bg-gray-900/50 border-cyan-500/30">
      <CardHeader className="pb-3">
        <CardTitle className="text-cyan-400 flex items-center gap-2 text-lg">
          <Brain className="w-5 h-5" />
          实时品质分析
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 当前品质 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">当前品质</span>
            <div className="flex items-center gap-2">
              {getTrendIcon()}
              <Badge className={`${currentGrade.bg} ${currentGrade.color} border-0`}>
                {currentGrade.grade}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`text-2xl font-bold ${currentGrade.color}`}>
              {currentQuality.toFixed(1)}
            </div>
            <div className="flex-1">
              <Progress 
                value={currentQuality} 
                className="h-3 bg-gray-700"
              />
            </div>
          </div>
        </div>

        {/* 预测品质 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">预测最终品质</span>
            <Badge className={`${projectedGrade.bg} ${projectedGrade.color} border-0`}>
              {projectedGrade.grade}
            </Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`text-xl font-medium ${projectedGrade.color}`}>
              {projectedQuality.toFixed(1)}
            </div>
            <div className="flex-1">
              <Progress 
                value={projectedQuality} 
                className="h-2 bg-gray-700"
              />
            </div>
          </div>
        </div>

        {/* 步骤进度 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">烹饪进度</span>
            <span className="text-sm text-white">{currentStep}/{totalSteps}</span>
          </div>
          <Progress 
            value={(currentStep / totalSteps) * 100} 
            className="h-2 bg-gray-700"
          />
        </div>

        {/* 时间奖励 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400 flex items-center gap-1">
              <Clock className="w-4 h-4" />
              时间奖励
            </span>
            <span className={`text-sm font-medium ${
              timeBonus >= 80 ? 'text-green-400' : 
              timeBonus >= 50 ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {timeBonus.toFixed(0)}%
            </span>
          </div>
          <Progress 
            value={timeBonus} 
            className="h-2 bg-gray-700"
          />
        </div>

        {/* 玩家加成 */}
        {playerBonus && (
          <div className="space-y-3 pt-2 border-t border-gray-700">
            <h4 className="text-sm font-medium text-purple-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              当前加成
            </h4>
            
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="text-blue-400 font-medium">+{playerBonus.accuracy || 0}%</div>
                <div className="text-gray-400">精确度</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-medium">+{playerBonus.speed || 0}%</div>
                <div className="text-gray-400">速度</div>
              </div>
              <div className="text-center">
                <div className="text-purple-400 font-medium">+{playerBonus.quality || 0}%</div>
                <div className="text-gray-400">品质</div>
              </div>
            </div>
          </div>
        )}

        {/* 步骤得分历史 */}
        {stepScores.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-gray-700">
            <h4 className="text-sm font-medium text-yellow-400 flex items-center gap-2">
              <Star className="w-4 h-4" />
              步骤得分
            </h4>
            
            <div className="flex gap-1">
              {stepScores.map((score, index) => (
                <div
                  key={index}
                  className={`flex-1 h-8 rounded flex items-center justify-center text-xs font-medium ${
                    score >= 95 ? 'bg-yellow-500/30 text-yellow-400' :
                    score >= 85 ? 'bg-purple-500/30 text-purple-400' :
                    score >= 75 ? 'bg-blue-500/30 text-blue-400' :
                    score >= 60 ? 'bg-green-500/30 text-green-400' :
                    'bg-red-500/30 text-red-400'
                  }`}
                >
                  {score.toFixed(0)}
                </div>
              ))}
              
              {/* 未完成的步骤 */}
              {Array.from({ length: totalSteps - stepScores.length }).map((_, index) => (
                <div
                  key={`pending-${index}`}
                  className="flex-1 h-8 rounded border border-gray-600 border-dashed flex items-center justify-center"
                >
                  <span className="text-gray-500 text-xs">?</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 品质提升建议 */}
        <div className="space-y-2 pt-2 border-t border-gray-700">
          <h4 className="text-sm font-medium text-cyan-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            实时建议
          </h4>
          
          <div className="space-y-1 text-xs text-gray-300">
            {currentQuality < 60 && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span>注意操作精度，保持稳定的节奏</span>
              </div>
            )}
            
            {timeBonus < 50 && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span>时间紧迫，加快操作速度</span>
              </div>
            )}
            
            {qualityTrend === 'down' && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span>品质下降，专注于下一步操作</span>
              </div>
            )}
            
            {currentQuality >= 85 && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>表现优秀！保持当前水准</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}