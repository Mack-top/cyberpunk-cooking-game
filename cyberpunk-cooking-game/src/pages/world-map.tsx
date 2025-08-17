import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Clock, 
  Star, 
  Zap, 
  Shield, 
  Target, 
  Trophy, 
  Users, 
  Cpu, 
  Database,
  Settings,
  ChevronRight,
  X,
  Play,
  Pause,
  RotateCcw,
  Info,
  Lock,
  Unlock,
  Flame,
  Snowflake,
  Bolt,
  Eye,
  Heart,
  Brain,
  Sword,
  Gamepad2,
  Minus,
  Plus
} from 'lucide-react';

// 接口定义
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

interface Mission {
  id: string;
  name: string;
  description: string;
  type: 'main' | 'side' | 'daily' | 'weekly';
  difficulty: number;
  rewards: {
    experience: number;
    credits: number;
    reputation?: number;
    items?: string[];
  };
  requirements?: string[];
  timeLimit?: number;
  isCompleted: boolean;
  isActive: boolean;
  progress: number;
  maxProgress: number;
}

interface MapArea {
  id: string;
  name: string;
  description: string;
  level: number;
  position: { x: number; y: number };
  isUnlocked: boolean;
  isCompleted: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master';
  environment: {
    temperature: number;
    humidity: number;
    radiation: number;
    atmosphere: string;
  };
  missions: Mission[];
  challenges: Challenge[];
  npcs: string[];
  resources: string[];
  threats: string[];
  lore: {
    history: string;
    culture: string;
    significance: string;
  };
  statistics: {
    completionRate: number;
    averageTime: number;
    playerCount: number;
    difficulty: number;
  };
}

// 游戏数据
const gameAreas: MapArea[] = [
  {
    id: 'newbie-zone',
    name: '新手训练区',
    description: '专为新手设计的安全训练环境，配备最先进的虚拟现实系统和AI导师。',
    level: 1,
    position: { x: 20, y: 30 },
    isUnlocked: true,
    isCompleted: false,
    difficulty: 'beginner',
    environment: {
      temperature: 22,
      humidity: 45,
      radiation: 0,
      atmosphere: '标准大气环境'
    },
    missions: [
      {
        id: 'tutorial-cooking',
        name: '基础烹饪教学',
        description: '学习基本的烹饪技巧和食材处理方法',
        type: 'main',
        difficulty: 1,
        rewards: {
          experience: 100,
          credits: 50,
          items: ['基础厨具套装']
        },
        isCompleted: false,
        isActive: true,
        progress: 3,
        maxProgress: 5
      },
      {
        id: 'ingredient-recognition',
        name: '食材识别训练',
        description: '识别各种常见食材的特性和用途',
        type: 'main',
        difficulty: 1,
        rewards: {
          experience: 80,
          credits: 30,
          reputation: 10
        },
        isCompleted: true,
        isActive: false,
        progress: 5,
        maxProgress: 5
      },
      {
        id: 'safety-protocols',
        name: '厨房安全协议',
        description: '学习厨房安全操作规范和应急处理',
        type: 'side',
        difficulty: 1,
        rewards: {
          experience: 60,
          credits: 25,
          items: ['安全防护装备']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 3
      }
    ],
    challenges: [
      {
        id: 'speed-cooking-1',
        name: '速度烹饪挑战 I',
        description: '在限定时间内完成简单料理',
        difficulty: 'easy',
        rewards: {
          experience: 150,
          credits: 100,
          items: ['速度徽章']
        },
        timeLimit: 300,
        isCompleted: false,
        isLocked: false
      },
      {
        id: 'perfect-technique',
        name: '完美技巧',
        description: '以完美的技巧完成料理制作',
        difficulty: 'medium',
        rewards: {
          experience: 200,
          credits: 150,
          items: ['技巧大师徽章']
        },
        requirements: ['完成基础烹饪教学'],
        isCompleted: false,
        isLocked: true
      }
    ],
    npcs: ['AI导师-ARIA', '训练助手-BOB', '设备管理员-CHARLIE'],
    resources: ['基础食材', '训练设备', '学习资料'],
    threats: [],
    lore: {
      history: '新手训练区建立于2087年，是赛博朋克烹饪学院的核心设施。',
      culture: '这里崇尚学习和进步，每个新手都能在这里找到自己的烹饪之路。',
      significance: '作为所有厨师的起点，这里见证了无数传奇的诞生。'
    },
    statistics: {
      completionRate: 85,
      averageTime: 120,
      playerCount: 1247,
      difficulty: 1.2
    }
  },
  {
    id: 'commercial-district',
    name: '商业区',
    description: '繁华的商业中心，汇聚了各种餐厅、市场和商业机会。',
    level: 5,
    position: { x: 60, y: 40 },
    isUnlocked: true,
    isCompleted: false,
    difficulty: 'intermediate',
    environment: {
      temperature: 25,
      humidity: 60,
      radiation: 5,
      atmosphere: '轻度污染环境'
    },
    missions: [
      {
        id: 'restaurant-management',
        name: '餐厅经营',
        description: '管理一家小型餐厅，学习商业运营',
        type: 'main',
        difficulty: 3,
        rewards: {
          experience: 300,
          credits: 200,
          reputation: 50,
          items: ['经营许可证']
        },
        requirements: ['完成新手训练'],
        isCompleted: false,
        isActive: true,
        progress: 2,
        maxProgress: 8
      },
      {
        id: 'supply-chain',
        name: '供应链管理',
        description: '建立稳定的食材供应链',
        type: 'side',
        difficulty: 4,
        rewards: {
          experience: 250,
          credits: 300,
          items: ['供应商联系人']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 6
      },
      {
        id: 'customer-service',
        name: '客户服务专精',
        description: '提升客户满意度和服务质量',
        type: 'daily',
        difficulty: 2,
        rewards: {
          experience: 100,
          credits: 80,
          reputation: 20
        },
        timeLimit: 86400,
        isCompleted: false,
        isActive: true,
        progress: 1,
        maxProgress: 10
      }
    ],
    challenges: [
      {
        id: 'rush-hour',
        name: '高峰时段挑战',
        description: '在繁忙时段保持高效服务',
        difficulty: 'hard',
        rewards: {
          experience: 400,
          credits: 350,
          items: ['效率大师徽章', '特殊调料包']
        },
        timeLimit: 1800,
        requirements: ['餐厅经营进度 > 50%'],
        isCompleted: false,
        isLocked: true
      },
      {
        id: 'profit-maximizer',
        name: '利润最大化',
        description: '在一天内达到最高利润目标',
        difficulty: 'medium',
        rewards: {
          experience: 300,
          credits: 500,
          items: ['商业天才徽章']
        },
        isCompleted: false,
        isLocked: false
      }
    ],
    npcs: ['商会会长-DIANA', '供应商-ERIK', '顾客代表-FIONA', '竞争对手-GORDON'],
    resources: ['高级食材', '商业设备', '市场信息', '投资机会'],
    threats: ['商业竞争', '市场波动', '供应短缺'],
    lore: {
      history: '商业区在2085年的经济改革后迅速发展，成为城市的经济心脏。',
      culture: '这里信奉"顾客至上"和"利润为王"的商业文化。',
      significance: '商业区的成功往往决定了一个厨师能否在这个世界立足。'
    },
    statistics: {
      completionRate: 62,
      averageTime: 480,
      playerCount: 892,
      difficulty: 3.1
    }
  },
  {
    id: 'industrial-zone',
    name: '工业区',
    description: '重工业和食品加工的核心区域，充满了机械和科技的力量。',
    level: 10,
    position: { x: 80, y: 70 },
    isUnlocked: false,
    isCompleted: false,
    difficulty: 'advanced',
    environment: {
      temperature: 35,
      humidity: 30,
      radiation: 15,
      atmosphere: '重度工业污染'
    },
    missions: [
      {
        id: 'factory-automation',
        name: '工厂自动化',
        description: '设计和优化食品生产自动化系统',
        type: 'main',
        difficulty: 6,
        rewards: {
          experience: 600,
          credits: 500,
          reputation: 100,
          items: ['自动化系统蓝图', '工程师证书']
        },
        requirements: ['商业区完成度 > 70%'],
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 12
      },
      {
        id: 'quality-control',
        name: '质量控制系统',
        description: '建立严格的食品质量监控体系',
        type: 'main',
        difficulty: 5,
        rewards: {
          experience: 450,
          credits: 400,
          items: ['质检设备', '认证证书']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 8
      },
      {
        id: 'waste-management',
        name: '废料处理优化',
        description: '开发环保的废料处理解决方案',
        type: 'side',
        difficulty: 4,
        rewards: {
          experience: 300,
          credits: 250,
          reputation: 75,
          items: ['环保认证']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 6
      }
    ],
    challenges: [
      {
        id: 'production-efficiency',
        name: '生产效率极限',
        description: '在保证质量的前提下最大化生产效率',
        difficulty: 'extreme',
        rewards: {
          experience: 800,
          credits: 1000,
          items: ['效率之神徽章', '传说级设备升级包']
        },
        requirements: ['工厂自动化完成', '质量控制系统完成'],
        timeLimit: 3600,
        isCompleted: false,
        isLocked: true
      },
      {
        id: 'crisis-management',
        name: '危机管理',
        description: '处理突发的生产危机和设备故障',
        difficulty: 'hard',
        rewards: {
          experience: 500,
          credits: 600,
          items: ['危机处理专家徽章']
        },
        isCompleted: false,
        isLocked: true
      }
    ],
    npcs: ['工厂主管-HENRY', '技术专家-IVY', '工人代表-JACK', '安全督察-KAREN'],
    resources: ['工业设备', '原材料', '技术文档', '生产线'],
    threats: ['设备故障', '工业事故', '环境污染', '工人抗议'],
    lore: {
      history: '工业区建于2082年，是城市现代化进程的重要标志。',
      culture: '效率、精确和创新是这里的核心价值观。',
      significance: '掌握工业区的技术，就掌握了大规模生产的秘密。'
    },
    statistics: {
      completionRate: 23,
      averageTime: 720,
      playerCount: 156,
      difficulty: 4.8
    }
  },
  {
    id: 'underground-market',
    name: '地下黑市',
    description: '隐藏在城市深处的秘密交易场所，这里有最稀有的食材和禁忌的烹饪技术。',
    level: 15,
    position: { x: 30, y: 80 },
    isUnlocked: false,
    isCompleted: false,
    difficulty: 'expert',
    environment: {
      temperature: 18,
      humidity: 85,
      radiation: 25,
      atmosphere: '有毒气体环境'
    },
    missions: [
      {
        id: 'black-market-contacts',
        name: '建立黑市联系',
        description: '与地下黑市的关键人物建立联系，获取稀有食材渠道',
        type: 'main',
        difficulty: 7,
        rewards: {
          experience: 800,
          credits: 600,
          reputation: 150,
          items: ['黑市通行证', '稀有食材样本']
        },
        requirements: ['工业区完成度 > 50%'],
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 10
      },
      {
        id: 'forbidden-recipes',
        name: '禁忌食谱收集',
        description: '收集传说中的禁忌烹饪食谱',
        type: 'main',
        difficulty: 8,
        rewards: {
          experience: 1000,
          credits: 800,
          items: ['禁忌食谱集', '神秘调料']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 15
      },
      {
        id: 'smuggling-operation',
        name: '走私行动',
        description: '参与食材走私行动，获取珍贵资源',
        type: 'side',
        difficulty: 6,
        rewards: {
          experience: 500,
          credits: 1000,
          reputation: 100,
          items: ['走私者徽章']
        },
        timeLimit: 172800,
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 8
      }
    ],
    challenges: [
      {
        id: 'shadow-cooking',
        name: '暗影烹饪大师',
        description: '在完全黑暗的环境中完成复杂料理',
        difficulty: 'extreme',
        rewards: {
          experience: 1200,
          credits: 1500,
          items: ['暗影大师称号', '夜视护目镜', '传说级暗黑调料']
        },
        requirements: ['禁忌食谱收集完成'],
        timeLimit: 2400,
        isCompleted: false,
        isLocked: true
      },
      {
        id: 'poison-resistance',
        name: '毒素抗性测试',
        description: '制作并品尝有毒食材料理，测试抗毒能力',
        difficulty: 'extreme',
        rewards: {
          experience: 1000,
          credits: 1200,
          items: ['毒抗体血清', '毒师徽章']
        },
        isCompleted: false,
        isLocked: true
      }
    ],
    npcs: ['黑市老板-VIPER', '走私头目-SHADOW', '毒师-TOXIN', '情报贩子-WHISPER'],
    resources: ['禁忌食材', '黑市装备', '秘密情报', '走私路线'],
    threats: ['毒气泄漏', '黑帮火拼', '执法突袭', '背叛陷阱'],
    lore: {
      history: '地下黑市形成于2083年的大封锁期间，成为反抗者和边缘人的聚集地。',
      culture: '这里遵循"强者为王"的丛林法则，信任是最珍贵的货币。',
      significance: '掌握黑市的秘密，就掌握了这个世界最危险也最有价值的资源。'
    },
    statistics: {
      completionRate: 8,
      averageTime: 960,
      playerCount: 23,
      difficulty: 4.9
    }
  },
  {
    id: 'sky-gardens',
    name: '天空花园',
    description: '悬浮在云端的生态农场，这里培育着最纯净的有机食材和未来科技作物。',
    level: 20,
    position: { x: 70, y: 15 },
    isUnlocked: false,
    isCompleted: false,
    difficulty: 'master',
    environment: {
      temperature: 20,
      humidity: 70,
      radiation: 0,
      atmosphere: '纯净空气环境'
    },
    missions: [
      {
        id: 'aerial-farming',
        name: '空中农业技术',
        description: '学习先进的空中农业和生态循环技术',
        type: 'main',
        difficulty: 9,
        rewards: {
          experience: 1200,
          credits: 800,
          reputation: 200,
          items: ['生态农业证书', '悬浮种植器']
        },
        requirements: ['商业区完成', '工业区完成度 > 80%'],
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 20
      },
      {
        id: 'genetic-modification',
        name: '基因改良项目',
        description: '参与食材基因改良研究，创造全新品种',
        type: 'main',
        difficulty: 10,
        rewards: {
          experience: 1500,
          credits: 1000,
          items: ['基因编辑器', '改良种子库']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 25
      },
      {
        id: 'weather-control',
        name: '气候控制系统',
        description: '操作天空花园的气候控制系统',
        type: 'side',
        difficulty: 8,
        rewards: {
          experience: 800,
          credits: 600,
          items: ['气象控制器']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 12
      }
    ],
    challenges: [
      {
        id: 'perfect-ecosystem',
        name: '完美生态系统',
        description: '创建一个完全自给自足的微型生态系统',
        difficulty: 'extreme',
        rewards: {
          experience: 2000,
          credits: 2500,
          items: ['生态大师称号', '完美生态球', '神级种子']
        },
        requirements: ['基因改良项目完成', '气候控制系统完成'],
        timeLimit: 7200,
        isCompleted: false,
        isLocked: true
      },
      {
        id: 'zero-waste-cooking',
        name: '零废料烹饪',
        description: '实现完全无废料的可持续烹饪',
        difficulty: 'hard',
        rewards: {
          experience: 1200,
          credits: 1000,
          items: ['环保先锋徽章', '循环利用装置']
        },
        isCompleted: false,
        isLocked: false
      }
    ],
    npcs: ['首席生物学家-FLORA', '气象工程师-STORM', '基因专家-HELIX', '生态管理员-GAIA'],
    resources: ['有机食材', '基因种子', '生态设备', '纯净水源'],
    threats: ['气候失控', '生态崩溃', '基因污染', '重力故障'],
    lore: {
      history: '天空花园建于2089年，是人类对抗环境污染的最后希望。',
      culture: '这里崇尚自然和谐，追求人与环境的完美平衡。',
      significance: '天空花园代表着人类烹饪艺术的最高境界和未来希望。'
    },
    statistics: {
      completionRate: 2,
      averageTime: 1440,
      playerCount: 5,
      difficulty: 5.0
    }
  },
  {
    id: 'quantum-kitchen',
    name: '量子厨房',
    description: '利用量子技术的超现代烹饪实验室，可以操控时间和空间进行烹饪。',
    level: 25,
    position: { x: 50, y: 50 },
    isUnlocked: false,
    isCompleted: false,
    difficulty: 'master',
    environment: {
      temperature: 0,
      humidity: 0,
      radiation: 50,
      atmosphere: '量子真空环境'
    },
    missions: [
      {
        id: 'quantum-mechanics',
        name: '量子烹饪原理',
        description: '掌握量子力学在烹饪中的应用',
        type: 'main',
        difficulty: 10,
        rewards: {
          experience: 2000,
          credits: 1500,
          reputation: 300,
          items: ['量子操控器', '时空调料盒']
        },
        requirements: ['天空花园完成度 > 70%'],
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 30
      },
      {
        id: 'time-manipulation',
        name: '时间操控烹饪',
        description: '学习操控时间流速来完成烹饪',
        type: 'main',
        difficulty: 10,
        rewards: {
          experience: 2500,
          credits: 2000,
          items: ['时间控制器', '永恒食材']
        },
        isCompleted: false,
        isActive: false,
        progress: 0,
        maxProgress: 35
      }
    ],
    challenges: [
      {
        id: 'dimensional-cooking',
        name: '多维度烹饪大师',
        description: '同时在多个维度进行烹饪创作',
        difficulty: 'extreme',
        rewards: {
          experience: 5000,
          credits: 5000,
          items: ['维度大师称号', '无限可能性', '宇宙级厨具']
        },
        requirements: ['时间操控烹饪完成'],
        timeLimit: 10800,
        isCompleted: false,
        isLocked: true
      }
    ],
    npcs: ['量子物理学家-QUBIT', '时间守护者-CHRONOS', 'AI助手-NEXUS'],
    resources: ['量子食材', '时空设备', '维度工具', '无限能源'],
    threats: ['时空撕裂', '量子坍缩', '维度风暴', '现实扭曲'],
    lore: {
      history: '量子厨房是2090年的终极科技成果，代表着烹饪艺术的巅峰。',
      culture: '这里超越了传统的物理法则，追求无限的可能性。',
      significance: '量子厨房是所有厨师的终极目标，掌握它就掌握了宇宙的秘密。'
    },
    statistics: {
      completionRate: 0,
      averageTime: 2880,
      playerCount: 1,
      difficulty: 5.0
    }
  }
];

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
    
    return `${year}.${month}.${day} ${hours}:${minutes}:${seconds}`;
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

// 主世界地图组件
const WorldMap: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<MapArea | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [playerLevel, setPlayerLevel] = useState(8);
  const [playerStats, setPlayerStats] = useState({
    experience: 2450,
    credits: 1200,
    reputation: 350
  });

  const handleAreaClick = (area: MapArea) => {
    if (area.isUnlocked) {
      setSelectedArea(area);
      setIsModalOpen(true);
    }
  };

  const handleStartMission = (missionId: string) => {
    console.log('开始任务:', missionId);
    // 这里可以添加任务开始逻辑
  };

  const handleStartChallenge = (challengeId: string) => {
    console.log('开始挑战:', challengeId);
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
              赛博朋克烹饪世界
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
              <span className="text-white font-medium">{playerStats.credits} 信用点</span>
            </div>
            <div className="flex items-center space-x-2 bg-purple-900/30 px-3 py-1 rounded-lg border border-purple-500/30">
              <Users className="w-4 h-4 text-purple-400" />
              <span className="text-white font-medium">{playerStats.reputation} 声望</span>
            </div>
          </div>
        </div>
      </div>

      {/* 主地图区域 */}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-cyan-300 mb-2">探索世界地图</h2>
            <p className="text-gray-400">选择一个区域开始你的烹饪冒险之旅</p>
          </div>

          {/* 地图控制面板 */}
          <div className="mb-4 flex items-center justify-between bg-gray-900/30 p-4 rounded-lg border border-cyan-500/20">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="text-cyan-400 border-cyan-500/50 hover:bg-cyan-500/20"
              >
                <Eye className="w-4 h-4 mr-2" />
                全览模式
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-green-400 border-green-500/50 hover:bg-green-500/20"
              >
                <Target className="w-4 h-4 mr-2" />
                任务追踪
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-purple-400 border-purple-500/50 hover:bg-purple-500/20"
              >
                <Settings className="w-4 h-4 mr-2" />
                地图设置
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">缩放:</span>
              <Button variant="ghost" size="sm" className="text-gray-400">
                <span className="text-lg">-</span>
              </Button>
              <span className="text-sm text-white px-2">100%</span>
              <Button variant="ghost" size="sm" className="text-gray-400">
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
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="cyan" strokeWidth="1"/>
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
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(6, 182, 212, 0)" />
                  <stop offset="50%" stopColor="rgba(6, 182, 212, 0.6)" />
                  <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
                </linearGradient>
              </defs>
              
              {/* 新手区到商业区的路径 */}
              <path
                d="M 20% 30% Q 40% 25% 60% 40%"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                fill="none"
                className="animate-pulse"
              />
              
              {/* 商业区到工业区的路径 */}
              <path
                d="M 60% 40% Q 70% 55% 80% 70%"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '1s' }}
              />
              
              {/* 工业区到地下黑市的路径 */}
              <path
                d="M 80% 70% Q 55% 75% 30% 80%"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '2s' }}
              />
              
              {/* 商业区到天空花园的路径 */}
              <path
                d="M 60% 40% Q 65% 27% 70% 15%"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                fill="none"
                className="animate-pulse"
                style={{ animationDelay: '3s' }}
              />
              
              {/* 天空花园到量子厨房的路径 */}
              <path
                d="M 70% 15% Q 60% 32% 50% 50%"
                stroke="url(#pathGradient)"
                strokeWidth="2"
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
                    left: `${area.position.x}%`,
                    top: `${area.position.y}%`
                  }}
                  onClick={() => handleAreaClick(area)}
                >
                  {/* 区域节点 */}
                  <div className={`
                    w-16 h-16 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300 group-hover:scale-110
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

                  {/* 连接线 */}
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
                            <span className="text-gray-500">完成率: {area.statistics.completionRate}%</span>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {area.missions.length} 任务
                            </Badge>
                            <Badge variant="outline" className="text-xs">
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
                  <span className="text-gray-400">已完成</span>
                </div>
              </div>
            </div>
          </div>

          {/* 快速统计 */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gray-900/50 border-cyan-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-cyan-300">{gameAreas.filter(a => a.isUnlocked).length}</div>
                <div className="text-sm text-gray-400">已解锁区域</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-green-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-300">
                  {gameAreas.reduce((sum, area) => sum + area.missions.filter(m => m.isCompleted).length, 0)}
                </div>
                <div className="text-sm text-gray-400">已完成任务</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-yellow-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {gameAreas.reduce((sum, area) => sum + area.challenges.filter(c => c.isCompleted).length, 0)}
                </div>
                <div className="text-sm text-gray-400">已完成挑战</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-purple-500/30">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-300">
                  {Math.round(gameAreas.reduce((sum, area) => sum + area.statistics.completionRate, 0) / gameAreas.length)}%
                </div>
                <div className="text-sm text-gray-400">总体完成率</div>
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

// CSS 动画样式（通过内联样式注入）
const injectStyles = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    @keyframes scan {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(600px); }
    }
    
    @keyframes scan-vertical {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(800px); }
    }
    
    @keyframes pulse-glow {
      0%, 100% { 
        box-shadow: 0 0 5px rgba(6, 182, 212, 0.5);
        transform: scale(1);
      }
      50% { 
        box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
        transform: scale(1.05);
      }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    
    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @keyframes matrix-rain {
      0% { transform: translateY(-100vh); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(100vh); opacity: 0; }
    }
    
    @keyframes neon-flicker {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.8; }
      75% { opacity: 0.9; }
    }
    
    @keyframes data-stream {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100vw); }
    }
    
    @keyframes hologram-glitch {
      0%, 100% { 
        transform: translateX(0);
        filter: hue-rotate(0deg);
      }
      20% { 
        transform: translateX(-2px);
        filter: hue-rotate(90deg);
      }
      40% { 
        transform: translateX(2px);
        filter: hue-rotate(180deg);
      }
      60% { 
        transform: translateX(-1px);
        filter: hue-rotate(270deg);
      }
      80% { 
        transform: translateX(1px);
        filter: hue-rotate(360deg);
      }
    }
    
    .area-node {
      animation: float 3s ease-in-out infinite;
    }
    
    .area-node:nth-child(2) {
      animation-delay: -1s;
    }
    
    .area-node:nth-child(3) {
      animation-delay: -2s;
    }
    
    .area-node:hover {
      animation: pulse-glow 1s ease-in-out infinite;
    }
    
    .quantum-effect {
      animation: hologram-glitch 4s linear infinite;
    }
    
    .matrix-code {
      animation: matrix-rain 8s linear infinite;
    }
    
    .neon-text {
      animation: neon-flicker 2s ease-in-out infinite;
    }
    
    .data-flow {
      animation: data-stream 6s linear infinite;
    }
    
    .rotating-icon {
      animation: rotate 10s linear infinite;
    }
    
    /* 自定义滚动条样式 */
    .custom-scrollbar::-webkit-scrollbar {
      width: 8px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(17, 24, 39, 0.5);
      border-radius: 4px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(6, 182, 212, 0.5);
      border-radius: 4px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(6, 182, 212, 0.8);
    }
    
    /* 赛博朋克风格边框效果 */
    .cyber-border {
      position: relative;
      border: 2px solid transparent;
      background: linear-gradient(45deg, rgba(6, 182, 212, 0.1), rgba(168, 85, 247, 0.1)) padding-box,
                  linear-gradient(45deg, #06b6d4, #a855f7) border-box;
    }
    
    .cyber-border::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      background: linear-gradient(45deg, #06b6d4, #a855f7);
      border-radius: inherit;
      z-index: -1;
      opacity: 0.3;
      filter: blur(4px);
    }
    
    /* 全息投影效果 */
    .hologram {
      background: linear-gradient(
        45deg,
        rgba(6, 182, 212, 0.1) 0%,
        rgba(168, 85, 247, 0.1) 25%,
        rgba(6, 182, 212, 0.1) 50%,
        rgba(168, 85, 247, 0.1) 75%,
        rgba(6, 182, 212, 0.1) 100%
      );
      background-size: 200% 200%;
      animation: hologram-shift 3s ease-in-out infinite;
    }
    
    @keyframes hologram-shift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    
    /* 能量脉冲效果 */
    .energy-pulse {
      position: relative;
      overflow: hidden;
    }
    
    .energy-pulse::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(6, 182, 212, 0.4),
        transparent
      );
      animation: energy-sweep 2s ease-in-out infinite;
    }
    
    @keyframes energy-sweep {
      0% { left: -100%; }
      100% { left: 100%; }
    }
    
    /* 数据流效果 */
    .data-stream-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: 
        linear-gradient(90deg, transparent 0%, rgba(6, 182, 212, 0.1) 50%, transparent 100%),
        linear-gradient(0deg, transparent 0%, rgba(168, 85, 247, 0.1) 50%, transparent 100%);
      background-size: 50px 50px, 30px 30px;
      animation: data-flow-bg 10s linear infinite;
      opacity: 0.3;
    }
    
    @keyframes data-flow-bg {
      0% { transform: translate(0, 0); }
      100% { transform: translate(50px, 30px); }
    }
    
    /* 量子粒子效果 */
    .quantum-particles {
      position: absolute;
      width: 2px;
      height: 2px;
      background: #06b6d4;
      border-radius: 50%;
      animation: quantum-float 8s ease-in-out infinite;
    }
    
    @keyframes quantum-float {
      0%, 100% { 
        transform: translate(0, 0) scale(1);
        opacity: 0;
      }
      10%, 90% {
        opacity: 1;
      }
      50% { 
        transform: translate(100px, -50px) scale(1.5);
        opacity: 0.8;
      }
    }
    
    /* 神经网络连接线效果 */
    .neural-connection {
      stroke-dasharray: 5, 5;
      animation: neural-pulse 3s ease-in-out infinite;
    }
    
    @keyframes neural-pulse {
      0%, 100% { 
        stroke-dashoffset: 0;
        opacity: 0.3;
      }
      50% { 
        stroke-dashoffset: 10;
        opacity: 1;
      }
    }
    
    /* 终端文字效果 */
    .terminal-text {
      font-family: 'Courier New', monospace;
      color: #00ff00;
      text-shadow: 0 0 10px #00ff00;
      animation: terminal-blink 1s step-end infinite;
    }
    
    @keyframes terminal-blink {
      0%, 50% { opacity: 1; }
      51%, 100% { opacity: 0.7; }
    }
    
    /* 电路板纹理效果 */
    .circuit-pattern {
      background-image: 
        radial-gradient(circle at 25% 25%, rgba(6, 182, 212, 0.1) 2px, transparent 2px),
        radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.1) 2px, transparent 2px),
        linear-gradient(45deg, transparent 40%, rgba(6, 182, 212, 0.05) 40%, rgba(6, 182, 212, 0.05) 60%, transparent 60%);
      background-size: 20px 20px, 20px 20px, 40px 40px;
      background-position: 0 0, 10px 10px, 0 0;
    }
    
    /* 全息扫描线 */
    .scan-line {
      position: absolute;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #06b6d4, transparent);
      animation: scan-horizontal 4s linear infinite;
    }
    
    @keyframes scan-horizontal {
      0% { top: 0%; opacity: 0; }
      10%, 90% { opacity: 1; }
      100% { top: 100%; opacity: 0; }
    }
    
    /* 能量护盾效果 */
    .energy-shield {
      position: relative;
      border: 1px solid rgba(6, 182, 212, 0.5);
      box-shadow: 
        inset 0 0 20px rgba(6, 182, 212, 0.1),
        0 0 20px rgba(6, 182, 212, 0.2);
      animation: shield-pulse 2s ease-in-out infinite;
    }
    
    @keyframes shield-pulse {
      0%, 100% { 
        box-shadow: 
          inset 0 0 20px rgba(6, 182, 212, 0.1),
          0 0 20px rgba(6, 182, 212, 0.2);
      }
      50% { 
        box-shadow: 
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
                        <Badge variant="outline" className={`${getDifficultyColor(area.difficulty)} border-current`}>
                          {area.difficulty}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">完成率:</span>
                        <span className="text-white">{area.statistics.completionRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">平均用时:</span>
                        <span className="text-white">{Math.floor(area.statistics.averageTime / 60)}分钟</span>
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
                        {area.npcs.map((npc, index) => (
                          <div key={index} className="text-sm text-gray-400 bg-gray-800/50 px-2 py-1 rounded">
                            {npc}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">可用资源</h4>
                      <div className="space-y-1">
                        {area.resources.map((resource, index) => (
                          <div key={index} className="text-sm text-green-400 bg-gray-800/50 px-2 py-1 rounded">
                            {resource}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-2">潜在威胁</h4>
                      <div className="space-y-1">
                        {area.threats.length > 0 ? area.threats.map((threat, index) => (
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
                  {area.missions.map((mission) => (
                    <Card key={mission.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-white">{mission.name}</h4>
                              <Badge className={`${getMissionTypeColor(mission.type)} text-white text-xs`}>
                                {mission.type}
                              </Badge>
                              {mission.isCompleted && (
                                <Badge variant="outline" className="text-green-400 border-green-400">
                                  已完成
                                </Badge>
                              )}
                              {mission.isActive && (
                                <Badge variant="outline" className="text-blue-400 border-blue-400">
                                  进行中
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-400 mb-2">{mission.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>难度: {mission.difficulty}/10</span>
                              <span>经验: +{mission.rewards.experience}</span>
                              <span>信用点: +{mission.rewards.credits}</span>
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
                              {mission.isCompleted ? '已完成' : mission.isActive ? '继续' : '开始'}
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
                              {mission.requirements.map((req, index) => (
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
                              <Badge variant="outline" className={`${getDifficultyColor(challenge.difficulty)} border-current`}>
                                {challenge.difficulty}
                              </Badge>
                              {challenge.isCompleted && (
                                <Badge variant="outline" className="text-green-400 border-green-400">
                                  已完成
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
                              <span>信用点: +{challenge.rewards.credits}</span>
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
                              {challenge.isCompleted ? '已完成' : challenge.isLocked ? '锁定' : '挑战'}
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
                    <p className="text-gray-300 leading-relaxed">{area.lore.history}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Users className="w-5 h-5" />
                      文化特色
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{area.lore.culture}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Star className="w-5 h-5" />
                      重要意义
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{area.lore.significance}</p>
                  </div>

                  <div className="bg-gray-800/30 p-4 rounded-lg border border-cyan-500/20">
                    <h3 className="text-lg font-semibold text-cyan-300 flex items-center gap-2 mb-3">
                      <Database className="w-5 h-5" />
                      统计数据
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">完成率:</span>
                        <span className="text-white">{area.statistics.completionRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">平均用时:</span>
                        <span className="text-white">{Math.floor(area.statistics.averageTime / 60)}分钟</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">玩家数量:</span>
                        <span className="text-white">{area.statistics.playerCount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">难度评分:</span>
                        <span className="text-white">{area.statistics.difficulty}/5.0</span>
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
