// UI 相关类型定义
export interface NavigationProps {
  onNavigate: (screen: ScreenType, data?: Recipe) => void;
  onBack: () => void;
}

export interface ScreenProps extends NavigationProps {
  player?: Player;
  recipe?: Recipe;
  extraData?: Record<string, unknown>;
}

export interface TabType {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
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
  priority: '高' | '中' | '低';
  timestamp: string;
  content: string;
  safety_recommendations?: string[];
}

// 性能监控相关类型
export interface PerformanceMetrics {
  pageLoadTime: number;
  renderTime: number;
  memoryUsage: number;
  fps: number;
  networkLatency: number;
}

export interface PerformanceMonitorProps {
  screenName: string;
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
} 