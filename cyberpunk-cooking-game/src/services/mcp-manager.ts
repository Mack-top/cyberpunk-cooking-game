/**
 * MCP (Model Context Protocol) 服务器管理器
 * 用于管理多个MCP服务器的连接和使用
 */

export interface MCPServer {
  id: string;
  name: string;
  url: string;
  status: 'connected' | 'disconnected' | 'connecting' | 'error';
  tools: MCPTool[];
  resources: MCPResource[];
  error?: string;
}

export interface MCPTool {
  id: string;
  name: string;
  description: string;
  inputSchema: any;
}

export interface MCPResource {
  id: string;
  name: string;
  description: string;
  uri: string;
}

class MCPManager {
  private servers: Map<string, MCPServer> = new Map();
  private listeners: Set<(servers: MCPServer[]) => void> = new Set();

  // 获取所有已连接的MCP服务器
  getServers(): MCPServer[] {
    return Array.from(this.servers.values());
  }

  // 获取特定的MCP服务器
  getServer(id: string): MCPServer | undefined {
    return this.servers.get(id);
  }

  // 连接到新的MCP服务器
  async connectServer(url: string, name?: string): Promise<MCPServer> {
    try {
      // 检查是否已经存在相同URL的服务器
      const existingServer = Array.from(this.servers.values()).find(s => s.url === url);
      if (existingServer) {
        // 如果存在但状态是断开或错误，则尝试重新连接
        if (existingServer.status === 'disconnected' || existingServer.status === 'error') {
          existingServer.status = 'connecting';
          this.notifyListeners();
          
          // 模拟连接过程
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // 更新服务器信息
          const serverInfo = await this.fetchServerInfo(url);
          existingServer.status = 'connected';
          existingServer.tools = serverInfo.tools || [];
          existingServer.resources = serverInfo.resources || [];
          existingServer.error = undefined;
          
          this.notifyListeners();
          return existingServer;
        }
        
        // 如果已经连接或正在连接，则直接返回
        return existingServer;
      }
      
      // 更新状态为连接中
      const tempId = `mcp-${Date.now()}`;
      const tempServer: MCPServer = {
        id: tempId,
        name: name || `MCP服务器 ${this.servers.size + 1}`,
        url,
        status: 'connecting',
        tools: [],
        resources: []
      };
      
      this.servers.set(tempId, tempServer);
      this.notifyListeners();

      // 模拟连接过程
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 假设连接成功，获取服务器信息
      const serverInfo = await this.fetchServerInfo(url);
      
      // 更新服务器信息
      const server: MCPServer = {
        ...tempServer,
        id: serverInfo.id || tempId,
        name: name || serverInfo.name || tempServer.name,
        status: 'connected',
        tools: serverInfo.tools || [],
        resources: serverInfo.resources || []
      };
      
      // 如果ID变了，需要删除旧的并添加新的
      if (server.id !== tempId) {
        this.servers.delete(tempId);
      }
      this.servers.set(server.id, server);
      this.notifyListeners();
      
      return server;
    } catch (error) {
      const errorServer: MCPServer = {
        id: `mcp-${Date.now()}`,
        name: name || `MCP服务器 ${this.servers.size + 1}`,
        url,
        status: 'error',
        tools: [],
        resources: [],
        error: error instanceof Error ? error.message : '连接失败'
      };
      
      this.servers.set(errorServer.id, errorServer);
      this.notifyListeners();
      throw error;
    }
  }

  // 批量连接MCP服务器
  async batchConnectServers(servers: {url: string, name: string}[]): Promise<MCPServer[]> {
    const results: MCPServer[] = [];
    const errors: Error[] = [];
    
    // 并行连接所有服务器
    const promises = servers.map(async (server) => {
      try {
        const result = await this.connectServer(server.url, server.name);
        results.push(result);
      } catch (error) {
        errors.push(error as Error);
      }
    });
    
    await Promise.all(promises);
    
    if (errors.length > 0) {
      console.warn(`批量连接过程中有${errors.length}个错误`);
    }
    
    return results;
  }

  // 断开与MCP服务器的连接
  disconnectServer(id: string): boolean {
    const server = this.servers.get(id);
    if (!server) return false;
    
    server.status = 'disconnected';
    this.notifyListeners();
    return true;
  }

  // 删除MCP服务器
  removeServer(id: string): boolean {
    const result = this.servers.delete(id);
    if (result) {
      this.notifyListeners();
    }
    return result;
  }

  // 使用MCP服务器的工具
  async useTool(serverId: string, toolId: string, args: any): Promise<any> {
    const server = this.servers.get(serverId);
    if (!server) throw new Error(`找不到ID为${serverId}的MCP服务器`);
    if (server.status !== 'connected') throw new Error(`MCP服务器"${server.name}"未连接`);
    
    const tool = server.tools.find(t => t.id === toolId);
    if (!tool) throw new Error(`找不到ID为${toolId}的工具`);
    
    // 模拟工具调用
    console.log(`调用MCP服务器"${server.name}"的工具"${tool.name}"，参数:`, args);
    
    // 这里应该是实际的API调用
    // 返回模拟数据
    return {
      success: true,
      result: `工具"${tool.name}"执行成功`,
      data: { timestamp: new Date().toISOString() }
    };
  }

  // 访问MCP服务器的资源
  async accessResource(serverId: string, uri: string): Promise<any> {
    const server = this.servers.get(serverId);
    if (!server) throw new Error(`找不到ID为${serverId}的MCP服务器`);
    if (server.status !== 'connected') throw new Error(`MCP服务器"${server.name}"未连接`);
    
    const resource = server.resources.find(r => r.uri === uri);
    if (!resource) throw new Error(`找不到URI为${uri}的资源`);
    
    // 模拟资源访问
    console.log(`访问MCP服务器"${server.name}"的资源"${resource.name}"`);
    
    // 这里应该是实际的API调用
    // 返回模拟数据
    return {
      success: true,
      data: {
        content: `资源"${resource.name}"的内容`,
        timestamp: new Date().toISOString()
      }
    };
  }

  // 添加状态变化监听器
  addListener(listener: (servers: MCPServer[]) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // 通知所有监听器
  private notifyListeners(): void {
    const servers = this.getServers();
    this.listeners.forEach(listener => listener(servers));
  }

  // 获取服务器信息（模拟）
  private async fetchServerInfo(url: string): Promise<any> {
    // 这里应该是实际的API调用
    // 返回模拟数据
    const serverTypes = [
      {
        id: 'langgraph-docs',
        name: 'LangGraph 文档服务器',
        tools: [
          { id: 'fetch-docs', name: '获取文档', description: '获取完整文档', inputSchema: {} },
          { id: 'search-docs', name: '搜索文档', description: '语义搜索文档内容', inputSchema: { query: 'string' } }
        ],
        resources: [
          { id: 'docs-index', name: '文档索引', description: '文档主索引', uri: '/docs/index' }
        ]
      },
      {
        id: 'local-filesystem',
        name: '本地文件系统',
        tools: [
          { id: 'read-file', name: '读取文件', description: '读取文件内容', inputSchema: { path: 'string' } },
          { id: 'write-file', name: '写入文件', description: '写入文件内容', inputSchema: { path: 'string', content: 'string' } }
        ],
        resources: [
          { id: 'file-list', name: '文件列表', description: '可访问文件列表', uri: '/files/list' }
        ]
      },
      {
        id: 'image-processor',
        name: '图像处理器',
        tools: [
          { id: 'analyze-image', name: '分析图像', description: '分析图像内容', inputSchema: { imageUrl: 'string' } },
          { id: 'generate-image', name: '生成图像', description: '基于提示生成图像', inputSchema: { prompt: 'string', style: 'string' } }
        ],
        resources: [
          { id: 'style-list', name: '风格列表', description: '可用的图像风格', uri: '/styles/list' }
        ]
      },
      {
        id: 'delivery-system',
        name: '送餐系统',
        tools: [
          { id: 'track-order', name: '跟踪订单', description: '获取订单状态', inputSchema: { orderId: 'string' } },
          { id: 'create-order', name: '创建订单', description: '创建新订单', inputSchema: { items: 'array', address: 'string' } },
          { id: 'assign-driver', name: '分配配送员', description: '为订单分配配送员', inputSchema: { orderId: 'string', driverId: 'string' } }
        ],
        resources: [
          { id: 'active-orders', name: '活跃订单', description: '当前活跃订单列表', uri: '/orders/active' },
          { id: 'available-drivers', name: '可用配送员', description: '当前可用配送员列表', uri: '/drivers/available' }
        ]
      },
      {
        id: 'weather-service',
        name: '天气服务',
        tools: [
          { id: 'get-forecast', name: '获取天气预报', description: '获取指定城市的天气预报', inputSchema: { city: 'string', days: 'number' } }
        ],
        resources: [
          { id: 'supported-cities', name: '支持的城市', description: '支持天气预报的城市列表', uri: '/cities/supported' }
        ]
      },
      {
        id: 'chat-system',
        name: '夜城聊天室',
        tools: [
          { id: 'send-message', name: '发送消息', description: '向聊天室发送消息', inputSchema: { room: 'string', message: 'string' } },
          { id: 'join-room', name: '加入聊天室', description: '加入指定的聊天室', inputSchema: { room: 'string' } }
        ],
        resources: [
          { id: 'active-rooms', name: '活跃聊天室', description: '当前活跃的聊天室列表', uri: '/rooms/active' }
        ]
      },
      {
        id: 'payment-system',
        name: '充值系统',
        tools: [
          { id: 'process-payment', name: '处理支付', description: '处理用户支付请求', inputSchema: { amount: 'number', method: 'string' } },
          { id: 'check-balance', name: '查询余额', description: '查询用户账户余额', inputSchema: { userId: 'string' } }
        ],
        resources: [
          { id: 'payment-methods', name: '支付方式', description: '可用的支付方式列表', uri: '/payment/methods' }
        ]
      },
      {
        id: 'events-system',
        name: '活动系统',
        tools: [
          { id: 'create-event', name: '创建活动', description: '创建新的游戏活动', inputSchema: { name: 'string', startTime: 'string', endTime: 'string' } },
          { id: 'join-event', name: '参加活动', description: '让用户参加指定活动', inputSchema: { eventId: 'string', userId: 'string' } }
        ],
        resources: [
          { id: 'active-events', name: '活跃活动', description: '当前活跃的活动列表', uri: '/events/active' }
        ]
      },
      {
        id: 'skills-system',
        name: '人物技能系统',
        tools: [
          { id: 'learn-skill', name: '学习技能', description: '学习新的角色技能', inputSchema: { skillId: 'string', level: 'number' } },
          { id: 'use-skill', name: '使用技能', description: '使用角色已有技能', inputSchema: { skillId: 'string', target: 'string' } }
        ],
        resources: [
          { id: 'available-skills', name: '可用技能', description: '可学习的技能列表', uri: '/skills/available' }
        ]
      },
      {
        id: 'blackmarket-system',
        name: '黑市系统',
        tools: [
          { id: 'list-items', name: '列出物品', description: '列出黑市可用物品', inputSchema: { category: 'string' } },
          { id: 'purchase-item', name: '购买物品', description: '从黑市购买物品', inputSchema: { itemId: 'string', quantity: 'number' } }
        ],
        resources: [
          { id: 'market-categories', name: '市场分类', description: '黑市物品分类列表', uri: '/market/categories' }
        ]
      },
      {
        id: 'pricing-system',
        name: '动态价格系统',
        tools: [
          { id: 'get-price', name: '获取价格', description: '获取物品当前价格', inputSchema: { itemId: 'string' } },
          { id: 'predict-price', name: '预测价格', description: '预测物品未来价格趋势', inputSchema: { itemId: 'string', days: 'number' } }
        ],
        resources: [
          { id: 'price-history', name: '价格历史', description: '物品价格历史数据', uri: '/pricing/history' }
        ]
      }
    ];

    // 根据URL选择合适的服务器类型
    if (url.includes('delivery')) {
      return serverTypes.find(s => s.id === 'delivery-system') || serverTypes[3];
    } else if (url.includes('chat')) {
      return serverTypes.find(s => s.id === 'chat-system') || serverTypes[5];
    } else if (url.includes('payment')) {
      return serverTypes.find(s => s.id === 'payment-system') || serverTypes[6];
    } else if (url.includes('events')) {
      return serverTypes.find(s => s.id === 'events-system') || serverTypes[7];
    } else if (url.includes('skills')) {
      return serverTypes.find(s => s.id === 'skills-system') || serverTypes[8];
    } else if (url.includes('blackmarket')) {
      return serverTypes.find(s => s.id === 'blackmarket-system') || serverTypes[9];
    } else if (url.includes('pricing')) {
      return serverTypes.find(s => s.id === 'pricing-system') || serverTypes[10];
    } else if (url.includes('weather')) {
      return serverTypes.find(s => s.id === 'weather-service') || serverTypes[4];
    } else if (url.includes('files')) {
      return serverTypes.find(s => s.id === 'local-filesystem') || serverTypes[1];
    } else if (url.includes('image')) {
      return serverTypes.find(s => s.id === 'image-processor') || serverTypes[2];
    } else {
      // 随机选择一个服务器类型
      const randomIndex = Math.floor(Math.random() * serverTypes.length);
      return serverTypes[randomIndex];
    }
  }
}

// 导出单例实例
export const mcpManager = new MCPManager();