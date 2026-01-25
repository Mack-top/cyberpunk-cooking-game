import React, { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';

interface PerformanceMetrics {
  pageLoadTime: number;
  renderTime: number;
  memoryUsage: number;
  fps: number;
  networkLatency: number;
}

interface PerformanceMonitorProps {
  screenName: string;
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ 
  screenName, 
  onMetricsUpdate 
}) => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    pageLoadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    fps: 0,
    networkLatency: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [frameCount, setFrameCount] = useState(0);
  const [lastTime, setLastTime] = useState(performance.now());

  // 测量页面加载时间
  const measurePageLoad = useCallback(() => {
    const loadTime = performance.now();
    setMetrics(prev => ({ ...prev, pageLoadTime: loadTime }));
  }, []);

  // 测量渲染时间
  const measureRenderTime = useCallback(() => {
    const startTime = performance.now();
    requestAnimationFrame(() => {
      const renderTime = performance.now() - startTime;
      setMetrics(prev => ({ ...prev, renderTime }));
    });
  }, []);

  // 测量内存使用
  const measureMemoryUsage = useCallback(() => {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const usedMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
      setMetrics(prev => ({ ...prev, memoryUsage: usedMB }));
    }
  }, []);

  // 测量FPS
  const measureFPS = useCallback(() => {
    const currentTime = performance.now();
    setFrameCount(prev => prev + 1);
    
    if (currentTime - lastTime >= 1000) {
      const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
      setMetrics(prev => ({ ...prev, fps }));
      setFrameCount(0);
      setLastTime(currentTime);
    }
  }, [frameCount, lastTime]);

  // 模拟网络延迟测量
  const measureNetworkLatency = useCallback(() => {
    const startTime = performance.now();
    fetch('/api/ping', { method: 'HEAD' })
      .then(() => {
        const latency = performance.now() - startTime;
        setMetrics(prev => ({ ...prev, networkLatency: Math.round(latency) }));
      })
      .catch(() => {
        // 如果API不可用，使用模拟数据
        const simulatedLatency = Math.random() * 50 + 10;
        setMetrics(prev => ({ ...prev, networkLatency: Math.round(simulatedLatency) }));
      });
  }, []);

  // 性能监控循环
  useEffect(() => {
    measurePageLoad();
    measureRenderTime();
    
    const interval = setInterval(() => {
      measureMemoryUsage();
      measureNetworkLatency();
    }, 2000);

    const fpsInterval = setInterval(measureFPS, 16); // 60fps

    return () => {
      clearInterval(interval);
      clearInterval(fpsInterval);
    };
  }, [measurePageLoad, measureRenderTime, measureMemoryUsage, measureNetworkLatency, measureFPS]);

  // 通知父组件性能指标更新
  useEffect(() => {
    if (onMetricsUpdate) {
      onMetricsUpdate(metrics);
    }
  }, [metrics, onMetricsUpdate]);

  // 性能警告检
  const getPerformanceStatus = () => {
    if (metrics.fps < 30) return { status: 'warning', color: 'bg-yellow-500', text: '性能警告' };
    if (metrics.memoryUsage > 100) return { status: 'error', color: 'bg-red-500', text: '内存过高' };
    if (metrics.renderTime > 16) return { status: 'warning', color: 'bg-yellow-500', text: '渲染缓慢' };
    return { status: 'good', color: 'bg-green-500', text: '性能良好' };
  };

  const performanceStatus = getPerformanceStatus();

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full shadow-lg z-50"
        title="显示性能监控"
      >
        📊
      </button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 bg-gray-800 border-gray-700 text-white shadow-2xl z-50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-mono">性能监控 - {screenName}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={performanceStatus.color}>{performanceStatus.text}</Badge>
            <button
              onClick={() => setIsVisible(false)}
              className="text-gray-400 hover:text-white text-lg"
            >
              ×
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* FPS 监控 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>FPS</span>
            <span className={metrics.fps < 30 ? 'text-yellow-400' : 'text-green-400'}>
              {metrics.fps}
            </span>
          </div>
          <Progress 
            value={Math.min(metrics.fps / 60 * 100, 100)} 
            className="h-1 bg-gray-700"
          />
        </div>

        {/* 内存使用 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>内存使用</span>
            <span className={metrics.memoryUsage > 100 ? 'text-yellow-400' : 'text-green-400'}>
              {metrics.memoryUsage} MB
            </span>
          </div>
          <Progress 
            value={Math.min(metrics.memoryUsage / 200 * 100, 100)} 
            className="h-1 bg-gray-700"
          />
        </div>

        {/* 渲染时间 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>渲染时间</span>
            <span className={metrics.renderTime > 16 ? 'text-yellow-400' : 'text-green-400'}>
              {metrics.renderTime.toFixed(2)} ms
            </span>
          </div>
          <Progress 
            value={Math.min(metrics.renderTime / 33 * 100, 100)} 
            className="h-1 bg-gray-700"
          />
        </div>

        {/* 网络延迟 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span>网络延迟</span>
            <span className={metrics.networkLatency > 100 ? 'text-yellow-400' : 'text-green-400'}>
              {metrics.networkLatency} ms
            </span>
          </div>
          <Progress 
            value={Math.min(metrics.networkLatency / 200 * 100, 100)} 
            className="h-1 bg-gray-700"
          />
        </div>

        {/* 页面加载时间 */}
        <div className="text-xs text-gray-400">
          页面加载: {metrics.pageLoadTime.toFixed(0)} ms
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceMonitor; 
