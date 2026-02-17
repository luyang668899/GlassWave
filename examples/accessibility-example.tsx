import React, { useState } from 'react';
import LiquidGlass from '../src';

/**
 * 可访问性特性示例
 * 展示如何使用键盘导航、ARIA属性和高对比度支持等可访问性特性
 */
export default function AccessibilityExample() {
  // 可访问性选项
  const [accessible, setAccessible] = useState<boolean>(true);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [ariaLabel, setAriaLabel] = useState<string>('Interactive liquid glass container');
  const [ariaRole, setAriaRole] = useState<string>('button');
  
  // 焦点状态
  const [isFocused, setIsFocused] = useState<boolean>(false);
  
  // 点击计数
  const [clickCount, setClickCount] = useState<number>(0);

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setClickCount(prev => prev + 1);
    }
  };

  // 处理焦点事件
  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div className="p-8 bg-gradient-to-br from-purple-900 to-indigo-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Accessibility Features Example</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 左侧：可访问性控制 */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Accessibility Controls</h2>
            
            <div className="mb-6">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="accessible"
                  checked={accessible}
                  onChange={(e) => setAccessible(e.target.checked)}
                  className="w-5 h-5 accent-purple-500"
                />
                <label htmlFor="accessible" className="text-sm font-medium text-white/90">
                  Enable Accessibility Features
                </label>
              </div>
              <p className="text-xs text-white/60 mt-2">
                Enables keyboard navigation, ARIA attributes, and focus states
              </p>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="highContrast"
                  checked={highContrast}
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="w-5 h-5 accent-purple-500"
                />
                <label htmlFor="highContrast" className="text-sm font-medium text-white/90">
                  Enable High Contrast Mode
                </label>
              </div>
              <p className="text-xs text-white/60 mt-2">
                Increases contrast for better visibility for users with visual impairments
              </p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                ARIA Label
              </label>
              <input
                type="text"
                value={ariaLabel}
                onChange={(e) => setAriaLabel(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-xs text-white/60 mt-2">
                Screen reader label for the container
              </p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                ARIA Role
              </label>
              <select
                value={ariaRole}
                onChange={(e) => setAriaRole(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="button">button</option>
                <option value="navigation">navigation</option>
                <option value="region">region</option>
                <option value="complementary">complementary</option>
                <option value="application">application</option>
              </select>
              <p className="text-xs text-white/60 mt-2">
                Semantic role for the container
              </p>
            </div>
            
            {/* 键盘导航说明 */}
            <div className="bg-white/5 rounded-md p-4">
              <h3 className="text-sm font-semibold text-white mb-3">Keyboard Navigation</h3>
              <div className="space-y-2 text-xs text-white/80">
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-white/20 rounded text-xs">Tab</kbd>
                  <span>Move focus to the container</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-white/20 rounded text-xs">Enter</kbd>
                  <span>Activate the container</span>
                </div>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-white/20 rounded text-xs">Space</kbd>
                  <span>Activate the container</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧：效果展示 */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Accessibility Demo</h3>
              <LiquidGlass
                accessible={accessible}
                highContrast={highContrast}
                ariaLabel={ariaLabel}
                ariaRole={ariaRole}
                tabIndex={accessible ? 0 : -1}
                onKeyDown={accessible ? handleKeyDown : undefined}
                onFocus={accessible ? handleFocus : undefined}
                onBlur={accessible ? handleBlur : undefined}
                onClick={() => setClickCount(prev => prev + 1)}
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">Accessible Container</h4>
                  <p className="text-sm text-white/80 mb-4">
                    This container is accessible via keyboard and screen readers.
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Click Count:</span>
                      <span className="font-medium">{clickCount}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">Focus State:</span>
                      <span className="font-medium">{isFocused ? 'Focused' : 'Not Focused'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">High Contrast:</span>
                      <span className="font-medium">{highContrast ? 'Enabled' : 'Disabled'}</span>
                    </div>
                  </div>
                  <p className="text-xs text-white/60">
                    Try using Tab to focus this element and Enter/Space to activate it.
                  </p>
                </div>
              </LiquidGlass>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Screen Reader Example</h3>
              <LiquidGlass
                accessible={accessible}
                ariaLabel="Information card with user details"
                ariaRole="region"
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">User Profile</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-semibold">JD</div>
                      <div>
                        <p className="font-medium">John Doe</p>
                        <p className="text-sm text-white/80">Software Engineer</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white/80">Email:</span>
                        <span>john.doe@example.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/80">Location:</span>
                        <span>San Francisco, CA</span>
                      </div>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </div>
          </div>
        </div>
        
        {/* 代码示例 */}
        <div className="mt-12 bg-black/50 rounded-lg p-6 overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Code Example</h3>
          <pre className="text-sm text-purple-300">
{`// 启用可访问性特性
<LiquidGlass 
  accessible={true}
  highContrast={false}
  ariaLabel="Interactive button"
  ariaRole="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Handle activation
    }
  }}
  onFocus={() => setIsFocused(true)}
  onBlur={() => setIsFocused(false)}
  onClick={() => handleClick()}
>
  <div>Accessible Content</div>
</LiquidGlass>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
