import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Medal, 
  Star, 
  TrendingUp, 
  Clock, 
  Zap, 
  Target, 
  Crown,
  Award,
  Users,
  Bike,
  Timer,
  Coins,
  Heart,
  Shield,
  Flame,
  ChevronUp,
  ChevronDown,
  Calendar,
  MapPin
} from "lucide-react";

interface DeliveryDriver {
  id: string;
  name: string;
  avatar: string;
  level: number;
  totalDeliveries: number;
  successRate: number;
  avgRating: number;
  totalEarnings: number;
  fastestDelivery: number; // 分钟
  longestStreak: number; // 连续成功配送
  awakening: number; // 觉醒度
  rank: number;
  rankChange: number; // 排名变化 (+1, -1, 0)
  specialTitle: string;
  isOnline: boolean;
  currentStreak: number;
  todayDeliveries: number;
  weeklyScore: number;
  monthlyScore: number;
}

interface LeaderboardStats {
  totalDrivers: number;
  activeDrivers: number;
  totalDeliveries: number;
  avgSuccessRate: number;
}

const mockDrivers: DeliveryDriver[] = [
  {
    id: "1",
    name: "量子闪电",
    avatar: "⚡",
    level: 28,
    totalDeliveries: 2847,
    successRate: 98.5,
    avgRating: 4.9,
    totalEarnings: 156780,
    fastestDelivery: 8.5,
    longestStreak: 127,
    awakening: 95,
    rank: 1,
    rankChange: 0,
    specialTitle: "传奇配送王",
    isOnline: true,
    currentStreak: 45,
    todayDeliveries: 23,
    weeklyScore: 2890,
    monthlyScore: 12450
  },
  {
    id: "2", 
    name: "赛博骑士",
    avatar: "🤖",
    level: 25,
    totalDeliveries: 2156,
    successRate: 97.2,
    avgRating: 4.8,
    totalEarnings: 134560,
    fastestDelivery: 9.2,
    longestStreak: 98,
    awakening: 88,
    rank: 2,
    rankChange: 1,
    specialTitle: "钢铁意志",
    isOnline: true,
    currentStreak: 32,
    todayDeliveries: 19,
    weeklyScore: 2654,
    monthlyScore: 11230
  },
  {
    id: "3",
    name: "夜城幽灵",
    avatar: "👻",
    level: 24,
    totalDeliveries: 1987,
    successRate: 96.8,
    avgRating: 4.7,
    totalEarnings: 128900,
    fastestDelivery: 10.1,
    longestStreak: 89,
    awakening: 82,
    rank: 3,
    rankChange: -1,
    specialTitle: "暗夜行者",
    isOnline: false,
    currentStreak: 0,
    todayDeliveries: 0,
    weeklyScore: 2341,
    monthlyScore: 10890
  },
  {
    id: "4",
    name: "数据流浪者",
    avatar: "🌊",
    level: 22,
    totalDeliveries: 1756,
    successRate: 95.4,
    avgRating: 4.6,
    totalEarnings: 112340,
    fastestDelivery: 11.3,
    longestStreak: 76,
    awakening: 75,
    rank: 4,
    rankChange: 2,
    specialTitle: "数据猎手",
    isOnline: true,
    currentStreak: 18,
    todayDeliveries: 15,
    weeklyScore: 2123,
    monthlyScore: 9876
  },
  {
    id: "5",
    name: "你",
    avatar: "🚀",
    level: 15,
    totalDeliveries: 456,
    successRate: 89.2,
    avgRating: 4.2,
    totalEarnings: 28900,
    fastestDelivery: 15.8,
    longestStreak: 23,
    awakening: 45,
    rank: 127,
    rankChange: 15,
    specialTitle: "新星崛起",
    isOnline: true,
    currentStreak: 8,
    todayDeliveries: 5,
    weeklyScore: 890,
    monthlyScore: 3240
  }
];

const leaderboardStats: LeaderboardStats = {
  totalDrivers: 2847,
  activeDrivers: 1923,
  totalDeliveries: 156789,
  avgSuccessRate: 87.3
};

type LeaderboardType = "overall" | "weekly" | "monthly" | "today";

export function Leaderboard() {
  const [selectedType, setSelectedType] = useState<LeaderboardType>("overall");
  const [selectedDriver, setSelectedDriver] = useState<DeliveryDriver | null>(null);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-300" />;
      case 3: return <Award className="w-6 h-6 text-orange-400" />;
      default: return <span className="w-6 h-6 flex items-center justify-center text-gray-400 font-bold">{rank}</span>;
    }
  };

  const getRankChangeIcon = (change: number) => {
    if (change > 0) return <ChevronUp className="w-4 h-4 text-green-400" />;
    if (change < 0) return <ChevronDown className="w-4 h-4 text-red-400" />;
    return <span className="w-4 h-4 text-gray-400">-</span>;
  };

  const getAwakeningLevel = (awakening: number) => {
    if (awakening >= 90) return { level: "觉醒大师", color: "text-purple-400", bg: "bg-purple-600/20" };
    if (awakening >= 80) return { level: "觉醒者", color: "text-blue-400", bg: "bg-blue-600/20" };
    if (awakening >= 60) return { level: "半觉醒", color: "text-green-400", bg: "bg-green-600/20" };
    if (awakening >= 40) return { level: "意识觉醒", color: "text-yellow-400", bg: "bg-yellow-600/20" };
    return { level: "沉睡者", color: "text-gray-400", bg: "bg-gray-600/20" };
  };

  const getScoreByType = (driver: DeliveryDriver, type: LeaderboardType) => {
    switch (type) {
      case "today": return driver.todayDeliveries * 100 + driver.currentStreak * 50;
      case "weekly": return driver.weeklyScore;
      case "monthly": return driver.monthlyScore;
      default: return driver.totalEarnings;
    }
  };

  const sortedDrivers = [...mockDrivers].sort((a, b) => {
    return getScoreByType(b, selectedType) - getScoreByType(a, selectedType);
  });

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-purple-500/5 to-cyan-500/5"></div>
      
      {/* 顶部标题 */}
      <header className="mb-6 relative z-10">
        <Card className="bg-black/60 backdrop-blur-md border-yellow-500/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                    量子配送排行榜
                  </h1>
                  <p className="text-gray-400">竞争激烈的配送员排名系统</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-400">实时更新</div>
                <div className="text-lg font-mono text-yellow-400">
                  {new Date().toLocaleTimeString('zh-CN', { hour12: false })}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </header>

      {/* 统计面板 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 relative z-10">
        <Card className="bg-black/40 backdrop-blur-sm border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-green-400" />
              <div>
                <div className="text-sm text-gray-400">总配送员</div>
                <div className="text-xl font-bold text-green-400">{leaderboardStats.totalDrivers.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-sm border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-blue-400" />
              <div>
                <div className="text-sm text-gray-400">在线配送员</div>
                <div className="text-xl font-bold text-blue-400">{leaderboardStats.activeDrivers.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bike className="w-8 h-8 text-purple-400" />
              <div>
                <div className="text-sm text-gray-400">总配送量</div>
                <div className="text-xl font-bold text-purple-400">{leaderboardStats.totalDeliveries.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-sm border-yellow-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-sm text-gray-400">平均成功率</div>
                <div className="text-xl font-bold text-yellow-400">{leaderboardStats.avgSuccessRate}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* 排行榜主体 */}
        <div className="lg:col-span-2 space-y-4">
          {/* 排行榜类型选择 */}
          <div className="flex gap-2 mb-4">
            {[
              { type: "overall" as LeaderboardType, label: "总排行", icon: <Trophy className="w-4 h-4" /> },
              { type: "monthly" as LeaderboardType, label: "月榜", icon: <Calendar className="w-4 h-4" /> },
              { type: "weekly" as LeaderboardType, label: "周榜", icon: <Flame className="w-4 h-4" /> },
              { type: "today" as LeaderboardType, label: "今日", icon: <Timer className="w-4 h-4" /> }
            ].map(({ type, label, icon }) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className={`${
                  selectedType === type 
                    ? "bg-gradient-to-r from-yellow-600 to-orange-600 text-white" 
                    : "bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800"
                }`}
              >
                {icon}
                <span className="ml-1">{label}</span>
              </Button>
            ))}
          </div>

          {/* 排行榜列表 */}
          <div className="space-y-3">
            {sortedDrivers.map((driver, index) => {
              const actualRank = index + 1;
              const isPlayer = driver.name === "你";
              
              return (
                <Card 
                  key={driver.id}
                  className={`group cursor-pointer transition-all duration-300 hover:scale-102 bg-black/40 backdrop-blur-md border-gray-600/50 hover:border-cyan-400/50 relative overflow-hidden ${
                    isPlayer ? 'ring-2 ring-cyan-400/50 bg-cyan-900/20' : ''
                  } ${selectedDriver?.id === driver.id ? 'ring-2 ring-yellow-400' : ''}`}
                  onClick={() => setSelectedDriver(driver)}
                >
                  {/* 背景光效 */}
                  {actualRank <= 3 && (
                    <div className={`absolute inset-0 ${
                      actualRank === 1 ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10' :
                      actualRank === 2 ? 'bg-gradient-to-r from-gray-400/10 to-gray-500/10' :
                      'bg-gradient-to-r from-orange-400/10 to-red-400/10'
                    } opacity-50`}></div>
                  )}
                  
                  <CardContent className="p-4 relative">
                    <div className="flex items-center gap-4">
                      {/* 排名 */}
                      <div className="flex items-center gap-2 min-w-[60px]">
                        {getRankIcon(actualRank)}
                        <div className="flex items-center">
                          {getRankChangeIcon(driver.rankChange)}
                          {driver.rankChange !== 0 && (
                            <span className={`text-xs ${driver.rankChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {Math.abs(driver.rankChange)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* 头像和基本信息 */}
                      <div className="flex items-center gap-3 flex-1">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-2xl">
                            {driver.avatar}
                          </div>
                          {driver.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className={`font-bold ${isPlayer ? 'text-cyan-400' : 'text-white'}`}>
                              {driver.name}
                            </h3>
                            <Badge className="bg-purple-600/30 text-purple-300 text-xs">
                              Lv.{driver.level}
                            </Badge>
                            {driver.specialTitle && (
                              <Badge className="bg-yellow-600/30 text-yellow-300 text-xs">
                                {driver.specialTitle}
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                            <div className="flex items-center gap-1">
                              <Bike className="w-3 h-3" />
                              <span>{driver.totalDeliveries}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-400" />
                              <span>{driver.avgRating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="w-3 h-3 text-green-400" />
                              <span>{driver.successRate}%</span>
                            </div>
                            {driver.currentStreak > 0 && (
                              <div className="flex items-center gap-1">
                                <Flame className="w-3 h-3 text-orange-400" />
                                <span>{driver.currentStreak}连胜</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 分数显示 */}
                      <div className="text-right">
                        <div className="text-lg font-bold text-yellow-400">
                          {getScoreByType(driver, selectedType).toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-400">
                          {selectedType === "today" ? "今日积分" :
                           selectedType === "weekly" ? "周积分" :
                           selectedType === "monthly" ? "月积分" : "总收益"}
                        </div>
                      </div>

                      {/* 觉醒度 */}
                      <div className="min-w-[80px]">
                        <div className={`text-xs ${getAwakeningLevel(driver.awakening).color} mb-1`}>
                          觉醒 {driver.awakening}%
                        </div>
                        <Progress value={driver.awakening} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* 详细信息面板 */}
        <div className="space-y-4">
          {selectedDriver ? (
            <>
              {/* 配送员详情 */}
              <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-cyan-400">
                    <span className="text-3xl">{selectedDriver.avatar}</span>
                    <div>
                      <span>{selectedDriver.name}</span>
                      <div className="text-sm text-gray-400 font-normal">{selectedDriver.specialTitle}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* 基础数据 */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span>等级 {selectedDriver.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bike className="w-4 h-4 text-blue-400" />
                      <span>{selectedDriver.totalDeliveries} 单</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-green-400" />
                      <span>{selectedDriver.successRate}% 成功率</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-orange-400" />
                      <span>{selectedDriver.fastestDelivery}分钟 最快</span>
                    </div>
                  </div>

                  {/* 觉醒度详情 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>觉醒进度</span>
                      <span className={getAwakeningLevel(selectedDriver.awakening).color}>
                        {getAwakeningLevel(selectedDriver.awakening).level}
                      </span>
                    </div>
                    <Progress value={selectedDriver.awakening} className="h-3" />
                    <div className="text-xs text-gray-400">
                      觉醒度: {selectedDriver.awakening}%
                    </div>
                  </div>

                  {/* 连胜记录 */}
                  <div className="bg-gray-800/30 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">连胜记录</span>
                      <Flame className="w-4 h-4 text-orange-400" />
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <div className="text-lg font-bold text-orange-400">{selectedDriver.currentStreak}</div>
                        <div className="text-xs text-gray-400">当前连胜</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-yellow-400">{selectedDriver.longestStreak}</div>
                        <div className="text-xs text-gray-400">最长连胜</div>
                      </div>
                    </div>
                  </div>

                  {/* 收益统计 */}
                  <div className="bg-gray-800/30 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">收益统计</span>
                      <Coins className="w-4 h-4 text-yellow-400" />
                    </div>
                    <div className="text-lg font-bold text-yellow-400">
                      {selectedDriver.totalEarnings.toLocaleString()} 信用点
                    </div>
                    <div className="text-xs text-gray-400">
                      平均每单: {Math.round(selectedDriver.totalEarnings / selectedDriver.totalDeliveries)} 信用点
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 今日数据 */}
              <Card className="bg-black/40 backdrop-blur-md border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    今日表现
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">今日配送</span>
                      <span className="font-bold text-green-400">{selectedDriver.todayDeliveries} 单</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">在线状态</span>
                      <Badge className={selectedDriver.isOnline ? "bg-green-600/30 text-green-300" : "bg-gray-600/30 text-gray-300"}>
                        {selectedDriver.isOnline ? "在线" : "离线"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">当前连胜</span>
                      <span className="font-bold text-orange-400">{selectedDriver.currentStreak}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-black/40 backdrop-blur-md border-gray-500/30">
              <CardContent className="p-8 text-center">
                <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400">点击配送员查看详细信息</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}