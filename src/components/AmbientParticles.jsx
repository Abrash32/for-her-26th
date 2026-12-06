import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'

/**
 * Subtle GPU-composited floating rosewater petals and antique gold dust motes.
 * Respects prefers-reduced-motion automatically.
 */
export default function AmbientParticles() {
  const shouldReduceMotion = useReducedMotion()

  const particles = useMemo(() => {
    return Array.from({ length: 16 }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100
      const isPetal = idx % 3 !== 0
      return {
        id: idx,
        isPetal,
        left: `${(idx * 6.3 + (seed % 5)) % 96}%`,
        delay: (idx * 0.9) % 10,
        duration: 14 + (seed % 10),
        size: isPetal ? 9 + (seed % 7) : 4 + (seed % 4),
        drift: (idx % 2 === 0 ? 1 : -1) * (18 + (seed % 26)),
        rotateStart: seed * 2,
        opacity: isPetal ? 0.28 + (seed % 14) / 100 : 0.34 + (seed % 20) / 100,
      }
    })
  }, [])

  if (shouldReduceMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            y: '-8vh',
            x: 0,
            opacity: 0,
            rotate: p.rotateStart,
          }}
          animate={{
            y: '108vh',
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: p.rotateStart + (p.isPetal ? 220 : 90),
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            width: p.size,
            height: p.isPetal ? p.size * 1.35 : p.size,
            willChange: 'transform, opacity',
          }}
          className={
            p.isPetal
              ? 'rounded-tl-full rounded-br-full bg-gradient-to-br from-[#DFC2C4]/80 to-[#6B2737]/25 blur-[0.3px]'
              : 'rounded-full bg-[#C59B27]/55 shadow-[0_0_8px_rgba(197,155,39,0.38)]'
          }
        />
      ))}
    </div>
  )
}
