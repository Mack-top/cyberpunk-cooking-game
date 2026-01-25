import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
  Cpu,
  Shield,
  Zap,
  Brain,
  Heart,
  Activity,
  AlertTriangle,
  Settings,
  Wrench,
  Battery,
  Thermometer,
  TrendingUp,
  Skull,
  Microscope,
  FileText,
  Atom
} from 'lucide-react';

interface CyberImplant {
  id: string;
  name: string;
  type: string;
  rarity: string;
  description: string;
  effects: string[];
  price: number;
  requirements: string[];
  installed: boolean;
  condition: number;
  power_consumption: number;
  heat_generation: number;
  malfunction_chance: number;
}

interface CyberMod {
  id: string;
  name: string;
  type: string;
  rarity: string;
  description: string;
  effects: string[];
  price: number;
  requirements?: string[];
  installed: boolean;
  success_rate?: number;
  rejection_risk?: number;
  treatment_time: string;
  recovery_time?: string;
  available?: boolean;
}

interface InstalledMod {
  id: string;
  name: string;
  level: number;
  stability: number;
  runtime: string;
  power_consumption: number;
  current_effects: string[];
}

interface PlayerData {
  credits: number;
  installed_mods: InstalledMod[];
  cyber_tolerance: number;
  neural_capacity: number;
}

interface CyberEnhancementSystemProps {
  onNavigate?: (page: string) => void;
}

import cyberData from '../data/db/cyber_enhancements.json';

const CyberEnhancementSystem: React.FC<CyberEnhancementSystemProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('implants');
  const [playerData, setPlayerData] = useState<PlayerData>(cyberData.playerData);
  const [cyberImplants, setCyberImplants] = useState<CyberImplant[]>(cyberData.cyberImplants);
  const [bodyMods, setBodyMods] = useState<CyberMod[]>(cyberData.bodyMods);
  const [experimentalMods] = useState<CyberMod[]>(cyberData.experimentalMods);



  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case '普通': return 'bg-gray-600/50 text-gray-200';
      case '稀有': return 'bg-blue-600/50 text-blue-200';
      case '史诗': return 'bg-purple-600/50 text-purple-200';
      case '传奇': return 'bg-orange-600/50 text-orange-200';
      case '神话': return 'bg-red-600/50 text-red-200';
      default: return 'bg-gray-600/50 text-gray-200';
    }
  };

  const getConditionColor = (condition: number) => {
    if (condition >= 80) return 'text-green-400';
    if (condition >= 60) return 'text-yellow-400';
    if (condition >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const handleImplantInstall = (implantId: string) => {
    const implant = cyberImplants.find(i => i.id === implantId);
    if (!implant) return;

    if (playerData.credits < implant.price) {
      alert('信用不足，无法安装此植入物');
      return;
    }

    if (implant.installed) {
      alert('此植入物已安装');
      return;
    }

    // 更新植入物列表状态
    setCyberImplants(prev => prev.map(i =>
      i.id === implantId ? { ...i, installed: true } : i
    ));

    // 更新玩家状态
    setPlayerData(prev => ({
      ...prev,
      credits: prev.credits - implant.price,
      cyber_tolerance: Math.max(0, prev.cyber_tolerance - 5),
      neural_capacity: Math.min(100, prev.neural_capacity + implant.power_consumption / 2),
      installed_mods: [
        ...prev.installed_mods,
        {
          id: implant.id,
          name: implant.name,
          level: 1,
          stability: 100,
          runtime: '0小时',
          power_consumption: implant.power_consumption,
          current_effects: implant.effects.slice(0, 2)
        }
      ]
    }));

    alert(`成功安装: ${implant.name}`);
  };

  const handleModInstall = (modId: string) => {
    const mod = bodyMods.find(m => m.id === modId);
    if (!mod) return;

    if (playerData.credits < mod.price) {
      alert('信用不足，无法开始改造');
      return;
    }

    // 更新改造列表状态
    setBodyMods(prev => prev.map(m =>
      m.id === modId ? { ...m, installed: true } : m
    ));

    // 更新玩家状态
    setPlayerData(prev => ({
      ...prev,
      credits: prev.credits - mod.price,
      cyber_tolerance: Math.max(0, prev.cyber_tolerance - 10),
      installed_mods: [
        ...prev.installed_mods,
        {
          id: mod.id,
          name: mod.name,
          level: 1,
          stability: 100,
          runtime: '0小时',
          power_consumption: 5,
          current_effects: mod.effects.slice(0, 2)
        }
      ]
    }));

    alert(`开始改造流程: ${mod.name}。预计治疗时间: ${mod.treatment_time}`);
  };


  const handleModUpgrade = (modId: string) => {
    const mod = playerData.installed_mods.find(m => m.id === modId);
    if (!mod) return;

    if (playerData.credits < 5000) {
      alert('信用不足，升级需要 5,000 信用');
      return;
    }

    setPlayerData(prev => ({
      ...prev,
      credits: prev.credits - 5000,
      installed_mods: prev.installed_mods.map(m =>
        m.id === modId ? { ...m, level: m.level + 1, stability: Math.min(100, m.stability + 10) } : m
      )
    }));

    alert(`升级成功: ${mod.name} 已提升至 Lv.${mod.level + 1}`);
  };

  const handleModMaintenance = (modId: string) => {
    const mod = playerData.installed_mods.find(m => m.id === modId);
    if (!mod) return;

    if (playerData.credits < 2000) {
      alert('信用不足，维护需要 2,000 信用');
      return;
    }

    setPlayerData(prev => ({
      ...prev,
      credits: prev.credits - 2000,
      installed_mods: prev.installed_mods.map(m =>
        m.id === modId ? { ...m, stability: 100 } : m
      )
    }));

    alert(`维护完成: ${mod.name} 系统稳定性已恢复至 100%`);
  };

  const handleModRemove = (modId: string) => {
    const mod = playerData.installed_mods.find(m => m.id === modId);
    if (!mod) return;

    if (!window.confirm(`确定要移除 ${mod.name} 吗？移除过程可能导致神经损伤，并扣除 10,000 信用`)) {
      return;
    }

    if (playerData.credits < 10000) {
      alert('信用不足，手术费用需要 10,000 信用');
      return;
    }

    // 更新安装状态
    setCyberImplants(prev => prev.map(i => i.id === modId ? { ...i, installed: false } : i));
    setBodyMods(prev => prev.map(m => m.id === modId ? { ...m, installed: false } : m));

    // 更新玩家状态
    setPlayerData(prev => ({
      ...prev,
      credits: prev.credits - 10000,
      cyber_tolerance: Math.min(100, prev.cyber_tolerance + 5),
      installed_mods: prev.installed_mods.filter(m => m.id !== modId)
    }));

    alert(`已移除: ${mod.name}`);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 头部信息 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">赛博改造中</h1>
              <p className="text-gray-300">升级你的身体，超越人类极</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">可用信用</div>
              <div className="text-2xl font-bold text-yellow-400">
                {playerData.credits.toLocaleString()}
              </div>
            </div>
          </div>

          {/* 状态指*/}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-medium">赛博容忍</span>
                  </div>
                  <span className="text-cyan-400 font-bold">{playerData.cyber_tolerance}%</span>
                </div>
                <Progress value={playerData.cyber_tolerance} className="mt-2 h-2" />
              </CardContent>
            </Card>

            <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-purple-400" />
                    <span className="text-white font-medium">神经容量</span>
                  </div>
                  <span className="text-purple-400 font-bold">{playerData.neural_capacity}%</span>
                </div>
                <Progress value={playerData.neural_capacity} className="mt-2 h-2" />
              </CardContent>
            </Card>

            <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-400" />
                    <span className="text-white font-medium">系统状</span>
                  </div>
                  <span className="text-green-400 font-bold">稳定</span>
                </div>
                <div className="mt-2 text-xs text-gray-400">
                  {playerData.installed_mods.length} 个改造运行中
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 主要内容区域 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-black/30 backdrop-blur-sm">
            <TabsTrigger value="implants" className="data-[state=active]:bg-cyan-600/50">
              赛博植入
            </TabsTrigger>
            <TabsTrigger value="body-mods" className="data-[state=active]:bg-purple-600/50">
              身体改
            </TabsTrigger>
            <TabsTrigger value="experimental" className="data-[state=active]:bg-red-600/50">
              实验改
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="data-[state=active]:bg-orange-600/50">
              维护中心
            </TabsTrigger>
          </TabsList>

          {/* 赛博植入*/}
          <TabsContent value="implants" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cyberImplants.map((implant) => (
                <Card key={implant.id} className="bg-black/30 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-cyan-400" />
                        {implant.name}
                      </CardTitle>
                      <Badge className={getRarityColor(implant.rarity)}>
                        {implant.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {implant.type} {implant.price.toLocaleString()} 信用
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">{implant.description}</p>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-cyan-300">效果:</h4>
                        <ul className="space-y-1">
                          {implant.effects.map((effect, index) => (
                            <li key={index} className="text-xs text-green-400 flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              {effect}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-orange-300">要求:</h4>
                        <ul className="space-y-1">
                          {implant.requirements.map((req, index) => (
                            <li key={index} className="text-xs text-orange-400">
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <Battery className="w-3 h-3 text-yellow-400" />
                          <span className="text-gray-400">{implant.power_consumption}W</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Thermometer className="w-3 h-3 text-orange-400" />
                          <span className="text-gray-400">{implant.heat_generation}°C</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-red-400" />
                          <span className="text-gray-400">{implant.malfunction_chance}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full bg-cyan-600 hover:bg-cyan-700"
                      onClick={() => handleImplantInstall(implant.id)}
                      disabled={implant.installed}
                    >
                      <Cpu className="w-4 h-4 mr-2" />
                      {implant.installed ? "已安装" : `安装 (${implant.price.toLocaleString()} 信用)`}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 身体改*/}
          <TabsContent value="body-mods" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bodyMods.map((mod) => (
                <Card key={mod.id} className="bg-black/30 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        {mod.name}
                      </CardTitle>
                      <Badge className={getRarityColor(mod.rarity)}>
                        {mod.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {mod.type} {mod.price.toLocaleString()} 信用
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">{mod.description}</p>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">治疗时间:</span>
                          <span className="text-blue-400 ml-2">{mod.treatment_time}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">恢复</span>
                          <span className="text-purple-400 ml-2">{mod.recovery_time}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-purple-300">效果:</h4>
                        <ul className="space-y-1">
                          {mod.effects.map((effect, index) => (
                            <li key={index} className="text-xs text-green-400 flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              {effect}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {mod.requirements && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-orange-300">前置要求:</h4>
                          <ul className="space-y-1">
                            {mod.requirements.map((req, index) => (
                              <li key={index} className="text-xs text-orange-400">
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      onClick={() => handleModInstall(mod.id)}
                      disabled={mod.installed}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      {mod.installed ? "已完成" : "开始改造"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 实验改*/}
          <TabsContent value="experimental" className="mt-6">
            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h3 className="text-red-400 font-bold">警告：实验性改</h3>
              </div>
              <p className="text-red-300 text-sm">
                以下改造项目仍处于实验阶段，存在极高风险。失败可能导致永久性损伤或死亡
                请确保您已充分了解风险并签署免责协议
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {experimentalMods.map((mod) => (
                <Card key={mod.id} className="bg-black/30 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Atom className="w-5 h-5 text-purple-400" />
                        {mod.name}
                      </CardTitle>
                      <Badge className={getRarityColor(mod.rarity)}>
                        {mod.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {mod.type} 成功 {mod.success_rate}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">{mod.description}</p>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">成功</span>
                          <span className="text-green-400 ml-2">{mod.success_rate}%</span>
                        </div>
                        <div>
                          <span className="text-gray-400">排异风险:</span>
                          <span className="text-red-400 ml-2">{mod.rejection_risk}%</span>
                        </div>
                        <div>
                          <span className="text-gray-400">治疗时间:</span>
                          <span className="text-blue-400 ml-2">{mod.treatment_time}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">恢复</span>
                          <span className="text-purple-400 ml-2">{mod.recovery_time}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-purple-300">效果:</h4>
                        <ul className="space-y-1">
                          {mod.effects.map((effect, index) => (
                            <li key={index} className="text-xs text-green-400 flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              {effect}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {mod.requirements && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-orange-300">前置要求:</h4>
                          <ul className="space-y-1">
                            {mod.requirements.map((req, index) => (
                              <li key={index} className="text-xs text-orange-400">
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      disabled={!mod.available}
                    >
                      <Cpu className="w-4 h-4 mr-2" />
                      {mod.available ? `申请实验 (${mod.price.toLocaleString()} 信用` : "条件不足"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 维护中心 */}
          <TabsContent value="maintenance" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 系统状*/}
              <Card className="bg-black/30 backdrop-blur-sm border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-orange-400" />
                    系统状态监
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cyberImplants.filter(i => i.installed).map((implant) => (
                      <div key={implant.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">{implant.name}</span>
                          <span className={`text-sm font-medium ${getConditionColor(implant.condition)}`}>
                            {implant.condition}%
                          </span>
                        </div>
                        <Progress value={implant.condition} className="h-2" />
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <Battery className="w-3 h-3 text-yellow-400" />
                            <span className="text-gray-400">{implant.power_consumption}W</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Thermometer className="w-3 h-3 text-orange-400" />
                            <span className="text-gray-400">{implant.heat_generation}°C</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-red-400" />
                            <span className="text-gray-400">{implant.malfunction_chance}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    <Wrench className="w-4 h-4 mr-2" />
                    全系统诊
                  </Button>
                </CardFooter>
              </Card>

              {/* 已安装改造管*/}
              <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    已安装改
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {playerData.installed_mods.map((mod) => (
                      <div key={mod.id} className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-white">{mod.name}</h4>
                          <Badge className="bg-green-600/20 text-green-400 border-green-500/30">
                            Lv.{mod.level}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">稳定</span>
                            <span className="text-green-400">{mod.stability}%</span>
                          </div>
                          <Progress value={mod.stability} className="h-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                          <div>
                            <span className="text-gray-400">运行时间:</span>
                            <span className="text-green-400 ml-2">{mod.runtime}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">能</span>
                            <span className="text-yellow-400 ml-2">{mod.power_consumption}W</span>
                          </div>
                        </div>

                        <div className="space-y-1 mt-3">
                          <h5 className="text-xs font-medium text-green-300">当前效果:</h5>
                          {mod.current_effects.map((effect, index) => (
                            <div key={index} className="text-xs text-green-400 flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              {effect}
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                            onClick={() => handleModUpgrade(mod.id)}
                          >
                            <TrendingUp className="w-3 h-3 mr-1" />
                            升级
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-orange-500/30 text-orange-400 hover:bg-orange-500/10"
                            onClick={() => handleModMaintenance(mod.id)}
                          >
                            <Settings className="w-3 h-3 mr-1" />
                            维护
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
                            onClick={() => handleModRemove(mod.id)}
                          >
                            <Skull className="w-3 h-3 mr-1" />
                            移除
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 维护历史 */}
            <Card className="mt-6 bg-black/30 backdrop-blur-sm border-orange-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-400" />
                  维护历史记录
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                    <div>
                      <div className="text-green-400 font-medium">神经处理Mk-VII - 常规维护</div>
                      <div className="text-xs text-gray-400">2025-08-15 14:30</div>
                    </div>
                    <Badge className="bg-green-600/50 text-green-200">完成</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <div>
                      <div className="text-blue-400 font-medium">光学增强- 性能优化</div>
                      <div className="text-xs text-gray-400">2025-08-12 09:15</div>
                    </div>
                    <Badge className="bg-blue-600/50 text-blue-200">完成</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                    <div>
                      <div className="text-orange-400 font-medium">皮下装甲 - 紧急修</div>
                      <div className="text-xs text-gray-400">2025-08-08 22:45</div>
                    </div>
                    <Badge className="bg-orange-600/50 text-orange-200">完成</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 底部操作*/}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="border-gray-600 text-gray-300 bg-black/50 hover:bg-gray-800"
                onClick={() => onNavigate?.('advanced')}
              >
                返回高级系统
              </Button>
              <Button
                variant="outline"
                className="border-cyan-600 text-cyan-300 bg-black/50 hover:bg-cyan-900/50"
              >
                <Microscope className="w-4 h-4 mr-2" />
                预约检查
              </Button>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-400">当前信用</div>
              <div className="text-xl font-bold text-yellow-400">
                {playerData.credits.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CyberEnhancementSystem;
