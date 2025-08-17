import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Flame, Map, User, UtensilsCrossed, Bot, Star, Zap, Hexagon } from "lucide-react";

// 模拟的订单数据
const mockOrders = [
  { id: 1, customer: "义体医生Rico", dish: "霓虹拉面", difficulty: "中", reward: 150, faction: "科技精英" },
  { id: 2, customer: "黑客Jinx", dish: "数据风暴能量棒", difficulty: "高", reward: 300, faction: "地下黑客" },
  { id: 3, customer: "公司职员K", dish: "合成营养膏Pro", difficulty: "低", reward: 50, faction: "公司职员" },
  { id: 4, customer: "歌姬Nova", dish: "星光舒芙蕾", difficulty: "中", reward: 220, faction: "上流社会" },
  { id: 5, customer: "拾荒者Jax", dish: "再生蛋白质块", difficulty: "低", reward: 75, faction: "底层民众" },
];

export function GameScreen() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4 font-mono flex flex-col" style={{
      backgroundImage: `radial-gradient(circle at top left, rgba(20, 83, 45, 0.2), transparent 30%), 
                        radial-gradient(circle at bottom right, rgba(67, 56, 202, 0.2), transparent 30%)`
    }}>
      {/* 顶部状态栏 */}
      <header className="flex justify-between items-center mb-4 p-2 bg-black/30 backdrop-blur-sm rounded-lg border border-cyan-500/20">
        <div className="flex items-center gap-2">
          <User className="w-6 h-6 text-cyan-400" />
          <div>
            <p className="text-lg font-bold">CodeBuddy</p>
            <p className="text-xs text-gray-400">等级 1 送餐人</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-5 h-5" />
            <span className="text-lg font-bold">1,250</span>
          </div>
          <div className="flex items-center gap-1 text-green-400">
            <Zap className="w-5 h-5" />
            <span className="text-lg font-bold">100%</span>
          </div>
        </div>
      </header>

      {/* 中央核心区 */}
      <main className="flex-grow">
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/30 border border-cyan-500/20">
            <TabsTrigger value="orders" className="data-[state=active]:text-cyan-400 data-[state=active]:bg-cyan-900/50"><Bot className="w-4 h-4 mr-2" />订单中心</TabsTrigger>
            <TabsTrigger value="kitchen"><UtensilsCrossed className="w-4 h-4 mr-2" />我的厨房</TabsTrigger>
            <TabsTrigger value="map"><Map className="w-4 h-4 mr-2" />夜城地图</TabsTrigger>
            <TabsTrigger value="profile"><User className="w-4 h-4 mr-2" />角色档案</TabsTrigger>
          </TabsList>
          
          <TabsContent value="orders" className="mt-4">
            <Card className="bg-black/30 backdrop-blur-sm border-cyan-500/20 text-gray-100">
              <CardHeader>
                <CardTitle className="text-cyan-400">新订单</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96 w-full pr-4">
                  <div className="space-y-4">
                    {mockOrders.map(order => (
                      <div key={order.id} className="p-4 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-cyan-400 transition-all">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-bold text-white">{order.dish}</h3>
                            <p className="text-sm text-gray-400">客户: {order.customer}</p>
                          </div>
                          <Badge variant="outline" className="border-yellow-400 text-yellow-400">{order.reward} 信用点</Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-xs">
                          <Badge className="bg-purple-600/50 text-purple-300">{order.faction}</Badge>
                          <Badge className="bg-red-600/50 text-red-300">{order.difficulty}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* 底部快捷操作栏 */}
      <footer className="mt-4 flex justify-center items-center">
        <Button className="relative w-32 h-32 p-0 bg-transparent hover:bg-transparent">
          <Hexagon className="absolute w-full h-full text-cyan-400 animate-pulse" fill="rgba(0, 255, 255, 0.1)" />
          <div className="relative z-10 flex flex-col items-center text-white">
            <Flame className="w-8 h-8 mb-1" />
            <span className="font-bold">接受订单</span>
          </div>
        </Button>
      </footer>
    </div>
  );
}