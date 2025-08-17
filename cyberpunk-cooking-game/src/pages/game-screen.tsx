import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Coins, 
  Battery, 
  Star, 
  ShoppingCart, 
  ChefHat, 
  Truck, 
  Settings,
  Bell,
  Zap,
  MapPin,
  Clock,
  Book,
  Sparkles,
  Swords,
  Shield
} from "lucide-react";

interface GameScreenProps {
  onNavigate?: (screen: 'recipe' | 'advanced' | 'delivery') => void;
}

export function GameScreen({ onNavigate }: GameScreenProps) {
  const [activeTab, setActiveTab] = useState("orders");
  const [playerData] = useState({
    nickname: "夜城送餐员#2077",
    level: 12,
    credits: 2847,
    energy: 85,
    reputation: 4.8
  });

  const [orders] = useState([
    {
      id: "ORD-001",
      dish: "霓虹拉面",
      customer: "赛博公司员工",
      reward: 150,
      difficulty: "中",
      timeLimit: "25分钟",
      district: "夜城中心区"
    },
    {
      id: "ORD-002", 
      dish: "量子寿司",
      customer: "黑客小队",
      reward: 200,
      difficulty: "高",
      timeLimit: "30分钟",
      district: "地下城"
    },
    {
      id: "ORD-003",
      dish: "合成汉堡",
      customer: "街头帮派",
      reward: 100,
      difficulty: "低", 
      timeLimit: "15分钟",
      district: "工业区"
    }
  ]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "低": return "bg-green-600/50 text-green-300";
      case "中": return "bg-yellow-600/50 text-yellow-300";
      case "高": return "bg-red-600/50 text-red-300";
      default: return "bg-gray-600/50 text-gray-300";
    }
  };

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen font-mono" style={{
      backgroundImage: `radial-gradient(circle at top left, rgba(20, 83, 45, 0.2), transparent 30%), 
                        radial-gradient(circle at bottom right, rgba(67, 56, 202, 0.2), transparent 30%),
                        linear-gradient(45deg, transparent 48%, rgba(0, 255, 255, 0.03) 50%, transparent 52%)`
    }}>
      {/* 顶部状态栏 */}
      <header className="p-4 border-b border-cyan-500/20 bg-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-cyan-400">{playerData.nickname}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Lv.{playerData.level}</span>
                <span>•</span>
                <span>声誉 {playerData.reputation}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-yellow-400">
              <Coins className="w-5 h-5" />
              <span className="font-bold">{playerData.credits.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Battery className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-bold">{playerData.energy}%</span>
            </div>
            <Button size="sm" variant="ghost" className="text-cyan-400 hover:bg-cyan-500/20">
              <Bell className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-black/30 border border-cyan-500/20">
            <TabsTrigger value="orders" className="data-[state=active]:bg-cyan-600/50 data-[state=active]:text-cyan-100">
              <ShoppingCart className="w-4 h-4 mr-2" />
              订单中心
            </TabsTrigger>
            <TabsTrigger value="kitchen" className="data-[state=active]:bg-cyan-600/50 data-[state=active]:text-cyan-100">
              <ChefHat className="w-4 h-4 mr-2" />
              我的厨房
            </TabsTrigger>
            <TabsTrigger value="recipes" className="data-[state=active]:bg-purple-600/50 data-[state=active]:text-purple-100">
              <Book className="w-4 h-4 mr-2" />
              赛博菜谱
            </TabsTrigger>
            <TabsTrigger value="combat" className="data-[state=active]:bg-red-600/50 data-[state=active]:text-red-100">
              <Swords className="w-4 h-4 mr-2" />
              街头战斗
            </TabsTrigger>
            <TabsTrigger value="delivery" className="data-[state=active]:bg-cyan-600/50 data-[state=active]:text-cyan-100">
              <Truck className="w-4 h-4 mr-2" />
              配送管理
            </TabsTrigger>
          </TabsList>

          {/* 订单中心 */}
          <TabsContent value="orders" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-cyan-400">可接订单</h2>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  <Zap className="w-4 h-4 mr-2" />
                  刷新订单
                </Button>
              </div>
              
              {orders.map((order) => (
                <Card key={order.id} className="bg-black/30 backdrop-blur-sm border-cyan-500/20 hover:border-cyan-400/40 transition-all">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-white">{order.dish}</span>
                      <Badge className={getDifficultyColor(order.difficulty)}>
                        {order.difficulty}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">客户：{order.customer}</span>
                        <span className="text-yellow-400 font-bold">+{order.reward} 信用点</span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{order.timeLimit}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{order.district}</span>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-cyan-600 hover:bg-cyan-700">
                        接受订单
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 我的厨房 */}
          <TabsContent value="kitchen" className="mt-6">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-cyan-400">厨房状态</h2>
              
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white">设备状态</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">等离子炉灶</span>
                      <div className="flex items-center gap-2">
                        <Progress value={95} className="w-20 h-2" />
                        <span className="text-green-400 text-sm">95%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">量子冰箱</span>
                      <div className="flex items-center gap-2">
                        <Progress value={78} className="w-20 h-2" />
                        <span className="text-yellow-400 text-sm">78%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">智能切菜机</span>
                      <div className="flex items-center gap-2">
                        <Progress value={100} className="w-20 h-2" />
                        <span className="text-green-400 text-sm">100%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white">食材库存</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">合成蛋白质</span>
                      <span className="text-green-400">充足</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">赛博蔬菜</span>
                      <span className="text-yellow-400">中等</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">量子调料</span>
                      <span className="text-red-400">不足</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">纳米面条</span>
                      <span className="text-green-400">充足</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 赛博菜谱 */}
          <TabsContent value="recipes" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-purple-400">赛博菜谱系统</h2>
                <Button 
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={() => onNavigate?.('recipe')}
                >
                  <Book className="w-4 h-4 mr-2" />
                  打开完整菜谱
                </Button>
              </div>
              
              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Book className="w-5 h-5 text-purple-400" />
                    菜谱收集进度
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">已收集菜谱</span>
                      <span className="text-purple-400 font-bold">12/100</span>
                    </div>
                    <Progress value={12} className="w-full h-3" />
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">中华菜系</span>
                        <span className="text-yellow-400">5/25</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">日本料理</span>
                        <span className="text-blue-400">3/20</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">西餐系列</span>
                        <span className="text-green-400">2/20</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">烘焙系列</span>
                        <span className="text-pink-400">2/15</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">最近解锁</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-purple-600/10 rounded-lg border border-purple-500/20">
                      <div>
                        <div className="text-purple-300 font-medium">霓虹白切鸡</div>
                        <div className="text-xs text-gray-400">粤菜 • 中等难度</div>
                      </div>
                      <Badge className="bg-purple-600/50 text-purple-200">新解锁</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-600/10 rounded-lg border border-blue-500/20">
                      <div>
                        <div className="text-blue-300 font-medium">赛博金枪鱼寿司</div>
                        <div className="text-xs text-gray-400">日料 • 高难度</div>
                      </div>
                      <Badge className="bg-blue-600/50 text-blue-200">精通</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 街头战斗 */}
          <TabsContent value="combat" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-red-400">街头战斗系统</h2>
                <Button className="bg-red-600 hover:bg-red-700">
                  <Swords className="w-4 h-4 mr-2" />
                  寻找对手
                </Button>
              </div>
              
              <Card className="bg-black/30 backdrop-blur-sm border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-400" />
                    战斗状态
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-400">15</div>
                        <div className="text-gray-400">胜利场次</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-400">3</div>
                        <div className="text-gray-400">失败场次</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-400">83%</div>
                        <div className="text-gray-400">胜率</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">生命值</span>
                        <div className="flex items-center gap-2">
                          <Progress value={85} className="w-20 h-2" />
                          <span className="text-green-400 text-sm">85/100</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">护甲值</span>
                        <div className="flex items-center gap-2">
                          <Progress value={60} className="w-20 h-2" />
                          <span className="text-blue-400 text-sm">60/100</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white">可挑战的对手</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-red-600/10 rounded-lg border border-red-500/20">
                      <div>
                        <div className="text-red-300 font-medium">🤖 赛博帮派成员</div>
                        <div className="text-xs text-gray-400">等级 8 • 奖励: 150信用点</div>
                      </div>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        挑战
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-600/10 rounded-lg border border-purple-500/20">
                      <div>
                        <div className="text-purple-300 font-medium">🐺 变异野兽</div>
                        <div className="text-xs text-gray-400">等级 12 • 奖励: 250信用点</div>
                      </div>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        挑战
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-600/10 rounded-lg border border-yellow-500/20">
                      <div>
                        <div className="text-yellow-300 font-medium">⚡ 电子幽灵</div>
                        <div className="text-xs text-gray-400">等级 15 • 奖励: 400信用点</div>
                      </div>
                      <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                        挑战
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 配送管理 */}
          <TabsContent value="delivery" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-cyan-400">配送状态</h2>
                <Button 
                  className="bg-cyan-600 hover:bg-cyan-700"
                  onClick={() => onNavigate?.('delivery')}
                >
                  <Truck className="w-4 h-4 mr-2" />
                  高级送餐系统
                </Button>
              </div>
              
              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white">当前配送</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-400">
                    <Truck className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>暂无进行中的配送任务</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20">
                <CardHeader>
                  <CardTitle className="text-white">载具状态</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">悬浮摩托</span>
                      <div className="flex items-center gap-2">
                        <Progress value={88} className="w-20 h-2" />
                        <span className="text-green-400 text-sm">88%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">保温箱</span>
                      <div className="flex items-center gap-2">
                        <Progress value={100} className="w-20 h-2" />
                        <span className="text-green-400 text-sm">正常</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* 底部快捷操作栏 */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-black/50 backdrop-blur-sm border-t border-cyan-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" className="text-gray-400 hover:text-cyan-400">
              <Settings className="w-5 h-5" />
            </Button>
            <Button 
              size="sm" 
              className="bg-purple-600/50 hover:bg-purple-600/70 text-purple-200 border border-purple-400/30"
              onClick={() => onNavigate?.('recipe')}
            >
              <Book className="w-4 h-4 mr-1" />
              菜谱
            </Button>
            <Button 
              size="sm" 
              className="bg-cyan-600/50 hover:bg-cyan-600/70 text-cyan-200 border border-cyan-400/30"
              onClick={() => onNavigate?.('advanced')}
            >
              <Sparkles className="w-4 h-4 mr-1" />
              高级系统
            </Button>
            <Button 
              size="sm" 
              className="bg-blue-600/50 hover:bg-blue-600/70 text-blue-200 border border-blue-400/30"
              onClick={() => onNavigate?.('delivery')}
            >
              <Truck className="w-4 h-4 mr-1" />
              送餐系统
            </Button>
          </div>
          
          <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 px-8">
            <Zap className="w-5 h-5 mr-2" />
            开始烹饪
          </Button>
          
          <div className="text-right text-xs text-gray-400">
            <div>量子时间</div>
            <div className="text-cyan-400">23:47</div>
          </div>
        </div>
      </footer>
    </div>
  );
}