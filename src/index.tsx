import { type CSSProperties, forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { ShaderDisplacementGenerator, fragmentShaders } from "./shader-utils"
import { displacementMap, polarDisplacementMap, prominentDisplacementMap } from "./utils"
import { ParticleSystem, LiquidGlassParticleOptions, defaultParticleOptions } from "./particle-system"

// Generate shader-based displacement map using shaderUtils
const generateShaderDisplacementMap = (width: number, height: number): string => {
  const generator = new ShaderDisplacementGenerator({
    width,
    height,
    fragment: fragmentShaders.liquidGlass,
  })

  const dataUrl = generator.updateShader()
  generator.destroy()

  return dataUrl
}

const getMap = (mode: "standard" | "polar" | "prominent" | "shader", shaderMapUrl?: string) => {
  switch (mode) {
    case "standard":
      return displacementMap
    case "polar":
      return polarDisplacementMap
    case "prominent":
      return prominentDisplacementMap
    case "shader":
      return shaderMapUrl || displacementMap
    default:
      throw new Error(`Invalid mode: ${mode}`)
  }
}

/* ---------- SVG filter (edge-only displacement) ---------- */
const GlassFilter: React.FC<{ id: string; displacementScale: number; aberrationIntensity: number; width: number; height: number; mode: "standard" | "polar" | "prominent" | "shader"; shaderMapUrl?: string }> = ({
  id,
  displacementScale,
  aberrationIntensity,
  width,
  height,
  mode,
  shaderMapUrl,
}) => (
  <svg style={{ position: "absolute", width, height }} aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-edge-mask`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="black" stopOpacity="0" />
        <stop offset={`${Math.max(30, 80 - aberrationIntensity * 2)}%`} stopColor="black" stopOpacity="0" />
        <stop offset="100%" stopColor="white" stopOpacity="1" />
      </radialGradient>
      <filter id={id} x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
        <feImage id="feimage" x="0" y="0" width="100%" height="100%" result="DISPLACEMENT_MAP" href={getMap(mode, shaderMapUrl)} preserveAspectRatio="xMidYMid slice" />

        {/* Create edge mask using the displacement map itself */}
        <feColorMatrix
          in="DISPLACEMENT_MAP"
          type="matrix"
          values="0.3 0.3 0.3 0 0
                 0.3 0.3 0.3 0 0
                 0.3 0.3 0.3 0 0
                 0 0 0 1 0"
          result="EDGE_INTENSITY"
        />
        <feComponentTransfer in="EDGE_INTENSITY" result="EDGE_MASK">
          <feFuncA type="discrete" tableValues={`0 ${aberrationIntensity * 0.05} 1`} />
        </feComponentTransfer>

        {/* Original undisplaced image for center */}
        <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />

        {/* Red channel displacement with slight offset */}
        <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP" scale={displacementScale * (mode === "shader" ? 1 : -1)} xChannelSelector="R" yChannelSelector="B" result="RED_DISPLACED" />
        <feColorMatrix
          in="RED_DISPLACED"
          type="matrix"
          values="1 0 0 0 0
                 0 0 0 0 0
                 0 0 0 0 0
                 0 0 0 1 0"
          result="RED_CHANNEL"
        />

        {/* Green channel displacement */}
        <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP" scale={displacementScale * ((mode === "shader" ? 1 : -1) - aberrationIntensity * 0.05)} xChannelSelector="R" yChannelSelector="B" result="GREEN_DISPLACED" />
        <feColorMatrix
          in="GREEN_DISPLACED"
          type="matrix"
          values="0 0 0 0 0
                 0 1 0 0 0
                 0 0 0 0 0
                 0 0 0 1 0"
          result="GREEN_CHANNEL"
        />

        {/* Blue channel displacement with slight offset */}
        <feDisplacementMap in="SourceGraphic" in2="DISPLACEMENT_MAP" scale={displacementScale * ((mode === "shader" ? 1 : -1) - aberrationIntensity * 0.1)} xChannelSelector="R" yChannelSelector="B" result="BLUE_DISPLACED" />
        <feColorMatrix
          in="BLUE_DISPLACED"
          type="matrix"
          values="0 0 0 0 0
                 0 0 0 0 0
                 0 0 1 0 0
                 0 0 0 1 0"
          result="BLUE_CHANNEL"
        />

        {/* Combine all channels with screen blend mode for chromatic aberration */}
        <feBlend in="GREEN_CHANNEL" in2="BLUE_CHANNEL" mode="screen" result="GB_COMBINED" />
        <feBlend in="RED_CHANNEL" in2="GB_COMBINED" mode="screen" result="RGB_COMBINED" />

        {/* Add slight blur to soften the aberration effect */}
        <feGaussianBlur in="RGB_COMBINED" stdDeviation={Math.max(0.1, 0.5 - aberrationIntensity * 0.1)} result="ABERRATED_BLURRED" />

        {/* Apply edge mask to aberration effect */}
        <feComposite in="ABERRATED_BLURRED" in2="EDGE_MASK" operator="in" result="EDGE_ABERRATION" />

        {/* Create inverted mask for center */}
        <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
          <feFuncA type="table" tableValues="1 0" />
        </feComponentTransfer>
        <feComposite in="CENTER_ORIGINAL" in2="INVERTED_MASK" operator="in" result="CENTER_CLEAN" />

        {/* Combine edge aberration with clean center */}
        <feComposite in="EDGE_ABERRATION" in2="CENTER_CLEAN" operator="over" />
      </filter>
    </defs>
  </svg>
)

/* ---------- container ---------- */
const GlassContainer = forwardRef<
  HTMLDivElement,
  React.PropsWithChildren<{
    className?: string
    style?: React.CSSProperties
    displacementScale?: number
    blurAmount?: number
    saturation?: number
    aberrationIntensity?: number
    mouseOffset?: { x: number; y: number }
    onMouseLeave?: () => void
    onMouseEnter?: () => void
    onMouseDown?: () => void
    onMouseUp?: () => void
    active?: boolean
    overLight?: boolean
    cornerRadius?: number
    padding?: string
    glassSize?: { width: number; height: number }
    onClick?: () => void
    mode?: "standard" | "polar" | "prominent" | "shader"
    // Accessibility props
    accessible?: boolean
    highContrast?: boolean
    ariaLabel?: string
    ariaRole?: string
    tabIndex?: number
    onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>
    onKeyUp?: React.KeyboardEventHandler<HTMLDivElement>
    onFocus?: React.FocusEventHandler<HTMLDivElement>
    onBlur?: React.FocusEventHandler<HTMLDivElement>
    // Test ID
    'data-testid'?: string
  }>
>(
  (
    {
      children,
      className = "",
      style,
      displacementScale = 25,
      blurAmount = 12,
      saturation = 180,
      aberrationIntensity = 2,
      onMouseEnter,
      onMouseLeave,
      onMouseDown,
      onMouseUp,
      active = false,
      overLight = false,
      cornerRadius = 999,
      padding = "24px 32px",
      glassSize = { width: 270, height: 69 },
      onClick,
      mode = "standard",
      // Accessibility props
      accessible = true,
      highContrast = false,
      ariaLabel = 'Liquid glass container',
      ariaRole = 'button',
      tabIndex = 0,
      onKeyDown,
      onKeyUp,
      onFocus,
      onBlur,
      // Test ID
      'data-testid': dataTestId,
    },
    ref,
  ) => {
    const filterId = useId()
    const [shaderMapUrl, setShaderMapUrl] = useState<string>("")
    const [browserSupport, setBrowserSupport] = useState({
      displacement: true,
      backdropFilter: true,
      isSafari: false,
      isFirefox: false,
      isChrome: false,
      supportLevel: 'high' as 'high' | 'medium' | 'low'
    })

    // Browser detection and feature support check
    useEffect(() => {
      const userAgent = navigator.userAgent.toLowerCase()
      const isSafari = userAgent.includes("safari") && !userAgent.includes("chrome")
      const isFirefox = userAgent.includes("firefox")
      const isChrome = userAgent.includes("chrome")
      
      // Feature detection
      const supportsBackdropFilter = typeof CSS !== 'undefined' && 'backdropFilter' in document.body.style && document.body.style.backdropFilter !== undefined
      
      // Safari and Firefox have limited displacement filter support
      const supportsDisplacement = !(isSafari || isFirefox)
      
      // Determine support level
      let supportLevel: 'high' | 'medium' | 'low' = 'high'
      if (!supportsDisplacement) {
        supportLevel = 'medium'
      }
      if (!supportsBackdropFilter) {
        supportLevel = 'low'
      }
      
      setBrowserSupport({
        displacement: supportsDisplacement,
        backdropFilter: supportsBackdropFilter,
        isSafari,
        isFirefox,
        isChrome,
        supportLevel
      })
    }, [])

    // Generate shader displacement map when in shader mode
    useEffect(() => {
      if (mode === "shader" && browserSupport.displacement) {
        const url = generateShaderDisplacementMap(glassSize.width, glassSize.height)
        setShaderMapUrl(url)
      }
    }, [mode, glassSize.width, glassSize.height, browserSupport.displacement])

    // Create backdrop style with appropriate fallback
    const backdropStyle = {
      // Use displacement filter only if supported
      filter: browserSupport.displacement ? `url(#${filterId})` : null,
      // Use backdrop filter if supported, otherwise use solid background as fallback
      backdropFilter: browserSupport.backdropFilter 
        ? `blur(${(overLight ? 12 : 4) + blurAmount * 32}px) saturate(${saturation}%)` 
        : undefined,
      // Fallback for browsers that don't support backdropFilter
      background: browserSupport.backdropFilter 
        ? undefined 
        : `rgba(255, 255, 255, ${overLight ? 0.1 : 0.05})`,
    }

    return (
      <div 
        ref={ref} 
        className={`relative ${className} ${active ? "active" : ""} ${Boolean(onClick) ? "cursor-pointer" : ""}`} 
        style={style} 
        onClick={onClick}
        // Accessibility attributes
        role={accessible ? ariaRole : undefined}
        aria-label={accessible ? ariaLabel : undefined}
        tabIndex={accessible ? tabIndex : undefined}
        // Keyboard event handlers
        onKeyDown={accessible ? onKeyDown : undefined}
        onKeyUp={accessible ? onKeyUp : undefined}
        onFocus={accessible ? onFocus : undefined}
        onBlur={accessible ? onBlur : undefined}
        // Test ID
        data-testid={dataTestId}
        // Browser support data attribute for testing
        data-browser-support={browserSupport.supportLevel}
      >
        {/* Only render GlassFilter if displacement is supported */}
        {browserSupport.displacement && (
          <GlassFilter 
            mode={browserSupport.supportLevel === 'high' ? mode : 'standard'} 
            id={filterId} 
            displacementScale={displacementScale} 
            aberrationIntensity={aberrationIntensity} 
            width={glassSize.width} 
            height={glassSize.height} 
            shaderMapUrl={shaderMapUrl} 
          />
        )}

        <div
          className="glass"
          style={{
            borderRadius: `${cornerRadius}px`,
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: "24px",
            padding,
            overflow: "hidden",
            transition: "all 0.2s ease-in-out",
            boxShadow: overLight ? "0px 16px 70px rgba(0, 0, 0, 0.75)" : "0px 12px 40px rgba(0, 0, 0, 0.25)",
            // High contrast mode styles
            ...(highContrast && accessible && {
              boxShadow: overLight ? "0px 0px 0px 2px #fff, 0px 16px 70px rgba(0, 0, 0, 0.75)" : "0px 0px 0px 2px #fff, 0px 12px 40px rgba(0, 0, 0, 0.25)",
            }),
            // Low support fallback styles
            ...(browserSupport.supportLevel === 'low' && {
              background: `rgba(255, 255, 255, ${overLight ? 0.15 : 0.08})`,
            }),
          }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
        >
          {/* backdrop layer that gets wiggly */}
          <span
            className="glass__warp"
            style={
              {
                ...backdropStyle,
                position: "absolute",
                inset: "0",
              } as CSSProperties
            }
          />

          {/* user content stays sharp */}
          <div
            className="transition-all duration-150 ease-in-out text-white"
            style={{
              position: "relative",
              zIndex: 1,
              font: "500 20px/1 system-ui",
              textShadow: overLight ? "0px 2px 12px rgba(0, 0, 0, 0)" : "0px 2px 12px rgba(0, 0, 0, 0.4)",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    )
  },
)

GlassContainer.displayName = "GlassContainer"

// Performance mode types
export type PerformanceMode = 'auto' | 'low' | 'medium' | 'high'

// Responsive breakpoints interface
interface ResponsiveBreakpoints {
  sm?: number // Small devices (phones)
  md?: number // Medium devices (tablets)
  lg?: number // Large devices (desktops)
  xl?: number // Extra large devices
}

// Theme interface
interface LiquidGlassTheme {
  displacementScale?: number
  blurAmount?: number
  saturation?: number
  aberrationIntensity?: number
  elasticity?: number
  cornerRadius?: number
  overLight?: boolean
  mode?: "standard" | "polar" | "prominent" | "shader"
  particles?: LiquidGlassParticleOptions
}

// Theme mode type
export type ThemeMode = 'light' | 'dark' | 'system'

// Animation interface
interface LiquidGlassAnimation {
  name?: string
  duration?: number
  easing?: string
  delay?: number
  iterations?: number
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
  fillMode?: 'none' | 'forwards' | 'backwards' | 'both'
}

interface LiquidGlassProps {
  children: React.ReactNode
  displacementScale?: number
  blurAmount?: number
  saturation?: number
  aberrationIntensity?: number
  elasticity?: number
  cornerRadius?: number
  globalMousePos?: { x: number; y: number }
  mouseOffset?: { x: number; y: number }
  mouseContainer?: React.RefObject<HTMLElement | null> | null
  className?: string
  padding?: string
  style?: React.CSSProperties
  overLight?: boolean
  mode?: "standard" | "polar" | "prominent" | "shader"
  onClick?: () => void
  // Performance optimization props
  performanceMode?: PerformanceMode
  performanceThreshold?: number
  // Responsive props
  responsive?: boolean
  breakpoints?: ResponsiveBreakpoints
  // Accessibility props
  accessible?: boolean
  highContrast?: boolean
  ariaLabel?: string
  ariaRole?: string
  tabIndex?: number
  // Theme props
  theme?: string | LiquidGlassTheme
  themeMode?: ThemeMode
  // Animation props
  animation?: string | LiquidGlassAnimation
  animateOnMount?: boolean
  animateOnHover?: boolean
  animateOnClick?: boolean
  // Particle system props
  particles?: boolean | LiquidGlassParticleOptions
  // Test ID
  'data-testid'?: string
}

// Enhanced Performance detector utility with device capability detection
class PerformanceDetector {
  private fpsHistory: number[] = []
  private frameCount = 0
  private lastTime = typeof performance !== 'undefined' ? performance.now() : 0
  private isRunning = false
  private deviceInfo: {
    memory?: number
    cpuCores?: number
    isMobile?: boolean
    isLowEndDevice?: boolean
  } = {}

  constructor() {
    this.detectDeviceCapabilities()
  }

  private detectDeviceCapabilities(): void {
    if (typeof navigator !== 'undefined') {
      // Detect memory (in GB)
      if ('deviceMemory' in navigator) {
        this.deviceInfo.memory = (navigator as any).deviceMemory
      }

      // Detect CPU cores
      if ('hardwareConcurrency' in navigator) {
        this.deviceInfo.cpuCores = navigator.hardwareConcurrency
      }

      // Detect mobile device
      if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        this.deviceInfo.isMobile = true
      }

      // Determine if it's a low-end device
      this.deviceInfo.isLowEndDevice = this.isLowEndDevice()
    }
  }

  private isLowEndDevice(): boolean {
    // Low-end device definition: < 2GB RAM or < 2 CPU cores or mobile with limited capabilities
    return !!(this.deviceInfo.memory && this.deviceInfo.memory < 2) ||
           !!(this.deviceInfo.cpuCores && this.deviceInfo.cpuCores < 2) ||
           !!(this.deviceInfo.isMobile && !this.deviceInfo.memory)
  }

  start(): void {
    if (!this.isRunning && typeof performance !== 'undefined') {
      this.isRunning = true
      this.lastTime = performance.now()
      this.fpsHistory = []
      this.tick()
    }
  }

  stop(): void {
    this.isRunning = false
  }

  private tick(): void {
    if (!this.isRunning || typeof performance === 'undefined') return

    const now = performance.now()
    const delta = now - this.lastTime
    const fps = 1000 / delta

    this.fpsHistory.push(fps)
    if (this.fpsHistory.length > 60) {
      this.fpsHistory.shift()
    }

    this.lastTime = now
    requestAnimationFrame(() => this.tick())
  }

  getAverageFPS(): number {
    if (this.fpsHistory.length === 0) return 60
    return this.fpsHistory.reduce((sum, fps) => sum + fps, 0) / this.fpsHistory.length
  }

  getPerformanceLevel(): 'low' | 'medium' | 'high' {
    // Use device info as initial indicator
    if (this.deviceInfo.isLowEndDevice) {
      return 'low'
    }

    // Use FPS as dynamic indicator
    const avgFPS = this.getAverageFPS()
    if (avgFPS < 25) return 'low'
    if (avgFPS < 45) return 'medium'
    return 'high'
  }

  getDeviceInfo() {
    return this.deviceInfo
  }

  // Get recommended performance settings based on both device capabilities and current FPS
  getRecommendedSettings(baseParams: any) {
    const performanceLevel = this.getPerformanceLevel()
    const settings = getPerformanceAdjustedParams(performanceLevel, baseParams)
    
    // Additional optimizations for low-end devices
    if (this.deviceInfo.isLowEndDevice) {
      return {
        ...settings,
        // Further reduce effects for very low-end devices
        displacementScale: settings.displacementScale * 0.8,
        blurAmount: settings.blurAmount * 0.8,
        // Disable expensive features
        animationEnabled: false,
      }
    }
    
    return settings
  }
}

// Enhanced performance-based parameter adjustments
const getPerformanceAdjustedParams = (performanceLevel: 'low' | 'medium' | 'high', baseParams: any) => {
  switch (performanceLevel) {
    case 'low':
      return {
        displacementScale: Math.max(20, baseParams.displacementScale * 0.4), // Minimum 20 for basic effect
        blurAmount: Math.max(0.02, baseParams.blurAmount * 0.4), // Minimum 0.02 for basic blur
        aberrationIntensity: Math.max(0.5, baseParams.aberrationIntensity * 0.4), // Minimum 0.5 for basic aberration
        elasticity: Math.max(0.05, baseParams.elasticity * 0.4), // Minimum 0.05 for basic elasticity
        mode: 'standard' as const, // Force standard mode for better performance
        // Additional low-performance optimizations
        animationQuality: 'low',
        renderDistance: 'near',
        effectsEnabled: false,
      }
    case 'medium':
      return {
        displacementScale: baseParams.displacementScale * 0.7,
        blurAmount: baseParams.blurAmount * 0.7,
        aberrationIntensity: baseParams.aberrationIntensity * 0.7,
        elasticity: baseParams.elasticity * 0.7,
        mode: baseParams.mode === 'shader' ? 'standard' : baseParams.mode, // Avoid shader mode on medium performance
        // Medium performance optimizations
        animationQuality: 'medium',
        renderDistance: 'medium',
        effectsEnabled: true,
      }
    case 'high':
    default:
      return {
        ...baseParams,
        // High performance settings
        animationQuality: 'high',
        renderDistance: 'far',
        effectsEnabled: true,
      }
  }
}

// Preset themes
const presetThemes: Record<string, LiquidGlassTheme> = {
  default: {
    displacementScale: 70,
    blurAmount: 0.0625,
    saturation: 140,
    aberrationIntensity: 2,
    elasticity: 0.15,
    cornerRadius: 999,
    overLight: false,
    mode: 'standard',
  },
  dark: {
    displacementScale: 80,
    blurAmount: 0.1,
    saturation: 160,
    aberrationIntensity: 2.5,
    elasticity: 0.2,
    cornerRadius: 999,
    overLight: false,
    mode: 'standard',
  },
  light: {
    displacementScale: 60,
    blurAmount: 0.05,
    saturation: 120,
    aberrationIntensity: 1.5,
    elasticity: 0.1,
    cornerRadius: 999,
    overLight: true,
    mode: 'standard',
  },
  neon: {
    displacementScale: 90,
    blurAmount: 0.15,
    saturation: 200,
    aberrationIntensity: 3,
    elasticity: 0.25,
    cornerRadius: 999,
    overLight: true,
    mode: 'shader',
  },
  subtle: {
    displacementScale: 40,
    blurAmount: 0.025,
    saturation: 100,
    aberrationIntensity: 1,
    elasticity: 0.05,
    cornerRadius: 999,
    overLight: false,
    mode: 'standard',
  },
  // Seasonal themes
  spring: {
    displacementScale: 65,
    blurAmount: 0.07,
    saturation: 150,
    aberrationIntensity: 1.8,
    elasticity: 0.18,
    cornerRadius: 999,
    overLight: true,
    mode: 'standard',
  },
  summer: {
    displacementScale: 85,
    blurAmount: 0.12,
    saturation: 180,
    aberrationIntensity: 2.8,
    elasticity: 0.22,
    cornerRadius: 999,
    overLight: true,
    mode: 'standard',
  },
  autumn: {
    displacementScale: 75,
    blurAmount: 0.09,
    saturation: 160,
    aberrationIntensity: 2.2,
    elasticity: 0.16,
    cornerRadius: 999,
    overLight: false,
    mode: 'standard',
  },
  winter: {
    displacementScale: 55,
    blurAmount: 0.11,
    saturation: 110,
    aberrationIntensity: 1.6,
    elasticity: 0.12,
    cornerRadius: 999,
    overLight: true,
    mode: 'standard',
  },
}

// Get theme based on name or custom config
const getTheme = (theme: string | LiquidGlassTheme | undefined): LiquidGlassTheme => {
  if (!theme) {
    return presetThemes.default
  }
  
  if (typeof theme === 'string') {
    return presetThemes[theme] || presetThemes.default
  }
  
  return theme
}

// Detect system theme
const detectSystemTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

// Preset animations
const presetAnimations: Record<string, LiquidGlassAnimation> = {
  // Entrance animations
  fadeIn: {
    name: 'fadeIn',
    duration: 0.5,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  popIn: {
    name: 'popIn',
    duration: 0.4,
    easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  slideIn: {
    name: 'slideIn',
    duration: 0.6,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  bounceIn: {
    name: 'bounceIn',
    duration: 0.8,
    easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  zoomIn: {
    name: 'zoomIn',
    duration: 0.5,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  slideInLeft: {
    name: 'slideInLeft',
    duration: 0.6,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  slideInRight: {
    name: 'slideInRight',
    duration: 0.6,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  flipIn: {
    name: 'flipIn',
    duration: 0.6,
    easing: 'ease-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  // Exit animations
  fadeOut: {
    name: 'fadeOut',
    duration: 0.5,
    easing: 'ease-in',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  slideOut: {
    name: 'slideOut',
    duration: 0.5,
    easing: 'ease-in',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'forwards',
  },
  // Emphasis animations
  pulse: {
    name: 'pulse',
    duration: 1.5,
    easing: 'ease-in-out',
    delay: 0,
    iterations: Infinity,
    direction: 'alternate',
    fillMode: 'both',
  },
  shake: {
    name: 'shake',
    duration: 0.5,
    easing: 'ease-in-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'both',
  },
  wobble: {
    name: 'wobble',
    duration: 1,
    easing: 'ease-in-out',
    delay: 0,
    iterations: 1,
    direction: 'normal',
    fillMode: 'both',
  },
  heartbeat: {
    name: 'heartbeat',
    duration: 1.3,
    easing: 'ease-in-out',
    delay: 0,
    iterations: Infinity,
    direction: 'normal',
    fillMode: 'both',
  },
}

// Get animation based on name or custom config
const getAnimation = (animation: string | LiquidGlassAnimation | undefined): LiquidGlassAnimation => {
  if (!animation) {
    return presetAnimations.fadeIn
  }
  
  if (typeof animation === 'string') {
    return presetAnimations[animation] || presetAnimations.fadeIn
  }
  
  return animation
}

// Animation performance optimizer
class AnimationOptimizer {
  private isLowEndDevice: boolean = false
  private maxAnimationDuration: number = 1.0
  private animationQuality: 'low' | 'medium' | 'high' = 'high'

  constructor() {
    this.detectDeviceCapabilities()
    this.setAnimationQuality()
  }

  private detectDeviceCapabilities(): void {
    // Detect low-end device
    this.isLowEndDevice = false
    
    if (typeof navigator !== 'undefined') {
      // Check memory
      if ('deviceMemory' in navigator) {
        this.isLowEndDevice = (navigator as any).deviceMemory < 2
      }
      
      // Check CPU cores
      if (!this.isLowEndDevice && 'hardwareConcurrency' in navigator) {
        this.isLowEndDevice = navigator.hardwareConcurrency < 2
      }
    }
  }

  private setAnimationQuality(): void {
    if (this.isLowEndDevice) {
      this.animationQuality = 'low'
      this.maxAnimationDuration = 0.5
    } else {
      this.animationQuality = 'high'
      this.maxAnimationDuration = 1.0
    }
  }

  // Optimize animation parameters based on device capabilities
  optimizeAnimation(animation: LiquidGlassAnimation): LiquidGlassAnimation {
    if (!this.isLowEndDevice) {
      return animation
    }

    // Reduce animation duration for low-end devices
    const optimizedDuration = Math.min(animation.duration || 0.5, this.maxAnimationDuration)
    
    // Simplify animation for low-end devices
    const optimizedAnimation = {
      ...animation,
      duration: optimizedDuration,
      // Reduce iterations for infinite animations
      iterations: animation.iterations === Infinity ? 2 : animation.iterations,
    }

    return optimizedAnimation
  }

  // Get recommended animation quality
  getAnimationQuality(): 'low' | 'medium' | 'high' {
    return this.animationQuality
  }

  // Check if device can handle complex animations
  canHandleComplexAnimations(): boolean {
    return this.animationQuality === 'high'
  }
}

// Generate CSS animation keyframes
const generateAnimationKeyframes = (animationName: string): string => {
  switch (animationName) {
    case 'fadeIn':
      return `
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `
    case 'popIn':
      return `
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `
    case 'slideIn':
      return `
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `
    case 'bounceIn':
      return `
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          20% {
            transform: scale(1.1);
          }
          40% {
            transform: scale(0.9);
          }
          60% {
            opacity: 1;
            transform: scale(1.03);
          }
          80% {
            transform: scale(0.97);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `
    case 'zoomIn':
      return `
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `
    case 'slideInLeft':
      return `
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `
    case 'slideInRight':
      return `
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `
    case 'flipIn':
      return `
        @keyframes flipIn {
          from {
            opacity: 0;
            transform: perspective(400px) rotateY(90deg);
          }
          to {
            opacity: 1;
            transform: perspective(400px) rotateY(0deg);
          }
        }
      `
    case 'fadeOut':
      return `
        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }
      `
    case 'slideOut':
      return `
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          to {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
        }
      `
    case 'pulse':
      return `
        @keyframes pulse {
          from {
            transform: scale(1);
            opacity: 1;
          }
          to {
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
      `
    case 'shake':
      return `
        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-5px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(5px);
          }
        }
      `
    case 'wobble':
      return `
        @keyframes wobble {
          0% {
            transform: translateX(0%);
          }
          15% {
            transform: translateX(-15%) rotate(-5deg);
          }
          30% {
            transform: translateX(10%) rotate(3deg);
          }
          45% {
            transform: translateX(-10%) rotate(-3deg);
          }
          60% {
            transform: translateX(5%) rotate(1deg);
          }
          75% {
            transform: translateX(-5%) rotate(-1deg);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `
    case 'heartbeat':
      return `
        @keyframes heartbeat {
          0% {
            transform: scale(1);
          }
          14% {
            transform: scale(1.1);
          }
          28% {
            transform: scale(1);
          }
          42% {
            transform: scale(1.1);
          }
          70% {
            transform: scale(1);
          }
        }
      `
    default:
      return `
        @keyframes ${animationName} {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `
  }
}

// Inject animation keyframes into document
const injectAnimationKeyframes = (animationName: string): void => {
  if (typeof window === 'undefined') return
  
  const styleId = `liquid-glass-animation-${animationName}`
  if (document.getElementById(styleId)) return
  
  const style = document.createElement('style')
  style.id = styleId
  style.textContent = generateAnimationKeyframes(animationName)
  document.head.appendChild(style)
}

export default function LiquidGlass({
  children,
  displacementScale = 70,
  blurAmount = 0.0625,
  saturation = 140,
  aberrationIntensity = 2,
  elasticity = 0.15,
  cornerRadius = 999,
  globalMousePos: externalGlobalMousePos,
  mouseOffset: externalMouseOffset,
  mouseContainer = null,
  className = "",
  padding = "24px 32px",
  overLight = false,
  mode = "standard",
  onClick,
  style = {},
  performanceMode = 'auto',
  performanceThreshold = 30,
  responsive = true,
  breakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
  accessible = true,
  highContrast = false,
  ariaLabel = 'Liquid glass container',
  ariaRole = 'button',
  tabIndex = 0,
  // Theme props
  theme = 'default',
  themeMode = 'system',
  // Animation props
  animation = 'fadeIn',
  animateOnMount = false,
  animateOnHover = false,
  animateOnClick = false,
  // Particle system props
  particles = false,
  // Test ID
  'data-testid': dataTestId,
}: LiquidGlassProps) {
  const glassRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [glassSize, setGlassSize] = useState({ width: 270, height: 69 })
  const [internalGlobalMousePos, setInternalGlobalMousePos] = useState({ x: 0, y: 0 })
  const [internalMouseOffset, setInternalMouseOffset] = useState({ x: 0, y: 0 })
  const [performanceLevel, setPerformanceLevel] = useState<'low' | 'medium' | 'high'>('high')
  const [currentBreakpoint, setCurrentBreakpoint] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg')
  const [currentThemeMode, setCurrentThemeMode] = useState<'light' | 'dark'>(detectSystemTheme())
  const performanceDetectorRef = useRef<PerformanceDetector | null>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)
  const particleSystemRef = useRef<ParticleSystem | null>(null)

  // Create animation optimizer
  const animationOptimizerRef = useRef<AnimationOptimizer | null>(null)
  
  // Initialize animation optimizer
  useEffect(() => {
    animationOptimizerRef.current = new AnimationOptimizer()
  }, [])

  // Initialize particle system
  useEffect(() => {
    if (glassRef.current && (particles === true || (typeof particles === 'object' && particles.enabled !== false))) {
      const particleOptions = typeof particles === 'object' ? particles : {}
      const finalParticleOptions = {
        ...defaultParticleOptions,
        ...particleOptions,
        enabled: true
      }

      // Create particle system with performance-based optimizations
      const particleCount = performanceLevel === 'low' ? Math.max(10, finalParticleOptions.count! / 2) : finalParticleOptions.count
      
      particleSystemRef.current = new ParticleSystem({
        count: particleCount,
        sizeRange: finalParticleOptions.sizeRange,
        speedRange: finalParticleOptions.speedRange,
        color: finalParticleOptions.color,
        opacityRange: finalParticleOptions.opacityRange,
        lifespanRange: finalParticleOptions.lifespanRange,
        interactive: finalParticleOptions.interactive,
        mouseForce: finalParticleOptions.mouseForce,
        gravity: finalParticleOptions.gravity,
        wind: finalParticleOptions.wind
      })

      particleSystemRef.current.initialize(glassRef.current)
    }

    return () => {
      if (particleSystemRef.current) {
        particleSystemRef.current.destroy()
        particleSystemRef.current = null
      }
    }
  }, [particles, performanceLevel])

  // Update particle system when performance level changes
  useEffect(() => {
    if (particleSystemRef.current) {
      const particleOptions = typeof particles === 'object' ? particles : {}
      const finalParticleOptions = {
        ...defaultParticleOptions,
        ...particleOptions
      }

      const particleCount = performanceLevel === 'low' ? Math.max(10, finalParticleOptions.count! / 2) : finalParticleOptions.count
      
      particleSystemRef.current.updateOptions({
        count: particleCount
      })
    }
  }, [performanceLevel, particles])



  // Get animation configuration and optimize it
  const animationConfig = useMemo(() => {
    const baseAnimation = getAnimation(animation)
    
    // Optimize animation based on device capabilities
    if (animationOptimizerRef.current) {
      return animationOptimizerRef.current.optimizeAnimation(baseAnimation)
    }
    
    return baseAnimation
  }, [animation])

  // Inject animation keyframes
  useEffect(() => {
    if (animationConfig.name) {
      injectAnimationKeyframes(animationConfig.name)
    }
  }, [animationConfig.name])

  // Handle mount animation
  useEffect(() => {
    if (animateOnMount && animationConfig.name) {
      setIsAnimating(true)
      
      // Reset animation after it completes
      const animationDuration = (animationConfig.duration || 0.5) * 1000
      const animationDelay = (animationConfig.delay || 0) * 1000
      
      const timer = setTimeout(() => {
        setIsAnimating(false)
      }, animationDuration + animationDelay)

      return () => {
        clearTimeout(timer)
      }
    }
  }, [animateOnMount, animationConfig])

  // Handle hover animation
  const handleMouseEnterWithAnimation = useCallback(() => {
    setIsHovered(true)
    if (animateOnHover && animationConfig.name) {
      setIsAnimating(true)
      
      // Reset animation after it completes
      const animationDuration = (animationConfig.duration || 0.5) * 1000
      setTimeout(() => {
        setIsAnimating(false)
      }, animationDuration)
    }
  }, [animateOnHover, animationConfig])

  // Handle click animation
  const handleClickWithAnimation = useCallback(() => {
    if (animateOnClick && animationConfig.name) {
      setIsAnimating(true)
      
      // Reset animation after it completes
      const animationDuration = (animationConfig.duration || 0.5) * 1000
      setTimeout(() => {
        setIsAnimating(false)
      }, animationDuration)
    }
    onClick?.()
  }, [animateOnClick, animationConfig, onClick])

  // Generate animation style
  const getAnimationStyle = useCallback(() => {
    if (!isAnimating || !animationConfig.name) {
      return {}
    }

    return {
      animation: `${animationConfig.name} ${animationConfig.duration}s ${animationConfig.easing} ${animationConfig.delay}s ${animationConfig.iterations} ${animationConfig.direction} ${animationConfig.fillMode}`,
    }
  }, [isAnimating, animationConfig])

  // Merge animation style with base style
  const animationStyle = getAnimationStyle()

  // Handle theme mode changes
  useEffect(() => {
    if (themeMode === 'system') {
      const handleSystemThemeChange = () => {
        setCurrentThemeMode(detectSystemTheme())
      }

      // Listen for system theme changes
      if (typeof window !== 'undefined' && window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        mediaQuery.addEventListener('change', handleSystemThemeChange)

        return () => {
          mediaQuery.removeEventListener('change', handleSystemThemeChange)
        }
      } else {
        // Fallback for test environments or SSR
        setCurrentThemeMode('light')
      }
    } else {
      setCurrentThemeMode(themeMode)
    }
  }, [themeMode])

  // Theme change animation state
  const [isThemeChanging, setIsThemeChanging] = useState(false)

  // Get theme configuration with animation support
  const themeConfig = useMemo(() => {
    // Set theme changing state when theme changes
    setIsThemeChanging(true)
    
    // Reset theme changing state after animation duration
    setTimeout(() => {
      setIsThemeChanging(false)
    }, 500) // Match animation duration
    
    return getTheme(theme)
  }, [theme])

  // Update particle system when theme changes
  useEffect(() => {
    if (particleSystemRef.current && themeConfig.particles && particles === undefined) {
      const particleOptions = themeConfig.particles
      const finalParticleOptions = {
        ...defaultParticleOptions,
        ...particleOptions
      }

      const particleCount = performanceLevel === 'low' ? Math.max(10, finalParticleOptions.count! / 2) : finalParticleOptions.count
      
      particleSystemRef.current.updateOptions({
        count: particleCount,
        sizeRange: finalParticleOptions.sizeRange,
        speedRange: finalParticleOptions.speedRange,
        color: finalParticleOptions.color,
        opacityRange: finalParticleOptions.opacityRange,
        lifespanRange: finalParticleOptions.lifespanRange,
        interactive: finalParticleOptions.interactive,
        mouseForce: finalParticleOptions.mouseForce,
        gravity: finalParticleOptions.gravity,
        wind: finalParticleOptions.wind
      })
    }
  }, [themeConfig.particles, performanceLevel, particles])

  // Merge theme config with explicit props (explicit props take precedence)
  const mergedConfig = {
    displacementScale: displacementScale || themeConfig.displacementScale,
    blurAmount: blurAmount || themeConfig.blurAmount,
    saturation: saturation || themeConfig.saturation,
    aberrationIntensity: aberrationIntensity || themeConfig.aberrationIntensity,
    elasticity: elasticity || themeConfig.elasticity,
    cornerRadius: cornerRadius || themeConfig.cornerRadius,
    overLight: overLight !== undefined ? overLight : themeConfig.overLight,
    mode: mode || themeConfig.mode,
    particles: particles !== undefined ? particles : themeConfig.particles,
  }

  // Get theme transition animation style
  const themeTransitionStyle = useMemo(() => {
    if (isThemeChanging) {
      return {
        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        opacity: '0.8',
      }
    }
    return {
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      opacity: '1',
    }
  }, [isThemeChanging])

  // Use external mouse position if provided, otherwise use internal
  const globalMousePos = externalGlobalMousePos || internalGlobalMousePos
  const mouseOffset = externalMouseOffset || internalMouseOffset

  // Detect current breakpoint based on window width
  const detectBreakpoint = useCallback(() => {
    const width = window.innerWidth
    if (width < (breakpoints.sm || 640)) {
      return 'sm'
    } else if (width < (breakpoints.md || 768)) {
      return 'md'
    } else if (width < (breakpoints.lg || 1024)) {
      return 'lg'
    } else {
      return 'xl'
    }
  }, [breakpoints])

  // Initialize and run performance detector
  useEffect(() => {
    if (performanceMode === 'auto') {
      // Create enhanced performance detector with device capability detection
      const detector = new PerformanceDetector()
      performanceDetectorRef.current = detector
      
      // Get initial device info and set initial performance level
      const deviceInfo = detector.getDeviceInfo()
      const initialLevel = detector.getPerformanceLevel()
      setPerformanceLevel(initialLevel)
      
      // Start FPS monitoring for dynamic adjustments
      detector.start()

      // Check performance every 2 seconds for dynamic adjustments
      const intervalId = setInterval(() => {
        const level = detector.getPerformanceLevel()
        setPerformanceLevel(level)
      }, 2000)

      return () => {
        detector.stop()
        clearInterval(intervalId)
      }
    } else {
      // Set performance level based on manual mode
      setPerformanceLevel(
        performanceMode === 'low' ? 'low' :
        performanceMode === 'medium' ? 'medium' : 'high'
      )
    }
  }, [performanceMode])

  // Handle responsive layout with ResizeObserver
  useEffect(() => {
    if (!responsive) return

    // Update breakpoint on window resize
    const handleResize = () => {
      setCurrentBreakpoint(detectBreakpoint())
    }

    // Initialize ResizeObserver for container size changes
    if (glassRef.current) {
      const updateGlassSize = () => {
        if (glassRef.current) {
          const rect = glassRef.current.getBoundingClientRect()
          // Only update if size has changed significantly to avoid infinite loops
          if (Math.abs(rect.width - glassSize.width) > 1 || Math.abs(rect.height - glassSize.height) > 1) {
            setGlassSize({ width: rect.width, height: rect.height })
          }
        }
      }

      // Create ResizeObserver with debounce if available
      let resizeTimeout: NodeJS.Timeout
      
      if (typeof ResizeObserver !== 'undefined' && glassRef.current) {
        resizeObserverRef.current = new ResizeObserver(() => {
          clearTimeout(resizeTimeout)
          resizeTimeout = setTimeout(updateGlassSize, 100) // 100ms debounce
        })

        resizeObserverRef.current.observe(glassRef.current)
      }

      // Initial update
      updateGlassSize()
    }

    // Initial breakpoint detection
    handleResize()

    // Listen for window resize
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (typeof ResizeObserver !== 'undefined' && resizeObserverRef.current && glassRef.current) {
        resizeObserverRef.current.unobserve(glassRef.current)
      }
    }
  }, [responsive, detectBreakpoint])

  // Get performance-adjusted parameters
  const baseParams = {
    displacementScale: mergedConfig.displacementScale,
    blurAmount: mergedConfig.blurAmount,
    aberrationIntensity: mergedConfig.aberrationIntensity,
    elasticity: mergedConfig.elasticity,
    mode: mergedConfig.mode,
  }

  // Get recommended settings using enhanced performance detector
  const adjustedParams = useMemo(() => {
    if (performanceMode === 'auto' && performanceDetectorRef.current) {
      // Use enhanced recommended settings that consider both device capabilities and current FPS
      return performanceDetectorRef.current.getRecommendedSettings(baseParams)
    } else {
      // Use traditional performance level-based adjustment
      return getPerformanceAdjustedParams(performanceLevel, baseParams)
    }
  }, [performanceMode, performanceLevel, baseParams])

  // Use merged overLight value
  const finalOverLight = mergedConfig.overLight

  // Internal mouse tracking
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const container = mouseContainer?.current || glassRef.current
      if (!container) {
        return
      }

      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      setInternalMouseOffset({
        x: ((e.clientX - centerX) / rect.width) * 100,
        y: ((e.clientY - centerY) / rect.height) * 100,
      })

      setInternalGlobalMousePos({
        x: e.clientX,
        y: e.clientY,
      })
    },
    [mouseContainer],
  )

  // Keyboard event handlers for accessibility
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!accessible) return

      // Activate on Enter or Space
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setIsActive(true)
        onClick?.()
      }
    },
    [accessible, onClick],
  )

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!accessible) return

      if (e.key === 'Enter' || e.key === ' ') {
        setIsActive(false)
      }
    },
    [accessible],
  )

  // Focus event handlers
  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (accessible) {
        setIsFocused(true)
      }
    },
    [accessible],
  )

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (accessible) {
        setIsFocused(false)
      }
    },
    [accessible],
  )

  // Set up mouse tracking if no external mouse position is provided
  useEffect(() => {
    if (externalGlobalMousePos && externalMouseOffset) {
      // External mouse tracking is provided, don't set up internal tracking
      return
    }

    const container = mouseContainer?.current || glassRef.current
    if (!container) {
      return
    }

    container.addEventListener("mousemove", handleMouseMove)

    return () => {
      container.removeEventListener("mousemove", handleMouseMove)
    }
  }, [handleMouseMove, mouseContainer, externalGlobalMousePos, externalMouseOffset])

  // Calculate directional scaling based on mouse position
  const calculateDirectionalScale = useCallback(() => {
    if (!globalMousePos.x || !globalMousePos.y || !glassRef.current) {
      return "scale(1)"
    }

    const rect = glassRef.current.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2
    const pillWidth = glassSize.width
    const pillHeight = glassSize.height

    const deltaX = globalMousePos.x - pillCenterX
    const deltaY = globalMousePos.y - pillCenterY

    // Calculate distance from mouse to pill edges (not center)
    const edgeDistanceX = Math.max(0, Math.abs(deltaX) - pillWidth / 2)
    const edgeDistanceY = Math.max(0, Math.abs(deltaY) - pillHeight / 2)
    const edgeDistance = Math.sqrt(edgeDistanceX * edgeDistanceX + edgeDistanceY * edgeDistanceY)

    // Activation zone: 200px from edges
    const activationZone = 200

    // If outside activation zone, no effect
    if (edgeDistance > activationZone) {
      return "scale(1)"
    }

    // Calculate fade-in factor (1 at edge, 0 at activation zone boundary)
    const fadeInFactor = 1 - edgeDistance / activationZone

    // Normalize the deltas for direction
    const centerDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    if (centerDistance === 0) {
      return "scale(1)"
    }

    const normalizedX = deltaX / centerDistance
    const normalizedY = deltaY / centerDistance

    // Calculate stretch factors with fade-in
    const stretchIntensity = Math.min(centerDistance / 300, 1) * adjustedParams.elasticity * fadeInFactor

    // X-axis scaling: stretch horizontally when moving left/right, compress when moving up/down
    const scaleX = 1 + Math.abs(normalizedX) * stretchIntensity * 0.3 - Math.abs(normalizedY) * stretchIntensity * 0.15

    // Y-axis scaling: stretch vertically when moving up/down, compress when moving left/right
    const scaleY = 1 + Math.abs(normalizedY) * stretchIntensity * 0.3 - Math.abs(normalizedX) * stretchIntensity * 0.15

    return `scaleX(${Math.max(0.8, scaleX)}) scaleY(${Math.max(0.8, scaleY)})`
  }, [globalMousePos, adjustedParams.elasticity, glassSize])

  // Helper function to calculate fade-in factor based on distance from element edges
  const calculateFadeInFactor = useCallback(() => {
    if (!globalMousePos.x || !globalMousePos.y || !glassRef.current) {
      return 0
    }

    const rect = glassRef.current.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2
    const pillWidth = glassSize.width
    const pillHeight = glassSize.height

    const edgeDistanceX = Math.max(0, Math.abs(globalMousePos.x - pillCenterX) - pillWidth / 2)
    const edgeDistanceY = Math.max(0, Math.abs(globalMousePos.y - pillCenterY) - pillHeight / 2)
    const edgeDistance = Math.sqrt(edgeDistanceX * edgeDistanceX + edgeDistanceY * edgeDistanceY)

    const activationZone = 200
    return edgeDistance > activationZone ? 0 : 1 - edgeDistance / activationZone
  }, [globalMousePos, glassSize])

  // Helper function to calculate elastic translation
  const calculateElasticTranslation = useCallback(() => {
    if (!glassRef.current) {
      return { x: 0, y: 0 }
    }

    const fadeInFactor = calculateFadeInFactor()
    const rect = glassRef.current.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2

    return {
      x: (globalMousePos.x - pillCenterX) * adjustedParams.elasticity * 0.1 * fadeInFactor,
      y: (globalMousePos.y - pillCenterY) * adjustedParams.elasticity * 0.1 * fadeInFactor,
    }
  }, [globalMousePos, adjustedParams.elasticity, calculateFadeInFactor])

  // Legacy window resize listener (only for non-responsive mode)
  useEffect(() => {
    if (!responsive) {
      const updateGlassSize = () => {
        if (glassRef.current) {
          const rect = glassRef.current.getBoundingClientRect()
          setGlassSize({ width: rect.width, height: rect.height })
        }
      }

      updateGlassSize()
      window.addEventListener("resize", updateGlassSize)
      return () => window.removeEventListener("resize", updateGlassSize)
    }
  }, [responsive])

  const transformStyle = `translate(calc(-50% + ${calculateElasticTranslation().x}px), calc(-50% + ${calculateElasticTranslation().y}px)) ${isActive && Boolean(onClick) ? "scale(0.96)" : calculateDirectionalScale()}`

  const baseStyle = {
    ...(style || {}),
    transform: transformStyle,
    ...themeTransitionStyle,
    ...animationStyle,
  }

  const positionStyles = {
    position: baseStyle.position || "relative",
    top: baseStyle.top || "50%",
    left: baseStyle.left || "50%",
  }

  return (
    <>
      {/* Over light effect */}
      <div
        className={`bg-black transition-all duration-150 ease-in-out pointer-events-none ${overLight ? "opacity-20" : "opacity-0"}`}
        style={{
          ...positionStyles,
          height: glassSize.height,
          width: glassSize.width,
          borderRadius: `${cornerRadius}px`,
          transform: baseStyle.transform,
          transition: baseStyle.transition,
        }}
      />
      <div
        className={`bg-black transition-all duration-150 ease-in-out pointer-events-none mix-blend-overlay ${overLight ? "opacity-100" : "opacity-0"}`}
        style={{
          ...positionStyles,
          height: glassSize.height,
          width: glassSize.width,
          borderRadius: `${cornerRadius}px`,
          transform: baseStyle.transform,
          transition: baseStyle.transition,
        }}
      />

      <GlassContainer
        ref={glassRef}
        className={className}
        style={baseStyle}
        cornerRadius={cornerRadius}
        displacementScale={finalOverLight ? adjustedParams.displacementScale * 0.5 : adjustedParams.displacementScale}
        blurAmount={adjustedParams.blurAmount}
        saturation={saturation}
        aberrationIntensity={adjustedParams.aberrationIntensity}
        glassSize={glassSize}
        padding={padding}
        mouseOffset={mouseOffset}
        onMouseEnter={handleMouseEnterWithAnimation}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsActive(true)}
        onMouseUp={() => setIsActive(false)}
        active={isActive}
        overLight={finalOverLight}
        onClick={handleClickWithAnimation}
        mode={adjustedParams.mode}
        // Accessibility props
        accessible={accessible}
        highContrast={highContrast}
        ariaLabel={ariaLabel}
        ariaRole={ariaRole}
        tabIndex={tabIndex}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        // Pass through data-testid for testing
        data-testid={dataTestId}
      >
        {children}
      </GlassContainer>

      {/* Border layer 1 - extracted from glass container */}
      <span
        style={{
          ...positionStyles,
          height: glassSize.height,
          width: glassSize.width,
          borderRadius: `${cornerRadius}px`,
          transform: baseStyle.transform,
          transition: baseStyle.transition,
          pointerEvents: "none",
          mixBlendMode: "screen",
          opacity: 0.2,
          padding: "1.5px",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          boxShadow: "0 0 0 0.5px rgba(255, 255, 255, 0.5) inset, 0 1px 3px rgba(255, 255, 255, 0.25) inset, 0 1px 4px rgba(0, 0, 0, 0.35)",
          background: `linear-gradient(
          ${135 + mouseOffset.x * 1.2}deg,
          rgba(255, 255, 255, 0.0) 0%,
          rgba(255, 255, 255, ${0.12 + Math.abs(mouseOffset.x) * 0.008}) ${Math.max(10, 33 + mouseOffset.y * 0.3)}%,
          rgba(255, 255, 255, ${0.4 + Math.abs(mouseOffset.x) * 0.012}) ${Math.min(90, 66 + mouseOffset.y * 0.4)}%,
          rgba(255, 255, 255, 0.0) 100%
        )`,
        }}
      />

      {/* Border layer 2 - duplicate with mix-blend-overlay */}
      <span
        style={{
          ...positionStyles,
          height: glassSize.height,
          width: glassSize.width,
          borderRadius: `${cornerRadius}px`,
          transform: baseStyle.transform,
          transition: baseStyle.transition,
          pointerEvents: "none",
          mixBlendMode: "overlay",
          padding: "1.5px",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          boxShadow: "0 0 0 0.5px rgba(255, 255, 255, 0.5) inset, 0 1px 3px rgba(255, 255, 255, 0.25) inset, 0 1px 4px rgba(0, 0, 0, 0.35)",
          background: `linear-gradient(
          ${135 + mouseOffset.x * 1.2}deg,
          rgba(255, 255, 255, 0.0) 0%,
          rgba(255, 255, 255, ${0.32 + Math.abs(mouseOffset.x) * 0.008}) ${Math.max(10, 33 + mouseOffset.y * 0.3)}%,
          rgba(255, 255, 255, ${0.6 + Math.abs(mouseOffset.x) * 0.012}) ${Math.min(90, 66 + mouseOffset.y * 0.4)}%,
          rgba(255, 255, 255, 0.0) 100%
        )`,
        }}
      />

      {/* Hover effects */}
      {Boolean(onClick) && (
        <>
          <div
            style={{
              ...positionStyles,
              height: glassSize.height,
              width: glassSize.width + 1,
              borderRadius: `${cornerRadius}px`,
              transform: baseStyle.transform,
              pointerEvents: "none",
              transition: "all 0.2s ease-out",
              opacity: isHovered || isActive ? 0.5 : 0,
              backgroundImage: "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 50%)",
              mixBlendMode: "overlay",
            }}
          />
          <div
            style={{
              ...positionStyles,
              height: glassSize.height,
              width: glassSize.width + 1,
              borderRadius: `${cornerRadius}px`,
              transform: baseStyle.transform,
              pointerEvents: "none",
              transition: "all 0.2s ease-out",
              opacity: isActive ? 0.5 : 0,
              backgroundImage: "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 80%)",
              mixBlendMode: "overlay",
            }}
          />
          <div
            style={{
              ...baseStyle,
              height: glassSize.height,
              width: glassSize.width + 1,
              borderRadius: `${cornerRadius}px`,
              position: baseStyle.position,
              top: baseStyle.top,
              left: baseStyle.left,
              pointerEvents: "none",
              transition: "all 0.2s ease-out",
              opacity: isHovered ? 0.4 : isActive ? 0.8 : 0,
              backgroundImage: "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)",
              mixBlendMode: "overlay",
            }}
          />
        </>
      )}
    </>
  )
}
