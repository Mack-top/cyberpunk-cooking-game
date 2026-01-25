// 游戏数据类型定义
export interface PlayerStats {
  name: string;
  title: string;
  faction: string;
  guild: string;
  guild_rank: string;
  reputation: number;
  total_distance: number;
  perfect_deliveries: number;
  combat_victories: number;
  playtime_hours: number;
  deliveries_completed: number;
  rare_items_found: number;
  secrets_discovered: number;
  achievements_unlocked: number;
  mentor_points: number;
  student_count: number;
  legendary_status: boolean;
}

export interface QuickStat {
  label: string;
  value: string;
  change: string;
  color: string;
}

export interface GameNews {
  id: number;
  title: string;
  category: '紧急通知' | '系统更新' | '势力动态' | '技术公告';
  priority: '紧急' | '更新' | '通知' | '警告' | '提示';
  timestamp: string;
  content: string;
  safety_recommendations?: string[];
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockDate: string;
  reward?: {
    type: 'credits' | 'experience' | 'reputation' | 'item';
    value: number;
    itemId?: string;
  };
}

export interface SystemStatus {
  status: '在线' | '离线' | '维护中';
  neuralConnection: '稳定' | '不稳定' | '断开';
  systemLoad: number;
  networkLatency: number;
  quantumFlux: number;
}

export interface PlayerData {
  level: number;
  exp: number;
  maxExp: number;
  quantumCoins: number;
  awakeningLevel: number;
  neuralCapacity: number;
  dataIntegrity: number;
}

export interface TabType {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
} 
