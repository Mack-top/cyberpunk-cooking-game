import { useState, useEffect } from 'react';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { ScrollArea } from "../../components/ui/scroll-area";
import { AlertCircle, CheckCircle, Loader2, Server, Wrench, Database, Plus, X, RefreshCw, Download, Upload, List } from "lucide-react";
import { MCPServer, mcpManager } from "../../services/mcp-manager";

/**
 * MCP服务器管理UI组件
 * 
 * 端口配置说明：
 * - 前端服务运行在端口 8001 上
 * - 后端服务运行在端口 9002 上（原计划是9001，但如果9001被占用，则使用9002）
 * 
 * 启动顺序：
 * 1. 启动前端服务：cd cyberpunk-cooking-game && npm run dev
 * 2. 启动后端服务：cd cyberpunk-cooking-game/server && npm run start
 * 
 * 如果遇到端口冲突：
 * 1. 使用 netstat -ano | findstr "端口号" 查找占用端口的进程
 * 2. 使用 taskkill /F /PID 进程ID 结束占用端口的进程
 * 3. 或者修改服务器端口配置（game-server.js中的PORT变量）
 */

/**
 * MCP服务器管理UI组件
 * 
 * 端口配置说明：
 * - 前端服务运行在端口 8001 上
 * - 后端服务运行在端口 9001 上（如果9001被占用，会自动尝试9002, 9003, 9004）
 * 
 * 启动顺序：
 * 1. 启动前端服务：cd cyberpunk-cooking-game && npm run dev
 *    确保前端在端口8001上运行
 * 2. 启动后端服务：cd cyberpunk-cooking-game/server && npm run start
 *    服务器会自动尝试在端口9001上启动，如果被占用会尝试其他端口
 * 
 * 如果遇到端口冲突：
 * - Windows: 使用 netstat -ano | findstr "端口号" 查找占用端口的进程
 *   然后使用 taskkill /F /PID 进程ID 结束占用端口的进程
 * - Mac/Linux: 使用 lsof -i :端口号 查找占用端口的进程
 *   然后使用 kill -9 进程ID 结束占用端口的进程
 */

/**
 * MCP服务器管理UI组件
 * 
 * 端口配置说明：
 * - 前端服务运行在端口 8001 上
 * - 后端服务运行在端口 9001 上
 * 
 * 启动顺序：
 * 1. 使用启动脚本 start-game.ps1 一键启动游戏
 *    脚本会自动杀死占用端口的进程，并启动前端和后端服务
 * 
 * 如果遇到端口冲突：
 * - Windows: 使用 netstat -ano | findstr "端口号" 查找占用端口的进程
 *   然后使用 taskkill /F /PID 进程ID 结束占用端口的进程
 * - Mac/Linux: 使用 lsof -i :端口号 查找占用端口的进程
 *   然后使用 kill -9 进程ID 结束占用端口的进程
 */

// 使用固定的服务器端口
const SERVER_PORT = 9001;

// 预设MCP服务器列表
const PRESET_SERVERS = [
  { name: "送餐系统", url: `http://localhost:${SERVER_PORT}/api/orders` },
  { name: "夜城聊天室", url: `http://localhost:${SERVER_PORT}/api/chat/channels` },
  { name: "充值系统", url: `http://localhost:${SERVER_PORT}/api/recharge/packages` },
  { name: "活动系统", url: `http://localhost:${SERVER_PORT}/api/events/active` },
  { name: "人物技能系统", url: `http://localhost:${SERVER_PORT}/api/skills` },
  { name: "黑市系统", url: `http://localhost:${SERVER_PORT}/api/black-market/inventory` },
  { name: "动态价格系统", url: `http://localhost:${SERVER_PORT}/api/prices` },
  { name: "战斗系统", url: `http://localhost:${SERVER_PORT}/api/combat` },
  { name: "商店系统", url: `http://localhost:${SERVER_PORT}/api/shops` },
  { name: "菜谱系统", url: `http://localhost:${SERVER_PORT}/api/recipes/cuisines` },
  { name: "世界系统", url: `http://localhost:${SERVER_PORT}/api/world/map` },
  { name: "库存系统", url: `http://localhost:${SERVER_PORT}/api/inventory` }
];

export function MCPManagerUI() {
  const [servers, setServers] = useState<MCPServer[]>([]);
  const [newServerUrl, setNewServerUrl] = useState('');
  const [newServerName, setNewServerName] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [selectedServer, setSelectedServer] = useState<MCPServer | null>(null);
  const [activeTab, setActiveTab] = useState<string>('tools');
  const [showPresets, setShowPresets] = useState(false);
  const [selectedPresets, setSelectedPresets] = useState<{[key: string]: boolean}>({});
  const [isBatchConnecting, setIsBatchConnecting] = useState(false);

  // 加载服务器列表
  useEffect(() => {
    const unsubscribe = mcpManager.addListener((updatedServers) => {
      setServers(updatedServers);
    });
    
    // 初始加载
    setServers(mcpManager.getServers());
    
    // 初始化预设选择状态
    const initialPresets = PRESET_SERVERS.reduce((acc, server) => {
      acc[server.url] = false;
      return acc;
    }, {} as {[key: string]: boolean});
    setSelectedPresets(initialPresets);
    
    return unsubscribe;
  }, []);

  // 连接新服务器
  const handleConnect = async () => {
    if (!newServerUrl) return;
    
    setIsConnecting(true);
    setConnectionError(null);
    
    try {
      await mcpManager.connectServer(newServerUrl, newServerName || undefined);
      setNewServerUrl('');
      setNewServerName('');
    } catch (error) {
      setConnectionError(error instanceof Error ? error.message : '连接失败');
    } finally {
      setIsConnecting(false);
    }
  };
  
  // 批量连接预设服务器
  const handleBatchConnect = async () => {
    const selectedServers = PRESET_SERVERS.filter(server => selectedPresets[server.url]);
    if (selectedServers.length === 0) return;
    
    setIsBatchConnecting(true);
    
    try {
      // 使用批量连接方法
      await mcpManager.batchConnectServers(selectedServers);
      
      // 重置选择状态
      const resetPresets = PRESET_SERVERS.reduce((acc, server) => {
        acc[server.url] = false;
        return acc;
      }, {} as {[key: string]: boolean});
      setSelectedPresets(resetPresets);
      setShowPresets(false);
    } catch (error) {
      console.error("批量连接服务器时出错:", error);
    } finally {
      setIsBatchConnecting(false);
    }
  };
  
  // 切换预设服务器的选择状态
  const togglePresetSelection = (url: string) => {
    setSelectedPresets(prev => ({
      ...prev,
      [url]: !prev[url]
    }));
  };
  
  // 选择或取消选择所有预设服务器
  const toggleSelectAll = (selectAll: boolean) => {
    const newSelection = PRESET_SERVERS.reduce((acc, server) => {
      acc[server.url] = selectAll;
      return acc;
    }, {} as {[key: string]: boolean});
    setSelectedPresets(newSelection);
  };

  // 断开服务器连接
  const handleDisconnect = (serverId: string) => {
    mcpManager.disconnectServer(serverId);
  };

  // 删除服务器
  const handleRemove = (serverId: string) => {
    mcpManager.removeServer(serverId);
    if (selectedServer?.id === serverId) {
      setSelectedServer(null);
    }
  };

  // 查看服务器详情
  const handleViewDetails = (server: MCPServer) => {
    setSelectedServer(server);
    setActiveTab('tools');
  };

  // 获取状态图标
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'connecting':
        return <Loader2 className="h-4 w-4 text-yellow-500 animate-spin" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <X className="h-4 w-4 text-gray-500" />;
    }
  };

  // 获取状态文本
  const getStatusText = (status: string) => {
    switch (status) {
      case 'connected':
        return '已连接';
      case 'connecting':
        return '连接中';
      case 'error':
        return '连接错误';
      default:
        return '已断开';
    }
  };

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-900 text-green-300';
      case 'connecting':
        return 'bg-yellow-900 text-yellow-300';
      case 'error':
        return 'bg-red-900 text-red-300';
      default:
        return 'bg-gray-900 text-gray-300';
    }
  };

  return (
    <div className="p-4 bg-black bg-opacity-90 text-white min-h-screen">
      <div className="container mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-center mb-2 text-cyan-400 font-mono">MCP服务器管理</h1>
          <p className="text-center text-gray-400">连接和管理Model Context Protocol服务器</p>
        </header>

        {/* 添加新服务器 */}
        <div className="flex gap-4 mb-6">
          <Card className="flex-1 bg-gray-900 border-cyan-500 border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                <span>添加新MCP服务器</span>
              </CardTitle>
              <CardDescription className="text-gray-400">
                输入MCP服务器URL和名称（可选）来添加新服务器
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm mb-1 block">服务器URL</label>
                  <Input
                    placeholder="例如: http://localhost:8000"
                    value={newServerUrl}
                    onChange={(e) => setNewServerUrl(e.target.value)}
                    className="bg-gray-800 border-gray-700"
                  />
                </div>
                <div>
                  <label className="text-sm mb-1 block">服务器名称 (可选)</label>
                  <Input
                    placeholder="例如: 本地文件系统"
                    value={newServerName}
                    onChange={(e) => setNewServerName(e.target.value)}
                    className="bg-gray-800 border-gray-700"
                  />
                </div>
                {connectionError && (
                  <div className="text-red-400 text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    <span>{connectionError}</span>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleConnect} 
                disabled={!newServerUrl || isConnecting}
                className="w-full bg-cyan-600 hover:bg-cyan-700"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    连接中...
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    连接服务器
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
          
          <div className="flex flex-col w-64 gap-2">
            <Card className="bg-gray-900 border-purple-500 border">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2">
                  <List className="h-5 w-5 text-purple-400" />
                  <span>批量添加</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  一次添加多个预设服务器
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <p className="text-sm text-gray-300">
                  从预设列表中选择多个MCP服务器进行批量连接
                </p>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={() => setShowPresets(true)}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  <Download className="mr-2 h-4 w-4" />
                  选择预设服务器
                </Button>
              </CardFooter>
            </Card>
            
            <Card className="bg-gray-900 border-green-500 border">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5 text-green-400" />
                  <span>一键连接</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  连接所有游戏系统服务器
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-0">
                <Button 
                  onClick={() => {
                    setIsBatchConnecting(true);
                    mcpManager.batchConnectServers(PRESET_SERVERS)
                      .finally(() => setIsBatchConnecting(false));
                  }}
                  disabled={isBatchConnecting}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isBatchConnecting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      连接中...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      连接全部系统
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
        
        {/* 预设服务器对话框 */}
        <Dialog open={showPresets} onOpenChange={setShowPresets}>
          <DialogContent className="bg-gray-900 text-white border-purple-500 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <List className="h-5 w-5 text-purple-400" />
                <span>选择预设MCP服务器</span>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                选择要批量连接的MCP服务器
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-300">可用的预设服务器 ({PRESET_SERVERS.length})</p>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-purple-400 border-purple-500"
                    onClick={() => toggleSelectAll(true)}
                  >
                    全选
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-gray-400 border-gray-500"
                    onClick={() => toggleSelectAll(false)}
                  >
                    取消全选
                  </Button>
                </div>
              </div>
              
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-2">
                  {PRESET_SERVERS.map((server) => (
                    <div 
                      key={server.url}
                      className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                        selectedPresets[server.url] 
                          ? 'bg-purple-900/30 border-purple-500' 
                          : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                      }`}
                      onClick={() => togglePresetSelection(server.url)}
                    >
                      <div>
                        <p className="font-medium">{server.name}</p>
                        <p className="text-xs text-gray-400">{server.url}</p>
                      </div>
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                        selectedPresets[server.url] 
                          ? 'bg-purple-600 border-purple-400' 
                          : 'border-gray-500'
                      }`}>
                        {selectedPresets[server.url] && <CheckCircle className="w-4 h-4" />}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              <div className="flex justify-between items-center pt-2">
                <p className="text-sm text-purple-400">
                  已选择 {Object.values(selectedPresets).filter(Boolean).length} 个服务器
                </p>
              </div>
            </div>
            
            <DialogFooter>
              <Button 
                onClick={handleBatchConnect}
                disabled={Object.values(selectedPresets).filter(Boolean).length === 0 || isBatchConnecting}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isBatchConnecting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    连接中...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    批量连接
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowPresets(false)}
              >
                取消
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* 服务器列表 */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4 text-cyan-400">已连接的服务器</h2>
          {servers.length === 0 ? (
            <Card className="bg-gray-900 border-gray-700 border p-6 text-center text-gray-400">
              <p>暂无连接的MCP服务器</p>
              <p className="text-sm mt-2">添加一个服务器来开始使用MCP功能</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {servers.map((server) => (
                <Card key={server.id} className="bg-gray-900 border-gray-700 border">
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      <span className="truncate">{server.name}</span>
                      <Badge variant="outline" className={getStatusColor(server.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(server.status)}
                          <span>{getStatusText(server.status)}</span>
                        </span>
                      </Badge>
                    </CardTitle>
                    <CardDescription className="text-gray-400 truncate">{server.url}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm">
                      <span>工具: {server.tools.length}</span>
                      <span>资源: {server.resources.length}</span>
                    </div>
                    {server.error && (
                      <p className="mt-2 text-red-400 text-sm">{server.error}</p>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewDetails(server)}
                      disabled={server.status === 'connecting'}
                    >
                      详情
                    </Button>
                    <div className="flex gap-2">
                      {server.status === 'connected' ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDisconnect(server.id)}
                          className="border-yellow-600 text-yellow-400 hover:bg-yellow-900/20"
                        >
                          断开
                        </Button>
                      ) : server.status === 'disconnected' || server.status === 'error' ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => mcpManager.connectServer(server.url, server.name)}
                          className="border-green-600 text-green-400 hover:bg-green-900/20"
                        >
                          <RefreshCw className="h-4 w-4 mr-1" />
                          重连
                        </Button>
                      ) : null}
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleRemove(server.id)}
                        className="border-red-600 text-red-400 hover:bg-red-900/20"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* 服务器详情对话框 */}
        <Dialog open={!!selectedServer} onOpenChange={(open) => !open && setSelectedServer(null)}>
          <DialogContent className="bg-gray-900 text-white border-cyan-500 max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                <span>{selectedServer?.name}</span>
                <Badge variant="outline" className={selectedServer ? getStatusColor(selectedServer.status) : ''}>
                  {selectedServer && (
                    <span className="flex items-center gap-1">
                      {getStatusIcon(selectedServer.status)}
                      <span>{getStatusText(selectedServer.status)}</span>
                    </span>
                  )}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {selectedServer?.url}
              </DialogDescription>
            </DialogHeader>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
              <TabsList className="grid grid-cols-2 mb-4 bg-gray-800">
                <TabsTrigger value="tools" className="data-[state=active]:bg-cyan-900">
                  <Wrench className="h-4 w-4 mr-2" />
                  工具 ({selectedServer?.tools.length || 0})
                </TabsTrigger>
                <TabsTrigger value="resources" className="data-[state=active]:bg-cyan-900">
                  <Database className="h-4 w-4 mr-2" />
                  资源 ({selectedServer?.resources.length || 0})
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="tools" className="flex-1 overflow-hidden">
                <ScrollArea className="h-[50vh]">
                  {selectedServer?.tools.length === 0 ? (
                    <div className="text-center text-gray-400 py-8">
                      <p>该服务器没有提供工具</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedServer?.tools.map((tool) => (
                        <Card key={tool.id} className="bg-gray-800 border-gray-700">
                          <CardHeader>
                            <CardTitle className="text-lg">{tool.name}</CardTitle>
                            <CardDescription className="text-gray-400">
                              {tool.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="text-sm">
                              <p className="font-medium mb-1">输入参数:</p>
                              <pre className="bg-gray-900 p-2 rounded overflow-x-auto">
                                {JSON.stringify(tool.inputSchema, null, 2)}
                              </pre>
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button 
                              size="sm" 
                              className="bg-cyan-600 hover:bg-cyan-700"
                              disabled={selectedServer?.status !== 'connected'}
                            >
                              使用工具
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="resources" className="flex-1 overflow-hidden">
                <ScrollArea className="h-[50vh]">
                  {selectedServer?.resources.length === 0 ? (
                    <div className="text-center text-gray-400 py-8">
                      <p>该服务器没有提供资源</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedServer?.resources.map((resource) => (
                        <Card key={resource.id} className="bg-gray-800 border-gray-700">
                          <CardHeader>
                            <CardTitle className="text-lg">{resource.name}</CardTitle>
                            <CardDescription className="text-gray-400">
                              {resource.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="text-sm">
                              <p className="font-medium mb-1">资源URI:</p>
                              <code className="bg-gray-900 p-2 rounded block overflow-x-auto">
                                {resource.uri}
                              </code>
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button 
                              size="sm" 
                              className="bg-cyan-600 hover:bg-cyan-700"
                              disabled={selectedServer?.status !== 'connected'}
                            >
                              访问资源
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </TabsContent>
            </Tabs>
            
            <DialogFooter className="flex justify-between">
              <div className="flex gap-2">
                {selectedServer?.status === 'connected' ? (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => selectedServer && handleDisconnect(selectedServer.id)}
                    className="border-yellow-600 text-yellow-400 hover:bg-yellow-900/20"
                  >
                    断开连接
                  </Button>
                ) : selectedServer?.status === 'disconnected' || selectedServer?.status === 'error' ? (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => selectedServer && mcpManager.connectServer(selectedServer.url, selectedServer.name)}
                    className="border-green-600 text-green-400 hover:bg-green-900/20"
                  >
                    <RefreshCw className="h-4 w-4 mr-1" />
                    重新连接
                  </Button>
                ) : null}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => selectedServer && handleRemove(selectedServer.id)}
                  className="border-red-600 text-red-400 hover:bg-red-900/20"
                >
                  删除服务器
                </Button>
              </div>
              <Button 
                onClick={() => setSelectedServer(null)}
                className="bg-gray-700 hover:bg-gray-600"
              >
                关闭
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}