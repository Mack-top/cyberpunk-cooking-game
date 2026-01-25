// 游戏核心类型定义
export interface GameState {
  currentScreen: ScreenType;
  player: Player;
  selectedRecipe: Recipe | null;
  gameSettings: GameSettings;
  notifications: Notification[];
}

export type ScreenType = 
  | 'main-menu' 
  | 'game' 
  | 'cooking' 
  | 'enhanced-cooking' 
  | 'recipe-selection' 
  | 'equipment' 
  | 'skills' 
  | 'recipe' 
  | 'advanced' 
  | 'delivery' 
  | 'delivery-adventure' 
  | 'world-map' 
  | 'leaderboard' 
  | 'recipe-book' 
  | 'faction-system';

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  sfxVolume: number;
  musicVolume: number;
  language: 'zh-CN' | 'en-US';
  theme: 'light' | 'dark' | 'cyberpunk';
  autoSave: boolean;
  difficulty: 'easy' | 'normal' | 'hard' | 'nightmare';
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: NotificationAction;
}

export interface NotificationAction {
  label: string;
  onClick: () => void;
}

export interface SystemStatus {
  status: '在线' | '离线' | '维护中';
  neuralConnection: '稳定' | '不稳定' | '断开';
  systemLoad: number;
  networkLatency: number;
  quantumFlux: number;
} 