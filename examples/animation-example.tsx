import React, { useState } from 'react';
import LiquidGlass from '../src';

/**
 * 动画效果示例
 * 展示如何使用预设动画和自定义动画
 */
export default function AnimationExample() {
  // 预设动画选项
  const [selectedAnimation, setSelectedAnimation] = useState<string>('fadeIn');
  
  // 动画触发选项
  const [animateOnMount, setAnimateOnMount] = useState<boolean>(true);
  const [animateOnHover, setAnimateOnHover] = useState<boolean>(true);
  const [animateOnClick, setAnimateOnClick] = useState<boolean>(true);
  
  // 自定义动画配置
  const [customAnimation, setCustomAnimation] = useState({
    name: 'customSlideIn',
    duration: 0.8,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal' as const,
    fillMode: 'forwards' as const,
  });

  // 动画选项列表
  const animationOptions = [
    'fadeIn', 'popIn', 'slideIn', 'bounceIn', 'zoomIn',
    'slideInLeft', 'slideInRight', 'flipIn', 'pulse', 'shake',
    'wobble', 'heartbeat'
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-900 to-pink-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Animation Effects Example</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 左侧：动画控制 */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Animation Controls</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Preset Animations
              </label>
              <select
                value={selectedAnimation}
                onChange={(e) => setSelectedAnimation(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                {animationOptions.map((animation) => (
                  <option key={animation} value={animation}>
                    {animation.charAt(0).toUpperCase() + animation.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Animation Triggers
              </label>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="animateOnMount"
                    checked={animateOnMount}
                    onChange={(e) => setAnimateOnMount(e.target.checked)}
                    className="w-4 h-4 accent-pink-500"
                  />
                  <label htmlFor="animateOnMount" className="text-sm text-white/90">
                    Animate on Mount
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="animateOnHover"
                    checked={animateOnHover}
                    onChange={(e) => setAnimateOnHover(e.target.checked)}
                    className="w-4 h-4 accent-pink-500"
                  />
                  <label htmlFor="animateOnHover" className="text-sm text-white/90">
                    Animate on Hover
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="animateOnClick"
                    checked={animateOnClick}
                    onChange={(e) => setAnimateOnClick(e.target.checked)}
                    className="w-4 h-4 accent-pink-500"
                  />
                  <label htmlFor="animateOnClick" className="text-sm text-white/90">
                    Animate on Click
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Custom Animation Duration
              </label>
              <input
                type="range"
                min="0.1"
                max="2"
                step="0.1"
                value={customAnimation.duration}
                onChange={(e) => setCustomAnimation({ ...customAnimation, duration: Number(e.target.value) })}
                className="w-full"
              />
              <div className="text-right text-xs text-white/60 mt-1">
                {customAnimation.duration.toFixed(1)}s
              </div>
            </div>
          </div>
          
          {/* 右侧：效果展示 */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Preset Animation</h3>
              <LiquidGlass
                animation={selectedAnimation}
                animateOnMount={animateOnMount}
                animateOnHover={animateOnHover}
                animateOnClick={animateOnClick}
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{selectedAnimation.charAt(0).toUpperCase() + selectedAnimation.slice(1)}</h4>
                  <p className="text-sm text-white/80 mb-4">
                    This element uses the {selectedAnimation} animation.
                  </p>
                  <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md transition-colors">
                    Click Me
                  </button>
                </div>
              </LiquidGlass>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-white mb-3">Custom Animation</h3>
              <LiquidGlass
                animation={customAnimation}
                animateOnMount={animateOnMount}
                animateOnHover={animateOnHover}
                animateOnClick={animateOnClick}
                style={{
                  position: 'relative',
                  top: '0',
                  left: '0',
                }}
              >
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">Custom Animation</h4>
                  <p className="text-sm text-white/80 mb-4">
                    This element uses a custom animation with {customAnimation.duration.toFixed(1)}s duration.
                  </p>
                  <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md transition-colors">
                    Click Me
                  </button>
                </div>
              </LiquidGlass>
            </div>
          </div>
        </div>
        
        {/* 代码示例 */}
        <div className="mt-12 bg-black/50 rounded-lg p-6 overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Code Example</h3>
          <pre className="text-sm text-pink-300">
{`// 使用预设动画
<LiquidGlass 
  animation="bounceIn"
  animateOnMount={true}
  animateOnHover={true}
  animateOnClick={true}
>
  <div>Bounce In Animation</div>
</LiquidGlass>

// 使用自定义动画
<LiquidGlass 
  animation={{
    name: 'customSlideIn',
    duration: 0.8,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  }}
>
  <div>Custom Animation</div>
</LiquidGlass>`}
          </pre>
        </div>
      </div>
    </div>
  );
}
