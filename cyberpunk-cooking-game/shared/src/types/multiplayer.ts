// 多人游戏系统类型定义

// 玩家连接状态
export type PlayerConnectionStatus = 'connected' | 'disconnected' | 'reconnecting' | 'spectating';

// 玩家在房间中的角色
export type PlayerRole = 'host' | 'player' | 'spectator' | 'judge';

// 房间类型
export type RoomType = 'collaboration' | 'competition' | 'practice' | 'tournament';

// 房间状态
export type RoomStatus = 'waiting' | 'preparing' | 'playing' | 'finished' | 'closed';

// 游戏模式
export type GameMode = 'coop_cooking' | 'speed_cooking' | 'taste_test' | 'recipe_master' | 'kitchen_battle';

// 玩家信息
export interface MultiplayerPlayer {
  id: string;
  username: string;
  avatar: string;
  level: number;
  cookingRank: number;
  connectionStatus: PlayerConnectionStatus;
  role: PlayerRole;
  isReady: boolean;
  joinTime: Date;
  lastActivity: Date;
  stats: {
    totalGames: number;
    wins: number;
    losses: number;
    averageScore: number;
    bestTime: number;
    favoriteRecipes: string[];
  };
  currentGameData?: {
    score: number;
    timeSpent: number;
    ingredientsUsed: string[];
    mistakes: number;
    bonusPoints: number;
  };
}

// 房间信息
export interface GameRoom {
  id: string;
  name: string;
  description: string;
  type: RoomType;
  status: RoomStatus;
  gameMode: GameMode;
  maxPlayers: number;
  currentPlayers: number;
  hostId: string;
  players: MultiplayerPlayer[];
  spectators: MultiplayerPlayer[];
  settings: {
    difficulty: 'easy' | 'medium' | 'hard' | 'expert';
    timeLimit: number; // 分钟
    recipeComplexity: 'simple' | 'moderate' | 'complex' | 'master';
    allowSpectators: boolean;
    autoStart: boolean;
    minPlayersToStart: number;
  };
  gameConfig: {
    targetRecipe: string;
    availableIngredients: string[];
    specialRules: string[];
    bonusObjectives: string[];
    penaltyConditions: string[];
  };
  createdAt: Date;
  startedAt?: Date;
  endedAt?: Date;
  results?: GameResult[];
}

// 游戏结果
export interface GameResult {
  playerId: string;
  username: string;
  finalScore: number;
  timeSpent: number;
  accuracy: number;
  creativity: number;
  efficiency: number;
  rank: number;
  rewards: {
    experience: number;
    currency: number;
    items: string[];
    achievements: string[];
  };
  penalties: {
    lostPoints: number;
    timePenalty: number;
    itemLoss: string[];
  };
}

// 实时游戏状态
export interface GameState {
  roomId: string;
  phase: 'preparation' | 'cooking' | 'judging' | 'results';
  timeRemaining: number;
  currentObjective: string;
  playerProgress: Map<string, PlayerProgress>;
  globalEvents: GameEvent[];
  chatMessages: ChatMessage[];
  systemNotifications: SystemNotification[];
}

// 玩家进度
export interface PlayerProgress {
  playerId: string;
  currentStep: number;
  completedSteps: string[];
  currentScore: number;
  timeSpent: number;
  ingredientsUsed: string[];
  mistakes: number;
  isFinished: boolean;
  lastUpdate: Date;
}

// 游戏事件
export interface GameEvent {
  id: string;
  type: 'ingredient_used' | 'step_completed' | 'mistake_made' | 'bonus_earned' | 'penalty_applied';
  playerId: string;
  timestamp: Date;
  data: any;
  affectsAllPlayers: boolean;
}

// 聊天消息
export interface ChatMessage {
  id: string;
  playerId: string;
  username: string;
  message: string;
  timestamp: Date;
  type: 'normal' | 'system' | 'emote' | 'command';
  isPrivate: boolean;
  targetPlayerId?: string;
}

// 系统通知
export interface SystemNotification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  duration: number;
  requiresAction: boolean;
}

// 多人游戏事件类型
export type MultiplayerEventType = 
  | 'player_joined'
  | 'player_left'
  | 'player_ready'
  | 'game_started'
  | 'game_ended'
  | 'player_progress'
  | 'chat_message'
  | 'game_event'
  | 'room_settings_changed'
  | 'host_transferred';

// 多人游戏事件
export interface MultiplayerEvent {
  type: MultiplayerEventType;
  roomId: string;
  timestamp: Date;
  data: any;
  sourcePlayerId?: string;
}

// 房间搜索和过滤选项
export interface RoomSearchOptions {
  type?: RoomType;
  gameMode?: GameMode;
  difficulty?: string;
  maxPlayers?: number;
  hasSpace?: boolean;
  isPrivate?: boolean;
  region?: string;
  language?: string;
}

// 房间创建选项
export interface RoomCreationOptions {
  name: string;
  description: string;
  type: RoomType;
  gameMode: GameMode;
  maxPlayers: number;
  settings: Partial<GameRoom['settings']>;
  isPrivate: boolean;
  password?: string;
  allowSpectators: boolean;
}

// 玩家加入房间选项
export interface JoinRoomOptions {
  roomId: string;
  password?: string;
  asSpectator?: boolean;
  autoReady?: boolean;
}

// 协作烹饪相关类型
export interface CollaborativeCookingState {
  sharedIngredients: string[];
  sharedTools: string[];
  recipeProgress: Map<string, number>; // stepId -> completion percentage
  teamScore: number;
  teamBonus: number;
  coordinationMultiplier: number;
  communicationQuality: number;
}

// 竞技模式相关类型
export interface CompetitiveGameState {
  leaderboard: Array<{
    playerId: string;
    username: string;
    score: number;
    rank: number;
    timeSpent: number;
  }>;
  timeBonus: Map<string, number>;
  penaltyPoints: Map<string, number>;
  specialAchievements: Map<string, string[]>;
} 