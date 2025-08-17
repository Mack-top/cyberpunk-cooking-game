import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Map, MapPin, Navigation, Building, Factory, Home, Users, AlertTriangle, Lock, Star, Clock, Coins, Target, Globe, Thermometer, Sun, CloudRain, Lightning, Cloudy, Trophy, CheckCircle, Bike } from "lucide-react";

// 量子时间显示组件
const QuantumTimeDisplay = () => {
  const [quantumTime, setQuantumTime] = useState(new Date());
  const [timeFlux, setTimeFlux] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumTime(new Date());
      setTimeFlux(Math.sin(Date.now() / 1000) * 0.1);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/30">
      <div className="flex items-center gap-2 mb-2">
        <Clock className="w-4 h-4 text-cyan-400" />
        <span className="text-sm text-cyan-400">量子时间</span>
      </div>
      <div className="text-lg font-mono text-white">
        {quantumTime.toLocaleTimeString()}
      </div>
      <div className="text-xs text-gray-400">
        时间流速: {(1 + timeFlux).toFixed(3)}x
      </div>
    </div>
  );
};

// 粒子效果组件
const ParticleEffect = () => {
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
      color: string;
      alpha: number;
    }> = [];

    // 创建粒子
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: ['#00ffff', '#ff00ff', '#ffff00'][Math.floor(Math.random() * 3)],
        alpha: Math.random() * 0.5 + 0.2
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
        ctx.globalAlpha = particle.alpha;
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
      style={{ opacity: 0.3 }}
    />
  );
};

// 地图区域接口
interface MapArea {
  id: string;
  name: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  unlocked: boolean;
  completed: boolean;
  bestScore: number;
  missions: Mission[];
  bgColor: string;
  borderColor: string;
  icon: string;
  requiredLevel: number;
  environment: {
    weather: string;
    temperature: number;
    hazards: string[];
    timeOfDay: string;
  };
  rewards: {
    credits: number;
    experience: number;
    items: string[];
  };
  lore: {
    history: string;
    keyFigures: string[];
    secrets: string[];
  };
}

interface Mission {
  id: string;
  name: string;
  customer: string;
  address: string;
  distance: number;
  timeLimit: number;
  reward: number;
  challenges: Challenge[];
  completed: boolean;
  bestScore: number;
  difficulty: number;
  specialRequirements: string[];
  storyline: string;
}

interface Challenge {
  type: "怪物" | "NPC情绪" | "环境" | "收餐人情绪" | "交通" | "黑客" | "病毒" | "量子干扰";
  name: string;
  description: string;
  difficulty: number;
  icon: string;
  countermeasures: string[];
}

// 完整的世界地图数据
const worldAreas: MapArea[] = [
  {
    id: "newbie-zone",
    name: "新手配送区",
    description: "安全的住宅区，适合新手配送员练习基础技能",
    difficulty: 1,
    unlocked: true,
    completed: true,
    bestScore: 95,
    requiredLevel: 1,
    bgColor: "bg-green-600/20",
    borderColor: "border-green-500/50",
    icon: "🏠",
    environment: {
      weather: "晴朗",
      temperature: 22,
      hazards: [],
      timeOfDay: "白天"
    },
    rewards: {
      credits: 500,
      experience: 100,
      items: ["基础配送包", "新手指南", "安全头盔"]
    },
    lore: {
      history: "这里曾是旧世界的高档住宅区，量子革命后成为了配送员的训练基地。居民们大多是善良的普通人，他们欢迎新来的配送员，并愿意提供帮助和指导。",
      keyFigures: ["李阿姨 - 第一位友善客户，退休教师", "张师傅 - 配送导师，前资深配送员", "小王 - 社区管理员"],
      secrets: ["隐藏的时间胶囊埋在公园里", "旧世界的家庭照片藏在图书馆", "地下室里的秘密通道"]
    },
    missions: [
      {
        id: "m1-1",
        name: "第一单配送",
        customer: "李阿姨",
        address: "量子小区A栋301",
        distance: 0.5,
        timeLimit: 15,
        reward: 50,
        completed: true,
        bestScore: 95,
        difficulty: 1,
        specialRequirements: [],
        storyline: "一位和蔼的老人订购了简单的家常菜，这是你配送生涯的第一步。李阿姨会耐心地教你基本的配送礼仪。",
        challenges: [
          { 
            type: "收餐人情绪", 
            name: "友善老人", 
            description: "和蔼可亲的李阿姨会给你鼓励", 
            difficulty: 1, 
            icon: "😊",
            countermeasures: ["保持微笑", "礼貌问候", "认真倾听"]
          }
        ]
      },
      {
        id: "m1-2",
        name: "邻里配送",
        customer: "王大叔",
        address: "量子小区B栋205",
        distance: 0.8,
        timeLimit: 20,
        reward: 75,
        completed: false,
        bestScore: 0,
        difficulty: 1,
        specialRequirements: ["保温袋"],
        storyline: "王大叔是个退休工程师，喜欢热腾腾的食物。他会分享一些关于旧世界科技的有趣故事。",
        challenges: [
          { 
            type: "环境", 
            name: "电梯故障", 
            description: "需要爬楼梯到2楼", 
            difficulty: 1, 
            icon: "🏃",
            countermeasures: ["体力训练", "合理规划路线", "提前准备"]
          },
          { 
            type: "收餐人情绪", 
            name: "健谈老人", 
            description: "王大叔喜欢聊天，可能会耽误时间", 
            difficulty: 1, 
            icon: "💬",
            countermeasures: ["礼貌倾听", "适时转移话题", "时间管理"]
          }
        ]
      }
    ]
  },
  {
    id: "business-district",
    name: "商业中心区",
    description: "繁忙的商业区，高楼林立，订单多但竞争激烈，需要高效的配送策略",
    difficulty: 2,
    unlocked: true,
    completed: false,
    bestScore: 78,
    requiredLevel: 3,
    bgColor: "bg-blue-600/20",
    borderColor: "border-blue-500/50",
    icon: "🏢",
    environment: {
      weather: "多云",
      temperature: 18,
      hazards: ["交通拥堵", "高楼风", "电磁干扰"],
      timeOfDay: "全天"
    },
    rewards: {
      credits: 1200,
      experience: 300,
      items: ["商务配送证", "快速通行卡", "防风装备", "电磁屏蔽器"]
    },
    lore: {
      history: "量子公司的总部所在地，代表着新时代的商业繁荣。这里汇聚了各大企业的精英，也是权力和财富的象征。",
      keyFigures: ["张经理 - 忙碌的白领，工作狂", "陈秘书 - 效率专家，完美主义者", "刘总监 - 严格的领导，高标准要求"],
      secrets: ["地下停车场的秘密通道", "顶楼的量子实验室", "废弃的旧办公室", "隐藏的服务器机房"]
    },
    missions: [
      {
        id: "m2-1",
        name: "午餐高峰",
        customer: "张经理",
        address: "量子大厦38层",
        distance: 2.1,
        timeLimit: 25,
        reward: 120,
        completed: false,
        bestScore: 0,
        difficulty: 2,
        specialRequirements: ["电梯卡", "商务着装"],
        storyline: "张经理工作繁忙，需要在会议间隙快速用餐。时间就是金钱，效率至关重要。",
        challenges: [
          { 
            type: "交通", 
            name: "拥堵路段", 
            description: "午餐时间的交通拥堵", 
            difficulty: 2, 
            icon: "🚦",
            countermeasures: ["选择替代路线", "使用摩托车", "提前出发"]
          },
          { 
            type: "收餐人情绪", 
            name: "急躁白领", 
            description: "工作繁忙的张经理容易不耐烦", 
            difficulty: 2, 
            icon: "😤",
            countermeasures: ["准时送达", "专业服务", "简洁沟通"]
          }
        ]
      }
    ]
  },
  {
    id: "underground-market",
    name: "地下黑市",
    description: "危险的地下世界，充满了黑客、走私者和各种非法交易，高风险高回报",
    difficulty: 3,
    unlocked: false,
    completed: false,
    bestScore: 0,
    requiredLevel: 8,
    bgColor: "bg-purple-600/20",
    borderColor: "border-purple-500/50",
    icon: "🕳️",
    environment: {
      weather: "人工环境",
      temperature: 15,
      hazards: ["数据病毒", "安保系统", "黑客攻击", "身份泄露"],
      timeOfDay: "永夜"
    },
    rewards: {
      credits: 3000,
      experience: 800,
      items: ["黑市通行证", "加密通讯器", "反追踪装置", "数据防火墙"]
    },
    lore: {
      history: "旧地铁系统改造而成的地下城市，是反抗军和黑客的聚集地。这里是量子公司统治之外的自由天地，也是最危险的地方。",
      keyFigures: ["影子 - 神秘黑客，传说中的数字幽灵", "铁手 - 黑市老板，义肢改造专家", "幽灵 - 信息贩子，无所不知"],
      secrets: ["量子公司的黑暗秘密", "反抗军的基地位置", "古老的地铁隧道", "被遗忘的实验室"]
    },
    missions: [
      {
        id: "m3-1",
        name: "秘密交易",
        customer: "神秘买家",
        address: "地下层B3-暗巷",
        distance: 3.5,
        timeLimit: 20,
        reward: 300,
        completed: false,
        bestScore: 0,
        difficulty: 3,
        specialRequirements: ["加密包裹", "身份伪装", "暗号密码"],
        storyline: "一个神秘的买家需要特殊的'食物'，但这可能不仅仅是普通的配送。暗巷中充满了未知的危险。",
        challenges: [
          { 
            type: "怪物", 
            name: "数据守卫", 
            description: "保护黑市的AI程序", 
            difficulty: 3, 
            icon: "🤖",
            countermeasures: ["EMP装置", "隐身协议", "数据伪装"]
          },
          { 
            type: "黑客", 
            name: "网络入侵", 
            description: "敌对黑客试图窃取配送信息", 
            difficulty: 3, 
            icon: "💻",
            countermeasures: ["防火墙升级", "加密通信", "反追踪"]
          }
        ]
      }
    ]
  },
  {
    id: "cyber-wasteland",
    name: "赛博废土",
    description: "被遗弃的工业区，充满辐射和变异生物，但隐藏着珍贵的旧世界科技",
    difficulty: 4,
    unlocked: false,
    completed: false,
    bestScore: 0,
    requiredLevel: 15,
    bgColor: "bg-red-600/20",
    borderColor: "border-red-500/50",
    icon: "☢️",
    environment: {
      weather: "辐射风暴",
      temperature: 35,
      hazards: ["核辐射", "变异生物", "不稳定建筑", "有毒气体"],
      timeOfDay: "永恒黄昏"
    },
    rewards: {
      credits: 5000,
      experience: 1500,
      items: ["辐射防护服", "变异检测器", "旧世界遗物", "能量核心"]
    },
    lore: {
      history: "曾经是量子公司的主要生产基地，核事故后被废弃。现在成为了拾荒者和变异生物的家园。",
      keyFigures: ["废土王 - 变异人首领", "拾荒者老麦 - 废土向导", "疯狂博士 - 变异研究员"],
      secrets: ["地下核反应堆", "变异实验室", "时间裂缝", "量子传送门"]
    },
    missions: [
      {
        id: "m4-1",
        name: "辐射区配送",
        customer: "废土王",
        address: "核心废墟中央",
        distance: 6.0,
        timeLimit: 45,
        reward: 800,
        completed: false,
        bestScore: 0,
        difficulty: 4,
        specialRequirements: ["辐射防护服", "变异检测器", "紧急医疗包"],
        storyline: "废土之王需要特殊的营养补给来维持变异后的身体机能。",
        challenges: [
          { 
            type: "怪物", 
            name: "辐射变异兽", 
            description: "受辐射影响的巨型生物", 
            difficulty: 4, 
            icon: "🦖",
            countermeasures: ["高能武器", "声波驱散器", "诱饵投掷"]
          },
          { 
            type: "环境", 
            name: "核辐射", 
            description: "致命的辐射污染", 
            difficulty: 4, 
            icon: "☢️",
            countermeasures: ["防护服", "辐射药剂", "快速通过"]
          }
        ]
      }
    ]
  },
  {
    id: "quantum-nexus",
    name: "量子枢纽",
    description: "终极挑战区域，连接多个平行宇宙的神秘空间",
    difficulty: 5,
    unlocked: false,
    completed: false,
    bestScore: 0,
    requiredLevel: 25,
    bgColor: "bg-pink-600/20",
    borderColor: "border-pink-500/50",
    icon: "🌌",
    environment: {
      weather: "量子风暴",
      temperature: 0,
      hazards: ["现实扭曲", "时间循环", "维度裂缝", "意识入侵"],
      timeOfDay: "超越时间"
    },
    rewards: {
      credits: 10000,
      experience: 5000,
      items: ["量子装备套装", "现实操控器", "时间旅行许可", "维度钥匙"]
    },
    lore: {
      history: "量子公司的最高机密项目，试图控制多元宇宙的力量。只有最强的配送员才能到达这里。",
      keyFigures: ["量子之主 - 超越存在的实体", "时间守护者 - 维护时间线的存在"],
      secrets: ["多元宇宙的真相", "现实的本质", "时间的起源", "存在的意义"]
    },
    missions: [
      {
        id: "m5-1",
        name: "终极配送",
        customer: "量子之主",
        address: "现实之外",
        distance: 999,
        timeLimit: 60,
        reward: 2000,
        completed: false,
        bestScore: 0,
        difficulty: 5,
        specialRequirements: ["量子意识", "现实锚点", "时间稳定器"],
        storyline: "为超越存在的实体配送来自所有平行宇宙的精华。这是配送员的终极试炼。",
        challenges: [
          { 
            type: "量子干扰", 
            name: "现实崩塌", 
            description: "现实本身开始瓦解", 
            difficulty: 5, 
            icon: "💥",
            countermeasures: ["意志力", "现实锚点", "信念之力"]
          }
        ]
      }
    ]
  }
];

const WorldMapComplete: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [playerLevel, setPlayerLevel] = useState(1);
  const [playerCredits, setPlayerCredits] = useState(1000);
  const [completedMissions, setCompletedMissions] = useState<string[]>(['m1-1']);

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return "text-green-400 border-green-400";
      case 2: return "text-blue-400 border-blue-400";
      case 3: return "text-purple-400 border-purple-400";
      case 4: return "text-red-400 border-red-400";
      case 5: return "text-pink-400 border-pink-400";
      default: return "text-gray-400 border-gray-400";
    }
  };

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case "晴朗": return <Sun className="w-4 h-4 text-yellow-400" />;
      case "多云": return <Cloudy className="w-4 h-4 text-gray-400" />;
      case "辐射风暴": return <Lightning className="w-4 h-4 text-red-400" />;
      case "量子风暴": return <Lightning className="w-4 h-4 text-pink-400" />;
      default: return <Sun className="w-4 h-4 text-yellow-400" />;
    }
  };

  const isAreaUnlocked = (area: MapArea) => {
    return area.unlocked || playerLevel >= area.requiredLevel;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white relative overflow-hidden">
      <ParticleEffect />
      
      <div className="relative z-10 container mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">赛博朋克配送世界</h1>
          <p className="text-xl text-gray-300 mb-6">探索危险而充满机遇的未来世界，成为传奇配送员</p>
          
          <div className="flex justify-center items-center gap-6 mb-8">
            <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400">等级 {playerLevel}</span>
              </div>
            </div>
            
            <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-yellow-500/30">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400">{playerCredits.toLocaleString()} 信用点</span>
              </div>
            </div>
            
            <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-green-500/30">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-green-400" />
                <span className="text-green-400">{completedMissions.length} 任务完成</span>
              </div>
            </div>
            
            <QuantumTimeDisplay />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {worldAreas.map((area) => {
            const unlocked = isAreaUnlocked(area);
            const completionRate = area.missions.filter(m => completedMissions.includes(m.id)).length / area.missions.length * 100;
            
            return (
              <Card key={area.id} className={`${area.bgColor} backdrop-blur-sm ${area.borderColor} border-2 transition-all duration-300 hover:scale-105 cursor-pointer ${!unlocked ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={() => unlocked && setSelectedArea(selectedArea === area.id ? null : area.id)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{area.icon}</div>
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">{area.name} {!unlocked && <Lock className="w-4 h-4 text-gray-400" />}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={`${getDifficultyColor(area.difficulty)} bg-transparent`}>难度 {area.difficulty}</Badge>
                          <Badge className="bg-gray-600/50 text-gray-200">Lv.{area.requiredLevel}+</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {area.completed && <CheckCircle className="w-6 h-6 text-green-400 mb-1" />}
                      <div className="text-sm text-gray-300">{Math.round(completionRate)}% 完成</div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4">{area.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">{getWeatherIcon(area.environment.weather)} <span className="text-xs text-gray-400">{area.environment.weather}</span></div>
                    <div className="flex items-center gap-2"><Thermometer className="w-4 h-4 text-blue-400" /> <span className="text-xs text-gray-400">{area.environment.temperature}°C</span></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1"><Coins className="w-3 h-3 text-yellow-400" /> <span className="text-yellow-400">{area.rewards.credits}</span></div>
                    <div className="flex items-center gap-1"><Star className="w-3 h-3 text-blue-400" /> <span className="text-blue-400">{area.rewards.experience} EXP</span></div>
                    <div className="flex items-center gap-1"><Target className="w-3 h-3 text-purple-400" /> <span className="text-purple-400">{area.missions.length} 任务</span></div>
                  </div>
                  
                  <div className="mt-4"><Progress value={completionRate} className="h-2" /></div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {selectedArea && (
          <Card className="bg-black/60 backdrop-blur-sm border-cyan-500/30 border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl text-white flex items-center gap-3">
                  <span className="text-3xl">{worldAreas.find(a => a.id === selectedArea)?.icon}</span>
                  {worldAreas.find(a => a.id === selectedArea)?.name}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSelectedArea(null)} className="text-gray-400 hover:text-white">✕</Button>
              </div>
            </CardHeader>
            
            <CardContent>
              {(() => {
                const area = worldAreas.find(a => a.id === selectedArea);
                if (!area) return null;
                
                return (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-cyan-400 mb-2">区域介绍</h3>
                      <p className="text-gray-300">{area.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-cyan-400 mb-3">环境信息</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">{getWeatherIcon(area.environment.weather)} <span className="text-sm font-medium">天气</span></div>
                          <span className="text-xs text-gray-400">{area.environment.weather}</span>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1"><Thermometer className="w-4 h-4 text-blue-400" /> <span className="text-sm font-medium">温度</span></div>
                          <span className="text-xs text-gray-400">{area.environment.temperature}°C</span>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1"><Clock className="w-4 h-4 text-purple-400" /> <span className="text-sm font-medium">时间</span></div>
                          <span className="text-xs text-gray-400">{area.environment.timeOfDay}</span>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-4 h-4 text-red-400" /> <span className="text-sm font-medium">危险</span></div>
                          <span className="text-xs text-gray-400">{area.environment.hazards.length} 种</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-cyan-400 mb-3">可用任务</h3>
                      <div className="grid gap-3">
                        {area.missions.map((mission) => {
                          const isCompleted = completedMissions.includes(mission.id);
                          return (
                            <div key={mission.id} className={`bg-gray-800/30 rounded-lg p-4 border ${isCompleted ? 'border-green-500/50' : 'border-gray-600/50'}`}>
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-white flex items-center gap-2">{isCompleted && <CheckCircle className="w-4 h-4 text-green-400" />} {mission.name}</h4>
                                <div className="flex items-center gap-2">
                                  <Badge className={getDifficultyColor(mission.difficulty)}>难度 {mission.difficulty}</Badge>
                                  <Badge className="bg-yellow-600/50 text-yellow-200">{mission.reward} 信用点</Badge>
                                </div>
                              </div>
                              
                              <p className="text-sm text-gray-400 mb-2">{mission.storyline}</p>
                              
                              <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>客户: {mission.customer}</span>
                                <span>距离: {mission.distance}km</span>
                                <span>时限: {mission.timeLimit}分钟</span>
                              </div>
                              
                              {mission.challenges.length > 0 && (
                                <div className="mt-3">
                                  <div className="flex flex-wrap gap-1">
                                    {mission.challenges.map((challenge, index) => (
                                      <Badge key={index} className="bg-red-600/20 text-red-300 text-xs">{challenge.icon} {challenge.name}</Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              {!isCompleted && isAreaUnlocked(area) && (
                                <Button className="w-full mt-3 bg-cyan-600 hover:bg-cyan-700" onClick={() => console.log(`开始任务: ${mission.name}`)}>
                                  <Navigation className="w-4 h-4 mr-2" />
                                  开始任务
                                </Button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-cyan-400 mb-3">背景故事</h3>
                      <div className="bg-gray-800/30 rounded-lg p-4">
                        <p className="text-gray-300 mb-4">{area.lore.history}</p>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium text-purple-400 mb-2">关键人物</h4>
                            <ul className="space-y-1">
                              {area.lore.keyFigures.map((figure, index) => (
                                <li key={index} className="text-sm text-gray-400">• {figure}</li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-yellow-400 mb-2">隐藏秘密</h4>
                            <ul className="space-y-1">
                              {area.lore.secrets.map((secret, index) => (
                                <li key={index} className="text-sm text-gray-400">• {secret}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default WorldMapComplete;
