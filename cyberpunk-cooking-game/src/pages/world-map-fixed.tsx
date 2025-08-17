import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Globe, MapPin, Search, Filter, Navigation, Settings, Info, X, Lock, CheckCircle, Building, Star, Shield, AlertCircle, Trophy, Radar, RotateCcw, Eye, Zap, Heart, Coins, Clock, Users, Target, Compass } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  type: 'district' | 'landmark' | 'dungeon' | 'safe_zone';
  coordinates: { x: number; y: number };
  status: 'available' | 'locked' | 'completed';
  level: number;
  danger_level: 'safe' | 'low' | 'medium' | 'high' | 'extreme';
  description: string;
  weather: 'sunny' | 'rainy' | 'foggy' | 'storm' | 'toxic';
  requirements?: string[];
  rewards?: string[];
  npcs?: string[];
}

interface PlayerStats {
  level: number;
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  credits: number;
  reputation: number;
  currentLocation: string;
}

const WorldMapFixed: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [playerPosition, setPlayerPosition] = useState({ x: 50, y: 50 });

  const [playerStats] = useState<PlayerStats>({
    level: 15,
    health: 85,
    maxHealth: 100,
    energy: 60,
    maxEnergy: 100,
    credits: 2500,
    reputation: 750,
    currentLocation: 'downtown'
  });

  const locations: Location[] = [
    { id: 'downtown', name: '市中心区', type: 'district', coordinates: { x: 50, y: 50 }, status: 'available', level: 1, danger_level: 'safe', description: '繁华的商业中心，到处都是霓虹灯和摩天大楼', weather: 'sunny', npcs: ['商人李', '信息贩子王'], rewards: ['经验值 +100', '信用点 +50'] },
    { id: 'industrial', name: '工业区', type: 'district', coordinates: { x: 20, y: 30 }, status: 'available', level: 5, danger_level: 'low', description: '充满机械声的工厂区域，空气中弥漫着金属味', weather: 'foggy', requirements: ['等级 5+'], npcs: ['工程师张'], rewards: ['稀有材料', '经验值 +200'] },
    { id: 'slums', name: '贫民窟', type: 'district', coordinates: { x: 80, y: 70 }, status: 'available', level: 8, danger_level: 'medium', description: '破败的居住区，但隐藏着许多秘密', weather: 'rainy', requirements: ['等级 8+', '声望 200+'], npcs: ['黑客小明', '街头医生'], rewards: ['黑市装备', '经验值 +300'] },
    { id: 'corporate', name: '企业区', type: 'district', coordinates: { x: 30, y: 20 }, status: 'locked', level: 15, danger_level: 'high', description: '大型企业总部所在地，戒备森严', weather: 'sunny', requirements: ['等级 15+', '企业通行证'], npcs: ['企业高管', '安保队长'], rewards: ['高级装备', '经验值 +500'] },
    { id: 'wasteland', name: '废土区', type: 'district', coordinates: { x: 90, y: 90 }, status: 'locked', level: 20, danger_level: 'extreme', description: '核污染的荒芜之地，充满变异生物', weather: 'toxic', requirements: ['等级 20+', '防护服'], npcs: ['废土拾荒者'], rewards: ['传说装备', '经验值 +1000'] },
    { id: 'cyber_tower', name: '赛博塔', type: 'landmark', coordinates: { x: 45, y: 25 }, status: 'available', level: 10, danger_level: 'medium', description: '城市最高的建筑，传说中的数据中心', weather: 'storm', requirements: ['黑客技能 Lv3'], npcs: ['AI管理员'], rewards: ['稀有数据', '经验值 +400'] },
    { id: 'neon_plaza', name: '霓虹广场', type: 'landmark', coordinates: { x: 60, y: 40 }, status: 'available', level: 3, danger_level: 'safe', description: '24小时不夜的娱乐中心', weather: 'sunny', npcs: ['酒保', '舞者', '赌徒'], rewards: ['娱乐券', '经验值 +150'] },
    { id: 'data_fortress', name: '数据要塞', type: 'dungeon', coordinates: { x: 15, y: 60 }, status: 'available', level: 12, danger_level: 'high', description: '被防火墙保护的虚拟空间', weather: 'foggy', requirements: ['网络接入权限'], npcs: ['守护程序'], rewards: ['珍贵数据', '经验值 +600'] },
    { id: 'underground_lab', name: '地下实验室', type: 'dungeon', coordinates: { x: 70, y: 80 }, status: 'locked', level: 18, danger_level: 'extreme', description: '秘密的生物实验基地', weather: 'toxic', requirements: ['等级 18+', '实验室钥匙'], npcs: ['疯狂科学家'], rewards: ['生物改造', '经验值 +800'] }
  ];

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) || location.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'available' && location.status === 'available') || (activeFilter === 'locked' && location.status === 'locked') || (activeFilter === location.type);
    return matchesSearch && matchesFilter;
  });

  const getDangerColor = (level: string) => {
    switch (level) {
      case 'safe': return 'bg-green-600/50 text-green-200';
      case 'low': return 'bg-yellow-600/50 text-yellow-200';
      case 'medium': return 'bg-orange-600/50 text-orange-200';
      case 'high': return 'bg-red-600/50 text-red-200';
      case 'extreme': return 'bg-purple-600/50 text-purple-200';
      default: return 'bg-gray-600/50 text-gray-200';
    }
  };

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case 'sunny': return '☀️';
      case 'rainy': return '🌧️';
      case 'foggy': return '🌫️';
      case 'storm': return '⛈️';
      case 'toxic': return '☢️';
      default: return '🌤️';
    }
  };

  const handleLocationClick = useCallback((locationId: string) => {
    setSelectedLocation(locationId === selectedLocation ? null : locationId);
  }, [selectedLocation]);

  const handleQuickTravel = useCallback((locationId: string) => {
    const location = locations.find(l => l.id === locationId);
    if (location && location.status === 'available') {
      setPlayerPosition(location.coordinates);
      console.log(`快速传送到: ${location.name}`);
    }
  }, []);

  const resetMapView = useCallback(() => {
    setMapZoom(1);
    setMapOffset({ x: 0, y: 0 });
  }, []);

  const toggleMapMode = useCallback(() => {
    console.log('切换地图模式');
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedLocation(null);
      } else if (e.key === 'm' || e.key === 'M') {
        setShowMiniMap(!showMiniMap);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showMiniMap]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">赛博朋克世界地图</h1>
          <p className="text-gray-300">探索这个充满科技与危险的未来世界</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 h-[600px]">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Globe className="w-6 h-6 text-cyan-400" />
                    世界地图
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700" onClick={() => setMapZoom(Math.max(0.5, mapZoom - 0.1))}>-</Button>
                    <span className="text-sm text-gray-400 min-w-[60px] text-center">{Math.round(mapZoom * 100)}%</span>
                    <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700" onClick={() => setMapZoom(Math.min(2, mapZoom + 0.1))}>+</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative w-full h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden rounded-lg border border-gray-700" style={{ transform: `scale(${mapZoom}) translate(${mapOffset.x}px, ${mapOffset.y}px)` }}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #00ffff 0%, transparent 50%), radial-gradient(circle at 75% 75%, #ff00ff 0%, transparent 50%)' }}></div>
                  {filteredLocations.map((location) => (
                    <div key={location.id} className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-110 ${selectedLocation === location.id ? 'z-20' : 'z-10'}`} style={{ left: `${location.coordinates.x}%`, top: `${location.coordinates.y}%` }} onClick={() => handleLocationClick(location.id)}>
                      <div className={`relative ${selectedLocation === location.id ? 'animate-pulse' : ''}`}>
                        <div className={`w-4 h-4 rounded-full border-2 ${location.status === 'locked' ? 'bg-gray-600 border-gray-500' : location.status === 'completed' ? 'bg-green-500 border-green-400' : 'bg-cyan-500 border-cyan-400'} shadow-lg`}></div>
                        {selectedLocation === location.id && (
                          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-sm border border-cyan-500/50 rounded-lg p-3 min-w-[200px] z-30">
                            <h3 className="font-bold text-cyan-400 mb-1">{location.name}</h3>
                            <p className="text-xs text-gray-300 mb-2">{location.description}</p>
                            <div className="flex items-center gap-1 mb-2">
                              <Badge className={getDangerColor(location.danger_level)} style={{ fontSize: '10px', padding: '2px 6px' }}>{location.danger_level.toUpperCase()}</Badge>
                              <Badge className="bg-blue-600/50 text-blue-200" style={{ fontSize: '10px', padding: '2px 6px' }}>Lv.{location.level}</Badge>
                              <span className="text-sm">{getWeatherIcon(location.weather)}</span>
                            </div>
                            {location.status === 'available' && (
                              <Button size="sm" className="w-full bg-cyan-600 hover:bg-cyan-700 text-xs py-1" onClick={(e) => { e.stopPropagation(); handleQuickTravel(location.id); }}>
                                <Navigation className="w-3 h-3 mr-1" />
                                传送
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20" style={{ left: `${playerPosition.x}%`, top: `${playerPosition.y}%` }}>
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-red-400 shadow-lg"></div>
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xs text-red-400 font-bold whitespace-nowrap">玩家</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-4">
            <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-green-400" />
                  玩家状态
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">等级</span>
                  <Badge className="bg-blue-600/50 text-blue-200">{playerStats.level}</Badge>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-300 flex items-center gap-1">
                      <Heart className="w-3 h-3 text-red-400" />
                      生命值
                    </span>
                    <span className="text-xs text-gray-400">{playerStats.health}/{playerStats.maxHealth}</span>
                  </div>
                  <Progress value={(playerStats.health / playerStats.maxHealth) * 100} className="h-2 bg-gray-700" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-300 flex items-center gap-1">
                      <Zap className="w-3 h-3 text-yellow-400" />
                      能量值
                    </span>
                    <span className="text-xs text-gray-400">{playerStats.energy}/{playerStats.maxEnergy}</span>
                  </div>
                  <Progress value={(playerStats.energy / playerStats.maxEnergy) * 100} className="h-2 bg-gray-700" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300 flex items-center gap-1">
                    <Coins className="w-3 h-3 text-yellow-400" />
                    信用点
                  </span>
                  <span className="text-sm text-yellow-400">{playerStats.credits.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300 flex items-center gap-1">
                    <Target className="w-3 h-3 text-purple-400" />
                    声望
                  </span>
                  <span className="text-sm text-purple-400">{playerStats.reputation}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-black/30 backdrop-blur-sm border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2 text-sm">
                  <Search className="w-4 h-4 text-blue-400" />
                  搜索与筛选
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input placeholder="搜索位置..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-gray-800 border-gray-600 text-white placeholder-gray-400" />
                <div className="space-y-2">
                  {[
                    { key: 'all', label: '全部', icon: Globe, count: locations.length },
                    { key: 'available', label: '可用', icon: CheckCircle, count: locations.filter(l => l.status === 'available').length },
                    { key: 'locked', label: '锁定', icon: Lock, count: locations.filter(l => l.status === 'locked').length },
                    { key: 'district', label: '区域', icon: Building, count: locations.filter(l => l.type === 'district').length },
                    { key: 'landmark', label: '地标', icon: Star, count: locations.filter(l => l.type === 'landmark').length },
                    { key: 'dungeon', label: '副本', icon: Shield, count: locations.filter(l => l.type === 'dungeon').length }
                  ].map(({ key, label, icon: Icon, count }) => (
                    <Button key={key} variant={activeFilter === key ? "default" : "outline"} size="sm" onClick={() => setActiveFilter(key)} className={`${activeFilter === key ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'border-gray-600 text-gray-300 hover:bg-gray-700'} flex items-center justify-between w-full`}>
                      <div className="flex items-center">
                        <Icon className="w-4 h-4 mr-1" />
                        {label}
                      </div>
                      <Badge variant="secondary" className="ml-1 text-xs">{count}</Badge>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
            {selectedLocation && (
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2">
                      <Info className="w-5 h-5 text-cyan-400" />
                      位置详情
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedLocation(null)} className="text-gray-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const location = locations.find(l => l.id === selectedLocation);
                    if (!location) return null;
                    return (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-2">{location.name}</h3>
                          <p className="text-gray-300 text-sm mb-3">{location.description}</p>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={getDangerColor(location.danger_level)}>{location.danger_level.toUpperCase()}</Badge>
                            <Badge className="bg-blue-600/50 text-blue-200">Lv.{location.level}</Badge>
                            <span className="text-lg">{getWeatherIcon(location.weather)}</span>
                          </div>
                        </div>
                        {location.requirements && (
                          <div>
                            <h4 className="text-sm font-semibold text-orange-300 mb-2">进入要求:</h4>
                            <ul className="space-y-1">
                              {location.requirements.map((req, index) => (
                                <li key={index} className="text-xs text-orange-400 flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {location.rewards && (
                          <div>
                            <h4 className="text-sm font-semibold text-green-300 mb-2">奖励:</h4>
                            <ul className="space-y-1">
                              {location.rewards.map((reward, index) => (
                                <li key={index} className="text-xs text-green-400 flex items-center gap-1">
                                  <Trophy className="w-3 h-3" />
                                  {reward}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {location.npcs && (
                          <div>
                            <h4 className="text-sm font-semibold text-blue-300 mb-2">NPC:</h4>
                            <div className="flex flex-wrap gap-1">
                              {location.npcs.map((npc, index) => (
                                <Badge key={index} className="bg-blue-600/20 text-blue-300 text-xs">{npc}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="pt-4 border-t border-gray-700">
                          <Button className={`w-full ${location.status === 'locked' ? 'bg-gray-600 cursor-not-allowed' : 'bg-cyan-600 hover:bg-cyan-700'}`} disabled={location.status === 'locked'} onClick={() => handleQuickTravel(location.id)}>
                            {location.status === 'locked' ? (
                              <>
                                <Lock className="w-4 h-4 mr-2" />
                                区域锁定
                              </>
                            ) : (
                              <>
                                <Navigation className="w-4 h-4 mr-2" />
                                快速传送
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}
            {showMiniMap && (
              <Card className="bg-black/30 backdrop-blur-sm border-gray-500/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2 text-sm">
                      <Radar className="w-4 h-4 text-gray-400" />
                      雷达扫描
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setShowMiniMap(false)} className="text-gray-400 hover:text-white">
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative w-full h-32 bg-gray-800 rounded border border-gray-600 overflow-hidden">
                    <div className="absolute inset-1">
                      {locations.map((location) => (
                        <div key={`mini-${location.id}`} className={`absolute w-2 h-2 rounded-full transition-colors ${location.status === 'locked' ? 'bg-gray-500' : selectedLocation === location.id ? 'bg-cyan-400 animate-pulse' : 'bg-blue-400'}`} style={{ left: `${location.coordinates.x * 0.8}%`, top: `${location.coordinates.y * 0.8}%` }} />
                      ))}
                      <div className="absolute w-2 h-2 bg-red-400 rounded-full animate-pulse" style={{ left: `${playerPosition.x * 0.8}%`, top: `${playerPosition.y * 0.8}%` }} />
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-400 text-center">红点: 玩家位置 | 蓝点: 可用区域 | 灰点: 锁定区域</div>
                </CardContent>
              </Card>
            )}
            <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2 text-sm">
                  <Settings className="w-4 h-4 text-green-400" />
                  快速操作
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700" onClick={() => setShowMiniMap(!showMiniMap)}>
                  <Radar className="w-4 h-4 mr-2" />
                  {showMiniMap ? '隐藏雷达' : '显示雷达'}
                </Button>
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700" onClick={resetMapView}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  重置视图
                </Button>
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700" onClick={toggleMapMode}>
                  <Eye className="w-4 h-4 mr-2" />
                  切换模式
                </Button>
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700" onClick={() => console.log('打开任务日志')}>
                  <Clock className="w-4 h-4 mr-2" />
                  任务日志
                </Button>
                <Button variant="outline" size="sm" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700" onClick={() => console.log('打开背包')}>
                  <Compass className="w-4 h-4 mr-2" />
                  导航设置
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorldMapFixed;
