// 排行榜系统 - 多维度排名和实时更新
export interface PlayerStats {
  playerId: string;
  playerName: string;
  avatar: string;
  level: number;
  
  // 烹饪相关统计
  cooking: {
    totalDishes: number;
    perfectDishes: number;
    averageQuality: number;
    bestQuality: number;
    recipesUnlocked: number;
    cookingScore: number;
  };
  
  // 配送相关统计
  delivery: {
    totalDeliveries: number;
    successfulDeliveries: number;
    averageTime: number;
    bestTime: number;
    totalDistance: number;
    deliveryScore: number;
  };
  
  // 势力相关统计
  faction: {
    totalReputation: number;
    highestReputation: number;
    missionsCompleted: number;
    factionsJoined: number;
    factionScore: number;
  };
  
  // 综合统计
  overall: {
    totalCredits: number;
    totalExperience: number;
    achievementsUnlocked: number;
    playTime: number; // 分钟
    overallScore: number;
  };
  
  // 时间戳
  lastUpdated: Date;
  joinDate: Date;
}

export interface LeaderboardEntry {
  rank: number;
  playerId: string;
  playerName: string;
  avatar: string;
  score: number;
  change: number; // 排名变化
  badge?: string; // 特殊徽章
  stats: any; // 相关统计数据
}

export interface LeaderboardConfig {
  type: 'cooking' | 'delivery' | 'faction' | 'overall' | 'weekly' | 'monthly';
  timeframe: 'all-time' | 'weekly' | 'monthly' | 'daily';
  limit: number;
  updateInterval: number; // 毫秒
}

export class LeaderboardManager {
  private playerStats: Map<string, PlayerStats>;
  private leaderboards: Map<string, LeaderboardEntry[]>;
  private updateCallbacks: Map<string, Function[]>;
  private lastUpdate: Map<string, Date>;

  constructor() {
    this.playerStats = new Map();
    this.leaderboards = new Map();
    this.updateCallbacks = new Map();
    this.lastUpdate = new Map();
    this.initializeLeaderboards();
    this.generateMockData();
  }

  private initializeLeaderboards() {
    const leaderboardTypes = [
      'cooking-all-time',
      'cooking-weekly',
      'cooking-monthly',
      'delivery-all-time',
      'delivery-weekly',
      'delivery-monthly',
      'faction-all-time',
      'faction-weekly',
      'faction-monthly',
      'overall-all-time',
      'overall-weekly',
      'overall-monthly'
    ];

    leaderboardTypes.forEach(type => {
      this.leaderboards.set(type, []);
      this.updateCallbacks.set(type, []);
      this.lastUpdate.set(type, new Date());
    });
  }

  private generateMockData() {
    // 生成模拟玩家数据
    const mockPlayers = [
      { id: 'player_1', name: '量子厨神', avatar: '👨‍🍳' },
      { id: 'player_2', name: '霓虹配送王', avatar: '🏍️' },
      { id: 'player_3', name: '赛博美食家', avatar: '🍜' },
      { id: 'player_4', name: '暗影行者', avatar: '🕶️' },
      { id: 'player_5', name: '钢铁厨师', avatar: '🤖' },
      { id: 'player_6', name: '数据烹饪师', avatar: '💾' },
      { id: 'player_7', name: '光速配送员', avatar: '⚡' },
      { id: 'player_8', name: '味觉黑客', avatar: '🔬' },
      { id: 'player_9', name: '势力大师', avatar: '👑' },
      { id: 'player_10', name: '完美主义者', avatar: '⭐' }
    ];

    mockPlayers.forEach((player, index) => {
      const stats: PlayerStats = {
        playerId: player.id,
        playerName: player.name,
        avatar: player.avatar,
        level: Math.floor(Math.random() * 50) + 1,
        
        cooking: {
          totalDishes: Math.floor(Math.random() * 1000) + 100,
          perfectDishes: Math.floor(Math.random() * 100) + 10,
          averageQuality: Math.random() * 40 + 60, // 60-100
          bestQuality: Math.random() * 20 + 80, // 80-100
          recipesUnlocked: Math.floor(Math.random() * 50) + 10,
          cookingScore: 0
        },
        
        delivery: {
          totalDeliveries: Math.floor(Math.random() * 500) + 50,
          successfulDeliveries: Math.floor(Math.random() * 450) + 45,
          averageTime: Math.random() * 10 + 15, // 15-25分钟
          bestTime: Math.random() * 5 + 8, // 8-13分钟
          totalDistance: Math.random() * 10000 + 1000, // 公里
          deliveryScore: 0
        },
        
        faction: {
          totalReputation: Math.floor(Math.random() * 500) + 100,
          highestReputation: Math.floor(Math.random() * 100) + 50,
          missionsCompleted: Math.floor(Math.random() * 100) + 20,
          factionsJoined: Math.floor(Math.random() * 5) + 1,
          factionScore: 0
        },
        
        overall: {
          totalCredits: Math.floor(Math.random() * 100000) + 10000,
          totalExperience: Math.floor(Math.random() * 50000) + 5000,
          achievementsUnlocked: Math.floor(Math.random() * 30) + 5,
          playTime: Math.floor(Math.random() * 10000) + 1000, // 分钟
          overallScore: 0
        },
        
        lastUpdated: new Date(),
        joinDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000) // 随机加入时间
      };

      // 计算各项得分
      this.calculateScores(stats);
      this.playerStats.set(player.id, stats);
    });

    // 更新所有排行榜
    this.updateAllLeaderboards();
  }

  private calculateScores(stats: PlayerStats) {
    // 烹饪得分计算
    stats.cooking.cookingScore = 
      stats.cooking.totalDishes * 10 +
      stats.cooking.perfectDishes * 50 +
      stats.cooking.averageQuality * 20 +
      stats.cooking.recipesUnlocked * 30;

    // 配送得分计算
    const successRate = stats.delivery.successfulDeliveries / stats.delivery.totalDeliveries;
    const timeBonus = Math.max(0, (30 - stats.delivery.averageTime) * 10);
    stats.delivery.deliveryScore = 
      stats.delivery.totalDeliveries * 15 +
      successRate * 1000 +
      timeBonus +
      stats.delivery.totalDistance * 2;

    // 势力得分计算
    stats.faction.factionScore = 
      stats.faction.totalReputation * 5 +
      stats.faction.missionsCompleted * 25 +
      stats.faction.factionsJoined * 100;

    // 综合得分计算
    stats.overall.overallScore = 
      stats.cooking.cookingScore * 0.3 +
      stats.delivery.deliveryScore * 0.3 +
      stats.faction.factionScore * 0.2 +
      stats.overall.achievementsUnlocked * 50 +
      stats.level * 100;
  }

  // 更新玩家统计
  updatePlayerStats(playerId: string, updates: Partial<PlayerStats>) {
    const currentStats = this.playerStats.get(playerId);
    if (!currentStats) return;

    // 深度合并更新
    const updatedStats = this.deepMerge(currentStats, updates);
    updatedStats.lastUpdated = new Date();
    
    // 重新计算得分
    this.calculateScores(updatedStats);
    
    this.playerStats.set(playerId, updatedStats);
    
    // 触发相关排行榜更新
    this.scheduleLeaderboardUpdate();
  }

  private deepMerge(target: any, source: any): any {
    const result = { ...target };
    
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = this.deepMerge(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    
    return result;
  }

  // 获取排行榜
  getLeaderboard(config: LeaderboardConfig): LeaderboardEntry[] {
    const key = `${config.type}-${config.timeframe}`;
    return this.leaderboards.get(key)?.slice(0, config.limit) || [];
  }

  // 获取玩家排名
  getPlayerRank(playerId: string, config: LeaderboardConfig): number {
    const leaderboard = this.getLeaderboard({ ...config, limit: 1000 });
    const index = leaderboard.findIndex(entry => entry.playerId === playerId);
    return index >= 0 ? index + 1 : -1;
  }

  // 更新所有排行榜
  private updateAllLeaderboards() {
    this.updateCookingLeaderboards();
    this.updateDeliveryLeaderboards();
    this.updateFactionLeaderboards();
    this.updateOverallLeaderboards();
  }

  private updateCookingLeaderboards() {
    const players = Array.from(this.playerStats.values());
    
    // 全时间烹饪排行榜
    const cookingAllTime = players
      .map(player => ({
        rank: 0,
        playerId: player.playerId,
        playerName: player.playerName,
        avatar: player.avatar,
        score: player.cooking.cookingScore,
        change: 0,
        badge: this.getCookingBadge(player.cooking),
        stats: {
          totalDishes: player.cooking.totalDishes,
          perfectDishes: player.cooking.perfectDishes,
          averageQuality: player.cooking.averageQuality.toFixed(1),
          recipesUnlocked: player.cooking.recipesUnlocked
        }
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));

    this.leaderboards.set('cooking-all-time', cookingAllTime);
    
    // 周度和月度排行榜（简化处理，实际应该基于时间过滤）
    this.leaderboards.set('cooking-weekly', [...cookingAllTime]);
    this.leaderboards.set('cooking-monthly', [...cookingAllTime]);
  }

  private updateDeliveryLeaderboards() {
    const players = Array.from(this.playerStats.values());
    
    const deliveryAllTime = players
      .map(player => ({
        rank: 0,
        playerId: player.playerId,
        playerName: player.playerName,
        avatar: player.avatar,
        score: player.delivery.deliveryScore,
        change: 0,
        badge: this.getDeliveryBadge(player.delivery),
        stats: {
          totalDeliveries: player.delivery.totalDeliveries,
          successRate: ((player.delivery.successfulDeliveries / player.delivery.totalDeliveries) * 100).toFixed(1) + '%',
          averageTime: player.delivery.averageTime.toFixed(1) + '分钟',
          totalDistance: player.delivery.totalDistance.toFixed(0) + '公里'
        }
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));

    this.leaderboards.set('delivery-all-time', deliveryAllTime);
    this.leaderboards.set('delivery-weekly', [...deliveryAllTime]);
    this.leaderboards.set('delivery-monthly', [...deliveryAllTime]);
  }

  private updateFactionLeaderboards() {
    const players = Array.from(this.playerStats.values());
    
    const factionAllTime = players
      .map(player => ({
        rank: 0,
        playerId: player.playerId,
        playerName: player.playerName,
        avatar: player.avatar,
        score: player.faction.factionScore,
        change: 0,
        badge: this.getFactionBadge(player.faction),
        stats: {
          totalReputation: player.faction.totalReputation,
          highestReputation: player.faction.highestReputation,
          missionsCompleted: player.faction.missionsCompleted,
          factionsJoined: player.faction.factionsJoined
        }
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));

    this.leaderboards.set('faction-all-time', factionAllTime);
    this.leaderboards.set('faction-weekly', [...factionAllTime]);
    this.leaderboards.set('faction-monthly', [...factionAllTime]);
  }

  private updateOverallLeaderboards() {
    const players = Array.from(this.playerStats.values());
    
    const overallAllTime = players
      .map(player => ({
        rank: 0,
        playerId: player.playerId,
        playerName: player.playerName,
        avatar: player.avatar,
        score: player.overall.overallScore,
        change: 0,
        badge: this.getOverallBadge(player),
        stats: {
          level: player.level,
          totalCredits: player.overall.totalCredits.toLocaleString(),
          totalExperience: player.overall.totalExperience.toLocaleString(),
          achievementsUnlocked: player.overall.achievementsUnlocked,
          playTime: Math.floor(player.overall.playTime / 60) + '小时'
        }
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));

    this.leaderboards.set('overall-all-time', overallAllTime);
    this.leaderboards.set('overall-weekly', [...overallAllTime]);
    this.leaderboards.set('overall-monthly', [...overallAllTime]);
  }

  private getCookingBadge(cooking: PlayerStats['cooking']): string {
    if (cooking.perfectDishes >= 100) return '🏆';
    if (cooking.averageQuality >= 90) return '⭐';
    if (cooking.totalDishes >= 500) return '🍳';
    return '';
  }

  private getDeliveryBadge(delivery: PlayerStats['delivery']): string {
    const successRate = delivery.successfulDeliveries / delivery.totalDeliveries;
    if (successRate >= 0.95 && delivery.totalDeliveries >= 100) return '🏆';
    if (delivery.averageTime <= 12) return '⚡';
    if (delivery.totalDeliveries >= 200) return '🚚';
    return '';
  }

  private getFactionBadge(faction: PlayerStats['faction']): string {
    if (faction.totalReputation >= 400) return '👑';
    if (faction.factionsJoined >= 4) return '🤝';
    if (faction.missionsCompleted >= 50) return '🎯';
    return '';
  }

  private getOverallBadge(player: PlayerStats): string {
    if (player.level >= 40) return '💎';
    if (player.overall.achievementsUnlocked >= 25) return '🏅';
    if (player.overall.playTime >= 5000) return '⏰';
    return '';
  }

  // 调度排行榜更新
  private scheduleLeaderboardUpdate() {
    // 防抖更新，避免频繁计算
    setTimeout(() => {
      this.updateAllLeaderboards();
      this.notifyCallbacks();
    }, 1000);
  }

  // 注册更新回调
  onLeaderboardUpdate(leaderboardType: string, callback: Function) {
    const callbacks = this.updateCallbacks.get(leaderboardType) || [];
    callbacks.push(callback);
    this.updateCallbacks.set(leaderboardType, callbacks);
  }

  // 通知回调
  private notifyCallbacks() {
    this.updateCallbacks.forEach((callbacks, type) => {
      callbacks.forEach(callback => {
        try {
          callback(this.leaderboards.get(type));
        } catch (error) {
          console.error(`排行榜回调错误 (${type}):`, error);
        }
      });
    });
  }

  // 获取玩家统计
  getPlayerStats(playerId: string): PlayerStats | null {
    return this.playerStats.get(playerId) || null;
  }

  // 获取排行榜统计信息
  getLeaderboardStats() {
    const totalPlayers = this.playerStats.size;
    const activeToday = Array.from(this.playerStats.values())
      .filter(player => {
        const today = new Date();
        const lastUpdate = new Date(player.lastUpdated);
        return today.toDateString() === lastUpdate.toDateString();
      }).length;

    return {
      totalPlayers,
      activeToday,
      totalDishes: Array.from(this.playerStats.values())
        .reduce((sum, player) => sum + player.cooking.totalDishes, 0),
      totalDeliveries: Array.from(this.playerStats.values())
        .reduce((sum, player) => sum + player.delivery.totalDeliveries, 0),
      lastUpdate: new Date()
    };
  }

  // 搜索玩家
  searchPlayers(query: string): PlayerStats[] {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.playerStats.values())
      .filter(player => 
        player.playerName.toLowerCase().includes(lowerQuery) ||
        player.playerId.toLowerCase().includes(lowerQuery)
      )
      .slice(0, 10); // 限制搜索结果
  }

  // 获取周度奖励排行榜
  getWeeklyRewards(): Array<{ rank: number; reward: any }> {
    return [
      { rank: 1, reward: { credits: 10000, experience: 5000, title: '周度冠军', badge: '🥇' } },
      { rank: 2, reward: { credits: 7500, experience: 3750, title: '周度亚军', badge: '🥈' } },
      { rank: 3, reward: { credits: 5000, experience: 2500, title: '周度季军', badge: '🥉' } },
      { rank: 10, reward: { credits: 2000, experience: 1000, title: '周度精英', badge: '⭐' } },
      { rank: 50, reward: { credits: 1000, experience: 500, title: '周度优秀', badge: '🏅' } }
    ];
  }

  // 获取月度奖励排行榜
  getMonthlyRewards(): Array<{ rank: number; reward: any }> {
    return [
      { rank: 1, reward: { credits: 50000, experience: 25000, title: '月度传奇', badge: '👑' } },
      { rank: 2, reward: { credits: 35000, experience: 17500, title: '月度大师', badge: '💎' } },
      { rank: 3, reward: { credits: 25000, experience: 12500, title: '月度专家', badge: '🏆' } },
      { rank: 10, reward: { credits: 10000, experience: 5000, title: '月度精英', badge: '⭐' } },
      { rank: 50, reward: { credits: 5000, experience: 2500, title: '月度优秀', badge: '🏅' } }
    ];
  }
}

// 排行榜实时更新系统
export class LeaderboardRealtimeSystem {
  private manager: LeaderboardManager;
  private updateInterval: number;
  private isRunning: boolean;

  constructor(manager: LeaderboardManager, updateInterval: number = 30000) {
    this.manager = manager;
    this.updateInterval = updateInterval;
    this.isRunning = false;
  }

  // 开始实时更新
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.scheduleUpdate();
  }

  // 停止实时更新
  stop() {
    this.isRunning = false;
  }

  private scheduleUpdate() {
    if (!this.isRunning) return;

    setTimeout(() => {
      // 模拟实时数据更新
      this.simulateRealtimeUpdates();
      this.scheduleUpdate();
    }, this.updateInterval);
  }

  private simulateRealtimeUpdates() {
    // 模拟玩家活动更新
    const players = Array.from(this.manager['playerStats'].keys());
    const activePlayer = players[Math.floor(Math.random() * players.length)];
    
    if (activePlayer) {
      // 随机更新玩家数据
      const updateType = Math.random();
      
      if (updateType < 0.4) {
        // 烹饪活动
        this.manager.updatePlayerStats(activePlayer, {
          cooking: {
            totalDishes: Math.floor(Math.random() * 5) + 1,
            perfectDishes: Math.random() < 0.3 ? 1 : 0
          }
        } as any);
      } else if (updateType < 0.8) {
        // 配送活动
        this.manager.updatePlayerStats(activePlayer, {
          delivery: {
            totalDeliveries: 1,
            successfulDeliveries: Math.random() < 0.9 ? 1 : 0
          }
        } as any);
      } else {
        // 势力活动
        this.manager.updatePlayerStats(activePlayer, {
          faction: {
            totalReputation: Math.floor(Math.random() * 10) + 1,
            missionsCompleted: Math.random() < 0.2 ? 1 : 0
          }
        } as any);
      }
    }
  }
}

// 导出单例实例
export const leaderboardManager = new LeaderboardManager();
export const realtimeSystem = new LeaderboardRealtimeSystem(leaderboardManager);