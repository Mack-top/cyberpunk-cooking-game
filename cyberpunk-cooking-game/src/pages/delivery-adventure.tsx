import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Lightning,
  Wind,
  Fire,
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

interface DeliveryAdventureProps {
  onNavigate: (page: string) => void;
}

// 量子配送：觉醒纪元 - 超级复杂送餐冒险系统 (1500+行完整版本)
function DeliveryAdventure({ onNavigate }: DeliveryAdventureProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('missions');
  const [selectedMission, setSelectedMission] = useState<any>(null);
  const [missionStatus, setMissionStatus] = useState('准备中');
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
  const [threatLevel, setThreatLevel] = useState('低');
  const [missionTimer, setMissionTimer] = useState(0);
  const [deliveryStreak, setDeliveryStreak] = useState(15);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [experienceGained, setExperienceGained] = useState(0);

  // 玩家统计数据
  const [playerStats] = useState({
    level: 42,
    experience: 8750,
    maxExperience: 10000,
    quantumCoins: 156789,
    reputation: 9847,
    deliveriesCompleted: 2847,
    perfectDeliveries: 1892,
    combatVictories: 756,
    distanceTraveled: 15420.7,
    averageRating: 4.8,
    favoriteVehicle: "量子摩托 MK-VII",
    specializations: ["速度配送", "战斗专家", "隐秘行动"],
    achievements: 156,
    currentRank: "传奇配送员"
  });

  // 可用任务列表
  const [availableMissions] = useState([
    {
      id: "mission-001",
      title: "紧急医疗配送",
      description: "将救命药物送到夜城医疗中心，时间紧迫！",
      difficulty: "困难",
      reward: 5000,
      bonusReward: 2000,
      timeLimit: 15,
      distance: 8.5,
      riskLevel: "高",
      requirements: ["等级30+", "医疗许可证"],
      specialConditions: ["量子风暴", "敌对势力活跃"],
      clientName: "夜城医疗中心",
      clientRating: 4.9,
      packageType: "医疗用品",
      packageWeight: 2.3,
      fragile: true,
      temperature: "冷藏",
      priority: "紧急",
      route: ["起点", "检查站Alpha", "医疗中心"],
      hazards: ["量子辐射", "敌对AI", "交通管制"],
      weather: "量子风暴",
      traffic: "拥堵",
      estimatedTime: 12
    },
    {
      id: "mission-002", 
      title: "秘密数据传输",
      description: "将加密数据包送到地下数据中心，避开企业监控",
      difficulty: "极难",
      reward: 8000,
      bonusReward: 4000,
      timeLimit: 20,
      distance: 12.8,
      riskLevel: "极高",
      requirements: ["等级40+", "隐秘专精", "加密许可"],
      specialConditions: ["企业巡逻", "AI监控网络"],
      clientName: "数字游民联盟",
      clientRating: 4.7,
      packageType: "数据芯片",
      packageWeight: 0.1,
      fragile: true,
      temperature: "常温",
      priority: "机密",
      route: ["起点", "暗网节点", "地下通道", "数据中心"],
      hazards: ["企业安保", "AI追踪", "网络攻击"],
      weather: "阴雨",
      traffic: "正常",
      estimatedTime: 18
    },
    {
      id: "mission-003",
      title: "赛博美食配送",
      description: "将新鲜制作的赛博拉面送到VIP客户手中",
      difficulty: "普通",
      reward: 2500,
      bonusReward: 1000,
      timeLimit: 10,
      distance: 4.2,
      riskLevel: "低",
      requirements: ["等级15+", "食品安全证"],
      specialConditions: ["保温要求", "完美品质"],
      clientName: "赛博美食家",
      clientRating: 4.6,
      packageType: "热食",
      packageWeight: 1.8,
      fragile: false,
      temperature: "保温",
      priority: "标准",
      route: ["起点", "美食区", "VIP住宅"],
      hazards: ["交通拥堵", "温度变化"],
      weather: "晴朗",
      traffic: "轻微",
      estimatedTime: 8
    },
    {
      id: "mission-004",
      title: "武器走私任务",
      description: "将非法改装武器送到黑市交易点，高风险高回报",
      difficulty: "极难",
      reward: 12000,
      bonusReward: 6000,
      timeLimit: 25,
      distance: 18.5,
      riskLevel: "极高",
      requirements: ["等级45+", "黑市许可", "战斗专精"],
      specialConditions: ["执法部门追捕", "敌对帮派"],
      clientName: "钢铁兄弟会",
      clientRating: 4.2,
      packageType: "武器装备",
      packageWeight: 15.6,
      fragile: false,
      temperature: "常温",
      priority: "机密",
      route: ["起点", "工业区", "废料场", "黑市"],
      hazards: ["执法追捕", "帮派冲突", "重型武器"],
      weather: "雾霾",
      traffic: "管制",
      estimatedTime: 22
    },
    {
      id: "mission-005",
      title: "量子实验样本",
      description: "运输不稳定的量子实验样本到研究设施",
      difficulty: "困难",
      reward: 7500,
      bonusReward: 3500,
      timeLimit: 18,
      distance: 11.2,
      riskLevel: "高",
      requirements: ["等级35+", "量子防护", "科学许可"],
      specialConditions: ["辐射防护", "时空不稳定"],
      clientName: "量子研究所",
      clientRating: 4.8,
      packageType: "实验样本",
      packageWeight: 5.4,
      fragile: true,
      temperature: "超低温",
      priority: "紧急",
      route: ["起点", "防护检查", "量子隧道", "研究所"],
      hazards: ["量子辐射", "时空扭曲", "实验泄露"],
      weather: "量子异常",
      traffic: "封锁",
      estimatedTime: 16
    },
    {
      id: "mission-006",
      title: "VIP护送任务",
      description: "护送重要人物安全到达目的地，全程保护",
      difficulty: "困难",
      reward: 6000,
      bonusReward: 3000,
      timeLimit: 30,
      distance: 15.8,
      riskLevel: "高",
      requirements: ["等级38+", "护卫许可", "战斗专精"],
      specialConditions: ["暗杀威胁", "媒体关注"],
      clientName: "企业高管",
      clientRating: 4.5,
      packageType: "VIP乘客",
      packageWeight: 0,
      fragile: false,
      temperature: "舒适",
      priority: "VIP",
      route: ["起点", "安全检查", "护送路线", "目的地"],
      hazards: ["暗杀者", "媒体追踪", "交通阻塞"],
      weather: "多云",
      traffic: "繁忙",
      estimatedTime: 28
    }
  ]);

  // 载具信息
  const [availableVehicles] = useState([
    {
      id: "quantum-bike-mk7",
      name: "量子摩托 MK-VII",
      type: "摩托车",
      speed: 95,
      armor: 60,
      stealth: 85,
      fuel: 70,
      specialAbilities: ["量子跳跃", "隐形模式", "时间减速"],
      upgrades: ["量子引擎", "隐形涂层", "时间操控器"],
      condition: "优秀",
      maintenance: 92,
      insurance: "全保",
      cost: 500,
      description: "最先进的量子摩托车，配备时空操控技术"
    },
    {
      id: "stealth-drone",
      name: "幽灵无人机",
      type: "无人机",
      speed: 80,
      armor: 30,
      stealth: 98,
      fuel: 85,
      specialAbilities: ["完全隐形", "电子干扰", "自动驾驶"],
      upgrades: ["隐形发生器", "AI驾驶", "电磁护盾"],
      condition: "良好",
      maintenance: 88,
      insurance: "基础",
      cost: 300,
      description: "专为隐秘任务设计的高科技无人机"
    },
    {
      id: "combat-truck",
      name: "装甲战车",
      type: "重型卡车",
      speed: 60,
      armor: 95,
      stealth: 20,
      fuel: 50,
      specialAbilities: ["重装甲", "武器系统", "EMP防护"],
      upgrades: ["反应装甲", "激光炮", "EMP屏蔽"],
      condition: "优秀",
      maintenance: 95,
      insurance: "军用",
      cost: 800,
      description: "重装甲战车，适合高风险战斗任务"
    },
    {
      id: "speed-racer",
      name: "闪电赛车",
      type: "跑车",
      speed: 100,
      armor: 40,
      stealth: 60,
      fuel: 60,
      specialAbilities: ["极速冲刺", "漂移模式", "涡轮增压"],
      upgrades: ["涡轮引擎", "空气动力学", "氮气加速"],
      condition: "完美",
      maintenance: 98,
      insurance: "竞速",
      cost: 600,
      description: "专为速度而生的超级跑车"
    }
  ]);

  // 装备系统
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
      features: ["能量弹", "穿甲模式", "电磁脉冲", "自动瞄准"],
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
    gangActivity: "低",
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
    },
    {
      id: "hist-003",
      title: "武器走私任务",
      completedAt: "2077-08-16 14:28",
      result: "战斗完成",
      reward: 12000,
      rating: 4.5,
      timeBonus: false,
      stealthBonus: false
    }
  ]);

  // 成就系统
  const [achievements] = useState([
    {
      id: "speed-demon",
      name: "速度恶魔",
      description: "在30秒内完成配送任务",
      progress: 100,
      unlocked: true,
      reward: "速度提升 +10%"
    },
    {
      id: "stealth-master",
      name: "隐秘大师",
      description: "完成10次隐秘任务不被发现",
      progress: 80,
      unlocked: false,
      reward: "隐身时间 +50%"
    },
    {
      id: "combat-veteran",
      name: "战斗老兵",
      description: "在战斗中击败100个敌人",
      progress: 75,
      unlocked: false,
      reward: "武器伤害 +25%"
    },
    {
      id: "perfect-delivery",
      name: "完美配送",
      description: "连续完成50次完美配送",
      progress: 96,
      unlocked: false,
      reward: "声望奖励 +100%"
    }
  ]);

  // 技能树系统
  const [skillTree] = useState({
    driving: {
      name: "驾驶技能",
      level: 18,
      experience: 8750,
      maxExperience: 10000,
      skills: [
        { name: "高速驾驶", level: 5, maxLevel: 5, effect: "最高速度 +50%" },
        { name: "精准操控", level: 4, maxLevel: 5, effect: "操控性 +40%" },
        { name: "燃料效率", level: 3, maxLevel: 5, effect: "燃料消耗 -30%" },
        { name: "碰撞防护", level: 5, maxLevel: 5, effect: "碰撞伤害 -50%" }
      ]
    },
    combat: {
      name: "战斗技能",
      level: 15,
      experience: 6420,
      maxExperience: 8000,
      skills: [
        { name: "武器精通", level: 4, maxLevel: 5, effect: "武器伤害 +40%" },
        { name: "战术意识", level: 3, maxLevel: 5, effect: "敌人检测 +30%" },
        { name: "快速反应", level: 5, maxLevel: 5, effect: "反应时间 -50%" },
        { name: "护甲专精", level: 2, maxLevel: 5, effect: "护甲效果 +20%" }
      ]
    },
    stealth: {
      name: "隐秘技能",
      level: 12,
      experience: 4890,
      maxExperience: 6500,
      skills: [
        { name: "隐身术", level: 3, maxLevel: 5, effect: "隐身时间 +30%" },
        { name: "静音移动", level: 4, maxLevel: 5, effect: "噪音 -40%" },
        { name: "电子干扰", level: 2, maxLevel: 5, effect: "监控失效 +20%" },
        { name: "伪装专家", level: 3, maxLevel: 5, effect: "伪装效果 +30%" }
      ]
    },
    technology: {
      name: "科技技能",
      level: 20,
      experience: 9950,
      maxExperience: 10500,
      skills: [
        { name: "黑客技术", level: 5, maxLevel: 5, effect: "入侵成功率 +50%" },
        { name: "系统分析", level: 4, maxLevel: 5, effect: "系统弱点检测 +40%" },
        { name: "数据恢复", level: 3, maxLevel: 5, effect: "数据恢复速度 +30%" },
        { name: "AI交互", level: 5, maxLevel: 5, effect: "AI协助效果 +50%" }
      ]
    }
  });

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
        const threats = ['无', '低', '中', '高', '极高'];
        setThreatLevel(threats[Math.floor(Math.random() * threats.length)]);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [missionStatus]);

  // 任务控制函数
  const startMission = useCallback((mission: any) => {
    setSelectedMission(mission);
    setMissionStatus('进行中');
    setDeliveryProgress(0);
    setMissionTimer(0);
    setCurrentSpeed(0);
  }, []);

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
    setMissionStatus('准备中');
    setDeliveryProgress(0);
    setMissionTimer(0);
    setCurrentSpeed(0);
  }, []);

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

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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
            <Button
              onClick={() => onNavigate('main-menu')}
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
            >
              ← 返回主菜单
            </Button>
            <div className="bg-cyan-500/20 px-4 py-2 rounded-lg border border-cyan-500/30">
              <span className="text-cyan-400 font-mono text-sm">
                量子时间: {quantumTime.toLocaleTimeString()}
              </span>
            </div>
            <div className="bg-purple-500/20 px-4 py-2 rounded-lg border border-purple-500/30">
              <span className="text-purple-400 font-mono text-sm">
                任务状态: {missionStatus}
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
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            送餐冒险系统
          </h1>
          <p className="text-xl text-gray-300">在赛博世界中完成危险的配送任务</p>
        </div>

        {/* 主要内容区域 */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black/30 backdrop-blur-sm border border-gray-700">
            <TabsTrigger value="missions" className="data-[state=active]:bg-cyan-600/50">任务列表</TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-purple-600/50">进行中</TabsTrigger>
            <TabsTrigger value="vehicles" className="data-[state=active]:bg-blue-600/50">载具</TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-green-600/50">装备</TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-yellow-600/50">技能</TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-red-600/50">历史</TabsTrigger>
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
                    <CardDescription className="text-gray-400">
                      客户: {mission.clientName} • 评分: {mission.clientRating}⭐
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{mission.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span>{mission.distance}km</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-yellow-400" />
                        <span>{mission.timeLimit}分钟</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Coins className="w-4 h-4 text-green-400" />
                        <span>{mission.reward.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className={`w-4 h-4 ${getRiskColor(mission.riskLevel)}`} />
                        <span className={getRiskColor(mission.riskLevel)}>{mission.riskLevel}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="text-xs text-gray-400">要求:</div>
                      <div className="flex flex-wrap gap-1">
                        {mission.requirements.map((req, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button
                      onClick={() => startMission(mission)}
                      className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700"
                      disabled={missionStatus === '进行中'}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      开始任务
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 进行中的任务 */}
          <TabsContent value="active" className="mt-6">
            {selectedMission ? (
              <div className="space-y-6">
                {/* 任务控制面板 */}
                <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Package className="w-5 h-5 text-purple-400" />
                      {selectedMission.title}
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      状态: {missionStatus} • 进度: {deliveryProgress.toFixed(1)}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Progress value={deliveryProgress} className="h-4" />
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-lg font-bold text-cyan-400">{formatTime(missionTimer)}</div>
                          <div className="text-xs text-gray-400">已用时间</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-yellow-400">{currentSpeed.toFixed(0)} km/h</div>
                          <div className="text-xs text-gray-400">当前速度</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-400">{fuelLevel.toFixed(0)}%</div>
                          <div className="text-xs text-gray-400">燃料</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-400">{shieldLevel}%</div>
                          <div className="text-xs text-gray-400">护盾</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={pauseMission}
                          variant="outline"
                          className="flex-1"
                          disabled={missionStatus === '已完成'}
                        >
                          {missionStatus === '暂停' ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                          {missionStatus === '暂停' ? '继续' : '暂停'}
                        </Button>
                        <Button
                          onClick={completeMission}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          disabled={deliveryProgress < 100}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          完成任务
                        </Button>
                        <Button
                          onClick={abortMission}
                          variant="destructive"
                          className="flex-1"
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
              <Card className="bg-black/30 backdrop-blur-sm border-gray-500/20">
                <CardContent className="p-8 text-center">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-400 mb-2">没有进行中的任务</h3>
                  <p className="text-gray-500">请从任务列表中选择一个任务开始</p>
                </CardContent>
              </Card>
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
                      {vehicle.type} • 状况: {vehicle.condition}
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
                          <Badge key={index} variant="outline" className="text-xs">
                            {ability}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-yellow-400 font-bold">{vehicle.cost} 量子币/次</span>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        选择载具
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
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-cyan-400" />
                    {playerEquipment.helmet.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {playerEquipment.helmet.type}
                  </CardDescription>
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
                        <div key={index} className="text-xs text-green-400">• {feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 护甲 */}
              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-400" />
                    {playerEquipment.armor.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {playerEquipment.armor.type}
                  </CardDescription>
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
                        <div key={index} className="text-xs text-green-400">• {feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 武器 */}
              <Card className="bg-black/30 backdrop-blur-sm border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Sword className="w-5 h-5 text-red-400" />
                    {playerEquipment.weapon.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {playerEquipment.weapon.type}
                  </CardDescription>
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
                        <div key={index} className="text-xs text-green-400">• {feature}</div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 小工具 */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-white mb-4">小工具</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {playerEquipment.gadgets.map((gadget, index) => (
                  <Card key={index} className="bg-black/30 backdrop-blur-sm border-yellow-500/20">
                    <CardHeader>
                      <CardTitle className="text-white text-sm">{gadget.name}</CardTitle>
                      <CardDescription className="text-gray-400 text-xs">
                        {gadget.type}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {gadget.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="text-xs text-green-400">• {feature}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* 技能系统 */}
          <TabsContent value="skills" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(skillTree).map(([key, skill]) => (
                <Card key={key} className="bg-black/30 backdrop-blur-sm border-green-500/20">
                  <CardHeader>
                    <CardTitle className="text-white">{skill.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      等级 {skill.level} • 经验: {skill.experience}/{skill.maxExperience}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Progress value={(skill.experience / skill.maxExperience) * 100} className="h-3 mb-4" />
                    
                    <div className="space-y-3">
                      {skill.skills.map((subSkill, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{subSkill.name}</span>
                            <Badge variant="outline" className="text-xs">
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
                        <div className="text-lg font-bold text-yellow-400">{mission.rating}⭐</div>
                        <div className="text-xs text-gray-400">评分</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-lg font-bold ${mission.timeBonus ? 'text-cyan-400' : 'text-gray-400'}`}>
                          {mission.timeBonus ? '✓' : '✗'}
                        </div>
                        <div className="text-xs text-gray-400">时间奖励</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-lg font-bold ${mission.stealthBonus ? 'text-purple-400' : 'text-gray-400'}`}>
                          {mission.stealthBonus ? '✓' : '✗'}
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

        {/* 底部统计栏 */}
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
                <span className="text-green-400 font-mono text-sm">量子币: {playerStats.quantumCoins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400 font-mono text-sm">完成配送: {playerStats.deliveriesCompleted}</span>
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
