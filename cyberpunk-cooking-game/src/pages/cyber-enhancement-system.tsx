import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Cpu, 
  Eye, 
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

const CyberEnhancementSystem: React.FC<CyberEnhancementSystemProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('implants');
  const [playerData, setPlayerData] = useState<PlayerData>({
    credits: 125000,
    cyber_tolerance: 85,
    neural_capacity: 70,
    installed_mods: [
      {
        id: 'neural_proc_7',
        name: '神经处理器 Mk-VII',
        level: 3,
        stability: 94,
        runtime: '2847小时',
        power_consumption: 12,
        current_effects: ['反应速度 +25%', '数据处理 +40%', '多任务处理 +30%']
      },
      {
        id: 'optic_enhance_2',
        name: '光学增强器 v2.1',
        level: 2,
        stability: 88,
        runtime: '1523小时',
        power_consumption: 8,
        current_effects: ['视觉增强 +35%', '夜视能力', '目标锁定 +20%']
      }
    ]
  });

  const cyberImplants: CyberImplant[] = [
    {
      id: 'neural_processor_mk8',
      name: '神经处理器 Mk-VIII',
      type: '神经系统',
      rarity: '传奇',
      description: '最新一代神经处理芯片，集成量子计算核心，可大幅提升认知能力和反应速度。',
      effects: [
        '反应速度提升 40%',
        '记忆容量增加 300%',
        '多任务处理能力 +50%',
        '抗干扰能力 +25%'
      ],
      price: 85000,
      requirements: ['神经兼容性 ≥ 80', '已安装基础神经接口', '信用等级 A+'],
      installed: false,
      condition: 100,
      power_consumption: 15,
      heat_generation: 8,
      malfunction_chance: 2
    },
    {
      id: 'optical_enhancer_pro',
      name: '光学增强器 Pro',
      type: '视觉系统',
      rarity: '史诗',
      description: '军用级光学增强系统，提供全光谱视觉和高级目标识别功能。',
      effects: [
        '视觉敏锐度 +60%',
        '红外/紫外视觉',
        '目标追踪系统',
        '弱光环境适应 +80%'
      ],
      price: 45000,
      requirements: ['视神经兼容性检测', '基础光学改造'],
      installed: false,
      condition: 100,
      power_consumption: 10,
      heat_generation: 5,
      malfunction_chance: 3
    },
    {
      id: 'subdermal_armor_v3',
      name: '皮下装甲 v3.0',
      type: '防护系统',
      rarity: '稀有',
      description: '纳米纤维编织的皮下防护层，提供优秀的物理和能量防护。',
      effects: [
        '物理伤害减免 +35%',
        '能量伤害减免 +20%',
        '毒素抗性 +40%',
        '温度适应性增强'
      ],
      price: 32000,
      requirements: ['皮肤兼容性测试', '免疫系统评估'],
      installed: false,
      condition: 100,
      power_consumption: 5,
      heat_generation: 3,
      malfunction_chance: 1
    },
    {
      id: 'cardiac_booster',
      name: '心脏增压器',
      type: '循环系统',
      rarity: '稀有',
      description: '人工心脏辅助装置，显著提升体能和耐力表现。',
      effects: [
        '体力恢复速度 +50%',
        '耐力上限 +40%',
        '氧气利用效率 +30%',
        '毒素代谢 +25%'
      ],
      price: 28000,
      requirements: ['心血管系统评估', '手术风险评估'],
      installed: false,
      condition: 100,
      power_consumption: 8,
      heat_generation: 6,
      malfunction_chance: 4
    }
  ];

  const bodyMods: CyberMod[] = [
    {
      id: 'muscle_fiber_enhancement',
      name: '肌纤维强化',
      type: '肌肉系统',
      rarity: '史诗',
      description: '通过纳米机械强化肌肉纤维，大幅提升力量和爆发力。',
      effects: [
        '力量增幅 +45%',
        '爆发力提升 +35%',
        '肌肉耐力 +30%',
        '负重能力 +50%'
      ],
      price: 55000,
      requirements: ['肌肉组织兼容性', '骨骼强度评估'],
      installed: false,
      treatment_time: '6-8小时',
      recovery_time: '2-3周'
    },
    {
      id: 'bone_density_mod',
      name: '骨密度改造',
      type: '骨骼系统',
      rarity: '稀有',
      description: '使用钛合金纳米粒子强化骨骼结构，提供卓越的抗冲击能力。',
      effects: [
        '骨骼强度 +60%',
        '抗冲击能力 +40%',
        '骨折恢复 +80%',
        '负重承受 +45%'
      ],
      price: 38000,
      requirements: ['骨密度检测', '钙质代谢评估'],
      installed: false,
      treatment_time: '4-6小时',
      recovery_time: '3-4周'
    },
    {
      id: 'neural_reflex_boost',
      name: '神经反射增强',
      type: '神经系统',
      rarity: '传奇',
      description: '优化神经传导路径，极大提升反应速度和协调性。',
      effects: [
        '反应时间 -40%',
        '手眼协调 +50%',
        '平衡感 +35%',
        '精细动作控制 +45%'
      ],
      price: 72000,
      requirements: ['神经传导测试', '脑电图分析', '运动协调评估'],
      installed: false,
      treatment_time: '8-12小时',
      recovery_time: '4-6周'
    }
  ];

  const experimentalMods: CyberMod[] = [
    {
      id: 'quantum_consciousness',
      name: '量子意识扩展',
      type: '意识系统',
      rarity: '神话',
      description: '实验性量子意识增强技术，可能解锁人类意识的新维度。风险极高。',
      effects: [
        '意识处理能力 +200%',
        '多维思维模式',
        '量子直觉感知',
        '时间感知扭曲'
      ],
      price: 500000,
      requirements: ['量子兼容性测试', '意识稳定性评估', '特殊许可证'],
      installed: false,
      success_rate: 15,
      rejection_risk: 60,
      treatment_time: '24-48小时',
      recovery_time: '6-12个月',
      available: false
    },
    {
      id: 'synthetic_telepathy',
      name: '合成心灵感应',
      type: '通讯系统',
      rarity: '神话',
      description: '通过量子纠缠原理实现的人工心灵感应能力。成功率极低，风险巨大。',
      effects: [
        '直接意识通讯',
        '情感共鸣感知',
        '思维模式分析',
        '集体意识接入'
      ],
      price: 750000,
      requirements: ['量子脑波同步', '神经网络映射', '伦理委员会批准'],
      installed: false,
      success_rate: 8,
      rejection_risk: 75,
      treatment_time: '48-72小时',
      recovery_time: '12-24个月',
      available: false
    }
  ];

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
    console.log(`安装植入物: ${implantId}`);
  };

  const handleModInstall = (modId: string) => {
    console.log(`安装改造: ${modId}`);
  };

  const handleModUpgrade = (modId: string) => {
    console.log(`升级改造: ${modId}`);
  };

  const handleModMaintenance = (modId: string) => {
    console.log(`维护改造: ${modId}`);
  };

  const handleModRemove = (modId: string) => {
    console.log(`移除改造: ${modId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 头部信息 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">赛博改造中心</h1>
              <p className="text-gray-300">升级你的身体，超越人类极限</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">可用信用点</div>
              <div className="text-2xl font-bold text-yellow-400">
                {playerData.credits.toLocaleString()}
              </div>
            </div>
          </div>

          {/* 状态指标 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-medium">赛博容忍度</span>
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
                    <span className="text-white font-medium">系统状态</span>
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
              赛博植入物
            </TabsTrigger>
            <TabsTrigger value="body-mods" className="data-[state=active]:bg-purple-600/50">
              身体改造
            </TabsTrigger>
            <TabsTrigger value="experimental" className="data-[state=active]:bg-red-600/50">
              实验改造
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="data-[state=active]:bg-orange-600/50">
              维护中心
            </TabsTrigger>
          </TabsList>

          {/* 赛博植入物 */}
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
                      {implant.type} • {implant.price.toLocaleString()} 信用点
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
                              • {req}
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
                      {implant.installed ? "已安装" : `安装 (${implant.price.toLocaleString()} 信用点)`}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 身体改造 */}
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
                      {mod.type} • {mod.price.toLocaleString()} 信用点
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
                          <span className="text-gray-400">恢复期:</span>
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
                                • {req}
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

          {/* 实验改造 */}
          <TabsContent value="experimental" className="mt-6">
            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h3 className="text-red-400 font-bold">警告：实验性改造</h3>
              </div>
              <p className="text-red-300 text-sm">
                以下改造项目仍处于实验阶段，存在极高风险。失败可能导致永久性损伤或死亡。
                请确保您已充分了解风险并签署免责协议。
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
                      {mod.type} • 成功率: {mod.success_rate}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">{mod.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">成功率:</span>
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
                          <span className="text-gray-400">恢复期:</span>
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
                                • {req}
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
                      {mod.available ? `申请实验 (${mod.price.toLocaleString()} 信用点)` : "条件不足"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 维护中心 */}
          <TabsContent value="maintenance" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 系统状态 */}
              <Card className="bg-black/30 backdrop-blur-sm border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-orange-400" />
                    系统状态监控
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
                    全系统诊断
                  </Button>
                </CardFooter>
              </Card>

              {/* 已安装改造管理 */}
              <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" />
                    已安装改造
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
                            <span className="text-gray-400">稳定性</span>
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
                            <span className="text-gray-400">能耗:</span>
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
                      <div className="text-green-400 font-medium">神经处理器 Mk-VII - 常规维护</div>
                      <div className="text-xs text-gray-400">2025-08-15 14:30</div>
                    </div>
                    <Badge className="bg-green-600/50 text-green-200">完成</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <div>
                      <div className="text-blue-400 font-medium">光学增强器 - 性能优化</div>
                      <div className="text-xs text-gray-400">2025-08-12 09:15</div>
                    </div>
                    <Badge className="bg-blue-600/50 text-blue-200">完成</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                    <div>
                      <div className="text-orange-400 font-medium">皮下装甲 - 紧急修复</div>
                      <div className="text-xs text-gray-400">2025-08-08 22:45</div>
                    </div>
                    <Badge className="bg-orange-600/50 text-orange-200">完成</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 底部操作栏 */}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
                onClick={() => onNavigate?.('advanced')}
              >
                返回高级系统
              </Button>
              <Button 
                variant="outline" 
                className="border-cyan-600 text-cyan-300 hover:bg-cyan-700"
              >
                <Microscope className="w-4 h-4 mr-2" />
                预约检查
              </Button>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-400">当前信用点</div>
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
