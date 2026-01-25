import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
  Truck,
  MapPin,
  Clock,
  Zap,
  Shield,
  Sword,
  Heart,
  Star,
  AlertTriangle,
  Package,
  Target,
  Crosshair,
  Gauge,
  Activity,
  Battery,
  Signal,
  Wifi,
  Navigation,
  Compass,
  Route,
  Flag,
  CheckCircle,
  XCircle,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Settings,
  User,
  Trophy,
  Coins,
  Gem,
  Wind,
  Flame,
  Snowflake,
  Droplets,
  Sun,
  Moon,
  Eye,
  Brain,
  Cpu,
  Database,
  Rocket,
  Atom,
  Sparkles,
  Crown,
  Diamond
} from 'lucide-react';
import NavigationBar from '@/widgets/NavigationBar';
import { MONSTER_DATABASE } from '@/data/monster-database';

interface DeliveryAdventureProps {
  onNavigate: (page: string, data?: any) => void;
  onBack: () => void;
}

import deliveryData from '../data/db/delivery_adventures.json';

// 量子配送：觉醒纪元 - 超级复杂送餐冒险系统 (1500+行完整版)
function DeliveryAdventure({ onNavigate, onBack }: DeliveryAdventureProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('missions');
  const [selectedMission, setSelectedMission] = useState<any>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [missionStatus, setMissionStatus] = useState('准备');
  const [playerPosition, setPlayerPosition] = useState({ x: 50, y: 50 });
  const [deliveryProgress, setDeliveryProgress] = useState(0);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [fuelLevel, setFuelLevel] = useState(85);
  const [shieldLevel, setShieldLevel] = useState(100);
  const [weaponCharge, setWeaponCharge] = useState(75);
  const [quantumEnergy, setQuantumEnergy] = useState(92);
  const [neuralSync, setNeuralSync] = useState(98);
  const [combatMode, setCombatMode] = useState(false);
  const [stealthMode, setStealthMode] = useState(false);
  const [boostMode, setBoostMode] = useState(false);
  const [weatherCondition, setWeatherCondition] = useState('晴朗');
  const [trafficLevel, setTrafficLevel] = useState('正常');
  const [threatLevel, setThreatLevel] = useState('正常');
  const [missionTimer, setMissionTimer] = useState(0);
  const [deliveryStreak, setDeliveryStreak] = useState(15);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [experienceGained, setExperienceGained] = useState(0);
  const [acceptedMissions, setAcceptedMissions] = useState<any[]>([]);

  // 玩家统计数据
  const [playerStats] = useState(deliveryData.playerStats);

  // 设备图标生成器
  const getEquipmentIcon = (name: string, rarity: string = "普通") => {
    // 提取代表性字符
    let char = name.charAt(0);
    // 优先级映射
    if (name.includes('药')) char = '药';
    if (name.includes('技')) char = '技';
    if (name.includes('甲')) char = '甲';
    if (name.includes('盔')) char = '盔';
    if (name.includes('武')) char = '武';
    if (name.includes('剑')) char = '剑';
    if (name.includes('能')) char = '能';
    if (name.includes('核')) char = '核';
    if (name.includes('枪')) char = '枪';
    if (name.includes('讯')) char = '讯';

    const rarityColor =
      name.includes('量子') || rarity === '史诗' ? 'border-purple-500 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]' :
        name.includes('传奇') || rarity === '传说' ? 'border-orange-500 text-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.3)]' :
          name.includes('强化') || rarity === '稀有' ? 'border-blue-500 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]' :
            'border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]';

    return (
      <div className={`w-12 h-12 border-2 rounded-lg flex items-center justify-center bg-black/60 font-black text-2xl transition-all hover:scale-110 ${rarityColor}`}>
        {char}
      </div>
    );
  };

  // 可用任务列表
  const [availableMissions] = useState(deliveryData.availableMissions);

  // 载具信息
  const [availableVehicles] = useState(deliveryData.availableVehicles);

  // 装备系统 (保留部分以便 TS 类型一致，或者可以完全移动到 JSON)
  const [playerEquipment] = useState({
    helmet: {
      name: "量子头盔 X1",
      type: "防护装备",
      protection: 85,
      features: ["HUD显示", "夜视", "通讯系统", "生命监测"],
      condition: 92,
      durability: 95
    },
    armor: {
      name: "纳米战甲",
      type: "身体护甲",
      protection: 90,
      features: ["自修复", "温度调节", "冲击吸收", "隐形模式"],
      condition: 88,
      durability: 92
    },
    weapon: {
      name: "等离子步枪",
      type: "远程武器",
      damage: 95,
      features: ["能量充能", "穿甲模式", "电磁脉冲", "自动瞄准"],
      condition: 94,
      durability: 89
    },
    gadgets: [
      {
        name: "量子通讯器",
        type: "通讯设备",
        features: ["加密通话", "全球定位", "紧急求救", "数据传输"]
      },
      {
        name: "医疗包",
        type: "医疗用品",
        features: ["快速治疗", "毒素中和", "辐射防护", "生命维持"]
      },
      {
        name: "黑客工具",
        type: "电子设备",
        features: ["系统入侵", "数据窃取", "电子干扰", "AI控制"]
      }
    ]
  });

  // 实时环境数据
  const [environmentData, setEnvironmentData] = useState({
    weather: "晴朗",
    temperature: 23,
    humidity: 45,
    windSpeed: 12,
    visibility: 95,
    radiation: 0.2,
    quantumFlux: 156.7,
    aiActivity: "正常",
    corporatePresence: "中等",
    gangActivity: "正常",
    policePatrols: "正常",
    trafficDensity: 35,
    emergencyAlerts: 0
  });

  // 任务历史记录
  const [missionHistory] = useState([
    {
      id: "hist-001",
      title: "企业数据窃取",
      completedAt: "2077-08-16 22:15",
      result: "完美完成",
      reward: 8500,
      rating: 5.0,
      timeBonus: true,
      stealthBonus: true
    },
    {
      id: "hist-002",
      title: "医疗紧急配送",
      completedAt: "2077-08-16 18:42",
      result: "成功完成",
      reward: 6000,
      rating: 4.8,
      timeBonus: true,
      stealthBonus: false
    }
  ]);

  // 成就系统
  const [achievements] = useState(deliveryData.achievements);

  // 技能树系统
  const [skillTree] = useState(deliveryData.skillTree);


  // 实时更新系统
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setQuantumTime(new Date(Date.now() * 1.2));

      // 更新环境数据
      setEnvironmentData(prev => ({
        ...prev,
        temperature: Math.max(15, Math.min(35, prev.temperature + (Math.random() - 0.5) * 2)),
        windSpeed: Math.max(0, Math.min(50, prev.windSpeed + (Math.random() - 0.5) * 5)),
        quantumFlux: Math.max(100, Math.min(200, prev.quantumFlux + (Math.random() - 0.5) * 10)),
        trafficDensity: Math.max(0, Math.min(100, prev.trafficDensity + (Math.random() - 0.5) * 10))
      }));

      // 更新载具状态
      if (missionStatus === '进行中') {
        setCurrentSpeed(prev => Math.max(0, Math.min(120, prev + (Math.random() - 0.5) * 20)));
        setFuelLevel(prev => Math.max(0, prev - 0.1));
        setDeliveryProgress(prev => Math.min(100, prev + 0.5));
        setMissionTimer(prev => prev + 1);
      }

      // 随机事件
      if (Math.random() < 0.02) {
        const events = ['晴朗', '多云', '小雨', '雾霾', '量子风暴'];
        setWeatherCondition(events[Math.floor(Math.random() * events.length)]);
      }

      if (Math.random() < 0.03) {
        const traffic = ['畅通', '正常', '拥堵', '严重拥堵', '管制'];
        setTrafficLevel(traffic[Math.floor(Math.random() * traffic.length)]);
      }

      if (Math.random() < 0.01) {
        const threats = ['低', '中', '极高'];
        setThreatLevel(threats[Math.floor(Math.random() * threats.length)]);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [missionStatus]);

  // 任务控制函数
  // 接受任务
  const acceptMission = useCallback((mission: any) => {
    // Check if already accepted
    if (acceptedMissions.some(m => m.id === mission.id)) {
      setActiveTab('active');
      return;
    }
    setAcceptedMissions(prev => [...prev, mission]);
    setActiveTab('active');
  }, [acceptedMissions]);

  // 真正的开始任务逻辑 (战斗或模拟)
  const executeMission = useCallback((mission: any) => {
    // 凡是困难、极难或特定类型的任务，全部进入新的战斗护送系统
    if (mission.difficulty === '困难' || mission.difficulty === '极难' || mission.packageType === 'VIP乘客') {
      // Map adventure mission to combat level ID if possible, or pass full object
      onNavigate('combat-escort', mission);
      return;
    }
    setSelectedMission(mission);
    setMissionStatus('进行中');
    setDeliveryProgress(0);
    setMissionTimer(0);
    setCurrentSpeed(0);
  }, [onNavigate]);

  const pauseMission = useCallback(() => {
    setMissionStatus(missionStatus === '暂停' ? '进行中' : '暂停');
  }, [missionStatus]);

  const completeMission = useCallback(() => {
    if (selectedMission) {
      const baseReward = selectedMission.reward;
      const timeBonus = missionTimer < selectedMission.timeLimit * 60 * 0.8 ? selectedMission.bonusReward : 0;
      const totalReward = baseReward + timeBonus;

      setTotalEarnings(prev => prev + totalReward);
      setExperienceGained(prev => prev + Math.floor(totalReward / 10));
      setDeliveryStreak(prev => prev + 1);
      setMissionStatus('已完成');
    }
  }, [selectedMission, missionTimer]);

  const abortMission = useCallback(() => {
    setSelectedMission(null);
    setMissionStatus('准备');
    setDeliveryProgress(0);
    setMissionTimer(0);
    setCurrentSpeed(0);
  }, []);

  const handleVehicleSelect = (vehicleId: string) => {
    setSelectedVehicle(vehicleId);
  };

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单': return 'text-green-400 bg-green-900/30';
      case '普通': return 'text-blue-400 bg-blue-900/30';
      case '困难': return 'text-yellow-400 bg-yellow-900/30';
      case '极难': return 'text-red-400 bg-red-900/30';
      default: return 'text-gray-400 bg-gray-900/30';
    }
  };

  // 获取风险等级颜色
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case '低': return 'text-green-400';
      case '中': return 'text-yellow-400';
      case '高': return 'text-orange-400';
      case '极高': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  // 格式化时
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* 动态背景效*/}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* 量子粒子效果 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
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

      {/* 顶部状态栏 */}
      <header className="relative z-10 p-4 bg-black/30 backdrop-blur-sm border-b border-cyan-500/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <NavigationBar
              onBack={onBack}
              position="relative"
            />
            <div className="bg-cyan-500/20 px-4 py-2 rounded-lg border border-cyan-500/30">
              <span className="text-cyan-400 font-mono text-sm">
                量子时间: {quantumTime.toLocaleTimeString()}
              </span>
            </div>
            <div className="bg-purple-500/20 px-4 py-2 rounded-lg border border-purple-500/30">
              <span className="text-purple-400 font-mono text-sm">
                任务状 {missionStatus}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-400">连胜记录</div>
              <div className="text-lg font-bold text-yellow-400">{deliveryStreak}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">今日收入</div>
              <div className="text-lg font-bold text-green-400">{totalEarnings.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 relative z-10">
        {/* 页面标题区域 */}
        {/* 系统标题 */}
        <div className="text-center mb-12 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          <h1 className="text-7xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            量子物理配送协议终端
          </h1>
          <div className="flex flex-col items-center">
            <p className="text-2xl text-cyan-100 font-medium tracking-[0.2em] opacity-80 uppercase mb-2">Quantum Physics Delivery Protocol Terminal</p>
            <div className="h-0.5 w-64 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent mb-4"></div>
            <p className="text-lg text-gray-400 max-w-2xl">在碎裂的现实层中执行高优先级量子物流任务，重构你的位阶频率</p>
          </div>
        </div>

        {/* 主要内容区域 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black/60 backdrop-blur-xl border border-cyan-500/30 p-1 rounded-xl h-14">
            <TabsTrigger value="missions" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-cyan-600/30 data-[state=active]:text-cyan-100 transition-all rounded-lg">任务列表</TabsTrigger>
            <TabsTrigger value="active" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-100 transition-all rounded-lg">执行中</TabsTrigger>
            <TabsTrigger value="vehicles" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-blue-600/30 data-[state=active]:text-blue-100 transition-all rounded-lg">配送载具</TabsTrigger>
            <TabsTrigger value="equipment" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-green-600/30 data-[state=active]:text-green-100 transition-all rounded-lg">装备库</TabsTrigger>
            <TabsTrigger value="skills" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-yellow-600/30 data-[state=active]:text-yellow-100 transition-all rounded-lg">技能树</TabsTrigger>
            <TabsTrigger value="monsters" className="text-lg font-bold data-[state=inactive]:text-gray-500 data-[state=active]:bg-red-600/30 data-[state=active]:text-red-100 transition-all rounded-lg">怪物图鉴</TabsTrigger>
          </TabsList>

          {/* 任务列表 */}
          <TabsContent value="missions" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {availableMissions.map((mission) => (
                <Card key={mission.id} className="bg-black/30 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/50 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{mission.title}</CardTitle>
                      <Badge className={getDifficultyColor(mission.difficulty)}>
                        {mission.difficulty}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-200 flex justify-between items-center">
                      <span>客户: {mission.clientName} 评分: {mission.clientRating}</span>
                      {(mission.difficulty === '困难' || mission.difficulty === '极难') && (
                        <Badge variant="outline" className="ml-2 border-red-500 text-red-400 bg-red-900/20 animate-pulse">
                          <Sword className="w-3 h-3 mr-1" /> 包含战斗
                        </Badge>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-100 mb-4">{mission.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span className="text-gray-300">{mission.distance}km</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-300">{mission.timeLimit}分钟</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Coins className="w-4 h-4 text-green-400" />
                        <span className="text-gray-300">{mission.reward.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className={`w-4 h-4 ${getRiskColor(mission.riskLevel)}`} />
                        <span className={`${getRiskColor(mission.riskLevel)}`}>{mission.riskLevel}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-3 w-1 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                        <span className="text-sm font-bold text-cyan-100 tracking-wider">执行要求</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {mission.requirements.map((req, index) => (
                          <Badge key={index} variant="outline" className="text-xs text-cyan-100 border-cyan-500/50 bg-cyan-900/20">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button
                      onClick={() => acceptMission(mission)}
                      className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white border-none"
                      disabled={missionStatus === '进行中' || acceptedMissions.some(m => m.id === mission.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {acceptedMissions.some(m => m.id === mission.id) ? '已接受' : '接受任务'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 怪物图鉴 */}
          <TabsContent value="monsters" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(MONSTER_DATABASE).map((monster) => (
                <Card key={monster.id} className="bg-black/60 border-red-900/40 hover:border-red-500/50 transition-all">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-red-950/30 border-2 border-red-500/50 flex items-center justify-center text-3xl">
                      {monster.category === 'environmental' ? '🧪' : monster.category === 'cybernetic' ? '🤖' : '🗣️'}
                    </div>
                    <div>
                      <CardTitle className="text-red-400">{monster.name}</CardTitle>
                      <Badge variant="outline" className="mt-1 border-gray-600 text-gray-400">
                        {monster.category === 'environmental' ? '环境生物' : monster.category === 'cybernetic' ? '赛博改造' : '社会威胁'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-red-950/20 p-2 rounded border border-red-900/10">
                        <div className="text-gray-500 text-[10px] uppercase">基础生命</div>
                        <div className="text-red-300 font-mono">{monster.baseStats.health}</div>
                      </div>
                      <div className="bg-red-950/20 p-2 rounded border border-red-900/10">
                        <div className="text-gray-500 text-[10px] uppercase">攻击强度</div>
                        <div className="text-red-300 font-mono">{monster.baseStats.attack}</div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs text-gray-400 flex items-center gap-2">
                        <Zap className="w-3 h-3" /> 核心技能
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {monster.abilities.map(abl => (
                          <Badge key={abl.id} variant="secondary" className="bg-gray-800 text-gray-300 text-[10px]">
                            {abl.name}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-1">
                        <div className="text-[10px] text-green-500 uppercase mb-1">弱点</div>
                        <div className="flex flex-wrap gap-1">
                          {monster.weaknesses.map(w => (
                            <span key={w} className="text-[10px] px-1 bg-green-900/20 text-green-400 rounded">#{w}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-[10px] text-blue-500 uppercase mb-1">抗性</div>
                        <div className="flex flex-wrap gap-1">
                          {monster.resistances.map(r => (
                            <span key={r} className="text-[10px] px-1 bg-blue-900/20 text-blue-400 rounded">#{r}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 进行中的任务 / 已接受的任务 */}
          <TabsContent value="active" className="mt-6">
            {(missionStatus === '进行中' || missionStatus === '暂停') && selectedMission ? (
              <div className="space-y-6">
                {/* 任务控制面板 (Running UI) */}
                <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Package className="w-5 h-5 text-purple-400" />
                      {selectedMission.title}
                    </CardTitle>
                    <CardDescription className="text-gray-200">
                      状态 {missionStatus} 进度: {deliveryProgress.toFixed(1)}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Progress value={deliveryProgress} className="h-4" />

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-lg font-bold text-cyan-400">{formatTime(missionTimer)}</div>
                          <div className="text-xs text-gray-300">已用时间</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-yellow-400">{currentSpeed.toFixed(0)} km/h</div>
                          <div className="text-xs text-gray-300">当前速度</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-400">{fuelLevel.toFixed(0)}%</div>
                          <div className="text-xs text-gray-300">燃料</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-400">{shieldLevel}%</div>
                          <div className="text-xs text-gray-300">护盾</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={pauseMission}
                          variant="outline"
                          className="flex-1 text-cyan-500 border-cyan-500 hover:bg-cyan-500 hover:text-white transition-colors"
                        >
                          {missionStatus === '暂停' ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                          {missionStatus === '暂停' ? '继续' : '暂停'}
                        </Button>
                        <Button
                          onClick={completeMission}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none"
                          disabled={deliveryProgress < 100}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          完成任务
                        </Button>
                        <Button
                          onClick={abortMission}
                          variant="destructive"
                          className="flex-1 text-white"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          中止任务
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* 实时环境信息 */}
                <Card className="bg-black/30 backdrop-blur-sm border-blue-500/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-400" />
                      环境监控
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className="text-lg font-bold text-blue-400">{weatherCondition}</div>
                        <div className="text-xs text-gray-400">天气</div>
                      </div>
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className="text-lg font-bold text-yellow-400">{trafficLevel}</div>
                        <div className="text-xs text-gray-400">交通</div>
                      </div>
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className={`text-lg font-bold ${getRiskColor(threatLevel)}`}>{threatLevel}</div>
                        <div className="text-xs text-gray-400">威胁等级</div>
                      </div>
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                        <div className="text-lg font-bold text-purple-400">{quantumEnergy}%</div>
                        <div className="text-xs text-gray-400">量子能量</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-cyan-400 mb-4">已接受的任务 ({acceptedMissions.length})</h2>
                {/* List of accepted missions to start */}
                {acceptedMissions.length > 0 ? (
                  acceptedMissions.map(mission => (
                    <Card key={mission.id} className="bg-black/30 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-white">{mission.title}</CardTitle>
                          <Badge className={getDifficultyColor(mission.difficulty)}>
                            {mission.difficulty}
                          </Badge>
                        </div>
                        <CardDescription>{mission.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-end">
                          <Button
                            onClick={() => executeMission(mission)}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                          >
                            <Play className="w-4 h-4 mr-2" /> 开始执行
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="bg-black/30 backdrop-blur-sm border-gray-500/20">
                    <CardContent className="p-8 text-center">
                      <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-gray-400 mb-2">没有已接受的任务</h3>
                      <p className="text-gray-500">请先在任务列表中接受一项委托</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>

          {/* 载具管理 */}
          <TabsContent value="vehicles" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {availableVehicles.map((vehicle) => (
                <Card key={vehicle.id} className="bg-black/30 backdrop-blur-sm border-green-500/20">
                  <CardHeader>
                    <CardTitle className="text-white">{vehicle.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {vehicle.type} 状况: {vehicle.condition}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{vehicle.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>速度</span>
                          <span className="text-cyan-400">{vehicle.speed}</span>
                        </div>
                        <Progress value={vehicle.speed} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>装甲</span>
                          <span className="text-red-400">{vehicle.armor}</span>
                        </div>
                        <Progress value={vehicle.armor} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>隐秘</span>
                          <span className="text-purple-400">{vehicle.stealth}</span>
                        </div>
                        <Progress value={vehicle.stealth} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>燃料</span>
                          <span className="text-green-400">{vehicle.fuel}</span>
                        </div>
                        <Progress value={vehicle.fuel} className="h-2" />
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="text-xs text-gray-400">特殊能力:</div>
                      <div className="flex flex-wrap gap-1">
                        {vehicle.specialAbilities.map((ability, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-[10px] text-cyan-400 border-cyan-500/30 bg-cyan-500/5 py-0 h-5"
                          >
                            {ability}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-yellow-400 font-bold">{vehicle.cost} 量子</span>
                      <Button
                        size="sm"
                        className={`${selectedVehicle === vehicle.id ? 'bg-gray-600' : 'bg-green-600 hover:bg-green-700'}`}
                        onClick={() => handleVehicleSelect(vehicle.id)}
                        disabled={selectedVehicle === vehicle.id}
                      >
                        {selectedVehicle === vehicle.id ? '已选择' : '选择载具'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 装备管理 */}
          <TabsContent value="equipment" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 头盔 */}
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    {getEquipmentIcon(playerEquipment.helmet.name, "稀有")}
                    <div>
                      <div className="text-lg">{playerEquipment.helmet.name}</div>
                      <div className="text-xs text-gray-500 font-normal">{playerEquipment.helmet.type}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>防护等级</span>
                      <span className="text-cyan-400">{playerEquipment.helmet.protection}</span>
                    </div>
                    <Progress value={playerEquipment.helmet.protection} className="h-2" />

                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">功能:</div>
                      {playerEquipment.helmet.features.map((feature, index) => (
                        <div key={index} className="text-xs text-green-400">{feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 护甲 */}
              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    {getEquipmentIcon(playerEquipment.armor.name, "史诗")}
                    <div>
                      <div className="text-lg">{playerEquipment.armor.name}</div>
                      <div className="text-xs text-gray-500 font-normal">{playerEquipment.armor.type}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>防护等级</span>
                      <span className="text-purple-400">{playerEquipment.armor.protection}</span>
                    </div>
                    <Progress value={playerEquipment.armor.protection} className="h-2" />

                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">功能:</div>
                      {playerEquipment.armor.features.map((feature, index) => (
                        <div key={index} className="text-xs text-green-400">{feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 武器 */}
              <Card className="bg-black/30 backdrop-blur-sm border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-3">
                    {getEquipmentIcon(playerEquipment.weapon.name, "传说")}
                    <div>
                      <div className="text-lg">{playerEquipment.weapon.name}</div>
                      <div className="text-xs text-gray-500 font-normal">{playerEquipment.weapon.type}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>伤害等级</span>
                      <span className="text-red-400">{playerEquipment.weapon.damage}</span>
                    </div>
                    <Progress value={playerEquipment.weapon.damage} className="h-2" />

                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">功能:</div>
                      {playerEquipment.weapon.features.map((feature, index) => (
                        <div key={index} className="text-xs text-green-400">{feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 小工*/}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-white mb-4">小工</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {playerEquipment.gadgets.map((gadget, index) => (
                  <Card key={index} className="bg-black/30 backdrop-blur-sm border-yellow-500/20">
                    <CardHeader>
                      <CardTitle className="text-white text-sm flex items-center gap-3">
                        {getEquipmentIcon(gadget.name)}
                        <div>
                          <div className="text-sm">{gadget.name}</div>
                          <div className="text-[10px] text-gray-500 font-normal">{gadget.type}</div>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {gadget.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="text-xs text-green-400">{feature}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* 技能系*/}
          <TabsContent value="skills" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(skillTree).map(([key, skill]) => (
                <Card key={key} className="bg-black/30 backdrop-blur-sm border-green-500/20">
                  <CardHeader>
                    <CardTitle className="text-white">{skill.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      等级 {skill.level} 经验: {skill.experience}/{skill.maxExperience}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Progress value={(skill.experience / skill.maxExperience) * 100} className="h-3 mb-4" />

                    <div className="space-y-3">
                      {skill.skills.map((subSkill, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{subSkill.name}</span>
                            <Badge
                              variant="outline"
                              className="text-[10px] text-cyan-300 border-cyan-500/20 bg-cyan-900/10 h-5"
                            >
                              {subSkill.level}/{subSkill.maxLevel}
                            </Badge>
                          </div>
                          <Progress value={(subSkill.level / subSkill.maxLevel) * 100} className="h-2" />
                          <div className="text-xs text-green-400">{subSkill.effect}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 任务历史 */}
          <TabsContent value="history" className="mt-6">
            <div className="space-y-4">
              {missionHistory.map((mission) => (
                <Card key={mission.id} className="bg-black/30 backdrop-blur-sm border-gray-500/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{mission.title}</CardTitle>
                      <Badge className={
                        mission.result === '完美完成' ? 'bg-green-600/50 text-green-200' :
                          mission.result === '成功完成' ? 'bg-blue-600/50 text-blue-200' :
                            'bg-yellow-600/50 text-yellow-200'
                      }>
                        {mission.result}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      完成时间: {mission.completedAt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{mission.reward.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">奖励</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-yellow-400">{mission.rating}</div>
                        <div className="text-xs text-gray-400">评分</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-lg font-bold ${mission.timeBonus ? 'text-cyan-400' : 'text-gray-400'}`}>
                          {mission.timeBonus ? '有' : '无'}
                        </div>
                        <div className="text-xs text-gray-400">时间奖励</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-lg font-bold ${mission.stealthBonus ? 'text-purple-400' : 'text-gray-400'}`}>
                          {mission.stealthBonus ? '有' : '无'}
                        </div>
                        <div className="text-xs text-gray-400">隐秘奖励</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* 底部统计*/}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 font-mono text-sm">等级: {playerStats.level}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-purple-400" />
                <span className="text-purple-400 font-mono text-sm">声望: {playerStats.reputation.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-mono text-sm">量子 {playerStats.quantumCoins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400 font-mono text-sm">完成配 {playerStats.deliveriesCompleted}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-400">连胜记录</div>
              <div className="text-lg font-mono text-orange-400">
                {deliveryStreak}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DeliveryAdventure };
export default DeliveryAdventure;
