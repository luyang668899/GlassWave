# LiquidGlass React

A beautiful liquid glass effect component for React with edge refraction and backdrop blur. Create stunning, modern UI elements with ease.

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Basic Usage](#basic-usage)
- [Advanced Features](#advanced-features)
  - [Theme System](#theme-system)
  - [Animation Effects](#animation-effects)
  - [Performance Optimization](#performance-optimization)
  - [Accessibility Features](#accessibility-features)
  - [Responsive Design](#responsive-design)
  - [Browser Compatibility](#browser-compatibility)
- [Examples](#examples)
- [API Reference](#api-reference)
- [Troubleshooting](#troubleshooting)
- [Browser Support](#browser-support)
- [Performance Considerations](#performance-considerations)
- [Contributing](#contributing)
- [License](#license)

## Installation

### NPM

```bash
npm install liquid-glass-react
```

### Yarn

```bash
yarn add liquid-glass-react
```

### Bun

```bash
bun add liquid-glass-react
```

## Quick Start

```tsx
import React from 'react';
import LiquidGlass from 'liquid-glass-react';

export default function App() {
  return (
    <div className="bg-gradient-to-br from-blue-900 to-purple-900 min-h-screen flex items-center justify-center">
      <LiquidGlass>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white">Hello, Liquid Glass!</h1>
          <p className="text-white/80">This is a beautiful liquid glass container.</p>
        </div>
      </LiquidGlass>
    </div>
  );
}
```

## Basic Usage

### Simple Container

```tsx
<LiquidGlass>
  <div className="p-6">
    <h2 className="text-xl font-bold text-white">Simple Container</h2>
    <p className="text-white/80">Basic liquid glass container with default settings.</p>
  </div>
</LiquidGlass>
```

### Interactive Button

```tsx
<LiquidGlass
  onClick={() => console.log('Button clicked!')}
  elasticity={0.3}
  cornerRadius={100}
  padding="12px 24px"
>
  <h3 className="font-medium">Click Me</h3>
</LiquidGlass>
```

### Card with Custom Styling

```tsx
<LiquidGlass
  displacementScale={60}
  blurAmount={0.08}
  saturation={150}
  aberrationIntensity={1.8}
  cornerRadius={16}
  overLight={false}
  mode="standard"
  style={{
    maxWidth: '300px',
  }}
>
  <div className="p-6">
    <h3 className="text-lg font-semibold text-white mb-2">Custom Card</h3>
    <p className="text-white/80 mb-4">Card with custom visual settings.</p>
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">Feature 1</span>
        <span className="text-sm font-medium">Enabled</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">Feature 2</span>
        <span className="text-sm font-medium">Enabled</span>
      </div>
    </div>
  </div>
</LiquidGlass>
```

## Advanced Features

### Theme System

LiquidGlass includes a powerful theme system with preset themes and custom theme support.

#### Using Preset Themes

```tsx
// Dark theme
<LiquidGlass theme="dark">
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Dark Theme</h3>
    <p className="text-white/80">Strong visual effects with dark tones.</p>
  </div>
</LiquidGlass>

// Neon theme
<LiquidGlass theme="neon">
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Neon Theme</h3>
    <p className="text-white/80">Vibrant neon effects.</p>
  </div>
</LiquidGlass>
```

#### Creating Custom Themes

```tsx
<LiquidGlass
  theme={{
    displacementScale: 80,
    blurAmount: 0.1,
    saturation: 160,
    aberrationIntensity: 2.5,
    elasticity: 0.2,
    cornerRadius: 32,
    overLight: false,
    mode: 'standard',
  }}
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Custom Theme</h3>
    <p className="text-white/80">Completely custom theme configuration.</p>
  </div>
</LiquidGlass>
```

### Animation Effects

Add stunning animations to your liquid glass elements.

#### Using Preset Animations

```tsx
<LiquidGlass
  animation="bounceIn"
  animateOnMount={true}
  animateOnHover={true}
  animateOnClick={true}
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Animated Container</h3>
    <p className="text-white/80">Container with entrance, hover, and click animations.</p>
    <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md transition-colors">
      Click Me
    </button>
  </div>
</LiquidGlass>
```

#### Creating Custom Animations

```tsx
<LiquidGlass
  animation={{
    name: 'customSlideIn',
    duration: 0.8,
    easing: 'ease-out',
    delay: 0.2,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  }}
  animateOnMount={true}
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Custom Animation</h3>
    <p className="text-white/80">Container with custom animation settings.</p>
  </div>
</LiquidGlass>
```

### Performance Optimization

LiquidGlass includes built-in performance optimization features to ensure smooth operation across all devices.

#### Automatic Performance Mode

```tsx
<LiquidGlass
  performanceMode="auto"
  performanceThreshold={30} // FPS threshold for adjustments
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Performance Optimized</h3>
    <p className="text-white/80">Automatically adjusts effects based on device performance.</p>
  </div>
</LiquidGlass>
```

#### Manual Performance Modes

```tsx
// For old devices
<LiquidGlass performanceMode="low">
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Low Performance Mode</h3>
    <p className="text-white/80">Reduced effects for better performance on old devices.</p>
  </div>
</LiquidGlass>

// For modern devices
<LiquidGlass performanceMode="high">
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">High Performance Mode</h3>
    <p className="text-white/80">Full effects for modern, powerful devices.</p>
  </div>
</LiquidGlass>
```

### Accessibility Features

LiquidGlass includes comprehensive accessibility features to ensure your UI is usable by everyone.

```tsx
<LiquidGlass
  accessible={true}
  highContrast={true}
  ariaLabel="Interactive settings card"
  ariaRole="region"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      console.log('Card activated via keyboard');
    }
  }}
  onClick={() => console.log('Card clicked')}
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Accessible Card</h3>
    <p className="text-white/80 mb-4">Keyboard accessible with screen reader support.</p>
    <div className="space-y-2">
      <div className="flex items-center space-x-3">
        <input type="checkbox" className="w-4 h-4 accent-blue-500" />
        <label className="text-sm">Enable Feature</label>
      </div>
      <div className="flex items-center space-x-3">
        <input type="checkbox" className="w-4 h-4 accent-blue-500" />
        <label className="text-sm">Another Feature</label>
      </div>
    </div>
  </div>
</LiquidGlass>
```

### Responsive Design

LiquidGlass automatically handles responsive design with built-in ResizeObserver support.

```tsx
<LiquidGlass
  responsive={true}
  breakpoints={{
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  }}
  style={{
    width: '100%',
    maxWidth: '500px',
  }}
>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Responsive Card</h3>
    <p className="text-white/80 mb-4">Automatically adjusts to container size changes.</p>
    <p className="text-sm text-white/70">
      This card will respond to changes in its container size and screen width.
    </p>
  </div>
</LiquidGlass>
```

### Browser Compatibility

LiquidGlass automatically handles browser compatibility with graceful degradation.

```tsx
<LiquidGlass>
  <div className="p-6">
    <h3 className="text-xl font-semibold text-white mb-2">Cross-Browser Compatible</h3>
    <p className="text-white/80 mb-4">Works across all modern browsers with graceful degradation.</p>
    <div className="space-y-2 text-sm">
      <div className="flex justify-between items-center">
        <span className="text-white/70">Chrome</span>
        <span className="font-medium text-green-300">Full Support</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-white/70">Safari</span>
        <span className="font-medium text-yellow-300">Medium Support</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-white/70">Firefox</span>
        <span className="font-medium text-yellow-300">Medium Support</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-white/70">Old Browsers</span>
        <span className="font-medium text-orange-300">Basic Support</span>
      </div>
    </div>
  </div>
</LiquidGlass>
```

## Examples

### User Profile Card

```tsx
<LiquidGlass
  theme="light"
  cornerRadius={24}
  padding="24px"
  style={{
    maxWidth: '320px',
  }}
>
  <div className="text-center">
    <div className="w-20 h-20 bg-white/20 rounded-full mx-auto flex items-center justify-center mb-4">
      <span className="text-2xl font-bold">JD</span>
    </div>
    <h3 className="text-xl font-semibold text-white mb-1">John Doe</h3>
    <p className="text-white/70 mb-4">Software Engineer</p>
    <div className="space-y-3 mb-6">
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">Email</span>
        <span className="text-sm font-medium">john.doe@example.com</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">Location</span>
        <span className="text-sm font-medium">San Francisco, CA</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">Joined</span>
        <span className="text-sm font-medium">March 2023</span>
      </div>
    </div>
    <button className="w-full py-2 px-4 bg-white/20 hover:bg-white/30 rounded-md transition-colors">
      View Profile
    </button>
  </div>
</LiquidGlass>
```

### Pricing Card

```tsx
<LiquidGlass
  theme="neon"
  cornerRadius={20}
  padding="28px"
  style={{
    maxWidth: '300px',
  }}
>
  <div className="text-center">
    <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-1 mb-4">
      <span className="text-sm font-medium">Pro Plan</span>
    </div>
    <h3 className="text-3xl font-bold text-white mb-2">$29.99</h3>
    <p className="text-white/70 mb-6">per month</p>
    <ul className="space-y-3 mb-8 text-left">
      <li className="flex items-center space-x-3">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <span className="text-sm">Unlimited access</span>
      </li>
      <li className="flex items-center space-x-3">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <span className="text-sm">Priority support</span>
      </li>
      <li className="flex items-center space-x-3">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <span className="text-sm">Advanced features</span>
      </li>
      <li className="flex items-center space-x-3">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <span className="text-sm">Custom integrations</span>
      </li>
    </ul>
    <button className="w-full py-3 px-4 bg-white/20 hover:bg-white/30 rounded-md transition-colors font-medium">
      Get Started
    </button>
  </div>
</LiquidGlass>
```

## API Reference

For detailed API documentation, including all props, types, and usage patterns, please see the [API.md](API.md) file.

## Development Documentation

For comprehensive development documentation, including project architecture, coding standards, and development workflows, please see the [DEVELOPMENT.md](DEVELOPMENT.md) file.

## User Guide

For detailed user instructions, including installation steps, operation guides, and troubleshooting, please see the [USER_GUIDE.md](USER_GUIDE.md) file.

## Troubleshooting

### Common Issues

#### 1. Visual effects not working in Safari/Firefox

**Issue**: Some visual effects like edge refraction may not work in Safari and Firefox.

**Solution**: This is expected behavior due to browser limitations. LiquidGlass automatically falls back to reduced effects while maintaining core functionality.

#### 2. Performance issues on mobile devices

**Issue**: The component may be slow on older mobile devices.

**Solution**: Use `performanceMode="auto"` or `performanceMode="low"` to automatically adjust effects based on device capabilities.

#### 3. Backdrop blur not working

**Issue**: The backdrop blur effect isn't visible.

**Solution**: Ensure your browser supports CSS `backdrop-filter`. For older browsers, LiquidGlass provides a solid background fallback.

#### 4. Animation not triggering

**Issue**: Animations aren't playing when expected.

**Solution**: Ensure you've enabled the appropriate animation trigger prop (`animateOnMount`, `animateOnHover`, `animateOnClick`).

#### 5. Component not responsive

**Issue**: The component isn't adjusting to container size changes.

**Solution**: Ensure `responsive={true}` is set (it's enabled by default), and that your container has a defined size or is part of a responsive layout.

### Debugging Tips

- **Check browser console**: Look for any error messages or warnings.
- **Inspect DOM structure**: Use your browser's developer tools to inspect the component's DOM structure and styles.
- **Test in different browsers**: Verify the component works correctly across different browser environments.
- **Simplify configuration**: Start with basic settings and gradually add advanced features to identify potential issues.
- **Check performance**: Use browser dev tools to monitor performance and identify bottlenecks.

## Browser Support

| Browser | Support Level | Features |
|---------|---------------|----------|
| Chrome | High | Full visual effects and animations |
| Edge | High | Full visual effects and animations |
| Safari | Medium | Reduced visual effects, core functionality intact |
| Firefox | Medium | Reduced visual effects, core functionality intact |
| Old Browsers | Low | Basic functionality only, no advanced effects |

## Performance Considerations

### For Production Applications

1. **Use appropriate performance mode**: For production, consider using `performanceMode="auto"` to automatically adjust based on device capabilities.

2. **Limit effects on mobile**: Mobile devices may struggle with intense visual effects. The auto performance mode handles this automatically, but you can also manually set `performanceMode="low"` for mobile-specific components.

3. **Optimize animations**: Use shorter animation durations for better performance on low-end devices.

4. **Avoid excessive blur**: Higher blur values can impact performance, especially on mobile. Use moderate blur amounts for better performance.

5. **Limit simultaneous instances**: Using multiple LiquidGlass components simultaneously can impact performance. Use them strategically for key UI elements.

6. **Consider server-side rendering**: If using SSR frameworks like Next.js, be aware that some browser-specific features may not be available during server rendering, but LiquidGlass handles this gracefully.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Run tests: `npm test`
5. Build the project: `npm run build`

### Code Guidelines

- Follow the existing code style and patterns
- Write clear, concise code with comments where necessary
- Include tests for new features
- Update documentation for any API changes

## License

LiquidGlass React is open-source software licensed under the MIT license.

## Acknowledgments

- Inspired by Apple's Liquid Glass visual effect
- Built with React 18+ and TypeScript
- Uses SVG filters for edge refraction effects
- Implements CSS backdrop-filter for blur effects
- Includes performance optimization techniques for smooth operation

## Support

If you encounter any issues or have questions, please feel free to open an issue on the GitHub repository.

---

Made with ❤️ by the LiquidGlass team
