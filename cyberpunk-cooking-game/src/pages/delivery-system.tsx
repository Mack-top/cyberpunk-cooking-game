import { useState, useEffect } from 'react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ScrollArea } from "../components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Truck, Package, MapPin, Clock, User, Server, AlertCircle, CheckCircle, Loader2, Plus } from "lucide-react";
import { MCPServer, mcpManager } from "../services/mcp-manager";
import { MCPManagerUI } from "../components/mcp/mcp-manager-ui";

// 模拟数据
const MOCK_DATA = {
  activeOrders: [
    { 
      id: "ORD-1001", 
      customer: { name: "赵明", address: "夜城区 霓虹街 123号", avatar: "https://i.pravatar.cc/150?img=1" },
      items: [
        { id: "ITEM-1", name: "霓虹牛肉面", quantity: 2, price: 45 },
        { id: "ITEM-2", name: "赛博可乐", quantity: 1, price: 15 }
      ],
      status: "preparing", // preparing, ready, delivering, delivered
      createdAt: "2025-08-17T10:30:00Z",
      estimatedDelivery: "2025-08-17T11:15:00Z",
      assignedDriver: null
    },
    { 
      id: "ORD-1002", 
      customer: { name: "李华", address: "夜城区 科技路 45号", avatar: "https://i.pravatar.cc/150?img=2" },
      items: [
        { id: "ITEM-3", name: "合成蛋白饼", quantity: 1, price: 35 },
        { id: "ITEM-4", name: "量子果汁", quantity: 2, price: 18 }
      ],
      status: "ready",
      createdAt: "2025-08-17T10:15:00Z",
      estimatedDelivery: "2025-08-17T11:00:00Z",
      assignedDriver: null
    },
    { 
      id: "ORD-1003", 
      customer: { name: "张伟", address: "夜城区 赛博大道 78号", avatar: "https://i.pravatar.cc/150?img=3" },
      items: [
        { id: "ITEM-5", name: "霓虹寿司套餐", quantity: 1, price: 88 }
      ],
      status: "delivering",
      createdAt: "2025-08-17T10:00:00Z",
      estimatedDelivery: "2025-08-17T10:45:00Z",
      assignedDriver: { id: "DRV-001", name: "王刚", avatar: "https://i.pravatar.cc/150?img=10", rating: 4.8 }
    },
    { 
      id: "ORD-1004", 
      customer: { name: "刘芳", address: "夜城区 未来路 12号", avatar: "https://i.pravatar.cc/150?img=4" },
      items: [
        { id: "ITEM-6", name: "合成牛排", quantity: 2, price: 120 },
        { id: "ITEM-7", name: "纳米薯条", quantity: 1, price: 25 },
        { id: "ITEM-8", name: "赛博啤酒", quantity: 2, price: 30 }
      ],
      status: "delivered",
      createdAt: "2025-08-17T09:30:00Z",
      estimatedDelivery: "2025-08-17T10:15:00Z",
      deliveredAt: "2025-08-17T10:10:00Z",
      assignedDriver: { id: "DRV-002", name: "陈丽", avatar: "https://i.pravatar.cc/150?img=11", rating: 4.9 }
    }
  ],
  availableDrivers: [
    { id: "DRV-001", name: "王刚", avatar: "https://i.pravatar.cc/150?img=10", rating: 4.8, status: "busy", currentOrder: "ORD-1003", location: "夜城区 赛博大道 附近" },
    { id: "DRV-002", name: "陈丽", avatar: "https://i.pravatar.cc/150?img=11", rating: 4.9, status: "available", currentOrder: null, location: "夜城区 科技路 附近" },
    { id: "DRV-003", name: "林强", avatar: "https://i.pravatar.cc/150?img=12", rating: 4.7, status: "available", currentOrder: null, location: "夜城区 霓虹街 附近" },
    { id: "DRV-004", name: "黄梅", avatar: "https://i.pravatar.cc/150?img=13", rating: 4.6, status: "offline", currentOrder: null, location: "未知" }
  ],
  deliveryStats: {
    totalDeliveries: 1254,
    onTimeRate: 94.2,
    averageDeliveryTime: 28, // 分钟
    customerSatisfaction: 4.7,
    activeOrders: 3,
    availableDrivers: 2
  },
  mcpServers: [
    { id: "delivery-system", name: "送餐系统", url: "http://localhost:8001/delivery-api", status: "connected" },
    { id: "weather-service", name: "天气服务", url: "http://localhost:8002/weather-api", status: "disconnected" }
  ]
};

export function DeliverySystem({ onNavigate }: { onNavigate: (screen: 'game' | 'cooking' | 'recipe' | 'advanced' | 'delivery') => void }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [showMCPManager, setShowMCPManager] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedDriver, setSelectedDriver] = useState<any>(null);
  const [servers, setServers] = useState<MCPServer[]>([]);
  const [isAssigningDriver, setIsAssigningDriver] = useState(false);

  // 加载MCP服务器列表
  useEffect(() => {
    const unsubscribe = mcpManager.addListener((updatedServers) => {
      setServers(updatedServers);
    });
    
    // 初始加载
    setServers(mcpManager.getServers());
    
    return unsubscribe;
  }, []);

  // 获取订单总价
  const getOrderTotal = (order: any) => {
    return order.items.reduce((total: number, item: any) => total + (item.price * item.quantity), 0);
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'preparing': return '准备中';
      case 'ready': return '待配送';
      case 'delivering': return '配送中';
      case 'delivered': return '已送达';
      default: return '未知';
    }
  };

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return 'bg-yellow-900 text-yellow-300';
      case 'ready': return 'bg-blue-900 text-blue-300';
      case 'delivering': return 'bg-purple-900 text-purple-300';
      case 'delivered': return 'bg-green-900 text-green-300';
      default: return 'bg-gray-900 text-gray-300';
    }
  };

  // 分配配送员
  const assignDriver = (orderId: string, driverId: string) => {
    // 这里应该调用MCP服务器的API
    console.log(`分配订单 ${orderId} 给配送员 ${driverId}`);
    
    // 模拟API调用
    alert(`订单 ${orderId} 已分配给配送员 ${MOCK_DATA.availableDrivers.find(d => d.id === driverId)?.name}`);
    setIsAssigningDriver(false);
  };

  return (
    <div className="min-h-screen bg-black bg-opacity-90 text-white p-4">
      <div className="container mx-auto">
        <header className="mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-cyan-400 font-mono">夜城送餐系统</h1>
            <Button 
              variant="outline" 
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-900/20"
              onClick={() => setShowMCPManager(true)}
            >
              <Server className="h-4 w-4 mr-2" />
              MCP服务器管理
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <Card className="bg-gray-900 border-cyan-500 border">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">活跃订单</p>
                  <p className="text-2xl font-bold">{MOCK_DATA.deliveryStats.activeOrders}</p>
                </div>
                <Package className="h-8 w-8 text-cyan-400" />
              </CardContent>
            </Card>
            <Card className="bg-gray-900 border-cyan-500 border">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">可用配送员</p>
                  <p className="text-2xl font-bold">{MOCK_DATA.deliveryStats.availableDrivers}</p>
                </div>
                <Truck className="h-8 w-8 text-cyan-400" />
              </CardContent>
            </Card>
            <Card className="bg-gray-900 border-cyan-500 border">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">准时率</p>
                  <p className="text-2xl font-bold">{MOCK_DATA.deliveryStats.onTimeRate}%</p>
                </div>
                <Clock className="h-8 w-8 text-cyan-400" />
              </CardContent>
            </Card>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-4 bg-gray-900">
            <TabsTrigger value="orders" className="data-[state=active]:bg-cyan-900">订单管理</TabsTrigger>
            <TabsTrigger value="drivers" className="data-[state=active]:bg-cyan-900">配送员</TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-cyan-900">数据分析</TabsTrigger>
          </TabsList>

          {/* 订单管理 */}
          <TabsContent value="orders" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_DATA.activeOrders.map((order) => (
                <Card key={order.id} className="bg-gray-900 border-gray-700 border">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        <span>{order.id}</span>
                      </CardTitle>
                      <Badge variant="outline" className={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      下单时间: {new Date(order.createdAt).toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar>
                        <AvatarImage src={order.customer.avatar} />
                        <AvatarFallback>{order.customer.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{order.customer.name}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {order.customer.address}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1 mb-3">
                      {order.items.map((item: any) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.name} x{item.quantity}</span>
                          <span>¥{item.price * item.quantity}</span>
                        </div>
                      ))}
                      <div className="flex justify-between font-medium pt-1 border-t border-gray-700">
                        <span>总计</span>
                        <span>¥{getOrderTotal(order)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        预计送达: {new Date(order.estimatedDelivery).toLocaleString()}
                      </span>
                      {order.assignedDriver && (
                        <span className="flex items-center gap-1">
                          <Truck className="h-3 w-3" />
                          配送员: {order.assignedDriver.name}
                        </span>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedOrder(order)}
                    >
                      详情
                    </Button>
                    {order.status === 'ready' && (
                      <Button 
                        size="sm"
                        className="bg-cyan-600 hover:bg-cyan-700"
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsAssigningDriver(true);
                        }}
                      >
                        分配配送员
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 配送员 */}
          <TabsContent value="drivers" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOCK_DATA.availableDrivers.map((driver) => (
                <Card key={driver.id} className="bg-gray-900 border-gray-700 border">
                  <CardHeader>
                    <div className="flex justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Avatar>
                          <AvatarImage src={driver.avatar} />
                          <AvatarFallback>{driver.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <span>{driver.name}</span>
                      </CardTitle>
                      <Badge variant="outline" className={
                        driver.status === 'available' ? 'bg-green-900 text-green-300' :
                        driver.status === 'busy' ? 'bg-yellow-900 text-yellow-300' :
                        'bg-gray-900 text-gray-300'
                      }>
                        {driver.status === 'available' ? '空闲' : driver.status === 'busy' ? '忙碌' : '离线'}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      ID: {driver.id} · 评分: {driver.rating}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      <p className="flex items-center gap-1 mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>位置: {driver.location}</span>
                      </p>
                      {driver.currentOrder && (
                        <p className="flex items-center gap-1">
                          <Package className="h-4 w-4" />
                          <span>当前订单: {driver.currentOrder}</span>
                        </p>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full bg-cyan-600 hover:bg-cyan-700"
                      onClick={() => setSelectedDriver(driver)}
                    >
                      查看详情
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* 数据分析 */}
          <TabsContent value="analytics" className="space-y-4">
            <Card className="bg-gray-900 border-cyan-500 border">
              <CardHeader>
                <CardTitle>送餐数据分析</CardTitle>
                <CardDescription className="text-gray-400">
                  总体送餐数据和趋势
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-cyan-400">{MOCK_DATA.deliveryStats.totalDeliveries}</p>
                    <p className="text-sm text-gray-400">总送餐数</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-400">{MOCK_DATA.deliveryStats.onTimeRate}%</p>
                    <p className="text-sm text-gray-400">准时率</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">{MOCK_DATA.deliveryStats.averageDeliveryTime}分钟</p>
                    <p className="text-sm text-gray-400">平均送达时间</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-400">{MOCK_DATA.deliveryStats.customerSatisfaction}</p>
                    <p className="text-sm text-gray-400">客户满意度</p>
                  </div>
                </div>
                
                <div className="h-64 bg-gray-800 rounded-lg flex items-end justify-between gap-2 p-4">
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '60%' }}></div>
                    </div>
                    <p className="mt-2">周一</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '45%' }}></div>
                    </div>
                    <p className="mt-2">周二</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '70%' }}></div>
                    </div>
                    <p className="mt-2">周三</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '55%' }}></div>
                    </div>
                    <p className="mt-2">周四</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '80%' }}></div>
                    </div>
                    <p className="mt-2">周五</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '95%' }}></div>
                    </div>
                    <p className="mt-2">周六</p>
                  </div>
                  <div className="text-center text-xs text-gray-400">
                    <div className="h-full flex flex-col justify-end">
                      <div className="bg-cyan-600 w-12" style={{ height: '75%' }}></div>
                    </div>
                    <p className="mt-2">周日</p>
                  </div>
                </div>
                <p className="text-center text-sm text-gray-400 mt-2">每周订单量</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 返回按钮 */}
        <div className="mt-6">
          <Button 
            variant="outline" 
            className="border-gray-700 text-gray-400 hover:bg-gray-800"
            onClick={() => onNavigate('game')}
          >
            返回游戏
          </Button>
        </div>

        {/* 订单详情对话框 */}
        <Dialog open={!!selectedOrder && !isAssigningDriver} onOpenChange={(open) => !open && setSelectedOrder(null)}>
          <DialogContent className="bg-gray-900 text-white border-cyan-500">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                <span>订单详情 - {selectedOrder?.id}</span>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                下单时间: {selectedOrder && new Date(selectedOrder.createdAt).toLocaleString()}
              </DialogDescription>
            </DialogHeader>
            
            {selectedOrder && (
              <>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">客户信息</h3>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={selectedOrder.customer.avatar} />
                        <AvatarFallback>{selectedOrder.customer.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{selectedOrder.customer.name}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {selectedOrder.customer.address}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">订单状态</h3>
                    <Badge variant="outline" className={getStatusColor(selectedOrder.status)}>
                      {getStatusText(selectedOrder.status)}
                    </Badge>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">订单内容</h3>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          {selectedOrder.items.map((item: any) => (
                            <div key={item.id} className="flex justify-between">
                              <span>{item.name} x{item.quantity}</span>
                              <span>¥{item.price * item.quantity}</span>
                            </div>
                          ))}
                          <div className="flex justify-between font-medium pt-2 border-t border-gray-700">
                            <span>总计</span>
                            <span>¥{getOrderTotal(selectedOrder)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">配送信息</h3>
                    <div className="space-y-2">
                      <p className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4" />
                        预计送达: {new Date(selectedOrder.estimatedDelivery).toLocaleString()}
                      </p>
                      
                      {selectedOrder.assignedDriver ? (
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={selectedOrder.assignedDriver.avatar} />
                            <AvatarFallback>{selectedOrder.assignedDriver.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{selectedOrder.assignedDriver.name}</p>
                            <p className="text-xs text-gray-400">评分: {selectedOrder.assignedDriver.rating}</p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-yellow-400">尚未分配配送员</p>
                      )}
                      
                      {selectedOrder.deliveredAt && (
                        <p className="flex items-center gap-2 text-sm text-green-400">
                          <CheckCircle className="h-4 w-4" />
                          已送达: {new Date(selectedOrder.deliveredAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                <DialogFooter>
                  {selectedOrder.status === 'ready' && (
                    <Button 
                      className="bg-cyan-600 hover:bg-cyan-700"
                      onClick={() => {
                        setIsAssigningDriver(true);
                      }}
                    >
                      分配配送员
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedOrder(null)}
                  >
                    关闭
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* 分配配送员对话框 */}
        <Dialog open={!!selectedOrder && isAssigningDriver} onOpenChange={(open) => !open && setIsAssigningDriver(false)}>
          <DialogContent className="bg-gray-900 text-white border-cyan-500">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                <span>分配配送员 - {selectedOrder?.id}</span>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                为订单选择一名可用的配送员
              </DialogDescription>
            </DialogHeader>
            
            {selectedOrder && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {MOCK_DATA.availableDrivers
                    .filter(driver => driver.status === 'available')
                    .map((driver) => (
                      <Card 
                        key={driver.id} 
                        className={`bg-gray-800 border-gray-700 cursor-pointer transition-all ${
                          selectedDriver?.id === driver.id ? 'border-cyan-500 border-2' : ''
                        }`}
                        onClick={() => setSelectedDriver(driver)}
                      >
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={driver.avatar} />
                              <AvatarFallback>{driver.name.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{driver.name}</p>
                              <p className="text-xs text-gray-400">评分: {driver.rating} · 位置: {driver.location}</p>
                            </div>
                          </div>
                          {selectedDriver?.id === driver.id && (
                            <CheckCircle className="h-5 w-5 text-cyan-400" />
                          )}
                        </CardContent>
                      </Card>
                    ))}
                </div>
                
                {MOCK_DATA.availableDrivers.filter(driver => driver.status === 'available').length === 0 && (
                  <div className="text-center text-yellow-400 py-4">
                    <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                    <p>当前没有可用的配送员</p>
                  </div>
                )}
              </div>
            )}
            
            <DialogFooter>
              <Button 
                className="bg-cyan-600 hover:bg-cyan-700"
                disabled={!selectedDriver}
                onClick={() => selectedOrder && selectedDriver && assignDriver(selectedOrder.id, selectedDriver.id)}
              >
                确认分配
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsAssigningDriver(false);
                  setSelectedDriver(null);
                }}
              >
                取消
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* 配送员详情对话框 */}
        <Dialog open={!!selectedDriver && !isAssigningDriver} onOpenChange={(open) => !open && setSelectedDriver(null)}>
          <DialogContent className="bg-gray-900 text-white border-cyan-500">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>配送员详情 - {selectedDriver?.name}</span>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                ID: {selectedDriver?.id} · 评分: {selectedDriver?.rating}
              </DialogDescription>
            </DialogHeader>
            
            {selectedDriver && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedDriver.avatar} />
                    <AvatarFallback>{selectedDriver.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <Badge variant="outline" className={
                      selectedDriver.status === 'available' ? 'bg-green-900 text-green-300' :
                      selectedDriver.status === 'busy' ? 'bg-yellow-900 text-yellow-300' :
                      'bg-gray-900 text-gray-300'
                    }>
                      {selectedDriver.status === 'available' ? '空闲' : selectedDriver.status === 'busy' ? '忙碌' : '离线'}
                    </Badge>
                    <p className="text-sm mt-1">位置: {selectedDriver.location}</p>
                  </div>
                </div>
                
                {selectedDriver.currentOrder && (
                  <div>
                    <h3 className="text-sm font-medium mb-2">当前订单</h3>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <p className="font-medium">{selectedDriver.currentOrder}</p>
                        <p className="text-xs text-gray-400">正在配送中</p>
                      </CardContent>
                    </Card>
                  </div>
                )}
                
                <div>
                  <h3 className="text-sm font-medium mb-2">历史数据</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-3 text-center">
                        <p className="text-xl font-bold text-cyan-400">98%</p>
                        <p className="text-xs text-gray-400">准时率</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-3 text-center">
                        <p className="text-xl font-bold text-cyan-400">127</p>
                        <p className="text-xs text-gray-400">完成订单</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-3 text-center">
                        <p className="text-xl font-bold text-cyan-400">24分钟</p>
                        <p className="text-xs text-gray-400">平均送达</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}
            
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setSelectedDriver(null)}
              >
                关闭
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* MCP服务器管理对话框 */}
        <Dialog open={showMCPManager} onOpenChange={setShowMCPManager}>
          <DialogContent className="bg-gray-900 text-white border-cyan-500 max-w-4xl max-h-[90vh] overflow-hidden p-0">
            <MCPManagerUI />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
