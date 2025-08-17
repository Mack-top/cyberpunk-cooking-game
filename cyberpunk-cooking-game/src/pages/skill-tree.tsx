import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Zap, 
  Target, 
  Star, 
  Lock, 
  ArrowUp, 
  TrendingUp,
  Award,
  Sparkles,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { 
  SKILL_TREE, 
  SKILL_CATEGORIES,
  getSkillTreeLayout,
  canLearnSkill,
  calculateSkillEffects,
  calculateUpgradeCost,
  getRecommendedSkillPath
} from "@/data/skill-tree";
import type { Skill } from "@/data/skill-tree";

interface SkillTreePageProps {
  onBack?: () => void;
}

export function SkillTreePage({ onBack }: SkillTreePageProps) {
  const [playerLevel, setPlayerLevel] = useState(10);
  const [playerExp, setPlayerExp] = useState(2500);
  const [playerCredits, setPlayerCredits] = useState(8000);
  const [learnedSkills, setLearnedSkills] = useState<Skill[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [playstyle, setPlaystyle] = useState<"速度" | "精确" | "品质" | "平衡">("平衡");

  // 初始化一些已学技能
  useEffect(() => {
    const initialSkills = SKILL_TREE.filter(skill => skill.tier === 1).map(skill => ({
      ...skill,
      currentLevel: Math.floor(Math.random() * 3) + 1
    }));
    setLearnedSkills(initialSkills);
  }, []);

  const skillTreeLayout = getSkillTreeLayout();
  const totalEffects = calculateSkillEffects(learnedSkills);
  const recommendedPath = getRecommendedSkillPath(playerLevel, playstyle);

  // 获取技能分类颜色
  const getCategoryColor = (category: string) => {
    return SKILL_CATEGORIES[category as keyof typeof SKILL_CATEGORIES]?.color || "#6B7280";
  };

  // 学习或升级技能
  const upgradeSkill = (skill: Skill) => {
    const { canLearn } = canLearnSkill(skill, learnedSkills, playerLevel);
    if (!canLearn) return;

    const cost = calculateUpgradeCost(skill, skill.currentLevel + 1);
    if (playerExp >= cost.exp && playerCredits >= cost.credits) {
      setPlayerExp(playerExp - cost.exp);
      setPlayerCredits(playerCredits - cost.credits);
      
      setLearnedSkills(prev => {
        const existing = prev.find(s => s.id === skill.id);
        if (existing) {
          return prev.map(s => 
            s.id === skill.id 
              ? { ...s, currentLevel: s.currentLevel + 1 }
              : s
          );
        } else {
          return [...prev, { ...skill, currentLevel: 1 }];
        }
      });
    }
  };

  // 检查技能是否已学习
  const getLearnedSkill = (skillId: string) => {
    return learnedSkills.find(s => s.id === skillId);
  };

  // 检查前置技能连线
  const hasPrerequisiteConnection = (skill: Skill) => {
    return skill.prerequisites.every(prereqId => {
      const prereq = getLearnedSkill(prereqId);
      return prereq && prereq.currentLevel > 0;
    });
  };

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* 标题栏 */}
      <header className="mb-6 relative">
        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Brain className="w-8 h-8 text-cyan-400 animate-pulse" />
                  <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
                </div>
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent text-2xl">
                  赛博厨师技能树
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-blue-600/20 rounded-lg px-4 py-2 border border-blue-500/30">
                  <div className="text-sm text-blue-300">等级</div>
                  <div className="text-xl font-bold text-blue-400">{playerLevel}</div>
                </div>
                <div className="bg-green-600/20 rounded-lg px-4 py-2 border border-green-500/30">
                  <div className="text-sm text-green-300">经验值</div>
                  <div className="text-xl font-bold text-green-400">{playerExp.toLocaleString()}</div>
                </div>
                <div className="bg-yellow-600/20 rounded-lg px-4 py-2 border border-yellow-500/30">
                  <div className="text-sm text-yellow-300">信用点</div>
                  <div className="text-xl font-bold text-yellow-400">{playerCredits.toLocaleString()}</div>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧：技能树 */}
        <div className="lg:col-span-3">
          <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 mb-6">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                技能发展路径
              </CardTitle>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">推荐路线:</span>
                <select
                  value={playstyle}
                  onChange={(e) => setPlaystyle(e.target.value as any)}
                  className="bg-gray-800/50 border border-gray-600/50 rounded px-3 py-1 text-sm text-gray-100"
                >
                  <option value="平衡">平衡发展</option>
                  <option value="速度">速度专精</option>
                  <option value="精确">精确专精</option>
                  <option value="品质">品质专精</option>
                </select>
              </div>
            </CardHeader>
          </Card>

          {/* 技能树层级展示 */}
          <div className="space-y-8">
            {Object.entries(skillTreeLayout).map(([tier, skills]) => (
              <div key={tier} className="relative">
                {/* 层级标题 */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold">
                    {tier}
                  </div>
                  <h3 className="text-xl font-bold text-gray-300">
                    第{tier}层 - {skills[0]?.category}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                </div>

                {/* 技能卡片 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skills.map((skill) => {
                    const learnedSkill = getLearnedSkill(skill.id);
                    const currentLevel = learnedSkill?.currentLevel || 0;
                    const { canLearn, reason } = canLearnSkill(skill, learnedSkills, playerLevel);
                    const isRecommended = recommendedPath.includes(skill.id);
                    const hasConnection = hasPrerequisiteConnection(skill);
                    const upgradeCost = calculateUpgradeCost(skill, currentLevel + 1);

                    return (
                      <Card 
                        key={skill.id}
                        className={`relative cursor-pointer transition-all duration-300 ${
                          currentLevel > 0 
                            ? 'bg-black/60 border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                            : canLearn
                            ? 'bg-black/40 border-cyan-500/30 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                            : 'bg-black/20 border-gray-700/30'
                        } ${isRecommended ? 'ring-2 ring-yellow-400/50' : ''}`}
                        onClick={() => setSelectedSkill(skill)}
                      >
                        {/* 推荐标记 */}
                        {isRecommended && (
                          <div className="absolute -top-2 -right-2 bg-yellow-500 rounded-full w-6 h-6 flex items-center justify-center">
                            <Star className="w-3 h-3 text-yellow-900" />
                          </div>
                        )}

                        {/* 连接线指示 */}
                        {skill.prerequisites.length > 0 && (
                          <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 w-1 h-4 ${
                            hasConnection ? 'bg-green-400' : 'bg-gray-600'
                          }`}></div>
                        )}

                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{skill.icon}</span>
                              <div>
                                <CardTitle className={`text-lg ${
                                  currentLevel > 0 ? 'text-green-400' : 
                                  canLearn ? 'text-cyan-400' : 'text-gray-500'
                                }`}>
                                  {skill.name}
                                </CardTitle>
                                <div className="text-xs text-gray-400 mt-1">
                                  {skill.category}
                                </div>
                              </div>
                            </div>
                            
                            {currentLevel > 0 ? (
                              <CheckCircle className="w-5 h-5 text-green-400" />
                            ) : !canLearn ? (
                              <Lock className="w-5 h-5 text-gray-500" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-cyan-400" />
                            )}
                          </div>
                        </CardHeader>

                        <CardContent>
                          <div className="space-y-3">
                            {/* 等级进度 */}
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-400">
                                等级 {currentLevel}/{skill.maxLevel}
                              </span>
                              {currentLevel > 0 && (
                                <Badge className="bg-green-600/30 text-green-300 text-xs">
                                  已学习
                                </Badge>
                              )}
                            </div>

                            {currentLevel > 0 && (
                              <Progress 
                                value={(currentLevel / skill.maxLevel) * 100} 
                                className="h-2"
                              />
                            )}

                            {/* 技能描述 */}
                            <p className="text-sm text-gray-300 leading-relaxed">
                              {skill.description}
                            </p>

                            {/* 赛博特色 */}
                            <div className="bg-cyan-600/20 rounded-lg p-2 border border-cyan-500/30">
                              <div className="text-xs text-cyan-300 mb-1">赛博特色</div>
                              <p className="text-xs text-cyan-200">{skill.cyberpunkTwist}</p>
                            </div>

                            {/* 属性加成 */}
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              {skill.effects.accuracy && (
                                <div className="bg-red-600/20 rounded px-2 py-1 text-center">
                                  <Target className="w-3 h-3 mx-auto mb-1 text-red-400" />
                                  <div className="text-red-400">+{skill.effects.accuracy * (currentLevel || 1)}</div>
                                </div>
                              )}
                              {skill.effects.speed && (
                                <div className="bg-yellow-600/20 rounded px-2 py-1 text-center">
                                  <Zap className="w-3 h-3 mx-auto mb-1 text-yellow-400" />
                                  <div className="text-yellow-400">+{skill.effects.speed * (currentLevel || 1)}</div>
                                </div>
                              )}
                              {skill.effects.quality && (
                                <div className="bg-green-600/20 rounded px-2 py-1 text-center">
                                  <Star className="w-3 h-3 mx-auto mb-1 text-green-400" />
                                  <div className="text-green-400">+{skill.effects.quality * (currentLevel || 1)}</div>
                                </div>
                              )}
                            </div>

                            {/* 升级按钮 */}
                            {canLearn && currentLevel < skill.maxLevel && (
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  upgradeSkill(skill);
                                }}
                                className="w-full bg-cyan-600/80 hover:bg-cyan-600 text-cyan-100"
                                disabled={playerExp < upgradeCost.exp || playerCredits < upgradeCost.credits}
                              >
                                <ArrowUp className="w-4 h-4 mr-1" />
                                {currentLevel === 0 ? '学习' : '升级'} 
                                ({upgradeCost.exp} EXP, {upgradeCost.credits} 信用点)
                              </Button>
                            )}

                            {/* 无法学习原因 */}
                            {!canLearn && (
                              <div className="text-xs text-red-400 text-center p-2 bg-red-600/20 rounded border border-red-500/30">
                                {reason}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：属性面板和详情 */}
        <div className="space-y-6">
          {/* 总属性加成 */}
          <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center gap-2">
                <Award className="w-5 h-5" />
                技能加成总览
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-gray-300">精确度</span>
                  </div>
                  <span className="text-red-400 font-bold">+{totalEffects.accuracy}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-300">速度</span>
                  </div>
                  <span className="text-yellow-400 font-bold">+{totalEffects.speed}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-300">品质</span>
                  </div>
                  <span className="text-green-400 font-bold">+{totalEffects.quality}</span>
                </div>

                <div className="pt-3 border-t border-gray-700/50">
                  <div className="text-sm text-gray-400 mb-2">已学技能数量</div>
                  <div className="text-2xl font-bold text-cyan-400">
                    {learnedSkills.filter(s => s.currentLevel > 0).length} / {SKILL_TREE.length}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 推荐技能路径 */}
          <Card className="bg-black/40 backdrop-blur-md border-yellow-500/30">
            <CardHeader>
              <CardTitle className="text-yellow-400 flex items-center gap-2">
                <Star className="w-5 h-5" />
                推荐学习路径
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recommendedPath.slice(0, 5).map((skillId, index) => {
                  const skill = SKILL_TREE.find(s => s.id === skillId);
                  const learned = getLearnedSkill(skillId);
                  
                  return skill ? (
                    <div 
                      key={skillId}
                      className={`flex items-center gap-2 p-2 rounded ${
                        learned?.currentLevel ? 'bg-green-600/20' : 'bg-yellow-600/20'
                      }`}
                    >
                      <span className="text-lg">{skill.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-200">{skill.name}</div>
                        <div className="text-xs text-gray-400">{skill.category}</div>
                      </div>
                      {learned?.currentLevel ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-xs font-bold text-yellow-900">
                          {index + 1}
                        </div>
                      )}
                    </div>
                  ) : null;
                })}
              </div>
            </CardContent>
          </Card>

          {/* 选中技能详情 */}
          {selectedSkill && (
            <Card className="bg-black/40 backdrop-blur-md border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center gap-2">
                  <span className="text-2xl">{selectedSkill.icon}</span>
                  {selectedSkill.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-200 mb-2">技能描述</h4>
                    <p className="text-sm text-gray-300">{selectedSkill.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-gray-200 mb-2">赛博特色</h4>
                    <p className="text-sm text-cyan-300">{selectedSkill.cyberpunkTwist}</p>
                  </div>

                  {selectedSkill.effects.specialEffect && (
                    <div className="bg-purple-600/20 rounded-lg p-3 border border-purple-500/30">
                      <h4 className="font-bold text-purple-300 mb-1">特殊效果</h4>
                      <p className="text-sm text-purple-200">{selectedSkill.effects.specialEffect}</p>
                    </div>
                  )}

                  {selectedSkill.prerequisites.length > 0 && (
                    <div>
                      <h4 className="font-bold text-gray-200 mb-2">前置技能</h4>
                      <div className="space-y-1">
                        {selectedSkill.prerequisites.map(prereqId => {
                          const prereq = SKILL_TREE.find(s => s.id === prereqId);
                          const learned = getLearnedSkill(prereqId);
                          
                          return prereq ? (
                            <div key={prereqId} className="flex items-center gap-2 text-sm">
                              <span>{prereq.icon}</span>
                              <span className={learned?.currentLevel ? 'text-green-400' : 'text-red-400'}>
                                {prereq.name}
                              </span>
                              {learned?.currentLevel ? (
                                <CheckCircle className="w-3 h-3 text-green-400" />
                              ) : (
                                <Lock className="w-3 h-3 text-red-400" />
                              )}
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}