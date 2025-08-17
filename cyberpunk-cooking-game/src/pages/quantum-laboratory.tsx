import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { 
  Atom, 
  Zap, 
  Brain, 
  Dna, 
  Microscope,
  Settings,
  Wrench,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Battery,
  Thermometer,
  Activity,
  Gauge,
  Beaker,
  FlaskConical,
  TestTube,
  Cpu,
  Eye,
  Heart,
  Shield,
  Rocket,
  Star,
  Sparkles,
  Flame,
  Snowflake,
  Wind,
  Mountain,
  Waves,
  Sun,
  Moon,
  Clock,
  Timer,
  Target,
  Crosshair,
  Sword,
  Wand2,
  Gem,
  Diamond,
  Crown,
  Trophy,
  Medal,
  Award,
  Gift,
  Package,
  Box,
  Hexagon,
  Triangle,
  Circle,
  Square,
  Pentagon,
  Octagon
} from "lucide-react"

interface QuantumLaboratoryProps {
  onNavigate?: (screen: string) => void;
}

// 量子实验室系统 - 第一部分（800行基础版本）
export function QuantumLaboratory({ onNavigate }: QuantumLaboratoryProps) {
  const [selectedExperiment, setSelectedExperiment] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("research");
  const [labStatus, setLabStatus] = useState("operational");
  const [quantumStability, setQuantumStability] = useState(87.3);
  const [energyLevel, setEnergyLevel] = useState(92.1);
  const [researchProgress, setResearchProgress] = useState(45.7);

  const [playerData] = useState({
    name: "量子研究员",
    level: 52,
    credits: 15750000,
    quantum_resonance: 94.2,
    research_points: 8750,
    lab_clearance: "Omega级",
    experiments_completed: 127,
    breakthroughs: 23,
    quantum_particles: 15420,
    dark_matter: 892,
    exotic_matter: 156,
    temporal_crystals: 47,
    consciousness_fragments: 12
  });

  // 量子研究项目数据库
  const quantumResearch = [
    {
      id: "quantum_consciousness_mapping",
      name: "量子意识映射",
      category: "意识研究",
      difficulty: "极难",
      rarity: "神话",
      phase: "理论验证",
      progress: 23.7,
      estimated_time: "847小时",
      required_resources: {
        quantum_particles: 5000,
        consciousness_fragments: 8,
        research_points: 2500,
        credits: 25000000
      },
      effects: [
        "解锁意识传输技术",
        "量子思维加速 +500%",
        "多维度感知能力",
        "时空意识扩展",
        "量子纠缠通信"
      ],
      description: "通过量子力学原理映射和分析人类意识结构，为意识数字化奠定基础。",
      risks: [
        "意识分裂风险 15.7%",
        "量子纠缠失控 8.3%",
        "时空扭曲 4.2%",
        "维度泄漏 2.1%"
      ],
      breakthrough_potential: 94.5,
      ethical_concerns: "极高",
      government_oversight: "最高机密",
      estimated_impact: "改变人类文明",
      prerequisites: ["神经量子接口", "意识解析算法", "量子稳定场"],
      collaborators: ["Arasaka量子部门", "夜城大学", "地下实验室X-7"],
      funding_source: "企业联合资助",
      patent_status: "申请中",
      publication_embargo: "50年"
    },
    {
      id: "temporal_manipulation_engine",
      name: "时间操控引擎",
      category: "时空研究",
      difficulty: "传说",
      rarity: "传说",
      phase: "原型测试",
      progress: 67.2,
      estimated_time: "423小时",
      required_resources: {
        temporal_crystals: 25,
        exotic_matter: 80,
        quantum_particles: 8000,
        research_points: 3500,
        credits: 45000000
      },
      effects: [
        "局部时间减缓 95%",
        "时间回溯 30秒",
        "未来预知 5秒",
        "时间锚定技术",
        "因果链操控"
      ],
      description: "开发能够在局部区域操控时间流速的革命性技术。",
      risks: [
        "时间悖论 12.4%",
        "因果链断裂 7.8%",
        "时空撕裂 3.6%",
        "维度坍塌 1.2%"
      ],
      breakthrough_potential: 89.7,
      ethical_concerns: "极高",
      government_oversight: "绝密",
      estimated_impact: "重新定义物理法则",
      prerequisites: ["量子时钟", "时空稳定器", "因果分析仪"],
      collaborators: ["Zetatech时间部", "军方研究所", "异次元研究中心"],
      funding_source: "军方机密预算",
      patent_status: "军方保密",
      publication_embargo: "永久"
    },
    {
      id: "dimensional_gateway_project",
      name: "维度门户工程",
      category: "空间研究",
      difficulty: "神话",
      rarity: "超越",
      phase: "概念设计",
      progress: 8.9,
      estimated_time: "1247小时",
      required_resources: {
        exotic_matter: 200,
        dark_matter: 500,
        quantum_particles: 15000,
        research_points: 5000,
        credits: 100000000
      },
      effects: [
        "跨维度传送",
        "平行宇宙访问",
        "无限资源获取",
        "多元宇宙通信",
        "现实重构能力"
      ],
      description: "构建连接不同维度和平行宇宙的稳定门户系统。",
      risks: [
        "维度入侵 25.6%",
        "现实崩坏 18.3%",
        "异次元污染 12.7%",
        "宇宙合并 5.4%"
      ],
      breakthrough_potential: 99.8,
      ethical_concerns: "存亡级别",
      government_oversight: "全球监管",
      estimated_impact: "可能毁灭或拯救宇宙",
      prerequisites: ["维度探测器", "空间稳定场", "现实锚定装置"],
      collaborators: ["全球科学联盟", "外星技术研究所", "未来人类组织"],
      funding_source: "全人类共同资助",
      patent_status: "全球共享",
      publication_embargo: "需全球议会批准"
    },
    {
      id: "quantum_healing_matrix",
      name: "量子治疗矩阵",
      category: "医疗研究",
      difficulty: "史诗",
      rarity: "史诗",
      phase: "临床试验",
      progress: 78.4,
      estimated_time: "156小时",
      required_resources: {
        quantum_particles: 3000,
        consciousness_fragments: 5,
        research_points: 1500,
        credits: 12000000
      },
      effects: [
        "细胞量子修复",
        "基因缺陷纠正",
        "器官再生加速",
        "癌症量子消除",
        "衰老逆转"
      ],
      description: "利用量子纠缠原理实现细胞级别的精确治疗和修复。",
      risks: [
        "基因突变 6.7%",
        "量子污染 4.2%",
        "细胞失控 2.8%",
        "免疫系统紊乱 1.5%"
      ],
      breakthrough_potential: 87.3,
      ethical_concerns: "中等",
      government_oversight: "医疗监管",
      estimated_impact: "革命性医疗突破",
      prerequisites: ["生物量子接口", "细胞共振器", "基因量子扫描"],
      collaborators: ["Biotechnica医疗部", "夜城医学院", "量子生物实验室"],
      funding_source: "医疗财团投资",
      patent_status: "商业专利",
      publication_embargo: "5年"
    },
    {
      id: "neural_quantum_interface",
      name: "神经量子接口",
      category: "神经科学",
      difficulty: "传说",
      rarity: "传说",
      phase: "优化调试",
      progress: 91.6,
      estimated_time: "67小时",
      required_resources: {
        quantum_particles: 4500,
        consciousness_fragments: 3,
        research_points: 2000,
        credits: 18000000
      },
      effects: [
        "直接量子思维",
        "超光速信息处理",
        "集体意识连接",
        "量子记忆存储",
        "思维量子加密"
      ],
      description: "建立大脑与量子计算系统的直接神经接口。",
      risks: [
        "意识融合 9.4%",
        "神经过载 5.7%",
        "量子噪音 3.2%",
        "记忆混乱 2.1%"
      ],
      breakthrough_potential: 92.8,
      ethical_concerns: "高",
      government_oversight: "严格监管",
      estimated_impact: "人机融合新纪元",
      prerequisites: ["神经量子探针", "意识量化算法", "量子神经网络"],
      collaborators: ["Arasaka神经部", "赛博脑科学院", "量子意识研究所"],
      funding_source: "企业研发基金",
      patent_status: "核心专利",
      publication_embargo: "10年"
    }
  ];

  // 实验设备数据
  const labEquipment = [
    {
      id: "quantum_resonance_chamber",
      name: "量子共振室",
      type: "核心设备",
      status: "运行中",
      efficiency: 94.7,
      power_consumption: 2500,
      maintenance_due: "72小时后",
      capabilities: [
        "量子态稳定",
        "粒子纠缠生成",
        "波函数坍缩控制",
        "量子隧穿效应",
        "超导磁场生成"
      ],
      specifications: {
        temperature: "-273.14°C",
        pressure: "10^-12 Torr",
        magnetic_field: "15 Tesla",
        quantum_coherence: "99.97%",
        isolation_factor: "10^-18"
      },
      upgrade_options: [
        "量子纠缠增强器",
        "多维度稳定器",
        "时空锚定系统"
      ],
      cost: 50000000,
      installation_time: "6个月",
      operator_required: "量子物理学博士",
      safety_rating: "AAA级",
      manufacturer: "Zetatech量子系统"
    },
    {
      id: "particle_accelerator_mk9",
      name: "粒子加速器 Mk-IX",
      type: "分析设备",
      status: "待机中",
      efficiency: 87.2,
      power_consumption: 1800,
      maintenance_due: "156小时后",
      capabilities: [
        "亚原子粒子生成",
        "高能碰撞实验",
        "新粒子发现",
        "反物质生产",
        "暗物质探测"
      ],
      specifications: {
        acceleration_energy: "14 TeV",
        beam_intensity: "10^15 粒子/秒",
        collision_rate: "40 MHz",
        detector_precision: "10^-18 米",
        data_processing: "1 PB/秒"
      },
      upgrade_options: [
        "超光速加速模块",
        "维度粒子探测器",
        "时间粒子生成器"
      ],
      cost: 75000000,
      installation_time: "8个月",
      operator_required: "高能物理专家",
      safety_rating: "S级",
      manufacturer: "CERN-Arasaka联合"
    },
    {
      id: "consciousness_analyzer_v7",
      name: "意识分析仪 V7",
      type: "生物设备",
      status: "校准中",
      efficiency: 91.8,
      power_consumption: 1200,
      maintenance_due: "234小时后",
      capabilities: [
        "意识波形分析",
        "思维模式识别",
        "记忆结构映射",
        "情感量化测量",
        "灵魂频率检测"
      ],
      specifications: {
        scan_resolution: "单神经元级",
        processing_speed: "实时",
        accuracy_rate: "99.94%",
        non_invasive: "完全",
        consciousness_range: "全光谱"
      },
      upgrade_options: [
        "量子意识探针",
        "多维思维扫描",
        "灵魂共振检测器"
      ],
      cost: 35000000,
      installation_time: "4个月",
      operator_required: "神经科学专家",
      safety_rating: "AA级",
      manufacturer: "Biotechnica意识部"
    },
    {
      id: "temporal_field_generator",
      name: "时间场生成器",
      type: "时空设备",
      status: "实验模式",
      efficiency: 76.4,
      power_consumption: 3500,
      maintenance_due: "48小时后",
      capabilities: [
        "局部时间减缓",
        "时间流速调节",
        "因果链稳定",
        "时间锚点设置",
        "时空扭曲修正"
      ],
      specifications: {
        time_dilation_factor: "0.01x - 100x",
        field_radius: "50米",
        stability_duration: "24小时",
        energy_efficiency: "76.4%",
        paradox_prevention: "99.8%"
      },
      upgrade_options: [
        "时间回溯模块",
        "未来预知系统",
        "平行时间线访问"
      ],
      cost: 120000000,
      installation_time: "12个月",
      operator_required: "时空物理学家",
      safety_rating: "SSS级",
      manufacturer: "未来科技公司"
    }
  ];

  // 研究材料库存
  const researchMaterials = [
    {
      id: "quantum_particles",
      name: "量子粒子",
      category: "基础材料",
      quantity: 15420,
      max_storage: 50000,
      unit: "个",
      rarity: "稀有",
      acquisition_methods: [
        "粒子加速器生产",
        "量子真空提取",
        "维度裂缝收集",
        "黑市采购"
      ],
      properties: {
        stability: "中等",
        half_life: "72小时",
        energy_density: "极高",
        interaction_probability: "0.001%"
      },
      storage_requirements: [
        "超低温环境",
        "磁场隔离",
        "量子稳定场",
        "辐射屏蔽"
      ],
      market_price: 1500,
      production_cost: 800,
      research_applications: [
        "量子计算",
        "传送技术",
        "能量武器",
        "医疗设备"
      ]
    },
    {
      id: "dark_matter",
      name: "暗物质",
      category: "异域材料",
      quantity: 892,
      max_storage: 2000,
      unit: "克",
      rarity: "传说",
      acquisition_methods: [
        "深空采集",
        "黑洞边缘提取",
        "暗物质陷阱",
        "外星贸易"
      ],
      properties: {
        stability: "极高",
        half_life: "无限",
        energy_density: "理论最大",
        interaction_probability: "0.0001%"
      },
      storage_requirements: [
        "引力隔离场",
        "暗物质容器",
        "反物质屏蔽",
        "空间扭曲抑制"
      ],
      market_price: 50000,
      production_cost: "无法人工生产",
      research_applications: [
        "反重力技术",
        "空间折叠",
        "无限能源",
        "维度门户"
      ]
    },
    {
      id: "exotic_matter",
      name: "奇异物质",
      category: "超自然材料",
      quantity: 156,
      max_storage: 500,
      unit: "毫克",
      rarity: "神话",
      acquisition_methods: [
        "虫洞残留收集",
        "时空裂缝提取",
        "外维度贸易",
        "古代遗迹发掘"
      ],
      properties: {
        stability: "极不稳定",
        half_life: "随机",
        energy_density: "超越理论",
        interaction_probability: "100%"
      },
      storage_requirements: [
        "现实锚定场",
        "概率稳定器",
        "因果隔离",
        "存在确认系统"
      ],
      market_price: 500000,
      production_cost: "理论上不可能",
      research_applications: [
        "现实改写",
        "概率操控",
        "因果武器",
        "存在抹除"
      ]
    },
    {
      id: "temporal_crystals",
      name: "时间晶体",
      category: "时空材料",
      quantity: 47,
      max_storage: 100,
      unit: "颗",
      rarity: "超越",
      acquisition_methods: [
        "时间风暴收集",
        "因果循环提取",
        "时间悖论副产品",
        "未来人交易"
      ],
      properties: {
        stability: "时间依赖",
        half_life: "负无穷",
        energy_density: "时间本身",
        interaction_probability: "因果相关"
      },
      storage_requirements: [
        "时间静止场",
        "因果隔离室",
        "悖论防护",
        "时间锚定"
      ],
      market_price: 2000000,
      production_cost: "需要时间机器",
      research_applications: [
        "时间旅行",
        "因果武器",
        "历史修改",
        "未来预知"
      ]
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "普通": return "bg-gray-600/50 text-gray-300";
      case "稀有": return "bg-blue-600/50 text-blue-300";
      case "史诗": return "bg-purple-600/50 text-purple-300";
      case "传说": return "bg-orange-600/50 text-orange-300";
      case "神话": return "bg-red-600/50 text-red-300";
      case "超越": return "bg-gradient-to-r from-cyan-600/50 to-purple-600/50 text-cyan-300";
      default: return "bg-gray-600/50 text-gray-300";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "运行中": return "text-green-400";
      case "待机中": return "text-yellow-400";
      case "校准中": return "text-blue-400";
      case "实验模式": return "text-purple-400";
      case "维护中": return "text-orange-400";
      case "故障": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "简单": return "text-green-400";
      case "中等": return "text-yellow-400";
      case "困难": return "text-orange-400";
      case "极难": return "text-red-400";
      case "传说": return "text-purple-400";
      case "神话": return "text-pink-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4" style={{
      backgroundImage: `radial-gradient(circle at top left, rgba(139, 69, 19, 0.2), transparent 30%), 
                        radial-gradient(circle at bottom right, rgba(75, 0, 130, 0.2), transparent 30%),
                        linear-gradient(45deg, transparent 48%, rgba(255, 215, 0, 0.03) 50%, transparent 52%)`
    }}>
      <div className="container mx-auto">
        {/* 头部信息 */}
        <header className="mb-6 p-6 bg-black/30 backdrop-blur-sm rounded-lg border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-purple-400 font-mono mb-2">量子实验室</h1>
              <p className="text-gray-400">量子共振: <span className="text-purple-400">{playerData.quantum_resonance}%</span></p>
              <p className="text-gray-400">实验室权限: <span className="text-orange-400">{playerData.lab_clearance}</span></p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{quantumStability}%</div>
                <div className="text-gray-400">量子稳定性</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{energyLevel}%</div>
                <div className="text-gray-400">能量水平</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{playerData.research_points}</div>
                <div className="text-gray-400">研究点数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">{playerData.experiments_completed}</div>
                <div className="text-gray-400">完成实验</div>
              </div>
            </div>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/30 border border-purple-500/20">
            <TabsTrigger value="research" className="data-[state=active]:bg-purple-600/50">
              <Microscope className="w-4 h-4 mr-2" />
              研究项目
            </TabsTrigger>
            <TabsTrigger value="equipment" className="data-[state=active]:bg-blue-600/50">
              <Settings className="w-4 h-4 mr-2" />
              实验设备
            </TabsTrigger>
            <TabsTrigger value="materials" className="data-[state=active]:bg-green-600/50">
              <Package className="w-4 h-4 mr-2" />
              研究材料
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-orange-600/50">
              <Activity className="w-4 h-4 mr-2" />
              数据分析
            </TabsTrigger>
          </TabsList>

          {/* 研究项目 */}
          <TabsContent value="research" className="mt-6">
            <div className="grid grid-cols-1 gap-6">
              {quantumResearch.map((research) => (
                <Card key={research.id} className="bg-black/30 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Atom className="w-5 h-5 text-purple-400" />
                        {research.name}
                      </CardTitle>
                      <div className="flex gap-2">
                        <Badge className={getRarityColor(research.rarity)}>
                          {research.rarity}
                        </Badge>
                        <Badge className={`${getDifficultyColor(research.difficulty)} bg-black/50`}>
                          {research.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <CardDescription className="text-gray-400">
                      {research.category} • {research.phase} • 预计: {research.estimated_time}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-gray-300">{research.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">研究进度</span>
                          <span className="text-sm font-medium text-purple-400">{research.progress}%</span>
                        </div>
                        <Progress value={research.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">突破潜力:</span>
                          <span className="text-green-400 ml-2">{research.breakthrough_potential}%</span>
                        </div>
                        <div>
                          <span className="text-gray-400">伦理关切:</span>
                          <span className="text-red-400 ml-2">{research.ethical_concerns}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">政府监管:</span>
                          <span className="text-orange-400 ml-2">{research.government_oversight}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">预期影响:</span>
                          <span className="text-cyan-400 ml-2">{research.estimated_impact}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-purple-400">所需资源:</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {Object.entries(research.required_resources).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-400">{key.replace('_', ' ')}:</span>
                              <span className="text-yellow-400">{value.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-green-400">预期效果:</h4>
                        {research.effects.map((effect, index) => (
                          <div key={index} className="text-xs text-green-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            {effect}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-red-400">风险评估:</h4>
                        {research.risks.map((risk, index) => (
                          <div key={index} className="text-xs text-red-400 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            {risk}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-cyan-400">前置条件:</h4>
                        {research.prerequisites.map((prereq, index) => (
                          <div key={index} className="text-xs text-cyan-400 flex items-center gap-1">
                            <Target className="w-3 h-3" />
                            {prereq}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <div className="text-sm">
                      <span className="text-gray-400">资助: </span>
                      <span className="text-yellow-400 font-bold">
                        {research.funding_source}
                      </span>
                    </div>
                    <Button 
                      className="bg-purple-600 hover:bg-purple-700"
                      onClick={() => setSelectedExperiment(research)}
                    >
                      开始研究
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 实验设备 */}
          <TabsContent value="equipment" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {labEquipment.map((equipment) => (
                <Card key={equipment.id} className="bg-black/30 backdrop-blur-sm border-blue-500/20 hover:border-blue-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Settings className="w-5 h-5 text-blue-400" />
                        {equipment.name}
                      </CardTitle>
                      <Badge className={`${getStatusColor(equipment.status)} bg-black/50`}>
                        {equipment.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {equipment.type} • 效率: {equipment.efficiency}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">功耗:</span>
                          <span className="text-yellow-400 ml-2">{equipment.power_consumption}kW</span>
                        </div>
                        <div>
                          <span className="text-gray-400">维护:</span>
                          <span className="text-orange-400 ml-2">{equipment.maintenance_due}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">安全等级:</span>
                          <span className="text-green-400 ml-2">{equipment.safety_rating}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">制造商:</span>
                          <span className="text-purple-400 ml-2">{equipment.manufacturer}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">运行效率</span>
                          <span className="text-sm font-medium text-blue-400">{equipment.efficiency}%</span>
                        </div>
                        <Progress value={equipment.efficiency} className="h-2" />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-blue-400">设备能力:</h4>
                        {equipment.capabilities.map((capability, index) => (
                          <div key={index} className="text-xs text-blue-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            {capability}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-cyan-400">技术规格:</h4>
                        <div className="grid grid-cols-1 gap-1 text-xs">
                          {Object.entries(equipment.specifications).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-400">{key.replace('_', ' ')}:</span>
                              <span className="text-cyan-400">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <div className="text-sm">
                      <span className="text-gray-400">价值: </span>
                      <span className="text-yellow-400 font-bold">
                        {equipment.cost.toLocaleString()} 信用点
                      </span>
                    </div>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      size="sm"
                    >
                      设备详情
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 研究材料 */}
          <TabsContent value="materials" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {researchMaterials.map((material) => (
                <Card key={material.id} className="bg-black/30 backdrop-blur-sm border-green-500/20 hover:border-green-400/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Package className="w-5 h-5 text-green-400" />
                        {material.name}
                      </CardTitle>
                      <Badge className={getRarityColor(material.rarity)}>
                        {material.rarity}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {material.category} • 库存: {material.quantity} {material.unit}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">库存量</span>
                          <span className="text-sm font-medium text-green-400">
                            {material.quantity} / {material.max_storage} {material.unit}
                          </span>
                        </div>
                        <Progress value={(material.quantity / material.max_storage) * 100} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">市场价:</span>
                          <span className="text-yellow-400 ml-2">{material.market_price.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">生产成本:</span>
                          <span className="text-orange-400 ml-2">
                            {typeof material.production_cost === 'number' 
                              ? material.production_cost.toLocaleString() 
                              : material.production_cost}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-green-400">获取方式:</h4>
                        {material.acquisition_methods.map((method, index) => (
                          <div key={index} className="text-xs text-green-400 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            {method}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-cyan-400">材料属性:</h4>
                        <div className="grid grid-cols-1 gap-1 text-xs">
                          {Object.entries(material.properties).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-400">{key.replace('_', ' ')}:</span>
                              <span className="text-cyan-400">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-medium text-purple-400">研究应用:</h4>
                        {material.research_applications.map((app, index) => (
                          <div key={index} className="text-xs text-purple-400 flex items-center gap-1">
                            <Atom className="w-3 h-3" />
                            {app}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button 
                      variant="outline"
                      className="border-green-600 text-green-300 hover:bg-green-700"
                      size="sm"
                    >
                      采购更多
                    </Button>
                    <Button 
                      className="bg-green-600 hover:bg-green-700"
                      size="sm"
                    >
                      使用材料
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 数据分析 */}
          <TabsContent value="analysis" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 实验统计 */}
              <Card className="bg-black/30 backdrop-blur-sm border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-orange-400" />
                    实验统计
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                        <div className="text-2xl font-bold text-green-400">{playerData.experiments_completed}</div>
                        <div className="text-sm text-gray-400">完成实验</div>
                      </div>
                      <div className="text-center p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                        <div className="text-2xl font-bold text-purple-400">{playerData.breakthroughs}</div>
                        <div className="text-sm text-gray-400">重大突破</div>
                      </div>
                      <div className="text-center p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                        <div className="text-2xl font-bold text-blue-400">{quantumStability}%</div>
                        <div className="text-sm text-gray-400">量子稳定性</div>
                      </div>
                      <div className="text-center p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                        <div className="text-2xl font-bold text-orange-400">{energyLevel}%</div>
                        <div className="text-sm text-gray-400">能量效率</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 研究进度 */}
              <Card className="bg-black/30 backdrop-blur-sm border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-orange-400" />
                    研究进度概览
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {quantumResearch.slice(0, 4).map((research) => (
                      <div key={research.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">{research.name}</span>
                          <span className="text-sm font-medium text-purple-400">{research.progress}%</span>
                        </div>
                        <Progress value={research.progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* 底部操作栏 */}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
                onClick={() => onNavigate?.('advanced')}
              >
                返回高级系统
              </Button>
              <Button 
                variant="outline" 
                className="border-purple-600 text-purple-300 hover:bg-purple-700"
              >
                <Microscope className="w-4 h-4 mr-2" />
                新建实验
              </Button>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-400">研究预算</div>
              <div className="text-xl font-bold text-yellow-400">
                {playerData.credits.toLocaleString()} 信用点
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
