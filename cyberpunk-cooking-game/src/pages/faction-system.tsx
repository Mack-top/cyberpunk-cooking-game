import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Sword, 
  Star,
  Users,
  Award,
  Target,
  Coins,
  Heart,
  Lock,
  CheckCircle,
  AlertTriangle,
  Eye,
  Sparkles,
  Trophy,
  Gift
} from "lucide-react";

interface Faction {
  id: string;
  name: string;
  description: string;
  backstory: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  reputation: number;
  maxReputation: number;
  level: number;
  unlocked: boolean;
  requiredLevel: number;
  benefits: FactionBenefit[];
  missions: FactionMission[];
  rivals: string[];
  allies: string[];
}

interface FactionBenefit {
  id: string;
  name: string;
  description: string;
  type: "折扣" | "技能" | "装备" | "配方" | "特权";
  value: string;
  unlocked: boolean;
  requiredLevel: number;
}

interface FactionMission {
  id: string;
  name: string;
  description: string;
  objective: string;
  reward: number;
  reputationReward: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  timeLimit: number;
  completed: boolean;
  available: boolean;
}

const factions: Faction[] = [
  {
    id: "quantum-corp",
    name: "量子集团",
    description: "掌控城市核心科技的超级企业",
    backstory: "量子集团是2087年最强大的科技企业，掌握着量子计算、时空传输等尖端技术。他们相信科技能够解决一切问题，致力于创造一个完全数字化的未来世界。作为他们的合作伙伴，你将获得最先进的配送设备和技术支持。",
    icon: "⚡",
    color: "from-cyan-400 to-blue-500",
    bgColor: "bg-cyan-600/20",
    borderColor: "border-cyan-500/50",
    reputation: 1250,
    maxReputation: 10000,
    level: 3,
    unlocked: true,
    requiredLevel: 1,
    rivals: ["shadow-syndicate", "neo-rebels"],
    allies: ["data-merchants"],
    benefits: [
      {
        id: "tech-discount",
        name: "科技装备折扣",
        description: "购买科技类装备享受20%折扣",
        type: "折扣",
        value: "20%",
        unlocked: true,
        requiredLevel: 1
      },
      {
        id: "quantum-boost",
        name: "量子加速",
        description: "配送速度提升15%",
        type: "技能",
        value: "+15%",
        unlocked: true,
        requiredLevel: 2
      }
    ],
    missions: [
      {
        id: "tech-delivery",
        name: "量子设备配送",
        description: "将最新的量子设备安全送达研发中心",
        objective: "在30分钟内完成3次高科技设备配送",
        reward: 800,
        reputationReward: 200,
        difficulty: 3,
        timeLimit: 30,
        completed: false,
        available: true
      }
    ]
  },
  {
    id: "shadow-syndicate",
    name: "暗影财团",
    description: "控制地下经济的神秘组织",
    backstory: "暗影财团是夜城最神秘的势力，他们控制着黑市交易、信息买卖和地下经济。没有人知道他们的真正领导者是谁，但每个人都知道他们的影响力遍布城市的每个角落。加入他们意味着你将获得独特的地下资源和秘密通道。",
    icon: "🕶️",
    color: "from-purple-500 to-indigo-600",
    bgColor: "bg-purple-600/20",
    borderColor: "border-purple-500/50",
    reputation: 800,
    maxReputation: 10000,
    level: 2,
    unlocked: true,
    requiredLevel: 5,
    rivals: ["quantum-corp", "city-guard"],
    allies: ["neo-rebels"],
    benefits: [
      {
        id: "black-market",
        name: "黑市通行证",
        description: "可以进入黑市购买稀有物品",
        type: "特权",
        value: "通行证",
        unlocked: true,
        requiredLevel: 1
      }
    ],
    missions: [
      {
        id: "shadow-delivery",
        name: "秘密配送",
        description: "在不被发现的情况下完成神秘包裹的配送",
        objective: "使用隐蔽路线完成5次秘密配送",
        reward: 1200,
        reputationReward: 300,
        difficulty: 4,
        timeLimit: 45,
        completed: false,
        available: true
      }
    ]
  },
  {
    id: "neo-rebels",
    name: "新反抗军",
    description: "追求自由与平等的革命组织",
    backstory: "新反抗军由一群不满现状的觉醒者组成，他们反对大企业的垄断和压迫，致力于为普通人争取更多的权利和自由。他们相信每个人都有觉醒的权利，技术应该服务于人民而不是少数精英。",
    icon: "✊",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-600/20",
    borderColor: "border-red-500/50",
    reputation: 600,
    maxReputation: 10000,
    level: 1,
    unlocked: false,
    requiredLevel: 8,
    rivals: ["quantum-corp", "city-guard"],
    allies: ["shadow-syndicate"],
    benefits: [
      {
        id: "people-support",
        name: "民众支持",
        description: "在贫民区获得额外声望奖励",
        type: "技能",
        value: "+50%",
        unlocked: false,
        requiredLevel: 1
      }
    ],
    missions: []
  },
  {
    id: "data-merchants",
    name: "数据商人联盟",
    description: "以信息为货币的商业集团",
    backstory: "在数字时代，信息就是财富。数据商人联盟是由各种信息贩子、数据分析师和网络商人组成的松散联盟。他们买卖各种数据，从个人信息到企业机密，从市场趋势到政府内幕。",
    icon: "💾",
    color: "from-green-400 to-teal-500",
    bgColor: "bg-green-600/20",
    borderColor: "border-green-500/50",
    reputation: 400,
    maxReputation: 10000,
    level: 1,
    unlocked: false,
    requiredLevel: 10,
    rivals: ["shadow-syndicate"],
    allies: ["quantum-corp"],
    benefits: [],
    missions: []
  },
  {
    id: "city-guard",
    name: "城市卫队",
    description: "维护城市秩序的执法机构",
    backstory: "城市卫队是夜城的官方执法机构，负责维护城市的基本秩序和安全。虽然他们经常与大企业合作，但也试图保护普通市民的利益。加入他们意味着你将获得官方认可和法律保护。",
    icon: "🛡️",
    color: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-600/20",
    borderColor: "border-blue-500/50",
    reputation: 200,
    maxReputation: 10000,
    level: 0,
    unlocked: false,
    requiredLevel: 12,
    rivals: ["shadow-syndicate", "neo-rebels"],
    allies: [],
    benefits: [],
    missions: []
  }
];

interface FactionSystemProps {
  onNavigate: (screen: string, data?: any) => void;
  playerLevel: number;
}

export function FactionSystem({ onNavigate, playerLevel = 1 }: FactionSystemProps) {
  const [selectedFaction, setSelectedFaction] = useState<Faction | null>(factions[0]);
  const [activeTab, setActiveTab] = useState<"overview" | "missions" | "rewards">("overview");

  const unlockedFactions = factions.filter(faction => 
    faction.unlocked || playerLevel >= faction.requiredLevel
  );

  const getReputationLevel = (reputation: number) => {
    if (reputation >= 8000) return { level: "传奇", color: "text-red-400" };
    if (reputation >= 6000) return { level: "崇敬", color: "text-purple-400" };
    if (reputation >= 4000) return { level: "尊敬", color: "text-blue-400" };
    if (reputation >= 2000) return { level: "友善", color: "text-green-400" };
    if (reputation >= 1000) return { level: "中立", color: "text-yellow-400" };
    return { level: "冷淡", color: "text-gray-400" };
  };

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5"></div>
      
      {/* 顶部标题 */}
      <header className="mb-6 relative z-10">
        <Card className="bg-black/60 backdrop-blur-md border-purple-500/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    势力系统
                  </h1>
                  <p className="text-gray-400">选择你的阵营，获得强大的支持</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-400">已解锁势力</div>
                <div className="text-xl font-bold text-purple-400">
                  {unlockedFactions.length}/{factions.length}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* 左侧势力列表 */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-purple-400 mb-4">五大势力</h2>
          
          <div className="space-y-3">
            {factions.map((faction) => {
              const isUnlocked = faction.unlocked || playerLevel >= faction.requiredLevel;
              const isSelected = selectedFaction?.id === faction.id;
              const repLevel = getReputationLevel(faction.reputation);
              
              return (
                <Card 
                  key={faction.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    isUnlocked ? 'hover:scale-105' : 'opacity-50'
                  } ${isSelected ? 'ring-2 ring-purple-400' : ''} bg-black/40 backdrop-blur-md ${faction.borderColor} relative overflow-hidden`}
                  onClick={() => isUnlocked && setSelectedFaction(faction)}
                >
                  {/* 背景效果 */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${faction.color} opacity-5`}></div>
                  
                  <CardContent className="p-4 relative">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{faction.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-bold ${isSelected ? 'text-purple-400' : 'text-white'}`}>
                            {faction.name}
                          </h3>
                          {!isUnlocked && <Lock className="w-4 h-4 text-gray-500" />}
                        </div>
                        
                        <p className="text-xs text-gray-400 mb-2">{faction.description}</p>
                        
                        {isUnlocked && (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className={repLevel.color}>{repLevel.level}</span>
                              <span className="text-gray-400">Lv.{faction.level}</span>
                            </div>
                            <Progress 
                              value={(faction.reputation / faction.maxReputation) * 100} 
                              className="h-1" 
                            />
                          </div>
                        )}
                        
                        {!isUnlocked && (
                          <div className="text-xs text-red-400">
                            需要等级 {faction.requiredLevel}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* 右侧详细信息 */}
        <div className="lg:col-span-2 space-y-4">
          {selectedFaction ? (
            <>
              {/* 势力详情头部 */}
              <Card className="bg-black/40 backdrop-blur-md border-purple-500/30">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{selectedFaction.icon}</div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-purple-400 mb-2">
                        {selectedFaction.name}
                      </CardTitle>
                      <p className="text-gray-300">{selectedFaction.description}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${selectedFaction.bgColor} ${getReputationLevel(selectedFaction.reputation).color} border-0`}>
                        {getReputationLevel(selectedFaction.reputation).level}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{selectedFaction.level}</div>
                      <div className="text-xs text-gray-400">势力等级</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{selectedFaction.reputation.toLocaleString()}</div>
                      <div className="text-xs text-gray-400">声望值</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{selectedFaction.benefits.filter(b => b.unlocked).length}</div>
                      <div className="text-xs text-gray-400">已解锁福利</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>声望进度</span>
                      <span>{selectedFaction.reputation}/{selectedFaction.maxReputation}</span>
                    </div>
                    <Progress value={(selectedFaction.reputation / selectedFaction.maxReputation) * 100} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              {/* 标签页 */}
              <div className="flex gap-2 mb-4">
                {[
                  { id: "overview" as const, label: "概览", icon: <Eye className="w-4 h-4" /> },
                  { id: "missions" as const, label: "任务", icon: <Target className="w-4 h-4" /> },
                  { id: "rewards" as const, label: "奖励", icon: <Gift className="w-4 h-4" /> }
                ].map(({ id, label, icon }) => (
                  <Button
                    key={id}
                    variant={activeTab === id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTab(id)}
                    className={`${
                      activeTab === id 
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white" 
                        : "bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    {icon}
                    <span className="ml-1">{label}</span>
                  </Button>
                ))}
              </div>

              {/* 标签页内容 */}
              {activeTab === "overview" && (
                <div className="space-y-4">
                  {/* 背景故事 */}
                  <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
                    <CardHeader>
                      <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        势力背景
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 leading-relaxed">{selectedFaction.backstory}</p>
                    </CardContent>
                  </Card>

                  {/* 势力关系 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedFaction.allies.length > 0 && (
                      <Card className="bg-black/40 backdrop-blur-md border-green-500/30">
                        <CardHeader>
                          <CardTitle className="text-green-400 flex items-center gap-2">
                            <Heart className="w-5 h-5" />
                            盟友势力
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {selectedFaction.allies.map((allyId) => {
                              const ally = factions.find(f => f.id === allyId);
                              return ally ? (
                                <div key={allyId} className="flex items-center gap-2">
                                  <span className="text-lg">{ally.icon}</span>
                                  <span className="text-green-300">{ally.name}</span>
                                </div>
                              ) : null;
                            })}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {selectedFaction.rivals.length > 0 && (
                      <Card className="bg-black/40 backdrop-blur-md border-red-500/30">
                        <CardHeader>
                          <CardTitle className="text-red-400 flex items-center gap-2">
                            <Sword className="w-5 h-5" />
                            敌对势力
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {selectedFaction.rivals.map((rivalId) => {
                              const rival = factions.find(f => f.id === rivalId);
                              return rival ? (
                                <div key={rivalId} className="flex items-center gap-2">
                                  <span className="text-lg">{rival.icon}</span>
                                  <span className="text-red-300">{rival.name}</span>
                                </div>
                              ) : null;
                            })}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* 势力福利 */}
                  <Card className="bg-black/40 backdrop-blur-md border-yellow-500/30">
                    <CardHeader>
                      <CardTitle className="text-yellow-400 flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        势力福利
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedFaction.benefits.map((benefit) => (
                          <div 
                            key={benefit.id} 
                            className={`bg-gray-800/30 rounded-lg p-3 border ${
                              benefit.unlocked ? 'border-green-500/30' : 'border-gray-600/30'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <h4 className={`font-bold ${benefit.unlocked ? 'text-green-400' : 'text-gray-400'}`}>
                                  {benefit.name}
                                </h4>
                                {benefit.unlocked ? (
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                ) : (
                                  <Lock className="w-4 h-4 text-gray-500" />
                                )}
                              </div>
                              <Badge className={`${benefit.unlocked ? 'bg-green-600/30 text-green-300' : 'bg-gray-600/30 text-gray-400'} text-xs`}>
                                {benefit.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-300 mb-1">{benefit.description}</p>
                            <div className="flex justify-between text-xs">
                              <span className={benefit.unlocked ? 'text-green-400' : 'text-gray-400'}>
                                效果: {benefit.value}
                              </span>
                              {!benefit.unlocked && (
                                <span className="text-red-400">需要等级 {benefit.requiredLevel}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "missions" && (
                <div className="space-y-4">
                  {selectedFaction.missions.length > 0 ? (
                    selectedFaction.missions.map((mission) => (
                      <Card key={mission.id} className="bg-black/40 backdrop-blur-md border-blue-500/30">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-blue-400 flex items-center gap-2">
                              <Target className="w-5 h-5" />
                              {mission.name}
                            </CardTitle>
                            <div className="flex items-center gap-2">
                              <Badge className={`${
                                mission.difficulty >= 4 ? 'bg-red-600/30 text-red-300' :
                                mission.difficulty >= 3 ? 'bg-orange-600/30 text-orange-300' :
                                'bg-green-600/30 text-green-300'
                              }`}>
                                难度 {mission.difficulty}
                              </Badge>
                              {mission.completed && (
                                <CheckCircle className="w-5 h-5 text-green-400" />
                              )}
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <p className="text-gray-300">{mission.description}</p>
                          
                          <div className="bg-gray-800/30 rounded-lg p-3">
                            <h4 className="text-sm font-bold text-cyan-400 mb-1">任务目标</h4>
                            <p className="text-sm text-gray-300">{mission.objective}</p>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <Coins className="w-4 h-4 text-yellow-400" />
                              <span>{mission.reward} 信用点</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-purple-400" />
                              <span>+{mission.reputationReward} 声望</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-orange-400" />
                              <span>{mission.timeLimit} 分钟</span>
                            </div>
                          </div>
                          
                          <Button 
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                            disabled={mission.completed || !mission.available}
                          >
                            {mission.completed ? "已完成" : mission.available ? "接受任务" : "暂不可用"}
                          </Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <Card className="bg-black/40 backdrop-blur-md border-gray-500/30">
                      <CardContent className="p-8 text-center">
                        <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-400">暂无可用任务</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {activeTab === "rewards" && (
                <div className="space-y-4">
                  {/* 每日奖励 */}
                  <Card className="bg-black/40 backdrop-blur-md border-yellow-500/30">
                    <CardHeader>
                      <CardTitle className="text-yellow-400 flex items-center gap-2">
                        <Gift className="w-5 h-5" />
                        每日奖励
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-800/30 rounded-lg p-4 border border-green-500/30">
                          <div className="flex items-center gap-3 mb-2">
                            <Coins className="w-6 h-6 text-yellow-400" />
                            <h4 className="font-bold text-green-400">信用点奖励</h4>
                          </div>
                          <p className="text-sm text-gray-300 mb-2">每日登录获得基础信用点</p>
                          <div className="text-lg font-bold text-yellow-400">+500 信用点</div>
                        </div>
                        
                        <div className="bg-gray-800/30 rounded-lg p-4 border border-purple-500/30">
                          <div className="flex items-center gap-3 mb-2">
                            <Star className="w-6 h-6 text-purple-400" />
                            <h4 className="font-bold text-purple-400">声望奖励</h4>
                          </div>
                          <p className="text-sm text-gray-300 mb-2">完成势力任务获得额外声望</p>
                          <div className="text-lg font-bold text-purple-400">+{selectedFaction.level * 50} 声望</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* 等级奖励 */}
                  <Card className="bg-black/40 backdrop-blur-md border-blue-500/30">
                    <CardHeader>
                      <CardTitle className="text-blue-400 flex items-center gap-2">
                        <Trophy className="w-5 h-5" />
                        等级奖励
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <div 
                            key={level}
                            className={`flex items-center justify-between p-3 rounded-lg border ${
                              selectedFaction.level >= level 
                                ? 'bg-green-600/20 border-green-500/30' 
                                : 'bg-gray-800/30 border-gray-600/30'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                selectedFaction.level >= level 
                                  ? 'bg-green-500 text-white' 
                                  : 'bg-gray-600 text-gray-300'
                              }`}>
                                {level}
                              </div>
                              <div>
                                <h4 className={`font-bold ${
                                  selectedFaction.level >= level ? 'text-green-400' : 'text-gray-400'
                                }`}>
                                  等级 {level} 奖励
                                </h4>
                                <p className="text-xs text-gray-400">
                                  {level === 1 && "解锁基础福利"}
                                  {level === 2 && "解锁高级装备"}
                                  {level === 3 && "解锁特殊技能"}
                                  {level === 4 && "解锁稀有配方"}
                                  {level === 5 && "解锁传奇奖励"}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              {selectedFaction.level >= level ? (
                                <CheckCircle className="w-5 h-5 text-green-400" />
                              ) : (
                                <Lock className="w-5 h-5 text-gray-500" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* 特殊奖励 */}
                  <Card className="bg-black/40 backdrop-blur-md border-red-500/30">
                    <CardHeader>
                      <CardTitle className="text-red-400 flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        传奇奖励
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-lg p-4 border border-red-500/30">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                              <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-bold text-red-400 text-lg">势力传奇称号</h4>
                              <p className="text-sm text-gray-300">达到最高声望等级解锁</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-400">解锁条件:</span>
                              <div className="text-red-400 font-bold">声望等级 传奇</div>
                            </div>
                            <div>
                              <span className="text-gray-400">特殊效果:</span>
                              <div className="text-orange-400 font-bold">全属性 +20%</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg p-4 border border-purple-500/30">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                              <Star className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-bold text-purple-400 text-lg">专属载具皮肤</h4>
                              <p className="text-sm text-gray-300">势力定制外观</p>
                            </div>
                          </div>
                          <div className="text-sm text-gray-300">
                            获得{selectedFaction.name}专属的载具外观，彰显你的势力身份
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </>
          ) : (
            <Card className="bg-black/40 backdrop-blur-md border-gray-500/30">
              <CardContent className="p-8 text-center">
                <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400">选择一个势力查看详细信息</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-4 left-4 right-4 z-50">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-black/80 backdrop-blur-md border-gray-600/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    onClick={() => onNavigate('main-menu')}
                    className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    返回主菜单
                  </Button>
                  
                  {selectedFaction && (
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      disabled={!selectedFaction.unlocked}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      加入势力
                    </Button>
                  )}
                </div>
                
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400">总声望: {factions.reduce((sum, f) => sum + f.reputation, 0).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-400">已加入: {factions.filter(f => f.unlocked).length}/{factions.length}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 粒子效果 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default FactionSystem;
