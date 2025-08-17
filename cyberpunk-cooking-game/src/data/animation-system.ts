// 动画系统 - 统一管理游戏中的动画效果
export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
  repeat?: number | 'infinite';
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
}

export interface ParticleConfig {
  count: number;
  colors: string[];
  size: { min: number; max: number };
  speed: { min: number; max: number };
  lifetime: { min: number; max: number };
  gravity?: number;
  wind?: number;
}

export class AnimationManager {
  private activeAnimations: Map<string, Animation>;
  private animationQueue: Array<{ id: string; animation: () => Promise<void> }>;
  private isProcessingQueue: boolean;

  constructor() {
    this.activeAnimations = new Map();
    this.animationQueue = [];
    this.isProcessingQueue = false;
  }

  // 预定义动画配置
  static readonly PRESETS = {
    // 页面转场动画
    PAGE_TRANSITION: {
      fadeIn: { duration: 300, easing: 'ease-out' },
      slideIn: { duration: 400, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
      scaleIn: { duration: 250, easing: 'ease-back-out' }
    },
    
    // 按钮交互动画
    BUTTON: {
      hover: { duration: 200, easing: 'ease-out' },
      click: { duration: 150, easing: 'ease-in-out' },
      pulse: { duration: 1000, easing: 'ease-in-out', repeat: 'infinite', direction: 'alternate' }
    },
    
    // 卡片动画
    CARD: {
      hover: { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      appear: { duration: 500, easing: 'ease-out' },
      flip: { duration: 600, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' }
    },
    
    // 烹饪相关动画
    COOKING: {
      sizzle: { duration: 2000, easing: 'ease-in-out', repeat: 'infinite' },
      steam: { duration: 3000, easing: 'linear', repeat: 'infinite' },
      chop: { duration: 800, easing: 'ease-out' },
      stir: { duration: 1500, easing: 'ease-in-out', repeat: 3 }
    },
    
    // 配送动画
    DELIVERY: {
      vehicle: { duration: 2000, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' },
      route: { duration: 1500, easing: 'linear' },
      package: { duration: 400, easing: 'ease-bounce-out' }
    },
    
    // 粒子效果
    PARTICLES: {
      success: { duration: 2000, easing: 'ease-out' },
      explosion: { duration: 1000, easing: 'ease-out' },
      sparkle: { duration: 1500, easing: 'ease-in-out', repeat: 'infinite' }
    }
  };

  // 创建CSS动画
  createCSSAnimation(element: HTMLElement, keyframes: Keyframe[], config: AnimationConfig): string {
    const animationId = `anim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const animation = element.animate(keyframes, {
      duration: config.duration,
      easing: config.easing,
      delay: config.delay || 0,
      iterations: config.repeat === 'infinite' ? Infinity : (config.repeat || 1),
      direction: config.direction || 'normal',
      fill: 'forwards'
    });

    this.activeAnimations.set(animationId, animation);

    animation.addEventListener('finish', () => {
      this.activeAnimations.delete(animationId);
    });

    return animationId;
  }

  // 页面转场动画
  async pageTransition(fromElement: HTMLElement, toElement: HTMLElement, type: 'fade' | 'slide' | 'scale' = 'fade'): Promise<void> {
    const config = AnimationManager.PRESETS.PAGE_TRANSITION;
    
    switch (type) {
      case 'fade':
        await Promise.all([
          this.fadeOut(fromElement),
          this.fadeIn(toElement)
        ]);
        break;
      case 'slide':
        await this.slideTransition(fromElement, toElement);
        break;
      case 'scale':
        await this.scaleTransition(fromElement, toElement);
        break;
    }
  }

  private async fadeOut(element: HTMLElement): Promise<void> {
    return new Promise(resolve => {
      const animation = element.animate([
        { opacity: 1 },
        { opacity: 0 }
      ], AnimationManager.PRESETS.PAGE_TRANSITION.fadeIn);
      
      animation.addEventListener('finish', () => resolve());
    });
  }

  private async fadeIn(element: HTMLElement): Promise<void> {
    return new Promise(resolve => {
      element.style.opacity = '0';
      const animation = element.animate([
        { opacity: 0 },
        { opacity: 1 }
      ], AnimationManager.PRESETS.PAGE_TRANSITION.fadeIn);
      
      animation.addEventListener('finish', () => {
        element.style.opacity = '1';
        resolve();
      });
    });
  }

  private async slideTransition(fromElement: HTMLElement, toElement: HTMLElement): Promise<void> {
    const config = AnimationManager.PRESETS.PAGE_TRANSITION.slideIn;
    
    return new Promise(resolve => {
      // 滑出动画
      const slideOut = fromElement.animate([
        { transform: 'translateX(0%)' },
        { transform: 'translateX(-100%)' }
      ], config);

      // 滑入动画
      toElement.style.transform = 'translateX(100%)';
      const slideIn = toElement.animate([
        { transform: 'translateX(100%)' },
        { transform: 'translateX(0%)' }
      ], config);

      slideIn.addEventListener('finish', () => {
        toElement.style.transform = 'translateX(0%)';
        resolve();
      });
    });
  }

  private async scaleTransition(fromElement: HTMLElement, toElement: HTMLElement): Promise<void> {
    const config = AnimationManager.PRESETS.PAGE_TRANSITION.scaleIn;
    
    return new Promise(resolve => {
      // 缩小动画
      const scaleOut = fromElement.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(0.8)', opacity: 0 }
      ], config);

      // 放大动画
      toElement.style.transform = 'scale(0.8)';
      toElement.style.opacity = '0';
      const scaleIn = toElement.animate([
        { transform: 'scale(0.8)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1 }
      ], config);

      scaleIn.addEventListener('finish', () => {
        toElement.style.transform = 'scale(1)';
        toElement.style.opacity = '1';
        resolve();
      });
    });
  }

  // 按钮交互动画
  buttonHover(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'scale(1)', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' },
      { transform: 'scale(1.05)', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }
    ], AnimationManager.PRESETS.BUTTON.hover);
  }

  buttonClick(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'scale(1)' },
      { transform: 'scale(0.95)' },
      { transform: 'scale(1)' }
    ], AnimationManager.PRESETS.BUTTON.click);
  }

  buttonPulse(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.1)', opacity: 0.8 }
    ], AnimationManager.PRESETS.BUTTON.pulse);
  }

  // 卡片动画
  cardHover(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'translateY(0px) rotateX(0deg)', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
      { transform: 'translateY(-8px) rotateX(5deg)', boxShadow: '0 12px 24px rgba(0,0,0,0.2)' }
    ], AnimationManager.PRESETS.CARD.hover);
  }

  cardAppear(element: HTMLElement, delay: number = 0): string {
    const config = { ...AnimationManager.PRESETS.CARD.appear, delay };
    return this.createCSSAnimation(element, [
      { transform: 'translateY(50px) scale(0.9)', opacity: 0 },
      { transform: 'translateY(0px) scale(1)', opacity: 1 }
    ], config);
  }

  cardFlip(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'rotateY(0deg)' },
      { transform: 'rotateY(180deg)' }
    ], AnimationManager.PRESETS.CARD.flip);
  }

  // 烹饪动画
  cookingSizzle(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'translateX(0px) translateY(0px)' },
      { transform: 'translateX(2px) translateY(-1px)' },
      { transform: 'translateX(-1px) translateY(1px)' },
      { transform: 'translateX(1px) translateY(-2px)' },
      { transform: 'translateX(0px) translateY(0px)' }
    ], AnimationManager.PRESETS.COOKING.sizzle);
  }

  cookingSteam(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'translateY(0px) scale(1)', opacity: 0.8 },
      { transform: 'translateY(-20px) scale(1.2)', opacity: 0.4 },
      { transform: 'translateY(-40px) scale(1.5)', opacity: 0 }
    ], AnimationManager.PRESETS.COOKING.steam);
  }

  cookingChop(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'translateY(0px) rotate(0deg)' },
      { transform: 'translateY(-10px) rotate(-5deg)' },
      { transform: 'translateY(5px) rotate(2deg)' },
      { transform: 'translateY(0px) rotate(0deg)' }
    ], AnimationManager.PRESETS.COOKING.chop);
  }

  cookingStir(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(360deg)' }
    ], AnimationManager.PRESETS.COOKING.stir);
  }

  // 配送动画
  deliveryVehicle(element: HTMLElement, distance: number): string {
    const config = { ...AnimationManager.PRESETS.DELIVERY.vehicle, duration: distance * 10 };
    return this.createCSSAnimation(element, [
      { transform: 'translateX(0px) rotate(0deg)' },
      { transform: `translateX(${distance}px) rotate(2deg)` }
    ], config);
  }

  deliveryRoute(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { strokeDashoffset: '1000' },
      { strokeDashoffset: '0' }
    ], AnimationManager.PRESETS.DELIVERY.route);
  }

  deliveryPackage(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'translateY(-20px) rotate(-10deg)', opacity: 0 },
      { transform: 'translateY(0px) rotate(0deg)', opacity: 1 }
    ], AnimationManager.PRESETS.DELIVERY.package);
  }

  // 粒子效果动画
  createParticleSystem(container: HTMLElement, config: ParticleConfig): string {
    const particleId = `particles_${Date.now()}`;
    const particles: HTMLElement[] = [];

    for (let i = 0; i < config.count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.position = 'absolute';
      particle.style.pointerEvents = 'none';
      particle.style.borderRadius = '50%';
      
      // 随机属性
      const size = Math.random() * (config.size.max - config.size.min) + config.size.min;
      const color = config.colors[Math.floor(Math.random() * config.colors.length)];
      const speed = Math.random() * (config.speed.max - config.speed.min) + config.speed.min;
      const lifetime = Math.random() * (config.lifetime.max - config.lifetime.min) + config.lifetime.min;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = color;
      particle.style.left = `${Math.random() * container.offsetWidth}px`;
      particle.style.top = `${Math.random() * container.offsetHeight}px`;

      container.appendChild(particle);
      particles.push(particle);

      // 粒子动画
      const animation = particle.animate([
        { 
          transform: 'translate(0px, 0px) scale(1)', 
          opacity: 1 
        },
        { 
          transform: `translate(${(Math.random() - 0.5) * 200}px, ${-speed}px) scale(0)`, 
          opacity: 0 
        }
      ], {
        duration: lifetime,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });

      animation.addEventListener('finish', () => {
        particle.remove();
      });
    }

    // 清理函数
    setTimeout(() => {
      particles.forEach(particle => {
        if (particle.parentNode) {
          particle.remove();
        }
      });
    }, Math.max(...config.lifetime));

    return particleId;
  }

  // 成功效果
  successEffect(element: HTMLElement): void {
    // 创建成功粒子效果
    this.createParticleSystem(element, {
      count: 20,
      colors: ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0'],
      size: { min: 4, max: 8 },
      speed: { min: 50, max: 100 },
      lifetime: { min: 1000, max: 2000 }
    });

    // 元素缩放动画
    this.createCSSAnimation(element, [
      { transform: 'scale(1)' },
      { transform: 'scale(1.1)' },
      { transform: 'scale(1)' }
    ], { duration: 600, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' });
  }

  // 失败效果
  failureEffect(element: HTMLElement): void {
    // 创建失败粒子效果
    this.createParticleSystem(element, {
      count: 15,
      colors: ['#EF4444', '#F87171', '#FCA5A5', '#FECACA'],
      size: { min: 3, max: 6 },
      speed: { min: 30, max: 80 },
      lifetime: { min: 800, max: 1500 }
    });

    // 震动动画
    this.createCSSAnimation(element, [
      { transform: 'translateX(0px)' },
      { transform: 'translateX(-10px)' },
      { transform: 'translateX(10px)' },
      { transform: 'translateX(-5px)' },
      { transform: 'translateX(5px)' },
      { transform: 'translateX(0px)' }
    ], { duration: 500, easing: 'ease-in-out' });
  }

  // 加载动画
  loadingSpinner(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(360deg)' }
    ], { duration: 1000, easing: 'linear', repeat: 'infinite' });
  }

  // 脉冲加载动画
  loadingPulse(element: HTMLElement): string {
    return this.createCSSAnimation(element, [
      { opacity: 0.4, transform: 'scale(0.95)' },
      { opacity: 1, transform: 'scale(1)' }
    ], { duration: 1500, easing: 'ease-in-out', repeat: 'infinite', direction: 'alternate' });
  }

  // 停止动画
  stopAnimation(animationId: string): void {
    const animation = this.activeAnimations.get(animationId);
    if (animation) {
      animation.cancel();
      this.activeAnimations.delete(animationId);
    }
  }

  // 停止所有动画
  stopAllAnimations(): void {
    this.activeAnimations.forEach(animation => animation.cancel());
    this.activeAnimations.clear();
  }

  // 队列动画
  queueAnimation(id: string, animationFn: () => Promise<void>): void {
    this.animationQueue.push({ id, animation: animationFn });
    if (!this.isProcessingQueue) {
      this.processQueue();
    }
  }

  private async processQueue(): Promise<void> {
    this.isProcessingQueue = true;
    
    while (this.animationQueue.length > 0) {
      const { id, animation } = this.animationQueue.shift()!;
      try {
        await animation();
      } catch (error) {
        console.error(`动画队列执行失败 (${id}):`, error);
      }
    }
    
    this.isProcessingQueue = false;
  }

  // 获取活跃动画数量
  getActiveAnimationCount(): number {
    return this.activeAnimations.size;
  }

  // 性能监控
  getPerformanceStats(): { activeAnimations: number; queueLength: number } {
    return {
      activeAnimations: this.activeAnimations.size,
      queueLength: this.animationQueue.length
    };
  }
}

// 导出单例实例
export const animationManager = new AnimationManager();

// CSS类名常量
export const ANIMATION_CLASSES = {
  // 基础动画类
  FADE_IN: 'animate-fade-in',
  FADE_OUT: 'animate-fade-out',
  SLIDE_IN_LEFT: 'animate-slide-in-left',
  SLIDE_IN_RIGHT: 'animate-slide-in-right',
  SLIDE_IN_UP: 'animate-slide-in-up',
  SLIDE_IN_DOWN: 'animate-slide-in-down',
  SCALE_IN: 'animate-scale-in',
  SCALE_OUT: 'animate-scale-out',
  
  // 交互动画类
  HOVER_LIFT: 'hover:animate-lift',
  HOVER_GLOW: 'hover:animate-glow',
  CLICK_BOUNCE: 'active:animate-bounce',
  
  // 特效动画类
  PULSE: 'animate-pulse',
  SPIN: 'animate-spin',
  BOUNCE: 'animate-bounce',
  SHAKE: 'animate-shake',
  
  // 游戏特定动画类
  COOKING_SIZZLE: 'animate-cooking-sizzle',
  DELIVERY_MOVE: 'animate-delivery-move',
  SUCCESS_GLOW: 'animate-success-glow',
  FAILURE_SHAKE: 'animate-failure-shake'
};

// 动画工具函数
export const AnimationUtils = {
  // 延迟执行
  delay: (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms)),
  
  // 缓动函数
  easing: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  },
  
  // 随机动画延迟
  randomDelay: (min: number, max: number): number => Math.random() * (max - min) + min,
  
  // 批量动画
  batchAnimate: async (elements: HTMLElement[], animationFn: (element: HTMLElement, index: number) => Promise<void>, stagger: number = 100): Promise<void> => {
    const promises = elements.map((element, index) => 
      AnimationUtils.delay(index * stagger).then(() => animationFn(element, index))
    );
    await Promise.all(promises);
  }
};