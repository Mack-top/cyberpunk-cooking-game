// 用户行为分析系统
export interface AnalyticsEvent {
  eventName: string;
  category: 'gameplay' | 'ui' | 'performance' | 'error' | 'user';
  properties: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

export interface UserProfile {
  userId: string;
  preferences: {
    theme: 'light' | 'dark' | 'cyberpunk';
    language: 'zh-CN' | 'en-US';
    soundEnabled: boolean;
    musicEnabled: boolean;
  };
  behavior: {
    playTime: number;
    favoriteRecipes: string[];
    skillFocus: string[];
    playStyle: 'casual' | 'competitive' | 'explorer';
  };
  demographics: {
    age?: number;
    region?: string;
    deviceType: 'desktop' | 'mobile' | 'tablet';
  };
}

export interface PerformanceMetrics {
  pageLoadTime: number;
  renderTime: number;
  memoryUsage: number;
  fps: number;
  networkLatency: number;
  errors: string[];
}

class AnalyticsManager {
  private events: AnalyticsEvent[] = [];
  private userProfile: UserProfile | null = null;
  private sessionId: string;
  private isEnabled: boolean = true;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.loadUserProfile();
  }

  // 启用/禁用分析
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled) {
      this.flushEvents();
    }
  }

  // 追踪游戏事件
  trackGameEvent(
    eventName: string,
    properties: Record<string, any>,
    userId?: string
  ) {
    this.trackEvent(eventName, 'gameplay', properties, userId);
  }

  // 追踪 UI 事件
  trackUIEvent(
    eventName: string,
    properties: Record<string, any>,
    userId?: string
  ) {
    this.trackEvent(eventName, 'ui', properties, userId);
  }

  // 追踪性能事件
  trackPerformanceEvent(metrics: PerformanceMetrics, userId?: string) {
    this.trackEvent('performance_metrics', 'performance', metrics, userId);
  }

  // 追踪错误事件
  trackError(error: Error, context: Record<string, any>, userId?: string) {
    this.trackEvent('error', 'error', {
      message: error.message,
      stack: error.stack,
      context
    }, userId);
  }

  // 追踪用户行为
  trackUserBehavior(
    action: string,
    properties: Record<string, any>,
    userId?: string
  ) {
    this.trackEvent(action, 'user', properties, userId);
  }

  // 核心追踪方法
  private trackEvent(
    eventName: string,
    category: AnalyticsEvent['category'],
    properties: Record<string, any>,
    userId?: string
  ) {
    if (!this.isEnabled) return;

    const event: AnalyticsEvent = {
      eventName,
      category,
      properties,
      timestamp: Date.now(),
      userId: userId || this.userProfile?.userId,
      sessionId: this.sessionId
    };

    this.events.push(event);
    this.persistEvent(event);

    // 实时发送重要事件
    if (category === 'error' || category === 'performance') {
      this.sendEventImmediately(event);
    }

    // 批量发送事件
    if (this.events.length >= 10) {
      this.flushEvents();
    }
  }

  // 更新用户画像
  updateUserProfile(updates: Partial<UserProfile>) {
    if (this.userProfile) {
      this.userProfile = { ...this.userProfile, ...updates };
    } else {
      this.userProfile = updates as UserProfile;
    }
    this.persistUserProfile();
  }

  // 获取用户画像
  getUserProfile(): UserProfile | null {
    return this.userProfile;
  }

  // 生成用户推荐
  generateRecommendations(): {
    recipes: string[];
    skills: string[];
    equipment: string[];
  } {
    if (!this.userProfile) return { recipes: [], skills: [], equipment: [] };

    const { behavior, preferences } = this.userProfile;
    
    // 基于用户行为生成推荐
    const recommendations = {
      recipes: this.recommendRecipes(behavior),
      skills: this.recommendSkills(behavior),
      equipment: this.recommendEquipment(behavior, preferences)
    };

    return recommendations;
  }

  // 推荐菜谱
  private recommendRecipes(behavior: UserProfile['behavior']): string[] {
    // 基于用户喜好和技能水平推荐菜谱
    const recommendations: string[] = [];
    
    if (behavior.playStyle === 'casual') {
      recommendations.push('简单拉面', '基础炒饭', '入门寿司');
    } else if (behavior.playStyle === 'competitive') {
      recommendations.push('高级刺身', '复杂拉面', '大师级寿司');
    } else {
      recommendations.push('创新料理', '融合菜系', '实验性菜品');
    }

    return recommendations;
  }

  // 推荐技能
  private recommendSkills(behavior: UserProfile['behavior']): string[] {
    const recommendations: string[] = [];
    
    if (behavior.skillFocus.includes('cooking_speed')) {
      recommendations.push('刀工精通', '火候控制', '时间管理');
    }
    if (behavior.skillFocus.includes('quality_bonus')) {
      recommendations.push('食材选择', '调味技巧', '摆盘艺术');
    }

    return recommendations;
  }

  // 推荐装备
  private recommendEquipment(
    behavior: UserProfile['behavior'],
    preferences: UserProfile['preferences']
  ): string[] {
    const recommendations: string[] = [];
    
    if (behavior.playStyle === 'competitive') {
      recommendations.push('传说级菜刀', '史诗级炒锅', '稀有级烤箱');
    } else {
      recommendations.push('精良菜刀', '优质炒锅', '标准烤箱');
    }

    return recommendations;
  }

  // 生成会话 ID
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // 持久化事件
  private persistEvent(event: AnalyticsEvent) {
    try {
      const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
      events.push(event);
      localStorage.setItem('analytics_events', JSON.stringify(events.slice(-100))); // 保留最近100个事件
    } catch (error) {
      console.warn('Failed to persist analytics event:', error);
    }
  }

  // 持久化用户画像
  private persistUserProfile() {
    if (this.userProfile) {
      try {
        localStorage.setItem('user_profile', JSON.stringify(this.userProfile));
      } catch (error) {
        console.warn('Failed to persist user profile:', error);
      }
    }
  }

  // 加载用户画像
  private loadUserProfile() {
    try {
      const profile = localStorage.getItem('user_profile');
      if (profile) {
        this.userProfile = JSON.parse(profile);
      }
    } catch (error) {
      console.warn('Failed to load user profile:', error);
    }
  }

  // 立即发送事件
  private async sendEventImmediately(event: AnalyticsEvent) {
    try {
      await fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (error) {
      console.warn('Failed to send analytics event:', error);
    }
  }

  // 批量发送事件
  private async flushEvents() {
    if (this.events.length === 0) return;

    const eventsToSend = [...this.events];
    this.events = [];

    try {
      await fetch('/api/analytics/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ events: eventsToSend })
      });
    } catch (error) {
      console.warn('Failed to flush analytics events:', error);
      // 重新添加失败的事件
      this.events.unshift(...eventsToSend);
    }
  }

  // 获取分析报告
  getAnalyticsReport(): {
    totalEvents: number;
    eventsByCategory: Record<string, number>;
    userEngagement: number;
    performanceScore: number;
  } {
    const totalEvents = this.events.length;
    const eventsByCategory = this.events.reduce((acc, event) => {
      acc[event.category] = (acc[event.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const userEngagement = this.calculateUserEngagement();
    const performanceScore = this.calculatePerformanceScore();

    return {
      totalEvents,
      eventsByCategory,
      userEngagement,
      performanceScore
    };
  }

  // 计算用户参与度
  private calculateUserEngagement(): number {
    if (!this.userProfile) return 0;
    
    const { behavior } = this.userProfile;
    const playTimeScore = Math.min(behavior.playTime / 3600, 100); // 每小时1分，最高100分
    const recipeScore = Math.min(behavior.favoriteRecipes.length * 10, 50); // 每个菜谱10分，最高50分
    const skillScore = Math.min(behavior.skillFocus.length * 15, 50); // 每个技能15分，最高50分

    return Math.round((playTimeScore + recipeScore + skillScore) / 2);
  }

  // 计算性能分数
  private calculatePerformanceScore(): number {
    const performanceEvents = this.events.filter(e => e.category === 'performance');
    if (performanceEvents.length === 0) return 100;

    let totalScore = 0;
    performanceEvents.forEach(event => {
      const metrics = event.properties as PerformanceMetrics;
      const pageLoadScore = Math.max(0, 100 - metrics.pageLoadTime / 10);
      const renderScore = Math.max(0, 100 - metrics.renderTime);
      const fpsScore = Math.min(100, metrics.fps * 1.67); // 60fps = 100分
      
      totalScore += (pageLoadScore + renderScore + fpsScore) / 3;
    });

    return Math.round(totalScore / performanceEvents.length);
  }
}

// 导出单例实例
export const analytics = new AnalyticsManager();

// 便捷方法
export const trackEvent = analytics.trackGameEvent.bind(analytics);
export const trackUI = analytics.trackUIEvent.bind(analytics);
export const trackPerformance = analytics.trackPerformanceEvent.bind(analytics);
export const trackError = analytics.trackError.bind(analytics);
export const trackUser = analytics.trackUserBehavior.bind(analytics); 