import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { triggerAudioEvent, AUDIO_EVENTS } from '@/data/audio-system';
import { AdvancedSystems } from './advanced-systems';
import { AudioControlPanel, VisualEffectsControlPanel } from '@/widgets/audio-visual-feedback';
import {
  Activity,
  User,
  Trophy,
  Settings,
  AlertTriangle,
  Clock,
  Star,
  ChevronDown,
  Plus
} from 'lucide-react';
import { useLogs } from '../contexts/LogContext';
import { useUser } from '../contexts/UserContext';
import { CyberDialog } from '@/shared/ui/CyberDialog';

interface MainMenuProps {
  onNavigate: (page: string) => void;
}

// 辅助组件：主菜单日志切换按钮
const AppLogToggle = () => {
  const { isLogOpen, toggleLog } = useLogs();
  return (
    <button
      onClick={() => {
        triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
        toggleLog();
      }}
      onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 ${isLogOpen
        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
        : 'bg-black/40 border-cyan-500/30 text-cyan-700 hover:text-cyan-400 hover:border-cyan-400'
        }`}
    >
      <Activity className={`w-4 h-4 ${isLogOpen ? 'animate-pulse' : ''}`} />
      <span className="text-xs font-mono font-bold uppercase tracking-wider">战斗日志</span>
    </button>
  );
};

// 辅助组件：账户选择器
const AccountSelector = ({ onOpenDialog }: { onOpenDialog: (options: any) => void }) => {
  const { activeUser, allUsers, switchUser, createUser, logout } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  // 绑定到 window 以便 hack 调用 (如果上一步 hack 了) - 其实不需要 hack，直接用
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).dispatchLogout = logout;
  }, [logout]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-gray-900/50 hover:bg-gray-800/80 px-4 py-2 rounded-lg border border-cyan-500/30 transition-all duration-300 group"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center border border-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.5)]">
          <span className="text-sm">{activeUser.avatar}</span>
        </div>
        <div className="text-left">
          <div className="text-xs text-cyan-400 font-mono font-bold leading-none">{activeUser.name}</div>
          <div className="text-[10px] text-gray-400 uppercase mt-0.5">活跃枢纽</div>
        </div>
        <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-gray-900 border border-cyan-500/50 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-cyan-500/20">
          <div className="p-2 border-b border-gray-800 bg-cyan-950/30">
            <span className="text-[10px] text-cyan-400 font-bold uppercase px-2 tracking-wider">切换厨师档案</span>
          </div>
          <div className="max-h-60 overflow-y-auto py-1">
            {allUsers.map(user => (
              <button
                key={user.id}
                onClick={() => {
                  switchUser(user.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-cyan-500/10 transition-colors ${activeUser.id === user.id ? 'bg-cyan-900/40 border-l-2 border-cyan-400' : 'border-l-2 border-transparent'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${activeUser.id === user.id ? 'border-cyan-400 bg-cyan-900/50' : 'border-gray-700 bg-gray-800'}`}>
                  {user.avatar}
                </div>
                <div className="text-left flex-1">
                  <div className={`text-sm font-bold ${activeUser.id === user.id ? 'text-cyan-300' : 'text-gray-200'}`}>{user.name}</div>
                  <div className="text-[10px] text-gray-500 font-mono truncate max-w-[120px]">{user.id}</div>
                </div>
                {activeUser.id === user.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_cyan]"></div>}
              </button>
            ))}
          </div>
          <div className="p-2 border-t border-gray-800 flex gap-2 bg-black/40">
            <button
              onClick={() => {
                onOpenDialog({
                  open: true,
                  title: 'NEW IDENTITY PROTOCOL',
                  description: '请输入新厨师的代号。这将创建一个全新的独立存档节点。',
                  variant: 'input',
                  inputPlaceholder: '如: Cyber_Chef_007',
                  onConfirm: (name: string) => {
                    if (name) createUser(name, '👨‍🍳');
                    setIsOpen(false);
                  }
                });
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-lg shadow-cyan-900/20"
            >
              <Plus className="w-4 h-4" />
              新协议
            </button>
            <button
              onClick={() => {
                // 触发登出
                // 注意：这里需要从 Context 获取 logout 方法，我们先在组件内获取
                // 由于 activeUser 变为 null，App.tsx 会自动渲染 AuthEntry
                (window as any).dispatchLogout(); // 临时 hack，因为 AccountSelector 在 MainMenu 内部，可以重构
                setIsOpen(false);
              }}
              className="w-10 flex items-center justify-center rounded-lg bg-red-900/50 hover:bg-red-600 text-red-200 hover:text-white transition-all border border-red-500/30"
              title="断开神经连接 (Logout)"
            >
              <div className="w-3 h-3 border-2 border-current rounded-full relative">
                <div className="absolute top-0 right-0 w-1 h-1 bg-current rounded-full -mt-0.5 -mr-0.5"></div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import menuData from '../data/db/main_menu.json';

function MainMenu({ onNavigate }: MainMenuProps) {
  const { gameStats, activeUser } = useUser(); // activeUser is used in header, so keep it.
  const [activeTab, setActiveTab] = useState('main');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [dialogState, setDialogState] = useState<{
    open: boolean;
    title: string;
    description: string;
    variant: 'info' | 'success' | 'warning' | 'danger' | 'input';
    inputPlaceholder?: string;
    onConfirm: (val?: string) => void;
  }>({
    open: false,
    title: '',
    description: '',
    variant: 'info',
    onConfirm: () => { }
  });

  // 玩家基础数据 - 来自持久化存储
  const playerLevel = gameStats.level;
  const playerExp = gameStats.exp;
  const maxExp = gameStats.maxExp;
  const quantumCoins = gameStats.quantumCoins;
  const awakeningLevel = Math.round((playerExp / maxExp) * 100);

  // 玩家详细统计
  const playerStats = menuData.playerStats;

  // 快速统计数据
  const quickStats = menuData.quickStats;

  // 游戏新闻数据
  const gameNews = menuData.gameNews;

  // 最近成就
  const recentAchievements = [
    {
      id: 1,
      name: "量子大师",
      description: "成功完成100次量子配送任务",
      rarity: "传奇",
      reward: "量子币+5000, 专属称号",
      unlocked_at: "2077-08-16 20:15"
    },
    {
      id: 2,
      name: "速度恶魔",
      description: "在30秒内完成紧急配送",
      rarity: "史诗",
      reward: "速度提升芯片 +1",
      unlocked_at: "2077-08-16 18:42"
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
      // Simulate quantum time progression, e.g., 1 real second = 10 quantum seconds
      setQuantumTime(prevTime => {
        const newTime = new Date(prevTime.getTime() + 10000); // Add 10 seconds
        return newTime;
      });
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


  // 玩家状态栏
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

      {/* 玩家 HUD 头部 */}
      <header className="relative z-40 p-4 bg-black/60 backdrop-blur-md border-b border-cyan-500/30 flex justify-between items-center shadow-lg shadow-cyan-500/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center border-2 border-cyan-400 shadow-inner">
            <span className="text-2xl">{activeUser.avatar}</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {activeUser.name}
            </h1>
            <p className="text-xs text-cyan-200/70 tracking-widest uppercase">觉醒协议已加载</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <AccountSelector onOpenDialog={setDialogState} />

          {/* 货币显示 */}
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 font-bold text-xl">{quantumCoins.toLocaleString()}</span>
              <span className="text-xs text-yellow-600 border border-yellow-600/50 px-1 rounded">QC</span>
            </div>
            <span className="text-[10px] text-gray-400 uppercase">量子币</span>
          </div>

          {/* 等级展示 */}
          <div className="flex items-center gap-3 bg-gray-900/50 px-3 py-1.5 rounded-full border border-gray-700">
            <div className="h-8 w-8 rounded-full bg-purple-900/50 flex items-center justify-center border border-purple-500 text-purple-300 font-bold">
              {playerLevel}
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-300">{playerStats.title}</span>
              <div className="w-24 h-1 bg-gray-800 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: `${(playerExp / maxExp) * 100}%` }}></div>
              </div>
            </div>
          </div>

          {/* 时间显示 */}
          <div className="flex items-center gap-4">
            {/* 常驻日志入口 */}
            <AppLogToggle />

            <button
              onClick={() => {
                triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                setActiveTab('system');
              }}
              onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors group"
              title="系统设置"
            >
              <Settings className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 group-hover:rotate-90 transition-all duration-300" />
            </button>
            <div className="bg-cyan-900/20 px-4 py-2 rounded-lg border border-cyan-500/30 text-right min-w-[120px]">
              <div className="flex items-center justify-end gap-2 text-cyan-400 font-mono text-sm leading-none mb-1">
                <Clock className="w-3 h-3" />
                <span>{quantumTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <span className="text-[10px] text-cyan-600 block">量子时间</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative z-10">


        {/* 主要内容区域 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black/30 backdrop-blur-sm border border-gray-700">
            <TabsTrigger value="main" className="data-[state=active]:bg-cyan-600/50">主菜</TabsTrigger>
            <TabsTrigger value="stats" className="data-[state=active]:bg-purple-600/50">统计</TabsTrigger>
            <TabsTrigger value="news" className="data-[state=active]:bg-blue-600/50">新闻</TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-yellow-600/50">成就</TabsTrigger>
            <TabsTrigger value="system" className="data-[state=active]:bg-green-600/50">设置</TabsTrigger>
            <TabsTrigger value="advanced" className="data-[state=active]:bg-red-600/50">高级</TabsTrigger>
          </TabsList>

          {/* 主菜 */}
          <TabsContent value="main" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 送餐冒险 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('delivery-adventure');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-cyan-600/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/30 hover:border-cyan-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🚚</div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">量子物理配送协议</h3>
                <p className="text-gray-300 text-sm">执行高优先级的量子物流任务，穿梭于碎裂的现实层中</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-green-400">活动协议: 15</span>
                  <span className="text-yellow-400">数据吞吐: 1.5x</span>
                </div>
              </button>

              {/* 世界地图 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('world-map');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-purple-600/20 to-pink-600/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 hover:border-purple-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🗺️</div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">超联结地理矩阵</h3>
                <p className="text-gray-300 text-sm">扫描并接入觉醒世界的全息地理节点，定位未知坐标</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-green-400">解析度 8/12</span>
                  <span className="text-red-400">异常信标: 3</span>
                </div>
              </button>

              {/* 排行榜 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('leaderboard');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-yellow-600/20 to-orange-600/20 hover:from-yellow-500/30 hover:to-orange-500/30 border border-yellow-500/30 hover:border-yellow-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🏆</div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">觉醒者序位</h3>
                <p className="text-gray-300 text-sm">访问全球数据网络，校准你在觉醒者中的实时排名</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">当前序位: #247</span>
                  <span className="text-green-400">同步波动: +15</span>
                </div>
              </button>

              {/* 菜谱*/}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('recipe-book');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-green-600/20 to-emerald-600/20 hover:from-green-500/30 hover:to-emerald-500/30 border border-green-500/30 hover:border-green-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">📖</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">烹饪算法档案</h3>
                <p className="text-gray-300 text-sm">解密并存储跨维度的合成能量料理配方</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-purple-400">已编译 47/120</span>
                  <span className="text-yellow-400">未解析 3</span>
                </div>
              </button>

              {/* 烹饪入口 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('cooking');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-orange-600/20 to-red-600/20 hover:from-orange-500/30 hover:to-red-500/30 border border-orange-500/30 hover:border-orange-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🍳</div>
                <h3 className="text-xl font-bold text-orange-400 mb-2">物质合成核心</h3>
                <p className="text-gray-300 text-sm">接入物质重构核心，通过量子律动合成高能补给</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">重构模块: 4</span>
                  <span className="text-purple-400">同步频率 活跃</span>
                </div>
              </button>

              {/* 🆕 挑战中心 - 新增入口 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('challenge-center');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-indigo-600/20 to-violet-600/20 hover:from-indigo-500/30 hover:to-violet-500/30 border border-indigo-500/30 hover:border-indigo-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 relative overflow-hidden"
              >
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-yellow-500 to-orange-500 text-black rounded-full animate-pulse">NEW</span>
                </div>
                <div className="text-4xl mb-4 group-hover:animate-bounce">🏆</div>
                <h3 className="text-xl font-bold text-indigo-400 mb-2">挑战熵域</h3>
                <p className="text-gray-300 text-sm">进入随机挑战领域，每日难题与无限深渊等待征服</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-yellow-400">每日挑战: 活跃</span>
                  <span className="text-red-400">深渊: 开放</span>
                </div>
              </button>




              {/* 势力系统 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('faction-system');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-red-600/20 to-rose-600/20 hover:from-red-500/30 hover:to-rose-500/30 border border-red-500/30 hover:border-red-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">⚔️</div>
                <h3 className="text-xl font-bold text-red-400 mb-2">组织协议网络</h3>
                <p className="text-gray-300 text-sm">与支配夜城的各大势力建立底层协议连接，换取核心资源</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-blue-400">当前契约: 中立</span>
                  <span className="text-orange-400">信任分: 1250</span>
                </div>
              </button>

              {/* 居民神经连接 (原 AI 智能系统) */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('ai-system');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-emerald-600/20 to-teal-600/20 hover:from-emerald-500/30 hover:to-teal-500/30 border border-emerald-500/30 hover:border-emerald-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🤖</div>
                <h3 className="text-xl font-bold text-emerald-400 mb-2">居民神经连接</h3>
                <p className="text-gray-300 text-sm">接入并解析关键 NPC 的意识流，干预动态剧情走向</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">信号源: 5</span>
                  <span className="text-green-400">链路状态: 稳定</span>
                </div>
              </button>

              {/* 多人游戏系统 */}
              <button
                onClick={() => {
                  triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                  onNavigate('multiplayer');
                }}
                onMouseEnter={() => triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER)}
                className="group bg-gradient-to-br from-blue-600/20 to-indigo-600/20 hover:from-blue-500/30 hover:to-indigo-500/30 border border-blue-500/30 hover:border-blue-400/50 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">🌐</div>
                <h3 className="text-xl font-bold text-blue-400 mb-2">多节点实时共振</h3>
                <p className="text-gray-300 text-sm">同步多个维度的觉醒者意识，进行协作合成或战术竞技</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-cyan-400">活跃节点: 128</span>
                  <span className="text-green-400">子网络: 15</span>
                </div>
              </button>


              {/* 高级系统卡片已隐藏，因为导航栏已有对应页签 */}
            </div>



            {/* 系统设置卡片已移至上方导航栏 */}


          </TabsContent>

          {/* 统计面板 */}
          <TabsContent value="stats" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 快速统*/}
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
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">公会:</span>
                      <span className="text-purple-400 font-medium">{playerStats.guild}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">公会等级:</span>
                      <span className="text-orange-400 font-medium">{playerStats.guild_rank}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">总里程:</span>
                      <span className="text-cyan-400 font-mono">{playerStats.total_distance}km</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">完美配送:</span>
                      <span className="text-green-400 font-mono">{playerStats.perfect_deliveries}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">战斗胜利:</span>
                      <span className="text-red-400 font-mono">{playerStats.combat_victories}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-400 w-24">游戏时长:</span>
                      <span className="text-yellow-400 font-mono">{playerStats.playtime_hours}小时</span>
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
                      <Badge className={`${news.priority === "警告" ? "bg-red-600/50 text-red-200" :
                        news.priority === "通知" ? "bg-yellow-600/50 text-yellow-200" :
                          "bg-green-600/50 text-green-200"
                        }`}>
                        {news.priority}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {news.category} {news.timestamp}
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
              {/* 音效设置 */}
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-400" />
                    音效系统控制
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AudioControlPanel />
                </CardContent>
              </Card>

              {/* 视觉效果设置 */}
              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-purple-400" />
                    视觉特效调节
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <VisualEffectsControlPanel />
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-red-500/20 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Settings className="w-5 h-5 text-red-500" />
                    系统操作与账户安全
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    管理您的神经链接连接状态
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                        // 触发登出
                        (window as any).dispatchLogout();
                      }}
                      className="group flex flex-col items-center justify-center p-6 bg-red-900/10 border border-red-500/30 rounded-xl hover:bg-red-900/30 hover:border-red-500 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-red-900/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <div className="w-6 h-6 border-2 border-red-500 rounded-full relative">
                          <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full -mt-1 -mr-1"></div>
                        </div>
                      </div>
                      <span className="text-red-400 font-bold text-lg mb-1">断开连接 (Logout)</span>
                      <span className="text-xs text-red-500/60 font-mono text-center">终止当前会话并将意识撤回到登录界面</span>
                    </button>

                    <button
                      onClick={() => {
                        triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
                        setDialogState({
                          open: true,
                          title: '建立新身份协议 //',
                          description: '请输入新厨师的代号。这将创建一个全新的独立存档节点。',
                          variant: 'input',
                          inputPlaceholder: '如: Cyber_Chef_007',
                          onConfirm: (name: string) => {
                            // 这里无法直接调用 createUser，因为它是 AccountSelector 的内部逻辑
                            // 我们其实应该重构 AccountSelector 让它负责所有账户逻辑
                            // 临时方案：提示用户去顶部切换，或者把 createUser 提到 MainMenu
                            alert("请使用顶部导航栏的账户切换器进行快速切换，以确保数据隔离安全。 (TODO: Refactor)");
                          }
                        });
                      }}
                      className="group flex flex-col items-center justify-center p-6 bg-blue-900/10 border border-blue-500/30 rounded-xl hover:bg-blue-900/30 hover:border-blue-500 transition-all duration-300"
                    >
                      <User className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
                      <span className="text-blue-400 font-bold text-lg mb-1">账户管理</span>
                      <span className="text-xs text-blue-500/60 font-mono text-center">查看或切换其他存档 (位于顶部导航栏)</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="mt-6">
            <AdvancedSystems onNavigate={onNavigate as (screen: 'game' | 'cooking' | 'recipe' | 'advanced') => void} />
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
                <span className="text-yellow-400 font-mono text-sm">量子 {quantumCoins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono text-sm">觉醒 {awakeningLevel}%</span>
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

      <CyberDialog
        open={dialogState.open}
        onOpenChange={(open) => setDialogState(prev => ({ ...prev, open }))}
        title={dialogState.title}
        description={dialogState.description}
        variant={dialogState.variant}
        inputPlaceholder={dialogState.inputPlaceholder}
        onConfirm={dialogState.onConfirm}
      />
    </div >
  );
}

export { MainMenu };
export default MainMenu;
