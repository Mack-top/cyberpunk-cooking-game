import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wrench, 
  Zap, 
  TrendingUp, 
  Star, 
  Target,
  Sparkles,
  ArrowUp,
  Package,
  Settings,
  Award,
  ArrowLeft
} from "lucide-react";
import { 
  KITCHEN_EQUIPMENT, 
  EQUIPMENT_SETS,
  calculateEquipmentBonus,
  checkSetBonus,
  upgradeEquipment,
  repairEquipment,
  type Equipment
} from "@/data/kitchen-equipment";

interface EquipmentManagerProps {
  onBack?: () => void;
}

export function EquipmentManager({ onBack }: EquipmentManagerProps) {
  const [selectedTab, setSelectedTab] = useState("inventory");
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [equippedItems, setEquippedItems] = useState<Equipment[]>([]);
  const [ownedEquipment, setOwnedEquipment] = useState<Equipment[]>(KITCHEN_EQUIPMENT.slice(0, 4));
  const [playerCredits, setPlayerCredits] = useState(5000);
  const [playerMaterials, setPlayerMaterials] = useState<Record<string, number>>({
    "量子晶体": 2,
    "纳米钢材": 3,
    "精密传感器": 1,
    "调料数据库": 1
  });

  // 计算总属性加成
  const totalEffects = calculateEquipmentBonus(equippedItems);
  const activeSets = checkSetBonus(equippedItems.map(eq => eq.id));

  // 获取稀有度颜色
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "普通": return "text-gray-400 bg-gray-600/30 border-gray-500/50";
      case "稀有": return "text-blue-400 bg-blue-600/30 border-blue-500/50";
      case "史诗": return "text-purple-400 bg-purple-600/30 border-purple-500/50";
      case "传说": return "text-yellow-400 bg-yellow-600/30 border-yellow-500/50";
      case "神话": return "text-pink-400 bg-pink-600/30 border-pink-500/50";
      default: return "text-gray-400 bg-gray-600/30 border-gray-500/50";
    }
  };

  // 装备/卸下厨具
  const toggleEquipment = (equipment: Equipment) => {
    const isEquipped = equippedItems.some(item => item.id === equipment.id);
    
    if (isEquipped) {
      setEquippedItems(equippedItems.filter(item => item.id !== equipment.id));
    } else {
      // 检查同类型装备，如果已有则替换
      const sameTypeEquipped = equippedItems.find(item => item.category === equipment.category);
      if (sameTypeEquipped) {
        setEquippedItems(equippedItems.map(item => 
          item.category === equipment.category ? equipment : item
        ));
      } else {
        setEquippedItems([...equippedItems, equipment]);
      }
    }
  };

  // 升级厨具
  const handleUpgradeEquipment = (equipment: Equipment) => {
    const result = upgradeEquipment(equipment, playerCredits, playerMaterials);
    if (result.success && result.equipment) {
      setPlayerCredits(playerCredits - result.cost);
      // 更新装备列表
      setOwnedEquipment(prev => prev.map(eq => 
        eq.id === equipment.id ? result.equipment! : eq
      ));
      // 如果装备已装备，也更新装备列表
      setEquippedItems(prev => prev.map(eq => 
        eq.id === equipment.id ? result.equipment! : eq
      ));
    } else {
      alert(result.message);
    }
  };

  // 维修厨具
  const handleRepairEquipment = (equipment: Equipment) => {
    const result = repairEquipment(equipment, playerCredits);
    if (result.success && result.equipment) {
      setPlayerCredits(playerCredits - result.cost);
      setOwnedEquipment(prev => prev.map(eq => 
        eq.id === equipment.id ? result.equipment! : eq
      ));
      setEquippedItems(prev => prev.map(eq => 
        eq.id === equipment.id ? result.equipment! : eq
      ));
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-gray-100 min-h-screen p-4 font-mono relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* 标题栏 */}
      <header className="mb-6 relative">
        <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {onBack && (
                  <Button
                    variant="outline"
                    onClick={onBack}
                    className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    返回
                  </Button>
                )}
                <div className="relative">
                  <Wrench className="w-8 h-8 text-cyan-400 animate-pulse" />
                  <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
                </div>
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent text-2xl">
                  赛博厨具管理中心
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-yellow-600/20 rounded-lg px-4 py-2 border border-yellow-500/30">
                  <div className="text-sm text-yellow-300">信用点</div>
                  <div className="text-xl font-bold text-yellow-400">{playerCredits.toLocaleString()}</div>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
        </Card>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：厨具管理 */}
        <div className="lg:col-span-2">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="bg-black/30 border border-gray-700/50 mb-4">
              <TabsTrigger value="inventory" className="data-[state=active]:bg-cyan-600/50">
                <Package className="w-4 h-4 mr-2" />
                厨具库存
              </TabsTrigger>
              <TabsTrigger value="equipped" className="data-[state=active]:bg-cyan-600/50">
                <Settings className="w-4 h-4 mr-2" />
                已装备
              </TabsTrigger>
              <TabsTrigger value="sets" className="data-[state=active]:bg-cyan-600/50">
                <Award className="w-4 h-4 mr-2" />
                套装系统
              </TabsTrigger>
            </TabsList>

            {/* 厨具库存 */}
            <TabsContent value="inventory">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ownedEquipment.map((equipment) => {
                  const isEquipped = equippedItems.some(item => item.id === equipment.id);
                  const durabilityPercent = (equipment.durability.current / equipment.durability.max) * 100;
                  
                  return (
                    <Card 
                      key={equipment.id}
                      className={`bg-black/40 backdrop-blur-md border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer ${
                        isEquipped ? 'ring-2 ring-cyan-400/50' : ''
                      }`}
                      onClick={() => setSelectedEquipment(equipment)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-cyan-400">{equipment.name}</CardTitle>
                            <div className="text-sm text-gray-400 mt-1">{equipment.category}</div>
                          </div>
                          <Badge className={getRarityColor(equipment.rarity)}>
                            {equipment.rarity}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="space-y-3">
                          {/* 等级和耐久度 */}
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">等级 {equipment.level}/{equipment.maxLevel}</span>
                            <span className={`text-sm ${durabilityPercent > 50 ? 'text-green-400' : durabilityPercent > 20 ? 'text-yellow-400' : 'text-red-400'}`}>
                              耐久 {equipment.durability.current}/{equipment.durability.max}
                            </span>
                          </div>

                          {/* 属性加成 */}
                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div className="bg-red-600/20 rounded px-2 py-1 text-center">
                              <Target className="w-3 h-3 mx-auto mb-1 text-red-400" />
                              <div className="text-red-400">+{equipment.effects.accuracyBonus}</div>
                            </div>
                            <div className="bg-yellow-600/20 rounded px-2 py-1 text-center">
                              <Zap className="w-3 h-3 mx-auto mb-1 text-yellow-400" />
                              <div className="text-yellow-400">+{equipment.effects.speedBonus}</div>
                            </div>
                            <div className="bg-green-600/20 rounded px-2 py-1 text-center">
                              <Star className="w-3 h-3 mx-auto mb-1 text-green-400" />
                              <div className="text-green-400">+{equipment.effects.qualityBonus}</div>
                            </div>
                          </div>

                          {/* 特殊效果 */}
                          {equipment.effects.specialEffect && (
                            <div className="bg-purple-600/20 rounded-lg p-2 border border-purple-500/30">
                              <div className="text-xs text-purple-300 flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                {equipment.effects.specialEffect}
                              </div>
                            </div>
                          )}

                          {/* 操作按钮 */}
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleEquipment(equipment);
                              }}
                              className={`flex-1 ${
                                isEquipped 
                                  ? 'bg-red-600/80 hover:bg-red-600 text-red-100' 
                                  : 'bg-cyan-600/80 hover:bg-cyan-600 text-cyan-100'
                              }`}
                            >
                              {isEquipped ? '卸下' : '装备'}
                            </Button>
                            
                            {equipment.level < equipment.maxLevel && (
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpgradeEquipment(equipment);
                                }}
                                className="bg-green-600/80 hover:bg-green-600 text-green-100"
                                disabled={playerCredits < equipment.upgradeCost * equipment.level}
                              >
                                <ArrowUp className="w-4 h-4" />
                              </Button>
                            )}

                            {durabilityPercent < 100 && (
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRepairEquipment(equipment);
                                }}
                                className="bg-blue-600/80 hover:bg-blue-600 text-blue-100"
                                disabled={playerCredits < equipment.durability.repairCost}
                              >
                                <Wrench className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            {/* 已装备 */}
            <TabsContent value="equipped">
              <div className="space-y-4">
                {equippedItems.length === 0 ? (
                  <Card className="bg-black/30 backdrop-blur-sm border-gray-700/50">
                    <CardContent className="p-8 text-center">
                      <Settings className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-gray-400 mb-2">暂无装备</h3>
                      <p className="text-gray-500">从库存中选择厨具进行装备</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {equippedItems.map((equipment) => (
                      <Card key={equipment.id} className="bg-black/40 backdrop-blur-md border-cyan-500/30">
                        <CardHeader>
                          <CardTitle className="text-cyan-400 flex items-center justify-between">
                            {equipment.name}
                            <Badge className={getRarityColor(equipment.rarity)}>
                              {equipment.rarity}
                            </Badge>
                          </CardTitle>
                          <div className="text-sm text-gray-400">{equipment.category}</div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-sm text-gray-300 mb-3">{equipment.description}</div>
                          <Button
                            size="sm"
                            onClick={() => toggleEquipment(equipment)}
                            className="bg-red-600/80 hover:bg-red-600 text-red-100 w-full"
                          >
                            卸下装备
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* 套装系统 */}
            <TabsContent value="sets">
              <div className="space-y-4">
                {Object.entries(EQUIPMENT_SETS).map(([setName, setData]) => {
                  const equippedFromSet = equippedItems.filter(item => 
                    setData.items.includes(item.id)
                  ).length;
                  const isActive = equippedFromSet === setData.items.length;
                  
                  return (
                    <Card key={setName} className="bg-black/40 backdrop-blur-md border-purple-500/30">
                      <CardHeader>
                        <CardTitle className="text-purple-400 flex items-center justify-between">
                          {setName}
                          <Badge className={`${isActive ? 'bg-green-600/30 text-green-300' : 'bg-gray-600/30 text-gray-400'}`}>
                            {equippedFromSet}/{setData.items.length}
                          </Badge>
                        </CardTitle>
                        <div className="text-sm text-gray-400">{setData.description}</div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {isActive && (
                            <div className="p-3 rounded-lg border bg-green-600/20 border-green-500/50 text-green-300">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium">套装效果已激活</span>
                                <Badge className="bg-green-600/30 text-green-300 text-xs">
                                  激活
                                </Badge>
                              </div>
                              <div className="text-sm">
                                精确度 +{setData.bonus.accuracy}, 速度 +{setData.bonus.speed}, 品质 +{setData.bonus.quality}
                              </div>
                            </div>
                          )}
                          
                          <div className="text-sm text-gray-400">
                            <div className="font-medium mb-2">套装装备:</div>
                            <div className="space-y-1">
                              {setData.items.map((itemId) => {
                                const equipment = KITCHEN_EQUIPMENT.find(eq => eq.id === itemId);
                                const isEquipped = equippedItems.some(eq => eq.id === itemId);
                                return (
                                  <div key={itemId} className={`flex items-center gap-2 ${isEquipped ? 'text-green-400' : 'text-gray-500'}`}>
                                    <div className={`w-2 h-2 rounded-full ${isEquipped ? 'bg-green-400' : 'bg-gray-500'}`} />
                                    {equipment?.name || itemId}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* 右侧：属性面板和详情 */}
        <div className="space-y-6">
          {/* 总属性加成 */}
          <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                总属性加成
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-gray-300">精确度</span>
                  </div>
                  <span className="text-red-400 font-bold">+{Math.round(totalEffects.accuracy)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-300">速度</span>
                  </div>
                  <span className="text-yellow-400 font-bold">+{Math.round(totalEffects.speed)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-gray-300">品质</span>
                  </div>
                  <span className="text-green-400 font-bold">+{Math.round(totalEffects.quality)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 套装加成 */}
          {activeSets.length > 0 && (
            <Card className="bg-black/40 backdrop-blur-md border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-purple-400 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  激活的套装加成
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {activeSets.map((setBonus, index) => (
                    <div key={index} className="bg-purple-600/20 rounded-lg p-2 border border-purple-500/30">
                      <div className="text-sm font-medium text-purple-300">{setBonus.name}</div>
                      <div className="text-xs text-purple-200">{setBonus.description}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* 选中装备详情 */}
          {selectedEquipment && (
            <Card className="bg-black/40 backdrop-blur-md border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-cyan-400">装备详情</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-lg text-cyan-400">{selectedEquipment.name}</h4>
                    <p className="text-sm text-gray-400 mt-1">{selectedEquipment.description}</p>
                  </div>
                  
                  <div className="bg-cyan-600/20 rounded-lg p-3 border border-cyan-500/30">
                    <div className="text-sm text-cyan-300 mb-1">赛博名称</div>
                    <p className="text-sm text-cyan-200">{selectedEquipment.cyberName}</p>
                  </div>

                  {selectedEquipment.level < selectedEquipment.maxLevel && (
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="text-sm text-gray-300 mb-2">升级需求</div>
                      <div className="text-sm text-yellow-400">
                        信用点: {(selectedEquipment.upgradeCost * selectedEquipment.level).toLocaleString()}
                      </div>
                      {selectedEquipment.requirements.materials?.map((material, index) => (
                        <div key={index} className="text-sm text-gray-400">
                          {material.name} x{material.amount}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}