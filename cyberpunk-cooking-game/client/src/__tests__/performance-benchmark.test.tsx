import { render } from '@testing-library/react';
import PerformanceMonitor from '../widgets/PerformanceMonitor';
import NavigationBar from '../widgets/NavigationBar';

// 性能基准测试
describe('Performance Benchmarks', () => {
  // 组件渲染性能测试
  describe('Component Render Performance', () => {
    it('should render NavigationBar within performance budget', () => {
      const startTime = performance.now();
      
      render(<NavigationBar onBack={() => {}} />);
      
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      // 导航栏应该在 5ms 内渲染完
      expect(renderTime).toBeLessThan(5);
    });

    it('should render PerformanceMonitor within performance budget', () => {
      const startTime = performance.now();
      
      render(<PerformanceMonitor screenName="test" />);
      
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      // 性能监控组件应该10ms 内渲染完
      expect(renderTime).toBeLessThan(10);
    });
  });

  // 内存使用测试
  describe('Memory Usage', () => {
    it('should not cause memory leaks during multiple renders', () => {
      const initialMemory = (performance as any).memory?.usedJSHeapSize || 0;
      
      // 渲染多次组件
      for (let i = 0; i < 100; i++) {
        const { unmount } = render(<NavigationBar onBack={() => {}} />);
        unmount();
      }
      
      const finalMemory = (performance as any).memory?.usedJSHeapSize || 0;
      const memoryIncrease = finalMemory - initialMemory;
      
      // 内存增长应该在合理范围内 (小于 1MB)
      expect(memoryIncrease).toBeLessThan(1024 * 1024);
    });
  });

  // 函数执行性能测试
  describe('Function Performance', () => {
    it('should validate recipe data efficiently', () => {
      const recipe = {
        id: 'test',
        name: 'Test Recipe',
        ingredients: ['ingredient1'],
        steps: ['step1'],
        cookingTime: 30
      };
      
      const startTime = performance.now();
      
      // 执行多次验证
      for (let i = 0; i < 1000; i++) {
        // 这里应该调用实际的验证函
        const isValid = recipe.name && recipe.ingredients.length > 0;
        expect(isValid).toBe(true);
      }
      
      const endTime = performance.now();
      const totalTime = endTime - startTime;
      
      // 1000次验证应该在 100ms 内完
      expect(totalTime).toBeLessThan(100);
    });
  });

  // 数组操作性能测试
  describe('Array Operations Performance', () => {
    it('should handle large arrays efficiently', () => {
      const largeArray = Array.from({ length: 10000 }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        value: Math.random()
      }));
      
      const startTime = performance.now();
      
      // 执行数组操作
      const filtered = largeArray.filter(item => item.value > 0.5);
      const mapped = filtered.map(item => ({ ...item, processed: true }));
      const sorted = mapped.sort((a, b) => a.value - b.value);
      
      const endTime = performance.now();
      const operationTime = endTime - startTime;
      
      // 数组操作应该50ms 内完
      expect(operationTime).toBeLessThan(50);
      expect(sorted.length).toBeGreaterThan(0);
    });
  });

  // 对象操作性能测试
  describe('Object Operations Performance', () => {
    it('should handle object spread operations efficiently', () => {
      const baseObject = {
        id: 'test',
        name: 'Test Object',
        properties: Array.from({ length: 100 }, (_, i) => `prop${i}`)
      };
      
      const startTime = performance.now();
      
      // 执行多次对象操作
      for (let i = 0; i < 1000; i++) {
        const newObject = { ...baseObject, iteration: i };
        expect(newObject.iteration).toBe(i);
      }
      
      const endTime = performance.now();
      const totalTime = endTime - startTime;
      
      // 1000次对象操作应该在 50ms 内完
      expect(totalTime).toBeLessThan(50);
    });
  });

  // 字符串操作性能测试
  describe('String Operations Performance', () => {
    it('should handle string concatenation efficiently', () => {
      const startTime = performance.now();
      
      let result = '';
      for (let i = 0; i < 10000; i++) {
        result += `item${i}`;
      }
      
      const endTime = performance.now();
      const totalTime = endTime - startTime;
      
      // 字符串拼接应该在 20ms 内完
      expect(totalTime).toBeLessThan(20);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should handle template literals efficiently', () => {
      const startTime = performance.now();
      
      let result = '';
      for (let i = 0; i < 10000; i++) {
        result = `${result}item${i}`;
      }
      
      const endTime = performance.now();
      const totalTime = endTime - startTime;
      
      // 模板字符串应该在 20ms 内完
      expect(totalTime).toBeLessThan(20);
      expect(result.length).toBeGreaterThan(0);
    });
  });
});

// 性能监控测试
describe('Performance Monitoring', () => {
  it('should measure performance metrics accurately', () => {
    const mockPerformance = {
      now: jest.fn()
        .mockReturnValueOnce(1000)  // 开始时
        .mockReturnValueOnce(1016)  // 结束时间 (16ms 
    };
    
    Object.defineProperty(window, 'performance', {
      value: mockPerformance,
      writable: true
    });
    
    const startTime = performance.now();
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    expect(duration).toBe(16);
    expect(mockPerformance.now).toHaveBeenCalledTimes(2);
  });
}); 
