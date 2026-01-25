import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import { Input } from "@/shared/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import {
  Trophy,
  Medal,
  Crown,
  Star,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  RefreshCw,
  Users,
  Clock,
  Target,
  Zap,
  Gift,
  Calendar,
  BarChart3,
  Award,
  Flame,
  ChevronUp,
  ChevronDown,
  ArrowLeft
} from "lucide-react";
import NavigationBar from "@/widgets/NavigationBar";
import { leaderboardManager, realtimeSystem, LeaderboardEntry, LeaderboardConfig } from "@/data/leaderboard-system";

interface EnhancedLeaderboardProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  currentPlayer?: {
    id: string;
    name: string;
    avatar: string;
  };
}

export function EnhancedLeaderboard({ onNavigate, onBack, currentPlayer }: EnhancedLeaderboardProps) {
  const [activeTab, setActiveTab] = useState<'cooking' | 'delivery' | 'faction' | 'overall'>('overall');
  const [timeframe, setTimeframe] = useState<'all-time' | 'weekly' | 'monthly'>('all-time');
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [playerRank, setPlayerRank] = useState<number>(-1);
  const [stats, setStats] = useState<any>({});

  // 初始化实时更新系
  useEffect(() => {
    realtimeSystem.start();

    return () => {
      realtimeSystem.stop();
    };
  }, []);

  // 加载排行榜数
  useEffect(() => {
    loadLeaderboard();

    // 注册更新回调
    const leaderboardType = `${activeTab}-${timeframe}`;
    leaderboardManager.onLeaderboardUpdate(leaderboardType, (data: LeaderboardEntry[]) => {
      setLeaderboardData(data || []);
      setLastUpdate(new Date());
    });
  }, [activeTab, timeframe]);

  // 加载玩家排名
  useEffect(() => {
    if (currentPlayer) {
      const config: LeaderboardConfig = {
        type: activeTab,
        timeframe,
        limit: 100,
        updateInterval: 30000
      };

      const rank = leaderboardManager.getPlayerRank(currentPlayer.id, config);
      setPlayerRank(rank);
    }
  }, [activeTab, timeframe, currentPlayer, leaderboardData]);

  // 加载统计信息
  useEffect(() => {
    const leaderboardStats = leaderboardManager.getLeaderboardStats();
    setStats(leaderboardStats);
  }, []);

  const loadLeaderboard = async () => {
    setIsLoading(true);

    try {
      const config: LeaderboardConfig = {
        type: activeTab,
        timeframe,
        limit: 50,
        updateInterval: 30000
      };

      const data = leaderboardManager.getLeaderboard(config);
      setLeaderboardData(data);
    } catch (error) {
      console.error('加载排行榜失', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    loadLeaderboard();
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-300" />;
      case 3: return <Trophy className="w-6 h-6 text-orange-400" />;
      default: return <span className="w-6 h-6 flex items-center justify-center text-gray-400 font-bold">{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-orange-500';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-red-500';
    if (rank <= 10) return 'from-purple-400 to-blue-500';
    if (rank <= 50) return 'from-blue-400 to-cyan-500';
    return 'from-gray-400 to-gray-600';
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'cooking': return <Target className="w-4 h-4" />;
      case 'delivery': return <Zap className="w-4 h-4" />;
      case 'faction': return <Users className="w-4 h-4" />;
      case 'overall': return <Trophy className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'cooking': return '烹饪大师';
      case 'delivery': return '配送之王';
      case 'faction': return '势力领袖';
      case 'overall': return '综合排名';
      default: return '排行';
    }
  };

  const getStatLabel = (key: string) => {
    const labels: Record<string, string> = {
      level: '等级',
      playTime: '游戏时长',
      achievements: '成就',
      totalDishes: '总菜品',
      perfectDishes: '完美料理',
      avgRating: '平均评分',
      totalDeliveries: '总配送',
      onTimeRate: '准时率',
      totalTips: '总小费',
      faction: '所属势力',
      reputation: '声望',
      contribution: '贡献度',
      totalCredits: '总资产',
      ordersCompleted: '完成订单',
      distanceTraveled: '行驶距离'
    };
    return labels[key] || key;
  };

  const filteredData = leaderboardData.filter(entry =>
    entry.playerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5"></div>

      {/* 顶部标题和统*/}
      <header className="mb-6 relative z-10">
        <Card className="bg-black/60 backdrop-blur-md border-purple-500/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    觉醒者序位中心
                  </h1>
                  <p className="text-gray-400">全球网络数据流校准系统</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-gray-400">总玩家数</div>
                  <div className="text-xl font-bold text-purple-400">{stats.totalPlayers || 0}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">今日活跃</div>
                  <div className="text-xl font-bold text-blue-400">{stats.activeToday || 0}</div>
                </div>
                <Button
                  onClick={handleRefresh}
                  size="sm"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  disabled={isLoading}
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      </header>

      {/* 玩家当前排名卡片 */}
      {currentPlayer && playerRank > 0 && (
        <Card className="mb-6 bg-gray-900/40 backdrop-blur-xl border-cyan-500/50 relative z-10 shadow-[0_0_20px_rgba(6,182,212,0.15)] overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{currentPlayer.avatar}</div>
                <div>
                  <h3 className="font-bold text-cyan-400 text-lg">{currentPlayer.name}</h3>
                  <p className="text-sm text-cyan-100/60">你的当前排名</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-cyan-400">#{playerRank}</div>
                <div className="text-sm text-gray-400">{getTabLabel(activeTab)}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
        {/* 左侧控制面板 */}
        <div className="space-y-4">
          {/* 排行榜类型选择 */}
          <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
            <CardHeader>
              <CardTitle className="text-purple-400 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                排行榜类
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { id: 'overall', label: '综合排名', icon: <Trophy className="w-4 h-4" /> },
                { id: 'cooking', label: '烹饪大师', icon: <Target className="w-4 h-4" /> },
                { id: 'delivery', label: '配送之王', icon: <Zap className="w-4 h-4" /> },
                { id: 'faction', label: '势力领袖', icon: <Users className="w-4 h-4" /> }
              ].map(({ id, label, icon }) => (
                <Button
                  key={id}
                  variant={activeTab === id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab(id as any)}
                  className={`w-full justify-start ${activeTab === id
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                    : "bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800"
                    }`}
                >
                  {icon}
                  <span className="ml-2">{label}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* 时间范围选择 */}
          <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
            <CardHeader>
              <CardTitle className="text-blue-400 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                时间范围
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { id: 'all-time', label: '全时段', icon: <Clock className="w-4 h-4" /> },
                { id: 'monthly', label: '本月', icon: <Calendar className="w-4 h-4" /> },
                { id: 'weekly', label: '本周', icon: <Flame className="w-4 h-4" /> }
              ].map(({ id, label, icon }) => (
                <Button
                  key={id}
                  variant={timeframe === id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeframe(id as any)}
                  className={`w-full justify-start ${timeframe === id
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white"
                    : "bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800"
                    }`}
                >
                  {icon}
                  <span className="ml-2">{label}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* 搜索功能 */}
          <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <Search className="w-5 h-5" />
                搜索玩家
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="输入玩家名称..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
            </CardContent>
          </Card>

          {/* 奖励信息 */}
          <Card className="bg-black/40 backdrop-blur-md border-yellow-500/30">
            <CardHeader>
              <CardTitle className="text-yellow-400 flex items-center gap-2">
                <Gift className="w-5 h-5" />
                排名奖励
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm"></span>
                  </div>
                  <span className="text-xs text-yellow-400">10,000信用</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Medal className="w-4 h-4 text-gray-300" />
                    <span className="text-sm"></span>
                  </div>
                  <span className="text-xs text-gray-300">7,500信用</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-orange-400" />
                    <span className="text-sm"></span>
                  </div>
                  <span className="text-xs text-orange-400">5,000信用</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">0</span>
                  </div>
                  <span className="text-xs text-purple-400">2,000信用</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 主要排行榜区*/}
        <div className="lg:col-span-3 space-y-4">
          {/* 排行榜标*/}
          <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getTabIcon(activeTab)}
                  <h2 className="text-xl font-bold text-white">{getTabLabel(activeTab)}</h2>
                  <Badge className="bg-purple-600/30 text-purple-300">
                    {timeframe === 'all-time' ? '全时段' : timeframe === 'monthly' ? '本月' : '本周'}
                  </Badge>
                </div>
                <div className="text-sm text-gray-400">
                  最后更 {lastUpdate.toLocaleTimeString()}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 排行榜列*/}
          <div className="space-y-3">
            {isLoading ? (
              <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
                <CardContent className="p-8 text-center">
                  <div className="animate-spin w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-gray-400">加载排行榜数据中...</p>
                </CardContent>
              </Card>
            ) : filteredData.length === 0 ? (
              <Card className="bg-black/40 backdrop-blur-md border-gray-600/50">
                <CardContent className="p-8 text-center">
                  <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">暂无排行榜数</p>
                </CardContent>
              </Card>
            ) : (
              filteredData.map((entry, index) => (
                <Card
                  key={entry.playerId}
                  className={`group cursor-pointer transition-all duration-300 hover:scale-102 bg-black/40 backdrop-blur-md border-gray-600/50 hover:border-cyan-400/50 relative overflow-hidden ${currentPlayer?.id === entry.playerId ? 'ring-2 ring-cyan-400/50 bg-cyan-900/20' : ''
                    }`}
                >
                  {/* 排名背景效果 */}
                  {entry.rank <= 3 && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${getRankColor(entry.rank)} opacity-10`}></div>
                  )}

                  <CardContent className="p-4 relative">
                    <div className="flex items-center gap-4">
                      {/* 排名 */}
                      <div className="flex items-center gap-2 min-w-[60px]">
                        {getRankIcon(entry.rank)}
                        <div className="flex items-center">
                          {entry.change > 0 && <ChevronUp className="w-4 h-4 text-green-400" />}
                          {entry.change < 0 && <ChevronDown className="w-4 h-4 text-red-400" />}
                          {entry.change === 0 && <span className="w-4 h-4 text-gray-400">-</span>}
                        </div>
                      </div>

                      {/* 玩家信息 */}
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-2xl">
                          {entry.avatar}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className={`font-bold ${currentPlayer?.id === entry.playerId ? 'text-cyan-400' : 'text-white'}`}>
                              {entry.playerName}
                            </h3>
                            {entry.badge && (
                              <span className="text-lg">{entry.badge}</span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400 mt-1">
                            {Object.entries(entry.stats).map(([key, value]) => (
                              <span key={key} className="whitespace-nowrap">{getStatLabel(key)}: {String(value)}</span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 分数 */}
                      <div className="text-right min-w-[120px] ml-4">
                        <div className="text-lg font-bold text-yellow-400 truncate">
                          {entry.score.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-400">积分</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 底部操作*/}
      <div className="fixed bottom-4 left-4 right-4 z-50">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-black/80 backdrop-blur-md border-gray-600/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <NavigationBar
                    onBack={onBack}
                    position="relative"
                  />

                  {/* 玩家个人信息固定显示 */}
                  {currentPlayer && playerRank > 0 && (
                    <div className="flex items-center gap-3 px-4 py-2 bg-cyan-900/40 border border-cyan-500/30 rounded-lg shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                      <span className="text-cyan-400 font-bold">#{playerRank}</span>
                      <span className="text-white font-medium">{currentPlayer.name}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400">总菜 {stats.totalDishes?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-400" />
                    <span className="text-blue-400">总配 {stats.totalDeliveries?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-400" />
                    <span className="text-green-400">实时更新</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 粒子效果 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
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

export default EnhancedLeaderboard;
