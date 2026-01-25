import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Badge } from "@/shared/ui/badge"
import { Progress } from "@/shared/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs"
import {
  Atom,
  Settings,
  Microscope,
  Activity,
  Package,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Target
} from "lucide-react"

interface QuantumLaboratoryProps {
  onNavigate?: (screen: string) => void;
}

import labData from '../data/db/quantum_laboratory.json';

// 量子实验室系统 - 第一部分：100行基础版本
export function QuantumLaboratory({ onNavigate }: QuantumLaboratoryProps) {
  const RESOURCE_NAMES: Record<string, string> = labData.resourceNames;

  const [selectedExperiment, setSelectedExperiment] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("research");
  const [labStatus, setLabStatus] = useState("operational");
  const [quantumStability, setQuantumStability] = useState(87.3);
  const [energyLevel, setEnergyLevel] = useState(92.1);
  const [researchProgress, setResearchProgress] = useState(45.7);

  const [playerData] = useState(labData.playerData);

  // 量子研究项目数据
  const quantumResearch = labData.quantumResearch;

  // 实验设备数据
  const labEquipment = labData.labEquipment;

  // 研究材料库存
  const researchMaterials = labData.researchMaterials;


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
      case "待机": return "text-yellow-400";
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
              <h1 className="text-3xl font-bold text-purple-400 font-mono mb-2">量子实验</h1>
              <p className="text-gray-400">量子共振: <span className="text-purple-400">{playerData.quantum_resonance}%</span></p>
              <p className="text-gray-400">实验室权 <span className="text-orange-400">{playerData.lab_clearance}</span></p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{quantumStability}%</div>
                <div className="text-gray-400">量子稳定</div>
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
                      {research.category} {research.phase} 预计: {research.estimated_time}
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
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 text-xs">
                          {Object.entries(research.required_resources).map(([key, value]) => (
                            <div key={key} className="flex items-center gap-2">
                              <span className="text-gray-400">{RESOURCE_NAMES[key] || key}:</span>
                              <span className="text-yellow-400 font-medium">{value.toLocaleString()}</span>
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
                      onClick={() => {
                        setSelectedExperiment(research);
                        // Add immediate feedback or logic here if no modal exists
                        alert(`开始研究项目: ${research.name}`);
                      }}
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
                      {equipment.type} 效率: {equipment.efficiency}%
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">功</span>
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
                        <h4 className="text-sm font-medium text-cyan-400">技术规</h4>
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
                      <span className="text-gray-400">价 </span>
                      <span className="text-yellow-400 font-bold">
                        {equipment.cost.toLocaleString()} 信用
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
                      {material.category} 库存: {material.quantity} {material.unit}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">库存</span>
                          <span className="text-sm font-medium text-green-400">
                            {material.quantity} / {material.max_storage} {material.unit}
                          </span>
                        </div>
                        <Progress value={(material.quantity / material.max_storage) * 100} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">市场</span>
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
                        <h4 className="text-sm font-medium text-cyan-400">材料属</h4>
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
                        <div className="text-sm text-gray-400">量子稳定</div>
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

        {/* 底部操作*/}
        <div className="mt-8 p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="border-gray-600 text-gray-300 bg-black/50 hover:bg-gray-800"
                onClick={() => onNavigate?.('advanced')}
              >
                返回高级系统
              </Button>
              <Button
                variant="outline"
                className="border-purple-600 text-purple-300 bg-black/50 hover:bg-purple-900/50"
              >
                <Microscope className="w-4 h-4 mr-2" />
                新建实验
              </Button>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-400">研究预算</div>
              <div className="text-xl font-bold text-yellow-400">
                {playerData.credits.toLocaleString()} 信用
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
