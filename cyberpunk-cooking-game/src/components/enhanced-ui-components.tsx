import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { animationManager, ANIMATION_CLASSES, AnimationUtils } from '@/data/animation-system';
import { performanceOptimizer, responsiveOptimizer } from '@/data/performance-optimizer';

// 增强的动画卡片组件
interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  animationType?: 'fade' | 'slide' | 'scale' | 'flip';
  delay?: number;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  className = '',
  animationType = 'fade',
  delay = 0,
  onClick,
  hoverEffect = true
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // 使用Intersection Observer检测元素进入视口
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // 延迟执行动画
          setTimeout(() => {
            switch (animationType) {
              case 'fade':
                animationManager.cardAppear(card, delay);
                break;
              case 'slide':
                animationManager.createCSSAnimation(card, [
                  { transform: 'translateX(-50px)', opacity: 0 },
                  { transform: 'translateX(0px)', opacity: 1 }
                ], { duration: 500, easing: 'ease-out', delay });
                break;
              case 'scale':
                animationManager.createCSSAnimation(card, [
                  { transform: 'scale(0.8)', opacity: 0 },
                  { transform: 'scale(1)', opacity: 1 }
                ], { duration: 400, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', delay });
                break;
              case 'flip':
                animationManager.cardFlip(card);
                break;
            }
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, [animationType, delay, isVisible]);

  const handleMouseEnter = useCallback(() => {
    if (hoverEffect && cardRef.current) {
      animationManager.cardHover(cardRef.current);
    }
  }, [hoverEffect]);

  const handleClick = useCallback(() => {
    if (cardRef.current) {
      animationManager.buttonClick(cardRef.current);
    }
    onClick?.();
  }, [onClick]);

  return (
    <Card
      ref={cardRef}
      className={`transition-all duration-300 cursor-pointer ${className}`}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {children}
    </Card>
  );
};

// 增强的按钮组件
interface EnhancedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  animationType?: 'hover' | 'pulse' | 'bounce';
}

export const EnhancedButton: React.FC<EnhancedButtonProps> = ({
  children,
  onClick,
  variant = 'default',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  animationType = 'hover'
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseEnter = useCallback(() => {
    if (!disabled && !loading && buttonRef.current) {
      if (animationType === 'hover') {
        animationManager.buttonHover(buttonRef.current);
      } else if (animationType === 'pulse') {
        animationManager.buttonPulse(buttonRef.current);
      }
    }
  }, [disabled, loading, animationType]);

  const handleClick = useCallback(() => {
    if (!disabled && !loading && buttonRef.current) {
      animationManager.buttonClick(buttonRef.current);
      
      // 延迟执行onClick以配合动画
      setTimeout(() => {
        onClick?.();
      }, 150);
    }
  }, [disabled, loading, onClick]);

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white';
      case 'secondary':
        return 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white';
      case 'success':
        return 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white';
      case 'danger':
        return 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white';
      default:
        return 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'lg':
        return 'px-6 py-3 text-lg';
      default:
        return 'px-4 py-2 text-base';
    }
  };

  return (
    <Button
      ref={buttonRef}
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        font-mono rounded-lg transition-all duration-200
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>加载中...</span>
        </div>
      ) : (
        children
      )}
    </Button>
  );
};

// 增强的进度条组件
interface EnhancedProgressProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  animated?: boolean;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const EnhancedProgress: React.FC<EnhancedProgressProps> = ({
  value,
  max = 100,
  label,
  showPercentage = true,
  animated = true,
  color = 'blue',
  size = 'md',
  className = ''
}) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (animated) {
      // 动画更新进度值
      const startValue = displayValue;
      const endValue = (value / max) * 100;
      const duration = 1000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // 使用缓动函数
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (endValue - startValue) * easeOutCubic;
        
        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      setDisplayValue((value / max) * 100);
    }
  }, [value, max, animated, displayValue]);

  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return 'bg-gradient-to-r from-green-500 to-emerald-500';
      case 'yellow':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      case 'red':
        return 'bg-gradient-to-r from-red-500 to-pink-500';
      case 'purple':
        return 'bg-gradient-to-r from-purple-500 to-indigo-500';
      default:
        return 'bg-gradient-to-r from-blue-500 to-cyan-500';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-2';
      case 'lg':
        return 'h-6';
      default:
        return 'h-4';
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-300">{label}</span>
          {showPercentage && (
            <span className="text-sm text-gray-400">{Math.round(displayValue)}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-700 rounded-full overflow-hidden ${getSizeClasses()}`}>
        <div
          ref={progressRef}
          className={`${getColorClasses()} ${getSizeClasses()} rounded-full transition-all duration-300 relative overflow-hidden`}
          style={{ width: `${displayValue}%` }}
        >
          {animated && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          )}
        </div>
      </div>
    </div>
  );
};

// 粒子效果组件
interface ParticleEffectProps {
  type: 'success' | 'failure' | 'explosion' | 'sparkle';
  trigger?: boolean;
  className?: string;
}

export const ParticleEffect: React.FC<ParticleEffectProps> = ({
  type,
  trigger = false,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (trigger && containerRef.current) {
      const container = containerRef.current;
      
      switch (type) {
        case 'success':
          animationManager.createParticleSystem(container, {
            count: 20,
            colors: ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0'],
            size: { min: 4, max: 8 },
            speed: { min: 50, max: 100 },
            lifetime: { min: 1000, max: 2000 }
          });
          break;
        case 'failure':
          animationManager.createParticleSystem(container, {
            count: 15,
            colors: ['#EF4444', '#F87171', '#FCA5A5', '#FECACA'],
            size: { min: 3, max: 6 },
            speed: { min: 30, max: 80 },
            lifetime: { min: 800, max: 1500 }
          });
          break;
        case 'explosion':
          animationManager.createParticleSystem(container, {
            count: 30,
            colors: ['#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A'],
            size: { min: 6, max: 12 },
            speed: { min: 80, max: 150 },
            lifetime: { min: 1200, max: 2500 }
          });
          break;
        case 'sparkle':
          animationManager.createParticleSystem(container, {
            count: 25,
            colors: ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE'],
            size: { min: 2, max: 6 },
            speed: { min: 20, max: 60 },
            lifetime: { min: 1500, max: 3000 }
          });
          break;
      }
    }
  }, [trigger, type]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    />
  );
};

// 加载动画组件
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'purple' | 'green' | 'white';
  type?: 'spinner' | 'pulse' | 'dots';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'blue',
  type = 'spinner',
  className = ''
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-4 h-4';
      case 'lg':
        return 'w-8 h-8';
      default:
        return 'w-6 h-6';
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case 'purple':
        return 'border-purple-500';
      case 'green':
        return 'border-green-500';
      case 'white':
        return 'border-white';
      default:
        return 'border-blue-500';
    }
  };

  if (type === 'spinner') {
    return (
      <div className={`${className} flex items-center justify-center`}>
        <div
          className={`
            ${getSizeClasses()}
            ${getColorClasses()}
            border-2 border-t-transparent rounded-full animate-spin
          `}
        />
      </div>
    );
  }

  if (type === 'pulse') {
    return (
      <div className={`${className} flex items-center justify-center`}>
        <div
          className={`
            ${getSizeClasses()}
            ${color === 'blue' ? 'bg-blue-500' : 
              color === 'purple' ? 'bg-purple-500' :
              color === 'green' ? 'bg-green-500' : 'bg-white'}
            rounded-full animate-pulse
          `}
        />
      </div>
    );
  }

  if (type === 'dots') {
    return (
      <div className={`${className} flex items-center justify-center space-x-1`}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`
              w-2 h-2
              ${color === 'blue' ? 'bg-blue-500' : 
                color === 'purple' ? 'bg-purple-500' :
                color === 'green' ? 'bg-green-500' : 'bg-white'}
              rounded-full animate-bounce
            `}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    );
  }

  return null;
};

// 响应式容器组件
interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  breakpoint?: 'mobile' | 'tablet' | 'desktop';
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className = '',
  breakpoint
}) => {
  const [currentBreakpoint, setCurrentBreakpoint] = useState(responsiveOptimizer.getBreakpoint());

  useEffect(() => {
    const handleBreakpointChange = (newBreakpoint: string) => {
      setCurrentBreakpoint(newBreakpoint);
    };

    responsiveOptimizer.onBreakpointChange('responsive-container', handleBreakpointChange);

    return () => {
      responsiveOptimizer.removeBreakpointCallback('responsive-container');
    };
  }, []);

  // 如果指定了断点且当前断点不匹配，则不渲染
  if (breakpoint && currentBreakpoint !== breakpoint) {
    return null;
  }

  const getResponsiveClasses = () => {
    switch (currentBreakpoint) {
      case 'mobile':
        return 'px-4 py-2';
      case 'tablet':
        return 'px-6 py-4';
      case 'desktop':
      case 'large':
        return 'px-8 py-6';
      default:
        return 'px-4 py-2';
    }
  };

  return (
    <div className={`${getResponsiveClasses()} ${className}`}>
      {children}
    </div>
  );
};

// 性能监控组件
interface PerformanceMonitorProps {
  showFPS?: boolean;
  showMemory?: boolean;
  className?: string;
}

export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  showFPS = true,
  showMemory = true,
  className = ''
}) => {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    performanceOptimizer.startMonitoring();

    const interval = setInterval(() => {
      const currentMetrics = performanceOptimizer.getCurrentPerformance();
      const averageMetrics = performanceOptimizer.getAveragePerformance();
      
      setMetrics({
        current: currentMetrics,
        average: averageMetrics
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      performanceOptimizer.stopMonitoring();
    };
  }, []);

  if (!metrics) return null;

  return (
    <div className={`fixed top-4 right-4 bg-black/80 backdrop-blur-md rounded-lg p-3 text-xs font-mono z-50 ${className}`}>
      <div className="text-cyan-400 font-bold mb-2">性能监控</div>
      
      {showFPS && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-gray-300">FPS:</span>
          <span className={`font-bold ${
            metrics.average.fps >= 50 ? 'text-green-400' :
            metrics.average.fps >= 30 ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {metrics.average.fps || 0}
          </span>
        </div>
      )}
      
      {showMemory && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-gray-300">内存:</span>
          <span className={`font-bold ${
            metrics.average.memoryUsage < 50 ? 'text-green-400' :
            metrics.average.memoryUsage < 100 ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {metrics.average.memoryUsage || 0}MB
          </span>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <span className="text-gray-300">动画:</span>
        <span className="text-blue-400 font-bold">
          {metrics.average.animationCount || 0}
        </span>
      </div>
    </div>
  );
};

// 导出所有组件
export {
  AnimatedCard,
  EnhancedButton,
  EnhancedProgress,
  ParticleEffect,
  LoadingSpinner,
  ResponsiveContainer,
  PerformanceMonitor
};