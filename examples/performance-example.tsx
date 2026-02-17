import React, { useState, useEffect } from 'react';
import LiquidGlass from '../src';

/**
 * 性能模式示例
 * 展示如何使用不同的性能模式来优化组件在不同设备上的表现
 */
export default function PerformanceExample() {
  // 性能模式选项
  const [selectedMode, setSelectedMode] = useState<'auto' | 'low' | 'medium' | 'high'>('auto');
  
  // 设备性能模拟
  const [simulatedFPS, setSimulatedFPS] = useState<number>(60);
  
  // 性能统计
  const [performanceStats, setPerformanceStats] = useState({
    fps: 0,
    renderTime: 0,
    memoryUsage: 0,
  });

  // 模拟性能监控
  useEffect(() => {
    const interval = setInterval(() => {
      // 模拟不同性能模式下的性能表现
      let fps = simulatedFPS;
      
      switch (selectedMode) {
        case 'low':
          fps = Math.max(20, fps * 0.4);
          break;
        case 'medium':
          fps = Math.max(30, fps * 0.7);
          break;
        case 'high':
          fps = fps;
          break;
        case 'auto':
          // 自动模式根据模拟FPS调整
          if (fps < 30) {
            fps = Math.max(25, fps * 0.5);
          } else if (fps < 45) {
            fps = Math.max(35, fps * 0.8);
          }
          break;
      }

      setPerformanceStats({
        fps: Math.round(fps),
        renderTime: Math.round(1000 / fps * 100) / 100,
        memoryUsage: Math.round((Math.random() * 100 + 200) * 100) / 100,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedMode, simulatedFPS]);

  return (
    <div className="p-8 bg-gradient-to-br from-green-900 to-blue-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Performance Mode Example</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 左侧：性能控制 */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Performance Controls</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Performance Mode
              </label>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="modeAuto"
                    name="performanceMode"
                    value="auto"
                    checked={selectedMode === "auto"}
                    onChange={(e) => setSelectedMode(e.target.value as 'auto' | 'low' | 'medium' | 'high')}
                    className="w-4 h-4 accent-green-500"
                  />
                  <label htmlFor="modeAuto" className="text-sm text-white/90">
                    Auto (Recommended)
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="modeLow"
                    name="performanceMode"
                    value="low"
                    checked={selectedMode === "low"}
                    onChange={(e) => setSelectedMode(e.target.value as 'auto' | 'low' | 'medium' | 'high')}
                    className="w-4 h-4 accent-green-500"
                  />
                  <label htmlFor="modeLow" className="text-sm text-white/90">
                    Low (Best for old devices)
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="modeMedium"
                    name="performanceMode"
                    value="medium"
                    checked={selectedMode === "medium"}
                    onChange={(e) => setSelectedMode(e.target.value as 'auto' | 'low' | 'medium' | 'high')}
                    className="w-4 h-4 accent-green-500"
                  />
                  <label htmlFor="modeMedium" className="text-sm text-white/90">
                    Medium (Balanced)
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="modeHigh"
                    name="performanceMode"
                    value="high"
                    checked={selectedMode === "high"}
                    onChange={(e) => setSelectedMode(e.target.value as 'auto' | 'low' | 'medium' | 'high')}
                    className="w-4 h-4 accent-green-500"
                  />
                  <label htmlFor="modeHigh" className="text-sm text-white/90">
                    High (Best for modern devices)
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Simulated Device Performance
              </label>
              <input
                type="range"
                min="15"
                max="60"
                value={simulatedFPS}
                onChange={(e) => setSimulatedFPS(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-white/60 mt-1">
                <span>Old Device (15 FPS)</span>
                <span>Modern Device (60 FPS)</span>
              </div>
            </div>
            
            {/* 性能统计 */}
            <div className="bg-white/5 rounded-md p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Performance Stats</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">FPS</span>
                  <span className="text-sm font-medium text-green-300">{performanceStats.fps}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">Render Time</span>
                  <span className="text-sm font-medium text-green-300">{performanceStats.renderTime}ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">Memory Usage</span>
                  <span className="text-sm font-medium text-green-300">{performanceStats.memoryUsage}MB</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧：效果展示 */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Performance Mode Demo</h3>
              <LiquidGlass
                performanceMode={selectedMode}
                theme="default"
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{selectedMode.charAt(0).toUpperCase() + selectedMode.slice(1)} Mode</h4>
                  <p className="text-sm text-white/80 mb-4">
                    This element uses the {selectedMode} performance mode.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Current FPS:</span>
                      <span className="font-medium">{performanceStats.fps}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Render Time:</span>
                      <span className="font-medium">{performanceStats.renderTime}ms</span>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Multiple Components Demo</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <LiquidGlass
                    key={i}
                    performanceMode={selectedMode}
                    theme={i === 1 ? 'dark' : i === 2 ? 'light' : 'neon'}
                    style={{
                      position: 'relative',
                      top: '0',
                      left: '0',
                    }}
                  >
                    <div className="p-4">
                      <h5 className="font-medium">Component {i}</h5>
                      <p className="text-xs text-white/80">
                        Performance-optimized component
                      </p>
                    </div>
                  </LiquidGlass>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* 代码示例 */}
        <div className="mt-12 bg-black/50 rounded-lg p-6 overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Code Example</h3>
          <pre className="text-sm text-green-300">
{`// 使用自动性能模式
<LiquidGlass performanceMode="auto">
  <div>Auto Performance Mode</div>
</LiquidGlass>

// 使用低性能模式（适用于旧设备）
<LiquidGlass performanceMode="low">
  <div>Low Performance Mode</div>
</LiquidGlass>

// 使用高性能模式（适用于现代设备）
<LiquidGlass performanceMode="high">
  <div>High Performance Mode</div>
</LiquidGlass>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
