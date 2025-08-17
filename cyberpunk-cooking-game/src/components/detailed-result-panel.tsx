import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Award, 
  Star, 
  TrendingUp, 
  Clock, 
  Zap, 
  Target, 
  Sparkles,
  ChefHat,
  Coins,
  Trophy,
  Gift,
  BarChart3,
  Lightbulb,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

interface DetailedResultPanelProps {
  qualityResult: any;
  rewards: any;
  onContinue: () => void;
  onRetry: () => void;
}

export default function DetailedResultPanel({
  qualityResult,
  rewards,
  onContinue,
  onRetry
}: DetailedResultPanelProps) {
  const [showDetails, setShowDetails] = useState(false);

  const getGradeInfo = (grade: string) => {
    const gradeMap = {
      "SSS": { color: "text-yellow-400", bg: "bg-yellow-500/20", title: "神话级", glow: "shadow-yellow-500/50" },
      "SS": { color: "text-orange-400", bg: "bg-orange-500/20", title: "传奇级", glow: "shadow-orange-500/50" },
      "S": { color: "text-purple-400", bg: "bg-purple-500/20", title: "大师级", glow: "shadow-purple-500/50" },
      "A": { color: "text-blue-400", bg: "bg-blue-500/20", title: "优秀", glow: "shadow-blue-500/50" },
      "B": { color: "text-green-400", bg: "bg-green-500/20", title: "良好", glow: "shadow-green-500/50" },
      "C": { color: "text-yellow-600", bg: "bg-yellow-600/20", title: "普通", glow: "shadow-yellow-600/50" },
      "D": { color: "text-orange-600", bg: "bg-orange-600/20", title: "勉强", glow: "shadow-orange-600/50" },
      "F": { color: "text-red-400", bg: "bg-red-500/20", title: "失败", glow: "shadow-red-500/50" }
    };
    return gradeMap[grade as keyof typeof gradeMap] || gradeMap["F"];
  };

  const gradeInfo = getGradeInfo(qualityResult.grade);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900/95 border-cyan-500/30">
        <CardHeader className="text-center pb-6">
          <div className={`mx-auto w-24 h-24 rounded-full ${gradeInfo.bg} ${gradeInfo.glow} shadow-2xl flex items-center justify-center mb-4`}>
            <div className={`text-4xl font-bold ${gradeInfo.color}`}>
              {qualityResult.grade}
            </div>
          </div>
          
          <CardTitle className={`text-3xl font-bold ${gradeInfo.color} mb-2`}>
            {qualityResult.title}
          </CardTitle>
          
          <div className="text-gray-400 text-lg">
            {qualityResult.description}
          </div>
          
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="text-center">
              <div className={`text-2xl font-bold ${gradeInfo.color}`}>
                {qualityResult.overallScore.toFixed(1)}
              </div>
              <div className="text-sm text-gray-400">总分</div>
            </div>
            <Separator orientation="vertical" className="h-12 bg-gray-600" />
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                +{rewards.credits}
              </div>
              <div className="text-sm text-gray-400">信用点</div>
            </div>
            <Separator orientation="vertical" className="h-12 bg-gray-600" />
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                +{rewards.experience}
              </div>
              <div className="text-sm text-gray-400">经验值</div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="metrics" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800">
              <TabsTrigger value="metrics" className="data-[state=active]:bg-cyan-500/20">
                <BarChart3 className="w-4 h-4 mr-2" />
                详细指标
              </TabsTrigger>
              <TabsTrigger value="rewards" className="data-[state=active]:bg-green-500/20">
                <Gift className="w-4 h-4 mr-2" />
                奖励详情
              </TabsTrigger>
              <TabsTrigger value="feedback" className="data-[state=active]:bg-purple-500/20">
                <Lightbulb className="w-4 h-4 mr-2" />
                反馈建议
              </TabsTrigger>
              <TabsTrigger value="achievements" className="data-[state=active]:bg-yellow-500/20">
                <Trophy className="w-4 h-4 mr-2" />
                成就进度
              </TabsTrigger>
            </TabsList>

            <TabsContent value="metrics" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 七维度评分 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      七维度评分
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(qualityResult.metrics).map(([key, value]) => {
                      const metricNames = {
                        ingredientQuality: "食材品质",
                        techniqueScore: "技法得分",
                        presentationScore: "摆盘艺术",
                        synergyBonus: "协同效应",
                        skillBonus: "技能加成",
                        timeBonus: "时间奖励",
                        creativityBonus: "创意加成"
                      };
                      
                      const score = value as number;
                      const getScoreColor = (s: number) => {
                        if (s >= 90) return "text-yellow-400";
                        if (s >= 75) return "text-purple-400";
                        if (s >= 60) return "text-blue-400";
                        if (s >= 45) return "text-green-400";
                        return "text-gray-400";
                      };

                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-300">
                              {metricNames[key as keyof typeof metricNames]}
                            </span>
                            <span className={`font-medium ${getScoreColor(score)}`}>
                              {score.toFixed(1)}
                            </span>
                          </div>
                          <Progress value={score} className="h-2 bg-gray-700" />
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* 品质分布雷达图模拟 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-purple-400 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      品质分析
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative w-full h-48 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg"></div>
                      <div className="text-center z-10">
                        <div className={`text-4xl font-bold ${gradeInfo.color} mb-2`}>
                          {qualityResult.overallScore.toFixed(0)}%
                        </div>
                        <div className="text-gray-400">综合品质</div>
                        <div className={`text-lg font-medium ${gradeInfo.color} mt-2`}>
                          {gradeInfo.title}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="rewards" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 基础奖励 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2">
                      <Coins className="w-5 h-5" />
                      基础奖励
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-500/10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Coins className="w-5 h-5 text-green-400" />
                        <span className="text-gray-300">信用点</span>
                      </div>
                      <span className="text-xl font-bold text-green-400">+{rewards.credits}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-blue-500/10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-blue-400" />
                        <span className="text-gray-300">经验值</span>
                      </div>
                      <span className="text-xl font-bold text-blue-400">+{rewards.experience}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-purple-500/10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">声望</span>
                      </div>
                      <span className="text-xl font-bold text-purple-400">+{rewards.reputation.toFixed(1)}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* 额外奖励 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-yellow-400 flex items-center gap-2">
                      <Gift className="w-5 h-5" />
                      额外奖励
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {rewards.items && rewards.items.length > 0 ? (
                      rewards.items.map((item: string, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-yellow-500/10 rounded-lg">
                          <Gift className="w-5 h-5 text-yellow-400" />
                          <span className="text-gray-300">{item}</span>
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-0 ml-auto">
                            新获得
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-400 py-8">
                        <Gift className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>本次没有额外奖励</p>
                        <p className="text-sm mt-2">提升品质等级可获得更多奖励</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 优点分析 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      表现优秀
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {qualityResult.bonuses && qualityResult.bonuses.length > 0 ? (
                      qualityResult.bonuses.map((bonus: string, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-500/10 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{bonus}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-400 py-4">
                        <p className="text-sm">继续努力，争取更好的表现！</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* 改进建议 */}
                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-orange-400 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      改进建议
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {qualityResult.recommendations && qualityResult.recommendations.length > 0 ? (
                      qualityResult.recommendations.map((rec: string, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-orange-500/10 rounded-lg">
                          <Lightbulb className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{rec}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-400 py-4">
                        <p className="text-sm">表现完美，无需改进！</p>
                      </div>
                    )}

                    {qualityResult.penalties && qualityResult.penalties.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-700">
                        <h4 className="text-red-400 text-sm font-medium mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          扣分项
                        </h4>
                        {qualityResult.penalties.map((penalty: string, index: number) => (
                          <div key={index} className="flex items-start gap-3 p-2 bg-red-500/10 rounded">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300 text-xs">{penalty}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6 mt-6">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-yellow-400 flex items-center gap-2">
                    <Trophy className="w-5 h-5" />
                    成就进度
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* 模拟成就数据 */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-yellow-400" />
                        <div>
                          <div className="font-medium text-white">完美厨师</div>
                          <div className="text-sm text-gray-400">制作10道完美品质料理</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-yellow-400">7/10</div>
                        <Progress value={70} className="w-20 h-2 bg-gray-700 mt-1" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Star className="w-6 h-6 text-blue-400" />
                        <div>
                          <div className="font-medium text-white">品质大师</div>
                          <div className="text-sm text-gray-400">平均品质达到85分</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-blue-400">82.3/85</div>
                        <Progress value={96.8} className="w-20 h-2 bg-gray-700 mt-1" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                        <div>
                          <div className="font-medium text-white">初试身手</div>
                          <div className="text-sm text-gray-400">完成第一道料理</div>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 border-0">
                        已完成
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* 操作按钮 */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-gray-700">
            <Button
              onClick={onRetry}
              variant="outline"
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <ChefHat className="w-4 h-4 mr-2" />
              再试一次
            </Button>
            <Button
              onClick={onContinue}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              继续游戏
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}