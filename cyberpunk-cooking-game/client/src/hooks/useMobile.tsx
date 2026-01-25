import { useState, useEffect } from 'react';

interface MobileInfo {
  isMobile: boolean;
  isTablet: boolean;
  isPhone: boolean;
  orientation: 'portrait' | 'landscape';
  screenSize: {
    width: number;
    height: number;
  };
  devicePixelRatio: number;
  touchSupport: boolean;
  batteryLevel?: number;
  isLowPowerMode?: boolean;
}

export const useMobile = (): MobileInfo => {
  const [mobileInfo, setMobileInfo] = useState<MobileInfo>({
    isMobile: false,
    isTablet: false,
    isPhone: false,
    orientation: 'portrait',
    screenSize: {
      width: window.innerWidth,
      height: window.innerHeight
    },
    devicePixelRatio: window.devicePixelRatio || 1,
    touchSupport: 'ontouchstart' in window,
    batteryLevel: undefined,
    isLowPowerMode: undefined
  });

  useEffect(() => {
    const updateMobileInfo = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // 检测设备类
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /mobile|android|iphone|ipad|phone/i.test(userAgent);
      const isTabletDevice = /tablet|ipad/i.test(userAgent);
      const isPhoneDevice = isMobileDevice && !isTabletDevice;
      
      // 检测屏幕方
      const orientation = width > height ? 'landscape' : 'portrait';
      
      // 检测触摸支
      const touchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      
      setMobileInfo(prev => ({
        ...prev,
        isMobile: isMobileDevice,
        isTablet: isTabletDevice,
        isPhone: isPhoneDevice,
        orientation,
        screenSize: { width, height },
        touchSupport
      }));
    };

    // 监听窗口大小变化
    const handleResize = () => {
      updateMobileInfo();
    };

    // 监听方向变化
    const handleOrientationChange = () => {
      setTimeout(updateMobileInfo, 100);
    };

    // 检测电池状
    const detectBattery = async () => {
      if ('getBattery' in navigator) {
        try {
          const battery = await (navigator as any).getBattery();
          const updateBatteryInfo = () => {
            setMobileInfo(prev => ({
              ...prev,
              batteryLevel: battery.level,
              isLowPowerMode: battery.level < 0.2
            }));
          };
          
          updateBatteryInfo();
          battery.addEventListener('levelchange', updateBatteryInfo);
          battery.addEventListener('chargingchange', updateBatteryInfo);
          
          return () => {
            battery.removeEventListener('levelchange', updateBatteryInfo);
            battery.removeEventListener('chargingchange', updateBatteryInfo);
          };
        } catch (error) {
          console.warn('Battery API not supported:', error);
        }
      }
    };

    // 初始
    updateMobileInfo();
    detectBattery();

    // 添加事件监听
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  return mobileInfo;
};

// 便捷的移动端检Hook
export const useIsMobile = (): boolean => {
  const { isMobile } = useMobile();
  return isMobile;
};

// 便捷的平板检Hook
export const useIsTablet = (): boolean => {
  const { isTablet } = useMobile();
  return isTablet;
};

// 便捷的手机检Hook
export const useIsPhone = (): boolean => {
  const { isPhone } = useMobile();
  return isPhone;
};

// 便捷的屏幕方向检Hook
export const useOrientation = (): 'portrait' | 'landscape' => {
  const { orientation } = useMobile();
  return orientation;
};

// 便捷的触摸支持检Hook
export const useTouchSupport = (): boolean => {
  const { touchSupport } = useMobile();
  return touchSupport;
};

// 便捷的电池状态检Hook
export const useBattery = (): { level?: number; isLowPowerMode?: boolean } => {
  const { batteryLevel, isLowPowerMode } = useMobile();
  return { level: batteryLevel, isLowPowerMode };
}; 
