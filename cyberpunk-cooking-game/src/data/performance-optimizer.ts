// 性能优化系统 - 提升用户界面响应速度
export interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  renderTime: number;
  animationCount: number;
  domNodes: number;
  timestamp: number;
}

export interface OptimizationConfig {
  maxFPS: number;
  maxAnimations: number;
  memoryThreshold: number;
  renderBudget: number; // 毫秒
  enableVirtualization: boolean;
  enableLazyLoading: boolean;
  enableImageOptimization: boolean;
}

export class PerformanceOptimizer {
  private metrics: PerformanceMetrics[];
  private config: OptimizationConfig;
  private observers: Map<string, IntersectionObserver>;
  private rafId: number | null;
  private isMonitoring: boolean;
  private optimizationCallbacks: Map<string, Function>;

  constructor(config: Partial<OptimizationConfig> = {}) {
    this.metrics = [];
    this.config = {
      maxFPS: 60,
      maxAnimations: 20,
      memoryThreshold: 100, // MB
      renderBudget: 16, // 16ms for 60fps
      enableVirtualization: true,
      enableLazyLoading: true,
      enableImageOptimization: true,
      ...config
    };
    this.observers = new Map();
    this.rafId = null;
    this.isMonitoring = false;
    this.optimizationCallbacks = new Map();
    
    this.initializeOptimizations();
  }

  private initializeOptimizations() {
    // 启用图片懒加载
    if (this.config.enableLazyLoading) {
      this.setupLazyLoading();
    }

    // 启用虚拟化
    if (this.config.enableVirtualization) {
      this.setupVirtualization();
    }

    // 监听页面可见性变化
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseOptimizations();
      } else {
        this.resumeOptimizations();
      }
    });
  }

  // 开始性能监控
  startMonitoring(): void {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    this.monitorPerformance();
  }

  // 停止性能监控
  stopMonitoring(): void {
    this.isMonitoring = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private monitorPerformance(): void {
    if (!this.isMonitoring) return;

    const startTime = performance.now();
    
    // 收集性能指标
    const metrics: PerformanceMetrics = {
      fps: this.calculateFPS(),
      memoryUsage: this.getMemoryUsage(),
      renderTime: 0,
      animationCount: this.getAnimationCount(),
      domNodes: document.querySelectorAll('*').length,
      timestamp: Date.now()
    };

    // 模拟渲染时间测量
    requestAnimationFrame(() => {
      metrics.renderTime = performance.now() - startTime;
      this.metrics.push(metrics);
      
      // 保持最近100个指标
      if (this.metrics.length > 100) {
        this.metrics.shift();
      }

      // 检查是否需要优化
      this.checkOptimizationNeeds(metrics);
      
      // 继续监控
      this.rafId = requestAnimationFrame(() => this.monitorPerformance());
    });
  }

  private calculateFPS(): number {
    if (this.metrics.length < 2) return 60;
    
    const recent = this.metrics.slice(-10);
    const timeDiffs = recent.slice(1).map((metric, index) => 
      metric.timestamp - recent[index].timestamp
    );
    
    const avgTimeDiff = timeDiffs.reduce((sum, diff) => sum + diff, 0) / timeDiffs.length;
    return Math.round(1000 / avgTimeDiff);
  }

  private getMemoryUsage(): number {
    // @ts-ignore - performance.memory 可能不存在
    if (performance.memory) {
      // @ts-ignore
      return Math.round(performance.memory.usedJSHeapSize / 1024 / 1024);
    }
    return 0;
  }

  private getAnimationCount(): number {
    return document.getAnimations().length;
  }

  private checkOptimizationNeeds(metrics: PerformanceMetrics): void {
    // FPS过低优化
    if (metrics.fps < this.config.maxFPS * 0.8) {
      this.optimizeFPS();
    }

    // 内存使用过高优化
    if (metrics.memoryUsage > this.config.memoryThreshold) {
      this.optimizeMemory();
    }

    // 动画过多优化
    if (metrics.animationCount > this.config.maxAnimations) {
      this.optimizeAnimations();
    }

    // 渲染时间过长优化
    if (metrics.renderTime > this.config.renderBudget) {
      this.optimizeRendering();
    }
  }

  private optimizeFPS(): void {
    console.log('优化FPS: 降低动画质量');
    
    // 降低动画质量
    document.documentElement.style.setProperty('--animation-duration-multiplier', '0.5');
    
    // 减少粒子效果
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
      if (index % 2 === 0) {
        (particle as HTMLElement).style.display = 'none';
      }
    });

    this.notifyOptimization('fps', 'FPS优化已启用');
  }

  private optimizeMemory(): void {
    console.log('优化内存: 清理未使用资源');
    
    // 清理未使用的图片
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (!this.isElementVisible(img)) {
        img.src = '';
      }
    });

    // 清理缓存
    this.clearCache();

    this.notifyOptimization('memory', '内存优化已启用');
  }

  private optimizeAnimations(): void {
    console.log('优化动画: 暂停非关键动画');
    
    const animations = document.getAnimations();
    animations.forEach((animation, index) => {
      if (index >= this.config.maxAnimations) {
        animation.pause();
      }
    });

    this.notifyOptimization('animations', '动画优化已启用');
  }

  private optimizeRendering(): void {
    console.log('优化渲染: 启用渲染优化');
    
    // 启用CSS containment
    document.documentElement.style.contain = 'layout style paint';
    
    // 减少重绘区域
    const heavyElements = document.querySelectorAll('.heavy-render');
    heavyElements.forEach(element => {
      (element as HTMLElement).style.willChange = 'transform';
    });

    this.notifyOptimization('rendering', '渲染优化已启用');
  }

  // 懒加载设置
  private setupLazyLoading(): void {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          const src = img.dataset.src;
          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    }, { threshold: 0.1 });

    this.observers.set('images', imageObserver);

    // 观察所有懒加载图片
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // 虚拟化设置
  private setupVirtualization(): void {
    const listObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          element.style.visibility = 'visible';
        } else {
          // 对于不可见的元素，可以选择隐藏或简化渲染
          if (this.isElementFarFromViewport(element)) {
            element.style.visibility = 'hidden';
          }
        }
      });
    }, { 
      threshold: 0,
      rootMargin: '100px' // 提前100px开始加载
    });

    this.observers.set('virtualization', listObserver);

    // 观察长列表中的元素
    document.querySelectorAll('.virtual-item').forEach(item => {
      listObserver.observe(item);
    });
  }

  private isElementVisible(element: Element): boolean {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  private isElementFarFromViewport(element: Element): boolean {
    const rect = element.getBoundingClientRect();
    const threshold = 500; // 500px 阈值
    
    return (
      rect.bottom < -threshold ||
      rect.top > window.innerHeight + threshold ||
      rect.right < -threshold ||
      rect.left > window.innerWidth + threshold
    );
  }

  private clearCache(): void {
    // 清理本地存储中的过期数据
    const now = Date.now();
    const maxAge = 24 * 60 * 60 * 1000; // 24小时

    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key && key.startsWith('cache_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key) || '{}');
          if (data.timestamp && now - data.timestamp > maxAge) {
            localStorage.removeItem(key);
          }
        } catch (error) {
          localStorage.removeItem(key);
        }
      }
    }
  }

  private notifyOptimization(type: string, message: string): void {
    const callback = this.optimizationCallbacks.get(type);
    if (callback) {
      callback(message);
    }
  }

  private pauseOptimizations(): void {
    // 暂停所有动画
    document.getAnimations().forEach(animation => {
      animation.pause();
    });

    // 停止性能监控
    this.stopMonitoring();
  }

  private resumeOptimizations(): void {
    // 恢复动画
    document.getAnimations().forEach(animation => {
      animation.play();
    });

    // 重新开始监控
    this.startMonitoring();
  }

  // 注册优化回调
  onOptimization(type: string, callback: Function): void {
    this.optimizationCallbacks.set(type, callback);
  }

  // 获取性能指标
  getMetrics(): PerformanceMetrics[] {
    return [...this.metrics];
  }

  // 获取当前性能状态
  getCurrentPerformance(): PerformanceMetrics | null {
    return this.metrics.length > 0 ? this.metrics[this.metrics.length - 1] : null;
  }

  // 获取平均性能
  getAveragePerformance(): Partial<PerformanceMetrics> {
    if (this.metrics.length === 0) return {};

    const recent = this.metrics.slice(-20); // 最近20个指标
    const avg = {
      fps: recent.reduce((sum, m) => sum + m.fps, 0) / recent.length,
      memoryUsage: recent.reduce((sum, m) => sum + m.memoryUsage, 0) / recent.length,
      renderTime: recent.reduce((sum, m) => sum + m.renderTime, 0) / recent.length,
      animationCount: recent.reduce((sum, m) => sum + m.animationCount, 0) / recent.length,
      domNodes: recent.reduce((sum, m) => sum + m.domNodes, 0) / recent.length
    };

    return {
      fps: Math.round(avg.fps),
      memoryUsage: Math.round(avg.memoryUsage),
      renderTime: Math.round(avg.renderTime * 100) / 100,
      animationCount: Math.round(avg.animationCount),
      domNodes: Math.round(avg.domNodes)
    };
  }

  // 预加载资源
  preloadResources(urls: string[]): Promise<void[]> {
    const promises = urls.map(url => {
      return new Promise<void>((resolve, reject) => {
        if (url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
          // 图片预加载
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = reject;
          img.src = url;
        } else if (url.match(/\.(mp3|wav|ogg)$/i)) {
          // 音频预加载
          const audio = new Audio();
          audio.oncanplaythrough = () => resolve();
          audio.onerror = reject;
          audio.src = url;
        } else {
          // 其他资源使用fetch预加载
          fetch(url)
            .then(() => resolve())
            .catch(reject);
        }
      });
    });

    return Promise.all(promises);
  }

  // 批量DOM操作优化
  batchDOMOperations(operations: (() => void)[]): void {
    // 使用DocumentFragment减少重排
    const fragment = document.createDocumentFragment();
    
    // 暂时隐藏元素以避免重排
    document.body.style.display = 'none';
    
    try {
      operations.forEach(operation => operation());
    } finally {
      // 恢复显示
      document.body.style.display = '';
    }
  }

  // 防抖函数
  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // 节流函数
  throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // 清理资源
  cleanup(): void {
    this.stopMonitoring();
    
    // 清理观察器
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    
    // 清理回调
    this.optimizationCallbacks.clear();
    
    // 清理指标
    this.metrics.length = 0;
  }
}

// 响应式设计优化器
export class ResponsiveOptimizer {
  private breakpoints: Map<string, number>;
  private currentBreakpoint: string;
  private resizeCallbacks: Map<string, Function>;

  constructor() {
    this.breakpoints = new Map([
      ['mobile', 768],
      ['tablet', 1024],
      ['desktop', 1440],
      ['large', 1920]
    ]);
    this.currentBreakpoint = this.getCurrentBreakpoint();
    this.resizeCallbacks = new Map();
    
    this.setupResizeListener();
  }

  private setupResizeListener(): void {
    const debouncedResize = this.debounce(() => {
      const newBreakpoint = this.getCurrentBreakpoint();
      if (newBreakpoint !== this.currentBreakpoint) {
        this.currentBreakpoint = newBreakpoint;
        this.notifyBreakpointChange(newBreakpoint);
      }
    }, 250);

    window.addEventListener('resize', debouncedResize as EventListener);
  }

  private getCurrentBreakpoint(): string {
    const width = window.innerWidth;
    
    if (width < this.breakpoints.get('mobile')!) return 'mobile';
    if (width < this.breakpoints.get('tablet')!) return 'tablet';
    if (width < this.breakpoints.get('desktop')!) return 'desktop';
    return 'large';
  }

  private notifyBreakpointChange(breakpoint: string): void {
    this.resizeCallbacks.forEach(callback => {
      callback(breakpoint);
    });
  }

  private debounce(func: Function, wait: number): Function {
    let timeout: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // 注册断点变化回调
  onBreakpointChange(id: string, callback: (breakpoint: string) => void): void {
    this.resizeCallbacks.set(id, callback);
  }

  // 移除断点变化回调
  removeBreakpointCallback(id: string): void {
    this.resizeCallbacks.delete(id);
  }

  // 获取当前断点
  getBreakpoint(): string {
    return this.currentBreakpoint;
  }

  // 检查是否为移动设备
  isMobile(): boolean {
    return this.currentBreakpoint === 'mobile';
  }

  // 检查是否为平板设备
  isTablet(): boolean {
    return this.currentBreakpoint === 'tablet';
  }

  // 检查是否为桌面设备
  isDesktop(): boolean {
    return ['desktop', 'large'].includes(this.currentBreakpoint);
  }
}

// 导出单例实例
export const performanceOptimizer = new PerformanceOptimizer();
export const responsiveOptimizer = new ResponsiveOptimizer();

// 性能监控工具
export const PerformanceMonitor = {
  // 测量函数执行时间
  measureFunction: <T extends (...args: any[]) => any>(
    func: T,
    name?: string
  ): T => {
    return ((...args: Parameters<T>) => {
      const start = performance.now();
      const result = func.apply(this, args);
      const end = performance.now();
      
      console.log(`${name || func.name} 执行时间: ${(end - start).toFixed(2)}ms`);
      return result;
    }) as T;
  },

  // 测量异步函数执行时间
  measureAsyncFunction: <T extends (...args: any[]) => Promise<any>>(
    func: T,
    name?: string
  ): T => {
    return (async (...args: Parameters<T>) => {
      const start = performance.now();
      const result = await func.apply(this, args);
      const end = performance.now();
      
      console.log(`${name || func.name} 执行时间: ${(end - start).toFixed(2)}ms`);
      return result;
    }) as T;
  },

  // 监控组件渲染时间
  measureRender: (componentName: string, renderFn: () => void): void => {
    const start = performance.now();
    renderFn();
    const end = performance.now();
    
    console.log(`${componentName} 渲染时间: ${(end - start).toFixed(2)}ms`);
  }
};