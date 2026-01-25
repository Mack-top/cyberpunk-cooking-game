// 多人游戏管理器
import {
  GameRoom,
  MultiplayerPlayer,
  RoomCreationOptions,
  JoinRoomOptions,
  RoomSearchOptions,
  GameState,
  MultiplayerEvent,
  PlayerProgress,
  GameEvent,
  ChatMessage,
  SystemNotification,
  CollaborativeCookingState,
  CompetitiveGameState
} from '../types/multiplayer';

export class MultiplayerManager {
  private rooms: Map<string, GameRoom> = new Map();
  private activeGames: Map<string, GameState> = new Map();
  private playerRooms: Map<string, string> = new Map(); // playerId -> roomId
  private eventListeners: Map<string, Array<(event: MultiplayerEvent) => void>> = new Map();
  private roomCounter = 0;

  constructor() {
    this.initializeDefaultRooms();
  }

  // 初始化默认房间
  private initializeDefaultRooms() {
    // 创建一些示例房间
    const defaultRooms: Partial<GameRoom>[] = [
      {
        name: '新手练习场',
        description: '适合新手的友好练习环境',
        type: 'practice',
        gameMode: 'coop_cooking',
        maxPlayers: 4,
        settings: {
          difficulty: 'easy',
          timeLimit: 15,
          recipeComplexity: 'simple',
          allowSpectators: true,
          autoStart: false,
          minPlayersToStart: 2
        }
      },
      {
        name: '大师竞技场',
        description: '高手云集的竞技场',
        type: 'competition',
        gameMode: 'kitchen_battle',
        maxPlayers: 6,
        settings: {
          difficulty: 'expert',
          timeLimit: 30,
          recipeComplexity: 'master',
          allowSpectators: true,
          autoStart: true,
          minPlayersToStart: 4
        }
      },
      {
        name: '团队协作厨房',
        description: '强调团队合作的烹饪体验',
        type: 'collaboration',
        gameMode: 'coop_cooking',
        maxPlayers: 8,
        settings: {
          difficulty: 'medium',
          timeLimit: 45,
          recipeComplexity: 'complex',
          allowSpectators: true,
          autoStart: false,
          minPlayersToStart: 3
        }
      }
    ];

    defaultRooms.forEach((roomData, index) => {
      const room: GameRoom = {
        id: `default_room_${index + 1}`,
        name: roomData.name!,
        description: roomData.description!,
        type: roomData.type!,
        status: 'waiting',
        gameMode: roomData.gameMode!,
        maxPlayers: roomData.maxPlayers!,
        currentPlayers: 0,
        hostId: '',
        players: [],
        spectators: [],
        settings: roomData.settings!,
        gameConfig: {
          targetRecipe: '',
          availableIngredients: [],
          specialRules: [],
          bonusObjectives: [],
          penaltyConditions: []
        },
        createdAt: new Date()
      };
      this.rooms.set(room.id, room);
    });
  }

  // 创建房间
  createRoom(options: RoomCreationOptions, hostPlayer: MultiplayerPlayer): GameRoom {
    const roomId = `room_${++this.roomCounter}_${Date.now()}`;
    
    const room: GameRoom = {
      id: roomId,
      name: options.name,
      description: options.description,
      type: options.type,
      status: 'waiting',
      gameMode: options.gameMode,
      maxPlayers: options.maxPlayers,
      currentPlayers: 1,
      hostId: hostPlayer.id,
      players: [hostPlayer],
      spectators: [],
      settings: {
        difficulty: 'medium',
        timeLimit: 20,
        recipeComplexity: 'moderate',
        allowSpectators: true,
        autoStart: false,
        minPlayersToStart: 2,
        ...options.settings
      },
      gameConfig: {
        targetRecipe: '',
        availableIngredients: [],
        specialRules: [],
        bonusObjectives: [],
        penaltyConditions: []
      },
      createdAt: new Date()
    };

    this.rooms.set(roomId, room);
    this.playerRooms.set(hostPlayer.id, roomId);
    
    this.emitEvent({
      type: 'player_joined',
      roomId,
      timestamp: new Date(),
      data: { player: hostPlayer },
      sourcePlayerId: hostPlayer.id
    });

    return room;
  }

  // 加入房间
  joinRoom(options: JoinRoomOptions, player: MultiplayerPlayer): GameRoom | null {
    const room = this.rooms.get(options.roomId);
    if (!room) return null;

    // 检查房间是否已满
    if (room.currentPlayers >= room.maxPlayers && !options.asSpectator) {
      return null;
    }

    // 检查密码
    if (room.settings.password && room.settings.password !== options.password) {
      return null;
    }

    // 检查玩家是否已在其他房间
    const currentRoomId = this.playerRooms.get(player.id);
    if (currentRoomId && currentRoomId !== options.roomId) {
      this.leaveRoom(player.id);
    }

    if (options.asSpectator) {
      room.spectators.push(player);
    } else {
      room.players.push(player);
      room.currentPlayers++;
    }

    this.playerRooms.set(player.id, roomId);
    
    this.emitEvent({
      type: 'player_joined',
      roomId: options.roomId,
      timestamp: new Date(),
      data: { player, asSpectator: options.asSpectator },
      sourcePlayerId: player.id
    });

    return room;
  }

  // 离开房间
  leaveRoom(playerId: string): boolean {
    const roomId = this.playerRooms.get(playerId);
    if (!roomId) return false;

    const room = this.rooms.get(roomId);
    if (!room) return false;

    // 从玩家列表中移除
    const playerIndex = room.players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1) {
      room.players.splice(playerIndex, 1);
      room.currentPlayers--;
    }

    // 从观众列表中移除
    const spectatorIndex = room.spectators.findIndex(p => p.id === playerId);
    if (spectatorIndex !== -1) {
      room.spectators.splice(spectatorIndex, 1);
    }

    this.playerRooms.delete(playerId);

    // 如果房间空了，删除房间
    if (room.players.length === 0 && room.spectators.length === 0) {
      this.rooms.delete(roomId);
      this.activeGames.delete(roomId);
    } else if (room.hostId === playerId && room.players.length > 0) {
      // 转移房主权限
      room.hostId = room.players[0].id;
      room.players[0].role = 'host';
      
      this.emitEvent({
        type: 'host_transferred',
        roomId,
        timestamp: new Date(),
        data: { newHostId: room.hostId },
        sourcePlayerId: playerId
      });
    }

    this.emitEvent({
      type: 'player_left',
      roomId,
      timestamp: new Date(),
      data: { playerId },
      sourcePlayerId: playerId
    });

    return true;
  }

  // 搜索房间
  searchRooms(options: RoomSearchOptions): GameRoom[] {
    return Array.from(this.rooms.values()).filter(room => {
      if (options.type && room.type !== options.type) return false;
      if (options.gameMode && room.gameMode !== options.gameMode) return false;
      if (options.difficulty && room.settings.difficulty !== options.difficulty) return false;
      if (options.maxPlayers && room.maxPlayers > options.maxPlayers) return false;
      if (options.hasSpace && room.currentPlayers >= room.maxPlayers) return false;
      if (options.isPrivate !== undefined && room.settings.password !== undefined !== options.isPrivate) return false;
      return true;
    });
  }

  // 获取房间信息
  getRoom(roomId: string): GameRoom | undefined {
    return this.rooms.get(roomId);
  }

  // 获取玩家所在房间
  getPlayerRoom(playerId: string): GameRoom | undefined {
    const roomId = this.playerRooms.get(playerId);
    return roomId ? this.rooms.get(roomId) : undefined;
  }

  // 开始游戏
  startGame(roomId: string, hostId: string): boolean {
    const room = this.rooms.get(roomId);
    if (!room || room.hostId !== hostId) return false;

    // 检查是否满足开始条件
    if (room.players.length < room.settings.minPlayersToStart) return false;
    if (!room.players.every(p => p.isReady)) return false;

    room.status = 'preparing';
    room.startedAt = new Date();

    // 创建游戏状态
    const gameState: GameState = {
      roomId,
      phase: 'preparation',
      timeRemaining: room.settings.timeLimit * 60, // 转换为秒
      currentObjective: '准备开始烹饪！',
      playerProgress: new Map(),
      globalEvents: [],
      chatMessages: [],
      systemNotifications: []
    };

    // 初始化玩家进度
    room.players.forEach(player => {
      gameState.playerProgress.set(player.id, {
        playerId: player.id,
        currentStep: 0,
        completedSteps: [],
        currentScore: 0,
        timeSpent: 0,
        ingredientsUsed: [],
        mistakes: 0,
        isFinished: false,
        lastUpdate: new Date()
      });
    });

    this.activeGames.set(roomId, gameState);

    this.emitEvent({
      type: 'game_started',
      roomId,
      timestamp: new Date(),
      data: { gameState },
      sourcePlayerId: hostId
    });

    return true;
  }

  // 结束游戏
  endGame(roomId: string): boolean {
    const room = this.rooms.get(roomId);
    const gameState = this.activeGames.get(roomId);
    
    if (!room || !gameState) return false;

    room.status = 'finished';
    room.endedAt = new Date();

    // 计算最终结果
    const results = this.calculateGameResults(roomId, gameState);
    room.results = results;

    this.activeGames.delete(roomId);

    this.emitEvent({
      type: 'game_ended',
      roomId,
      timestamp: new Date(),
      data: { results },
      sourcePlayerId: room.hostId
    });

    return true;
  }

  // 计算游戏结果
  private calculateGameResults(roomId: string, gameState: GameState): any[] {
    const results = [];
    const room = this.rooms.get(roomId);
    
    if (!room) return results;

    // 根据游戏模式计算结果
    if (room.type === 'collaboration') {
      // 协作模式：计算团队总分
      const teamScore = Array.from(gameState.playerProgress.values())
        .reduce((total, progress) => total + progress.currentScore, 0);
      
      // 添加协作奖励
      const coordinationBonus = this.calculateCoordinationBonus(gameState);
      const finalTeamScore = teamScore + coordinationBonus;

      room.players.forEach(player => {
        const progress = gameState.playerProgress.get(player.id);
        if (progress) {
          results.push({
            playerId: player.id,
            username: player.username,
            finalScore: progress.currentScore + (coordinationBonus / room.players.length),
            timeSpent: progress.timeSpent,
            accuracy: this.calculateAccuracy(progress),
            creativity: this.calculateCreativity(progress),
            efficiency: this.calculateEfficiency(progress),
            rank: 1, // 协作模式没有排名
            rewards: {
              experience: Math.floor(progress.currentScore / 10),
              currency: Math.floor(progress.currentScore / 20),
              items: [],
              achievements: []
            },
            penalties: {
              lostPoints: 0,
              timePenalty: 0,
              itemLoss: []
            }
          });
        }
      });
    } else {
      // 竞技模式：计算排名
      const sortedProgress = Array.from(gameState.playerProgress.values())
        .sort((a, b) => b.currentScore - a.currentScore);

      sortedProgress.forEach((progress, index) => {
        const player = room.players.find(p => p.id === progress.playerId);
        if (player) {
          results.push({
            playerId: player.id,
            username: player.username,
            finalScore: progress.currentScore,
            timeSpent: progress.timeSpent,
            accuracy: this.calculateAccuracy(progress),
            creativity: this.calculateCreativity(progress),
            efficiency: this.calculateEfficiency(progress),
            rank: index + 1,
            rewards: {
              experience: Math.floor(progress.currentScore / 10) + (index === 0 ? 50 : 0),
              currency: Math.floor(progress.currentScore / 20) + (index === 0 ? 100 : 0),
              items: index === 0 ? ['champion_trophy'] : [],
              achievements: index === 0 ? ['first_place'] : []
            },
            penalties: {
              lostPoints: progress.mistakes * 10,
              timePenalty: Math.max(0, progress.timeSpent - (room.settings.timeLimit * 60)) * 0.5,
              itemLoss: []
            }
          });
        }
      });
    }

    return results;
  }

  // 计算协作奖励
  private calculateCoordinationBonus(gameState: GameState): number {
    // 基于玩家之间的协调程度计算奖励
    const progressArray = Array.from(gameState.playerProgress.values());
    if (progressArray.length < 2) return 0;

    const avgProgress = progressArray.reduce((sum, p) => sum + p.currentStep, 0) / progressArray.length;
    const progressVariance = progressArray.reduce((sum, p) => sum + Math.pow(p.currentStep - avgProgress, 2), 0) / progressArray.length;
    
    // 进度越一致，奖励越高
    const coordinationScore = Math.max(0, 100 - progressVariance * 10);
    return coordinationScore;
  }

  // 计算准确度
  private calculateAccuracy(progress: PlayerProgress): number {
    const totalActions = progress.completedSteps.length + progress.mistakes;
    if (totalActions === 0) return 100;
    return Math.max(0, 100 - (progress.mistakes / totalActions) * 100);
  }

  // 计算创造力
  private calculateCreativity(progress: PlayerProgress): number {
    // 基于使用的独特食材和完成步骤的多样性
    const uniqueIngredients = new Set(progress.ingredientsUsed).size;
    const stepVariety = progress.completedSteps.length;
    return Math.min(100, (uniqueIngredients * 10) + (stepVariety * 5));
  }

  // 计算效率
  private calculateEfficiency(progress: PlayerProgress): number {
    // 基于时间和完成度
    const completionRate = progress.completedSteps.length / Math.max(1, progress.currentStep);
    const timeEfficiency = Math.max(0, 100 - (progress.timeSpent / 300)); // 假设5分钟为基准
    return Math.min(100, (completionRate * 60) + (timeEfficiency * 40));
  }

  // 更新玩家进度
  updatePlayerProgress(roomId: string, playerId: string, progress: Partial<PlayerProgress>): boolean {
    const gameState = this.activeGames.get(roomId);
    if (!gameState) return false;

    const currentProgress = gameState.playerProgress.get(playerId);
    if (!currentProgress) return false;

    // 更新进度
    Object.assign(currentProgress, progress, { lastUpdate: new Date() });

    this.emitEvent({
      type: 'player_progress',
      roomId,
      timestamp: new Date(),
      data: { playerId, progress: currentProgress },
      sourcePlayerId: playerId
    });

    return true;
  }

  // 添加游戏事件
  addGameEvent(roomId: string, event: Omit<GameEvent, 'id' | 'timestamp'>): boolean {
    const gameState = this.activeGames.get(roomId);
    if (!gameState) return false;

    const gameEvent: GameEvent = {
      ...event,
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };

    gameState.globalEvents.push(gameEvent);

    this.emitEvent({
      type: 'game_event',
      roomId,
      timestamp: new Date(),
      data: { event: gameEvent },
      sourcePlayerId: event.playerId
    });

    return true;
  }

  // 添加聊天消息
  addChatMessage(roomId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>): boolean {
    const gameState = this.activeGames.get(roomId);
    if (!gameState) return false;

    const chatMessage: ChatMessage = {
      ...message,
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };

    gameState.chatMessages.push(chatMessage);

    this.emitEvent({
      type: 'chat_message',
      roomId,
      timestamp: new Date(),
      data: { message: chatMessage },
      sourcePlayerId: message.playerId
    });

    return true;
  }

  // 添加系统通知
  addSystemNotification(roomId: string, notification: Omit<SystemNotification, 'id' | 'timestamp'>): boolean {
    const gameState = this.activeGames.get(roomId);
    if (!gameState) return false;

    const systemNotification: SystemNotification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };

    gameState.systemNotifications.push(systemNotification);

    return true;
  }

  // 事件监听器管理
  addEventListener(roomId: string, callback: (event: MultiplayerEvent) => void): void {
    if (!this.eventListeners.has(roomId)) {
      this.eventListeners.set(roomId, []);
    }
    this.eventListeners.get(roomId)!.push(callback);
  }

  removeEventListener(roomId: string, callback: (event: MultiplayerEvent) => void): void {
    const listeners = this.eventListeners.get(roomId);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    }
  }

  // 发送事件
  private emitEvent(event: MultiplayerEvent): void {
    const listeners = this.eventListeners.get(event.roomId);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(event);
        } catch (error) {
          console.error('Error in multiplayer event listener:', error);
        }
      });
    }
  }

  // 获取房间统计信息
  getRoomStats(roomId: string): any {
    const room = this.rooms.get(roomId);
    const gameState = this.activeGames.get(roomId);
    
    if (!room) return null;

    return {
      roomId,
      name: room.name,
      type: room.type,
      status: room.status,
      currentPlayers: room.currentPlayers,
      maxPlayers: room.maxPlayers,
      gameMode: room.gameMode,
      createdAt: room.createdAt,
      startedAt: room.startedAt,
      gameDuration: room.startedAt && room.endedAt 
        ? (room.endedAt.getTime() - room.startedAt.getTime()) / 1000 
        : null,
      activeGame: gameState ? {
        phase: gameState.phase,
        timeRemaining: gameState.timeRemaining,
        playerCount: gameState.playerProgress.size
      } : null
    };
  }

  // 清理过期房间
  cleanupExpiredRooms(): void {
    const now = new Date();
    const expiredRooms: string[] = [];

    this.rooms.forEach((room, roomId) => {
      // 删除超过24小时的空房间
      if (room.players.length === 0 && 
          room.spectators.length === 0 && 
          (now.getTime() - room.createdAt.getTime()) > 24 * 60 * 60 * 1000) {
        expiredRooms.push(roomId);
      }
    });

    expiredRooms.forEach(roomId => {
      this.rooms.delete(roomId);
      this.activeGames.delete(roomId);
    });
  }
}

// 导出单例实例
export const multiplayerManager = new MultiplayerManager(); 