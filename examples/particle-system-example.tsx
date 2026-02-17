import React from 'react'
import LiquidGlass from '../src'

const ParticleSystemExample: React.FC = () => {
  return (
    <div style={{ padding: '40px', backgroundColor: '#121212', minHeight: '100vh' }}>
      <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '40px' }}>
        Liquid Glass Particle System Examples
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', maxWidth: '800px', margin: '0 auto' }}>
        {/* Example 1: Basic particle system */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>1. Basic Particle System</h2>
          <LiquidGlass
            particles
            style={{ margin: '0 auto' }}
          >
            Basic Particles
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Simple particle system with default settings
          </p>
        </div>

        {/* Example 2: Custom particle configuration */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>2. Custom Particle Configuration</h2>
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
            style={{ margin: '0 auto' }}
          >
            Custom Particles
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Green particles with custom size, speed, and color
          </p>
        </div>

        {/* Example 3: Interactive particle system */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>3. Interactive Particle System</h2>
          <LiquidGlass
            particles={{
              count: 40,
              sizeRange: [1, 2],
              speedRange: [0.3, 1.5],
              color: '#ff66cc',
              opacityRange: [0.3, 0.9],
              lifespanRange: [1500, 4000],
              interactive: true,
              mouseForce: 0.3,
              gravity: 0,
              wind: { x: 0, y: 0 }
            }}
            style={{ margin: '0 auto' }}
          >
            Hover Me
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Particles react to mouse movement with increased force
          </p>
        </div>

        {/* Example 4: Theme-based particle system */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>4. Theme-based Particle System</h2>
          <LiquidGlass
            theme="neon"
            style={{ margin: '0 auto' }}
          >
            Neon Theme
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Particles configured through theme settings
          </p>
        </div>

        {/* Example 5: Performance-optimized particle system */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>5. Performance-optimized Particle System</h2>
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
            style={{ margin: '0 auto' }}
          >
            Performance Optimized
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Particles automatically adjust based on device performance
          </p>
        </div>

        {/* Example 6: Combined effects */}
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>6. Combined Effects</h2>
          <LiquidGlass
            particles={{
              count: 30,
              sizeRange: [1, 2],
              speedRange: [0.4, 1.2],
              color: '#ffff66',
              opacityRange: [0.3, 0.8],
              lifespanRange: [1000, 3000],
              interactive: true,
              mouseForce: 0.15,
              gravity: 0,
              wind: { x: 0, y: 0 }
            }}
            animation="bounceIn"
            animateOnHover
            animateOnClick
            style={{ margin: '0 auto' }}
          >
            Combined Effects
          </LiquidGlass>
          <p style={{ color: '#aaa', marginTop: '10px', fontSize: '14px' }}>
            Particles with animation effects
          </p>
        </div>
      </div>
    </div>
  )
}

export default ParticleSystemExample
