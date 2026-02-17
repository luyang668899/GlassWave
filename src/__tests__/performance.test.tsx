import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import LiquidGlass from '../index';

// 性能测试工具函数
const measurePerformance = (component: React.ReactNode, iterations = 100) => {
  const timings: number[] = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    render(component);
    const end = performance.now();
    timings.push(end - start);
  }
  
  const average = timings.reduce((sum, time) => sum + time, 0) / timings.length;
  const min = Math.min(...timings);
  const max = Math.max(...timings);
  
  return {
    average,
    min,
    max,
    median: timings.sort((a, b) => a - b)[Math.floor(timings.length / 2)],
  };
};

describe('LiquidGlass Performance Tests', () => {
  test('renders efficiently with default props', () => {
    const component = (
      <LiquidGlass>
        <div className="p-6">
          <h2>Test Content</h2>
          <p>This is a test paragraph</p>
        </div>
      </LiquidGlass>
    );
    
    const performance = measurePerformance(component, 50);
    console.log('Default props performance:', performance);
    
    // 确保渲染时间在合理范围内
    expect(performance.average).toBeLessThan(50); // 平均渲染时间小于50ms
  });
  
  test('renders efficiently with high performance mode', () => {
    const component = (
      <LiquidGlass performanceMode="high">
        <div className="p-6">
          <h2>Test Content</h2>
          <p>This is a test paragraph</p>
        </div>
      </LiquidGlass>
    );
    
    const performance = measurePerformance(component, 50);
    console.log('High performance mode:', performance);
    
    // 确保渲染时间在合理范围内
    expect(performance.average).toBeLessThan(40); // 平均渲染时间小于40ms
  });
  
  test('renders efficiently with low performance mode', () => {
    const component = (
      <LiquidGlass performanceMode="low">
        <div className="p-6">
          <h2>Test Content</h2>
          <p>This is a test paragraph</p>
        </div>
      </LiquidGlass>
    );
    
    const performance = measurePerformance(component, 50);
    console.log('Low performance mode:', performance);
    
    // 确保渲染时间在合理范围内
    expect(performance.average).toBeLessThan(30); // 平均渲染时间小于30ms
  });
  
  test('renders efficiently with animation', () => {
    const component = (
      <LiquidGlass animateOnMount={true}>
        <div className="p-6">
          <h2>Test Content</h2>
          <p>This is a test paragraph</p>
        </div>
      </LiquidGlass>
    );
    
    const performance = measurePerformance(component, 50);
    console.log('With animation performance:', performance);
    
    // 确保渲染时间在合理范围内
    expect(performance.average).toBeLessThan(60); // 平均渲染时间小于60ms
  });
});
