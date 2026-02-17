# LiquidGlass React API Reference

## Overview

LiquidGlass is a React component that creates a beautiful liquid glass effect with edge refraction and backdrop blur. This document provides a comprehensive reference for all public APIs, props, and usage patterns.

## Installation

```bash
npm install liquid-glass-react
# or
yarn add liquid-glass-react
# or
bun add liquid-glass-react
```

## Basic Usage

```tsx
import React from 'react';
import LiquidGlass from 'liquid-glass-react';

export default function App() {
  return (
    <div className="bg-gradient-to-br from-blue-900 to-purple-900 min-h-screen flex items-center justify-center">
      <LiquidGlass>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white">Liquid Glass Effect</h1>
          <p className="text-white/80">This is a beautiful liquid glass container.</p>
        </div>
      </LiquidGlass>
    </div>
  );
}
```

## Props

### Core Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | Required | The content to render inside the liquid glass container. |
| `displacementScale` | `number` | `70` | Controls the intensity of edge distortion. Higher values create more dramatic effects. |
| `blurAmount` | `number` | `0.0625` | Controls the intensity of the backdrop blur effect. |
| `saturation` | `number` | `140` | Controls the color saturation of the backdrop. |
| `aberrationIntensity` | `number` | `2` | Controls the intensity of chromatic aberration (RGB channel separation). |
| `elasticity` | `number` | `0.15` | Controls how much the glass "reaches" toward the cursor. |
| `cornerRadius` | `number` | `999` | Controls the roundness of the container corners. |
| `padding` | `string` | `"24px 32px"` | Sets the padding inside the container. |
| `overLight` | `boolean` | `false` | Tints the glass darker for better visibility on bright backgrounds. |
| `mode` | `"standard" \| "polar" \| "prominent" \| "shader"` | `"standard"` | Controls the refraction calculation method. |
| `onClick` | `() => void` | `undefined` | Callback function triggered when the container is clicked. |
| `className` | `string` | `""` | Additional CSS classes to apply to the container. |
| `style` | `React.CSSProperties` | `{}` | Additional inline styles to apply to the container. |

### Performance Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `performanceMode` | `"auto" \| "low" \| "medium" \| "high"` | `"auto"` | Adjusts visual effects based on device performance. |
| `performanceThreshold` | `number` | `30` | FPS threshold for performance mode adjustments. |

### Responsive Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `responsive` | `boolean` | `true` | Enables responsive behavior with ResizeObserver. |
| `breakpoints` | `{ sm?: number, md?: number, lg?: number, xl?: number }` | `{ sm: 640, md: 768, lg: 1024, xl: 1280 }` | Custom responsive breakpoints. |

### Accessibility Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `accessible` | `boolean` | `true` | Enables keyboard navigation and ARIA attributes. |
| `highContrast` | `boolean` | `false` | Increases contrast for better visibility. |
| `ariaLabel` | `string` | `"Liquid glass container"` | ARIA label for screen readers. |
| `ariaRole` | `string` | `"button"` | ARIA role for the container. |
| `tabIndex` | `number` | `0` | Tab index for keyboard navigation. |
| `onKeyDown` | `React.KeyboardEventHandler<HTMLDivElement>` | `undefined` | Keyboard down event handler. |
| `onKeyUp` | `React.KeyboardEventHandler<HTMLDivElement>` | `undefined` | Keyboard up event handler. |
| `onFocus` | `React.FocusEventHandler<HTMLDivElement>` | `undefined` | Focus event handler. |
| `onBlur` | `React.FocusEventHandler<HTMLDivElement>` | `undefined` | Blur event handler. |

### Theme Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `string \| LiquidGlassTheme` | `"default"` | Preset theme name or custom theme configuration. |
| `themeMode` | `"light" \| "dark" \| "system"` | `"system"` | Theme mode (light, dark, or system preference). |

### Animation Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `animation` | `string \| LiquidGlassAnimation` | `"fadeIn"` | Preset animation name or custom animation configuration. |
| `animateOnMount` | `boolean` | `false` | Enables animation when the component mounts. |
| `animateOnHover` | `boolean` | `false` | Enables animation when the component is hovered. |
| `animateOnClick` | `boolean` | `false` | Enables animation when the component is clicked. |

### Test Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data-testid` | `string` | `undefined` | Test ID for component testing. |

### Particle System Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `particles` | `boolean \| LiquidGlassParticleOptions` | `false` | Enables particle system with default settings, or configures custom particle behavior. |

## Type Definitions

### LiquidGlassTheme

```typescript
interface LiquidGlassTheme {
  displacementScale?: number;
  blurAmount?: number;
  saturation?: number;
  aberrationIntensity?: number;
  elasticity?: number;
  cornerRadius?: number;
  overLight?: boolean;
  mode?: "standard" | "polar" | "prominent" | "shader";
}
```

### LiquidGlassAnimation

```typescript
interface LiquidGlassAnimation {
  name?: string;
  duration?: number;
  easing?: string;
  delay?: number;
  iterations?: number;
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
}
```

### PerformanceMode

```typescript
type PerformanceMode = 'auto' | 'low' | 'medium' | 'high';
```

### ThemeMode

```typescript
type ThemeMode = 'light' | 'dark' | 'system';
```

### LiquidGlassParticleOptions

```typescript
interface LiquidGlassParticleOptions {
  enabled?: boolean;
  count?: number;
  sizeRange?: [number, number];
  speedRange?: [number, number];
  color?: string;
  opacityRange?: [number, number];
  lifespanRange?: [number, number];
  interactive?: boolean;
  mouseForce?: number;
  gravity?: number;
  wind?: { x: number; y: number };
}
```

## Preset Themes

LiquidGlass includes several preset themes that can be used by name:

| Theme Name | Description |
|------------|-------------|
| `default` | Balanced default theme with moderate effects. |
| `dark` | Dark theme with stronger visual effects. |
| `light` | Light theme with subtle effects. |
| `neon` | Vibrant neon theme with intense effects. |
| `subtle` | Very subtle theme with minimal effects. |
| `spring` | Fresh spring theme with light pastel tones. |
| `summer` | Bright summer theme with vibrant colors. |
| `autumn` | Warm autumn theme with rich tones. |
| `winter` | Cool winter theme with frosty effects. |

## Preset Animations

LiquidGlass includes several preset animations that can be used by name:

### Entrance Animations

| Animation Name | Description |
|----------------|-------------|
| `fadeIn` | Simple fade-in effect. |
| `popIn` | Pop-in effect with slight bounce. |
| `slideIn` | Slide-in effect from below. |
| `bounceIn` | Bounce-in effect. |
| `zoomIn` | Zoom-in effect. |
| `slideInLeft` | Slide-in effect from the left. |
| `slideInRight` | Slide-in effect from the right. |
| `flipIn` | 3D flip-in effect. |

### Exit Animations

| Animation Name | Description |
|----------------|-------------|
| `fadeOut` | Simple fade-out effect. |
| `slideOut` | Slide-out effect. |

### Emphasis Animations

| Animation Name | Description |
|----------------|-------------|
| `pulse` | Continuous pulsing effect. |
| `shake` | Quick shake effect. |
| `wobble` | Wobbling effect. |
| `heartbeat` | Heartbeat pulsing effect. |

## Advanced Usage

### Custom Theme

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
  <div>Custom Theme Content</div>
</LiquidGlass>
```

### Custom Animation

```tsx
<LiquidGlass
  animation={{
    name: 'customAnimation',
    duration: 1.2,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    delay: 0.2,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  }}
  animateOnMount={true}
>
  <div>Custom Animation Content</div>
</LiquidGlass>
```

### Performance Optimization

```tsx
<LiquidGlass
  performanceMode="auto" // Automatically adjusts based on device performance
  performanceThreshold={30} // FPS threshold for adjustments
>
  <div>Performance-Optimized Content</div>
</LiquidGlass>

// For old devices
<LiquidGlass performanceMode="low">
  <div>Low Performance Mode Content</div>
</LiquidGlass>

// For modern devices
<LiquidGlass performanceMode="high">
  <div>High Performance Mode Content</div>
</LiquidGlass>
```

### Accessibility Features

```tsx
<LiquidGlass
  accessible={true}
  highContrast={true}
  ariaLabel="Interactive button"
  ariaRole="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      console.log('Button activated via keyboard');
    }
  }}
  onClick={() => console.log('Button clicked')}
>
  <div>Accessible Button</div>
</LiquidGlass>
```

### Responsive Design

```tsx
<LiquidGlass
  responsive={true}
  breakpoints={{
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  }}
>
  <div>Responsive Content</div>
</LiquidGlass>
```

### Particle System

```tsx
// Basic particle system
<LiquidGlass particles>
  <div>Basic Particles</div>
</LiquidGlass>

// Custom particle configuration
<LiquidGlass
  particles={{
    count: 50,
    sizeRange: [1, 3],
    speedRange: [0.5, 2],
    color: '#00ff88',
    opacityRange: [0.2, 0.8],
    lifespanRange: [1000, 3000],
    interactive: true,
    mouseForce: 0.2,
    gravity: 0,
    wind: { x: 0, y: 0 }
  }}
>
  <div>Custom Particles</div>
</LiquidGlass>

// Performance-optimized particle system
<LiquidGlass
  particles={{
    count: 60,
    sizeRange: [1, 2],
    speedRange: [0.2, 1],
    color: '#66aaff',
    opacityRange: [0.2, 0.7],
    lifespanRange: [2000, 5000],
    interactive: true,
    mouseForce: 0.1,
    gravity: 0,
    wind: { x: 0, y: 0 }
  }}
  performanceMode="auto"
>
  <div>Performance-Optimized Particles</div>
</LiquidGlass>
```

## Browser Compatibility

LiquidGlass automatically handles browser compatibility with graceful degradation:

| Browser | Support Level | Features |
|---------|---------------|----------|
| Chrome | High | Full visual effects and animations |
| Edge | High | Full visual effects and animations |
| Safari | Medium | Reduced visual effects, core functionality intact |
| Firefox | Medium | Reduced visual effects, core functionality intact |
| Old Browsers | Low | Basic functionality only, no advanced effects |

## Performance Considerations

- **Use appropriate performance mode**: For production applications, consider using `performanceMode="auto"` to automatically adjust based on device capabilities.
- **Limit effects on mobile**: Mobile devices may struggle with intense visual effects. The auto performance mode handles this automatically.
- **Optimize animations**: Use shorter animation durations for better performance on low-end devices.
- **Avoid excessive blur**: Higher blur values can impact performance, especially on mobile.

## Troubleshooting

### Common Issues

1. **Visual effects not working in Safari/Firefox**
   - This is expected behavior due to browser limitations. LiquidGlass automatically falls back to reduced effects.

2. **Performance issues on mobile**
   - Use `performanceMode="low"` or `"auto"` to automatically adjust effects based on device capabilities.

3. **Backdrop blur not working**
   - Ensure your browser supports CSS `backdrop-filter`. For older browsers, LiquidGlass provides a solid background fallback.

4. **Animation not triggering**
   - Ensure you've enabled the appropriate animation trigger prop (`animateOnMount`, `animateOnHover`, `animateOnClick`).

### Debugging

- Use the `data-testid` prop for component testing
- Check the browser console for any error messages
- Use the browser's developer tools to inspect the component's DOM structure and styles

## Examples

For more comprehensive examples, see the `examples/` directory in the repository:

- `theme-example.tsx` - Theme system usage
- `animation-example.tsx` - Animation effects usage
- `performance-example.tsx` - Performance optimization usage
- `accessibility-example.tsx` - Accessibility features usage
- `compatibility-example.tsx` - Browser compatibility demonstration
- `particle-system-example.tsx` - Particle system usage and configurations

## License

LiquidGlass React is open-source software licensed under the MIT license.
