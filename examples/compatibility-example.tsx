import React, { useState, useEffect } from 'react';
import LiquidGlass from '../src';

/**
 * 浏览器兼容性示例
 * 展示组件在不同浏览器环境下的表现和优雅降级方案
 */
export default function CompatibilityExample() {
  // 模拟浏览器环境
  const [browserType, setBrowserType] = useState<'chrome' | 'safari' | 'firefox' | 'old'>('chrome');
  
  // 浏览器支持信息
  const [browserSupport, setBrowserSupport] = useState({
    displacement: true,
    backdropFilter: true,
    isSafari: false,
    isFirefox: false,
    isChrome: true,
    supportLevel: 'high' as 'high' | 'medium' | 'low'
  });

  // 模拟浏览器环境变化
  useEffect(() => {
    // 模拟不同浏览器的支持情况
    let supportInfo = {
      displacement: true,
      backdropFilter: true,
      isSafari: false,
      isFirefox: false,
      isChrome: false,
      supportLevel: 'high' as 'high' | 'medium' | 'low'
    };

    switch (browserType) {
      case 'chrome':
        supportInfo = {
          ...supportInfo,
          isChrome: true,
          supportLevel: 'high'
        };
        break;
      case 'safari':
        supportInfo = {
          ...supportInfo,
          isSafari: true,
          displacement: false, // Safari 有限支持位移滤镜
          supportLevel: 'medium'
        };
        break;
      case 'firefox':
        supportInfo = {
          ...supportInfo,
          isFirefox: true,
          displacement: false, // Firefox 有限支持位移滤镜
          supportLevel: 'medium'
        };
        break;
      case 'old':
        supportInfo = {
          ...supportInfo,
          displacement: false,
          backdropFilter: false, // 旧浏览器不支持 backdropFilter
          supportLevel: 'low'
        };
        break;
    }

    setBrowserSupport(supportInfo);
  }, [browserType]);

  // 浏览器选项
  const browserOptions = [
    { value: 'chrome', label: 'Chrome (High Support)' },
    { value: 'safari', label: 'Safari (Medium Support)' },
    { value: 'firefox', label: 'Firefox (Medium Support)' },
    { value: 'old', label: 'Old Browser (Low Support)' }
  ];

  // 支持级别颜色
  const getSupportLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-orange-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-blue-900 to-teal-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Browser Compatibility Example</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 左侧：浏览器控制 */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Browser Simulation</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Select Browser
              </label>
              <select
                value={browserType}
                onChange={(e) => setBrowserType(e.target.value as 'chrome' | 'safari' | 'firefox' | 'old')}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {browserOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            {/* 浏览器支持信息 */}
            <div className="bg-white/5 rounded-md p-4 mb-6">
              <h3 className="text-sm font-semibold text-white mb-3">Browser Support Info</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">Support Level</span>
                  <span className={`text-sm font-medium ${getSupportLevelColor(browserSupport.supportLevel)}`}>
                    {browserSupport.supportLevel.charAt(0).toUpperCase() + browserSupport.supportLevel.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">Displacement Filter</span>
                  <span className={`text-sm font-medium ${browserSupport.displacement ? 'text-green-400' : 'text-orange-400'}`}>
                    {browserSupport.displacement ? 'Supported' : 'Limited'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/80">Backdrop Filter</span>
                  <span className={`text-sm font-medium ${browserSupport.backdropFilter ? 'text-green-400' : 'text-orange-400'}`}>
                    {browserSupport.backdropFilter ? 'Supported' : 'Not Supported'}
                  </span>
                </div>
              </div>
            </div>
            
            {/* 优雅降级说明 */}
            <div className="bg-white/5 rounded-md p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Graceful Degradation</h3>
              <p className="text-xs text-white/70 mb-3">
                The component automatically adjusts its behavior based on browser capabilities:
              </p>
              <ul className="text-xs text-white/70 space-y-1 list-disc list-inside">
                <li>High support: Full visual effects and animations</li>
                <li>Medium support: Reduced visual effects, core functionality intact</li>
                <li>Low support: Basic functionality only, no advanced effects</li>
              </ul>
            </div>
          </div>
          
          {/* 右侧：效果展示 */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Compatibility Demo</h3>
              <LiquidGlass
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{browserOptions.find(opt => opt.value === browserType)?.label}</h4>
                  <p className="text-sm text-white/80 mb-4">
                    This container adapts to the selected browser's capabilities.
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Support Level:</span>
                      <span className={`font-medium ${getSupportLevelColor(browserSupport.supportLevel)}`}>
                        {browserSupport.supportLevel.charAt(0).toUpperCase() + browserSupport.supportLevel.slice(1)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Visual Effects:</span>
                      <span className={`font-medium ${browserSupport.displacement ? 'text-green-400' : 'text-orange-400'}`}>
                        {browserSupport.displacement ? 'Full' : 'Limited'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Background Blur:</span>
                      <span className={`font-medium ${browserSupport.backdropFilter ? 'text-green-400' : 'text-orange-400'}`}>
                        {browserSupport.backdropFilter ? 'Supported' : 'Fallback'}
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md transition-colors">
                    Interactive Element
                  </button>
                </div>
              </LiquidGlass>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Core Functionality</h3>
              <p className="text-sm text-white/80 mb-4">
                Despite browser differences, core functionality remains consistent:
              </p>
              <div className="space-y-3">
                <div className="bg-white/5 rounded-md p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Basic layout and positioning</span>
                  </div>
                </div>
                <div className="bg-white/5 rounded-md p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Mouse and touch interactions</span>
                  </div>
                </div>
                <div className="bg-white/5 rounded-md p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Keyboard accessibility</span>
                  </div>
                </div>
                <div className="bg-white/5 rounded-md p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm">Basic styling and theming</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 代码示例 */}
        <div className="mt-12 bg-black/50 rounded-lg p-6 overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Code Example</h3>
          <pre className="text-sm text-teal-300">
{`// 浏览器兼容性自动处理
<LiquidGlass>
  <div>Content that works across all browsers</div>
</LiquidGlass>

// 无需手动检测浏览器
// 组件会自动根据浏览器能力调整表现
// 高支持浏览器：完整视觉效果
// 中支持浏览器：减少视觉效果，核心功能完整
// 低支持浏览器：仅基本功能，无高级效果`}
          </pre>
        </div>
      </div>
    </div>
  );
}
