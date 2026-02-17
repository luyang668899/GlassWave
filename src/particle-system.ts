// Particle system implementation for interactive effects

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  lifespan: number
  maxLifespan: number
}

interface ParticleSystemOptions {
  count?: number
  sizeRange?: [number, number]
  speedRange?: [number, number]
  color?: string
  opacityRange?: [number, number]
  lifespanRange?: [number, number]
  interactive?: boolean
  mouseForce?: number
  gravity?: number
  wind?: { x: number; y: number }
}

export class ParticleSystem {
  private canvas: HTMLCanvasElement | null = null
  private ctx: CanvasRenderingContext2D | null = null
  private particles: Particle[] = []
  private isRunning = false
  private animationFrameId: number | null = null
  private mousePos: { x: number; y: number } | null = null
  private containerRect: DOMRect | null = null
  
  private options: Required<ParticleSystemOptions> = {
    count: 50,
    sizeRange: [1, 3],
    speedRange: [0.5, 2],
    color: '#ffffff',
    opacityRange: [0.2, 0.8],
    lifespanRange: [1000, 3000],
    interactive: true,
    mouseForce: 0.1,
    gravity: 0,
    wind: { x: 0, y: 0 }
  }

  constructor(options?: ParticleSystemOptions) {
    if (options) {
      this.options = {
        ...this.options,
        ...options
      }
    }
  }

  initialize(container: HTMLElement): void {
    // Create canvas element
    this.canvas = document.createElement('canvas')
    this.canvas.style.position = 'absolute'
    this.canvas.style.top = '0'
    this.canvas.style.left = '0'
    this.canvas.style.width = '100%'
    this.canvas.style.height = '100%'
    this.canvas.style.pointerEvents = 'none'
    this.canvas.style.zIndex = '1'
    
    // Add canvas to container
    container.appendChild(this.canvas)
    
    // Get context
    this.ctx = this.canvas.getContext('2d')
    
    // Get container rect
    this.containerRect = container.getBoundingClientRect()
    
    // Resize canvas
    this.resizeCanvas()
    
    // Initialize particles
    this.initializeParticles()
    
    // Add event listeners
    this.addEventListeners(container)
    
    // Start animation
    this.start()
  }

  private resizeCanvas(): void {
    if (!this.canvas || !this.containerRect) return
    
    this.canvas.width = this.containerRect.width
    this.canvas.height = this.containerRect.height
  }

  private initializeParticles(): void {
    this.particles = []
    
    for (let i = 0; i < this.options.count; i++) {
      this.particles.push(this.createParticle())
    }
  }

  private createParticle(): Particle {
    if (!this.containerRect) {
      return {
        x: 0,
        y: 0,
        size: 1,
        speedX: 0,
        speedY: 0,
        opacity: 0.5,
        color: this.options.color,
        lifespan: 1000,
        maxLifespan: 1000
      }
    }

    return {
      x: Math.random() * this.containerRect.width,
      y: Math.random() * this.containerRect.height,
      size: this.randomInRange(this.options.sizeRange),
      speedX: (Math.random() - 0.5) * this.randomInRange(this.options.speedRange),
      speedY: (Math.random() - 0.5) * this.randomInRange(this.options.speedRange),
      opacity: this.randomInRange(this.options.opacityRange),
      color: this.options.color,
      lifespan: this.randomInRange(this.options.lifespanRange),
      maxLifespan: this.randomInRange(this.options.lifespanRange)
    }
  }

  private randomInRange([min, max]: [number, number]): number {
    return Math.random() * (max - min) + min
  }

  private addEventListeners(container: HTMLElement): void {
    if (!this.options.interactive) return

    // Mouse move event
    container.addEventListener('mousemove', (e) => {
      if (!this.containerRect) return
      
      this.mousePos = {
        x: e.clientX - this.containerRect.left,
        y: e.clientY - this.containerRect.top
      }
    })

    // Mouse leave event
    container.addEventListener('mouseleave', () => {
      this.mousePos = null
    })

    // Resize event
    window.addEventListener('resize', () => {
      if (container) {
        this.containerRect = container.getBoundingClientRect()
        this.resizeCanvas()
      }
    })
  }

  private updateParticles(deltaTime: number): void {
    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i]
      
      // Update lifespan
      particle.lifespan -= deltaTime
      
      // Reset particle if lifespan ended
      if (particle.lifespan <= 0) {
        this.particles[i] = this.createParticle()
        continue
      }
      
      // Apply mouse force
      if (this.mousePos && this.options.interactive) {
        const dx = particle.x - this.mousePos.x
        const dy = particle.y - this.mousePos.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 100) {
          const force = (100 - distance) * this.options.mouseForce / 100
          const angle = Math.atan2(dy, dx)
          
          particle.speedX += Math.cos(angle) * force
          particle.speedY += Math.sin(angle) * force
        }
      }
      
      // Apply gravity
      particle.speedY += this.options.gravity
      
      // Apply wind
      particle.speedX += this.options.wind.x
      particle.speedY += this.options.wind.y
      
      // Update position
      particle.x += particle.speedX
      particle.y += particle.speedY
      
      // Apply friction
      particle.speedX *= 0.98
      particle.speedY *= 0.98
      
      // Boundary check
      if (!this.containerRect) continue
      
      if (particle.x < 0 || particle.x > this.containerRect.width) {
        particle.speedX *= -0.8
        particle.x = Math.max(0, Math.min(this.containerRect.width, particle.x))
      }
      
      if (particle.y < 0 || particle.y > this.containerRect.height) {
        particle.speedY *= -0.8
        particle.y = Math.max(0, Math.min(this.containerRect.height, particle.y))
      }
      
      // Update opacity based on lifespan
      particle.opacity = this.randomInRange(this.options.opacityRange) * (particle.lifespan / particle.maxLifespan)
    }
  }

  private renderParticles(): void {
    if (!this.ctx || !this.canvas) return
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    
    // Render particles
    for (const particle of this.particles) {
      this.ctx.beginPath()
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      this.ctx.fillStyle = `${particle.color}${Math.floor(particle.opacity * 255).toString(16).padStart(2, '0')}`
      this.ctx.fill()
      this.ctx.closePath()
    }
  }

  private animate(lastTime: number = 0): void {
    if (!this.isRunning) return
    
    const currentTime = performance.now()
    const deltaTime = currentTime - lastTime
    
    this.updateParticles(deltaTime)
    this.renderParticles()
    
    this.animationFrameId = requestAnimationFrame(() => this.animate(currentTime))
  }

  start(): void {
    if (!this.isRunning) {
      this.isRunning = true
      this.animate()
    }
  }

  stop(): void {
    if (this.isRunning) {
      this.isRunning = false
      if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId)
        this.animationFrameId = null
      }
    }
  }

  reset(): void {
    this.initializeParticles()
  }

  updateOptions(options: Partial<ParticleSystemOptions>): void {
    this.options = {
      ...this.options,
      ...options
    }
    
    // If count changed, reset particles
    if (options.count !== undefined) {
      this.initializeParticles()
    }
  }

  getParticles(): Particle[] {
    return [...this.particles]
  }

  destroy(): void {
    this.stop()
    
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas)
    }
    
    this.canvas = null
    this.ctx = null
    this.particles = []
    this.mousePos = null
    this.containerRect = null
  }
}

export interface LiquidGlassParticleOptions {
  enabled?: boolean
  count?: number
  sizeRange?: [number, number]
  speedRange?: [number, number]
  color?: string
  opacityRange?: [number, number]
  lifespanRange?: [number, number]
  interactive?: boolean
  mouseForce?: number
  gravity?: number
  wind?: { x: number; y: number }
}

// Default particle options
export const defaultParticleOptions: Required<LiquidGlassParticleOptions> = {
  enabled: false,
  count: 30,
  sizeRange: [1, 2],
  speedRange: [0.3, 1.5],
  color: '#ffffff',
  opacityRange: [0.1, 0.6],
  lifespanRange: [1000, 2000],
  interactive: true,
  mouseForce: 0.15,
  gravity: 0,
  wind: { x: 0, y: 0 }
}
