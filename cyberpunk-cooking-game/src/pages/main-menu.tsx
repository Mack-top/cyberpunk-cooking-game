import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AudioVisualFeedback, EnhancedButton, AudioControlPanel, VisualEffectsControlPanel } from '@/components/audio-visual-feedback';
import { triggerAudioEvent, AUDIO_EVENTS } from '@/data/audio-system';
import { triggerVisualEffect, EFFECT_TRIGGERS } from '@/data/visual-effects-system';
import { 
  Activity, 
  User, 
  Trophy, 
  Settings, 
  AlertTriangle,
  Clock,
  Zap,
  Star,
  Shield,
  Cpu,
  Database,
  Wifi,
  Battery,
  Signal,
  Package,
  MapPin,
  BookOpen,
  Users,
  Brain,
  Atom,
  Rocket,
  Crown,
  Diamond,
  Gem,
  Sparkles,
  Lightning,
  Wind,
  Waves,
  Sun,
  Moon,
  Target,
  Crosshair,
  Gauge
} from 'lucide-react';

interface MainMenuProps {
  onNavigate: (page: string) => void;
}

function MainMenu({ onNavigate }: MainMenuProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('main');
  const [systemStatus, setSystemStatus] = useState("在线");
  const [neuralConnection, setNeuralConnection] = useState("稳定");

  // 玩家基础数据
  const [playerLevel] = useState(42);
  const [playerExp] = useState(8750);
  const [maxExp] = useState(10000);
  const [quantumCoins] = useState(156789);
  const [awakeningLevel] = useState(73);
  const [neuralCapacity] = useState(94.2);
  const [dataIntegrity] = useState(98.7);
  const [systemLoad, setSystemLoad] = useState(23.4);
  const [networkLatency, setNetworkLatency] = useState(12);
  const [quantumFlux, setQuantumFlux] = useState(156.7);

  // 玩家详细统计
  const playerStats = {
    name: "夜城传说",
    title: "量子配送大师",
    faction: "数据商人联盟",
    guild: "觉醒者联盟",
    guild_rank: "长老",
    reputation: 9847,
    total_distance: 12847,
    perfect_deliveries: 1247,
    combat_victories: 892,
    playtime_hours: 387,
    deliveries_completed: 2847,
    rare_items_found: 234,
    secrets_discovered: 89,
    achievements_unlocked: 156,
    mentor_points: 4567,
    student_count: 23,
    legendary_status: true
  };

  // 快速统计数据
  const quickStats = [
    { label: "今日配送", value: "23", change: "+5", color: "text-cyan-400" },
    { label: "连胜记录", value: "15", change: "+2", color: "text-green-400" },
    { label: "觉醒进度", value: "73%", change: "+1%", color: "text-purple-400" },
    { label: "量子能量", value: "892", change: "+47", color: "text-yellow-400" },
    { label: "声望等级", value: "S+", change: "稳定", color: "text-orange-400" },
    { label: "神经同步", value: "98.7%", change: "+1.2%", color: "text-blue-400" }
  ];

  // 游戏新闻数据
  const gameNews = [
    {
      id: 1,
      title: "量子风暴警报：第七区域异常活动",
      category: "紧急通知",
      priority: "高",
      timestamp: "2077.08.17 15:42",
      content: "检测到第七区域出现大规模量子风暴，所有配送员请避开该区域。预计持续时间：6-8小时。",
      safety_recommendations: [
        "立即撤离第七区域",
        "启用量子护盾防护",
        "监控辐射水平"
      ]
    },
    {
      id: 2,
      title: "新菜谱解锁：赛博拉面2.0",
      category: "系统更新",
      priority: "中",
      timestamp: "2077.08.17 14:15",
      content: "全新的赛博拉面配方已添加到菜谱库。使用纳米调料和量子汤底，提升配送效率25%。"
    },
    {
      id: 3,
      title: "势力战争：钢铁兄弟会 vs 数字游民",
      category: "势力动态",
      priority: "中",
      timestamp: "2077.08.17 12:30",
      content: "两大势力在第三区域爆发冲突，配送员可选择支持一方获得额外奖励。"
    },
    {
      id: 4,
      title: "系统维护完成：性能提升30%",
      category: "技术公告",
      priority: "低",
      timestamp: "2077.08.17 10:00",
      content: "量子服务器升级完成，游戏性能显著提升，新增多项稳定性改进。"
    }
  ];

  // 最近成就
  const recentAchievements = [
    {
      id: 1,
      name: "量子大师",
      description: "成功完成100次量子配送任务",
      rarity: "传奇",
      reward: "量子币 +5000, 专属称号",
      unlocked_at: "2077.08.16 20:15"
    },
    {
      id: 2,
      name: "速度恶魔",
      description: "在30秒内完成紧急配送",
      rarity: "史诗",
      reward: "速度提升芯片 +1",
      unlocked_at: "2077.08.16 18:42"
    },
    {
      id: 3,
      name: "战斗专家",
      description: "连续击败50个敌对配送员",
      rarity: "稀有",
      reward: "战斗经验 +1000",
      unlocked_at: "2077.08.16 16:20"
    },
    {
      id: 4,
      name: "料理艺术家",
      description: "制作出完美品质的赛博料理",
      rarity: "普通",
      reward: "烹饪技能 +10",
      unlocked_at: "2077.08.16 14:05"
    }
  ];

  // 系统模块状态
  const systemModules = [
    {
      id: 1,
      name: "量子引擎",
      status: "运行中",
      version: "v3.7.2",
      uptime: "72小时",
      performance: 98,
      description: "核心游戏引擎，处理所有量子计算和物理模拟"
    },
    {
      id: 2,
      name: "AI配送系统",
      status: "运行中",
      version: "v2.4.1",
      uptime: "156小时",
      performance: 95,
      description: "智能路径规划和任务分配系统"
    },
    {
      id: 3,
      name: "赛博改造模块",
      status: "运行中",
      version: "v1.9.8",
      uptime: "24小时",
      performance: 92,
      description: "身体改造和能力增强系统"
    },
    {
      id: 4,
      name: "势力管理器",
      status: "维护中",
      version: "v2.1.0",
      uptime: "2小时",
      performance: 87,
      description: "势力关系和战争系统管理"
    },
    {
      id: 5,
      name: "量子实验室",
      status: "运行中",
      version: "v4.0.3",
      uptime: "48小时",
      performance: 99,
      description: "高级研究和实验功能模块"
    },
    {
      id: 6,
      name: "全球排行榜",
      status: "运行中",
      version: "v1.5.7",
      uptime: "120小时",
      performance: 94,
      description: "全球玩家排名和竞技系统"
    }
  ];

  // 技能数据
  const skillData = [
    { name: "配送技能", level: 17, progress: 85, color: "text-cyan-400" },
    { name: "战斗技能", level: 14, progress: 72, color: "text-red-400" },
    { name: "烹饪技能", level: 12, progress: 63, color: "text-green-400" },
    { name: "科技技能", level: 19, progress: 91, color: "text-purple-400" },
    { name: "社交技能", level: 10, progress: 45, color: "text-yellow-400" },
    { name: "探索技能", level: 16, progress: 78, color: "text-blue-400" }
  ];

  // 时间更新
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // 量子时间比正常时间快1.5倍
      setQuantumTime(new Date(Date.now() * 1.5));
      
      // 随机更新系统状态
      if (Math.random() < 0.1) {
        const statuses = ["在线", "优化中", "同步中", "维护中"];
        setSystemStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      }
      
      if (Math.random() < 0.05) {
        const connections = ["稳定", "波动", "增强", "校准中"];
        setNeuralConnection(connections[Math.floor(Math.random() * connections.length)]);
      }
      
      // 更新系统负载
      setSystemLoad(prev => Math.max(10, Math.min(90, prev + (Math.random() - 0.5) * 5)));
      setNetworkLatency(prev => Math.max(5, Math.min(50, prev + (Math.random() - 0.5) * 3)));
      setQuantumFlux(prev => Math.max(100, Math.min(200, prev + (Math.random() - 0.5) * 10)));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 获取稀有度颜色
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case '传奇': return 'text-orange-400 bg-orange-900/30';
      case '史诗': return 'text-purple-400 bg-purple-900/30';
      case '稀有': return 'text-blue-400 bg-blue-900/30';
      case '普通': return 'text-gray-400 bg-gray-900/30';
      default: return 'text-gray-400 bg-gray-900/30';
    }
  };

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    switch (status) {
      case '运行中': return 'text-green-400';
      case '维护中': return 'text-yellow-400';
      case '离线': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* 动态背景效果 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* 量子粒子效果 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* 顶部系统状态栏 */}
      <header className="relative z-10 p-4 bg-black/30 backdrop-blur-sm border-b border-cyan-500/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="bg-cyan-500/20 px-4 py-2 rounded-lg border border-cyan-500/30">
              <span className="text-cyan-400 font-mono text-sm">
                量子时间: {quantumTime.toLocaleTimeString()}
              </span>
            </div>
            <div className="bg-purple-500/20 px-4 py-2 rounded-lg border border-purple-500/30">
              <span className="text-purple-400 font-mono text-sm">
                神经连接: {neuralConnection}
              </span>
            </div>
            <div className="bg-green-500/20 px-4 py-2 rounded-lg border border-green-500/30">
              <span className="text-green-400 font-mono text-sm">
                系统负载: {systemLoad.toFixed(1)}%
              </span>
            </div>
            <div className="bg-orange-500/20 px-4 py-2 rounded-lg border border-orange-500/30">
              <span className="text-orange-400 font-mono text-sm">
                量子通量: {quantumFlux.toFixed(1)}Hz
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full animate-pulse ${getStatusColor(systemStatus).replace('text-', 'bg-')}`}></div>
              <span className={`font-mono text-sm ${getStatusColor(systemStatus)}`}>
                系统{systemStatus}
              </span>
            </div>
            <div className="bg-gray-500/20 px-3 py-1 rounded-lg border border-gray-500/30">
              <span className="text-gray-400 font-mono text-xs">
                延迟: {networkLatency}ms
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 relative z-10">
        {/* 顶部标题区域 */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-pulse">
            量子配送：觉醒纪元
          </h1>
          <p className="text-xl text-gray-300 mb-2">Quantum Delivery: Awakening Era</p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>现实时间: {currentTime.toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400">量子时间: {quantumTime.toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        {/* 玩家状态栏 */}
        <div className="mb-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-cyan-400">{playerStats.name}</h2>
                <p className="text-gray-400">{playerStats.title}</p>
                <Badge className="bg-orange-600/50 text-orange-200 mt-1">
                  {playerStats.faction}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-400">{quantumCoins.toLocaleString()}</div>
              <div className="text-sm text-gray-400">量子币</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-cyan-400">等级 {playerLevel}</div>
              <Progress value={(playerExp / maxExp) * 100} className="mt-1" />
              <div className="text-xs text-gray-400 mt-1">{playerExp}/{maxExp} EXP</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-400">觉醒度</div>
              <Progress value={awakeningLevel} className="mt-1" />
              <div className="text-xs text-gray-400 mt-1">{awakeningLevel}%</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-400">{playerStats.perfect_deliveries}</div>
              <div className="text-xs text-gray-400">完美配送</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">{playerStats.combat_victories}</div>
              <div className="text-xs text-gray-400">战斗胜利</div>
            </div>
          </div>
        </div>

        {/* 主要内容区域 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black/30 backdrop-blur-sm border border-gray-700">
            <TabsTrigger value="main" className="data-[state=active]:bg-cyan-600/50">主菜单</TabsTrigger>
            <TabsTrigger value="stats" className="data-[state=active]:bg-purple-600/50">统计</TabsTrigger>
            <TabsTrigger value="news" className="data-[state=active]:bg-blue-600/50">新闻</TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-yellow-600/50">成就</TabsTrigger>
            <TabsTrigger value="system" className="data-[state=active]:bg-green-600/50">系统</TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-red-600/50">高级</TabsTrigger>
          </TabsList>

          {/* 主菜单 */}
          <TabsContent value="main" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 送餐冒险 */}
              <button
                onClick={() => onNavigate('delivery-adventure')}
                className="group bg-gradient-to-br from-cyan-600/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/30 hover:border-cyan-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🚚</div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">送餐冒险</h3>
                <p className="text-gray-300 text-sm">开始你的量子配送之旅，在赛博世界中闯荡</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-green-400">可用任务: 15</span>
                  <span className="text-yellow-400">奖励倍率: 1.5x</span>
                </div>
              </button>

              {/* 世界地图 */}
              <button
                onClick={() => onNavigate('world-map')}
                className="group bg-gradient-to-br from-purple-600/20 to-pink-600/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 hover:border-purple-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🗺️</div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">世界地图</h3>
                <p className="text-gray-300 text-sm">探索赛博世界的各个区域和隐秘地点</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-green-400">已解锁: 8/12</span>
                  <span className="text-red-400">危险区域: 3</span>
                </div>
              </button>

              {/* 排行榜 */}
              <button
                onClick={() => onNavigate('leaderboard')}
                className="group bg-gradient-to-br from-yellow-600/20 to-orange-600/20 hover:from-yellow-500/30 hover:to-orange-500/30 border border-yellow-500/30 hover:border-yellow-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🏆</div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">排行榜</h3>
                <p className="text-gray-300 text-sm">查看全球配送员排名和成就</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">当前排名: #247</span>
                  <span className="text-green-400">本周上升: +15</span>
                </div>
              </button>

              {/* 菜谱书 */}
              <button
                onClick={() => onNavigate('recipe-book')}
                className="group bg-gradient-to-br from-green-600/20 to-emerald-600/20 hover:from-green-500/30 hover:to-emerald-500/30 border border-green-500/30 hover:border-green-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">📖</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">菜谱书</h3>
                <p className="text-gray-300 text-sm">学习制作各种赛博朋克风味料理</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-purple-400">已收集: 47/120</span>
                  <span className="text-yellow-400">新配方: 3</span>
                </div>
              </button>

              {/* 增强烹饪系统 */}
              <button
                onClick={() => onNavigate('enhanced-cooking')}
                className="group bg-gradient-to-br from-orange-600/20 to-red-600/20 hover:from-orange-500/30 hover:to-red-500/30 border border-orange-500/30 hover:border-orange-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🍳</div>
                <h3 className="text-xl font-bold text-orange-400 mb-2">增强烹饪</h3>
                <p className="text-gray-300 text-sm">体验全新的微型游戏烹饪系统</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">微型游戏: 4种</span>
                  <span className="text-purple-400">技能加成: 活跃</span>
                </div>
              </button>

              {/* 增强烹饪系统 */}
              <button
                onClick={() => onNavigate('enhanced-cooking')}
                className="group bg-gradient-to-br from-orange-600/20 to-red-600/20 hover:from-orange-500/30 hover:to-red-500/30 border border-orange-500/30 hover:border-orange-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🍳</div>
                <h3 className="text-xl font-bold text-orange-400 mb-2">增强烹饪</h3>
                <p className="text-gray-300 text-sm">体验全新的微型游戏烹饪系统</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">微型游戏: 4种</span>
                  <span className="text-purple-400">技能加成: 活跃</span>
                </div>
              </button>

              {/* 传统烹饪 */}
              <button
                onClick={() => onNavigate('cooking-screen')}
                className="group bg-gradient-to-br from-teal-600/20 to-cyan-600/20 hover:from-teal-500/30 hover:to-cyan-500/30 border border-teal-500/30 hover:border-teal-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">👨‍🍳</div>
                <h3 className="text-xl font-bold text-teal-400 mb-2">传统烹饪</h3>
                <p className="text-gray-300 text-sm">经典的烹饪界面和计时系统</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-green-400">简单易用</span>
                  <span className="text-yellow-400">快速上手</span>
                </div>
              </button>

              {/* 势力系统 */}
              <button
                onClick={() => onNavigate('faction-system')}
                className="group bg-gradient-to-br from-red-600/20 to-rose-600/20 hover:from-red-500/30 hover:to-rose-500/30 border border-red-500/30 hover:border-red-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">⚔️</div>
                <h3 className="text-xl font-bold text-red-400 mb-2">势力系统</h3>
                <p className="text-gray-300 text-sm">加入五大势力，获得独特的福利和任务</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-blue-400">当前势力: 中立</span>
                  <span className="text-orange-400">声望: 1250</span>
                </div>
              </button>

              {/* 高级系统 */}
              <button
                onClick={() => onNavigate('advanced')}
                className="group bg-gradient-to-br from-indigo-600/20 to-violet-600/20 hover:from-indigo-500/30 hover:to-violet-500/30 border border-indigo-500/30 hover:border-indigo-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🔬</div>
                <h3 className="text-xl font-bold text-indigo-400 mb-2">高级系统</h3>
                <p className="text-gray-300 text-sm">访问赛博改造、量子实验室等高级功能</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">改造等级: 7</span>
                  <span className="text-purple-400">研究点: 892</span>
                </div>
              </button>
            </div>

            {/* 快速操作区域 */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/50 transition-all cursor-pointer">
                <CardContent className="p-4 text-center">
                  <Battery className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <div className="text-sm font-medium text-cyan-400">能量充值</div>
                  <div className="text-xs text-gray-400">92%</div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all cursor-pointer">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-sm font-medium text-purple-400">防护系统</div>
                  <div className="text-xs text-gray-400">激活中</div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-green-500/20 hover:border-green-400/50 transition-all cursor-pointer">
                <CardContent className="p-4 text-center">
                  <Signal className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-sm font-medium text-green-400">网络状态</div>
                  <div className="text-xs text-gray-400">优秀</div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-yellow-500/20 hover:border-yellow-400/50 transition-all cursor-pointer">
                <CardContent className="p-4 text-center">
                  <Cpu className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-sm font-medium text-yellow-400">系统性能</div>
                  <div className="text-xs text-gray-400">98%</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 统计面板 */}
          <TabsContent value="stats" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 快速统计 */}
              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    实时统计
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {quickStats.map((stat, index) => (
                      <div key={index} className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                        <div className="text-xs text-gray-400">{stat.label}</div>
                        <div className="text-xs text-green-400">{stat.change}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 玩家详细信息 */}
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-cyan-400" />
                    玩家档案
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">公会:</span>
                      <span className="text-purple-400">{playerStats.guild}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">公会等级:</span>
                      <span className="text-orange-400">{playerStats.guild_rank}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">总里程:</span>
                      <span className="text-cyan-400">{playerStats.total_distance}km</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">完美配送:</span>
                      <span className="text-green-400">{playerStats.perfect_deliveries}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">战斗胜利:</span>
                      <span className="text-red-400">{playerStats.combat_victories}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">游戏时长:</span>
                      <span className="text-yellow-400">{playerStats.playtime_hours}小时</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 技能树预览 */}
              <Card className="bg-black/30 backdrop-blur-sm border-green-500/20 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-green-400" />
                    技能概览
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {skillData.map((skill, index) => (
                      <div key={index} className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className={`text-lg font-bold ${skill.color}`}>{skill.name}</div>
                        <Progress value={skill.progress} className="mt-2" />
                        <div className="text-xs text-gray-400 mt-1">等级 {skill.level}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 新闻面板 */}
          <TabsContent value="news" className="mt-6">
            <div className="space-y-4">
              {gameNews.map((news) => (
                <Card key={news.id} className="bg-black/30 backdrop-blur-sm border-blue-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{news.title}</CardTitle>
                      <Badge className={`${
                        news.priority === "高" ? "bg-red-600/50 text-red-200" :
                        news.priority === "中" ? "bg-yellow-600/50 text-yellow-200" :
                        "bg-green-600/50 text-green-200"
                      }`}>
                        {news.priority}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {news.category} • {news.timestamp}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{news.content}</p>
                    {news.safety_recommendations && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-red-400">安全建议:</h4>
                        {news.safety_recommendations.map((rec, index) => (
                          <div key={index} className="text-xs text-red-300 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            {rec}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 成就面板 */}
          <TabsContent value="achievements" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recentAchievements.map((achievement) => (
                <Card key={achievement.id} className="bg-black/30 backdrop-blur-sm border-yellow-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-yellow-400" />
                        {achievement.name}
                      </CardTitle>
                      <Badge className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      解锁时间: {achievement.unlocked_at}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-3">{achievement.description}</p>
                    <div className="text-sm text-green-400">
                      奖励: {achievement.reward}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 系统面板 */}
          <TabsContent value="system" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {systemModules.map((module) => (
                <Card key={module.id} className="bg-black/30 backdrop-blur-sm border-green-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Settings className="w-5 h-5 text-green-400" />
                        {module.name}
                      </CardTitle>
                      <Badge className={`${getStatusColor(module.status)} bg-black/50`}>
                        {module.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      版本: {module.version} • 运行时间: {module.uptime}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-300">{module.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">性能</span>
                          <span className="text-sm font-medium text-green-400">{module.performance}%</span>
                        </div>
                        <Progress value={module.performance} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 高级面板 */}
          <TabsContent value="advanced" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => onNavigate('cyber-enhancement')}
                className="group bg-gradient-to-br from-red-600/20 to-pink-600/20 hover:from-red-500/30 hover:to-pink-500/30 border border-red-500/30 hover:border-red-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-4 group-hover:animate-pulse">🤖</div>
                <h3 className="text-xl font-bold text-red-400 mb-2">赛博改造</h3>
                <p className="text-gray-300 text-sm">升级你的身体，获得超人类能力</p>
              </button>

              <button
                onClick={() => onNavigate('quantum-laboratory')}
                className="group bg-gradient-to-br from-purple-600/20 to-indigo-600/20 hover:from-purple-500/30 hover:to-indigo-500/30 border border-purple-500/30 hover:border-purple-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-4 group-hover:animate-spin">⚛️</div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">量子实验室</h3>
                <p className="text-gray-300 text-sm">进行前沿科学研究和实验</p>
              </button>
            </div>
          </TabsContent>
        </Tabs>

        {/* 底部状态栏 */}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-cyan-400 font-mono text-sm">等级: {playerLevel}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-purple-400 font-mono text-sm">经验: {playerExp}/{maxExp}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-yellow-400 font-mono text-sm">量子币: {quantumCoins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono text-sm">觉醒度: {awakeningLevel}%</span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-400">系统时间</div>
              <div className="text-lg font-mono text-cyan-400">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { MainMenu };
export default MainMenu;
