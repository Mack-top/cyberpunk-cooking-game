import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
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
  longestStreak: number; // 连续成功配
  awakening: number; // 觉醒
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

const generateMockDrivers = (count: number): DeliveryDriver[] => {
  const avatars = ["⚡", "🤖", "👻", "🌊", "🚀", "🐱", "🐲", "🦊", "🐼", "🦁"];
  const titles = ["传奇配送王", "钢铁意志", "暗夜行者", "数据猎手", "新星崛起", "街道霸主", "速度之魔", "重力破坏者", "量子速递员", "都市传说"];
  const names = [
    "量子闪电", "赛博骑士", "夜城幽灵", "数据流浪者", "新星",
    "红莲之火", "机械巨龙", "影之狐", "黑客熊猫", "霓虹狮子",
    "合金武士", "虚拟游侠", "比特神偷", "核心守卫", "矩阵行者"
  ];

  const drivers: DeliveryDriver[] = [];

  // Add some specific high-rank drivers first as in the original mock
  drivers.push({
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
  });

  for (let i = 2; i <= count; i++) {
    const isPlayer = i === 42; // Let's say rank 42 is the user for better demo
    drivers.push({
      id: i.toString(),
      name: isPlayer ? "夜城送餐2077" : names[i % names.length] + (i > names.length ? " #" + i : ""),
      avatar: avatars[i % avatars.length],
      level: Math.max(1, 30 - Math.floor(i / 4)),
      totalDeliveries: Math.floor(3000 / i) + Math.floor(Math.random() * 100),
      successRate: 98 - (i / 10),
      avgRating: 4.9 - (i / 100),
      totalEarnings: Math.floor(160000 / i) + Math.floor(Math.random() * 1000),
      fastestDelivery: 8 + (i / 10),
      longestStreak: Math.floor(130 / i) + 5,
      awakening: Math.max(10, 95 - i),
      rank: i,
      rankChange: Math.floor(Math.random() * 7) - 3,
      specialTitle: i <= 10 ? titles[i - 1] : "",
      isOnline: Math.random() > 0.4,
      currentStreak: Math.floor(Math.random() * 20),
      todayDeliveries: Math.floor(Math.random() * 15),
      weeklyScore: Math.floor(3000 / (i / 2)),
      monthlyScore: Math.floor(13000 / (i / 2))
    });
  }
  return drivers;
};

const mockDrivers = generateMockDrivers(100);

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
                <div className="text-sm text-gray-400">平均成功</div>
                <div className="text-xl font-bold text-yellow-400">{leaderboardStats.avgSuccessRate}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        {/* 排行榜主*/}
        <div className="lg:col-span-2 space-y-4">
          {/* 排行榜类型选择 */}
          <div className="flex gap-2 mb-4">
            {[
              { type: "overall" as LeaderboardType, label: "总排名", icon: <Trophy className="w-4 h-4" /> },
              { type: "monthly" as LeaderboardType, label: "月榜", icon: <Calendar className="w-4 h-4" /> },
              { type: "weekly" as LeaderboardType, label: "周榜", icon: <Flame className="w-4 h-4" /> },
              { type: "today" as LeaderboardType, label: "今日", icon: <Timer className="w-4 h-4" /> }
            ].map(({ type, label, icon }) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className={`${selectedType === type
                  ? "bg-gradient-to-r from-yellow-600 to-orange-600 text-white"
                  : "bg-black/40 border-gray-600 text-gray-300 hover:bg-gray-800"
                  }`}
              >
                {icon}
                <span className="ml-1">{label}</span>
              </Button>
            ))}
          </div>

          {/* 排行榜列表 - 可滚动 */}
          <div className="relative">
            <div className="max-h-[660px] overflow-y-auto pr-2 custom-scrollbar space-y-3 pb-24">
              {sortedDrivers.map((driver, index) => {
                const actualRank = index + 1;
                const isPlayer = driver.name === "夜城送餐2077";
                const isTop3 = actualRank <= 3;

                return (
                  <Card
                    key={driver.id}
                    className={`group cursor-pointer transition-all duration-300 hover:scale-[1.01] bg-black/40 backdrop-blur-md border-gray-600/50 hover:border-cyan-400/50 relative overflow-hidden ${isPlayer ? 'ring-2 ring-cyan-400/50 bg-cyan-900/20' : ''
                      } ${selectedDriver?.id === driver.id ? 'ring-2 ring-yellow-400' : ''} ${isTop3 ? 'h-24' : 'h-20'
                      }`}
                    onClick={() => setSelectedDriver(driver)}
                  >
                    {/* 背景光效 */}
                    {isTop3 && (
                      <div className={`absolute inset-0 ${actualRank === 1 ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/10' :
                          actualRank === 2 ? 'bg-gradient-to-r from-gray-300/20 to-gray-500/10' :
                            'bg-gradient-to-r from-orange-400/20 to-red-400/10'
                        } opacity-40 group-hover:opacity-60 transition-opacity`}></div>
                    )}

                    <CardContent className="p-0 h-full relative flex items-center px-4">
                      <div className="flex items-center gap-4 w-full">
                        {/* 排名 */}
                        <div className="flex flex-col items-center justify-center min-w-[60px]">
                          <div className={`${isTop3 ? 'scale-125 mb-1' : ''}`}>
                            {getRankIcon(actualRank)}
                          </div>
                          <div className="flex items-center text-[10px]">
                            {getRankChangeIcon(driver.rankChange)}
                            {driver.rankChange !== 0 && (
                              <span className={`ml-0.5 ${driver.rankChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {Math.abs(driver.rankChange)}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* 头像和基本信息 */}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="relative">
                            <div className={`${isTop3 ? 'w-14 h-14' : 'w-11 h-11'} bg-gray-700 rounded-full flex items-center justify-center text-2xl border-2 ${actualRank === 1 ? 'border-yellow-400' :
                                actualRank === 2 ? 'border-gray-300' :
                                  actualRank === 3 ? 'border-orange-400' : 'border-gray-600'
                              }`}>
                              {driver.avatar}
                            </div>
                            {driver.isOnline && (
                              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-gray-900"></div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 overflow-hidden">
                              <h3 className={`font-bold truncate ${isPlayer ? 'text-cyan-400' : 'text-white'} ${isTop3 ? 'text-lg' : 'text-base'}`}>
                                {driver.name}
                              </h3>
                              <Badge className="bg-purple-600/30 text-purple-300 text-[10px] px-1.5 h-4 whitespace-nowrap">
                                Lv.{driver.level}
                              </Badge>
                              {driver.specialTitle && (
                                <Badge className="bg-yellow-600/30 text-yellow-300 text-[10px] px-1.5 h-4 hidden md:flex">
                                  {driver.specialTitle}
                                </Badge>
                              )}
                            </div>

                            <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                              <div className="flex items-center gap-1">
                                <Bike className="w-3 h-3" />
                                <span>{driver.totalDeliveries}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Target className="w-3 h-3 text-green-400" />
                                <span>{driver.successRate}%</span>
                              </div>
                              {driver.currentStreak > 0 && (
                                <div className="flex items-center gap-1 hidden sm:flex">
                                  <Flame className="w-3 h-3 text-orange-400" />
                                  <span>{driver.currentStreak}连胜</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* 分数和觉醒度 */}
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className={`font-bold text-yellow-400 ${isTop3 ? 'text-xl' : 'text-lg'}`}>
                              {getScoreByType(driver, selectedType).toLocaleString()}
                            </div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-tighter">
                              {selectedType === "today" ? "TODAY" :
                                selectedType === "weekly" ? "WEEKLY" :
                                  selectedType === "monthly" ? "MONTHLY" : "TOTAL"}
                            </div>
                          </div>

                          <div className="min-w-[70px] hidden sm:block">
                            <div className={`text-[10px] ${getAwakeningLevel(driver.awakening).color} mb-1 text-right`}>
                              {driver.awakening}%
                            </div>
                            <Progress value={driver.awakening} className="h-1.5" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* 固定在底部的个人排名 */}
            <div className="absolute bottom-0 left-0 right-2 z-20">
              <div className="bg-gradient-to-t from-gray-950 via-gray-950 to-transparent pt-10 pb-2">
                {(() => {
                  const playerDriver = mockDrivers.find(d => d.name === "夜城送餐2077");
                  if (!playerDriver) return null;

                  return (
                    <Card
                      className="bg-cyan-900/40 backdrop-blur-xl border-cyan-400/50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] h-20 relative overflow-hidden ring-1 ring-cyan-400/30"
                      onClick={() => setSelectedDriver(playerDriver)}
                    >
                      <div className="absolute top-0 right-0 px-2 py-0.5 bg-cyan-500 text-[10px] text-white font-bold rounded-bl-lg">
                        我的排名
                      </div>
                      <CardContent className="p-0 h-full relative flex items-center px-6">
                        <div className="flex items-center gap-4 w-full">
                          {/* 排名 */}
                          <div className="flex flex-col items-center justify-center min-w-[60px]">
                            <span className="text-2xl font-black text-cyan-400">#{playerDriver.rank}</span>
                            <div className="flex items-center text-[10px]">
                              {getRankChangeIcon(playerDriver.rankChange)}
                              <span className="ml-0.5 text-cyan-400">{Math.abs(playerDriver.rankChange)}</span>
                            </div>
                          </div>

                          {/* 基本信息 */}
                          <div className="flex items-center gap-4 flex-1">
                            <div className="w-12 h-12 bg-cyan-800 rounded-full flex items-center justify-center text-2xl border-2 border-cyan-400">
                              {playerDriver.avatar}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-white text-lg">{playerDriver.name}</h3>
                                <Badge className="bg-cyan-500 text-white text-[10px]">Lv.{playerDriver.level}</Badge>
                              </div>
                              <div className="text-xs text-cyan-200 opacity-70">
                                配送员等级已达到全国前 1%
                              </div>
                            </div>
                          </div>

                          {/* 分数 */}
                          <div className="text-right">
                            <div className="text-2xl font-black text-yellow-400">
                              {getScoreByType(playerDriver, selectedType).toLocaleString()}
                            </div>
                            <div className="text-[10px] text-cyan-300">本期排位分</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })()}
              </div>
            </div>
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
                      <span>{selectedDriver.totalDeliveries} </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-green-400" />
                      <span>{selectedDriver.successRate}% 成功</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-orange-400" />
                      <span>{selectedDriver.fastestDelivery}分钟 最</span>
                    </div>
                  </div>

                  {/* 觉醒度详*/}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>觉醒进度</span>
                      <span className={getAwakeningLevel(selectedDriver.awakening).color}>
                        {getAwakeningLevel(selectedDriver.awakening).level}
                      </span>
                    </div>
                    <Progress value={selectedDriver.awakening} className="h-3" />
                    <div className="text-xs text-gray-400">
                      觉醒 {selectedDriver.awakening}%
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
                        <div className="text-xs text-gray-400">最长连</div>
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
                      {selectedDriver.totalEarnings.toLocaleString()} 信用
                    </div>
                    <div className="text-xs text-gray-400">
                      平均每单: {Math.round(selectedDriver.totalEarnings / selectedDriver.totalDeliveries)} 信用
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
                      <span className="text-gray-400">今日配</span>
                      <span className="font-bold text-green-400">{selectedDriver.todayDeliveries} </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">在线状</span>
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
