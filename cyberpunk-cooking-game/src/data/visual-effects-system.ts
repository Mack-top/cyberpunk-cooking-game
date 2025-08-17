/**
 * 赛博朋克烹饪游戏 - 视觉特效系统
 * 提供丰富的视觉反馈和特效
 */

export interface ParticleConfig {
  count: number;
  lifetime: number;
  speed: number;
  size: number;
  color: string;
  opacity: number;
  gravity: number;
  spread: number;
}

export interface VisualEffect {
  id: string;
  name: string;
  type: 'particle' | 'animation' | 'shader' | 'ui';
  duration: number;
  config: any;
  trigger?: string;
}

export interface AnimationConfig {
  duration: number;
  easing: string;
  delay: number;
  iterations: number;
  direction: 'normal' | 'reverse' | 'alternate';
}

class VisualEffectsSystem {
  private activeEffects: Map<string, any> = new Map();
  private effectTemplates: Map<string, VisualEffect> = new Map();
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private animationFrame: number | null = null;
  private particles: Particle[] = [];

  constructor() {
    this.setupEffectTemplates();
  }

  // 初始化画布
  initializeCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.startRenderLoop();
  }

  private setupEffectTemplates(): void {
    // 粒子特效模板
    this.effectTemplates.set('cooking-steam', {
      id: 'cooking-steam',
      name: '烹饪蒸汽',
      type: 'particle',
      duration: 2000,
      config: {
        count: 20,
        lifetime: 1500,
        speed: 0.5,
        size: 3,
        color: '#ffffff',
        opacity: 0.6,
        gravity: -0.1,
        spread: 30
      }
    });

    this.effectTemplates.set('ingredient-sparkle', {
      id: 'ingredient-sparkle',
      name: '食材闪光',
      type: 'particle',
      duration: 1000,
      config: {
        count: 15,
        lifetime: 800,
        speed: 1.0,
        size: 2,
        color: '#ffd700',
        opacity: 0.8,
        gravity: 0,
        spread: 45
      }
    });

    this.effectTemplates.set('quality-burst', {
      id: 'quality-burst',
      name: '品质爆发',
      type: 'particle',
      duration: 1500,
      config: {
        count: 30,
        lifetime: 1200,
        speed: 2.0,
        size: 4,
        color: '#00ffff',
        opacity: 0.9,
        gravity: 0.05,
        spread: 60
      }
    });

    this.effectTemplates.set('cyber-glitch', {
      id: 'cyber-glitch',
      name: '赛博故障',
      type: 'shader',
      duration: 500,
      config: {
        intensity: 0.3,
        frequency: 10,
        colorShift: true,
        scanlines: true
      }
    });

    this.effectTemplates.set('neon-glow', {
      id: 'neon-glow',
      name: '霓虹发光',
      type: 'animation',
      duration: 2000,
      config: {
        glowColor: '#00ffff',
        intensity: 0.8,
        pulseSpeed: 1.5,
        spread: 10
      }
    });

    this.effectTemplates.set('success-explosion', {
      id: 'success-explosion',
      name: '成功爆炸',
      type: 'particle',
      duration: 2000,
      config: {
        count: 50,
        lifetime: 1500,
        speed: 3.0,
        size: 5,
        color: '#00ff00',
        opacity: 1.0,
        gravity: 0.1,
        spread: 90
      }
    });
  }

  // 播放特效
  playEffect(effectId: string, position: { x: number; y: number }, options: any = {}): string {
    const template = this.effectTemplates.get(effectId);
    if (!template) {
      console.warn(`特效模板不存在: ${effectId}`);
      return '';
    }

    const instanceId = `${effectId}_${Date.now()}_${Math.random()}`;
    const effect = {
      ...template,
      id: instanceId,
      position,
      startTime: Date.now(),
      options: { ...template.config, ...options }
    };

    this.activeEffects.set(instanceId, effect);

    // 根据特效类型执行不同的逻辑
    switch (template.type) {
      case 'particle':
        this.createParticleEffect(effect);
        break;
      case 'animation':
        this.createAnimationEffect(effect);
        break;
      case 'shader':
        this.createShaderEffect(effect);
        break;
      case 'ui':
        this.createUIEffect(effect);
        break;
    }

    // 设置自动清理
    setTimeout(() => {
      this.stopEffect(instanceId);
    }, template.duration);

    return instanceId;
  }

  // 创建粒子特效
  private createParticleEffect(effect: any): void {
    const { position, options } = effect;
    
    for (let i = 0; i < options.count; i++) {
      const angle = (Math.PI * 2 * i) / options.count + (Math.random() - 0.5) * (options.spread * Math.PI / 180);
      const speed = options.speed * (0.5 + Math.random() * 0.5);
      
      const particle = new Particle({
        x: position.x,
        y: position.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: options.size * (0.5 + Math.random() * 0.5),
        color: options.color,
        opacity: options.opacity,
        lifetime: options.lifetime * (0.8 + Math.random() * 0.4),
        gravity: options.gravity
      });

      this.particles.push(particle);
    }
  }

  // 创建动画特效
  private createAnimationEffect(effect: any): void {
    const { position, options } = effect;
    
    // 创建DOM元素进行动画
    const element = document.createElement('div');
    element.className = 'visual-effect-animation';
    element.style.position = 'absolute';
    element.style.left = `${position.x}px`;
    element.style.top = `${position.y}px`;
    element.style.pointerEvents = 'none';
    element.style.zIndex = '1000';

    // 应用特效样式
    switch (effect.id.split('_')[0]) {
      case 'neon-glow':
        this.applyNeonGlowEffect(element, options);
        break;
      default:
        this.applyDefaultAnimationEffect(element, options);
    }

    document.body.appendChild(element);

    // 清理元素
    setTimeout(() => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    }, effect.duration);
  }

  // 应用霓虹发光效果
  private applyNeonGlowEffect(element: HTMLElement, options: any): void {
    element.innerHTML = '✨';
    element.style.fontSize = '24px';
    element.style.color = options.glowColor;
    element.style.textShadow = `
      0 0 5px ${options.glowColor},
      0 0 10px ${options.glowColor},
      0 0 15px ${options.glowColor},
      0 0 20px ${options.glowColor}
    `;
    
    // 添加脉冲动画
    element.style.animation = `neonPulse ${options.pulseSpeed}s ease-in-out infinite alternate`;
    
    // 动态添加CSS动画
    if (!document.getElementById('neon-pulse-keyframes')) {
      const style = document.createElement('style');
      style.id = 'neon-pulse-keyframes';
      style.textContent = `
        @keyframes neonPulse {
          0% { 
            opacity: 0.6; 
            transform: scale(1); 
          }
          100% { 
            opacity: 1; 
            transform: scale(1.2); 
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // 应用默认动画效果
  private applyDefaultAnimationEffect(element: HTMLElement, options: any): void {
    element.innerHTML = '⭐';
    element.style.fontSize = '20px';
    element.style.animation = 'fadeOutUp 1s ease-out forwards';
    
    // 添加默认动画CSS
    if (!document.getElementById('default-effect-keyframes')) {
      const style = document.createElement('style');
      style.id = 'default-effect-keyframes';
      style.textContent = `
        @keyframes fadeOutUp {
          0% { 
            opacity: 1; 
            transform: translateY(0); 
          }
          100% { 
            opacity: 0; 
            transform: translateY(-50px); 
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // 创建着色器特效
  private createShaderEffect(effect: any): void {
    const { options } = effect;
    
    // 应用CSS滤镜模拟着色器效果
    const targetElement = document.body;
    const originalFilter = targetElement.style.filter;
    
    if (effect.id.includes('cyber-glitch')) {
      this.applyCyberGlitchEffect(targetElement, options);
      
      setTimeout(() => {
        targetElement.style.filter = originalFilter;
      }, effect.duration);
    }
  }

  // 应用赛博故障效果
  private applyCyberGlitchEffect(element: HTMLElement, options: any): void {
    const glitchFrames = 10;
    let currentFrame = 0;
    
    const glitchInterval = setInterval(() => {
      if (currentFrame >= glitchFrames) {
        clearInterval(glitchInterval);
        element.style.filter = '';
        return;
      }
      
      const intensity = options.intensity * Math.random();
      const hueShift = options.colorShift ? Math.random() * 360 : 0;
      
      element.style.filter = `
        hue-rotate(${hueShift}deg) 
        saturate(${1 + intensity}) 
        contrast(${1 + intensity * 0.5})
        brightness(${1 + intensity * 0.3})
      `;
      
      currentFrame++;
    }, 50);
  }

  // 创建UI特效
  private createUIEffect(effect: any): void {
    // UI特效逻辑
    console.log('创建UI特效:', effect);
  }

  // 停止特效
  stopEffect(effectId: string): void {
    this.activeEffects.delete(effectId);
  }

  // 停止所有特效
  stopAllEffects(): void {
    this.activeEffects.clear();
    this.particles = [];
  }

  // 渲染循环
  private startRenderLoop(): void {
    const render = () => {
      this.updateParticles();
      this.renderParticles();
      this.animationFrame = requestAnimationFrame(render);
    };
    render();
  }

  // 更新粒子
  private updateParticles(): void {
    this.particles = this.particles.filter(particle => {
      particle.update();
      return particle.isAlive();
    });
  }

  // 渲染粒子
  private renderParticles(): void {
    if (!this.ctx || !this.canvas) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(particle => {
      particle.render(this.ctx!);
    });
  }

  // 获取活跃特效数量
  getActiveEffectCount(): number {
    return this.activeEffects.size + this.particles.length;
  }

  // 清理资源
  dispose(): void {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    this.stopAllEffects();
  }
}

// 粒子类
class Particle {
  private x: number;
  private y: number;
  private vx: number;
  private vy: number;
  private size: number;
  private color: string;
  private opacity: number;
  private maxLifetime: number;
  private lifetime: number;
  private gravity: number;

  constructor(config: any) {
    this.x = config.x;
    this.y = config.y;
    this.vx = config.vx;
    this.vy = config.vy;
    this.size = config.size;
    this.color = config.color;
    this.opacity = config.opacity;
    this.maxLifetime = config.lifetime;
    this.lifetime = config.lifetime;
    this.gravity = config.gravity;
  }

  update(): void {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.lifetime--;
    
    // 淡出效果
    this.opacity = (this.lifetime / this.maxLifetime) * this.opacity;
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  isAlive(): boolean {
    return this.lifetime > 0 && this.opacity > 0.01;
  }
}

// 特效触发器管理
class EffectTriggerManager {
  private visualEffects: VisualEffectsSystem;
  private triggers: Map<string, any> = new Map();

  constructor(visualEffects: VisualEffectsSystem) {
    this.visualEffects = visualEffects;
    this.setupDefaultTriggers();
  }

  private setupDefaultTriggers(): void {
    // 烹饪相关触发器
    this.registerTrigger('cooking.ingredient.add', {
      effect: 'ingredient-sparkle',
      position: 'cursor',
      conditions: { hasIngredient: true }
    });

    this.registerTrigger('cooking.quality.excellent', {
      effect: 'quality-burst',
      position: 'center',
      conditions: { quality: 'excellent' }
    });

    this.registerTrigger('cooking.complete', {
      effect: 'success-explosion',
      position: 'center',
      delay: 500
    });

    // UI相关触发器
    this.registerTrigger('ui.button.success', {
      effect: 'neon-glow',
      position: 'element',
      conditions: { success: true }
    });

    this.registerTrigger('ui.achievement.unlock', {
      effect: 'success-explosion',
      position: 'center',
      delay: 200
    });

    // 游戏事件触发器
    this.registerTrigger('game.levelup', {
      effect: 'quality-burst',
      position: 'center',
      conditions: { levelUp: true }
    });
  }

  registerTrigger(eventName: string, config: any): void {
    this.triggers.set(eventName, config);
  }

  triggerEffect(eventName: string, context: any = {}): void {
    const trigger = this.triggers.get(eventName);
    if (!trigger) return;

    // 检查条件
    if (trigger.conditions && !this.checkConditions(trigger.conditions, context)) {
      return;
    }

    // 获取位置
    const position = this.getEffectPosition(trigger.position, context);
    
    // 延迟执行
    const delay = trigger.delay || 0;
    setTimeout(() => {
      this.visualEffects.playEffect(trigger.effect, position, context);
    }, delay);
  }

  private checkConditions(conditions: any, context: any): boolean {
    for (const [key, value] of Object.entries(conditions)) {
      if (context[key] !== value) {
        return false;
      }
    }
    return true;
  }

  private getEffectPosition(positionType: string, context: any): { x: number; y: number } {
    switch (positionType) {
      case 'cursor':
        return { x: context.mouseX || 0, y: context.mouseY || 0 };
      case 'center':
        return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      case 'element':
        if (context.element) {
          const rect = context.element.getBoundingClientRect();
          return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }
        return { x: 0, y: 0 };
      default:
        return { x: context.x || 0, y: context.y || 0 };
    }
  }
}

// 全局实例
export const visualEffectsSystem = new VisualEffectsSystem();
export const effectTriggerManager = new EffectTriggerManager(visualEffectsSystem);

// 便捷函数
export const playVisualEffect = (effectId: string, position: { x: number; y: number }, options?: any) => {
  return visualEffectsSystem.playEffect(effectId, position, options);
};

export const triggerVisualEffect = (eventName: string, context?: any) => {
  effectTriggerManager.triggerEffect(eventName, context);
};

export const initializeVisualEffects = (canvas: HTMLCanvasElement) => {
  visualEffectsSystem.initializeCanvas(canvas);
};

// 预定义的视觉特效常量
export const VISUAL_EFFECTS = {
  COOKING: {
    STEAM: 'cooking-steam',
    SPARKLE: 'ingredient-sparkle',
    QUALITY_BURST: 'quality-burst',
    SUCCESS_EXPLOSION: 'success-explosion'
  },
  UI: {
    NEON_GLOW: 'neon-glow',
    CYBER_GLITCH: 'cyber-glitch'
  }
};

export const EFFECT_TRIGGERS = {
  COOKING: {
    INGREDIENT_ADD: 'cooking.ingredient.add',
    QUALITY_EXCELLENT: 'cooking.quality.excellent',
    COMPLETE: 'cooking.complete'
  },
  UI: {
    BUTTON_SUCCESS: 'ui.button.success',
    ACHIEVEMENT_UNLOCK: 'ui.achievement.unlock'
  },
  GAME: {
    LEVELUP: 'game.levelup'
  }
};
