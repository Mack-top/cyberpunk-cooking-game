import React, { useEffect, useState, useCallback } from 'react';
import { useMobile } from '../../hooks/useMobile';

interface MobileOptimizerProps {
  children: React.ReactNode;
  enableTouchGestures?: boolean;
  enablePerformanceMode?: boolean;
}

export const MobileOptimizer: React.FC<MobileOptimizerProps> = ({
  children,
  enableTouchGestures = true,
  enablePerformanceMode = true
}) => {
  const isMobile = useMobile();
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);
  const [isPerformanceMode, setIsPerformanceMode] = useState(false);

  // 触摸手势处理
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (!enableTouchGestures) return;
    
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  }, [enableTouchGestures]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!enableTouchGestures) return;
    
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  }, [enableTouchGestures]);

  const handleTouchEnd = useCallback(() => {
    if (!enableTouchGestures || !touchStart || !touchEnd) return;

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY);
    const minSwipeDistance = 50;

    if (isHorizontalSwipe && Math.abs(distanceX) > minSwipeDistance) {
      if (distanceX > 0) {
        // 向左滑动
        console.log('Swipe left');
      } else {
        // 向右滑动
        console.log('Swipe right');
      }
    } else if (!isHorizontalSwipe && Math.abs(distanceY) > minSwipeDistance) {
      if (distanceY > 0) {
        // 向上滑动
        console.log('Swipe up');
      } else {
        // 向下滑动
        console.log('Swipe down');
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  }, [enableTouchGestures, touchStart, touchEnd]);

  // 性能模式优化
  useEffect(() => {
    if (!isMobile || !enablePerformanceMode) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPerformanceMode(true);
        // 降低动画帧率
        document.body.style.setProperty('--animation-duration', '0.3s');
      } else {
        setIsPerformanceMode(false);
        document.body.style.setProperty('--animation-duration', '0.2s');
      }
    };

    const handleBatteryChange = (e: any) => {
      if (e.level < 0.2) {
        setIsPerformanceMode(true);
        // 低电量时启用性能模式
        document.body.style.setProperty('--animation-duration', '0.4s');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // 电池状态监听（如果支持
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        battery.addEventListener('levelchange', handleBatteryChange);
      });
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isMobile, enablePerformanceMode]);

  // 移动端特定的样式优化
  useEffect(() => {
    if (!isMobile) return;

    // 防止双击缩放
    let lastTouchEnd = 0;
    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };

    document.addEventListener('touchend', handleTouchEnd, false);

    // 设置视口
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
    }

    return () => {
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isMobile]);

  // 触摸手势事件
  const touchProps = enableTouchGestures ? {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd
  } : {};

  return (
    <div
      className={`mobile-optimizer ${isMobile ? 'mobile' : 'desktop'} ${isPerformanceMode ? 'performance-mode' : ''}`}
      {...touchProps}
    >
      {children}
    </div>
  );
};

// 移动端优化的样式
export const mobileStyles = `
  .mobile-optimizer.mobile {
    /* 触摸优化 */
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
    
    /* 性能优化 */
    will-change: transform;
    transform: translateZ(0);
    
    /* 触摸反馈 */
    touch-action: pan-x pan-y;
  }
  
  .mobile-optimizer.performance-mode {
    /* 性能模式下的优化 */
    --animation-duration: 0.4s;
    
    /* 减少动画 */
    * {
      animation-duration: var(--animation-duration) !important;
      transition-duration: var(--animation-duration) !important;
    }
    
    /* 禁用阴影和渐*/
    * {
      box-shadow: none !important;
      background-image: none !important;
    }
  }
  
  /* 移动端响应式布局 */
  @media (max-width: 768px) {
    .mobile-optimizer .game-container {
      padding: 10px;
      margin: 0;
    }
    
    .mobile-optimizer .button {
      min-height: 44px;
      min-width: 44px;
      font-size: 16px;
    }
    
    .mobile-optimizer .navigation-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      top: auto;
      border-radius: 20px 20px 0 0;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
    }
  }
  
  /* 触摸手势指示*/
  .mobile-optimizer .swipe-indicator {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 10px 20px;
    border-radius: 20px;
    font-size: 14px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s;
  }
  
  .mobile-optimizer .swipe-indicator.show {
    opacity: 1;
  }
`; 
