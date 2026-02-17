import React, { useState } from 'react';
import LiquidGlass from '../src';

/**
 * 主题系统示例
 * 展示如何使用预设主题和自定义主题
 */
export default function ThemeExample() {
  // 预设主题选项
  const [selectedTheme, setSelectedTheme] = useState<string>('default');
  
  // 自定义主题配置
  const [customTheme, setCustomTheme] = useState({
    displacementScale: 80,
    blurAmount: 0.1,
    saturation: 160,
    aberrationIntensity: 2.5,
    cornerRadius: 32,
    overLight: false,
    mode: 'standard' as const,
  });

  // 主题选项列表
  const themeOptions = [
    'default', 'dark', 'light', 'neon', 'subtle',
    'spring', 'summer', 'autumn', 'winter'
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-blue-900 to-purple-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Theme System Example</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 左侧：主题选择和控制 */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Theme Controls</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Preset Themes
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {themeOptions.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Custom Theme Settings
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">
                    Displacement Scale: {customTheme.displacementScale}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={customTheme.displacementScale}
                    onChange={(e) => setCustomTheme({ ...customTheme, displacementScale: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-white/60 mb-1">
                    Blur Amount: {customTheme.blurAmount.toFixed(2)}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={customTheme.blurAmount}
                    onChange={(e) => setCustomTheme({ ...customTheme, blurAmount: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-white/60 mb-1">
                    Saturation: {customTheme.saturation}%
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="300"
                    step="10"
                    value={customTheme.saturation}
                    onChange={(e) => setCustomTheme({ ...customTheme, saturation: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧：效果展示 */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Preset Theme</h3>
              <LiquidGlass
                theme={selectedTheme}
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)} Theme</h4>
                  <p className="text-sm text-white/80">
                    This is a demonstration of the {selectedTheme} preset theme.
                  </p>
                </div>
              </LiquidGlass>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Custom Theme</h3>
              <LiquidGlass
                theme={customTheme}
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">Custom Theme</h4>
                  <p className="text-sm text-white/80">
                    This is a demonstration of a custom theme with adjustable settings.
                  </p>
                </div>
              </LiquidGlass>
            </div>
          </div>
        </div>
        
        {/* 代码示例 */}
        <div className="mt-12 bg-black/50 rounded-lg p-6 overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Code Example</h3>
          <pre className="text-sm text-blue-300">
{`// 使用预设主题
<LiquidGlass theme="neon">
  <div>Neon Theme Content</div>
</LiquidGlass>

// 使用自定义主题
<LiquidGlass 
  theme={{
    displacementScale: 80,
    blurAmount: 0.1,
    saturation: 160,
    aberrationIntensity: 2.5,
    cornerRadius: 32,
    overLight: false,
    mode: 'standard',
  }}
>
  <div>Custom Theme Content</div>
</LiquidGlass>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
