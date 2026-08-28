import { useState, useEffect, useRef, useCallback } from 'react'

const COLORS = [
  '#6c63ff', '#8b83ff', '#ff6b6b', '#f59e0b',
  '#10b981', '#ec4899', '#4a42d4', '#ff9f43',
  '#00d2d3', '#a29bfe',
]
const MAX_PARTICLES = 60
const PARTICLE_LIFETIME = 4000

const generateParticle = (x, y) => ({
  id: Date.now() + Math.random(),
  x,
  y,
  vx: (Math.random() - 0.5) * 1.2,
  vy: -0.3 - Math.random() * 0.8,
  size: 1.5 + Math.random() * 3,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  opacity: 0.3 + Math.random() * 0.5,
  born: Date.now(),
  floatOffset: Math.random() * Math.PI * 2,
  floatSpeed: 0.1 + Math.random() * 0.4,
  floatAmp: 2 + Math.random() * 4,
  glowSize: 6 + Math.random() * 12,
})

const BackgroundSparkles = () => {
  // Initialize with ambient particles on mount
  const [particles, setParticles] = useState(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200
    const h = typeof window !== 'undefined' ? window.innerHeight : 800
    const initial = []
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * w
      const y = Math.random() * h
      initial.push({
        ...generateParticle(x, y),
        born: Date.now() - Math.random() * PARTICLE_LIFETIME * 0.6,
      })
    }
    return initial
  })
  const rafRef = useRef(null)
  const physicsRafRef = useRef(null)
  const timeRef = useRef(0)
  const lastSpawnRef = useRef(0)
  const screenWRef = useRef(typeof window !== 'undefined' ? window.innerWidth : 1200)
  const screenHRef = useRef(typeof window !== 'undefined' ? window.innerHeight : 800)

  const spawnBurst = useCallback(() => {
    const now = Date.now()
    if (now - lastSpawnRef.current < 200) return
    lastSpawnRef.current = now

    const count = 3 + Math.floor(Math.random() * 4)
    const newParticles = []
    for (let i = 0; i < count; i++) {
      const x = Math.random() * screenWRef.current
      const y = Math.random() * screenHRef.current
      newParticles.push(generateParticle(x, y))
    }

    setParticles(prev => {
      const combined = [...prev, ...newParticles]
      return combined.slice(-MAX_PARTICLES)
    })
  }, [])

  // Mouse move spawns background particles
  useEffect(() => {
    const handleMouseMove = () => {
      spawnBurst()
    }

    const handleResize = () => {
      screenWRef.current = window.innerWidth
      screenHRef.current = window.innerHeight
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [spawnBurst])

  // Physics & cleanup
  useEffect(() => {
    const cleanup = () => {
      setParticles(prev => {
        const now = Date.now()
        const alive = prev.filter(s => now - s.born < PARTICLE_LIFETIME)
        if (alive.length === prev.length) return prev
        return alive
      })
      rafRef.current = requestAnimationFrame(cleanup)
    }
    rafRef.current = requestAnimationFrame(cleanup)

    const tick = () => {
      timeRef.current += 0.016
      const elapsed = timeRef.current

      setParticles(prev => {
        const now = Date.now()
        return prev.map(s => {
          const age = (now - s.born) / PARTICLE_LIFETIME
          if (age >= 1) return s
          const decay = 1 - age
          const floatX = Math.sin(elapsed * s.floatSpeed + s.floatOffset) * s.floatAmp * 0.016 * 60
          const floatY = Math.cos(elapsed * s.floatSpeed * 0.7 + s.floatOffset) * s.floatAmp * 0.016 * 60
          return {
            ...s,
            x: s.x + s.vx * 0.016 + floatX,
            y: s.y + s.vy * 0.016 + floatY,
            opacity: decay * decay * (0.3 + 0.5 * (1 - age)),
            size: s.size * (0.4 + 0.6 * decay),
            glowSize: s.glowSize * (0.4 + 0.6 * decay),
          }
        })
      })
      physicsRafRef.current = requestAnimationFrame(tick)
    }

    physicsRafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (physicsRafRef.current) cancelAnimationFrame(physicsRafRef.current)
    }
  }, [])

  return (
    <div className="cursor-sparkles" aria-hidden="true">
      {particles.map(s => (
        <span key={s.id}>
          <span
            className="sparkle sparkle--glow"
            style={{
              left: s.x,
              top: s.y,
              width: s.glowSize,
              height: s.glowSize,
              background: s.color,
              opacity: s.opacity * 0.3,
            }}
          />
          <span
            className="sparkle sparkle--core"
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              background: s.color,
              opacity: s.opacity,
              boxShadow: `0 0 ${s.size * 3}px ${s.size}px ${s.color}99, 0 0 ${s.size * 6}px ${s.size * 1.5}px ${s.color}66`,
            }}
          />
        </span>
      ))}
    </div>
  )
}

export default BackgroundSparkles

