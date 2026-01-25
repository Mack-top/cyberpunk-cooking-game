import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Progress } from '@/shared/ui/progress';
import {
  MapPin,
  Clock,
  Star,
  Zap,
  Target,
  Trophy,
  Users,
  Database,
  Lock,
  Eye,
  Gamepad2,
  Pause,
  Play,
  Settings,
  X,
  Info,
  Shield
} from 'lucide-react';
import worldData from '../data/db/game_world.json';
import NavigationBar from '@/widgets/NavigationBar';
import { useUser } from '../contexts/UserContext';

// 接口定义
interface Mission {
  id: string;
  name: string;
  description: string;
  type: string;
  difficulty: number;
  rewards: {
    experience: number;
    credits: number;
    reputation?: number;
  };
  isCompleted: boolean;
  isActive: boolean;
  progress: number;
  maxProgress: number;
  requirements?: string[];
}

interface Challenge {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  rewards: {
    experience: number;
    credits: number;
    items?: string[];
  };
  requirements?: string[];
  timeLimit?: number;
  isCompleted: boolean;
  isLocked: boolean;
}

interface MapArea {
  id: string;
  name: string;
  description: string;
  level: number;
  position: { x: number; y: number };
  isUnlocked: boolean;
  isCompleted: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'master';
  environment: {
    temperature: number;
    humidity: number;
    radiation: number;
    atmosphere: string;
  };
  missions: Mission[];
  challenges: Challenge[];
  npcs?: string[];
  resources?: string[];
  threats?: string[];
  lore?: {
    history: string;
    culture: string;
    significance: string;
  };
  statistics?: {
    completionRate: number;
    averageTime: number;
    playerCount: number;
    difficulty: number;
  };
}

// Data mapping configuration moved inside component for account persistence

// 量子时间显示组件
const QuantumTimeDisplay: React.FC = () => {
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [isTimeFlowing, setIsTimeFlowing] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTimeFlowing) {
        setQuantumTime(new Date());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimeFlowing]);

  const formatQuantumTime = (date: Date) => {
    const year = date.getFullYear() + 100; // 未来时间
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}.${month}.${day} ${hours}:${minutes}:${seconds} `;
  };

  return (
    <div className="flex items-center space-x-2 bg-cyan-900/30 px-3 py-1 rounded-lg border border-cyan-500/30">
      <Clock className="w-4 h-4 text-cyan-400" />
      <span className="text-cyan-300 font-mono text-sm">
        量子时间: {formatQuantumTime(quantumTime)}
      </span>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setIsTimeFlowing(!isTimeFlowing)}
        className="p-1 h-6 w-6 text-cyan-400 hover:text-cyan-300"
      >
        {isTimeFlowing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </Button>
    </div>
  );
};

interface WorldMapProps {
  onNavigate: (screen: string, data?: Record<string, unknown>) => void;
  onBack: () => void;
}

// 主世界地图组
const WorldMap: React.FC<WorldMapProps> = ({ onBack }) => {
  const { gameStats } = useUser();
  const [selectedArea, setSelectedArea] = useState<MapArea | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 从持久化存储映射数据
  const playerLevel = gameStats.level;
  const playerStats = {
    experience: gameStats.exp,
    credits: gameStats.quantumCoins,
    reputation: Object.values(gameStats.reputation || {}).reduce((a, b) => a + b, 0)
  };

  const gameAreas: MapArea[] = worldData.sectors.map((sector: { id: string; name: string; description: string; threatLevel: number; locations: { coords: { x: number; y: number } }[]; unlocked?: boolean }) => ({
    id: sector.id,
    name: sector.name,
    description: sector.description,
    level: sector.threatLevel * 10,
    position: sector.locations[0]?.coords || { x: 50, y: 50 },
    isUnlocked: sector.unlocked || (gameStats.unlockedAreas || []).includes(sector.id),
    isCompleted: (gameStats.completedMissions || []).some(mId => mId.startsWith(sector.id)),
    difficulty: sector.threatLevel > 0.4 ? 'advanced' : 'intermediate',
    environment: {
      temperature: 25,
      humidity: 60,
      radiation: 10,
      atmosphere: '标准'
    },
    missions: [],
    challenges: [],
    npcs: [],
    resources: [],
    threats: [],
    lore: { history: '未知', culture: '未知', significance: '未知' },
    statistics: { completionRate: 0, averageTime: 0, playerCount: 0, difficulty: 0 }
  }));

  const handleAreaClick = (area: MapArea) => {
    if (area.isUnlocked) {
      setSelectedArea(area);
      setIsModalOpen(true);
    }
  };

  const handleStartMission = (missionId: string) => {
    console.log('开始任', missionId);
    // 这里可以添加任务开始逻辑
  };

  const handleStartChallenge = (challengeId: string) => {
    console.log('开始挑', challengeId);
    // 这里可以添加挑战开始逻辑
  };

  const getAreaStatusColor = (area: MapArea) => {
    if (!area.isUnlocked) return 'bg-gray-600 border-gray-500';
    if (area.isCompleted) return 'bg-green-600 border-green-400';
    return 'bg-cyan-600 border-cyan-400';
  };

  const getAreaStatusIcon = (area: MapArea) => {
    if (!area.isUnlocked) return <Lock className="w-4 h-4" />;
    if (area.isCompleted) return <Trophy className="w-4 h-4" />;
    return <MapPin className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <ParticleEffect />

      {/* 顶部状态栏 */}
      <div className="relative z-10 p-4 border-b border-cyan-500/30 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <Gamepad2 className="w-6 h-6" />
              觉醒城市地理核心
            </h1>
            <QuantumTimeDisplay />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-blue-900/30 px-3 py-1 rounded-lg border border-blue-500/30">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-medium">Lv.{playerLevel}</span>
            </div>
            <div className="flex items-center space-x-2 bg-green-900/30 px-3 py-1 rounded-lg border border-green-500/30">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-white font-medium">{playerStats.experience} EXP</span>
            </div>
            <div className="flex items-center space-x-2 bg-yellow-900/30 px-3 py-1 rounded-lg border border-yellow-500/30">
              <Database className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-medium">{playerStats.credits} 信用</span>
            </div>
            <div className="flex items-center space-x-2 bg-purple-900/30 px-3 py-1 rounded-lg border border-purple-500/30">
              <Users className="w-4 h-4 text-purple-400" />
              <span className="text-white font-medium">{playerStats.reputation} 声望</span>
            </div>
          </div>
        </div>
      </div>

      {/* 主地图区*/}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-cyan-300 mb-2">超联结地理矩阵</h2>
              <p className="text-gray-400">扫描全息地理节点，定位未知时空坐标</p>
            </div>
            <NavigationBar
              onBack={onBack}
              position="relative"
              className="mt-2"
            />
          </div>

          <div className="mb-4 flex items-center justify-between bg-gray-900/30 p-4 rounded-lg border border-cyan-500/20 relative">

            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => { setSelectedArea(null); setIsModalOpen(false); }}
                className="text-cyan-400 border-cyan-500/50 hover:bg-cyan-500/20"
              >
                <Eye className="w-4 h-4 mr-2" />
                全览模式
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => alert("任务追踪已启用：高亮显示当前进行中的任务区域")}
                className="text-green-400 border-green-500/50 hover:bg-green-500/20"
              >
                <Target className="w-4 h-4 mr-2" />
                任务追踪
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => alert("地图设置功能暂未开放")}
                className="text-purple-400 border-purple-500/50 hover:bg-purple-500/20"
              >
                <Settings className="w-4 h-4 mr-2" />
                地图设置
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">缩放:</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
                onClick={() => alert("缩放功能开发中")}
              >
                <span className="text-lg">-</span>
              </Button>
              <span className="text-sm text-white px-2">100%</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
                onClick={() => alert("缩放功能开发中")}
              >
                <span className="text-lg">+</span>
              </Button>
            </div>
          </div>

          {/* 地图网格 */}
          <div className="relative bg-gray-900/50 rounded-xl border border-cyan-500/30 p-8 min-h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-xl"></div>

            {/* 网格背景 */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" className="w-full h-full">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="cyan" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* 动态扫描线效果 */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse opacity-30"
                style={{
                  top: '20%',
                  animation: 'scan 4s linear infinite'
                }}>
              </div>
              <div className="absolute w-0.5 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-pulse opacity-30"
                style={{
                  left: '30%',
                  animation: 'scan-vertical 6s linear infinite'
                }}>
              </div>
            </div>

            {/* 区域连接路径 */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(6, 182, 212, 0)" />
                  <stop offset="50%" stopColor="rgba(6, 182, 212, 0.6)" />
                  <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
                </linearGradient>
              </defs>

              {/* 新手区到商业区的路径 */}
              <path
                d="M 20 30 Q 40 25 60 40"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                fill="none"
                className="animate-pulse"
              />

              {/* 商业区到工业区的路径 */}
              <path
                d="M 60 40 Q 70 55 80 70"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '1s' }}
              />

              {/* 工业区到地下黑市的路*/}
              <path
                d="M 80 70 Q 55 75 30 80"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '2s' }}
              />

              {/* 商业区到天空花园的路*/}
              <path
                d="M 60 40 Q 65 27 70 15"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '3s' }}
              />

              {/* 天空花园到量子厨房的路径 */}
              <path
                d="M 70 15 Q 60 32 50 50"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '4s' }}
              />
            </svg>

            {/* 区域节点 */}
            <div className="relative h-full">
              {gameAreas.map((area) => (
                <div
                  key={area.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{
                    left: `${area.position.x}% `,
                    top: `${area.position.y}% `
                  }}
                  onClick={() => handleAreaClick(area)}
                >
                  {/* 区域节点 */}
                  <div className={`
w - 16 h - 16 rounded - full border - 2 flex items - center justify - center
transition - all duration - 300 group - hover: scale - 110
                    ${getAreaStatusColor(area)}
                    ${area.isUnlocked ? 'hover:shadow-lg hover:shadow-cyan-500/50' : 'opacity-50'}
`}>
                    {getAreaStatusIcon(area)}
                  </div>

                  {/* 区域标签 */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-center">
                    <div className="bg-black/80 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                      {area.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      Lv.{area.level}
                    </div>
                  </div>

                  {/* 连接*/}
                  {area.id === 'commercial-district' && (
                    <div className="absolute right-full top-1/2 w-32 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent transform -translate-y-1/2"></div>
                  )}
                  {area.id === 'industrial-zone' && (
                    <div className="absolute right-full top-1/2 w-24 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent transform -translate-y-1/2 rotate-45 origin-right"></div>
                  )}

                  {/* 悬浮信息卡片 */}
                  {area.isUnlocked && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <Card className="w-64 bg-gray-900/95 border-cyan-500/50">
                        <CardContent className="p-3">
                          <h3 className="font-semibold text-cyan-300 mb-1">{area.name}</h3>
                          <p className="text-xs text-gray-400 mb-2">{area.description}</p>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-500">难度: {area.difficulty}</span>
                            <span className="text-gray-500">完成 {(area.statistics?.completionRate || 0)}%</span>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs text-cyan-400 border-cyan-500/50">
                              {area.missions.length} 任务
                            </Badge>
                            <Badge variant="outline" className="text-xs text-purple-400 border-purple-500/50">
                              {area.challenges.length} 挑战
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 地图图例 */}
            <div className="absolute bottom-4 right-4 bg-black/80 p-4 rounded-lg border border-cyan-500/30">
              <h4 className="text-sm font-semibold text-cyan-300 mb-2">图例</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-600 border border-gray-500"></div>
                  <span className="text-gray-400">锁定区域</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-cyan-600 border border-cyan-400"></div>
                  <span className="text-gray-400">可用区域</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-600 border border-green-400"></div>
                  <span className="text-gray-400">已完</span>
                </div>
              </div>
            </div>
          </div>

          {/* 快速统*/}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gray-900/50 border-cyan-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-cyan-300">{gameAreas.filter(a => a.isUnlocked).length}</div>
                <div className="text-sm text-gray-400">已解锁区</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-green-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-300">
                  {gameAreas.reduce((sum, area) => sum + area.missions.filter(m => m.isCompleted).length, 0)}
                </div>
                <div className="text-sm text-gray-400">已完成任</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-yellow-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {gameAreas.reduce((sum, area) => sum + area.challenges.filter(c => c.isCompleted).length, 0)}
                </div>
                <div className="text-sm text-gray-400">已完成挑</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-purple-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-300">
                  {Math.round(gameAreas.reduce((sum, area) => sum + (area.statistics?.completionRate || 0), 0) / gameAreas.length)}%
                </div>
                <div className="text-sm text-gray-400">总体完成</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* 区域详情弹窗 */}
      {selectedArea && (
        <AreaDetailModal
          area={selectedArea}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onStartMission={handleStartMission}
          onStartChallenge={handleStartChallenge}
        />
      )}
    </div>
  );
};

export { WorldMap };

// CSS 动画样式（通过内联样式注入
const injectStyles = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
@keyframes scan {
  0 % { transform: translateY(-100 %); }
  100 % { transform: translateY(600px); }
}

@keyframes scan - vertical {
  0 % { transform: translateX(-100 %); }
  100 % { transform: translateX(800px); }
}

@keyframes pulse - glow {
  0 %, 100 % {
    box- shadow: 0 0 5px rgba(6, 182, 212, 0.5);
  transform: scale(1);
}
50 % {
  box- shadow: 0 0 20px rgba(6, 182, 212, 0.8);
transform: scale(1.05);
      }
    }

@keyframes float {
  0 %, 100 % { transform: translateY(0px); }
  50 % { transform: translateY(-10px); }
}

@keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
}

@keyframes matrix - rain {
  0 % { transform: translateY(-100vh); opacity: 0; }
  10 % { opacity: 1; }
  90 % { opacity: 1; }
  100 % { transform: translateY(100vh); opacity: 0; }
}

@keyframes neon - flicker {
  0 %, 100 % { opacity: 1; }
  50 % { opacity: 0.8; }
  75 % { opacity: 0.9; }
}

@keyframes data - stream {
  0 % { transform: translateX(-100 %); }
  100 % { transform: translateX(100vw); }
}

@keyframes hologram - glitch {
  0 %, 100 % {
    transform: translateX(0);
    filter: hue - rotate(0deg);
  }
  20 % {
    transform: translateX(-2px);
    filter: hue - rotate(90deg);
  }
  40 % {
    transform: translateX(2px);
    filter: hue - rotate(180deg);
  }
  60 % {
    transform: translateX(-1px);
    filter: hue - rotate(270deg);
  }
  80 % {
    transform: translateX(1px);
    filter: hue - rotate(360deg);
  }
}
    
    .area - node {
  animation: float 3s ease -in -out infinite;
}
    
    .area - node: nth - child(2) {
  animation - delay: -1s;
}
    
    .area - node: nth - child(3) {
  animation - delay: -2s;
}
    
    .area - node:hover {
  animation: pulse - glow 1s ease -in -out infinite;
}
    
    .quantum - effect {
  animation: hologram - glitch 4s linear infinite;
}
    
    .matrix - code {
  animation: matrix - rain 8s linear infinite;
}
    
    .neon - text {
  animation: neon - flicker 2s ease -in -out infinite;
}
    
    .data - flow {
  animation: data - stream 6s linear infinite;
}
    
    .rotating - icon {
  animation: rotate 10s linear infinite;
}

    /* 自定义滚动条样式 */
    .custom - scrollbar:: -webkit - scrollbar {
  width: 8px;
}
    
    .custom - scrollbar:: -webkit - scrollbar - track {
  background: rgba(17, 24, 39, 0.5);
  border - radius: 4px;
}
    
    .custom - scrollbar:: -webkit - scrollbar - thumb {
  background: rgba(6, 182, 212, 0.5);
  border - radius: 4px;
}
    
    .custom - scrollbar:: -webkit - scrollbar - thumb:hover {
  background: rgba(6, 182, 212, 0.8);
}

    /* 赛博朋克风格边框效果 */
    .cyber - border {
  position: relative;
  border: 2px solid transparent;
  background: linear - gradient(45deg, rgba(6, 182, 212, 0.1), rgba(168, 85, 247, 0.1)) padding - box,
    linear - gradient(45deg, #06b6d4, #a855f7) border - box;
}
    
    .cyber - border::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear - gradient(45deg, #06b6d4, #a855f7);
  border - radius: inherit;
  z - index: -1;
  opacity: 0.3;
  filter: blur(4px);
}

    /* 全息投影效果 */
    .hologram {
  background: linear - gradient(
    45deg,
    rgba(6, 182, 212, 0.1) 0 %,
    rgba(168, 85, 247, 0.1) 25 %,
    rgba(6, 182, 212, 0.1) 50 %,
    rgba(168, 85, 247, 0.1) 75 %,
    rgba(6, 182, 212, 0.1) 100 %
      );
  background - size: 200 % 200 %;
  animation: hologram - shift 3s ease -in -out infinite;
}

@keyframes hologram - shift {
  0 %, 100 % { background- position: 0 % 50 %;
}
50 % { background- position: 100 % 50 %; }
    }

    /* 能量脉冲效果 */
    .energy - pulse {
  position: relative;
  overflow: hidden;
}
    
    .energy - pulse::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100 %;
  width: 100 %;
  height: 100 %;
  background: linear - gradient(
    90deg,
    transparent,
    rgba(6, 182, 212, 0.4),
    transparent
  );
  animation: energy - sweep 2s ease -in -out infinite;
}

@keyframes energy - sweep {
  0 % { left: -100 %; }
  100 % { left: 100 %; }
}

    /* 数据流效*/
    .data - stream - bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100 %;
  height: 100 %;
  background - image:
  linear - gradient(90deg, transparent 0 %, rgba(6, 182, 212, 0.1) 50 %, transparent 100 %),
    linear - gradient(0deg, transparent 0 %, rgba(168, 85, 247, 0.1) 50 %, transparent 100 %);
  background - size: 50px 50px, 30px 30px;
  animation: data - flow - bg 10s linear infinite;
  opacity: 0.3;
}

@keyframes data - flow - bg {
  0 % { transform: translate(0, 0); }
  100 % { transform: translate(50px, 30px); }
}

    /* 量子粒子效果 */
    .quantum - particles {
  position: absolute;
  width: 2px;
  height: 2px;
  background: #06b6d4;
  border - radius: 50 %;
  animation: quantum - float 8s ease -in -out infinite;
}

@keyframes quantum - float {
  0 %, 100 % {
    transform: translate(0, 0) scale(1);
        opacity: 0;
  }
  10 %, 90 % {
    opacity: 1;
  }
  50 % {
    transform: translate(100px, -50px) scale(1.5);
        opacity: 0.8;
  }
}

    /* 神经网络连接线效*/
    .neural - connection {
  stroke - dasharray: 5, 5;
  animation: neural - pulse 3s ease -in -out infinite;
}

@keyframes neural - pulse {
  0 %, 100 % {
    stroke- dashoffset: 0;
  opacity: 0.3;
}
50 % {
  stroke- dashoffset: 10;
opacity: 1;
      }
    }

    /* 终端文字效果 */
    .terminal - text {
  font - family: 'Courier New', monospace;
  color: #00ff00;
  text - shadow: 0 0 10px #00ff00;
  animation: terminal - blink 1s step - end infinite;
}

@keyframes terminal - blink {
  0 %, 50 % { opacity: 1; }
  51 %, 100 % { opacity: 0.7; }
}

    /* 电路板纹理效*/
    .circuit - pattern {
  background - image:
  radial - gradient(circle at 25 % 25 %, rgba(6, 182, 212, 0.1) 2px, transparent 2px),
    radial - gradient(circle at 75 % 75 %, rgba(168, 85, 247, 0.1) 2px, transparent 2px),
    linear - gradient(45deg, transparent 40 %, rgba(6, 182, 212, 0.05) 40 %, rgba(6, 182, 212, 0.05) 60 %, transparent 60 %);
  background - size: 20px 20px, 20px 20px, 40px 40px;
  background - position: 0 0, 10px 10px, 0 0;
}

    /* 全息扫描*/
    .scan - line {
  position: absolute;
  width: 100 %;
  height: 2px;
  background: linear - gradient(90deg, transparent, #06b6d4, transparent);
  animation: scan - horizontal 4s linear infinite;
}

@keyframes scan - horizontal {
  0 % { top: 0 %; opacity: 0; }
  10 %, 90 % { opacity: 1; }
  100 % { top: 100 %; opacity: 0; }
}

    /* 能量护盾效果 */
    .energy - shield {
  position: relative;
  border: 1px solid rgba(6, 182, 212, 0.5);
  box - shadow: 
        inset 0 0 20px rgba(6, 182, 212, 0.1),
    0 0 20px rgba(6, 182, 212, 0.2);
  animation: shield - pulse 2s ease -in -out infinite;
}

@keyframes shield - pulse {
  0 %, 100 % {
    box- shadow: 
          inset 0 0 20px rgba(6, 182, 212, 0.1),
    0 0 20px rgba(6, 182, 212, 0.2);
}
50 % {
  box- shadow: 
          inset 0 0 30px rgba(6, 182, 212, 0.2),
  0 0 30px rgba(6, 182, 212, 0.4);
      }
    }
`;

  if (!document.head.querySelector('#cyberpunk-styles')) {
    styleElement.id = 'cyberpunk-styles';
    document.head.appendChild(styleElement);
  }
};

// 在组件挂载时注入样式
if (typeof window !== 'undefined') {
  injectStyles();
}

// 粒子效果组件
const ParticleEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
    }> = [];

    // 创建粒子
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: ['#00ffff', '#ff00ff', '#ffff00'][Math.floor(Math.random() * 3)]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

// 区域详情弹窗组件
const AreaDetailModal: React.FC<{
  area: MapArea;
  isOpen: boolean;
  onClose: () => void;
  onStartMission: (missionId: string) => void;
  onStartChallenge: (challengeId: string) => void;
}> = ({ area, isOpen, onClose, onStartMission, onStartChallenge }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-orange-400';
      case 'extreme': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getMissionTypeColor = (type: string) => {
    switch (type) {
      case 'main': return 'bg-blue-500';
      case 'side': return 'bg-green-500';
      case 'daily': return 'bg-yellow-500';
      case 'weekly': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden bg-gray-900/95 border-cyan-500/30">
        <CardHeader className="border-b border-cyan-500/30">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-cyan-300 flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                {area.name}
              </CardTitle>
              <p className="text-gray-400 mt-1">{area.description}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
              <TabsTrigger value="overview" className="data-[state=active]:bg-cyan-600">
                概览
              </TabsTrigger>
              <TabsTrigger value="missions" className="data-[state=active]:bg-cyan-600">
                任务
              </TabsTrigger>
              <TabsTrigger value="challenges" className="data-[state=active]:bg-cyan-600">
                挑战
              </TabsTrigger>
              <TabsTrigger value="lore" className="data-[state=active]:bg-cyan-600">
                背景
              </TabsTrigger>
            </TabsList>

            <div className="max-h-[60vh] overflow-y-auto p-6">
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      基本信息
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">等级要求:</span>
                        <span className="text-white">Lv.{area.level}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">难度:</span>
                        <Badge variant="outline" className={`${getDifficultyColor(area.difficulty)} border - current`}>
                          {area.difficulty}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">总完成率</span>
                        <span className="text-cyan-400">{area.statistics?.completionRate || 0}%</span>
                      </div>
                      <Progress value={area.statistics?.completionRate || 0} className="h-1" />
                      <div className="flex justify-between text-xs pt-1">
                        <span className="text-gray-400">活跃厨师</span>
                        <span className="text-purple-400">{area.statistics?.playerCount || 0}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      环境信息
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">温度:</span>
                        <span className="text-white">{area.environment.temperature}°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">湿度:</span>
                        <span className="text-white">{area.environment.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">辐射:</span>
                        <span className={area.environment.radiation > 10 ? 'text-red-400' : 'text-green-400'}>
                          {area.environment.radiation} mSv/h
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">大气:</span>
                        <span className="text-white">{area.environment.atmosphere}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    区域资源
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">NPC角色</h4>
                      <div className="space-y-1">
                        {area.npcs?.map((npc, index) => (
                          <div key={index} className="text-sm text-gray-400 bg-gray-800/50 px-2 py-1 rounded">
                            {npc}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">可用资源</h4>
                      <div className="space-y-1">
                        {area.resources?.map((resource, index) => (
                          <div key={index} className="text-sm text-green-400 bg-gray-800/50 px-2 py-1 rounded">
                            {resource}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">潜在威胁</h4>
                      <div className="space-y-1">
                        {area.threats && area.threats.length > 0 ? area.threats.map((threat, index) => (
                          <div key={index} className="text-sm text-red-400 bg-gray-800/50 px-2 py-1 rounded">
                            {threat}
                          </div>
                        )) : (
                          <div className="text-sm text-gray-500 bg-gray-800/50 px-2 py-1 rounded">
                            无已知威胁
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="missions" className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  可用任务 ({area.missions.length})
                </h3>
                <div className="space-y-3">
                  {area.missions.map((mission: Mission) => (
                    <Card key={mission.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-white">{mission.name}</h4>
                              <Badge className={`${getMissionTypeColor(mission.type)} text - white text - xs`}>
                                {mission.type}
                              </Badge>
                              {mission.isCompleted && (
                                <Badge variant="outline" className="text-green-400 border-green-400">
                                  已完
                                </Badge>
                              )}
                              {mission.isActive && (
                                <Badge variant="outline" className="text-blue-400 border-blue-400">
                                  进行
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-400 mb-2">{mission.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>难度: {mission.difficulty}/10</span>
                              <span>经验: +{mission.rewards.experience}</span>
                              <span>信用 +{mission.rewards.credits}</span>
                              {mission.rewards.reputation && (
                                <span>声望: +{mission.rewards.reputation}</span>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Button
                              size="sm"
                              onClick={() => onStartMission(mission.id)}
                              disabled={mission.isCompleted}
                              className="bg-cyan-600 hover:bg-cyan-700"
                            >
                              {mission.isCompleted ? '已完成' : (mission.isActive ? '继续' : '开始')}
                            </Button>
                          </div>
                        </div>
                        {mission.isActive && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs text-gray-400">
                              <span>进度</span>
                              <span>{mission.progress}/{mission.maxProgress}</span>
                            </div>
                            <Progress
                              value={(mission.progress / mission.maxProgress) * 100}
                              className="h-2"
                            />
                          </div>
                        )}
                        {mission.requirements && (
                          <div className="mt-2">
                            <p className="text-xs text-gray-500 mb-1">前置要求:</p>
                            <div className="flex flex-wrap gap-1">
                              {mission.requirements?.map((req: string, index: number) => (
                                <Badge key={index} variant="outline" className="text-xs text-gray-400 border-gray-600">
                                  {req}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="challenges" className="space-y-4">
                <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  挑战任务 ({area.challenges.length})
                </h3>
                <div className="space-y-3">
                  {area.challenges.map((challenge) => (
                    <Card key={challenge.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-white">{challenge.name}</h4>
                              <Badge variant="outline" className={`${getDifficultyColor(challenge.difficulty)} border - current`}>
                                {challenge.difficulty}
                              </Badge>
                              {challenge.isCompleted && (
                                <Badge variant="outline" className="text-green-400 border-green-400">
                                  已完
                                </Badge>
                              )}
                              {challenge.isLocked && (
                                <Badge variant="outline" className="text-red-400 border-red-400">
                                  <Lock className="w-3 h-3 mr-1" />
                                  锁定
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-400 mb-2">{challenge.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>经验: +{challenge.rewards.experience}</span>
                              <span>信用 +{challenge.rewards.credits}</span>
                              {challenge.timeLimit && (
                                <span>时限: {Math.floor(challenge.timeLimit / 60)}分钟</span>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Button
                              size="sm"
                              onClick={() => onStartChallenge(challenge.id)}
                              disabled={challenge.isCompleted || challenge.isLocked}
                              className="bg-orange-600 hover:bg-orange-700"
                            >
                              {challenge.isCompleted ? '已完成' : (challenge.isLocked ? '锁定' : '挑战')}
                            </Button>
                          </div>
                        </div>
                        {challenge.requirements && (
                          <div className="mt-2">
                            <p className="text-xs text-gray-500 mb-1">解锁要求:</p>
                            <div className="flex flex-wrap gap-1">
                              {challenge.requirements.map((req, index) => (
                                <Badge key={index} variant="outline" className="text-xs text-gray-400 border-gray-600">
                                  {req}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {challenge.rewards.items && challenge.rewards.items.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-gray-500 mb-1">奖励物品:</p>
                            <div className="flex flex-wrap gap-1">
                              {challenge.rewards.items.map((item, index) => (
                                <Badge key={index} variant="outline" className="text-xs text-yellow-400 border-yellow-600">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="lore" className="space-y-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Clock className="w-5 h-5" />
                      历史背景
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{area.lore?.history}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Users className="w-5 h-5" />
                      文化特色
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{area.lore?.culture}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Star className="w-5 h-5" />
                      重要意义
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{area.lore?.significance}</p>
                  </div>

                  <div className="bg-gray-800/30 p-4 rounded-lg border border-cyan-500/20">
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Database className="w-5 h-5" />
                      统计数据
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-400">区域完成率</span>
                        <span className="text-cyan-400 font-mono">{(area.statistics?.completionRate || 0)}%</span>
                      </div>
                      <Progress value={area.statistics?.completionRate || 0} className="h-1" />
                      <div className="flex justify-between">
                        <span className="text-gray-400">平均用时:</span>
                        <span className="text-white">{Math.floor((area.statistics?.averageTime || 0) / 60)}分钟</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">玩家数量:</span>
                        <span className="text-white">{area.statistics?.playerCount?.toLocaleString() || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">难度评分:</span>
                        <span className="text-white">{area.statistics?.difficulty}/5.0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
