import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import {
  Shield,
  Eye,
  Target,
  Gift,
  Lock,
  ArrowLeft
} from "lucide-react";
import { useUser } from '../contexts/UserContext';
import factionsData from '../data/db/factions.json';

interface FactionMission {
  id: string;
  name: string;
  description: string;
  objective: string;
  reward: { credits: number; reputation: number };
  status: string;
  difficulty: number;
}

export function FactionSystem({ onBack }: { onBack: () => void }) {
  const { gameStats } = useUser();
  const [selectedFactionId, setSelectedFactionId] = useState(factionsData.factions[0].id);
  const [activeTab, setActiveTab] = useState<"overview" | "missions" | "rewards">("overview");

  const playerLevel = gameStats.level;
  const playerReputations = gameStats.reputation || {};

  // 合并本地数据与持久化声望
  const factions = factionsData.factions.map(f => ({
    ...f,
    reputation: playerReputations[f.id] || 0,
    unlocked: f.unlocked || playerLevel >= (f.requiredLevel || 1)
  }));

  const selectedFaction = factions.find(f => f.id === selectedFactionId) || factions[0];

  const getReputationLevel = (reputation: number) => {
    if (reputation >= 8000) return { level: "传奇", color: "text-red-400" };
    if (reputation >= 6000) return { level: "崇敬", color: "text-purple-400" };
    if (reputation >= 4000) return { level: "尊敬", color: "text-blue-400" };
    if (reputation >= 2000) return { level: "友善", color: "text-green-400" };
    if (reputation >= 1000) return { level: "中立", color: "text-yellow-400" };
    return { level: "冷淡", color: "text-gray-400" };
  };

  const unlockedFactionsCount = factions.filter(f => f.unlocked).length;

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5"></div>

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
                    组织协议网络
                  </h1>
                  <p className="text-gray-400">目前活跃档案: {gameStats.level}级厨师</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">已解锁势力</div>
                <div className="text-xl font-bold text-purple-400">{unlockedFactionsCount}/{factions.length}</div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10 pb-24">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-purple-400 mb-4">夜城权力版图</h2>
          <div className="space-y-3">
            {factions.map((faction) => {
              const isSelected = selectedFactionId === faction.id;
              const repLevel = getReputationLevel(faction.reputation);
              return (
                <Card
                  key={faction.id}
                  className={`cursor-pointer transition-all duration-300 ${faction.unlocked ? 'hover:scale-105' : 'opacity-50'} ${isSelected ? 'ring-2 ring-purple-400' : ''} bg-black/40 backdrop-blur-md ${faction.borderColor} relative overflow-hidden`}
                  onClick={() => faction.unlocked && setSelectedFactionId(faction.id)}
                >
                  <CardContent className="p-4 relative">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{faction.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-bold ${isSelected ? 'text-purple-400' : 'text-white'}`}>{faction.name}</h3>
                          {!faction.unlocked && <Lock className="w-4 h-4 text-gray-500" />}
                        </div>
                        {faction.unlocked ? (
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className={repLevel.color}>{repLevel.level}</span>
                              <span className="text-gray-400">{faction.reputation}/{faction.maxReputation}</span>
                            </div>
                            <Progress value={(faction.reputation / faction.maxReputation) * 100} className="h-1" />
                          </div>
                        ) : (
                          <div className="text-xs text-red-400">需要等{faction.requiredLevel}</div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-black/40 backdrop-blur-md border-purple-500/30">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{selectedFaction.icon}</div>
                  <div>
                    <CardTitle className="text-2xl text-purple-400">{selectedFaction.name}</CardTitle>
                    <p className="text-xs text-gray-400">{selectedFaction.description}</p>
                  </div>
                </div>
                <Badge className={`${selectedFaction.bgColor} ${getReputationLevel(selectedFaction.reputation).color} border-0`}>
                  {getReputationLevel(selectedFaction.reputation).level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-6">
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
                    className={activeTab === id ? "bg-purple-600 text-white" : "text-gray-400"}
                  >
                    {icon}<span className="ml-1">{label}</span>
                  </Button>
                ))}
              </div>

              {activeTab === "overview" && (
                <div className="space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed">{selectedFaction.backstory}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                      <h4 className="text-xs font-bold text-green-400 mb-2 font-mono">盟友</h4>
                      <div className="flex gap-2 text-xl">
                        {selectedFaction.allies.map(id => factions.find(f => f.id === id)?.icon || '👤')}
                      </div>
                    </div>
                    <div className="p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                      <h4 className="text-xs font-bold text-red-400 mb-2 font-mono">夙敌</h4>
                      <div className="flex gap-2 text-xl">
                        {selectedFaction.rivals.map(id => factions.find(f => f.id === id)?.icon || '👤')}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "missions" && (
                <div className="space-y-3">
                  {selectedFaction.missions.map((mission: FactionMission) => (
                    <Card key={mission.id} className="bg-gray-900/40 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-blue-400">{mission.name}</h4>
                          <Badge variant="outline">难度 {mission.difficulty}</Badge>
                        </div>
                        <p className="text-xs text-gray-400 mb-3">{mission.description}</p>
                        <div className="flex gap-4 text-[10px] text-gray-500 font-mono">
                          <span>💰 {mission.reward.credits} 信用</span>
                          <span>⭐ +{mission.reward.reputation} 声望</span>
                        </div>
                        <Button className="w-full mt-3 h-8 text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/40">
                          接受协议
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === "rewards" && (
                <div className="grid grid-cols-1 gap-3">
                  {selectedFaction.benefits.map((benefit) => (
                    <div key={benefit.id} className={`p-3 rounded-lg border ${benefit.unlocked ? 'bg-green-500/5 border-green-500/30' : 'bg-gray-800/20 border-gray-700 opacity-60'}`}>
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-sm font-bold ${benefit.unlocked ? 'text-green-400' : 'text-gray-400'}`}>{benefit.name}</span>
                        <Badge variant="outline" className="text-[10px]">{benefit.type}</Badge>
                      </div>
                      <p className="text-[10px] text-gray-500">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="fixed bottom-4 left-4 right-4 z-50">
        <Card className="bg-black/80 backdrop-blur-xl border-white/10 max-w-5xl mx-auto shadow-2xl">
          <CardContent className="p-3 flex items-center justify-between">
            <Button onClick={onBack} variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />返回枢纽
            </Button>
            <div className="flex gap-6 text-xs font-mono">
              <div className="flex flex-col items-end">
                <span className="text-gray-500 uppercase">总声望值</span>
                <span className="text-purple-400 font-bold">{factions.reduce((s, f) => s + f.reputation, 0)} Pts</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-gray-500 uppercase">势力参与</span>
                <span className="text-cyan-400 font-bold">{factions.filter(f => f.unlocked).length}/{factions.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default FactionSystem;
