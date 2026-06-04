"use client"

import { motion } from 'motion/react'

interface EnergyWaveProps {
  progress: number
  isPaused: boolean
  currentThreshold: number
}

export function EnergyWave({ progress, isPaused, currentThreshold }: EnergyWaveProps) {
  // Calculate position along the field (15% to 85%)
  const xPercent = 15 + (70 * progress) / 100

  // Intensity increases with thresholds
  const intensity = 0.4 + (currentThreshold / 100) * 0.6

  return (
    <motion.div
      className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
      style={{
        left: `${xPercent}%`,
        transform: 'translate(-50%, -50%)',
      }}
      animate={{
        scale: isPaused ? [1, 1.05, 1] : 1,
      }}
      transition={{
        duration: 1.5,
        repeat: isPaused ? Infinity : 0,
        ease: 'easeInOut',
      }}
    >
      {/* Core Wave */}
      <motion.div
        className="relative w-16 h-16 md:w-20 md:h-20"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [intensity, intensity * 1.2, intensity],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(139, 92, 246, ${intensity}) 0%, rgba(59, 130, 246, ${intensity * 0.6}) 40%, transparent 70%)`,
            filter: 'blur(8px)',
          }}
        />
      </motion.div>

      {/* Trailing Particles */}
      {!isPaused && (
        <>
          <motion.div
            className="absolute top-1/2 left-1/2 w-8 h-8"
            style={{
              background: 'radial-gradient(circle, rgba(147, 197, 253, 0.6) 0%, transparent 70%)',
              filter: 'blur(4px)',
            }}
            animate={{
              x: [-20, -40],
              y: [0, 0],
              opacity: [0.6, 0],
              scale: [1, 0.5],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-6 h-6"
            style={{
              background: 'radial-gradient(circle, rgba(167, 139, 250, 0.4) 0%, transparent 70%)',
              filter: 'blur(3px)',
            }}
            animate={{
              x: [-10, -25],
              y: [0, 5],
              opacity: [0.4, 0],
              scale: [1, 0.4],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              ease: 'easeOut',
              delay: 0.2,
            }}
          />
        </>
      )}

      {/* Field Distortion */}
      <motion.div
        className="absolute inset-0 rounded-full border border-violet-400/20"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
    </motion.div>
  )
}
